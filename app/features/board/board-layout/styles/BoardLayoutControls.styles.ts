export const BOARD_LAYOUT_CONTROLS_CLASS =
  "mt-2 flex flex-col gap-3 border-t border-outline/60 pt-3";

export const BOARD_LAYOUT_LABEL_CLASS =
  "text-body-sm uppercase tracking-wide text-on-surface-variant";

export const BOARD_LAYOUT_COLUMNS_GROUP_CLASS =
  "grid grid-cols-2 gap-2";

const BOARD_LAYOUT_COLUMNS_OPTION_BASE_CLASS =
  "min-h-11 rounded-lg px-3 text-body-md";

export const BOARD_LAYOUT_COLUMNS_OPTION_IDLE_CLASS = `${BOARD_LAYOUT_COLUMNS_OPTION_BASE_CLASS} border border-outline text-on-surface-variant hover:bg-surface-container-high`;

export const BOARD_LAYOUT_COLUMNS_OPTION_SELECTED_CLASS = `${BOARD_LAYOUT_COLUMNS_OPTION_BASE_CLASS} border-2 border-primary bg-primary/15 font-semibold text-on-surface`;

export const resolveBoardLayoutColumnsOptionClassName = (
  isSelected: boolean
): string =>
  isSelected
    ? BOARD_LAYOUT_COLUMNS_OPTION_SELECTED_CLASS
    : BOARD_LAYOUT_COLUMNS_OPTION_IDLE_CLASS;
