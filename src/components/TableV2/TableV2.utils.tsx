import type { CSSProperties, MouseEvent } from 'react';
import type { Column, ColumnDef } from '@tanstack/react-table';
import { createTestId } from '../../lib/testId';
import { Checkbox } from '../Checkbox';
import { TableV2RowActionsMenu } from './TableV2RowActions';
import type { TableV2Align, TableV2Density, TableV2RowAction } from './TableV2.types';

export const densityStyles: Record<TableV2Density, string> = {
  comfortable: 'py-3',
  compact: 'py-2',
};

export const alignStyles: Record<TableV2Align, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

/**
 * Prepended to `columns` when `enableRowSelection` is on and no `'select'` column exists already.
 * With a `dataTestId` prefix the checkboxes get `${prefix}-select-all` and `${prefix}-row_select-${row.id}`.
 */
export function createSelectionColumn<TData>(dataTestId?: string): ColumnDef<TData, unknown> {
  const testId = createTestId(dataTestId);
  return {
    id: 'select',
    size: 40,
    minSize: 40,
    maxSize: 40,
    enableSorting: false,
    enableHiding: false,
    enableResizing: false,
    enableColumnFilter: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows"
        dataTestId={testId('select-all')}
        checked={table.getIsAllRowsSelected()}
        indeterminate={table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()}
        onChange={table.getToggleAllRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        dataTestId={testId(`row_select-${row.id}`)}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        indeterminate={row.getIsSomeSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  };
}

/** A trailing `'actions'` column rendering a kebab menu built from `getActions(row)`. */
export function createRowActionsColumn<TData>(
  getActions: (row: TData) => TableV2RowAction<TData>[],
  options?: { header?: string; size?: number },
): ColumnDef<TData, unknown> {
  return {
    id: 'actions',
    header: options?.header ?? '',
    size: options?.size ?? 56,
    enableSorting: false,
    enableColumnFilter: false,
    enableResizing: false,
    cell: ({ row }) => (
      <TableV2RowActionsMenu row={row.original} actions={getActions(row.original)} />
    ),
  };
}

const INTERACTIVE_SELECTOR =
  'a[href], button, input, select, textarea, label, [role="button"], [role="checkbox"], [role="switch"], [role="menuitem"]';

/** True when a row click started on a control inside the row, which handles the click itself. */
export function isFromInteractiveElement({ target, currentTarget }: MouseEvent): boolean {
  const control = (target as Element).closest(INTERACTIVE_SELECTOR);
  // The mobile row is itself a `role="button"`, so it doesn't count.
  return !!control && control !== currentTarget && currentTarget.contains(control);
}

/** Sticky inline styles for a pinned column/header cell — offsets by the running width of columns pinned ahead of it. */
export function getPinnedStyles<TData, TValue>(column: Column<TData, TValue>): CSSProperties {
  const isPinned = column.getIsPinned();
  if (!isPinned) return {};

  return {
    position: 'sticky',
    left: isPinned === 'left' ? `${column.getStart('left')}px` : undefined,
    right: isPinned === 'right' ? `${column.getAfter('right')}px` : undefined,
    zIndex: 1,
  };
}
