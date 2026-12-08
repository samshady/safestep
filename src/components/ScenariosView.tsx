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
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
          Situational Playbooks
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Pick one context to see only the relevant steps, local German schemes, and vetted tools. Every playbook follows the same three-phase rhythm so it stays easy to scan under pressure.
        </p>
      </div>

      {/* Situation Pill Switcher */}
      <div
        className="flex flex-wrap gap-2"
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
              className="tactile-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold gap-2 border"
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

      {/* Active Playbook Panel */}
      <article className="surface-card p-5 sm:p-7 flex flex-col gap-6">
        <div className="flex flex-col gap-2 pb-4 border-b border-[var(--border-subtle)]">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
            {activeScenario.title}
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            {activeScenario.summary}
          </p>
        </div>

        {/* Predictable 3-Phase Triage Columns: Before (Teal) -> During (Amber) -> If Off (Rose) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Phase 1: Before */}
          <div
            className="rounded-2xl border p-4 sm:p-5 flex flex-col gap-3.5"
            style={{
              backgroundColor: 'var(--bg-base)',
              borderColor: 'var(--accent-teal-border)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold phase-badge-teal inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Before: Prepare</span>
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {activeScenario.before.map((step) => (
                <li key={step.lead} className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)] block mb-0.5">{step.lead}</strong>
                  {step.detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Phase 2: During */}
          <div
            className="rounded-2xl border p-4 sm:p-5 flex flex-col gap-3.5"
            style={{
              backgroundColor: 'var(--bg-base)',
              borderColor: 'var(--accent-amber-border)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold phase-badge-amber inline-flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                <span>During: Notice &amp; Act</span>
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {activeScenario.during.map((step) => (
                <li key={step.lead} className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)] block mb-0.5">{step.lead}</strong>
                  {step.detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Phase 3: If Something Feels Off */}
          <div
            className="rounded-2xl border p-4 sm:p-5 flex flex-col gap-3.5"
            style={{
              backgroundColor: 'var(--bg-base)',
              borderColor: 'var(--accent-rose-border)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold phase-badge-rose inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>If Something Feels Off</span>
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {activeScenario.ifOff.map((step) => (
                <li key={step.lead} className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)] block mb-0.5">{step.lead}</strong>
                  {step.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Germany-Specific Local Note */}
        {activeScenario.germanNote && (
          <div
            className="rounded-2xl border p-4 flex items-start gap-3"
            style={{
              backgroundColor: 'var(--accent-sky-bg)',
              borderColor: 'var(--accent-sky-border)',
            }}
          >
            <Info className="w-5 h-5 text-[var(--accent-sky)] shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              <strong>Germany note: </strong>
              {activeScenario.germanNote}
            </p>
          </div>
        )}

        {/* Only the 2 to 5 Relevant Tools for This Context */}
        <div className="flex flex-col gap-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)]">
              Tools that actually fit this situation
            </h3>
            <button
              type="button"
              onClick={onJumpToTools}
              className="tactile-btn px-3 py-1.5 rounded-xl text-xs font-semibold gap-1.5 border"
              style={{
                backgroundColor: 'var(--bg-sunken)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span>Browse all vetted gear</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {matchedTools.map((tool) => (
              <div
                key={tool.id}
                className="rounded-2xl border p-4 flex flex-col justify-between gap-3"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-base text-[var(--text-primary)]">
                      {tool.name}
                    </h4>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                      {tool.priceDisplay}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {tool.summary}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    <strong className="text-[var(--accent-amber)]">Watch out for: </strong>
                    {tool.watchOutFor}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      tool.legalEverywhere ? 'phase-badge-sage' : 'phase-badge-amber'
                    }`}
                  >
                    {tool.legalBadge}
                  </span>
                  <a
                    href={tool.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] hover:underline min-h-[44px] px-2"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};
