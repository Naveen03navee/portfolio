/**
 * @file clients/portfolio/src/components/ui/CinematicHUD.tsx
 * @description Keyboard-accessible night-instrument HUD for the 3D cinematic world.
 */

import React from 'react';
import type { WorldLocationMeta } from '../../types/portfolio.types.js';
import { getProjectLinkConfig, projectLinks } from '../../data/project-links.js';
import { IconChevronRight, IconFileText, IconMail } from './Icons.js';

export interface CinematicHUDProps {
  readonly activeLocation: WorldLocationMeta;
  readonly progress?: number;
  readonly hoveredProjectId?: string | null;
  readonly onInspectDetails: (originEl?: HTMLElement | null) => void;
  readonly onSelectProject?: (projectId: string, originEl?: HTMLElement | null) => void;
  readonly onOpenResume: () => void;
  readonly onContactClick: () => void;
  readonly onNextLocation: () => void;
}

export const CinematicHUD: React.FC<CinematicHUDProps> = ({
  activeLocation,
  hoveredProjectId = null,
  onInspectDetails,
  onSelectProject,
  onOpenResume,
  onContactClick,
  onNextLocation,
}) => {
  const hoveredProject = hoveredProjectId ? getProjectLinkConfig(hoveredProjectId) : undefined;

  return (
    <div
      data-no-print="true"
      className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 sm:p-6 md:p-8"
    >
      {/* Top spacer below compact navbar + hover affordance prompt */}
      <div className="pt-16 flex justify-center">
        {hoveredProject && (
          <div
            role="status"
            className="px-4 py-1.5 rounded-lg bg-[#0B1017]/95 border border-[#45D6E6]/40 text-[#45D6E6] font-mono text-xs"
          >
            Click billboard · Open {hoveredProject.shortTitle}
          </div>
        )}
      </div>

      {/* Left-aligned Active Station Panel */}
      <div className="flex items-end justify-start">
        <div className="pointer-events-auto max-w-md rounded-2xl bg-[#0B1017]/92 backdrop-blur-md border border-white/[0.12] p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs font-medium text-[#67E8F9] tabular-nums">
            <span
              className="w-2 h-2 rounded-full bg-[#45D6E6] shrink-0"
              aria-hidden="true"
            />
            <span>
              Station 0{activeLocation.index} · {activeLocation.name}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-display font-semibold text-[#F3F2ED]">
            {activeLocation.focusHeadline}
          </h2>
          <p className="text-xs font-body text-[#A7B2C0] mt-1 line-clamp-2">
            {activeLocation.subtitle}
          </p>

          {/* Keyboard-accessible Project Modal Controls during Station 04 */}
          {activeLocation.id === 'projects' && onSelectProject && (
            <div
              className="mt-3 pt-3 border-t border-white/[0.10]"
              role="group"
              aria-label="Open Project Modals"
            >
              <span className="block font-mono text-xs text-[#A7B2C0] mb-2">
                Select a billboard or choose below:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {projectLinks.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={(e) => onSelectProject(proj.id, e.currentTarget)}
                    className="px-2.5 py-1.5 rounded-md bg-white/[0.06] hover:bg-[#45D6E6]/20 border border-white/[0.12] hover:border-[#45D6E6]/45 text-xs font-mono text-[#F3F2ED] hover:text-[#67E8F9] tabular-nums transition-colors duration-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45D6E6]"
                  >
                    {proj.projectNumber} {proj.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Journey Controls */}
          <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-white/[0.10]">
            <button
              type="button"
              onClick={(e) => onInspectDetails(e.currentTarget)}
              className="px-3 py-1.5 rounded-lg bg-[#45D6E6]/15 hover:bg-[#45D6E6]/25 border border-[#45D6E6]/35 text-[#45D6E6] font-mono text-xs font-medium flex items-center gap-1.5 transition-colors duration-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45D6E6]"
            >
              <span>Inspect details</span>
            </button>

            {activeLocation.id === 'gateway' && (
              <button
                type="button"
                onClick={onOpenResume}
                className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[#F3F2ED] font-mono text-xs flex items-center gap-1.5 transition-colors duration-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45D6E6]"
              >
                <IconFileText size={16} className="text-[#D5B477]" />
                <span>Resume</span>
              </button>
            )}

            {activeLocation.id === 'skyline' && (
              <button
                type="button"
                onClick={onContactClick}
                className="px-3 py-1.5 rounded-lg bg-[#2F855A]/20 hover:bg-[#2F855A]/30 border border-[#4CC38A]/40 text-[#4CC38A] font-mono text-xs font-medium flex items-center gap-1.5 transition-colors duration-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4CC38A]"
              >
                <IconMail size={16} />
                <span>Contact Naveen</span>
              </button>
            )}

            <button
              type="button"
              onClick={onNextLocation}
              className="px-2.5 py-1.5 rounded-lg bg-white/[0.07] hover:bg-white/[0.14] border border-white/[0.12] text-[#F3F2ED] font-mono text-xs flex items-center gap-1 transition-colors duration-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45D6E6]"
              aria-label="Skip to next location"
            >
              <span>Next</span>
              <IconChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
