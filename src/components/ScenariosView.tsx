import React from 'react';
import {
  Moon,
  Wine,
  Train,
  Briefcase,
  Home,
  Car,
  ShieldAlert,
  Sparkles,
  Gift,
  CheckCircle2,
  Eye,
  AlertTriangle,
  ExternalLink,
  Info,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { SCENARIOS } from '../data/scenarios';
import type { ScenarioPlaybook } from '../data/scenarios';
import { SAFETY_TOOLS } from '../data/tools';

interface ScenariosViewProps {
  selectedScenarioId: string;
  onSelectScenario: (id: string) => void;
  onJumpToTools: () => void;
}

const getScenarioIcon = (icon: ScenarioPlaybook['icon']) => {
  const cls = 'w-4 h-4 shrink-0';
  switch (icon) {
    case 'moon':
      return <Moon className={cls} />;
    case 'wine':
      return <Wine className={cls} />;
    case 'train':
      return <Train className={cls} />;
    case 'suitcase':
      return <Briefcase className={cls} />;
    case 'home':
      return <Home className={cls} />;
    case 'car':
      return <Car className={cls} />;
    case 'shield-alert':
      return <ShieldAlert className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'gift':
      return <Gift className={cls} />;
  }
};

export const ScenariosView: React.FC<ScenariosViewProps> = ({
  selectedScenarioId,
  onSelectScenario,
  onJumpToTools,
}) => {
  const activeScenario =
    SCENARIOS.find((s) => s.id === selectedScenarioId) ?? SCENARIOS[0];

  const matchedTools = activeScenario.recommendedToolIds
    .map((id) => SAFETY_TOOLS.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="flex flex-col gap-12 pb-6">
      {/* Editorial Split Header + Illustration */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[var(--text-primary)]">
            {activeScenario.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            {activeScenario.summary}
          </p>

          {/* Situation Switcher Pills */}
          <div
            className="flex flex-wrap gap-2 pt-1"
            role="group"
            aria-label="Safety situations"
          >
            {SCENARIOS.map((scenario) => {
              const isActive = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectScenario(scenario.id)}
                  className="tactile-btn px-3.5 py-2 rounded-xl text-sm font-semibold gap-2 border"
                  style={
                    isActive
                      ? {
                          backgroundColor: 'var(--accent-teal)',
                          color: 'var(--bg-surface)',
                          borderColor: 'var(--accent-teal)',
                        }
                      : {
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-secondary)',
                          borderColor: 'var(--border-subtle)',
                        }
                  }
                >
                  {getScenarioIcon(scenario.icon)}
                  <span>{scenario.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <figure className="lg:col-span-5 m-0">
          <div className="editorial-plate">
            <img
              src={
                activeScenario.id === 'relationship-stalking' || activeScenario.id === 'giving-gift'
                  ? './images/support-network.webp'
                  : activeScenario.id === 'walking-night'
                    ? './images/hero-walk.webp'
                    : './images/travel-transit.webp'
              }
              alt="Editorial safety scene illustration"
              className="w-full h-auto block object-cover aspect-[16/10]"
            />
          </div>
        </figure>
      </section>

      {/* Open 3-Column Editorial Triage Columns (Separated by Hairlines, Comfortable 16px Prose) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 border-t border-[var(--border-subtle)] pt-10">
        {/* Phase 1: Before */}
        <div className="flex flex-col gap-5">
          <span className="px-3 py-1 rounded-full text-sm font-bold phase-badge-teal inline-flex items-center gap-1.5 w-fit">
            <CheckCircle2 className="w-4 h-4" />
            <span>Before</span>
          </span>
          <ul className="flex flex-col gap-5">
            {activeScenario.before.map((step) => (
              <li key={step.lead} className="text-base text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)] block mb-1 font-display text-lg">
                  {step.lead}
                </strong>
                {step.detail}
              </li>
            ))}
          </ul>
        </div>

        {/* Phase 2: During */}
        <div className="flex flex-col gap-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
          <span className="px-3 py-1 rounded-full text-sm font-bold phase-badge-amber inline-flex items-center gap-1.5 w-fit">
            <Eye className="w-4 h-4" />
            <span>During</span>
          </span>
          <ul className="flex flex-col gap-5">
            {activeScenario.during.map((step) => (
              <li key={step.lead} className="text-base text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)] block mb-1 font-display text-lg">
                  {step.lead}
                </strong>
                {step.detail}
              </li>
            ))}
          </ul>
        </div>

        {/* Phase 3: If Something Feels Off */}
        <div className="flex flex-col gap-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
          <span className="px-3 py-1 rounded-full text-sm font-bold phase-badge-rose inline-flex items-center gap-1.5 w-fit">
            <AlertTriangle className="w-4 h-4" />
            <span>If something feels off</span>
          </span>
          <ul className="flex flex-col gap-5">
            {activeScenario.ifOff.map((step) => (
              <li key={step.lead} className="text-base text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)] block mb-1 font-display text-lg">
                  {step.lead}
                </strong>
                {step.detail}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Germany-Specific Note */}
      {activeScenario.germanNote && (
        <div
          className="rounded-2xl border p-5 flex items-start gap-3.5"
          style={{
            backgroundColor: 'var(--accent-sky-bg)',
            borderColor: 'var(--accent-sky-border)',
          }}
        >
          <Info className="w-5 h-5 text-[var(--accent-sky)] shrink-0 mt-0.5" />
          <p className="text-base text-[var(--text-primary)] leading-relaxed">
            <strong>Germany note: </strong>
            {activeScenario.germanNote}
          </p>
        </div>
      )}

      {/* Shoppable Matched Gear Section */}
      <section className="flex flex-col gap-6 border-t border-[var(--border-subtle)] pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
              Gear &amp; apps that fit this situation
            </h2>
            <p className="text-base text-[var(--text-secondary)] mt-1">
              Direct links to German shops and official providers (checked December 2026).
            </p>
          </div>
          <button
            type="button"
            onClick={onJumpToTools}
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <span>See all 17 vetted items</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
          {matchedTools.map((tool) => (
            <article
              key={tool.id}
              className="editorial-row py-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    {tool.name}
                  </h3>
                  <span className="font-mono font-bold text-base text-[var(--accent-teal)]">
                    {tool.priceDisplay}
                  </span>
                </div>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {tool.summary}
                </p>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  <strong className="text-[var(--accent-amber)]">Catch: </strong>
                  {tool.watchOutFor}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={tool.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
                  style={{
                    backgroundColor: 'var(--accent-teal)',
                    color: 'var(--bg-surface)',
                    borderColor: 'var(--accent-teal)',
                  }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{tool.buyLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {tool.secondaryBuyUrl && tool.secondaryBuyLabel && (
                  <a
                    href={tool.secondaryBuyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn px-3.5 py-2.5 rounded-xl text-sm font-semibold gap-1.5 border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span>{tool.secondaryBuyLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    tool.legalEverywhere ? 'phase-badge-sage' : 'phase-badge-amber'
                  }`}
                >
                  {tool.legalBadge}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
