import { useState, useEffect } from 'react';

export type DisplayMode = 'desktop' | 'mobile';

const DISPLAY_MODE_STORAGE_KEY = 'alpine_display_mode';
const DISPLAY_MODE_EVENT = 'alpine-display-mode-change';

export function getSavedDisplayMode(): DisplayMode | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = sessionStorage.getItem(DISPLAY_MODE_STORAGE_KEY);
    if (val === 'desktop' || val === 'mobile') return val;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function saveDisplayMode(mode: DisplayMode): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(DISPLAY_MODE_STORAGE_KEY, mode);
    window.dispatchEvent(new CustomEvent(DISPLAY_MODE_EVENT, { detail: mode }));
  } catch {
    // ignore storage errors
  }
}

export function syncViewportMetaForMode(_mode: DisplayMode): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="viewport"]');
  if (!meta) return;
  meta.setAttribute('content', 'width=device-width, initial-scale=1.0');
}

/**
 * Detects whether the current viewport/device is mobile (phone),
 * accounting for both vertical (portrait) and horizontal (landscape) orientations.
 * Respects explicit 'mobile' display mode override or narrow (<768px) viewports.
 */
export function checkIsMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = getSavedDisplayMode();
  if (saved === 'mobile') return true;

  const w = window.innerWidth;
  const h = window.innerHeight;

  const isPortraitMobile = w < 768 && h >= w;
  const isLandscape = w > h;
  const isSmallHeight = h <= 520;
  const isShortSideMobile = Math.min(w, h) <= 500;
  const isLandscapeMobile = isLandscape && (isSmallHeight || isShortSideMobile);

  return isPortraitMobile || isLandscapeMobile || w < 640;
}

/**
 * Detects whether the current viewport is a landscape mobile phone
 */
export function checkIsLandscapeMobile(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isLandscape = w > h;
  const isSmallHeight = h <= 520;
  const isShortSideMobile = Math.min(w, h) <= 500;

  return isLandscape && (isSmallHeight || isShortSideMobile);
}

/**
 * Detects whether the current viewport/device is in tablet proportions (768px-1280px).
 */
export function checkIsTabletDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = getSavedDisplayMode();
  if (saved === 'mobile') return false;

  const w = window.innerWidth;
  const h = window.innerHeight;

  if (checkIsMobileDevice()) return false;

  const isLandscape = w > h;
  const hasTouch =
    'ontouchstart' in window ||
    (typeof navigator !== 'undefined' && (navigator.maxTouchPoints || 0) > 0);

  const isTabletPortrait = !isLandscape && w >= 640 && w <= 1024;
  const isTabletLandscape =
    isLandscape &&
    ((w <= 1280 && h <= 950) ||
      (w <= 1366 && (h <= 1024 || hasTouch || Math.min(w, h) <= 1024)));

  return isTabletPortrait || isTabletLandscape;
}

/**
 * Single-panel bottom drawer is active for phones and portrait tablets (< 960px),
 * while landscape tablets (>= 960px) comfortably display side-by-side telemetry panels.
 */
export function checkIsSinglePanelMode(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = getSavedDisplayMode();
  if (saved === 'mobile') return true;
  if (checkIsMobileDevice()) return true;
  return window.innerWidth < 960;
}

function useViewportAndModeSignal(compute: () => boolean): boolean {
  const [value, setValue] = useState<boolean>(compute);

  useEffect(() => {
    const handleUpdate = () => setValue(compute());
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('orientationchange', handleUpdate);
    window.addEventListener(DISPLAY_MODE_EVENT, handleUpdate);
    handleUpdate();

    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('orientationchange', handleUpdate);
      window.removeEventListener(DISPLAY_MODE_EVENT, handleUpdate);
    };
  }, [compute]);

  return value;
}

export function useIsLandscapeMobile(): boolean {
  return useViewportAndModeSignal(checkIsLandscapeMobile);
}

export function useIsMobile(): boolean {
  return useViewportAndModeSignal(checkIsMobileDevice);
}

export function useIsTablet(): boolean {
  return useViewportAndModeSignal(checkIsTabletDevice);
}

export function useIsSinglePanel(): boolean {
  return useViewportAndModeSignal(checkIsSinglePanelMode);
}
