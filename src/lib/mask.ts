/**
 * Dependency-free input-mask engine used by `Input`'s `mask` prop.
 *
 * Pattern characters: `9` = digit, `a` = letter, `*` = alphanumeric.
 * Every other character is a literal. The formatted string is always aligned
 * to the mask by index (one output character per mask slot), except in
 * "lazy" mode (no placeholder char) where it is truncated after the last
 * filled slot.
 */

type SlotKind = 'digit' | 'letter' | 'alnum' | 'literal';

export interface MaskSlot {
  kind: SlotKind;
  char: string;
}

export interface MaskOptions {
  /** Placeholder for unfilled slots. `null` = lazy (no placeholder chars). */
  maskChar: string | null;
  /** Per-slot placeholder override, e.g. `"__h __m"`. Ignored when `maskChar` is `null`. */
  maskPlaceholder?: string | null;
}

export interface FormatResult {
  value: string;
  /** Caret index in `value` corresponding to the input caret. */
  caret: number;
  /** Raw value of each slot (`null` = literal or unfilled). */
  slotValues: Array<string | null>;
}

const DIGIT = /^[0-9]$/;
const LETTER = /^\p{L}$/u;

export function parseMask(mask: string): MaskSlot[] {
  return Array.from(mask, (char) => {
    if (char === '9') return { kind: 'digit', char };
    if (char === 'a') return { kind: 'letter', char };
    if (char === '*') return { kind: 'alnum', char };
    return { kind: 'literal', char };
  });
}

function accepts(slot: MaskSlot, ch: string): boolean {
  switch (slot.kind) {
    case 'digit':
      return DIGIT.test(ch);
    case 'letter':
      return LETTER.test(ch);
    case 'alnum':
      return DIGIT.test(ch) || LETTER.test(ch);
    default:
      return false;
  }
}

/** Normalises the `maskChar` prop: `undefined` -> `"_"`, `null`/`""` -> lazy. */
export function resolveMaskChar(maskChar: string | null | undefined): string | null {
  if (maskChar === undefined) return '_';
  if (maskChar === null || maskChar === '') return null;
  return Array.from(maskChar)[0] ?? null;
}

/**
 * Pours `input` through the mask: characters that fit the next slot fill it,
 * literals typed/pasted by the user are consumed, everything else (including
 * placeholder characters from an earlier render) is dropped.
 *
 * `caretIn` is a caret index in `input`; the result's `caret` is where that
 * caret lands in the formatted value. With `skipLiterals` (typing/paste) the
 * caret is moved past literals that directly follow it.
 */
export function formatMask(
  input: string,
  slots: MaskSlot[],
  { maskChar, maskPlaceholder }: MaskOptions,
  caretIn: number = input.length,
  skipLiterals = true,
): FormatResult {
  const n = slots.length;
  const slotValues: Array<string | null> = new Array(n).fill(null);
  const chars = Array.from(input);
  let p = 0;
  let caretSlot = 0;
  let caretSet = false;
  let utf16 = 0;

  for (const ch of chars) {
    if (!caretSet && utf16 >= caretIn) {
      caretSlot = p;
      caretSet = true;
    }
    utf16 += ch.length;

    let s = p;
    let consumedLiteral = false;
    while (s < n && slots[s]?.kind === 'literal') {
      if (slots[s]?.char === ch) {
        p = s + 1;
        consumedLiteral = true;
        break;
      }
      s++;
    }
    if (consumedLiteral) continue;
    const target = slots[s];
    if (target && accepts(target, ch)) {
      slotValues[s] = ch;
      p = s + 1;
    }
  }
  if (!caretSet) caretSlot = p;

  let lastFilled = -1;
  for (let i = 0; i < n; i++) if (slotValues[i] !== null) lastFilled = i;

  const placeholderChars = maskChar === null ? null : Array.from(maskPlaceholder ?? '');
  let out = '';
  let end = n;
  if (maskChar === null) {
    if (lastFilled === -1) {
      end = 0;
    } else {
      // keep the literals that directly follow the last filled slot
      end = lastFilled + 1;
      while (end < n && slots[end]?.kind === 'literal') end++;
    }
  }
  for (let i = 0; i < end; i++) {
    const slot = slots[i];
    if (!slot) continue;
    if (slot.kind === 'literal') out += slot.char;
    else out += slotValues[i] ?? placeholderChars?.[i] ?? maskChar ?? '';
  }

  let caretPos = caretSlot;
  if (skipLiterals) {
    while (caretPos < n && slots[caretPos]?.kind === 'literal') caretPos++;
  }
  // Slots are one UTF-16 unit each in practice; clamp for astral letters.
  caretPos = Math.min(caretPos, out.length);

  return { value: out, caret: caretPos, slotValues };
}

/** The empty masked value, e.g. `"__h __m"` (or `""` in lazy mode). */
export function emptyMask(mask: string, options: MaskOptions): string {
  return formatMask('', parseMask(mask), options).value;
}

/** True when no slot of `value` is filled — also for `"__h __m"`-style values. */
export function isMaskEmpty(value: string | null | undefined, mask: string): boolean {
  if (!value) return true;
  return formatMask(value, parseMask(mask), { maskChar: null }).slotValues.every((v) => v === null);
}

/** Index of the first unfilled slot (or the end of the mask when full). */
export function firstEmptyCaret(slotValues: Array<string | null>, slots: MaskSlot[]): number {
  for (let i = 0; i < slots.length; i++) {
    if (slots[i]?.kind !== 'literal' && slotValues[i] === null) return i;
  }
  return slots.length;
}

/**
 * Resolves a user edit into the string to run through `formatMask`.
 *
 * A backspace/delete that only removed literals (e.g. the space in
 * `"08h |30m"`) would otherwise be re-inserted and the caret would never
 * move; in that case the nearest filled slot is removed instead.
 */
export function resolveEdit(
  prev: string,
  next: string,
  caret: number,
  inputType: string | undefined,
  slots: MaskSlot[],
  options: MaskOptions,
): { input: string; caret: number } {
  const isDelete = inputType?.startsWith('delete') ?? false;
  const removed = prev.length - next.length;
  if (!isDelete || removed <= 0 || prev.slice(0, caret) + prev.slice(caret + removed) !== next) {
    return { input: next, caret };
  }

  const { slotValues } = formatMask(prev, slots, options);
  const touchedFilled = slotValues.slice(caret, caret + removed).some((v) => v !== null);
  if (touchedFilled) return { input: next, caret };

  const backward = inputType !== 'deleteContentForward' && inputType !== 'deleteWordForward';
  let target = -1;
  if (backward) {
    for (let i = Math.min(caret, slotValues.length) - 1; i >= 0; i--) {
      if (slotValues[i] !== null) {
        target = i;
        break;
      }
    }
  } else {
    for (let i = caret + removed; i < slotValues.length; i++) {
      if (slotValues[i] !== null) {
        target = i;
        break;
      }
    }
  }
  if (target === -1) return { input: next, caret };
  return { input: prev.slice(0, target) + prev.slice(target + 1), caret: target };
}
