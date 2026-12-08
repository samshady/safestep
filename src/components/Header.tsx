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

export type ActiveTab = 'overview' | 'scenarios' | 'checklist' | 'tools' | 'law';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenEmergency: () => void;
  onQuickExit: () => void;
  completedCount: number;
  totalChecklist: number;
}

const NAV_ITEMS: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Start Here', shortLabel: 'Start', icon: <Compass className="w-4 h-4" /> },
  { id: 'scenarios', label: 'By Situation', shortLabel: 'Situations', icon: <Map className="w-4 h-4" /> },
  { id: 'checklist', label: '5-Min Setup', shortLabel: 'Setup', icon: <CheckSquare className="w-4 h-4" /> },
  { id: 'tools', label: 'Vetted Gear', shortLabel: 'Gear', icon: <Package className="w-4 h-4" /> },
  { id: 'law', label: 'DE Law & Myths', shortLabel: 'Law', icon: <Scale className="w-4 h-4" /> },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  onOpenEmergency,
  onQuickExit,
  completedCount,
  totalChecklist,
}) => {
  return (
    <header
      className="screen-only sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        {/* Top Row: Compact Brand + High-Priority Utility Controls */}
        <div className="flex items-center justify-between gap-2 py-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('overview')}
            className="flex items-center gap-2.5 text-left rounded-xl pr-1 min-h-[44px] shrink-0"
          >
            <span
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: 'var(--accent-teal-bg)',
                borderColor: 'var(--accent-teal-border)',
                color: 'var(--accent-teal)',
              }}
            >
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] whitespace-nowrap">
                SafeStep
              </span>
              <span className="text-xs text-[var(--text-muted)] hidden xl:inline whitespace-nowrap">
                Personal safety guide (DE)
              </span>
            </span>
          </button>

          {/* Desktop Navigation Inline (xl+ so 1024px-1279px never clips Quick Exit) */}
          <nav aria-label="Primary guide sections" className="hidden xl:flex items-center gap-1 shrink-0">
            {NAV_ITEMS.map((item) => {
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

          {/* Utility Buttons: Emergency Numbers, Daylight/Night Theme, Quick Exit */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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
              <span>110 / Help</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to daylight mode' : 'Switch to night-vision dark mode'}
              title={isDark ? 'Daylight mode (Catppuccin Latte)' : 'Night-vision mode (Catppuccin Mocha)'}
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
              title="Quick Exit to wetter.de (or press Esc twice)"
              aria-label="Quick exit to neutral weather site"
              className="tactile-btn px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold gap-1.5 border whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-sunken)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="sm:hidden">Exit</span>
              <span className="hidden sm:inline">Quick Exit</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet 5-Column Nav Grid (all 5 tabs always visible with zero clipping) */}
        <nav
          aria-label="Mobile guide sections"
          className="xl:hidden grid grid-cols-5 gap-1.5 pb-2.5 pt-0.5"
        >
          {NAV_ITEMS.map((item) => {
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
