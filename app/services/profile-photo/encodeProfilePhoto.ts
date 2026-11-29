import sharp from "sharp";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import type { NullableRef } from "@/app/types";
import { hasAllowedImageSignature } from "./hasAllowedImageSignature";

export const encodeProfilePhoto = async (
  source: Buffer
): Promise<NullableRef<Buffer>> => {
  if (!hasAllowedImageSignature(source)) {
    return null;
  }

  try {
    return await sharp(source, {
      limitInputPixels: PROFILE_PHOTO.MAX_INPUT_PIXELS,
    })
      .rotate()
      .resize(
        PROFILE_PHOTO.OUTPUT_SIZE_PX,
        PROFILE_PHOTO.OUTPUT_SIZE_PX,
        { fit: "cover" }
      )
      .webp({ quality: PROFILE_PHOTO.OUTPUT_QUALITY })
      .toBuffer();
  } catch {
    return null;
  }
};
