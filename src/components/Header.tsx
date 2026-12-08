import React from 'react';
import {
  ShieldCheck,
  PhoneCall,
  Sun,
  Moon,
  LogOut,
  Compass,
  Map,
  CheckSquare,
  Package,
  Scale,
} from 'lucide-react';
import type { Lang, SiteBundle } from '../i18n';

export type ActiveTab = 'overview' | 'scenarios' | 'checklist' | 'tools' | 'law';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  lang: Lang;
  onToggleLang: () => void;
  onOpenEmergency: () => void;
  onQuickExit: () => void;
  completedCount: number;
  totalChecklist: number;
  bundle: SiteBundle;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  lang,
  onToggleLang,
  onOpenEmergency,
  onQuickExit,
  completedCount,
  totalChecklist,
  bundle,
}) => {
  const { ui } = bundle;

  const navItems: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: ui['nav.overview'], shortLabel: ui['nav.overview.short'], icon: <Compass className="w-4 h-4" /> },
    { id: 'scenarios', label: ui['nav.scenarios'], shortLabel: ui['nav.scenarios.short'], icon: <Map className="w-4 h-4" /> },
    { id: 'checklist', label: ui['nav.checklist'], shortLabel: ui['nav.checklist.short'], icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'tools', label: ui['nav.tools'], shortLabel: ui['nav.tools.short'], icon: <Package className="w-4 h-4" /> },
    { id: 'law', label: ui['nav.law'], shortLabel: ui['nav.law.short'], icon: <Scale className="w-4 h-4" /> },
  ];

  return (
    <header
      className="screen-only sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2 py-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('overview')}
            className="flex items-center gap-2 text-left rounded-xl pr-1 min-h-[44px] shrink-0"
          >
            <span
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: 'var(--accent-teal-bg)',
                borderColor: 'var(--accent-teal-border)',
                color: 'var(--accent-teal)',
              }}
            >
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-extrabold text-base sm:text-xl tracking-tight text-[var(--text-primary)] whitespace-nowrap">
                SafeStep
              </span>
              <span className="text-xs text-[var(--text-muted)] hidden xl:inline whitespace-nowrap">
                {ui['brand.subtitle']}
              </span>
            </span>
          </button>

          {/* Desktop Navigation Inline (xl+ so 1024px-1279px never clips Quick Exit) */}
          <nav aria-label="Primary guide sections" className="hidden xl:flex items-center gap-1 shrink-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="tactile-btn px-3 py-2 rounded-xl text-sm font-semibold gap-1.5 border whitespace-nowrap shrink-0"
                  style={
                    isActive
                      ? {
                          backgroundColor: 'var(--accent-teal)',
                          color: isDark ? '#11111b' : '#ffffff',
                          borderColor: 'var(--accent-teal)',
                        }
                      : {
                          backgroundColor: 'transparent',
                          color: 'var(--text-secondary)',
                          borderColor: 'transparent',
                        }
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.id === 'checklist' && completedCount > 0 && (
                    <span
                      className="font-mono text-xs px-1.5 py-0.5 rounded-md"
                      style={{
                        backgroundColor: isActive
                          ? isDark
                            ? 'rgba(17,17,27,0.22)'
                            : 'rgba(0,0,0,0.24)'
                          : 'var(--bg-sunken)',
                      }}
                    >
                      {completedCount}/{totalChecklist}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Buttons: Emergency, DE Language Toggle, Theme Toggle, Quick Exit */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="tactile-btn px-2.5 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold gap-1.5 border whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--accent-rose-bg)',
                color: 'var(--accent-rose)',
                borderColor: 'var(--accent-rose-border)',
              }}
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span className="sm:hidden">110</span>
              <span className="hidden sm:inline">{ui['hdr.help']}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              aria-pressed={lang === 'de'}
              aria-label={ui['hdr.lang.switch']}
              title={lang === 'de' ? 'Switch to English' : 'Auf Deutsch umstellen'}
              className="tactile-btn w-11 h-11 rounded-xl border font-mono text-xs font-bold shrink-0"
              style={
                lang === 'de'
                  ? {
                      backgroundColor: 'var(--accent-teal)',
                      color: isDark ? '#11111b' : '#ffffff',
                      borderColor: 'var(--accent-teal)',
                    }
                  : {
                      backgroundColor: 'var(--bg-sunken)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }
              }
            >
              DE
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? ui['hdr.theme.toLight'] : ui['hdr.theme.toDark']}
              title={isDark ? ui['hdr.theme.toLight'] : ui['hdr.theme.toDark']}
              className="tactile-btn relative w-11 h-11 rounded-xl border shrink-0"
              style={{
                backgroundColor: 'var(--bg-sunken)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <Sun
                className={`w-4 h-4 transition-transform duration-300 ${
                  isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'
                }`}
              />
              <Moon
                className={`w-4 h-4 absolute transition-transform duration-300 ${
                  isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={onQuickExit}
              title="Quick Exit to wetter.de (Esc x2)"
              aria-label="Quick exit to neutral weather site"
              className="tactile-btn px-2 sm:px-3 py-2 rounded-xl text-xs font-semibold gap-1 border whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-sunken)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="sm:hidden">{ui['hdr.exit.short']}</span>
              <span className="hidden sm:inline">{ui['hdr.exit']}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet 5-Column Nav Grid */}
        <nav
          aria-label="Mobile guide sections"
          className="xl:hidden grid grid-cols-5 gap-1.5 pb-2.5 pt-0.5"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className="tactile-btn flex-col sm:flex-row px-1 sm:px-3 py-1.5 rounded-xl text-xs font-semibold gap-0.5 sm:gap-1.5 border min-w-0"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--accent-teal)',
                        color: isDark ? '#11111b' : '#ffffff',
                        borderColor: 'var(--accent-teal)',
                      }
                    : {
                        backgroundColor: 'var(--bg-sunken)',
                        color: 'var(--text-secondary)',
                        borderColor: 'var(--border-subtle)',
                      }
                }
              >
                {item.icon}
                <span className="truncate max-w-full">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
