import React from 'react';
import { Globe } from 'lucide-react';
import type { Lang } from '../i18n';

interface LanguageSwitcherProps {
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
  isDark?: boolean;
  variant?: 'compact' | 'footer';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  lang,
  onSelectLang,
  isDark = false,
  variant = 'compact',
}) => {
  const isDe = lang === 'de';

  if (variant === 'footer') {
    return (
      <div
        role="group"
        aria-label={isDe ? 'Sprache wählen' : 'Choose language'}
        translate="no"
        className="inline-flex items-center gap-0.5 text-sm shrink-0"
      >
        <Globe
          className="w-4 h-4 mr-1.5 text-[var(--text-muted)] shrink-0"
          aria-hidden="true"
        />
        <button
          type="button"
          lang="en"
          onClick={() => onSelectLang('en')}
          aria-pressed={!isDe}
          className={`min-h-[44px] px-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            !isDe
              ? 'font-bold text-[var(--text-primary)] underline decoration-2 underline-offset-4 decoration-[var(--accent-teal)]'
              : 'font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          }`}
        >
          English
        </button>
        <span aria-hidden="true" className="text-[var(--border-strong)] select-none px-0.5">
          /
        </span>
        <button
          type="button"
          lang="de"
          onClick={() => onSelectLang('de')}
          aria-pressed={isDe}
          className={`min-h-[44px] px-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            isDe
              ? 'font-bold text-[var(--text-primary)] underline decoration-2 underline-offset-4 decoration-[var(--accent-teal)]'
              : 'font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          }`}
        >
          Deutsch
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={isDe ? 'Sprache wählen' : 'Choose language'}
      translate="no"
      className="inline-flex items-center rounded-xl border p-0.5 shrink-0"
      style={{
        backgroundColor: 'var(--bg-sunken)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <Globe
        className="w-3.5 h-3.5 ml-2 mr-1 text-[var(--text-muted)] hidden sm:block shrink-0"
        aria-hidden="true"
      />
      <div className="relative grid grid-cols-2 items-center overflow-hidden rounded-[10px]">
        {/* Smooth sliding active thumb */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-[10px] shadow-xs transition-transform duration-200 ease-out"
          style={{
            backgroundColor: 'var(--accent-teal)',
            transform: isDe ? 'translateX(100%)' : 'translateX(0%)',
          }}
        />
        <button
          type="button"
          lang="en"
          onClick={() => onSelectLang('en')}
          aria-pressed={!isDe}
          aria-label="English"
          title="English"
          className="relative z-10 min-h-[44px] min-w-[38px] sm:min-w-[42px] px-2.5 font-mono text-xs font-bold rounded-[10px] cursor-pointer whitespace-nowrap"
          style={{
            color: !isDe ? (isDark ? '#11111b' : '#ffffff') : 'var(--text-secondary)',
          }}
        >
          EN
        </button>
        <button
          type="button"
          lang="de"
          onClick={() => onSelectLang('de')}
          aria-pressed={isDe}
          aria-label="Deutsch"
          title="Deutsch"
          className="relative z-10 min-h-[44px] min-w-[38px] sm:min-w-[42px] px-2.5 font-mono text-xs font-bold rounded-[10px] cursor-pointer whitespace-nowrap"
          style={{
            color: isDe ? (isDark ? '#11111b' : '#ffffff') : 'var(--text-secondary)',
          }}
        >
          DE
        </button>
      </div>
    </div>
  );
};
