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
    <div className="flex flex-col gap-6">
      {/* Header & Progress Bar */}
      <section className="surface-card p-5 sm:p-7 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
              5-Minute Readiness Setup
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              High-impact steps you can finish right now on your phone or bag without spending a euro. Pick the ones that fit your routine.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrintPocketCard}
              className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border"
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
                className="tactile-btn px-3.5 py-2.5 rounded-xl text-xs font-semibold gap-1.5 border"
                style={{
                  backgroundColor: 'var(--bg-sunken)',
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

        {/* Progress Meter & Privacy Assurance */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-xs sm:text-sm">
            <span className="font-mono font-bold text-[var(--text-primary)] whitespace-nowrap">
              {doneCount} of {total} completed ({percent}%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Lock className="w-3.5 h-3.5 text-[var(--accent-teal)] shrink-0" />
              <span>Saved only on this device. Nothing leaves your browser.</span>
            </span>
          </div>

          <div
            className="w-full h-3 rounded-full overflow-hidden border"
            style={{
              backgroundColor: 'var(--bg-sunken)',
              borderColor: 'var(--border-subtle)',
            }}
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

      {/* Grouped Checkable Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CHECKLIST_GROUPS.map((group) => {
          const items = CHECKLIST_ITEMS.filter((i) => i.group === group.id);
          const groupDone = items.filter((i) => completedIds.includes(i.id)).length;

          return (
            <section key={group.id} className="surface-card p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div>
                  <h2 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)]">
                    {group.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                    {group.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full phase-badge-teal shrink-0">
                  {groupDone}/{items.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {items.map((item) => {
                  const checked = completedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onToggleItem(item.id)}
                      className="text-left rounded-2xl border p-3.5 sm:p-4 flex items-start gap-3.5 transition-colors min-h-[56px]"
                      style={{
                        backgroundColor: checked ? 'var(--accent-teal-bg)' : 'var(--bg-base)',
                        borderColor: checked ? 'var(--accent-teal-border)' : 'var(--border-subtle)',
                      }}
                    >
                      <span
                        className="w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors"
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
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-sm font-bold leading-snug ${
                              checked
                                ? 'line-through text-[var(--text-muted)]'
                                : 'text-[var(--text-primary)]'
                            }`}
                          >
                            {item.lead}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                            <Clock className="w-3 h-3" />
                            <span>{item.timeEstimate}</span>
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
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
