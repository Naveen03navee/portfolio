/**
 * @file clients/portfolio/src/components/sections/Location01Gateway.tsx
 * @description Location 01 — The Grand City Gateway: Executive arrival and developer identity.
 */

import React from 'react';
import { PROFILE_INFO } from '../../data/portfolioData.js';
import { IconArrowRight, IconFileText, IconMail } from '../ui/Icons.js';

export interface Location01GatewayProps {
  readonly onExploreClick: () => void;
  readonly onContactClick: () => void;
  readonly onResumeClick: () => void;
}

export const Location01Gateway: React.FC<Location01GatewayProps> = ({
  onExploreClick,
  onContactClick,
  onResumeClick,
}) => {
  return (
    <section
      id="location-gateway"
      aria-label="Location 01: The Grand City Gateway"
      className="space-y-6"
    >
      {/* Availability status */}
      <div className="inline-flex items-center gap-2 text-xs font-mono text-[#4CC38A]">
        <span className="w-2 h-2 rounded-full bg-[#4CC38A]" aria-hidden="true" />
        <span>Available for Full-Stack AI &amp; Systems Engineering roles</span>
      </div>

      {/* Heading */}
      <div className="space-y-2">
        <p className="font-mono text-xs text-[#45D6E6] tabular-nums">
          Station 01 · The Grand City Gateway
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-semibold tracking-[-0.02em] text-[#F3F2ED] leading-tight">
          {PROFILE_INFO.name}
        </h1>
        <p className="text-lg sm:text-xl font-display font-medium text-[#45D6E6]">
          Full-Stack AI Engineer
        </p>
        <p className="text-sm font-mono text-[#A7B2C0]">
          AI Automation &amp; Systems Developer · Bengaluru, India
        </p>
      </div>

      {/* Narrative */}
      <p className="text-sm sm:text-base text-[#A7B2C0] leading-relaxed max-w-2xl font-body">
        Engineering grounded RAG pipelines, containerized Python and Node.js microservices,
        and interactive production web platforms.
      </p>

      {/* Direct Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/[0.10]">
        <button
          type="button"
          onClick={onExploreClick}
          className="cwe-btn-primary text-xs"
        >
          <span>Explore My Work</span>
          <IconArrowRight size={16} />
        </button>

        <button
          type="button"
          onClick={onResumeClick}
          className="cwe-btn-secondary text-xs"
        >
          <IconFileText size={16} className="text-[#45D6E6]" />
          <span>View Resume</span>
        </button>

        <button
          type="button"
          onClick={onContactClick}
          className="cwe-btn-secondary text-xs"
        >
          <IconMail size={16} />
          <span>Contact Me</span>
        </button>
      </div>
    </section>
  );
};
