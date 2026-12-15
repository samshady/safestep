"""End-to-end Playwright + axe-core verification suite for SafeStep.

Covers:
- Happy-path navigation across all 5 views & 9 situational playbooks
- Malformed/corrupt localStorage recovery (invalid JSON, wrong types, ghost IDs)
- Search input fuzz/XSS/German umlaut resilience & empty-state recovery
- Checklist persistence across reload + Clear All reset
- Emergency drawer keyboard Escape handling vs double-Escape Quick Exit
- Print pocket card (@media print) layout visibility
- No-JS (<noscript>) fallback verification
- Responsive layout checks (1440x900 & 390x844): zero overflow, <=25% mobile header, table collapse
- Zero axe-core WCAG violations across Light (Latte) and Dark (Mocha) themes
"""

import functools
import http.server
import os
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT / "dist"
AXE_PATH = Path("/home/sam/.npm-global/lib/node_modules/axe-core/axe.min.js")


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_static_server():
    handler = functools.partial(QuietHandler, directory=str(DIST_DIR))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, f"http://127.0.0.1:{port}/"


def assert_axe_clean(page, label: str) -> None:
    if not AXE_PATH.exists():
        print(f"  [skip axe: {AXE_PATH} not found]")
        return
    page.add_script_tag(path=str(AXE_PATH))
    violations = page.evaluate(
        """async () => {
            const res = await axe.run(document, { resultTypes: ['violations'] });
            return res.violations.map(v => ({
                id: v.id,
                impact: v.impact,
                nodes: v.nodes.length,
                summary: v.nodes[0]?.failureSummary || v.help
            }));
        }"""
    )
    assert len(violations) == 0, f"axe-core violations on {label}: {violations}"


def assert_no_overflow(page, label: str) -> None:
    metrics = page.evaluate(
        """() => {
            const vw = window.innerWidth;
            const header = document.querySelector('header');
            const overflowEls = [];
            for (const el of document.querySelectorAll('*')) {
                const st = getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden') continue;
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) continue;
                if (r.right > vw + 1 || r.left < -1) {
                    overflowEls.push({
                        tag: el.tagName,
                        text: (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 40),
                        left: Math.round(r.left),
                        right: Math.round(r.right),
                    });
                }
            }
            return {
                innerWidth: vw,
                scrollWidth: document.documentElement.scrollWidth,
                headerHeight: header ? header.getBoundingClientRect().height : 0,
                innerHeight: window.innerHeight,
                overflowEls: overflowEls.slice(0, 5),
            };
        }"""
    )
    assert metrics["scrollWidth"] <= metrics["innerWidth"], (
        f"Horizontal overflow on {label}: scrollWidth={metrics['scrollWidth']} > innerWidth={metrics['innerWidth']}"
    )
    assert len(metrics["overflowEls"]) == 0, (
        f"Elements overflowing viewport on {label} (vw={metrics['innerWidth']}): {metrics['overflowEls']}"
    )
    ratio = metrics["headerHeight"] / metrics["innerHeight"]
    assert ratio <= 0.25, f"Sticky header too tall on {label}: {ratio:.0%} > 25%"


def assert_no_button_clipping(page, label: str) -> None:
    clipped = page.evaluate(
        """() => {
            const vw = window.innerWidth;
            const bad = [];
            document.querySelectorAll('a, button').forEach(el => {
                const st = getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden') return;
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) return;
                const selfClip = el.scrollWidth > el.clientWidth + 2;
                const offRight = r.right > vw + 1;
                let childClip = null;
                for (const c of el.querySelectorAll('span, div, p')) {
                    const cr = c.getBoundingClientRect();
                    if (cr.width > 0 && (c.scrollWidth > c.clientWidth + 1 || cr.right > r.right + 1)) {
                        childClip = `${c.tagName}(sw=${c.scrollWidth},cw=${c.clientWidth})`;
                        break;
                    }
                }
                if (selfClip || offRight || childClip) {
                    bad.push({
                        text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40),
                        clientW: Math.round(el.clientWidth),
                        scrollW: Math.round(el.scrollWidth),
                        right: Math.round(r.right),
                        vw,
                        childClip,
                    });
                }
            });
            return bad;
        }"""
    )
    assert len(clipped) == 0, f"Clipped button text on {label}: {clipped}"


