import { darken, hexToRgb, themeColors, cleanName, type ThemePreset } from '../../electron/persona';

/**
 * Paints the HUD in the operator's two accent colours. Every cyan in the CSS
 * comes from --accent-rgb / --accent2-rgb / --accent3-rgb (tokens.css), and the
 * canvas animations read accentRgb() each frame. The last theme and name are
 * also kept in localStorage so the boot screen shows them before settings load.
 */

type ThemeSetting = { preset: ThemePreset; primary: string; secondary: string };

const KEY = 'ultron.look';
let current = { primary: '0, 217, 255', secondary: '79, 195, 247' };
const listeners = new Set<() => void>();

export function accentRgb(): string { return current.primary; }
export function accent2Rgb(): string { return current.secondary; }

/** Canvas sprites cache their colour - they rebuild when the theme changes. */
export function onThemeChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function applyTheme(theme: ThemeSetting | undefined, name?: string): void {
  if (!theme) return;
  const { primary, secondary } = themeColors(theme);
  const root = document.documentElement.style;
  root.setProperty('--accent-rgb', hexToRgb(primary));
  root.setProperty('--accent2-rgb', hexToRgb(secondary));
  root.setProperty('--accent3-rgb', hexToRgb(darken(primary)));
  current = { primary: hexToRgb(primary), secondary: hexToRgb(secondary) };
  try {
    localStorage.setItem(KEY, JSON.stringify({ theme, name: name ?? savedLook().name }));
  } catch { /* storage unavailable - only the boot screen misses out */ }
  listeners.forEach((fn) => fn());
}

/** The look from the last run - applied at start-up, before settings arrive from the main process. */
export function savedLook(): { theme?: ThemeSetting; name: string } {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as { theme?: ThemeSetting; name?: string };
    return { theme: raw.theme, name: cleanName(raw.name) };
  } catch {
    return { name: cleanName('') };
  }
}

export function restoreLook(): void {
  const look = savedLook();
  if (look.theme) applyTheme(look.theme, look.name);
}
