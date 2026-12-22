import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type MouseEvent,
} from 'react';
import {
  firstEmptyCaret,
  formatMask,
  parseMask,
  resolveEdit,
  resolveMaskChar,
  type MaskOptions,
} from '../../lib/mask';

type NativeProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'defaultValue' | 'onChange' | 'onFocus' | 'onClick' | 'placeholder'
>;

interface UseMaskedInputArgs extends NativeProps {
  mask?: string;
  maskChar?: string | null;
  maskPlaceholder?: string | null;
  /** Whether the consumer passed a `value` prop (even `undefined`/`""`). */
  isControlled: boolean;
}

/**
 * Props to spread on the native `<input>` to make it masked. Returns `{}`
 * when there is no `mask`, so the plain input is left completely untouched.
 *
 * The element stays a plain `<input>` (so `ref` points at the real node and
 * `onChange` is a normal React change event): the DOM value is rewritten to
 * the masked string *before* the consumer's `onChange` runs, so
 * `event.target.value` is always the masked value.
 */
export function useMaskedInput({
  mask,
  maskChar,
  maskPlaceholder,
  isControlled,
  value,
  defaultValue,
  onChange,
  onFocus,
  onClick,
  placeholder,
}: UseMaskedInputArgs): Partial<InputHTMLAttributes<HTMLInputElement>> {
  const slots = useMemo(() => parseMask(mask ?? ''), [mask]);
  const resolvedMaskChar = resolveMaskChar(maskChar);
  const options = useMemo<MaskOptions>(
    () => ({ maskChar: resolvedMaskChar, maskPlaceholder }),
    [resolvedMaskChar, maskPlaceholder],
  );

  const [inner, setInner] = useState(() => (defaultValue == null ? '' : String(defaultValue)));
  const raw = isControlled ? (value == null ? '' : String(value)) : inner;
  const display = mask ? formatMask(raw, slots, options, raw.length, false).value : '';

  // Last string put in the DOM — the "before" side of the next edit.
  const displayRef = useRef(display);
  useEffect(() => {
    displayRef.current = display;
  }, [display]);

  if (!mask) return {};

  const caretToFirstEmpty = (el: HTMLInputElement) => {
    if (el.selectionStart !== el.selectionEnd) return;
    const { slotValues } = formatMask(el.value, slots, options);
    if (slotValues.some((v) => v !== null)) return;
    const pos = firstEmptyCaret(slotValues, slots);
    el.setSelectionRange(pos, pos);
  };

  return {
    value: display,
    defaultValue: undefined,
    placeholder:
      placeholder ?? (resolvedMaskChar === null ? (maskPlaceholder ?? undefined) : undefined),
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      const el = e.currentTarget;
      const inputType = (e.nativeEvent as InputEvent).inputType;
      const edit = resolveEdit(
        displayRef.current,
        el.value,
        el.selectionStart ?? el.value.length,
        inputType,
        slots,
        options,
      );
      const isDelete = inputType?.startsWith('delete') ?? false;
      const result = formatMask(edit.input, slots, options, edit.caret, !isDelete);

      if (el.value !== result.value) el.value = result.value;
      el.setSelectionRange(result.caret, result.caret);

      // A rejected keystroke leaves the masked value as it was: restore the
      // DOM (done above) but don't report a change.
      if (result.value === displayRef.current) return;
      displayRef.current = result.value;
      if (!isControlled) setInner(result.value);
      onChange?.(e);
    },
    onFocus: (e: FocusEvent<HTMLInputElement>) => {
      onFocus?.(e);
      const el = e.currentTarget;
      // The browser places the caret after focus fires (mouse) — wait a frame.
      requestAnimationFrame(() => {
        if (document.activeElement === el) caretToFirstEmpty(el);
      });
    },
    onClick: (e: MouseEvent<HTMLInputElement>) => {
      onClick?.(e);
      caretToFirstEmpty(e.currentTarget);
    },
  };
}
