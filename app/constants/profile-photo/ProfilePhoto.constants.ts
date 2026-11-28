export const PROFILE_PHOTO = {
  ACCEPTED_TYPES: "image/jpeg,image/png,image/webp",
  BUCKET: "worker-avatars",
  CAPTURE_USER: "user",
  FORM_FIELD: "photo",
  MAX_INPUT_PIXELS: 24_000_000,
  MAX_UPLOAD_BYTES: 900_000,
  OUTPUT_FORMAT: "webp",
  OUTPUT_QUALITY: 82,
  OUTPUT_SIZE_PX: 512,
  OUTPUT_TYPE: "image/webp",
  SIGNED_URL_SECONDS: 3600,
} as const;
