"use server";

import { revalidatePath } from "next/cache";
import { PATHS } from "@/app/constants";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { saveOwnProfilePhoto } from "@/app/services/profile-photo/saveOwnProfilePhoto";

export const submitProfilePhoto = async (
  formData: FormData
): Promise<ProfilePhotoResult> => {
  const photo = formData.get(PROFILE_PHOTO.FORM_FIELD);

  if (!(photo instanceof File)) {
    return PROFILE_PHOTO_RESULT.INVALID_IMAGE;
  }

  const result = await saveOwnProfilePhoto(photo);

  if (result === PROFILE_PHOTO_RESULT.DONE) {
    revalidatePath(PATHS.HOME, "layout");
  }

  return result;
};
