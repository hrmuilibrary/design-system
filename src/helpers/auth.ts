import { STATUS_CODE, STORE_KEYS } from '../enums';
import { getTranslationLocale } from './locale';
import { clearStorage, removeLocalStorageItem } from './storage';

const AUTH_ROUTES = {
  login: '/auth/login',
  logout: '/auth/logout',
  session: '/auth/session',
};

const DEFAULT_MESSAGES = {
  permissionDenied: 'Permission denied',
  badRequest: 'An unexpected error occurred. Please contact support for assistance.',
};

const MESSAGES: Record<string, typeof DEFAULT_MESSAGES> = {
  en: {
    permissionDenied: 'Permission denied',
    badRequest: 'An unexpected error occurred. Please contact support for assistance.',
  },
  ru: {
    permissionDenied: 'Доступ запрещен',
    badRequest: 'Произошла непредвиденная ошибка. Обратитесь в службу поддержки за помощью.',
  },
  hy: {
    permissionDenied: 'Permission denied',
    badRequest: 'An unexpected error occurred. Please contact support for assistance.',
  },
};

const getEncodedReturnUrl = (): string =>
  encodeURIComponent(`${window.location.pathname}${window.location.search}`);

/** The first path segment, which identifies the current app, e.g. `/cr`. */
export const getModulePrefix = (): string => `/${window.location.pathname.split('/')[1] || 'cr'}`;

export const logout = (path = '/auth/logout'): void => {
  clearStorage();
  window.location.href = `${getModulePrefix()}${path}?returnUrl=${getEncodedReturnUrl()}`;
};

export interface CheckAuthorizationOptions {
  /** Shows the error to the user. Without it, 400, 403 and 500 responses are silent. */
  onError?: (message: string) => void;
}

/** Handles a failed request: 401 redirects to login (or to logout when the session is still
 *  active); 400, 403 and 500 pass a translated message to `onError`. */
export const checkAuthorization = (
  statusCode: STATUS_CODE,
  { onError }: CheckAuthorizationOptions = {},
): void => {
  if (statusCode === STATUS_CODE.UNAUTHORIZED) {
    const baseUrl = `${window.location.origin}${getModulePrefix()}`;
    const loginUrl = `${baseUrl}${AUTH_ROUTES.login}?returnUrl=${getEncodedReturnUrl()}`;

    const redirectToLogin = () => {
      removeLocalStorageItem(STORE_KEYS.userActiveRole);
      window.location.href = loginUrl;
    };

    fetch(`${baseUrl}${AUTH_ROUTES.session}`)
      .then((res) => res.json())
      .then((res) => {
        if (res?.isAuthenticated) {
          window.location.href = `${baseUrl}${AUTH_ROUTES.logout}`;
        } else {
          redirectToLogin();
        }
      })
      .catch(redirectToLogin);
    return;
  }

  const messages = MESSAGES[getTranslationLocale()] ?? DEFAULT_MESSAGES;

  if (statusCode === STATUS_CODE.PERMISSION_DENIED) {
    onError?.(messages.permissionDenied);
  }
  if (statusCode === STATUS_CODE.BAD_REQUEST || statusCode === STATUS_CODE.SERVER_ISSUE) {
    onError?.(messages.badRequest);
  }
};
