import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import type { PhotoCrop } from "../models/PhotoCrop.interface";
import type { PhotoSize } from "../models/PhotoSize.interface";
import { clampPhotoZoom } from "./clampPhotoZoom";
import { resolvePhotoScale } from "./resolvePhotoScale";

const clampAxis = (
  offset: number,
  length: number
): number => {
  const limit = Math.max(
    0,
    (length - PROFILE_PHOTO_CROP.VIEWPORT_PX) / 2
  );

  return Math.min(limit, Math.max(-limit, offset));
};

export const clampPhotoCrop = (
  size: PhotoSize,
  { offset, zoom }: PhotoCrop
): PhotoCrop => {
  const nextZoom = clampPhotoZoom(zoom);
  const scale = resolvePhotoScale(size, nextZoom);

  return {
    offset: {
      x: clampAxis(offset.x, size.width * scale),
      y: clampAxis(offset.y, size.height * scale),
    },
    zoom: nextZoom,
  };
};
