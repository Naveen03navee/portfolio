/**
 * @file clients/portfolio/src/components/sections/Location06Skyline.tsx
 * @description Location 06 — The Skyline Destination: Executive contact summit and direct communication.
 */

import React, { useState } from 'react';
import { PROFILE_INFO } from '../../data/portfolioData.js';
import { IconMail, IconGithub, IconFileText, IconCheck } from '../ui/Icons.js';

export interface Location06SkylineProps {
  readonly onResumeClick: () => void;
  readonly onOpenPrivacyModal: () => void;
  readonly onOpenCookieBanner: () => void;
}

export const Location06Skyline: React.FC<Location06SkylineProps> = ({
  onResumeClick,
  onOpenPrivacyModal,
  onOpenCookieBanner,
}) => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="location-skyline"
      aria-label="Location 06: The Skyline Destination"
      className="space-y-6"
    >
      {/* Header */}
      <div className="space-y-2 border-b border-white/[0.10] pb-5">
        <p className="font-mono text-xs text-[#45D6E6] tabular-nums">
          Station 06 · The Skyline Destination
        </p>
        <h2 className="text-2xl sm:text-4xl font-display font-semibold text-[#F3F2ED] leading-tight">
          Let&apos;s build something intelligent
        </h2>
        <p className="text-sm font-mono text-[#A7B2C0]">
          {PROFILE_INFO.name} · {PROFILE_INFO.roleTitle}
        </p>
      </div>

      <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed font-body max-w-2xl">
        Open to discussions regarding Full-Stack AI engineering, autonomous agent pipelines,
        cloud microservice architectures, and systems engineering roles.
      </p>

      {/* Contact Direct Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email Card */}
        <div className="p-5 rounded-xl bg-[#141D29] border border-white/[0.10] hover:border-white/[0.18] transition-colors duration-editorial flex flex-col justify-between space-y-4">
          <div>
            <span className="font-mono text-xs text-[#45D6E6]">
              Direct email
            </span>
            <p className="font-mono text-sm text-[#F3F2ED] font-medium mt-1.5 break-all">
              {PROFILE_INFO.email}
            </p>
            <p className="text-xs text-[#A7B2C0] mt-1">
              Direct inbox inquiry via standard mailto link.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-white/[0.08]">
            <a
              href={`mailto:${PROFILE_INFO.email}?subject=Engineering%20Collaboration%20Inquiry`}
              className="flex-1 cwe-btn-primary text-xs py-2"
            >
              <IconMail size={16} />
              <span>Send Email</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cwe-btn-secondary text-xs py-2"
              aria-label="Copy email address to clipboard"
            >
              {copiedEmail ? <IconCheck size={16} className="text-[#4CC38A]" /> : 'Copy'}
            </button>
          </div>
        </div>

        {/* GitHub & Source Card */}
        <div className="p-5 rounded-xl bg-[#141D29] border border-white/[0.10] hover:border-white/[0.18] transition-colors duration-editorial flex flex-col justify-between space-y-4">
          <div>
            <span className="font-mono text-xs text-[#45D6E6]">
              Source code &amp; repositories
            </span>
            <p className="font-mono text-sm text-[#F3F2ED] font-medium mt-1.5">
              github.com/{PROFILE_INFO.githubHandle}
            </p>
            <p className="text-xs text-[#A7B2C0] mt-1">
              Open-source implementations, RAG pipelines, and full-stack modules.
            </p>
          </div>

          <div className="pt-3 border-t border-white/[0.08]">
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full cwe-btn-secondary text-xs py-2"
            >
              <IconGithub size={16} />
              <span>Visit GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.10]">
        <button
          type="button"
          onClick={onResumeClick}
          className="cwe-btn-secondary text-xs"
        >
          <IconFileText size={16} className="text-[#45D6E6]" />
          <span>Download ATS Resume (PDF)</span>
        </button>

        <div className="flex items-center gap-4 text-xs font-mono text-[#A7B2C0]">
          <button
            type="button"
            onClick={onOpenPrivacyModal}
            className="hover:text-[#F3F2ED] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#45D6E6] rounded"
          >
            Privacy &amp; Legal Policies
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onOpenCookieBanner}
            className="hover:text-[#F3F2ED] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#45D6E6] rounded"
          >
            Cookie Preferences
          </button>
        </div>
      </div>
    </section>
  );
};