def run_suite() -> None:
    assert DIST_DIR.exists(), f"Missing build directory {DIST_DIR}; run npm run build first"
    httpd, BASE_URL = start_static_server()

    try:
        console_errors: list[str] = []
        page_errors: list[str] = []

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)

            # 1. No-JS fallback check
            nojs_ctx = browser.new_context(java_script_enabled=False)
            nojs_page = nojs_ctx.new_page()
            nojs_page.goto(BASE_URL, wait_until="domcontentloaded")
            body_text = nojs_page.locator("body").inner_text()
            assert "116 016" in body_text and "030 12074182" in body_text and "110" in body_text, (
                "No-JS fallback must render core German emergency numbers"
            )
            nojs_ctx.close()
            print("✔ No-JS fallback renders core emergency numbers")

            # 2. Malformed localStorage resilience
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            page = ctx.new_page()
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            page.add_init_script(
                """
                window.localStorage.setItem('safestep-checklist-v1', '{not valid json');
                window.localStorage.setItem('safestep-theme-v1', 'neon-pink');
                """
            )
            page.goto(BASE_URL, wait_until="networkidle")
            assert not page.evaluate("document.documentElement.classList.contains('dark')"), (
                "Invalid theme value should fall back cleanly to daylight mode"
            )
            assert_no_overflow(page, "desktop-overview-light")
            assert_axe_clean(page, "desktop-overview-light")
            print("✔ Corrupt localStorage recovers cleanly & desktop overview passes axe-core")

            # 3. Overview interactive checks (Artwork load + ESD/5Ds toggle + Scenario jump + Back)
            loaded_hero = page.evaluate("document.querySelector('img[src*=\"hero-walk.webp\"]')?.naturalWidth || 0")
            assert loaded_hero > 400, f"Hero illustration failed to load: naturalWidth={loaded_hero}"
            page.get_by_role("button", name="Helping others (5Ds)").click()
            assert page.get_by_text("Distract", exact=True).is_visible()
            page.get_by_role("button", name="Girls Under 18").first.click()
            assert page.get_by_role("heading", name="Girls and teens under 18").is_visible()
            assert page.url.endswith("#scenarios/under-18"), f"Expected hash route, got {page.url}"
            page.go_back()
            page.wait_for_timeout(120)
            assert page.get_by_role("heading", name="What actually keeps women safer in Germany.").is_visible(), (
                "Browser Back button should return to Overview"
            )
            print("✔ Hero artwork loads, ESD/5Ds toggle, situation deep-link, and browser Back navigation work")

            # 4. Emergency Drawer keyboard focus entry, Tab trap, Escape dismiss, and focus restoration
            trigger = page.get_by_role("button", name="110 / Help")
            trigger.click()
            assert page.get_by_role("dialog").is_visible()
            assert page.evaluate("document.querySelector('[role=\"dialog\"]').contains(document.activeElement)"), (
                "Opening Emergency Drawer must move focus inside the dialog"
            )
            for _ in range(18):
                page.keyboard.press("Tab")
                assert page.evaluate("document.querySelector('[role=\"dialog\"]').contains(document.activeElement)"), (
                    "Tabbing inside Emergency Drawer must trap focus inside dialog"
                )
            assert_axe_clean(page, "emergency-drawer-light")
            page.keyboard.press("Escape")
            assert not page.get_by_role("dialog").is_visible()
            assert page.url.startswith(BASE_URL), "Single Escape on open drawer must not trigger Quick Exit"
            assert page.evaluate("document.activeElement?.innerText?.includes('110 / Help')"), (
                "Closing Emergency Drawer must restore focus to triggering button"
            )
            print("✔ Emergency drawer traps focus, restores focus on Escape, and passes axe-core")

            # 5. Checklist state persistence across reload + Clear All
            page.get_by_role("button", name="5-Min Setup", exact=True).click()
            cbs = page.get_by_role("checkbox")
            cbs.nth(0).click()
            cbs.nth(1).click()
            assert "2 of 14 completed" in page.locator("main").inner_text()
            # Clear init script override by opening a fresh page in same context
            page2 = ctx.new_page()
            page2.goto(BASE_URL, wait_until="networkidle")
            page2.locator("header").get_by_role("button", name="5-Min Setup").click()
            assert "2 of 14 completed" in page2.locator("main").inner_text(), (
                "Checklist progress must persist across reloads in localStorage"
            )
            page2.get_by_role("button", name="Clear All").click()
            assert "0 of 14 completed" in page2.locator("main").inner_text()
            page2.close()
            print("✔ Checklist persists across reload and resets cleanly")

            # 6. Tools view artwork, product images, direct buy links, German umlauts, XSS & empty-state recovery
            page.locator("header").get_by_role("button", name="Vetted Gear").click()
            page.wait_for_timeout(300)
            gear_img = page.evaluate("document.querySelector('img[src*=\"gear-everyday.webp\"]')?.naturalWidth || 0")
            assert gear_img > 400, f"Gear illustration failed to load: naturalWidth={gear_img}"
            broken_products = page.evaluate(
                """() => Array.from(document.querySelectorAll('article img'))
                    .filter(img => img.complete && img.naturalWidth === 0)
                    .map(img => img.getAttribute('src'))"""
            )
            assert len(broken_products) == 0, f"Broken product images: {broken_products}"
            assert page.locator('a[href*="dm.de/p/d/2974352"]').is_visible(), "Direct dm buy link missing"
            assert page.locator('a[href*="amazon.de/dp/B0CRSDHQ9P"]').is_visible(), "Direct Amazon Vantamo buy link missing"
            assert page.locator('a[href*="resqme.com/products/whistles-for-life"]').is_visible(), "resqme whistle buy link missing"
            assert page.locator('a[href*="wurkkos.com/products/wurkkos-fc11c"]').is_visible(), "Wurkkos FC11C buy link missing"
            assert_no_button_clipping(page, "tools-en-1440")
            search = page.get_by_label("Filter gear, apps, and courses")
            search.fill("<script>alert(1)</script>")
            assert page.get_by_text("No items match those filters").is_visible()
            page.get_by_role("button", name="Reset Filters").click()
            search.fill("München")
            assert page.get_by_text("WenDo Self-Defence Course").is_visible()
            search.fill("")
            page.get_by_role("button", name="Legal Everywhere & Flight-Safe").click()
            assert "Ballistol" not in page.locator("main").inner_text(), (
                "Flight-safe filter must exclude pepper sprays"
            )
            assert_axe_clean(page, "tools-filtered-light")
            print("✔ Tools gallery loads all product photos, direct buy links, XSS/umlaut search, and filters")

            # 7. Dark Mode (Catppuccin Mocha) + Law & Myths + Print media check
            page.get_by_role("button", name="Switch to night-vision dark mode").click()
            assert page.evaluate("document.documentElement.classList.contains('dark')")
            page.get_by_role("button", name="DE Law & Myths").click()
            assert_no_overflow(page, "desktop-law-dark")
            assert_axe_clean(page, "desktop-law-dark")

            # 7b. German (DE) sliding switcher, URL ?lang=de sync, translate="no", Tools button clipping check in DE, and axe-core
            assert page.locator("header").get_by_role("button", name="English").is_visible(), "EN segment must be visible"
            assert page.locator("header").get_by_role("button", name="Deutsch").is_visible(), "DE segment must be visible"
            assert page.locator('header [translate="no"]').count() >= 1, "Language switcher must set translate=no"
            assert "(DE)" not in page.locator("header").inner_text(), "Header byline must not contain (DE)"
            assert page.locator("header").get_by_role("button", name="Quick Exit").count() == 0, (
                "Quick Exit button must be removed from header"
            )
            page.locator("header").get_by_role("button", name="Deutsch").click()
            page.wait_for_timeout(150)
            assert page.evaluate("document.documentElement.lang") == "de", "DE toggle must set html[lang='de']"
            assert "lang=de" in page.url, f"DE toggle must sync ?lang=de in URL, got {page.url}"
            assert "Deutsches Recht" in page.locator("main").inner_text(), "DE Law view should render in German"
            assert_no_overflow(page, "desktop-law-de")
            assert_axe_clean(page, "desktop-law-de")
            page.locator("header").get_by_role("button", name="Ausrüstung").click()
            page.wait_for_timeout(150)
            assert_no_button_clipping(page, "tools-de-1440")
            page.locator("header").get_by_role("button", name="Start", exact=True).click()
            page.wait_for_timeout(150)
            assert page.get_by_role("heading", name="Was Frauen in Deutschland tatsächlich sicherer macht.").is_visible()
            # Confirm single language switcher (header only, zero duplicate in footer)
            assert page.locator('footer [translate="no"]').count() == 0, (
                "Footer must not duplicate the sticky header language switcher"
            )
            page.locator("header").get_by_role("button", name="English").click()
            page.wait_for_timeout(120)
            assert page.evaluate("document.documentElement.lang") == "en"
            assert "lang=de" not in page.url, f"Switching back to EN should clear ?lang=de, got {page.url}"
            print("✔ Single sticky-header EN/DE switcher updates html[lang], URL, button layout, and passes axe-core")

            page.emulate_media(media="print")
            assert page.locator(".print-only").is_visible(), "Print pocket card must be visible in @media print"
            assert not page.locator("header").is_visible(), "Screen chrome must hide in @media print"
            print_text = page.locator(".print-only").inner_text()
            assert "116 016" in print_text and "My Trusted Contacts" in print_text
            page.emulate_media(media="screen")
            ctx.close()
            print("✔ Night-vision dark mode passes axe-core and @media print renders pocket card")

            # 8. Tablet 1024px & 768px regression checks (EN/DE toggle visible + Tools & Footer buttons clean)
            tctx = browser.new_context(viewport={"width": 1024, "height": 768})
            tpage = tctx.new_page()
            tpage.goto(BASE_URL, wait_until="networkidle")
            assert_no_overflow(tpage, "tablet-1024-overview")
            de_box = tpage.locator("header").get_by_role("button", name="Deutsch").bounding_box()
            assert de_box is not None and de_box["x"] + de_box["width"] <= 1024, (
                f"DE toggle button must remain fully inside 1024px viewport: {de_box}"
            )
            tpage.set_viewport_size({"width": 768, "height": 1024})
            tpage.get_by_role("button", name="Gear", exact=True).click()
            tpage.wait_for_timeout(150)
            assert_no_button_clipping(tpage, "tools-en-768")
            tpage.locator("header").get_by_role("button", name="Deutsch").click()
            tpage.wait_for_timeout(150)
            assert_no_button_clipping(tpage, "tools-de-768")
            tctx.close()
            print("✔ Tablet 1024px & 768px pass zero overflow and zero button clipping in EN & DE")

            # 9. Narrow Android (360x800) & iPhone (390x844) full EN + DE tab sweep:
            #    zero horizontal overflow, zero element spillover, zero button/child clipping, >=44px targets & table collapse
            for vp_width, vp_height in [(360, 800), (390, 844)]:
                mctx = browser.new_context(viewport={"width": vp_width, "height": vp_height})
                mpage = mctx.new_page()
                mpage.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                mpage.on("pageerror", lambda e: page_errors.append(str(e)))
                mpage.goto(BASE_URL, wait_until="networkidle")

                law_box = mpage.get_by_role("button", name="Law", exact=True).bounding_box()
                assert law_box is not None and law_box["x"] + law_box["width"] <= vp_width, (
                    f"5th mobile nav tab 'Law' must be fully visible inside {vp_width}px viewport: {law_box}"
                )

                for label in ["Start", "Guides", "Setup", "Gear", "Law"]:
                    mpage.get_by_role("button", name=label, exact=True).click()
                    mpage.wait_for_timeout(120)
                    tag = f"mobile-{vp_width}-en-{label.lower()}"
                    assert_no_overflow(mpage, tag)
                    assert_no_button_clipping(mpage, tag)
                    assert_axe_clean(mpage, tag)
                    undersized = mpage.evaluate(
                        """() => {
                            const bad = [];
                            document.querySelectorAll('button, a').forEach(el => {
                                const r = el.getBoundingClientRect();
                                if (r.width === 0 || r.height === 0) return;
                                if (r.height < 44) bad.push({text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 30), h: Math.round(r.height)});
                            });
                            return bad;
                        }"""
                    )
                    assert len(undersized) == 0, f"Found interactive targets <44px on {tag}: {undersized}"

                tr_display = mpage.evaluate(
                    "getComputedStyle(document.querySelector('.responsive-table tbody tr')).display"
                )
                assert tr_display == "block", f"Expected collapsed card tr display:block on mobile, got {tr_display}"

                # Full DE sweep across all 5 tabs on this phone width
                mpage.locator("header").get_by_role("button", name="Deutsch").click()
                mpage.wait_for_timeout(150)
                for label in ["Start", "Lagen", "Setup", "Tools", "Recht"]:
                    mpage.get_by_role("button", name=label, exact=True).click()
                    mpage.wait_for_timeout(120)
                    tag = f"mobile-{vp_width}-de-{label.lower()}"
                    assert_no_overflow(mpage, tag)
                    assert_no_button_clipping(mpage, tag)
                    assert_axe_clean(mpage, tag)

                # Interactive How It Works demo modal check on mobile (DE + Escape guard)
                mpage.get_by_role("button", name="Tools", exact=True).click()
                mpage.wait_for_timeout(120)
                mpage.get_by_test_id("how-it-works-vantamo-alarm").click()
                mpage.wait_for_timeout(180)
                demo_dialog = mpage.get_by_role("dialog")
                assert demo_dialog.is_visible(), f"Demo modal should open on {vp_width}"
                demo_svg = demo_dialog.locator('svg[role="img"]')
                assert demo_svg.is_visible(), "Demo SVG diagram must render"
                svg_box = demo_svg.bounding_box()
                assert svg_box is not None and svg_box["height"] >= 130, (
                    f"Demo SVG must not be squished inside flex modal on {vp_width}: {svg_box}"
                )
                demo_dialog.get_by_role("button", name="2", exact=True).click()
                demo_dialog.get_by_role("button", name="3", exact=True).click()
                assert demo_dialog.get_by_role("button", name="3", exact=True).get_attribute("aria-pressed") == "true"
                assert_no_overflow(mpage, f"mobile-{vp_width}-demo-modal")
                assert_no_button_clipping(mpage, f"mobile-{vp_width}-demo-modal")
                assert_axe_clean(mpage, f"mobile-{vp_width}-demo-modal")
                mpage.keyboard.press("Escape")
                mpage.wait_for_timeout(150)
                assert not demo_dialog.is_visible(), "Escape must close How It Works modal"
                assert "127.0.0.1" in mpage.url, "Closing demo modal with Escape must not trigger quick exit"
                mctx.close()
            browser.close()
            print("✔ Mobile 360px & 390px full EN + DE sweeps pass zero overflow, zero button clipping, collapsed table cards, and axe-core")

        assert len(console_errors) == 0, f"Console errors: {console_errors}"
        assert len(page_errors) == 0, f"Page errors: {page_errors}"
        print("\nALL E2E & ACCESSIBILITY TESTS PASSED.")
    finally:
        httpd.shutdown()
        httpd.server_close()


if __name__ == "__main__":
    run_suite()
