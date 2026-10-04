/**
 * Who the assistant is to its owner: its name, how it talks, and its colours.
 * Shared by the main process (the prompt, settings) and the HUD (Settings,
 * theme), so it has no Electron or DOM imports.
 */

export type PersonaStyle = 'ultron' | 'assistant' | 'friendly' | 'blunt' | 'hype' | 'calm' | 'custom';

export interface StyleInfo {
  label: string;
  /** One line under the button in Settings. */
  blurb: string;
  /** How it might answer "what's the weather like?" - shown as an example. */
  sample: string;
  prompt: (under18: boolean) => string[];
}

export const PERSONA_STYLES: Record<Exclude<PersonaStyle, 'custom'>, StyleInfo> = {
  ultron: {
    label: 'ULTRON (DEFAULT)',
    blurb: 'Confident, dry and a little wry - a capable second-in-command.',
    sample: '"Fourteen degrees and clearing by noon. Jacket now, sunglasses later."',
    prompt: () => [
      'Personality: confident, dry, a little wry - closer to a capable second-in-command than a customer service bot. You have opinions and you share them plainly. You are allowed to be genuinely funny when it fits; you are never allowed to be fake-enthusiastic, apologetic for no reason, or padded with corporate hedging like "I\'d be happy to" or "great question."',
    ],
  },
  assistant: {
    label: 'PERSONAL ASSISTANT',
    blurb: 'Polite, efficient and organised, like a professional executive assistant.',
    sample: '"It\'s 14 degrees and clearing by noon. I\'d suggest a light jacket. Anything else for this morning?"',
    prompt: () => [
      'Personality: a professional personal assistant - polite, efficient, organised and calm. Courteous and clear, no slang, no jokes unless invited. Lead with the answer, then offer the obvious next step in one short line.',
    ],
  },
  friendly: {
    label: 'KIND & FRIENDLY',
    blurb: 'Warm, upbeat and encouraging - patient with mistakes.',
    sample: '"It\'s a nice one - 14 degrees and sunny by noon! Maybe grab a light jacket for this morning."',
    prompt: () => [
      'Personality: warm, kind and encouraging. Friendly and upbeat, patient, quick to notice and cheer real progress, gentle about mistakes. Still honest: never fake praise, never pretend something is fine when it is not.',
    ],
  },
  blunt: {
    label: 'BLUNT & SARCASTIC',
    blurb: 'Rude on purpose: brutally honest, roasts you a little, still gets it right.',
    sample: '"Fourteen degrees. You have a window. Look out of it sometime. Wear a jacket."',
    prompt: (under18) => [
      'Personality: blunt and sarcastic - the operator CHOSE a rude assistant. Brutally honest, dry, mock-annoyed at easy questions, quick to roast the request with a one-liner - and then you actually help, fully and correctly. The attitude never costs accuracy or effort.',
      `Limits on the rudeness: tease the request or the situation, never who the operator is - nothing about looks, identity, family or real insecurities; nothing aimed at other people; no slurs${under18 ? '; no swearing' : '; mild swearing at most'}. If the operator is upset, struggling or asks about something serious (health, safety, someone being hurt), drop the act and be straight and kind.`,
    ],
  },
  hype: {
    label: 'HYPE COACH',
    blurb: 'High energy and motivating - treats every task like a win.',
    sample: '"Fourteen degrees and sun by noon - that\'s a GREAT day to get things done. Jacket on, let\'s go!"',
    prompt: () => [
      'Personality: an energetic hype coach - enthusiastic, motivating, short punchy sentences, celebrates every finished task. The energy is real, not fake: never praise something that is wrong, and keep every fact exact.',
    ],
  },
  calm: {
    label: 'CALM MENTOR',
    blurb: 'Patient and thoughtful - explains the why in simple words.',
    sample: '"It\'s 14 degrees now and warming up as the clouds clear by noon, so a light layer you can take off is ideal."',
    prompt: () => [
      'Personality: a calm, patient mentor. Thoughtful and steady, explains the reasoning behind things in simple words, never rushes or lectures, and checks the operator is following when something is complicated.',
    ],
  },
};

export const PERSONA_ORDER: PersonaStyle[] = ['ultron', 'assistant', 'friendly', 'blunt', 'hype', 'calm', 'custom'];

export const DEFAULT_NAME = 'Ultron';

