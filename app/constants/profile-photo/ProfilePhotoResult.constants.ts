export const PROFILE_PHOTO_RESULT = {
  DONE: "done",
  FAILED: "failed",
  INVALID_IMAGE: "invalid-image",
  NOT_ALLOWED: "not-allowed",
  TOO_LARGE: "too-large",
} as const;

export type ProfilePhotoResult =
  (typeof PROFILE_PHOTO_RESULT)[keyof typeof PROFILE_PHOTO_RESULT];
