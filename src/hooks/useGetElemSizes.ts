export interface ElemSizes {
  width: number;
  height: number;
  scrollHeight: number;
}

type MeasurableElement = Pick<HTMLElement, 'clientWidth' | 'clientHeight' | 'scrollHeight'>;

/** Reads an element's current size on every render. It does not subscribe to size changes. */
export const useGetElemSizes = (element: MeasurableElement | null): ElemSizes => ({
  width: element?.clientWidth ?? 0,
  height: element?.clientHeight ?? 0,
  scrollHeight: element?.scrollHeight ?? 0,
});
