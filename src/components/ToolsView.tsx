import React, { useMemo, useState } from 'react';
import {
  Search,
  Plane,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { SAFETY_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import type { ToolCategory, AgeRule } from '../data/tools';

export const ToolsView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'top' | ToolCategory>('all');
  const [flightSafeOnly, setFlightSafeOnly] = useState(false);
  const [under20Only, setUnder20Only] = useState(false);
  const [ageFilter, setAgeFilter] = useState<'all' | AgeRule>('all');
  const [query, setQuery] = useState('');

  const filteredTools = useMemo(() => {
    return SAFETY_TOOLS.filter((tool) => {
      if (activeCategory === 'top' && !tool.topPick) return false;
      if (activeCategory !== 'all' && activeCategory !== 'top' && tool.category !== activeCategory) {
        return false;
      }
      if (flightSafeOnly && (!tool.legalEverywhere || !tool.flightSafe)) return false;
      if (under20Only && tool.priceBucket !== 'free' && tool.priceBucket !== 'under-20') {
        return false;
      }
      if (ageFilter !== 'all' && tool.ageRule !== ageFilter) return false;

      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.summary.toLowerCase().includes(q) ||
          tool.watchOutFor.toLowerCase().includes(q) ||
          tool.shopOrProvider.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, flightSafeOnly, under20Only, ageFilter, query]);

  const resetFilters = () => {
    setActiveCategory('all');
    setFlightSafeOnly(false);
    setUnder20Only(false);
    setAgeFilter('all');
    setQuery('');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
          Vetted Gear, Courses &amp; Free Digital Tools
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          Every recommendation includes live December 2026 German retail pricing and an honest limitation check. Prices drift over time, so verify on the retailer page before ordering.
        </p>
      </div>

      {/* Clean Filter Surface */}
      <section className="surface-card p-4 sm:p-5 flex flex-col gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {TOOL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="tactile-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border"
                style={
                  isActive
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
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Practical Toggles & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={flightSafeOnly}
              onClick={() => setFlightSafeOnly((v) => !v)}
              className="tactile-btn px-3.5 py-2 rounded-xl text-xs font-semibold gap-1.5 border"
              style={
                flightSafeOnly
                  ? {
                      backgroundColor: 'var(--accent-sage-bg)',
                      color: 'var(--accent-sage)',
                      borderColor: 'var(--accent-sage-border)',
                    }
                  : {
                      backgroundColor: 'var(--bg-base)',
                      color: 'var(--text-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }
              }
            >
              <Plane className="w-3.5 h-3.5" />
              <span>Legal Everywhere &amp; Flight-Safe</span>
            </button>

            <button
              type="button"
              aria-pressed={under20Only}
              onClick={() => setUnder20Only((v) => !v)}
              className="tactile-btn px-3.5 py-2 rounded-xl text-xs font-semibold border"
              style={
                under20Only
                  ? {
                      backgroundColor: 'var(--accent-sky-bg)',
                      color: 'var(--accent-sky)',
                      borderColor: 'var(--accent-sky-border)',
                    }
                  : {
                      backgroundColor: 'var(--bg-base)',
                      color: 'var(--text-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }
              }
            >
              Free or Under €20
            </button>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] pl-1">
              <span>Age:</span>
              <select
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value as 'all' | AgeRule)}
                className="min-h-[44px] rounded-xl border px-3 py-1.5 text-xs font-semibold bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)]"
              >
                <option value="all">All ages</option>
                <option value="any">No age limit</option>
                <option value="14+">14+ (PTB sprays)</option>
                <option value="18+">18+ only</option>
              </select>
            </label>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter gear, apps, courses..."
              aria-label="Filter gear, apps, and courses"
              className="w-full min-h-[44px] rounded-xl border pl-10 pr-11 py-2 text-sm bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter text"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-xl"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-[var(--text-muted)]">
        <span className="font-mono">
          Showing {filteredTools.length} of {SAFETY_TOOLS.length} vetted items
        </span>
        {(activeCategory !== 'all' || flightSafeOnly || under20Only || ageFilter !== 'all' || query) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[var(--accent-teal)] hover:underline min-h-[44px] px-2.5 inline-flex items-center"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Vetted Recommendation Cards */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              className="surface-card p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display font-bold text-lg text-[var(--text-primary)]">
                        {tool.name}
                      </h2>
                      {tool.topPick && (
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full phase-badge-teal shrink-0">
                          Top Pick
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {tool.shopOrProvider}
                    </span>
                  </div>

                  <span className="font-mono font-bold text-xs sm:text-sm px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-primary)] w-fit max-w-full">
                    {tool.priceDisplay}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {tool.summary}
                </p>

                {/* Honest Limitation Callout */}
                <div
                  className="rounded-xl border p-3.5 flex items-start gap-2.5"
                  style={{
                    backgroundColor: 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <AlertCircle className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <strong className="text-[var(--text-primary)]">Watch out for: </strong>
                    {tool.watchOutFor}
                  </p>
                </div>

                {/* Clear Verdict */}
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-sage)] shrink-0 mt-0.5" />
                  <span>
                    <strong>Verdict: </strong>
                    {tool.verdict}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      tool.legalEverywhere ? 'phase-badge-sage' : 'phase-badge-amber'
                    }`}
                  >
                    {tool.legalBadge}
                  </span>
                  {tool.flightSafe ? (
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[var(--bg-sunken)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      Flight-safe
                    </span>
                  ) : (
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full phase-badge-rose">
                      Not for cabin/flights
                    </span>
                  )}
                </div>

                <a
                  href={tool.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn px-3 py-1.5 rounded-xl text-xs font-semibold gap-1.5 border"
                  style={{
                    backgroundColor: 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>Verify ({tool.checkedDate})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="surface-card p-10 text-center flex flex-col items-center gap-3">
          <p className="font-display font-bold text-lg text-[var(--text-primary)]">
            No items match those filters
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Try clearing the price, age, or search filter to see all vetted recommendations.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="tactile-btn px-4 py-2 rounded-xl text-sm font-bold border"
            style={{
              backgroundColor: 'var(--accent-teal)',
              color: 'var(--bg-surface)',
              borderColor: 'var(--accent-teal)',
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
