/**
 * @file clients/portfolio/src/components/sections/Location03Technology.tsx
 * @description Location 03 — The Technology District: 6 technical categories with zero fake percentages.
 */

import React, { useState } from 'react';
import { TECHNICAL_CATEGORIES } from '../../data/portfolioData.js';
import type { TechCategoryDomain } from '../../types/portfolio.types.js';
import { IconChevronRight } from '../ui/Icons.js';

export interface Location03TechnologyProps {
  readonly onNextLocationClick: () => void;
}

export const Location03Technology: React.FC<Location03TechnologyProps> = ({ onNextLocationClick }) => {
  const [selectedDomain, setSelectedDomain] = useState<TechCategoryDomain | 'ALL'>('ALL');

  const filteredCategories = selectedDomain === 'ALL'
    ? TECHNICAL_CATEGORIES
    : TECHNICAL_CATEGORIES.filter((c) => c.domain === selectedDomain);

  return (
    <section
      id="location-technology"
      aria-label="Location 03: The Technology District"
      className="space-y-6"
    >
      {/* Header */}
      <div className="space-y-2 border-b border-white/[0.10] pb-5">
        <p className="font-mono text-xs text-[#45D6E6] tabular-nums">
          Station 03 · The Technology District
        </p>
        <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#F3F2ED] leading-tight">
          Production Capabilities &amp; Technology Taxonomy
        </h2>
        <p className="text-sm font-body text-[#A7B2C0]">
          Verified tech stack supported by production implementations
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Technology Domain Filters">
        <button
          type="button"
          role="tab"
          aria-selected={selectedDomain === 'ALL'}
          onClick={() => setSelectedDomain('ALL')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-editorial tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45D6E6] ${
            selectedDomain === 'ALL'
              ? 'bg-[#45D6E6] text-[#0B1017] font-semibold'
              : 'bg-[#141D29] text-[#A7B2C0] hover:text-[#F3F2ED] border border-white/[0.10]'
          }`}
        >
          All Domains ({TECHNICAL_CATEGORIES.length})
        </button>
        {TECHNICAL_CATEGORIES.map((cat) => (
          <button
            key={cat.domain}
            type="button"
            role="tab"
            aria-selected={selectedDomain === cat.domain}
            onClick={() => setSelectedDomain(cat.domain)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45D6E6] ${
              selectedDomain === cat.domain
                ? 'bg-[#45D6E6] text-[#0B1017] font-semibold'
                : 'bg-[#141D29] text-[#A7B2C0] hover:text-[#F3F2ED] border border-white/[0.10]'
            }`}
          >
            {cat.domain}
          </button>
        ))}
      </div>

      {/* 6 Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCategories.map((cat, idx) => (
          <div
            key={cat.domain}
            className="p-5 rounded-xl bg-[#141D29] border border-white/[0.10] hover:border-white/[0.18] transition-colors duration-editorial flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-xs text-[#45D6E6] tabular-nums">
                0{idx + 1} · Stack domain
              </span>
              <h3 className="font-display font-semibold text-[#F3F2ED] text-base mt-1.5">
                {cat.domain}
              </h3>
              <p className="text-xs text-[#A7B2C0] mt-1 font-body leading-relaxed">
                {cat.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.08] flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-[#CBD5E1]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Trigger */}
      <div className="pt-4 border-t border-white/[0.10] flex justify-end">
        <button
          type="button"
          onClick={onNextLocationClick}
          className="cwe-btn-secondary text-xs"
        >
          <span>Proceed to Project Exhibition District</span>
          <IconChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};
