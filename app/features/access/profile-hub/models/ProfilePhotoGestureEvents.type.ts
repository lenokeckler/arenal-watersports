import type {
  KeyboardEvent,
  PointerEvent,
  SyntheticEvent,
} from "react";

export type PhotoPointerEvent =
  PointerEvent<HTMLDivElement>;
export type PhotoKeyboardEvent =
  KeyboardEvent<HTMLDivElement>;
export type PhotoLoadEvent =
  SyntheticEvent<HTMLImageElement>;
