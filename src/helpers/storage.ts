import { STORE_KEYS } from '../enums';

/** Returns the parsed value, the raw string when it isn't JSON, or `null` when unset. */
export const getLocalStorageItem = (key: string): unknown => {
  const storedValue = localStorage.getItem(key);
  if (!storedValue) {
    return storedValue;
  }
  try {
    return JSON.parse(storedValue);
  } catch {
    return storedValue;
  }
};

/** Strings are stored as is; everything else is stored as JSON. */
export const setLocalStorageItem = (key: string, value: unknown): void => {
  localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
};

export const removeLocalStorageItem = (key: string): void => {
  localStorage.removeItem(key);
};

/** Removes every `STORE_KEYS` entry except `preservedKeys`. Other keys are left alone. */
export const clearStorage = (preservedKeys: STORE_KEYS[] = [STORE_KEYS.theme]): void => {
  Object.values(STORE_KEYS).forEach((key) => {
    if (!preservedKeys.includes(key)) {
      localStorage.removeItem(key);
    }
  });
};
