import type {LangCode, TechniqueDefinition, UiLocaleBundle} from '../types/story';
import {TECHNIQUES_PART_1} from './techniques_part1';
import {TECHNIQUES_PART_2} from './techniques_part2';
import {UI_EN, UI_ES} from './ui_en_es';
import {UI_DE, UI_FR, UI_PT} from './ui_eu';
import {UI_AR, UI_HI, UI_JA, UI_RU, UI_ZH} from './ui_intl';

export const UI_BUNDLES: Record<LangCode, UiLocaleBundle> = {
  en: UI_EN,
  es: UI_ES,
  fr: UI_FR,
  de: UI_DE,
  pt: UI_PT,
  ar: UI_AR,
  hi: UI_HI,
  ru: UI_RU,
  zh: UI_ZH,
  ja: UI_JA,
};

export const TECHNIQUES: TechniqueDefinition[] = [
  ...TECHNIQUES_PART_1,
  ...TECHNIQUES_PART_2,
];

export function getUiBundle(lang: LangCode): UiLocaleBundle {
  return UI_BUNDLES[lang] ?? UI_BUNDLES.en;
}
