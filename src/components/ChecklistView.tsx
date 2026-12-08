import React from 'react';
import { Check, Lock, Printer, RotateCcw, Clock } from 'lucide-react';
import { CHECKLIST_GROUPS, CHECKLIST_ITEMS } from '../data/checklist';

interface ChecklistViewProps {
  completedIds: string[];
  onToggleItem: (id: string) => void;
  onResetChecklist: () => void;
  onPrintPocketCard: () => void;
}

export const ChecklistView: React.FC<ChecklistViewProps> = ({
  completedIds,
  onToggleItem,
  onResetChecklist,
  onPrintPocketCard,
}) => {
  const total = CHECKLIST_ITEMS.length;
  const doneCount = completedIds.length;
  const percent = Math.round((doneCount / total) * 100);

  return (
    <div className="flex flex-col gap-12 pb-6">
      {/* Open Editorial Header & Progress */}
      <section className="flex flex-col gap-6 pt-2">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[var(--text-primary)]">
              5-minute setup checklist
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              The fastest free changes on your phone and keyring. Tick off what fits your routine; everything stays on this device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onPrintPocketCard}
              className="tactile-btn px-5 py-3 rounded-2xl text-sm font-bold gap-2 border"
              style={{
                backgroundColor: 'var(--accent-teal)',
                color: 'var(--bg-surface)',
                borderColor: 'var(--accent-teal)',
              }}
            >
              <Printer className="w-4 h-4" />
              <span>Print 1-Page Pocket Card</span>
            </button>

            {doneCount > 0 && (
              <button
                type="button"
                onClick={onResetChecklist}
                className="tactile-btn px-4 py-3 rounded-2xl text-sm font-semibold gap-1.5 border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar & Device-Only Privacy Note */}
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-sm">
            <span className="font-mono font-bold text-[var(--text-primary)] whitespace-nowrap">
              {doneCount} of {total} completed ({percent}%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
              <Lock className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
              <span>Saved only on this device. Nothing leaves your browser.</span>
            </span>
          </div>

          <div
            className="w-full h-3 rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Readiness setup progress"
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${percent}%`,
                backgroundColor: 'var(--accent-teal)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Open 2-Column Editorial Checklist Groups (Hairline Rows, Comfortable 16px Copy) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12">
        {CHECKLIST_GROUPS.map((group) => {
          const items = CHECKLIST_ITEMS.filter((i) => i.group === group.id);
          const groupDone = items.filter((i) => completedIds.includes(i.id)).length;

          return (
            <section key={group.id} className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3 pb-2">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                    {group.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] mt-0.5">
                    {group.subtitle}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold px-3 py-1 rounded-full phase-badge-teal shrink-0">
                  {groupDone}/{items.length}
                </span>
              </div>

              <div className="flex flex-col">
                {items.map((item) => {
                  const checked = completedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onToggleItem(item.id)}
                      className="editorial-row text-left py-4 px-2 flex items-start gap-4 transition-colors rounded-xl min-h-[56px]"
                      style={
                        checked
                          ? { backgroundColor: 'var(--accent-teal-bg)' }
                          : undefined
                      }
                    >
                      <span
                        className="w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors"
                        style={
                          checked
                            ? {
                                backgroundColor: 'var(--accent-teal)',
                                borderColor: 'var(--accent-teal)',
                                color: 'var(--bg-surface)',
                              }
                            : {
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-strong)',
                              }
                        }
                      >
                        {checked && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      <div className="flex-1 flex flex-col gap-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span
                            className={`text-base font-bold leading-snug ${
                              checked
                                ? 'line-through text-[var(--text-muted)]'
                                : 'text-[var(--text-primary)]'
                            }`}
                          >
                            {item.lead}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] shrink-0">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.timeEstimate}</span>
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
