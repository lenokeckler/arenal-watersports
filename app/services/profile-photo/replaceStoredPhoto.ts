import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import type { NullableRef } from "@/app/types";
import type { ProfilePhotoAdminClient } from "./models/ProfilePhotoAdminClient.type";
import { readStoredPhotoPath } from "./readStoredPhotoPath";
import { writeStoredPhotoPath } from "./writeStoredPhotoPath";

export const replaceStoredPhoto = async (
  admin: ProfilePhotoAdminClient,
  workerId: string,
  nextPath: NullableRef<string>
): Promise<ProfilePhotoResult> => {
  const bucket = admin.storage.from(PROFILE_PHOTO.BUCKET);
  const previousPath = await readStoredPhotoPath(
    admin,
    workerId
  );
  const isStored = await writeStoredPhotoPath(
    admin,
    workerId,
    nextPath
  );
  const discardedPath = isStored ? previousPath : nextPath;

  if (discardedPath) {
    await bucket.remove([discardedPath]);
  }

  return isStored
    ? PROFILE_PHOTO_RESULT.DONE
    : PROFILE_PHOTO_RESULT.FAILED;
};
