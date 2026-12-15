import React, { useMemo, useState } from 'react';
import {
  Search,
  Plane,
  ExternalLink,
  ShoppingBag,
  PlayCircle,
  X,
} from 'lucide-react';
import type { ToolCategory, AgeRule, SafetyTool } from '../data/tools';
import { formatUi } from '../i18n';
import type { SiteBundle } from '../i18n';
import { ToolDemoModal } from './ToolDemoModal';

interface ToolsViewProps {
  bundle: SiteBundle;
}

export const ToolsView: React.FC<ToolsViewProps> = ({ bundle }) => {
  const { ui, tools, toolCategories } = bundle;
  const [activeCategory, setActiveCategory] = useState<'all' | 'top' | ToolCategory>('all');
  const [flightSafeOnly, setFlightSafeOnly] = useState(false);
  const [under20Only, setUnder20Only] = useState(false);
  const [ageFilter, setAgeFilter] = useState<'all' | AgeRule>('all');
  const [query, setQuery] = useState('');
  const [activeDemoTool, setActiveDemoTool] = useState<SafetyTool | null>(null);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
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
  }, [tools, activeCategory, flightSafeOnly, under20Only, ageFilter, query]);

  const resetFilters = () => {
    setActiveCategory('all');
    setFlightSafeOnly(false);
    setUnder20Only(false);
    setAgeFilter('all');
    setQuery('');
  };

  return (
    <div className="flex flex-col gap-8 pb-6">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[var(--text-primary)]">
            {ui['tl.h1']}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
            {ui['tl.lead']}
          </p>
        </div>

        <figure className="lg:col-span-5 m-0">
          <div className="editorial-plate">
            <img
              src="./images/gear-everyday.webp"
              alt="Flat-lay illustration of everyday personal safety items"
              className="w-full h-auto block object-cover aspect-[16/10]"
            />
          </div>
        </figure>
      </section>

      <section className="border-y border-[var(--border-subtle)] py-4 flex flex-col gap-3.5">
        <div className="flex flex-wrap gap-2">
          {toolCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="tactile-btn px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border text-center leading-tight cursor-pointer"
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
              className="tactile-btn px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold gap-2 border text-left sm:text-center leading-tight cursor-pointer"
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
              <Plane className="w-4 h-4 shrink-0" />
              <span>{ui['tl.flightSafe']}</span>
            </button>

            <button
              type="button"
              aria-pressed={under20Only}
              onClick={() => setUnder20Only((v) => !v)}
              className="tactile-btn px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border text-center leading-tight cursor-pointer"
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
              {ui['tl.under20']}
            </button>

            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--text-secondary)] pl-0.5 max-w-full">
              <span className="shrink-0">{ui['tl.age']}</span>
              <select
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value as 'all' | AgeRule)}
                className="min-h-[44px] min-w-0 max-w-full rounded-xl border px-3 py-1.5 text-sm font-semibold bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"
              >
                <option value="all">{ui['tl.age.all']}</option>
                <option value="any">{ui['tl.age.any']}</option>
                <option value="14+">{ui['tl.age.14']}</option>
                <option value="18+">{ui['tl.age.18']}</option>
              </select>
            </label>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui['tl.search.placeholder']}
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

      <div className="flex items-center justify-between text-sm text-[var(--text-muted)] -mt-3">
        <span className="font-mono">
          {formatUi(ui['tl.showing'], { n: filteredTools.length, total: tools.length })}
        </span>
        {(activeCategory !== 'all' || flightSafeOnly || under20Only || ageFilter !== 'all' || query) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-semibold text-[var(--accent-teal)] hover:underline min-h-[44px] px-2.5 inline-flex items-center"
          >
            {ui['tl.reset']}
          </button>
        )}
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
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
                  className="relative h-52 w-full flex items-center justify-center overflow-hidden border-b"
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
                          ? 'w-28 h-28 object-contain rounded-[24px] shadow-md'
                          : 'max-h-44 max-w-[82%] object-contain'
                    }
                  />

                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {tool.topPick && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#0b5d63] text-white shadow-xs">
                        {ui['tl.topPick']}
                      </span>
                    )}
                    {!tool.flightSafe && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#9b0f2f] text-white shadow-xs">
                        {ui['tl.noFlights']}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <h2 className="font-display font-bold text-lg text-[var(--text-primary)] leading-snug">
                      {tool.name}
                    </h2>
                    <span className="font-mono font-bold text-base text-[var(--accent-teal)]">
                      {tool.priceDisplay}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`font-semibold px-2.5 py-0.5 rounded-full ${
                        tool.legalEverywhere ? 'phase-badge-sage' : 'phase-badge-amber'
                      }`}
                    >
                      {tool.legalBadge}
                    </span>
                    <span className="text-[var(--text-muted)]">{tool.shopOrProvider}</span>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-snug pt-0.5">
                    {tool.summary}
                  </p>

                  <p className="text-sm text-[var(--text-muted)] leading-snug">
                    <strong className="text-[var(--accent-amber)]">{ui['tl.catch']} </strong>
                    {tool.watchOutFor}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setActiveDemoTool(tool)}
                  data-testid={`how-it-works-${tool.id}`}
                  className="tactile-btn w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold gap-2 border text-center leading-snug cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-teal-bg)',
                    color: 'var(--accent-teal)',
                    borderColor: 'var(--accent-teal-border)',
                  }}
                >
                  <PlayCircle className="w-4 h-4 shrink-0" />
                  <span>{ui['tl.howItWorks']}</span>
                </button>

                <a
                  href={tool.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn w-full px-4 py-2.5 rounded-xl text-sm font-bold gap-2 border text-center leading-snug"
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

                {tool.secondaryBuyUrl && tool.secondaryBuyLabel && (
                  <a
                    href={tool.secondaryBuyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn w-full px-4 py-2.5 rounded-xl text-sm font-semibold gap-1.5 border text-center leading-snug"
                    style={{
                      backgroundColor: 'var(--bg-base)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span>{tool.secondaryBuyLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="editorial-band p-10 text-center flex flex-col items-center gap-4">
          <p className="font-display font-bold text-xl text-[var(--text-primary)]">
            {ui['tl.empty.title']}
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
            {ui['tl.empty.btn']}
          </button>
        </div>
      )}

      <ToolDemoModal
        tool={activeDemoTool}
        onClose={() => setActiveDemoTool(null)}
        bundle={bundle}
      />
    </div>
  );
};
