export const PROFILE_PHOTO_TRIGGER_CLASS =
  "relative mb-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export const PROFILE_PHOTO_BADGE_CLASS =
  "absolute bottom-0 right-0 flex size-10 items-center justify-center rounded-full border-2 border-background bg-surface-container-high text-primary shadow-lg";

export const PROFILE_PHOTO_STACK_CLASS =
  "flex w-full flex-col items-stretch gap-3";

export const PROFILE_PHOTO_OPTION_CLASS =
  "flex min-h-14 w-full items-center gap-3 rounded-xl border border-outline px-4 text-left text-body-base font-semibold text-on-surface hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary";

export const PROFILE_PHOTO_CAMERA_OPTION_CLASS = `${PROFILE_PHOTO_OPTION_CLASS} [@media(pointer:fine)]:hidden`;

export const PROFILE_PHOTO_REMOVE_OPTION_CLASS =
  "flex min-h-14 w-full items-center gap-3 rounded-xl border border-error/60 px-4 text-left text-body-base font-semibold text-error hover:bg-error/10 focus-visible:outline-2 focus-visible:outline-error";

export const PROFILE_PHOTO_TOUCH_TEXT_CLASS =
  "[@media(pointer:fine)]:hidden";

export const PROFILE_PHOTO_MOUSE_TEXT_CLASS =
  "hidden [@media(pointer:fine)]:inline";

export const PROFILE_PHOTO_INPUT_CLASS = "hidden";

export const PROFILE_PHOTO_VIEWPORT_CLASS =
  "relative mx-auto size-[256px] shrink-0 cursor-grab touch-none select-none overflow-hidden rounded-full border-2 border-primary bg-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:cursor-grabbing";

export const PROFILE_PHOTO_PREVIEW_CLASS =
  "pointer-events-none absolute left-1/2 top-1/2 max-w-none";

export const PROFILE_PHOTO_PREVIEW_LOADING_CLASS =
  "pointer-events-none invisible absolute left-1/2 top-1/2";

export const PROFILE_PHOTO_HINT_CLASS =
  "text-center text-body-md text-on-surface-variant";

export const PROFILE_PHOTO_ZOOM_CLASS =
  "flex min-h-11 items-center gap-3 text-body-md text-on-surface";

export const PROFILE_PHOTO_RANGE_CLASS =
  "min-h-11 flex-1 accent-primary";

export const PROFILE_PHOTO_ACTIONS_CLASS =
  "grid grid-cols-2 gap-3";

export const PROFILE_PHOTO_SECONDARY_CLASS =
  "min-h-12 rounded-xl border border-outline px-4 text-body-base font-semibold text-on-surface hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary";

export const PROFILE_PHOTO_PRIMARY_CLASS =
  "min-h-12 rounded-xl bg-primary px-4 text-body-base font-semibold text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60";

export const PROFILE_PHOTO_DANGER_CLASS =
  "min-h-12 rounded-xl bg-error px-4 text-body-base font-semibold text-on-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error disabled:opacity-60";

export const PROFILE_PHOTO_ERROR_CLASS =
  "rounded-xl border border-error/60 bg-error/10 px-4 py-3 text-body-md text-on-surface";

export const PROFILE_PHOTO_QUESTION_CLASS =
  "text-center text-body-base text-on-surface";
