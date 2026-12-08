import React from 'react';
import {
  Ban,
  Plane,
  ExternalLink,
  Scale,
  CheckCircle2,
} from 'lucide-react';
import {
  GERMAN_LAW_ROWS,
  TRAVEL_AND_PRIVACY_RULES,
  DO_NOT_BUY_ITEMS,
  MYTH_FACT_CHECKS,
} from '../data/lawAndMyths';

export const LawAndMythsView: React.FC = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
          German Law, Red-Flag Items &amp; Fact-Checks
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          Online safety lists frequently mix up US and German law, repeat inflated decibel claims, or recommend prohibited keychain weapons. Everything below was checked against German statutes (WaffG, StGB, BMG, TDDDG) and independent tests in December 2026. General information, not legal advice.
        </p>
      </div>

      {/* Section 1: German Law Reference Table (collapses to stacked cards at <=700px) */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <Scale className="w-5 h-5 text-[var(--accent-teal)]" />
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
            Buying, carrying, and using in Germany
          </h2>
        </div>

        <div className="surface-card responsive-table-wrap overflow-hidden p-0 sm:p-2">
          <table className="responsive-table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
                <th className="py-3 px-4">Item</th>
                <th className="py-3 px-4">Legal Status</th>
                <th className="py-3 px-4">Age</th>
                <th className="py-3 px-4">Carrying Limits</th>
                <th className="py-3 px-4">Main Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-sm">
              {GERMAN_LAW_ROWS.map((row) => {
                const badgeClass =
                  row.statusTone === 'sage'
                    ? 'phase-badge-sage'
                    : row.statusTone === 'amber'
                      ? 'phase-badge-amber'
                      : 'phase-badge-rose';

                return (
                  <tr key={row.item} className="align-top">
                    <td
                      data-label="Item"
                      className="py-3.5 px-4 font-display font-bold text-[var(--text-primary)]"
                    >
                      {row.item}
                    </td>
                    <td data-label="Legal Status" className="py-3.5 px-4">
                      <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-lg ${badgeClass}`}>
                        {row.status}
                      </span>
                    </td>
                    <td
                      data-label="Age"
                      className="py-3.5 px-4 font-mono text-xs sm:text-sm text-[var(--text-primary)]"
                    >
                      {row.age}
                    </td>
                    <td
                      data-label="Carrying Limits"
                      className="py-3.5 px-4 text-[var(--text-secondary)] leading-relaxed"
                    >
                      {row.carryLimits}
                    </td>
                    <td
                      data-label="Main Risk"
                      className="py-3.5 px-4 text-[var(--text-secondary)] leading-relaxed"
                    >
                      {row.mainRisk}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Travel & Privacy Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {TRAVEL_AND_PRIVACY_RULES.map((rule) => (
            <div key={rule.title} className="surface-card p-4 sm:p-5 flex items-start gap-3">
              <Plane className="w-4 h-4 text-[var(--accent-sky)] shrink-0 mt-1" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                  {rule.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {rule.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Explicit "Do Not Buy" Red-Flag Watchlist */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <Ban className="w-5 h-5 text-[var(--accent-rose)]" />
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
            Do not buy: illegal or dangerous traps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {DO_NOT_BUY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-2.5"
              style={{
                backgroundColor: 'var(--accent-rose-bg)',
                borderColor: 'var(--accent-rose-border)',
              }}
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.reason}
                </p>
              </div>
              <span
                className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg w-fit border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent-rose-border)',
                  color: 'var(--accent-rose)',
                }}
              >
                {item.statute}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Myths vs. Evidence Fact-Check */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-[var(--accent-teal)]" />
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
            Myths &amp; marketing claims checked against evidence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MYTH_FACT_CHECKS.map((check) => {
            const badgeClass =
              check.verdictTone === 'rose'
                ? 'phase-badge-rose'
                : check.verdictTone === 'amber'
                  ? 'phase-badge-amber'
                  : 'phase-badge-teal';

            return (
              <article
                key={check.claim}
                className="surface-card p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-2">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full w-fit ${badgeClass}`}>
                    {check.verdict}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                    {check.claim}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {check.reality}
                  </p>
                </div>

                <a
                  href={check.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal)] hover:underline w-fit min-h-[44px] px-1"
                >
                  <span>Source: {check.sourceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
