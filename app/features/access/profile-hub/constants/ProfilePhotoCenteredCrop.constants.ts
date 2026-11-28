import type { PhotoCrop } from "../models/PhotoCrop.interface";
import { PROFILE_PHOTO_CROP } from "./ProfilePhotoCrop.constants";

export const PROFILE_PHOTO_CENTERED_CROP: PhotoCrop = {
  offset: { x: 0, y: 0 },
  zoom: PROFILE_PHOTO_CROP.MIN_ZOOM,
};
