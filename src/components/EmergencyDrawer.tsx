import React, { useEffect, useRef } from 'react';
import { X, Phone, ExternalLink, Printer, ShieldAlert } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../data/emergency';

interface EmergencyDrawerProps {
  open: boolean;
  onClose: () => void;
  onPrintPocketCard: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const EmergencyDrawer: React.FC<EmergencyDrawerProps> = ({
  open,
  onClose,
  onPrintPocketCard,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus immediately into the dialog
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="screen-only fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-drawer-title"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-5 sm:p-6 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl flex items-center justify-center phase-badge-rose shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="emergency-drawer-title"
                className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]"
              >
                Germany Emergency & Support Numbers
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Direct dial links and silent options. Save these in your phone favourites today.
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close emergency numbers dialog"
            className="tactile-btn w-11 h-11 rounded-xl border shrink-0"
            style={{
              backgroundColor: 'var(--bg-sunken)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-5">
          {EMERGENCY_CONTACTS.map((contact) => {
            const badgeClass =
              contact.accent === 'rose'
                ? 'phase-badge-rose'
                : contact.accent === 'teal'
                  ? 'phase-badge-teal'
                  : contact.accent === 'sky'
                    ? 'phase-badge-sky'
                    : 'phase-badge-amber';

            return (
              <div
                key={contact.id}
                className="rounded-2xl border p-4 flex flex-col justify-between gap-3"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                      {contact.name}
                    </h3>
                  </div>
                  <span
                    className={`font-mono font-bold text-sm px-2.5 py-1 rounded-lg w-fit ${badgeClass}`}
                  >
                    {contact.number}
                  </span>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {contact.availability}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {contact.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  {contact.telHref && (
                    <a
                      href={contact.telHref}
                      className="tactile-btn flex-1 px-3 py-2 rounded-xl text-xs font-bold gap-1.5 border"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call {contact.number}</span>
                    </a>
                  )}
                  {contact.url && (
                    <a
                      href={contact.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn px-3 py-2 rounded-xl text-xs font-semibold gap-1.5 border"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span>Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <p className="text-xs text-[var(--text-muted)]">
            Tip: Tap <strong>Exit</strong> in the header or press <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--bg-sunken)] border border-[var(--border-subtle)]">Esc</kbd> twice outside this dialog to leave the site instantly.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(onPrintPocketCard, 120);
            }}
            className="tactile-btn px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border shrink-0"
            style={{
              backgroundColor: 'var(--accent-teal-bg)',
              color: 'var(--accent-teal)',
              borderColor: 'var(--accent-teal-border)',
            }}
          >
            <Printer className="w-4 h-4" />
            <span>Print 1-Page Pocket Card</span>
          </button>
        </div>
      </div>
    </div>
  );
};
