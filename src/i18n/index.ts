import { EN_BUNDLE } from './en';
import { DE_BUNDLE } from './de';
import type { Lang, SiteBundle } from './types';

export type { Lang, SiteBundle };

export function getBundle(lang: Lang): SiteBundle {
  return lang === 'de' ? DE_BUNDLE : EN_BUNDLE;
}

export function formatUi(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
