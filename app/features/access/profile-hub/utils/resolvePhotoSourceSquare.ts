import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import type { PhotoCrop } from "../models/PhotoCrop.interface";
import type { PhotoSize } from "../models/PhotoSize.interface";
import type { PhotoSourceSquare } from "../models/PhotoSourceSquare.interface";
import { resolvePhotoScale } from "./resolvePhotoScale";

export const resolvePhotoSourceSquare = (
  size: PhotoSize,
  { offset, zoom }: PhotoCrop
): PhotoSourceSquare => {
  const scale = resolvePhotoScale(size, zoom);
  const side = PROFILE_PHOTO_CROP.VIEWPORT_PX / scale;

  return {
    side,
    x: (size.width - side) / 2 - offset.x / scale,
    y: (size.height - side) / 2 - offset.y / scale,
  };
};
