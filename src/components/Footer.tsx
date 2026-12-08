import React from 'react';
import { ExternalLink, Printer } from 'lucide-react';
import type { Lang, SiteBundle } from '../i18n';
import { SafeStepLogo } from './SafeStepLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FooterProps {
  onPrintPocketCard: () => void;
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
  isDark: boolean;
  bundle: SiteBundle;
}

export const Footer: React.FC<FooterProps> = ({
  onPrintPocketCard,
  lang,
  onSelectLang,
  isDark,
  bundle,
}) => {
  const { ui } = bundle;

  return (
    <footer
      className="screen-only mt-16 border-t py-10 px-4 sm:px-6"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-sunken)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)] font-display font-bold text-lg">
              <SafeStepLogo isDark={isDark} className="w-7 h-7 shrink-0" />
              <span>
                Safe<span className="text-[var(--accent-teal)]">Step</span>
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)] whitespace-nowrap">
                {ui['ft.badge']}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {ui['ft.note']}
            </p>
          </div>

          <button
            type="button"
            onClick={onPrintPocketCard}
            className="tactile-btn w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{ui['ft.print']}</span>
          </button>
        </div>

        {/* Quiet bottom utility strip (Apple / Linear / Vercel footer pattern) */}
        <div
          className="border-t pt-4 flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <LanguageSwitcher
            lang={lang}
            onSelectLang={onSelectLang}
            isDark={isDark}
            variant="footer"
          />

          <a
            href="https://samshady.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-2 rounded-lg text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
          >
            <span>samshady.dev Hub</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </footer>
  );
};
