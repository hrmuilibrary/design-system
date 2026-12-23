import { CUSTOM_SCROLL_MESSAGE, CUSTOM_SCROLL_NAME } from '../constants';

/** Returns a function that announces a scroll on `document` as a `CUSTOM_SCROLL_NAME` event. */
export const useDispatchEventOnScroll = () => (): void => {
  document.dispatchEvent(new CustomEvent(CUSTOM_SCROLL_NAME, { detail: CUSTOM_SCROLL_MESSAGE }));
};
