import React from 'react';
import {
  Ban,
  Plane,
  ExternalLink,
  Scale,
  CheckCircle2,
} from 'lucide-react';
import type { SiteBundle } from '../i18n';

interface LawAndMythsViewProps {
  bundle: SiteBundle;
}

export const LawAndMythsView: React.FC<LawAndMythsViewProps> = ({ bundle }) => {
  const { ui, lawRows, travelRules, doNotBuy, myths } = bundle;

  return (
    <div className="flex flex-col gap-16 pb-6">
      <section className="flex flex-col gap-3 pt-2 max-w-[65ch]">
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[var(--text-primary)]">
          {ui['law.h1']}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
          {ui['law.lead']}
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-2.5">
          <Scale className="w-6 h-6 text-[var(--accent-teal)]" />
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
            {ui['law.table.h2']}
          </h2>
        </div>

        <div
          className="responsive-table-wrap rounded-2xl border overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <table className="responsive-table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
                <th className="py-4 px-5">{ui['law.col.item']}</th>
                <th className="py-4 px-5">{ui['law.col.status']}</th>
                <th className="py-4 px-5">{ui['law.col.age']}</th>
                <th className="py-4 px-5">{ui['law.col.limits']}</th>
                <th className="py-4 px-5">{ui['law.col.risk']}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-sm sm:text-base">
              {lawRows.map((row) => {
                const badgeClass =
                  row.statusTone === 'sage'
                    ? 'phase-badge-sage'
                    : row.statusTone === 'amber'
                      ? 'phase-badge-amber'
                      : 'phase-badge-rose';

                return (
                  <tr key={row.item} className="align-top">
                    <td
                      data-label={ui['law.col.item']}
                      className="py-4 px-5 font-display font-bold text-[var(--text-primary)]"
                    >
                      {row.item}
                    </td>
                    <td data-label={ui['law.col.status']} className="py-4 px-5">
                      <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg ${badgeClass}`}>
                        {row.status}
                      </span>
                    </td>
                    <td
                      data-label={ui['law.col.age']}
                      className="py-4 px-5 font-mono text-sm text-[var(--text-primary)]"
                    >
                      {row.age}
                    </td>
                    <td
                      data-label={ui['law.col.limits']}
                      className="py-4 px-5 text-[var(--text-secondary)] leading-relaxed"
                    >
                      {row.carryLimits}
                    </td>
                    <td
                      data-label={ui['law.col.risk']}
                      className="py-4 px-5 text-[var(--text-secondary)] leading-relaxed"
                    >
                      {row.mainRisk}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 pt-2">
          {travelRules.map((rule) => (
            <div key={rule.title} className="editorial-row py-5 flex items-start gap-3.5">
              <Plane className="w-5 h-5 text-[var(--accent-sky)] shrink-0 mt-1" />
              <div className="flex flex-col gap-1 min-w-0 flex-1">
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {rule.title}
                </h3>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {rule.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="rounded-3xl p-5 sm:p-10 flex flex-col gap-6 border"
        style={{
          backgroundColor: 'var(--accent-rose-bg)',
          borderColor: 'var(--accent-rose-border)',
        }}
      >
        <div className="flex items-center gap-3">
          <Ban className="w-6 h-6 text-[var(--accent-rose)] shrink-0" />
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
            {ui['law.dnb.h2']}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          {doNotBuy.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-1.5 border-t pt-4"
              style={{ borderColor: 'var(--accent-rose-border)' }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <span className="font-mono text-xs font-bold text-[var(--accent-rose)]">
                  {item.statute}
                </span>
              </div>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {item.reason}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-6 h-6 text-[var(--accent-teal)]" />
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
            {ui['law.myths.h2']}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
          {myths.map((check) => {
            const badgeClass =
              check.verdictTone === 'rose'
                ? 'phase-badge-rose'
                : check.verdictTone === 'amber'
                  ? 'phase-badge-amber'
                  : 'phase-badge-teal';

            return (
              <article
                key={check.claim}
                className="editorial-row py-6 flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-2">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full w-fit ${badgeClass}`}>
                    {check.verdict}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] leading-snug">
                    {check.claim}
                  </h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    {check.reality}
                  </p>
                </div>

                <a
                  href={check.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-teal)] hover:underline w-fit min-h-[44px]"
                >
                  <span>
                    {ui['ov.source']} {check.sourceLabel}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
