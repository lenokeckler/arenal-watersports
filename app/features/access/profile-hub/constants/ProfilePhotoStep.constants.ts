export const PROFILE_PHOTO_STEP = {
  CLOSED: "closed",
  CROP: "crop",
  OPTIONS: "options",
  REMOVAL: "removal",
} as const;

export type ProfilePhotoStep =
  (typeof PROFILE_PHOTO_STEP)[keyof typeof PROFILE_PHOTO_STEP];
