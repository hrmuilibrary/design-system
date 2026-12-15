import type { InputHTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';

export type InputSize = 'lg' | 'md' | 'sm';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, BaseProps {
  label?: ReactNode;
  /** Content rendered on the label row, right of the label text and required marker — e.g. an info tooltip trigger. Rendered as a sibling of the `<label>`, not a child, so an interactive addon never steals focus into the field. */
  labelAddons?: ReactNode;
  helperText?: ReactNode;
  errorText?: ReactNode;
  size?: InputSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  leftAddon?: ReactNode;
  rightAddon?: ReactNode;
  error?: boolean;
  wrapperClassName?: string;
  /**
   * Input mask pattern. `9` = digit, `a` = letter, `*` = alphanumeric; any
   * other character is a literal, e.g. `"99h 99m"` or `"(999) 999-9999"`.
   * `onChange`'s `event.target.value` is the masked value (`"08h 30m"`).
   * A controlled empty/undefined `value` renders the empty mask (`"__h __m"`).
   */
  mask?: string;
  /**
   * Placeholder character for unfilled mask slots. Defaults to `"_"`.
   * `null` shows no placeholder characters (only what has been typed).
   */
  maskChar?: string | null;
  /**
   * Optional full placeholder for unfilled slots, aligned to `mask` by index,
   * e.g. `"__h __m"` or `"HHh MMm"`. When `maskChar` is `null` it is used as
   * the native `placeholder` instead.
   */
  maskPlaceholder?: string | null;
}