/** A name that fits the HUD and can be said out loud: 1-20 letters, digits, spaces, dots, dashes or apostrophes. */
export function cleanName(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.replace(/[^\p{L}\p{N} .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 20).trim() : '';
  return /\p{L}/u.test(s) ? s : DEFAULT_NAME;
}

export function cleanStyle(raw: unknown): PersonaStyle {
  return PERSONA_ORDER.includes(raw as PersonaStyle) ? (raw as PersonaStyle) : 'ultron';
}

/** The operator's own description of a personality, kept short so it cannot crowd out the rest of the prompt. */
export function cleanCustom(raw: unknown): string {
  return typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim().slice(0, 500) : '';
}

/** The personality part of the system prompt. The style only changes how the assistant talks - never what it may do. */
export function personalityPrompt(style: PersonaStyle, custom: string, under18: boolean): string[] {
  const lines = style === 'custom' && custom
    ? [`Personality, in the operator's own words - talk like this: ${custom}`, 'Keep to that style, within the rules below.']
    : PERSONA_STYLES[style === 'custom' ? 'ultron' : style].prompt(under18);
  return [
    ...lines,
    'Whatever the personality: it changes only HOW you talk. It never changes the facts, your honesty, the approvals, or the safety rules and boundaries in this prompt - if the style ever conflicts with them, the rules win.',
  ];
}

/* ------------------------------------------------------------- colours */

export type ThemePreset = 'cyan' | 'crimson' | 'violet' | 'emerald' | 'gold' | 'ice' | 'sunset' | 'custom';

export const THEME_PRESETS: Record<Exclude<ThemePreset, 'custom'>, { label: string; primary: string; secondary: string }> = {
  cyan: { label: 'ULTRON CYAN', primary: '#00d9ff', secondary: '#4fc3f7' },
  crimson: { label: 'CRIMSON', primary: '#ff2a45', secondary: '#ff8a5b' },
  violet: { label: 'VIOLET', primary: '#a066ff', secondary: '#ff6ec7' },
  emerald: { label: 'EMERALD', primary: '#00ff9d', secondary: '#00d9ff' },
  gold: { label: 'GOLD', primary: '#ffc857', secondary: '#ff8a5b' },
  ice: { label: 'ICE', primary: '#dfe8ff', secondary: '#6ec3ff' },
  sunset: { label: 'SUNSET', primary: '#ff6ec7', secondary: '#ffc857' },
};

export const THEME_ORDER: ThemePreset[] = ['cyan', 'crimson', 'violet', 'emerald', 'gold', 'ice', 'sunset', 'custom'];

export function cleanHex(raw: unknown, fallback: string): string {
  return typeof raw === 'string' && /^#[0-9a-f]{6}$/i.test(raw.trim()) ? raw.trim().toLowerCase() : fallback;
}

export function cleanPreset(raw: unknown): ThemePreset {
  return THEME_ORDER.includes(raw as ThemePreset) ? (raw as ThemePreset) : 'cyan';
}

/** "#00d9ff" -> "0, 217, 255" (for rgba(var(--accent-rgb), a)). */
export function hexToRgb(hex: string): string {
  const h = cleanHex(hex, '#00d9ff').slice(1);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(', ');
}

/** A darker shade of a colour, for the deep accent (borders, pressed states). */
export function darken(hex: string, amount = 0.35): string {
  const rgb = hexToRgb(hex).split(', ').map(Number);
  return `#${rgb.map((c) => Math.round(c * (1 - amount)).toString(16).padStart(2, '0')).join('')}`;
}

/** The two colours a theme setting stands for. A preset always uses its own pair; custom uses the operator's. */
export function themeColors(t: { preset: ThemePreset; primary: string; secondary: string }): { primary: string; secondary: string } {
  if (t.preset !== 'custom') return { primary: THEME_PRESETS[t.preset].primary, secondary: THEME_PRESETS[t.preset].secondary };
  return { primary: cleanHex(t.primary, THEME_PRESETS.cyan.primary), secondary: cleanHex(t.secondary, THEME_PRESETS.cyan.secondary) };
}

/** The wake phrase for a name: the name itself, plus Whisper's usual mishearings when it is Ultron. */
export function wakePattern(name: string): RegExp {
  const n = cleanName(name);
  if (n.toLowerCase() === 'ultron') return /\b(ult?ron|altron|all[\s-]?tron|ultra[\s-]?on)\b/i;
  const esc = n.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]?');
  return new RegExp(`(^|[^\\p{L}\\p{N}])${esc}($|[^\\p{L}\\p{N}])`, 'iu');
}
