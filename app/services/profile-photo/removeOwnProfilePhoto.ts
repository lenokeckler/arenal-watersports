import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { createClient as createServiceRoleClient } from "@/app/services/supabase/serviceRole";
import { readActiveWorkerId } from "./readActiveWorkerId";
import { replaceStoredPhoto } from "./replaceStoredPhoto";

export const removeOwnProfilePhoto =
  async (): Promise<ProfilePhotoResult> => {
    const workerId = await readActiveWorkerId();

    return workerId
      ? replaceStoredPhoto(
          createServiceRoleClient(),
          workerId,
          null
        )
      : PROFILE_PHOTO_RESULT.NOT_ALLOWED;
  };
