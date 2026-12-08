/**
 * @file clients/portfolio/src/hooks/useWebGLProbe.ts
 * @description Defensive WebGL capability and viewport eligibility probe.
 * Opens strictly in 2D Portfolio mode on phone viewports and enables the
 * 3D interactive driving experience only on tablet and desktop screens.
 */

import { useState, useEffect, useCallback } from 'react';
import { detectWebGLCapabilities } from '../engine/webglCapabilities.js';

export interface WebGLProbeResult {
  readonly isSupported: boolean;
  readonly isBigScreenEligible: boolean;
  readonly isEnabled: boolean;
  readonly rendererName: string;
  readonly hasChecked: boolean;
  readonly toggle3DMode: () => void;
  readonly setMode: (enable3D: boolean) => void;
  readonly fallbackTo2D: () => void;
}

const STORAGE_KEY = 'cwe_portfolio_3d_mode';

/**
 * Determines whether the current viewport dimensions represent a tablet or
 * desktop display capable of comfortably hosting the 3D driving canvas.
 * Phones in either portrait (< 768px wide) or landscape (short side < 580px)
 * stay on the 2D Portfolio experience.
 */
export function isBigScreenFor3D(width: number, height: number): boolean {
  if (!Number.isFinite(width) || !Number.isFinite(height)) return false;
  return width >= 768 && Math.min(width, height) >= 580;
}

function readBigScreenEligibility(): boolean {
  if (typeof window === 'undefined') return false;
  return isBigScreenFor3D(window.innerWidth, window.innerHeight);
}

function readInitialEnabled(eligible: boolean): boolean {
  if (!eligible || typeof window === 'undefined') return false;
  try {
    const savedPref = localStorage.getItem(STORAGE_KEY);
    if (savedPref === 'disabled') return false;
    if (savedPref === 'enabled') return true;
  } catch {
    // Ignore restricted storage mode cleanly
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useWebGLProbe(): WebGLProbeResult {
  const [isBigScreenEligible, setIsBigScreenEligible] = useState<boolean>(() =>
    readBigScreenEligibility()
  );
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isEnabled, setIsEnabled] = useState<boolean>(() =>
    readInitialEnabled(readBigScreenEligibility())
  );
  const [rendererName, setRendererName] = useState<string>('Probing...');
  const [hasChecked, setHasChecked] = useState<boolean>(false);

  useEffect(() => {
    try {
      const eligible = readBigScreenEligibility();
      setIsBigScreenEligible(eligible);

      const caps = detectWebGLCapabilities();
      if (!caps.isWebGL2 && caps.maxTextureSize < 2048) {
        setIsSupported(false);
        setIsEnabled(false);
        setRendererName('WebGL Unsupported');
      } else {
        setIsSupported(true);
        setIsEnabled(readInitialEnabled(eligible));
        setRendererName(caps.renderer || 'Standard WebGL');
      }
    } catch {
      setIsSupported(false);
      setIsEnabled(false);
      setRendererName('Hardware Acceleration Disabled');
    } finally {
      setHasChecked(true);
    }
  }, []);

  useEffect(() => {
    const syncViewportEligibility = (): void => {
      const eligible = readBigScreenEligibility();
      setIsBigScreenEligible(eligible);
      if (!eligible) {
        setIsEnabled(false);
      } else if (isSupported) {
        setIsEnabled(readInitialEnabled(true));
      }
    };

    window.addEventListener('resize', syncViewportEligibility, { passive: true });
    window.addEventListener('orientationchange', syncViewportEligibility, { passive: true });
    return () => {
      window.removeEventListener('resize', syncViewportEligibility);
      window.removeEventListener('orientationchange', syncViewportEligibility);
    };
  }, [isSupported]);

  const setMode = useCallback(
    (enable3D: boolean) => {
      if (enable3D && (!isSupported || !isBigScreenEligible)) return;
      setIsEnabled(enable3D);
      try {
        localStorage.setItem(STORAGE_KEY, enable3D ? 'enabled' : 'disabled');
      } catch {
        // Ignore restricted storage mode cleanly
      }
    },
    [isSupported, isBigScreenEligible]
  );

  const toggle3DMode = useCallback(() => {
    if (!isSupported || !isBigScreenEligible) return;
    setIsEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'enabled' : 'disabled');
      } catch {
        // Ignore restricted storage mode cleanly
      }
      return next;
    });
  }, [isSupported, isBigScreenEligible]);

  const fallbackTo2D = useCallback(() => {
    setIsSupported(false);
    setIsEnabled(false);
    setRendererName('WebGL Fallback Active');
  }, []);

  return {
    isSupported,
    isBigScreenEligible,
    isEnabled,
    rendererName,
    hasChecked,
    toggle3DMode,
    setMode,
    fallbackTo2D,
  };
}
