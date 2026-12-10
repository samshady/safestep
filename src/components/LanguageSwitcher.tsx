import React from 'react';
import { Globe } from 'lucide-react';
import type { Lang } from '../i18n';

interface LanguageSwitcherProps {
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  lang,
  onSelectLang,
}) => {
  const isDe = lang === 'de';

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
        {/* Quiet elevated sliding thumb (matches Vercel / Linear / iOS segmented controls) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-[9px] border shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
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
          className="relative z-10 min-h-[44px] min-w-[36px] sm:min-w-[42px] px-2 sm:px-2.5 font-mono text-xs font-bold rounded-[9px] cursor-pointer whitespace-nowrap"
          style={{
            color: !isDe ? 'var(--text-primary)' : 'var(--text-muted)',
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
          className="relative z-10 min-h-[44px] min-w-[36px] sm:min-w-[42px] px-2 sm:px-2.5 font-mono text-xs font-bold rounded-[9px] cursor-pointer whitespace-nowrap"
          style={{
            color: isDe ? 'var(--text-primary)' : 'var(--text-muted)',
          }}
        >
          DE
        </button>
      </div>
    </div>
  );
};
