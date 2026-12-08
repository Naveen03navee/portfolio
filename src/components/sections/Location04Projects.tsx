/**
 * @file clients/portfolio/src/components/sections/Location04Projects.tsx
 * @description Project showcase grid powered by authoritative `projectLinks`.
 * Features framed 16:9 live previews, single-tone accent hairlines, restrained editorial actions,
 * and runtime health dots without gratuitous lift/zoom motion.
 */

import React from 'react';
import { PROJECTS_DATA } from '../../data/portfolioData.js';
import {
  PROJECT_ACCENT_PALETTES,
  getProjectLinkConfig,
  hasActiveLink,
} from '../../data/project-links.js';
import type { ProjectShowcase } from '../../types/portfolio.types.js';
import { IconChevronRight, IconGithub, IconExternalLink } from '../ui/Icons.js';
import { ProjectStatusDot } from '../ui/ProjectStatusDot.js';

export interface ProjectCardsGridProps {
  readonly onSelectProject: (project: ProjectShowcase, originEl?: HTMLElement | null) => void;
}

export const ProjectCardsGrid: React.FC<ProjectCardsGridProps> = ({ onSelectProject }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
      {PROJECTS_DATA.map((proj) => {
        const linkCfg = getProjectLinkConfig(proj.id);
        const palette = PROJECT_ACCENT_PALETTES[proj.accentTheme];
        const liveUrl = linkCfg?.liveUrl ?? proj.liveUrl;
        const githubUrl = linkCfg?.githubUrl ?? proj.githubUrl;

        return (
          <article
            key={proj.id}
            className="flex flex-col justify-between overflow-hidden rounded-xl bg-[#FFFFFF] border border-[#E3DED3] hover:border-[#CFC8BA] transition-colors duration-editorial ease-editorial shadow-[0_2px_10px_rgba(37,42,42,0.04)]"
          >
            <div
              className="h-0.5 w-full"
              style={{ backgroundColor: palette.primaryHex }}
              aria-hidden="true"
            />

            <div>
              {/* Framed 16:9 Genuine Live Application Preview */}
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EDEAE2] border-b border-[#E8E4DC]">
                <img
                  src={proj.screenshotPath}
                  alt={proj.previewAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-6 pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
                  <span className={`font-mono text-xs font-medium ${palette.textAccentClass}`}>
                    {proj.projectNumber} · {proj.tag}
                  </span>
                  <span className="font-mono text-xs text-[#5B635F]">
                    {proj.period}
                  </span>
                </div>

                {/* Project Name + Honest Runtime Status Dot */}
                <div className="flex items-center gap-2.5 mt-2">
                  <h3 className="font-display font-semibold text-[#252A2A] text-xl leading-snug">
                    {proj.title}
                  </h3>
                  <ProjectStatusDot projectId={proj.id} />
                </div>

                <p className="mt-2 font-body text-sm sm:text-base text-[#4A524E] leading-relaxed">
                  {proj.shortDescription}
                </p>
              </div>
            </div>

            <div className="p-6 pt-5 mt-5 border-t border-[#E8E4DC] space-y-5">
              {/* Concise stack summary (capped at 4 core technologies) */}
              <div className="flex flex-wrap items-center gap-1.5">
                {proj.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#F5F3EE] border border-[#E3DED3] text-xs font-mono text-[#4A524E]"
                  >
                    {tech}
                  </span>
                ))}
                {proj.technologies.length > 4 && (
                  <span className="px-2 py-1 text-xs font-mono text-[#5B635F] tabular-nums">
                    +{proj.technologies.length - 4} more
                  </span>
                )}
              </div>

              {/* Restrained Editorial Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {hasActiveLink(liveUrl) && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cwe-editorial-btn-primary text-xs px-4 py-2 min-h-[40px]"
                    >
                      <IconExternalLink size={16} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {hasActiveLink(githubUrl) && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cwe-editorial-btn-secondary text-xs px-3.5 py-2 min-h-[40px]"
                    >
                      <IconGithub size={16} />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  data-testid="project-details-btn"
                  onClick={(e) => onSelectProject(proj, e.currentTarget)}
                  className="cwe-editorial-btn-tertiary text-xs px-3 py-2 min-h-[40px]"
                >
                  <span>Details</span>
                  <IconChevronRight size={16} />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export interface Location04ProjectsProps {
  readonly onSelectProject: (project: ProjectShowcase, originEl?: HTMLElement | null) => void;
  readonly onNextLocationClick: () => void;
}

export const Location04Projects: React.FC<Location04ProjectsProps> = ({
  onSelectProject,
  onNextLocationClick,
}) => {
  return (
    <section
      id="location-projects"
      aria-label="Location 04: The Project Exhibition District"
      className="space-y-6"
    >
      <div className="space-y-2 border-b border-white/[0.10] pb-5">
        <p className="font-mono text-xs text-[#45D6E6] tabular-nums">
          Station 04 · The Project Exhibition District
        </p>
        <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#F3F2ED] leading-tight">
          Production Systems &amp; Engineering Deliverables
        </h2>
        <p className="text-sm font-body text-[#A7B2C0]">
          Verified deployment URLs, GitHub repositories, and architectural case studies.
        </p>
      </div>

      <ProjectCardsGrid onSelectProject={onSelectProject} />

      <div className="pt-4 border-t border-white/[0.10] flex justify-end">
        <button
          type="button"
          onClick={onNextLocationClick}
          className="cwe-btn-secondary text-xs"
        >
          <span>Proceed to Engineering Campus</span>
          <IconChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};
