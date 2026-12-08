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
    <div className="flex flex-col gap-10 pb-6">
      {/* Editorial Split Header + Illustration */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[var(--text-primary)]">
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

      {/* Open 3-Column Editorial Triage */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-[var(--border-subtle)] pt-8">
        <div className="flex flex-col gap-4">
          <span className="px-3 py-1 rounded-full text-sm font-bold phase-badge-teal inline-flex items-center gap-1.5 w-fit">
            <CheckCircle2 className="w-4 h-4" />
            <span>Before</span>
          </span>
          <ul className="flex flex-col gap-4">
            {activeScenario.before.map((step) => (
              <li key={step.lead} className="text-base text-[var(--text-secondary)] leading-snug">
                <strong className="text-[var(--text-primary)] block mb-0.5 font-display text-lg">
                  {step.lead}
                </strong>
                {step.detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
          <span className="px-3 py-1 rounded-full text-sm font-bold phase-badge-amber inline-flex items-center gap-1.5 w-fit">
            <Eye className="w-4 h-4" />
            <span>During</span>
          </span>
          <ul className="flex flex-col gap-4">
            {activeScenario.during.map((step) => (
              <li key={step.lead} className="text-base text-[var(--text-secondary)] leading-snug">
                <strong className="text-[var(--text-primary)] block mb-0.5 font-display text-lg">
                  {step.lead}
                </strong>
                {step.detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
          <span className="px-3 py-1 rounded-full text-sm font-bold phase-badge-rose inline-flex items-center gap-1.5 w-fit">
            <AlertTriangle className="w-4 h-4" />
            <span>If something feels off</span>
          </span>
          <ul className="flex flex-col gap-4">
            {activeScenario.ifOff.map((step) => (
              <li key={step.lead} className="text-base text-[var(--text-secondary)] leading-snug">
                <strong className="text-[var(--text-primary)] block mb-0.5 font-display text-lg">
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
          className="rounded-2xl border p-4 sm:p-5 flex items-start gap-3"
          style={{
            backgroundColor: 'var(--accent-sky-bg)',
            borderColor: 'var(--accent-sky-border)',
          }}
        >
          <Info className="w-5 h-5 text-[var(--accent-sky)] shrink-0 mt-0.5" />
          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-snug">
            <strong>Germany note: </strong>
            {activeScenario.germanNote}
          </p>
        </div>
      )}

      {/* Visual Shoppable Gear Strip With Real Product Photos */}
      <section className="flex flex-col gap-5 border-t border-[var(--border-subtle)] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
            What fits this situation
          </h2>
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
            <span>See all 18 items</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {matchedTools.map((tool) => (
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
                  className="h-40 w-full flex items-center justify-center overflow-hidden border-b"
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
                          ? 'w-20 h-20 object-contain rounded-[18px] shadow-md'
                          : 'max-h-32 max-w-[80%] object-contain'
                    }
                  />
                </div>
                <div className="p-4 flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                      {tool.name}
                    </h3>
                  </div>
                  <span className="font-mono font-bold text-sm text-[var(--accent-teal)]">
                    {tool.priceDisplay}
                  </span>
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
                  className="tactile-btn w-full px-3.5 py-2.5 rounded-xl text-sm font-bold gap-1.5 border"
                  style={{
                    backgroundColor: 'var(--accent-teal)',
                    color: 'var(--bg-surface)',
                    borderColor: 'var(--accent-teal)',
                  }}
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>{tool.buyLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
