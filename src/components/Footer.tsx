import React from 'react';
import { ExternalLink, Printer, Shield } from 'lucide-react';
import type { SiteBundle } from '../i18n';

interface FooterProps {
  onPrintPocketCard: () => void;
  bundle: SiteBundle;
}

export const Footer: React.FC<FooterProps> = ({ onPrintPocketCard, bundle }) => {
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
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-[var(--text-primary)] font-display font-bold text-lg">
            <Shield className="w-5 h-5 text-[var(--accent-teal)]" />
            <span>SafeStep</span>
            <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
              {ui['ft.badge']}
            </span>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {ui['ft.note']}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onPrintPocketCard}
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Printer className="w-4 h-4" />
            <span>{ui['ft.print']}</span>
          </button>

          <a
            href="https://samshady.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <span>samshady.dev Hub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
