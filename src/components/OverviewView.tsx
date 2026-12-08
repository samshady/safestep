import React, { useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  PhoneCall,
  ShoppingBag,
  Map,
  CheckSquare,
  Users,
} from 'lucide-react';
import {
  EMERGENCY_CONTACTS,
  EVIDENCE_LAYERS,
  CORE_HABITS,
  ESD_PRINCIPLES,
  BYSTANDER_5DS,
} from '../data/emergency';
import { SCENARIOS } from '../data/scenarios';
import { SAFETY_TOOLS } from '../data/tools';
import type { ActiveTab } from './Header';

interface OverviewViewProps {
  onSelectTab: (tab: ActiveTab) => void;
  onJumpToScenario: (scenarioId: string) => void;
  onOpenEmergency: () => void;
  completedCount: number;
  totalChecklist: number;
}

const FEATURED_TOOL_IDS = [
  'wendo-course',
  'nora-app',
  'vantamo-alarm',
  'tiiwee-door-wedge',
  'ko-stop-scrunchie',
  'resqme-whistle',
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  onSelectTab,
  onJumpToScenario,
  onOpenEmergency,
  completedCount,
  totalChecklist,
}) => {
  const [expandedRank, setExpandedRank] = useState<number | null>(null);
  const [activeFramework, setActiveFramework] = useState<'esd' | '5ds'>('esd');

  const quickNumbers = EMERGENCY_CONTACTS.slice(0, 4);
  const featuredTools = FEATURED_TOOL_IDS.map((id) =>
    SAFETY_TOOLS.find((t) => t.id === id)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="flex flex-col gap-16 sm:gap-20 pb-6">
      {/* Asymmetric Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2 sm:pt-4">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
            What actually keeps women safer in Germany.
          </h1>

          <p className="text-lg sm:text-[1.15rem] text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Evidence-based habits, free German SOS tools, clear law, and vetted gear you can buy directly. Harm is always on the perpetrator; this guide just stacks the odds in your favour.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelectTab('scenarios')}
              className="tactile-btn px-6 py-3.5 rounded-2xl text-base font-bold gap-2 border"
              style={{
                backgroundColor: 'var(--accent-teal)',
                color: 'var(--bg-surface)',
                borderColor: 'var(--accent-teal)',
              }}
            >
              <Map className="w-4 h-4" />
              <span>Pick a situation</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('tools')}
              className="tactile-btn px-6 py-3.5 rounded-2xl text-base font-semibold gap-2 border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <ShoppingBag className="w-4 h-4 text-[var(--accent-teal)]" />
              <span>Shop vetted gear</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('checklist')}
              className="tactile-btn px-5 py-3.5 rounded-2xl text-base font-semibold gap-2 border"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <CheckSquare className="w-4 h-4" />
              <span>
                5-min setup{completedCount > 0 ? ` (${completedCount}/${totalChecklist})` : ''}
              </span>
            </button>
          </div>
        </div>

        <figure className="lg:col-span-6 m-0">
          <div className="editorial-plate">
            <img
              src="./images/hero-walk.webp"
              alt="Editorial illustration of a woman walking calmly along a softly lit European street at twilight"
              className="w-full h-auto block object-cover aspect-[16/10]"
            />
          </div>
        </figure>
      </section>

      {/* Direct Emergency Numbers Strip */}
      <section
        aria-label="Key German emergency numbers"
        className="border-y border-[var(--border-subtle)] py-5"
      >
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          {quickNumbers.map((item) => (
            <a
              key={item.id}
              href={item.telHref}
              className="group flex flex-col gap-0.5 min-h-[44px] justify-center"
            >
              <span className="font-mono font-bold text-xl sm:text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent-teal)] transition-colors whitespace-nowrap">
                {item.number}
              </span>
              <span className="text-sm font-semibold text-[var(--text-secondary)]">
                {item.name}
              </span>
            </a>
          ))}

          <div className="col-span-2 lg:col-span-1 flex lg:justify-end">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="tactile-btn w-full lg:w-auto px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
              style={{
                backgroundColor: 'var(--accent-rose-bg)',
                color: 'var(--accent-rose)',
                borderColor: 'var(--accent-rose-border)',
              }}
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>All numbers &amp; nora</span>
            </button>
          </div>
        </div>
      </section>

      {/* Visual Top Picks Shelf (Real Product Photos + Direct Buy Right on Home) */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
              Top picks at a glance
            </h2>
            <p className="text-base text-[var(--text-secondary)] mt-1">
              Legal across Germany and easy to use under pressure.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('tools')}
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <span>Browse all 18 items</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <article
              key={tool.id}
              className="rounded-3xl border overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div
                  className="h-44 w-full flex items-center justify-center overflow-hidden border-b"
                  style={{
                    backgroundColor: tool.imageFit === 'cover' ? 'var(--bg-sunken)' : '#ffffff',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <img
                    src={tool.image}
                    alt={tool.name}
                    loading="lazy"
                    className={
                      tool.imageFit === 'cover'
                        ? 'w-full h-full object-cover'
                        : tool.isAppIcon
                          ? 'w-24 h-24 object-contain rounded-[22px] shadow-md'
                          : 'max-h-36 max-w-[78%] object-contain'
                    }
                  />
                </div>
                <div className="p-4 flex flex-col gap-1.5">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)] leading-snug">
                      {tool.name}
                    </h3>
                    <span className="font-mono font-bold text-sm text-[var(--accent-teal)]">
                      {tool.priceDisplay}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-snug">
                    {tool.summary}
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4 pt-1">
                <a
                  href={tool.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn w-full px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
                  style={{
                    backgroundColor: 'var(--accent-teal-bg)',
                    color: 'var(--accent-teal)',
                    borderColor: 'var(--accent-teal-border)',
                  }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{tool.buyLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Evidence Stack: Magazine Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight text-[var(--text-primary)]">
            What works best, in order
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Trials and German police data put courses, phone setup, and noise ahead of sprays. Tap any row to see the source study.
          </p>

          <figure className="m-0 pt-1">
            <div className="editorial-plate">
              <img
                src="./images/evidence-training.webp"
                alt="Editorial illustration of two women practising a grounded boundary stance in a sunlit studio"
                className="w-full h-auto block object-cover aspect-[4/3]"
                loading="lazy"
              />
            </div>
            <figcaption className="text-sm text-[var(--text-muted)] mt-2.5">
              893-student trial (NEJM 2015): empowerment self-defence cut completed rape by{' '}
              <strong className="text-[var(--text-primary)]">46%</strong> and attempts by{' '}
              <strong className="text-[var(--text-primary)]">63%</strong>.
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 flex flex-col">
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
              <div
                key={layer.rank}
                className="editorial-row py-5 first:border-t-0 first:pt-0"
              >
                <button
                  type="button"
                  onClick={() => setExpandedRank(isOpen ? null : layer.rank)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-start justify-between gap-4 min-h-[48px]"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono font-bold text-2xl leading-none text-[var(--accent-teal)] pt-0.5 shrink-0">
                      0{layer.rank}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                          {layer.title}
                        </h3>
                        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${badgeClass}`}>
                          {layer.verdict}
                        </span>
                      </div>
                      <p className="text-base text-[var(--text-secondary)] leading-snug">
                        {layer.summary}
                      </p>
                    </div>
                  </div>

                  <span className="w-11 h-11 rounded-full flex items-center justify-center bg-[var(--bg-sunken)] text-[var(--text-primary)] shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pl-11 pt-3 flex flex-col gap-2">
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {layer.evidence}
                    </p>
                    <a
                      href={layer.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-teal)] hover:underline w-fit min-h-[44px]"
                    >
                      <span>Source: {layer.sourceLabel}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* BKA Domestic & Partner Violence Band */}
      <section className="editorial-band p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <figure className="lg:col-span-5 m-0">
            <div className="editorial-plate">
              <img
                src="./images/support-network.webp"
                alt="Editorial illustration of two friends talking over tea at a warmly lit kitchen table"
                className="w-full h-auto block object-cover aspect-[16/10]"
                loading="lazy"
              />
            </div>
          </figure>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full phase-badge-rose w-fit">
              BKA 2025 Germany data
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight text-[var(--text-primary)]">
              The biggest risk is often a partner or ex-partner
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              In 2025, <strong className="text-[var(--text-primary)]">142,830 women and girls</strong> in Germany suffered partner violence, and <strong className="text-[var(--text-primary)]">130 of 209</strong> domestic homicide victims were killed by a partner or ex. Keychain gadgets do not fix that. Knowing <strong className="font-mono text-[var(--text-primary)] whitespace-nowrap">116&nbsp;016</strong> (which also advises friends) and having a trusted contact do.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onJumpToScenario('relationship-stalking')}
                className="tactile-btn px-5 py-2.5 rounded-xl text-sm font-bold gap-2 border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-rose)',
                  borderColor: 'var(--accent-rose-border)',
                }}
              >
                <span>Anti-stalking &amp; exit guide</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="tel:116016"
                className="tactile-btn px-5 py-2.5 rounded-xl text-sm font-bold gap-2 border"
                style={{
                  backgroundColor: 'var(--accent-rose-bg)',
                  color: 'var(--accent-rose)',
                  borderColor: 'var(--accent-rose-border)',
                }}
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call 116&nbsp;016</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Habits & Response Models */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
            Three daily habits
          </h2>
          <div className="flex flex-col">
            {CORE_HABITS.map((habit) => (
              <div
                key={habit.title}
                className="editorial-row py-4 first:border-t-0 first:pt-0"
              >
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {habit.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1 leading-snug">
                  {habit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
              In-the-moment steps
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
                className="tactile-btn px-3.5 py-2 rounded-lg text-sm font-bold"
                style={
                  activeFramework === 'esd'
                    ? { backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                For yourself (ESD)
              </button>
              <button
                type="button"
                aria-pressed={activeFramework === '5ds'}
                onClick={() => setActiveFramework('5ds')}
                className="tactile-btn px-3.5 py-2 rounded-lg text-sm font-bold gap-1.5"
                style={
                  activeFramework === '5ds'
                    ? { backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                <Users className="w-4 h-4" />
                <span>Helping others (5Ds)</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            {(activeFramework === 'esd' ? ESD_PRINCIPLES : BYSTANDER_5DS).map((item) => (
              <div
                key={item.title}
                className="editorial-row py-3.5 first:border-t-0 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
              >
                <span className="sm:col-span-4 font-display font-bold text-base text-[var(--accent-teal)]">
                  {item.title}
                </span>
                <p className="sm:col-span-8 text-sm sm:text-base text-[var(--text-secondary)] leading-snug">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Situation Index */}
      <section className="flex flex-col gap-5">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
          Pick your situation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onJumpToScenario(scenario.id)}
              className="editorial-row text-left py-4 px-2 flex flex-col gap-1.5 hover:bg-[var(--bg-sunken)]/50 rounded-xl transition-colors min-h-[92px]"
            >
              <div className="flex items-center justify-between gap-3 w-full">
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {scenario.shortTitle}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-[var(--accent-teal)] icon-arrow shrink-0" />
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-snug">
                {scenario.summary}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
