"use server";

import { revalidatePath } from "next/cache";
import { PATHS } from "@/app/constants";
import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { removeOwnProfilePhoto } from "@/app/services/profile-photo/removeOwnProfilePhoto";

export const deleteProfilePhoto =
  async (): Promise<ProfilePhotoResult> => {
    const result = await removeOwnProfilePhoto();

    if (result === PROFILE_PHOTO_RESULT.DONE) {
      revalidatePath(PATHS.HOME, "layout");
    }

    return result;
  };
