import { useState } from "react";
import { PROFILE_PHOTO_RESULT } from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { PROFILE_PHOTO_COPY } from "../constants/ProfilePhotoCopy.constants";
import { PROFILE_PHOTO_MESSAGE } from "../constants/ProfilePhotoMessage.constants";
import type { ProfilePhotoCropperProps } from "../models/ProfilePhotoCropperProps.interface";
import {
  PROFILE_PHOTO_PREVIEW_CLASS,
  PROFILE_PHOTO_PREVIEW_LOADING_CLASS,
} from "../styles/ProfilePhoto.styles";
import { renderCroppedPhoto } from "../utils/renderCroppedPhoto";
import { resolvePhotoPreviewStyle } from "../utils/resolvePhotoPreviewStyle";
import { resolvePhotoSourceSquare } from "../utils/resolvePhotoSourceSquare";
import { useProfilePhotoCrop } from "./useProfilePhotoCrop";

export const useProfilePhotoCropperViewModel = ({
  errorMessage,
  isPending,
  onSave,
}: ProfilePhotoCropperProps) => {
  const [isUnreadable, setIsUnreadable] = useState(false);
  const { crop, imageRef, size, ...gestures } =
    useProfilePhotoCrop();

  const handleSave = async (): Promise<void> => {
    const image = imageRef.current;

    if (image && size) {
      await onSave(
        await renderCroppedPhoto(
          image,
          resolvePhotoSourceSquare(size, crop)
        )
      );
    }
  };

  return {
    ...gestures,
    canSave: size !== null && !isPending,
    errorMessage: isUnreadable
      ? PROFILE_PHOTO_MESSAGE[
          PROFILE_PHOTO_RESULT.INVALID_IMAGE
        ]
      : errorMessage,
    handleImageError: () => setIsUnreadable(true),
    handleSave,
    previewClassName: size
      ? PROFILE_PHOTO_PREVIEW_CLASS
      : PROFILE_PHOTO_PREVIEW_LOADING_CLASS,
    previewStyle: resolvePhotoPreviewStyle(size, crop),
    saveLabel: isPending
      ? PROFILE_PHOTO_COPY.SAVING
      : PROFILE_PHOTO_COPY.SAVE,
    zoom: crop.zoom,
  };
};
