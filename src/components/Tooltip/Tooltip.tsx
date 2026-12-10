import { createPortal } from 'react-dom';
import { cloneElement, forwardRef, isValidElement, useId, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { createTestId } from '../../lib/testId';
import { mergeRefs } from '../../lib/mergeRefs';
import { useFloatingPosition, type FloatingSide } from '../../lib/useFloatingPosition';
import { usePortalContainer } from '../../lib/PortalContext';
import type { TooltipProps, TooltipSide, TooltipSize } from './Tooltip.types';

const sizeStyles: Record<TooltipSize, string> = {
  lg: 'px-3 py-2 text-p-std',
  sm: 'px-2 py-1 text-p-sm',
};

const sidePosition: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

const arrowPosition: Record<TooltipSide, string> = {
  top: 'top-full left-1/2 -translate-x-1/2 border-t-fg-default border-x-transparent border-b-transparent',
  bottom:
    'bottom-full left-1/2 -translate-x-1/2 border-b-fg-default border-x-transparent border-t-transparent',
  left: 'left-full top-1/2 -translate-y-1/2 border-l-fg-default border-y-transparent border-r-transparent',
  right:
    'right-full top-1/2 -translate-y-1/2 border-r-fg-default border-y-transparent border-l-transparent',
};

const arrowBorderStyles: Record<FloatingSide, string> = {
  top: 'border-t-fg-default border-x-transparent border-b-transparent',
  bottom: 'border-b-fg-default border-x-transparent border-t-transparent',
  left: 'border-l-fg-default border-y-transparent border-r-transparent',
  right: 'border-r-fg-default border-y-transparent border-l-transparent',
};

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  {
    content,
    children,
    side = 'top',
    size = 'sm',
    delay = 150,
    portalTarget,
    className,
    dataTestId,
  },
  ref,
) {
  const testId = createTestId(dataTestId);
  const [open, setOpen] = useState(false);
  const [panelEl, setPanelEl] = useState<HTMLSpanElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

  const contextContainer = usePortalContainer();
  const effectivePortalTarget = portalTarget === undefined ? contextContainer : portalTarget;

  const { style, arrowStyle, resolvedSide } = useFloatingPosition({
    anchor: anchorRef,
    panel: panelEl,
    open: open && !!effectivePortalTarget,
    side,
    offset: 8,
    constrainToViewport: true,
  });

  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(false);
  };

  if (!isValidElement(children)) return children;

  // The bubble portals into document.body or an enclosing dialog — either way
  // it may land inside a .dark ancestor, making semantic tokens resolve to
  // dark-mode values. The tooltip is intentionally "inverted": bg = fg-default,
  // text = bg-default. We read both values from the anchor's computed context
  // and apply them as inline styles so the bubble always gets the right
  // inversion regardless of where it lands. We also override the CSS custom
  // properties for fg/icon tokens on the bubble so that content elements that
  // use text-fg-default (or similar) inherit the bubble's text colour instead
  // of the dark-mode white, which would make them invisible on a white bubble.
  let portalColorStyle: Record<string, string> = {};
  let arrowBorderColor: string | undefined;
  if (effectivePortalTarget && anchorRef.current) {
    const cs = getComputedStyle(anchorRef.current);
    const fg = cs.getPropertyValue('--color-fg-default').trim();
    const bg = cs.getPropertyValue('--color-bg-default').trim();
    if (fg) {
      portalColorStyle = {
        backgroundColor: fg,
        color: bg,
        // Override fg token variables so content inside the bubble inherits
        // the bubble's text colour, not the surrounding dark-mode values.
        '--color-fg-default': bg,
        '--color-fg-secondary': bg,
        '--color-fg-tertiary': bg,
        '--color-icon-primary': bg,
        '--color-icon-secondary': bg,
      };
      arrowBorderColor = fg;
    }
  }

  // Maps resolvedSide → the specific border-side CSS property that carries
  // the arrow triangle's fill color (the other three sides are transparent).
  const arrowBorderSideProp: Record<FloatingSide, string> = {
    top: 'borderTopColor',
    bottom: 'borderBottomColor',
    left: 'borderLeftColor',
    right: 'borderRightColor',
  };

  const childProps = (children.props ?? {}) as Record<string, unknown>;
  const trigger = cloneElement(children, {
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
    'aria-describedby': open ? tooltipId : childProps['aria-describedby'],
  } as Record<string, unknown>);

  const bubble = (
    <span
      ref={effectivePortalTarget ? setPanelEl : undefined}
      role="tooltip"
      id={tooltipId}
      data-test-id={testId('content')}
      style={{
        ...(effectivePortalTarget ? style : undefined),
        ...portalColorStyle,
      }}
      className={cn(
        'z-50 whitespace-pre-wrap w-max rounded-md bg-fg-default text-bg-default shadow-z3 pointer-events-none select-none',
        sizeStyles[size],
        !effectivePortalTarget && ['absolute', sidePosition[side]],
        className,
      )}
    >
      {content}
      {effectivePortalTarget ? (
        <span
          aria-hidden
          style={{
            ...arrowStyle,
            ...(arrowBorderColor ? { [arrowBorderSideProp[resolvedSide]]: arrowBorderColor } : {}),
          }}
          className={cn('absolute h-0 w-0 border-4', arrowBorderStyles[resolvedSide])}
        />
      ) : (
        <span aria-hidden className={cn('absolute h-0 w-0 border-4', arrowPosition[side])} />
      )}
    </span>
  );

  return (
    <span
      ref={mergeRefs(ref, anchorRef)}
      data-test-id={dataTestId}
      className={cn('inline-flex', !effectivePortalTarget && 'relative')}
    >
      {trigger}
      {open && (effectivePortalTarget ? createPortal(bubble, effectivePortalTarget) : bubble)}
    </span>
  );
});
