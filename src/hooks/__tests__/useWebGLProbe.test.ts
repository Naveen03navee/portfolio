/**
 * @file clients/portfolio/src/hooks/__tests__/useWebGLProbe.test.ts
 * @description Unit tests verifying viewport eligibility rules for 3D vs 2D portfolio mode.
 */

import { describe, it, expect } from 'vitest';
import { isBigScreenFor3D } from '../useWebGLProbe.js';

describe('isBigScreenFor3D viewport eligibility', () => {
  it('forces 2D mode on phone portrait viewports', () => {
    expect(isBigScreenFor3D(390, 844)).toBe(false);
    expect(isBigScreenFor3D(414, 896)).toBe(false);
    expect(isBigScreenFor3D(360, 800)).toBe(false);
  });

  it('forces 2D mode on phone landscape viewports (short height)', () => {
    expect(isBigScreenFor3D(844, 390)).toBe(false);
    expect(isBigScreenFor3D(915, 412)).toBe(false);
  });

  it('enables 3D mode on tablets in both portrait and landscape', () => {
    expect(isBigScreenFor3D(768, 1024)).toBe(true);
    expect(isBigScreenFor3D(1024, 768)).toBe(true);
  });

  it('enables 3D mode on laptops and desktop monitors', () => {
    expect(isBigScreenFor3D(1280, 720)).toBe(true);
    expect(isBigScreenFor3D(1366, 768)).toBe(true);
    expect(isBigScreenFor3D(1440, 900)).toBe(true);
    expect(isBigScreenFor3D(1920, 1080)).toBe(true);
  });

  it('returns false for non-finite dimensions', () => {
    expect(isBigScreenFor3D(Number.NaN, 1080)).toBe(false);
    expect(isBigScreenFor3D(1920, Number.POSITIVE_INFINITY)).toBe(false);
  });
});
