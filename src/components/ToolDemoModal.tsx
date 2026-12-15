import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, ExternalLink, ShoppingBag, Video } from 'lucide-react';
import type { SafetyTool } from '../data/tools';
import type { SiteBundle } from '../i18n';
import { formatUi } from '../i18n';
import { ToolDemoIllustration } from './ToolDemoIllustration';

interface ToolDemoModalProps {
  tool: SafetyTool | null;
  onClose: () => void;
  bundle: SiteBundle;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ToolDemoModal: React.FC<ToolDemoModalProps> = ({ tool, onClose, bundle }) => {
  const { ui } = bundle;
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [paused, setPaused] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!tool) return;
    setStep(0);
    setPaused(
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    );
  }, [tool]);

  useEffect(() => {
    if (!tool || paused) return;
    const timer = window.setInterval(() => {
      setStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [tool, paused]);

  useEffect(() => {
    if (!tool) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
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
  }, [tool, onClose]);

  if (!tool) return null;
  const activeStep = tool.demo.steps[step];

  return (
    <div
      className="screen-only fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-demo-modal-title"
    >
      <div
        className="drawer-backdrop fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="drawer-panel relative z-10 w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-5 sm:p-6 shadow-2xl flex flex-col gap-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="shrink-0 flex items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex flex-col gap-1 min-w-0">
            <h2
              id="tool-demo-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] leading-snug"
            >
              {tool.name}
            </h2>
            <span
              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full w-fit ${
                tool.legalEverywhere ? 'phase-badge-sage' : 'phase-badge-amber'
              }`}
            >
              {tool.legalBadge}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={ui['tl.demo.close']}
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

        <div className="shrink-0 rounded-2xl overflow-hidden border border-[var(--border-subtle)]">
          <ToolDemoIllustration
            kind={tool.demo.kind}
            toolId={tool.id}
            step={step}
            paused={paused}
            ariaLabel={`${tool.name}: ${activeStep.title}. ${activeStep.detail}`}
          />
        </div>

        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2" role="group" aria-label={ui['tl.demo.stepLabel']}>
            {([0, 1, 2] as const).map((idx) => {
              const isCurrent = step === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => {
                    setStep(idx);
                    setPaused(true);
                  }}
                  className="tactile-btn min-w-[44px] min-h-[44px] px-3 rounded-xl text-sm font-bold border"
                  style={
                    isCurrent
                      ? {
                          backgroundColor: 'var(--accent-teal)',
                          color: 'var(--bg-surface)',
                          borderColor: 'var(--accent-teal)',
                        }
                      : {
                          backgroundColor: 'var(--bg-base)',
                          color: 'var(--text-secondary)',
                          borderColor: 'var(--border-subtle)',
                        }
                  }
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={!paused}
            className="tactile-btn min-h-[44px] px-3.5 rounded-xl text-sm font-semibold gap-1.5 border"
            style={{
              backgroundColor: 'var(--bg-base)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {paused ? <Play className="w-4 h-4 shrink-0" /> : <Pause className="w-4 h-4 shrink-0" />}
            <span>{paused ? ui['tl.demo.play'] : ui['tl.demo.pause']}</span>
          </button>
        </div>

        <ol className="shrink-0 flex flex-col gap-2 m-0 p-0 list-none">
          {tool.demo.steps.map((s, idx) => {
            const isCurrent = step === idx;
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(idx as 0 | 1 | 2);
                    setPaused(true);
                  }}
                  className="w-full text-left rounded-2xl border p-3.5 transition-colors cursor-pointer flex items-start gap-3"
                  style={
                    isCurrent
                      ? {
                          backgroundColor: 'var(--accent-teal-bg)',
                          borderColor: 'var(--accent-teal-border)',
                        }
                      : {
                          backgroundColor: 'var(--bg-base)',
                          borderColor: 'var(--border-subtle)',
                        }
                  }
                >
                  <span
                    className="w-7 h-7 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    style={
                      isCurrent
                        ? { backgroundColor: 'var(--accent-teal)', color: 'var(--bg-surface)' }
                        : { backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' }
                    }
                  >
                    {idx + 1}
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-display font-bold text-sm text-[var(--text-primary)] leading-snug">
                      {formatUi(ui['tl.demo.stepHeading'], { n: idx + 1, title: s.title })}
                    </span>
                    <span className="text-sm text-[var(--text-secondary)] leading-snug">{s.detail}</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="shrink-0 flex flex-col gap-2 pt-3 border-t border-[var(--border-subtle)]">
          {tool.demo.videoUrl && (
            <div className="flex flex-col gap-1">
              <a
                href={tool.demo.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border text-center"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Video className="w-4 h-4 shrink-0" />
                <span>{tool.demo.videoLabel || ui['tl.demo.watchVideo']}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <p className="text-xs text-[var(--text-muted)] text-center m-0">{ui['tl.demo.videoNote']}</p>
            </div>
          )}

          <a
            href={tool.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border text-center"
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
      </div>
    </div>
  );
};
