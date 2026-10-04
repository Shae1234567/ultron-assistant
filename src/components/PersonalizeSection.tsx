import { useEffect } from 'react';
import { useStore } from '../state/store';
import type { Settings } from '../types';
import { speak } from '../services/speech';
import { applyTheme } from '../services/theme';
import {
  PERSONA_ORDER, PERSONA_STYLES, THEME_ORDER, THEME_PRESETS, cleanName, themeColors,
  type PersonaStyle, type ThemePreset,
} from '../../electron/persona';

/**
 * Settings -> PERSONALIZE: the assistant's name, how it talks, and the HUD's
 * two colours. Colours preview live while the panel is open; closing without
 * saving puts the saved ones back.
 */
export function PersonalizeSection({ draft, patch }: { draft: Settings; patch: (fn: (d: Settings) => Settings) => void }) {
  const style = draft.persona.style;
  const theme = draft.theme;
  const colors = themeColors(theme);

  useEffect(() => { applyTheme(theme); }, [theme]);
  useEffect(() => () => {
    const saved = useStore.getState().settings;
    applyTheme(saved?.theme, saved?.persona?.name);
  }, []);

  const setPersona = (p: Partial<Settings['persona']>) => patch((d) => ({ ...d, persona: { ...d.persona, ...p } }));
  const setTheme = (t: Partial<Settings['theme']>) => patch((d) => ({ ...d, theme: { ...d.theme, ...t } }));
  const pickPreset = (preset: ThemePreset) => {
    // Custom starts from the colours on screen, so it is a tweak rather than a reset.
    if (preset === 'custom') setTheme({ preset, primary: colors.primary, secondary: colors.secondary });
    else setTheme({ preset, primary: THEME_PRESETS[preset].primary, secondary: THEME_PRESETS[preset].secondary });
  };
  const name = cleanName(draft.persona.name);
  const info = style === 'custom' ? null : PERSONA_STYLES[style];

  return (
    <>
      <div className="divider" />
      <div className="subhead">PERSONALIZE</div>

      <div className="field">
        <span className="field__label">Assistant name</span>
        <input
          className="hud-input" maxLength={20} placeholder="Ultron" value={draft.persona.name}
          onChange={(e) => setPersona({ name: e.target.value })}
          onBlur={() => setPersona({ name: cleanName(draft.persona.name) })}
          aria-label="Assistant name"
        />
        <div className="field__hint">
          Shown on screen and in the transcript, used in its replies, and it is the wake word (say &quot;{name}&quot;). Pick a name that is easy to say, so speech
          recognition hears it. Letters, numbers and spaces, up to 20. The app itself is still called Ultron (Start menu, tray, installer).
        </div>
      </div>

      <div className="field">
        <span className="field__label">Personality - how {name} talks</span>
        <div className="tag-row">
          {PERSONA_ORDER.map((s: PersonaStyle) => (
            <span
              key={s} className={`chip ${style === s ? 'chip--good' : 'chip--muted'}`} style={{ cursor: 'pointer' }}
              onClick={() => setPersona({ style: s })}
            >
              {s === 'custom' ? 'MY OWN' : PERSONA_STYLES[s].label}
            </span>
          ))}
        </div>
        {info && (
          <div className="field__hint">
            {info.blurb} For example, asked about the weather: {info.sample}
          </div>
        )}
        {style === 'custom' && (
          <>
            <textarea
              className="hud-input" rows={3} maxLength={500} style={{ resize: 'vertical', marginTop: 6 }}
              placeholder='Describe it in your own words, e.g. "Talk like a pirate captain, call me Captain, keep answers short and funny."'
              value={draft.persona.custom}
              onChange={(e) => setPersona({ custom: e.target.value })}
              aria-label="Your own personality"
            />
            <div className="field__hint">{draft.persona.custom.length}/500. Empty = the default Ultron personality.</div>
          </>
        )}
        <div className="field__hint">
          The personality only changes how it talks. Facts, honesty, approvals and the safety rules (including the under-18 ones) stay exactly the same.
        </div>
        {info && (
          <button
            className="hud-btn" style={{ marginTop: 6 }}
            onClick={() => speak(info.sample.replace(/^"|"$/g, ''), { voiceName: draft.voice.name, rate: draft.voice.rate, pitch: draft.voice.pitch })}
          >
            Hear an example
          </button>
        )}
      </div>

      <div className="field">
        <span className="field__label">Colours</span>
        <div className="tag-row">
          {THEME_ORDER.map((p) => {
            const pair = p === 'custom' ? colors : THEME_PRESETS[p];
            const on = theme.preset === p;
            return (
              <span
                key={p} className="chip" onClick={() => pickPreset(p)} title={p === 'custom' ? 'Pick your own two colours' : `${pair.primary} to ${pair.secondary}`}
                style={{
                  cursor: 'pointer',
                  color: on ? 'var(--white)' : 'var(--dim)',
                  borderColor: on ? 'var(--white)' : 'rgba(107, 139, 164, 0.25)',
                  background: 'rgba(5, 8, 15, 0.6)',
                }}
              >
                <span style={{ width: 26, height: 8, background: `linear-gradient(90deg, ${pair.primary}, ${pair.secondary})`, boxShadow: on ? `0 0 8px ${pair.primary}` : 'none' }} />
                {p === 'custom' ? 'MY OWN' : THEME_PRESETS[p].label}
              </span>
            );
          })}
        </div>
        {theme.preset === 'custom' && (
          <div style={{ display: 'flex', gap: 16, marginTop: 8, alignItems: 'center' }}>
            <label className="mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
              MAIN <input type="color" value={colors.primary} onChange={(e) => setTheme({ primary: e.target.value })} aria-label="Main colour" />
            </label>
            <label className="mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
              SECOND <input type="color" value={colors.secondary} onChange={(e) => setTheme({ secondary: e.target.value })} aria-label="Second colour" />
            </label>
            <span style={{ flex: 1, height: 10, background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }} />
          </div>
        )}
        <div className="field__hint">
          The main colour paints the whole HUD (orb, rings, panels, glow); the second colour is the other end of the gradient (the line under the top bar, the
          orb&apos;s core, the background glow). The change shows right away - press Save to keep it. Red and green always mean problems and OK.
        </div>
      </div>
    </>
  );
}
