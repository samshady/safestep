import React from 'react';
import { ExternalLink, Printer, Shield } from 'lucide-react';

interface FooterProps {
  onPrintPocketCard: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onPrintPocketCard }) => {
  return (
    <footer
      className="screen-only mt-12 border-t py-8 px-4 sm:px-6"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-[var(--text-primary)] font-display font-bold text-base">
            <Shield className="w-4 h-4 text-[var(--accent-teal)]" />
            <span>SafeStep</span>
            <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-[var(--bg-sunken)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
              Checked Dec 2026
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            I put this guide together from verified German statutes, police prevention guidance, clinical trials, and December 2026 retail price checks. It is general information, not legal advice. Zero tracking, zero analytics, and zero accounts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onPrintPocketCard}
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border"
            style={{
              backgroundColor: 'var(--bg-sunken)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Printer className="w-4 h-4" />
            <span>Print Pocket Card</span>
          </button>

          <a
            href="https://samshady.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border"
            style={{
              backgroundColor: 'var(--bg-sunken)',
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
