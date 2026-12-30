import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { mergeRefs } from '../../lib/mergeRefs';
import { PortalContext } from '../../lib/PortalContext';
import { MOTION_DURATION } from '../../lib/motion';
import { useMountTransition } from '../../lib/useMountTransition';
import { useHideBodyScroll } from '../../hooks';
import type { DrawerProps, DrawerSide, DrawerSize } from './Drawer.types';

const horizontalSize: Record<DrawerSize, string> = {
  sm: 'w-[320px]',
  md: 'w-[420px]',
  lg: 'w-[560px]',
  xl: 'w-[720px]',
};

const verticalSize: Record<DrawerSize, string> = {
  sm: 'h-[240px]',
  md: 'h-[360px]',
  lg: 'h-[480px]',
  xl: 'h-[600px]',
};

const sideClasses: Record<DrawerSide, string> = {
  right: 'inset-y-0 right-0 border-l',
  left: 'inset-y-0 left-0 border-r',
  top: 'inset-x-0 top-0 border-b',
  bottom: 'inset-x-0 bottom-0 border-t',
};

const offscreenClasses: Record<DrawerSide, string> = {
  right: 'translate-x-full',
  left: '-translate-x-full',
  top: '-translate-y-full',
  bottom: 'translate-y-full',
};

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  {
    open,
    onClose,
    side = 'right',
    size = 'md',
    title,
    description,
    children,
    footer,
    closeOnOverlayClick = true,
    showClose = true,
    animated = true,
    headerActions,
    className,
    dataTestId,
  },
  ref,
) {
  // Unique per instance, so stacked dialogs don't point at each other's heading.
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Exposed to descendants so their floating content portals inside this top-layer dialog.
  const [dialogEl, setDialogEl] = useState<HTMLDialogElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { mounted, state } = useMountTransition(open, animated ? MOTION_DURATION.slow : 0);
  const shown = state === 'entered';

  useHideBodyScroll(mounted);

  // Native modal <dialog>: showModal() provides the top layer, inert background,
  // focus containment and implicit aria-modal, so none of that is hand-rolled.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!mounted || !dialog || dialog.open) return;
    dialog.showModal();
    // preventScroll: the panel is still translated off-screen here; a plain
    // focus() would scroll the dialog to reveal it and kill the slide-in.
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [mounted]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    return () => prevFocus?.focus?.();
  }, [open]);

  if (!mounted) return null;

  const isHorizontal = side === 'left' || side === 'right';
  const sizeCls = isHorizontal ? horizontalSize[size] : verticalSize[size];

  const content = (
    <dialog
      ref={mergeRefs(dialogRef, setDialogEl)}
      // Escape fires the native `cancel` event; hand closing over to the consumer
      // (controlled `open`) instead of letting the browser close it directly.
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      inert={state === 'exiting'}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none overflow-clip border-0 bg-transparent p-0 text-inherit backdrop:bg-transparent"
      data-test-id={dataTestId}
    >
      <div
        className={cn(
          'absolute inset-0 bg-black/50',
          animated && 'transition-opacity duration-200 motion-reduce:transition-none',
          shown ? 'opacity-100' : 'opacity-0',
        )}
        onClick={() => closeOnOverlayClick && onClose()}
        aria-hidden
      />
      <div
        ref={mergeRefs(ref, panelRef)}
        tabIndex={-1}
        className={cn(
          'absolute bg-bg-default shadow-z5 outline-none flex flex-col',
          sideClasses[side],
          isHorizontal ? `${sizeCls} h-full max-w-full` : `${sizeCls} w-full max-h-full`,
          'border-border-default',
          animated &&
            'transition-transform duration-300 ease-out motion-reduce:transition-none will-change-transform',
          shown ? 'translate-x-0 translate-y-0' : offscreenClasses[side],
          className,
        )}
      >
        {(title || showClose || headerActions) && (
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-border-default">
            <div className="flex-1 min-w-0">
              {title && (
                <h2
                  id={titleId}
                  data-test-id={dataTestId ? `${dataTestId}-drawer-title` : undefined}
                  className="text-h-xs font-semibold text-fg-default"
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  id={descriptionId}
                  data-test-id={dataTestId ? `${dataTestId}-drawer-subtitle` : undefined}
                  className="mt-1 text-p-std text-fg-secondary"
                >
                  {description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0 -mr-2 -mt-2">
              {headerActions}
              {showClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  data-test-id={dataTestId ? `${dataTestId}-drawer-close-button` : undefined}
                  className="p-2 rounded-md text-fg-secondary hover:text-fg-default hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        )}
        {children && <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>}
        {footer && (
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border-default bg-bg-container">
            {footer}
          </div>
        )}
      </div>
    </dialog>
  );

  return createPortal(
    <PortalContext.Provider value={dialogEl}>{content}</PortalContext.Provider>,
    document.body,
  );
});
