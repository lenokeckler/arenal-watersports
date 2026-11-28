import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import type { NullableRef } from "@/app/types";
import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import type { PhotoSourceSquare } from "../models/PhotoSourceSquare.interface";

export const renderCroppedPhoto = (
  image: HTMLImageElement,
  { side, x, y }: PhotoSourceSquare
): Promise<NullableRef<File>> => {
  const canvas = document.createElement("canvas");
  const output = PROFILE_PHOTO.OUTPUT_SIZE_PX;
  canvas.width = output;
  canvas.height = output;
  const context = canvas.getContext("2d");

  if (!context) {
    return Promise.resolve(null);
  }

  context.fillStyle = PROFILE_PHOTO_CROP.BACKGROUND;
  context.fillRect(0, 0, output, output);
  context.drawImage(
    image,
    x,
    y,
    side,
    side,
    0,
    0,
    output,
    output
  );

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) =>
        resolve(
          blob
            ? new File(
                [blob],
                PROFILE_PHOTO_CROP.EXPORT_NAME,
                {
                  type: PROFILE_PHOTO_CROP.EXPORT_TYPE,
                }
              )
            : null
        ),
      PROFILE_PHOTO_CROP.EXPORT_TYPE,
      PROFILE_PHOTO_CROP.EXPORT_QUALITY
    );
  });
};
