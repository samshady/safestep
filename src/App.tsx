import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import type { ActiveTab } from './components/Header';
import { OverviewView } from './components/OverviewView';
import { ScenariosView } from './components/ScenariosView';
import { ChecklistView } from './components/ChecklistView';
import { ToolsView } from './components/ToolsView';
import { LawAndMythsView } from './components/LawAndMythsView';
import { EmergencyDrawer } from './components/EmergencyDrawer';
import { PrintPocketCard } from './components/PrintPocketCard';
import { Footer } from './components/Footer';
import { SCENARIOS } from './data/scenarios';
import { getBundle } from './i18n';
import type { Lang } from './i18n';

const CHECKLIST_STORAGE_KEY = 'safestep-checklist-v1';
const THEME_STORAGE_KEY = 'safestep-theme-v1';
const LANG_STORAGE_KEY = 'safestep-lang-v1';
const VALID_TABS: ActiveTab[] = ['overview', 'scenarios', 'checklist', 'tools', 'law'];
const VALID_SCENARIO_IDS = new Set(SCENARIOS.map((s) => s.id));

function parseHashRoute(hash: string): { tab: ActiveTab; scenarioId?: string } {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { tab: 'overview' };
  const [rawTab, rawSub] = cleaned.split('/');
  if (VALID_TABS.includes(rawTab as ActiveTab)) {
    const tab = rawTab as ActiveTab;
    if (tab === 'scenarios' && rawSub && VALID_SCENARIO_IDS.has(rawSub)) {
      return { tab, scenarioId: rawSub };
    }
    return { tab };
  }
  return { tab: 'overview' };
}

function buildHash(tab: ActiveTab, scenarioId: string): string {
  if (tab === 'overview') return '#overview';
  if (tab === 'scenarios') return `#scenarios/${scenarioId}`;
  return `#${tab}`;
}

function getInitialLang(): Lang {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'de' || paramLang === 'en') return paramLang;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'de' || saved === 'en') return saved;
    const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    if (browserLangs.some((l) => typeof l === 'string' && l.toLowerCase().startsWith('de'))) {
      return 'de';
    }
  } catch {
    // Ignore storage or navigator restrictions
  }
  return 'en';
}

export const App: React.FC = () => {
  const initialRoute = parseHashRoute(window.location.hash);
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.tab);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    initialRoute.scenarioId ?? 'walking-night'
  );
  const [emergencyOpen, setEmergencyOpen] = useState<boolean>(false);
  const [lang, setLang] = useState<Lang>(getInitialLang);

  const bundle = useMemo(() => getBundle(lang), [lang]);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage restrictions
    }
    return false;
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((id): id is string => typeof id === 'string');
      }
    } catch {
      // Ignore malformed or blocked storage
    }
    return [];
  });

  const lastEscTimeRef = useRef<number>(0);

  const handleQuickExit = useCallback(() => {
    window.location.replace('https://www.wetter.de/');
  }, []);

  // Apply theme class & meta theme-color
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#181825' : '#f2f5f6');
    }
  }, [isDark]);

  // Apply language attribute, title, URL query sync & localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'de'
        ? 'SafeStep: Leitfaden für persönliche Sicherheit (Deutschland)'
        : 'SafeStep: Practical Personal Safety Guide (Germany)';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      const url = new URL(window.location.href);
      if (lang === 'de') {
        url.searchParams.set('lang', 'de');
      } else {
        url.searchParams.delete('lang');
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl !== currentUrl) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // Ignore storage or history restrictions
    }
  }, [lang]);

  // Persist checklist locally only
  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage restrictions
    }
  }, [completedIds]);

  // Double-Escape quick exit (when no modal/drawer is open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key !== 'Escape' ||
        emergencyOpen ||
        e.defaultPrevented ||
        document.querySelector('[role="dialog"][aria-modal="true"]')
      ) {
        return;
      }
      const now = Date.now();
      if (now - lastEscTimeRef.current < 600) {
        handleQuickExit();
      } else {
        lastEscTimeRef.current = now;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [emergencyOpen, handleQuickExit]);

  // Sync with browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setActiveTab(parsed.tab);
      if (parsed.scenarioId) {
        setSelectedScenarioId(parsed.scenarioId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const updateRoute = useCallback((tab: ActiveTab, scenarioId: string, replace = false) => {
    const nextHash = buildHash(tab, scenarioId);
    if (window.location.hash !== nextHash) {
      if (replace) {
        window.history.replaceState(null, '', nextHash);
      } else {
        window.history.pushState(null, '', nextHash);
      }
    }
  }, []);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    updateRoute(tab, selectedScenarioId, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectScenario = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    updateRoute('scenarios', scenarioId, scenarioId === 'relationship-stalking');
  };

  const handleJumpToScenario = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    setActiveTab('scenarios');
    updateRoute('scenarios', scenarioId, scenarioId === 'relationship-stalking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleChecklistItem = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetChecklist = () => {
    setCompletedIds([]);
    try {
      window.localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handlePrintPocketCard = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        lang={lang}
        onSelectLang={setLang}
        onOpenEmergency={() => setEmergencyOpen(true)}
        completedCount={completedIds.length}
        totalChecklist={bundle.checklistItems.length}
        bundle={bundle}
      />

      <main className="screen-only flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'overview' && (
          <OverviewView
            onSelectTab={handleSelectTab}
            onJumpToScenario={handleJumpToScenario}
            onOpenEmergency={() => setEmergencyOpen(true)}
            completedCount={completedIds.length}
            totalChecklist={bundle.checklistItems.length}
            bundle={bundle}
          />
        )}

        {activeTab === 'scenarios' && (
          <ScenariosView
            selectedScenarioId={selectedScenarioId}
            onSelectScenario={handleSelectScenario}
            onJumpToTools={() => handleSelectTab('tools')}
            bundle={bundle}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            completedIds={completedIds}
            onToggleItem={handleToggleChecklistItem}
            onResetChecklist={handleResetChecklist}
            onPrintPocketCard={handlePrintPocketCard}
            bundle={bundle}
          />
        )}

        {activeTab === 'tools' && <ToolsView bundle={bundle} />}

        {activeTab === 'law' && <LawAndMythsView bundle={bundle} />}
      </main>

      <Footer
        onPrintPocketCard={handlePrintPocketCard}
        isDark={isDark}
        bundle={bundle}
      />

      <EmergencyDrawer
        open={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        onPrintPocketCard={handlePrintPocketCard}
        bundle={bundle}
      />

      <PrintPocketCard bundle={bundle} />
    </div>
  );
};

export default App;
