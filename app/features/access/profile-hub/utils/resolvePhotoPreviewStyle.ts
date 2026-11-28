import type { CSSProperties } from "react";
import type { NullableRef } from "@/app/types";
import type { PhotoCrop } from "../models/PhotoCrop.interface";
import type { PhotoSize } from "../models/PhotoSize.interface";
import { resolvePhotoScale } from "./resolvePhotoScale";

export const resolvePhotoPreviewStyle = (
  size: NullableRef<PhotoSize>,
  { offset, zoom }: PhotoCrop
): CSSProperties => {
  if (!size) {
    return {};
  }

  const scale = resolvePhotoScale(size, zoom);

  return {
    height: size.height * scale,
    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
    width: size.width * scale,
  };
};
