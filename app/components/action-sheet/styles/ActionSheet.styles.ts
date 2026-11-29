import { ACTION_SHEET_PLACEMENT } from "../constants/ActionSheetPlacement.constants";
import type { ActionSheetPlacement } from "../models/ActionSheetPlacement.type";

export const ACTION_SHEET_OVERLAY_CLASS =
  "fixed inset-0 z-40 flex flex-col justify-end";

export const ACTION_SHEET_BACKDROP_CLASS =
  "absolute inset-0 bg-surface/70 backdrop-blur-sm";

export const ACTION_SHEET_PANEL_CLASS =
  "relative z-10 mx-auto flex max-h-[90vh] w-full max-w-form flex-col rounded-t-3xl border-t border-outline-variant bg-surface-container-lowest/95 backdrop-blur-xl";

export const ACTION_SHEET_HEADER_CLASS =
  "flex shrink-0 items-center justify-between gap-sm border-b border-outline-variant/50 px-margin-mobile py-sm";

export const ACTION_SHEET_TITLE_CLASS =
  "text-title-md font-semibold text-on-surface";

export const ACTION_SHEET_CLOSE_CLASS =
  "min-h-11 rounded-xl border border-outline-variant px-md text-on-surface-variant hover:bg-on-surface/10";

export const ACTION_SHEET_BODY_CLASS =
  "flex-1 overflow-y-auto px-margin-mobile py-md";

export const ACTION_SHEET_PLACEMENT_OVERLAY_CLASS: Record<
  ActionSheetPlacement,
  string
> = {
  [ACTION_SHEET_PLACEMENT.BOTTOM]:
    ACTION_SHEET_OVERLAY_CLASS,
  [ACTION_SHEET_PLACEMENT.SIDE]: `${ACTION_SHEET_OVERLAY_CLASS} md:flex-row md:justify-end`,
};

export const ACTION_SHEET_PLACEMENT_PANEL_CLASS: Record<
  ActionSheetPlacement,
  string
> = {
  [ACTION_SHEET_PLACEMENT.BOTTOM]: ACTION_SHEET_PANEL_CLASS,
  [ACTION_SHEET_PLACEMENT.SIDE]: `${ACTION_SHEET_PANEL_CLASS} md:mx-0 md:h-full md:max-h-none md:w-96 md:max-w-none md:rounded-none md:rounded-l-3xl md:border-t-0 md:border-l`,
};
