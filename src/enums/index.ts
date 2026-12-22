export enum STATUS_CODE {
  UNAUTHORIZED = 401,
  PERMISSION_DENIED = 403,
  BAD_REQUEST = 400,
  SERVER_ISSUE = 500,
}

export enum MESSAGE_TYPE {
  success = 'success',
  error = 'error',
  warning = 'warning',
  information = 'information',
}

/** `localStorage` keys shared by the apps. `clearStorage` removes all of them except `theme`. */
export enum STORE_KEYS {
  selectedLanguage = 'selectedLanguage',
  theme = 'theme',
  userActiveRole = 'userActiveRole',
  roleInfo = 'roleInfo',
  userInfo = 'userInfo',
  navigationInfo = 'navigationInfo',
  isNavMenuExpanded = 'isNavMenuExpanded',
  isAuthenticated = 'isAuthenticated',
  personId = 'personId',
  isMobile = 'isMobile',
}

export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
}

export enum FILE_UPLOAD_ERRORS {
  size,
  type,
}

/** Language tag -> translation file code. Not the same as the `TranslationLocale` type,
 *  which is the union of the language tags themselves. */
export enum TRANSLATION_LOCALE {
  'en-US' = 'en',
  'hy-AM' = 'hy',
  'ru-RU' = 'ru',
}

/** Translation file code -> dayjs locale name. */
export enum DayJSLocale {
  en = 'en',
  hy = 'hy-am',
  ru = 'ru',
}
