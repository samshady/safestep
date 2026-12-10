import React from 'react';
import {
  PhoneCall,
  Sun,
  Moon,
  Compass,
  Map,
  CheckSquare,
  Package,
  Scale,
} from 'lucide-react';
import type { Lang, SiteBundle } from '../i18n';
import { SafeStepLogo } from './SafeStepLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

export type ActiveTab = 'overview' | 'scenarios' | 'checklist' | 'tools' | 'law';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
  onOpenEmergency: () => void;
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
  onSelectLang,
  onOpenEmergency,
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
      <div className="max-w-6xl mx-auto px-2.5 sm:px-6">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2 py-2 sm:py-2.5">
          {/* Brand Logo + Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('overview')}
            className="flex items-center gap-1.5 sm:gap-3 text-left rounded-xl pr-0.5 sm:pr-1 min-h-[44px] sm:min-h-[48px] shrink-0 group cursor-pointer"
          >
            <SafeStepLogo
              isDark={isDark}
              className="w-9 h-9 sm:w-12 sm:h-12 shrink-0 transition-transform duration-200 group-hover:scale-[1.04]"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-display font-extrabold text-lg sm:text-2xl tracking-tight whitespace-nowrap">
                <span className="text-[var(--text-primary)]">Safe</span>
                <span className="text-[var(--accent-teal)]">Step</span>
              </span>
              <span className="text-xs font-medium text-[var(--text-muted)] hidden sm:inline whitespace-nowrap">
                {ui['brand.subtitle']}
              </span>
            </span>
          </button>

          {/* Desktop Navigation Inline (xl+) */}
          <nav aria-label="Primary guide sections" className="hidden xl:flex items-center gap-1 shrink-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="tactile-btn px-3 py-2 rounded-xl text-sm font-semibold gap-1.5 border whitespace-nowrap shrink-0 cursor-pointer"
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

          {/* Utility Controls: 110 / Help, EN | DE Segmented Toggle, Theme Toggle */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="tactile-btn px-2 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold gap-1 sm:gap-1.5 border whitespace-nowrap shrink-0 cursor-pointer"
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

            <LanguageSwitcher lang={lang} onSelectLang={onSelectLang} />

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? ui['hdr.theme.toLight'] : ui['hdr.theme.toDark']}
              title={isDark ? ui['hdr.theme.toLight'] : ui['hdr.theme.toDark']}
              className="tactile-btn relative w-11 h-11 rounded-xl border shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-sunken)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <Sun
                className={`w-4 h-4 transition-[transform,opacity] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  isDark ? '-rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <Moon
                className={`w-4 h-4 absolute transition-[transform,opacity] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  isDark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-75 opacity-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet 5-Column Nav Grid */}
        <nav
          aria-label="Mobile guide sections"
          className="xl:hidden grid grid-cols-5 gap-1 sm:gap-1.5 pb-2 sm:pb-2.5 pt-0.5"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className="tactile-btn flex-col sm:flex-row px-0.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold gap-0.5 sm:gap-1.5 border min-w-0 cursor-pointer"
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
                <span className="leading-tight text-center">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
