/**
 * @file clients/portfolio/src/components/sections/Location02Innovation.tsx
 * @description Location 02 — The Innovation Boulevard: About narrative and verified academic chronology.
 */

import React from 'react';
import { EDUCATION_DATA, PROFILE_INFO } from '../../data/portfolioData.js';
import { IconCheck, IconChevronRight } from '../ui/Icons.js';

export interface Location02InnovationProps {
  readonly onNextLocationClick: () => void;
}

export const Location02Innovation: React.FC<Location02InnovationProps> = ({ onNextLocationClick }) => {
  return (
    <section
      id="location-innovation"
      aria-label="Location 02: The Innovation Boulevard"
      className="space-y-6"
    >
      {/* Header */}
      <div className="space-y-2 border-b border-white/[0.10] pb-5">
        <p className="font-mono text-xs text-[#45D6E6] tabular-nums">
          Station 02 · The Innovation Boulevard
        </p>
        <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#F3F2ED] leading-tight">
          About, Education &amp; Architectural Foundations
        </h2>
        <p className="text-sm font-body text-[#A7B2C0]">
          Verified credentials from primary candidate records
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: About Summary */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-mono text-xs font-medium text-[#45D6E6]">
            Professional overview
          </h3>
          <p className="text-sm text-[#A7B2C0] leading-relaxed font-body">
            {PROFILE_INFO.summary}
          </p>

          <div className="p-4 rounded-xl bg-[#141D29] border border-white/[0.10] space-y-2.5 text-xs font-body text-[#A7B2C0]">
            <div className="text-[#F3F2ED] font-medium">
              Engineering pillars
            </div>
            <ul className="space-y-1.5">
              <li className="flex items-start gap-2">
                <IconCheck size={16} className="text-[#45D6E6] shrink-0 mt-0.5" />
                <span>Grounded RAG with ChromaDB &amp; FAISS</span>
              </li>
              <li className="flex items-start gap-2">
                <IconCheck size={16} className="text-[#45D6E6] shrink-0 mt-0.5" />
                <span>Deterministic Pydantic &amp; JSON validation</span>
              </li>
              <li className="flex items-start gap-2">
                <IconCheck size={16} className="text-[#45D6E6] shrink-0 mt-0.5" />
                <span>Containerized multi-tier cloud microservices</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Verified Education Chronology */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-mono text-xs font-medium text-[#45D6E6]">
            Verified academic chronology
          </h3>

          <div className="space-y-4">
            {EDUCATION_DATA.map((edu, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#141D29] border border-white/[0.10] hover:border-white/[0.18] transition-colors duration-editorial space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display font-semibold text-[#F3F2ED] text-base">
                    {edu.degree}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-[#D5B477]/15 text-[#D5B477] border border-[#D5B477]/30 tabular-nums">
                    {edu.period}
                  </span>
                </div>

                <p className="font-mono text-xs text-[#45D6E6] font-medium">
                  {edu.institution}
                </p>

                <p className="text-xs text-[#A7B2C0] font-body leading-relaxed">
                  {edu.focus}
                </p>

                <div className="flex items-center gap-1.5 text-xs font-mono text-[#4CC38A] pt-1">
                  <IconCheck size={16} />
                  <span>{edu.location} · Verified credential</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Trigger */}
      <div className="pt-4 border-t border-white/[0.10] flex justify-end">
        <button
          type="button"
          onClick={onNextLocationClick}
          className="cwe-btn-secondary text-xs"
        >
          <span>Proceed to Technology District</span>
          <IconChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};
