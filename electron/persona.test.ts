import { describe, expect, it } from 'vitest';
import {
  cleanCustom, cleanHex, cleanName, cleanPreset, cleanStyle, darken, hexToRgb, personalityPrompt, themeColors, wakePattern, PERSONA_ORDER,
} from './persona';
import { persona } from './brain/prompts';
import type { Settings } from './store';

describe('assistant name', () => {
  it('keeps a sayable name and falls back to Ultron', () => {
    expect(cleanName('Jarvis')).toBe('Jarvis');
    expect(cleanName('  Friday!!  ')).toBe('Friday');
    expect(cleanName('<b>Nova</b>')).toBe('bNovab');
    expect(cleanName('')).toBe('Ultron');
    expect(cleanName('1234')).toBe('Ultron');
    expect(cleanName(undefined)).toBe('Ultron');
    expect(cleanName('Mr. Bot')).toBe('Mr. Bot');
    expect(cleanName('A'.repeat(40))).toHaveLength(20);
  });

  it('wakes on the chosen name, and on Whisper\'s mishearings of Ultron', () => {
    expect(wakePattern('Ultron').test('hey altron what time is it')).toBe(true);
    expect(wakePattern('Jarvis').test('Hey Jarvis, open my tasks')).toBe(true);
    expect(wakePattern('Jarvis').test('jarvisfoo')).toBe(false);
    expect(wakePattern('Jarvis').test('hey ultron')).toBe(false);
    expect(wakePattern('Mr Bot').test('ok mr-bot')).toBe(true);
    expect(wakePattern('Zoë').test('Hey zoë!')).toBe(true);
  });
});

describe('personality', () => {
  it('has a prompt for every preset, each ending with the safety rule', () => {
    for (const style of PERSONA_ORDER) {
      const lines = personalityPrompt(style, '', true);
      expect(lines.length).toBeGreaterThan(1);
      expect(lines[lines.length - 1]).toMatch(/only HOW you talk.*rules win/);
    }
  });

  it('keeps the rude style within limits, and stricter for under-18s', () => {
    expect(personalityPrompt('blunt', '', true).join(' ')).toMatch(/no swearing/);
    expect(personalityPrompt('blunt', '', false).join(' ')).toMatch(/mild swearing at most/);
    expect(personalityPrompt('blunt', '', false).join(' ')).toMatch(/never who the operator is/);
  });

  it('uses the operator\'s own words for a custom style, and the default when they are empty', () => {
    expect(personalityPrompt('custom', 'Talk like a pirate captain', true).join(' ')).toMatch(/Talk like a pirate captain/);
    expect(personalityPrompt('custom', '', true)[0]).toMatch(/confident, dry/);
    expect(cleanCustom('x'.repeat(900))).toHaveLength(500);
    expect(cleanStyle('nonsense')).toBe('ultron');
    expect(cleanStyle('hype')).toBe('hype');
  });

  it('goes into the system prompt with the name', () => {
    const s = {
      profile: { name: 'Sam', location: 'Toronto', interests: [], notes: '', under18: true },
      persona: { name: 'Jarvis', style: 'friendly', custom: '' },
    } as unknown as Settings;
    const prompt = persona(s, '');
    expect(prompt).toMatch(/You are JARVIS/);
    expect(prompt).toMatch(/the app is called Ultron/);
    expect(prompt).toMatch(/warm, kind and encouraging/);
    expect(prompt).toMatch(/under 18/);
    const plain = persona({ ...s, persona: { name: 'Ultron', style: 'ultron', custom: '' } } as Settings, '');
    expect(plain).toMatch(/^You are ULTRON, a personal AI command center/);
  });
});

describe('colours', () => {
  it('uses a preset\'s own pair, and the operator\'s pair for custom', () => {
    expect(themeColors({ preset: 'crimson', primary: '#000000', secondary: '#000000' })).toEqual({ primary: '#ff2a45', secondary: '#ff8a5b' });
    expect(themeColors({ preset: 'custom', primary: '#123456', secondary: '#abcdef' })).toEqual({ primary: '#123456', secondary: '#abcdef' });
    expect(themeColors({ preset: 'custom', primary: 'red', secondary: '#abcdef' }).primary).toBe('#00d9ff');
  });

  it('validates and converts colours', () => {
    expect(cleanHex('#ABCDEF', '#000000')).toBe('#abcdef');
    expect(cleanHex('#abc', '#000000')).toBe('#000000');
    expect(cleanPreset('violet')).toBe('violet');
    expect(cleanPreset('pink')).toBe('cyan');
    expect(hexToRgb('#00d9ff')).toBe('0, 217, 255');
    expect(darken('#ffffff', 0.5)).toBe('#808080');
  });
});
