import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps, TranslationLocale } from '../../types';

export type UnderConstructionSize = 'lg' | 'sm';

export interface UnderConstructionProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>, BaseProps {
  size?: UnderConstructionSize;
  /** Language of the default title and description. Defaults to `'en-US'`. */
  locale?: TranslationLocale;
  /** Overrides the default title for the current `locale`. */
  title?: ReactNode;
  /** Overrides the default maintenance message for the current `locale`. */
  description?: ReactNode;
  /** Defaults to a `Construction` icon in an `IconTile` circle — pass your own illustration node to override. */
  illustration?: ReactNode;
}
