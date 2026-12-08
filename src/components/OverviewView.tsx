import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  HeartHandshake,
  PhoneCall,
  CheckSquare,
  Map,
  Package,
  Users,
} from 'lucide-react';
import {
  EVIDENCE_LAYERS,
  CORE_HABITS,
  ESD_PRINCIPLES,
  BYSTANDER_5DS,
} from '../data/emergency';
import { SCENARIOS } from '../data/scenarios';
import type { ActiveTab } from './Header';

interface OverviewViewProps {
  onSelectTab: (tab: ActiveTab) => void;
  onJumpToScenario: (scenarioId: string) => void;
  onOpenEmergency: () => void;
  completedCount: number;
  totalChecklist: number;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  onSelectTab,
  onJumpToScenario,
  onOpenEmergency,
  completedCount,
  totalChecklist,
}) => {
  const [expandedRank, setExpandedRank] = useState<number | null>(1);
  const [activeFramework, setActiveFramework] = useState<'esd' | '5ds'>('esd');

  return (
    <div className="flex flex-col gap-10">
      {/* Hero & Calm Triage Opening */}
      <section className="surface-card p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[var(--text-primary)]">
              Calm preparation, real evidence, and clear German law.
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Practical personal safety options for women and girls in Germany. No fearmongering, no pink-washed gadgets, and zero victim-blaming: perpetrators cause harm, never your route, clothing, or choices. This guide simply helps stack the odds in your favour.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectTab('scenarios')}
                className="tactile-btn px-5 py-3 rounded-2xl text-sm font-bold gap-2 border"
                style={{
                  backgroundColor: 'var(--accent-teal)',
                  color: 'var(--bg-surface)',
                  borderColor: 'var(--accent-teal)',
                }}
              >
                <Map className="w-4 h-4" />
                <span>Pick Your Situation</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTab('checklist')}
                className="tactile-btn px-5 py-3 rounded-2xl text-sm font-semibold gap-2 border"
                style={{
                  backgroundColor: 'var(--bg-sunken)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <CheckSquare className="w-4 h-4 text-[var(--accent-teal)]" />
                <span>
                  5-Min Phone Setup{' '}
                  {completedCount > 0 ? `(${completedCount}/${totalChecklist})` : ''}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTab('tools')}
                className="tactile-btn px-4 py-3 rounded-2xl text-sm font-semibold gap-2 border"
                style={{
                  backgroundColor: 'transparent',
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Package className="w-4 h-4" />
                <span>Vetted Gear & Courses</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Bottom-Line Quick Answer & Instant Helpline Strip */}
          <div
            className="lg:col-span-5 rounded-2xl border p-5 flex flex-col gap-4"
            style={{
              backgroundColor: 'var(--bg-base)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-lg text-[var(--text-primary)]">
                The 30-second bottom line
              </h2>
              <span className="font-mono text-xs px-2.5 py-1 rounded-full phase-badge-teal font-semibold whitespace-nowrap shrink-0">
                Germany 2026
              </span>
            </div>

            <ul className="flex flex-col gap-2.5 text-sm text-[var(--text-secondary)]">
              <li className="flex gap-2.5">
                <span className="font-mono font-bold text-[var(--accent-teal)] shrink-0">01</span>
                <span>
                  <strong className="text-[var(--text-primary)]">Best impact:</strong> a WenDo assertiveness &amp; self-defence course (€25 to €98) plus free phone tools (<strong className="text-[var(--text-primary)]">nora</strong>, <strong className="text-[var(--text-primary)]">Heimwegtelefon</strong>, <strong className="text-[var(--text-primary)]">116 016</strong>).
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono font-bold text-[var(--accent-teal)] shrink-0">02</span>
                <span>
                  <strong className="text-[var(--text-primary)]">Best everyday carry:</strong> a loud personal alarm clipped outside your bag (€18 to €25) and a compact visibility torch.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono font-bold text-[var(--accent-amber)] shrink-0">03</span>
                <span>
                  <strong className="text-[var(--text-primary)]">Why police advise against sprays:</strong> pepper spray increases user injury risk (wind blowback, close struggle) and is illegal on flights and in NL, BE, UK, and DK.
                </span>
              </li>
            </ul>

            <button
              type="button"
              onClick={onOpenEmergency}
              className="tactile-btn w-full px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
              style={{
                backgroundColor: 'var(--accent-rose-bg)',
                color: 'var(--accent-rose)',
                borderColor: 'var(--accent-rose-border)',
              }}
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Emergency Numbers: 110 · 112 · 116 016</span>
            </button>
          </div>
        </div>
      </section>

      {/* Evidence Stack: Ranked 1 to 4 with Expandable Proof */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
              What actually reduces risk, in order
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
              Most gadget lists start with weapons. Clinical trials and German police data put habits, training, and human support first.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {EVIDENCE_LAYERS.map((layer) => {
            const isOpen = expandedRank === layer.rank;
            const badgeClass =
              layer.phase === 'teal'
                ? 'phase-badge-teal'
                : layer.phase === 'sky'
                  ? 'phase-badge-sky'
                  : layer.phase === 'amber'
                    ? 'phase-badge-amber'
                    : 'phase-badge-rose';

            return (
              <div key={layer.rank} className="surface-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedRank(isOpen ? null : layer.rank)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 min-h-[56px]"
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                    <span
                      className={`font-mono font-bold text-sm w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${badgeClass}`}
                    >
                      0{layer.rank}
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                          {layer.title}
                        </h3>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${badgeClass}`}>
                          {layer.verdict}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {layer.summary}
                      </p>
                    </div>
                  </div>

                  <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--bg-sunken)] text-[var(--text-muted)] shrink-0 mt-0.5 sm:mt-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{
                      backgroundColor: 'var(--bg-base)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
                      <strong className="text-[var(--text-primary)]">Evidence: </strong>
                      {layer.evidence}
                    </p>
                    <a
                      href={layer.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn px-3.5 py-2 rounded-xl text-xs font-semibold gap-1.5 border shrink-0 self-start sm:self-center"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span>{layer.sourceLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Honest Reality Callout: BKA 2025 Partner & Domestic Violence */}
      <section
        className="rounded-2xl border p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        style={{
          backgroundColor: 'var(--accent-rose-bg)',
          borderColor: 'var(--accent-rose-border)',
        }}
      >
        <div className="flex items-start gap-3.5 max-w-3xl">
          <span
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--accent-rose-border)',
              color: 'var(--accent-rose)',
            }}
          >
            <HeartHandshake className="w-5 h-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)]">
              The biggest risk is often not a stranger in an alley
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              In 2025 BKA data for Germany, <strong className="text-[var(--text-primary)]">142,830 women and girls</strong> experienced violence by a partner or ex-partner, and <strong className="text-[var(--text-primary)]">130 of 209</strong> domestic homicide victims were killed by a partner or ex-partner. Keychain alarms do not solve this. Knowing <strong className="font-mono text-[var(--text-primary)]">116 016</strong> (which also advises friends) and having a trusted contact do.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onJumpToScenario('relationship-stalking')}
          className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--accent-rose-border)',
            color: 'var(--accent-rose)',
          }}
        >
          <span>Anti-Stalking &amp; Support Plan</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </section>

      {/* Core Habits + Interactive ESD / 5Ds Switcher */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 surface-card p-5 sm:p-6 flex flex-col gap-4">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
            Three habits, not three hundred rules
          </h2>
          <div className="flex flex-col gap-4">
            {CORE_HABITS.map((habit) => (
              <div
                key={habit.title}
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                  {habit.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                  <strong className="text-[var(--text-primary)]">{habit.lead} </strong>
                  {habit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 surface-card p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
              In-the-moment response models
            </h2>
            <div
              className="inline-flex p-1 rounded-xl border w-fit"
              style={{
                backgroundColor: 'var(--bg-sunken)',
                borderColor: 'var(--border-subtle)',
              }}
              role="group"
              aria-label="Response frameworks"
            >
              <button
                type="button"
                aria-pressed={activeFramework === 'esd'}
                onClick={() => setActiveFramework('esd')}
                className="tactile-btn px-3.5 py-1.5 rounded-lg text-xs font-bold"
                style={
                  activeFramework === 'esd'
                    ? { backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                For Yourself (ESD 5)
              </button>
              <button
                type="button"
                aria-pressed={activeFramework === '5ds'}
                onClick={() => setActiveFramework('5ds')}
                className="tactile-btn px-3.5 py-1.5 rounded-lg text-xs font-bold gap-1.5"
                style={
                  activeFramework === '5ds'
                    ? { backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                <Users className="w-3.5 h-3.5" />
                <span>Helping Others (5Ds)</span>
              </button>
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)]">
            {activeFramework === 'esd'
              ? 'Empowerment Self-Defence (ESD) gives a simple ladder under stress, from early boundary setting to getting help.'
              : 'Right To Be\'s 5Ds give safe, practical ways to interrupt street harassment without escalating physical danger.'}
          </p>

          <div className="flex flex-col gap-2.5">
            {(activeFramework === 'esd' ? ESD_PRINCIPLES : BYSTANDER_5DS).map((item) => (
              <div
                key={item.title}
                className="rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span className="font-display font-bold text-sm text-[var(--accent-teal)] sm:w-40 shrink-0">
                  {item.title}
                </span>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)]">{item.lead} </strong>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fast Entry Grid: Jump Straight to a Situation */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
            Jump straight to your situation
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
            Each playbook strips away everything irrelevant and shows only Before, During, If Something Feels Off, and the 2 to 4 tools that fit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onJumpToScenario(scenario.id)}
              className="surface-card interactive-card text-left p-5 flex flex-col justify-between gap-3 min-h-[120px]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {scenario.shortTitle}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-[var(--accent-teal)] icon-arrow shrink-0 mt-1" />
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {scenario.summary}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
