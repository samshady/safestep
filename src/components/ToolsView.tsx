import React, { useMemo, useState } from 'react';
import {
  Search,
  Plane,
  ExternalLink,
  ShoppingBag,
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
    <div className="flex flex-col gap-10 pb-6">
      {/* Editorial Split Header + Flat-Lay Gear Illustration */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[var(--text-primary)]">
            Vetted gear, apps, and courses
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Most "self-defence" gadgets online are junk or illegal in Germany. These 17 tools, free apps, and WenDo courses were checked against German law and December 2026 German retail prices, with direct buy links below.
          </p>
        </div>

        <figure className="lg:col-span-5 m-0">
          <div className="editorial-plate">
            <img
              src="./images/gear-everyday.webp"
              alt="Flat-lay editorial illustration of a keychain personal alarm, compact flashlight, phone map route, drink-cover scrunchie, and door wedge"
              className="w-full h-auto block object-cover aspect-[16/10]"
            />
          </div>
        </figure>
      </section>

      {/* Clean Open Filter Bar (No Boxed Container Clutter) */}
      <section className="border-y border-[var(--border-subtle)] py-5 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {TOOL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="tactile-btn px-3.5 py-2 rounded-xl text-sm font-semibold border"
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
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={flightSafeOnly}
              onClick={() => setFlightSafeOnly((v) => !v)}
              className="tactile-btn px-3.5 py-2 rounded-xl text-sm font-semibold gap-2 border"
              style={
                flightSafeOnly
                  ? {
                      backgroundColor: 'var(--accent-sage-bg)',
                      color: 'var(--accent-sage)',
                      borderColor: 'var(--accent-sage-border)',
                    }
                  : {
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }
              }
            >
              <Plane className="w-4 h-4" />
              <span>Legal Everywhere &amp; Flight-Safe</span>
            </button>

            <button
              type="button"
              aria-pressed={under20Only}
              onClick={() => setUnder20Only((v) => !v)}
              className="tactile-btn px-3.5 py-2 rounded-xl text-sm font-semibold border"
              style={
                under20Only
                  ? {
                      backgroundColor: 'var(--accent-sky-bg)',
                      color: 'var(--accent-sky)',
                      borderColor: 'var(--accent-sky-border)',
                    }
                  : {
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }
              }
            >
              Free or Under €20
            </button>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] pl-1">
              <span>Age:</span>
              <select
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value as 'all' | AgeRule)}
                className="min-h-[44px] rounded-xl border px-3 py-1.5 text-sm font-semibold bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"
              >
                <option value="all">All ages</option>
                <option value="any">No age limit</option>
                <option value="14+">14+ (PTB sprays)</option>
                <option value="18+">18+ only</option>
              </select>
            </label>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter gear, apps, courses..."
              aria-label="Filter gear, apps, and courses"
              className="w-full min-h-[44px] rounded-xl border pl-10 pr-11 py-2 text-sm bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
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
      <div className="flex items-center justify-between text-sm text-[var(--text-muted)] -mt-4">
        <span className="font-mono">
          Showing {filteredTools.length} of {SAFETY_TOOLS.length} vetted items
        </span>
        {(activeCategory !== 'all' || flightSafeOnly || under20Only || ageFilter !== 'all' || query) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-semibold text-[var(--accent-teal)] hover:underline min-h-[44px] px-2.5 inline-flex items-center"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Spacious Editorial Shoppable Directory (Hairline Dividers, Prominent Buy Buttons) */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              className="editorial-row py-7 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {tool.topPick && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full phase-badge-teal">
                      Top Pick
                    </span>
                  )}
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      tool.legalEverywhere ? 'phase-badge-sage' : 'phase-badge-amber'
                    }`}
                  >
                    {tool.legalBadge}
                  </span>
                  {!tool.flightSafe && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full phase-badge-rose">
                      No flights
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
                    {tool.name}
                  </h2>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-1">
                    <span className="font-mono font-bold text-lg text-[var(--accent-teal)]">
                      {tool.priceDisplay}
                    </span>
                    <span className="text-sm text-[var(--text-muted)]">
                      {tool.shopOrProvider}
                    </span>
                  </div>
                </div>

                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {tool.summary}
                </p>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--accent-amber)]">Catch: </strong>
                  {tool.watchOutFor}
                </p>

                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  <strong>Verdict: </strong>
                  {tool.verdict}
                </p>
              </div>

              {/* Direct Purchase & Evidence Actions */}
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

                {tool.sourceUrl !== tool.buyUrl && (
                  <a
                    href={tool.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--accent-teal)] hover:underline min-h-[44px] px-2"
                  >
                    <span>Test / info</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="editorial-band p-10 text-center flex flex-col items-center gap-4">
          <p className="font-display font-bold text-xl text-[var(--text-primary)]">
            No items match those filters
          </p>
          <p className="text-base text-[var(--text-secondary)]">
            Clear your search or toggles to see all 17 vetted items.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="tactile-btn px-5 py-2.5 rounded-xl text-sm font-bold border"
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
