import { DayJSLocale, STORE_KEYS, TRANSLATION_LOCALE } from '../enums';
import { getLocalStorageItem } from './storage';

/** The selected language tag, e.g. `hy-AM`. Defaults to `en-US`. */
export const getActiveLanguageCode = (): string =>
  (getLocalStorageItem(STORE_KEYS.selectedLanguage) as string) || 'en-US';

/** The translation code of the selected language: `en`, `hy` or `ru`. */
export const getTranslationLocale = (): string =>
  TRANSLATION_LOCALE[getActiveLanguageCode() as keyof typeof TRANSLATION_LOCALE] || 'en';

/** The dayjs locale name of the selected language: `en`, `hy-am` or `ru`. */
export const getDayJSLocale = (): string =>
  DayJSLocale[getTranslationLocale() as keyof typeof DayJSLocale] || 'en';
