import { useStore } from './store';
import { cleanName } from '../../electron/persona';
import { savedLook } from '../services/theme';

let fallback: string | null = null;

/** The name the operator gave the assistant (Settings -> Personalize); "Ultron" by default. */
export function useAssistantName(): string {
  const name = useStore((s) => s.settings?.persona?.name);
  if (name) return cleanName(name);
  fallback ??= savedLook().name;
  return fallback;
}

/** Long names get tighter letter-spacing so they still fit the top bar and the orb. */
export function nameSpacing(name: string, normal: string, tight: string): string {
  return name.length > 9 ? tight : normal;
}
