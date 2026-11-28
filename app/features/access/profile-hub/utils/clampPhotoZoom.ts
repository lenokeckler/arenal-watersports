import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";

export const clampPhotoZoom = (zoom: number): number =>
  Math.min(
    PROFILE_PHOTO_CROP.MAX_ZOOM,
    Math.max(PROFILE_PHOTO_CROP.MIN_ZOOM, zoom)
  );
