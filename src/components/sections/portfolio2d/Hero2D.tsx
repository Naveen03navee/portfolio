/**
 * @file clients/portfolio/src/components/sections/portfolio2d/Hero2D.tsx
 * @description Warm Editorial two-column hero pairing Naveen B's verified engineering
 * identity with a matte-framed capture of the CWE 3D sports-car and skyline experience.
 */

import React from 'react';
import { IconArrowRight, IconFileText, IconMail } from '../../ui/Icons.js';

export interface Hero2DProps {
  readonly onScrollToSection: (id: string) => void;
  readonly onOpenResume: () => void;
}

export const Hero2D: React.FC<Hero2DProps> = ({ onScrollToSection, onOpenResume }) => {
  return (
    <section
      id="section-hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 bg-[#F5F3EE] border-b border-[#E8E4DC]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Editorial Identity & Primary Actions */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-body font-medium text-[#4A685D] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2F855A]" aria-hidden="true" />
            <span>Available for Full-Stack AI &amp; Systems Engineering roles</span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-semibold tracking-[-0.025em] text-[#252A2A] leading-[1.04]"
          >
            Naveen B
          </h1>

          <p className="mt-3 text-xl sm:text-2xl font-display font-medium text-[#4A685D]">
            Full-Stack AI Engineer
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-body text-[#5B635F]">
            AI Automation &amp; Systems Developer · Bengaluru, India
          </p>

          <p className="mt-6 text-base text-[#4A524E] leading-relaxed max-w-xl font-body">
            Engineering grounded RAG pipelines, containerized Python and Node.js microservices,
            and production web applications built for verifiable reliability.
          </p>

          {/* Action Hierarchy: Sage Primary -> White Secondary -> Subtle Tertiary */}
          <div className="mt-8 pt-6 border-t border-[#E8E4DC] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onScrollToSection('section-projects')}
              className="cwe-editorial-btn-primary"
            >
              <span>Explore My Work</span>
              <IconArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="cwe-editorial-btn-secondary"
            >
              <IconFileText size={16} className="text-[#4A685D]" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={() => onScrollToSection('section-contact')}
              className="cwe-editorial-btn-tertiary"
            >
              <IconMail size={16} />
              <span>Contact Me</span>
            </button>
          </div>
        </div>

        {/* Right Column: Matte Gallery Frame of Genuine CWE 3D Portfolio Scene */}
        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#E3DED3] p-2 shadow-[0_8px_24px_rgba(37,42,42,0.06)]">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#EDEAE2]">
              <img
                src="/assets/previews/hero-3d-city.png"
                alt="Creative Web Engine 3D interactive skyline featuring Naveen B architectural gantry and custom sports car"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <figcaption className="pt-4 px-2 pb-2 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#785E37] font-medium">
                  Creative Web Engine · 3D edition
                </span>
                <span className="font-mono text-xs text-[#5B635F]">Bengaluru, India</span>
              </div>
              <p className="font-body text-sm text-[#4A524E] leading-snug">
                Interactive WebGL portfolio world on desktop and tablet alongside structured editorial documentation.
              </p>
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E8E4DC] font-mono text-xs tabular-nums">
                <div>
                  <span className="text-[#5B635F] block">Focus</span>
                  <span className="text-[#252A2A] font-medium">AI &amp; RAG</span>
                </div>
                <div>
                  <span className="text-[#5B635F] block">Systems</span>
                  <span className="text-[#252A2A] font-medium">4 Live Apps</span>
                </div>
                <div>
                  <span className="text-[#5B635F] block">Degree</span>
                  <span className="text-[#252A2A] font-medium">MCA 2026</span>
                </div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
