/**
 * @file clients/portfolio/src/components/sections/Location05Campus.tsx
 * @description Location 05 — The Engineering Campus: Verified Decembay Technologies internship experience.
 */

import React from 'react';
import { EXPERIENCE_DATA } from '../../data/portfolioData.js';
import { IconCheck, IconChevronRight, IconShield } from '../ui/Icons.js';

export interface Location05CampusProps {
  readonly onNextLocationClick: () => void;
}

export const Location05Campus: React.FC<Location05CampusProps> = ({ onNextLocationClick }) => {
  const exp = EXPERIENCE_DATA[0];

  return (
    <section
      id="location-campus"
      aria-label="Location 05: The Engineering Campus"
      className="space-y-6"
    >
      {/* Header */}
      <div className="space-y-2 border-b border-white/[0.10] pb-5">
        <p className="font-mono text-xs text-[#45D6E6] tabular-nums">
          Station 05 · The Engineering Campus
        </p>
        <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#F3F2ED] leading-tight">
          Professional Industry Experience
        </h2>
        <p className="text-sm font-body text-[#A7B2C0]">
          Verified tenure and production contributions at Decembay Technologies
        </p>
      </div>

      {/* Timeline Card */}
      <div className="p-6 rounded-xl bg-[#141D29] border border-white/[0.10] space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#45D6E6]">
              Industry internship
            </span>
            <h3 className="font-display font-semibold text-[#F3F2ED] text-xl mt-1">
              {exp.role}
            </h3>
            <p className="font-mono text-sm text-[#D5B477] mt-0.5">
              {exp.company} · {exp.location}
            </p>
          </div>

          <div className="text-right">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#4CC38A]/15 text-[#4CC38A] border border-[#4CC38A]/30 tabular-nums">
              {exp.period}
            </span>
          </div>
        </div>

        {/* Deliverables List */}
        <div className="space-y-3 pt-1">
          <h4 className="font-mono text-xs font-medium text-[#45D6E6]">
            Engineering deliverables &amp; production impact
          </h4>
          <ul className="space-y-2.5">
            {exp.description.map((desc, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#CBD5E1] font-body leading-relaxed">
                <IconCheck size={16} className="text-[#45D6E6] shrink-0 mt-0.5" />
                <span>{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Chips */}
        <div className="pt-4 border-t border-white/[0.08]">
          <span className="text-xs font-mono text-[#A7B2C0] block mb-2">
            Core stack applied
          </span>
          <div className="flex flex-wrap gap-1.5">
            {exp.technologies.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-[#CBD5E1]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Verification Note */}
        <div className="p-3 rounded-lg bg-[#0B1017]/60 border border-white/[0.08] flex items-center gap-2.5 text-xs font-mono text-[#A7B2C0]">
          <IconShield size={16} className="text-[#45D6E6] shrink-0" />
          <span>Factual record verified against candidate credentials · Bengaluru, India</span>
        </div>
      </div>

      {/* Footer Trigger */}
      <div className="pt-4 border-t border-white/[0.10] flex justify-end">
        <button
          type="button"
          onClick={onNextLocationClick}
          className="cwe-btn-secondary text-xs"
        >
          <span>Proceed to Skyline Destination</span>
          <IconChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};
