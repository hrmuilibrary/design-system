import type { SnackbarContextValue } from './Snackbar.types';

type Show = SnackbarContextValue['show'];
type Notification = Parameters<Show>[0];

const providers: Show[] = [];
const pending: Notification[] = [];

/** Called by `SnackbarProvider` on mount. Returns the cleanup function. */
export const registerSnackbar = (show: Show): (() => void) => {
  providers.push(show);
  pending.splice(0).forEach((item) => show(item));
  return () => {
    providers.splice(providers.indexOf(show), 1);
  };
};

/** Shows a snackbar from code outside React, through the most recently mounted
 *  `SnackbarProvider`. Before any provider mounts, the message waits for the first one. */
export const notify = (item: Notification): void => {
  const show = providers.at(-1);
  if (show) {
    show(item);
  } else {
    pending.push(item);
  }
};
