import { ACTION_SHEET_PLACEMENT } from "../constants/ActionSheetPlacement.constants";

export type ActionSheetPlacement =
  (typeof ACTION_SHEET_PLACEMENT)[keyof typeof ACTION_SHEET_PLACEMENT];
