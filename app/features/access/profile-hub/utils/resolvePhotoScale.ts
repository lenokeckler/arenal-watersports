import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import type { PhotoSize } from "../models/PhotoSize.interface";

export const resolvePhotoScale = (
  { height, width }: PhotoSize,
  zoom: number
): number =>
  (PROFILE_PHOTO_CROP.VIEWPORT_PX /
    Math.min(width, height)) *
  zoom;
