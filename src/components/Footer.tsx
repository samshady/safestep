import React from 'react';
import { ExternalLink, Printer } from 'lucide-react';
import type { SiteBundle } from '../i18n';
import { SafeStepLogo } from './SafeStepLogo';

interface FooterProps {
  onPrintPocketCard: () => void;
  isDark: boolean;
  bundle: SiteBundle;
}

export const Footer: React.FC<FooterProps> = ({
  onPrintPocketCard,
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
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-[65ch]">
          <div className="flex flex-wrap items-center gap-2.5 text-[var(--text-primary)] font-display font-bold text-lg">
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

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={onPrintPocketCard}
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{ui['ft.print']}</span>
          </button>

          <a
            href="https://samshady.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <span>samshady.dev Hub</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </footer>
  );
};
