import { randomUUID } from "node:crypto";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { createClient as createServiceRoleClient } from "@/app/services/supabase/serviceRole";
import { encodeProfilePhoto } from "./encodeProfilePhoto";
import { readActiveWorkerId } from "./readActiveWorkerId";
import { replaceStoredPhoto } from "./replaceStoredPhoto";

export const saveOwnProfilePhoto = async (
  file: File
): Promise<ProfilePhotoResult> => {
  const workerId = await readActiveWorkerId();

  if (!workerId) {
    return PROFILE_PHOTO_RESULT.NOT_ALLOWED;
  }

  if (file.size > PROFILE_PHOTO.MAX_UPLOAD_BYTES) {
    return PROFILE_PHOTO_RESULT.TOO_LARGE;
  }

  const photo = await encodeProfilePhoto(
    Buffer.from(await file.arrayBuffer())
  );

  if (!photo) {
    return PROFILE_PHOTO_RESULT.INVALID_IMAGE;
  }

  const admin = createServiceRoleClient();
  const path = `${workerId}/${randomUUID()}.${PROFILE_PHOTO.OUTPUT_FORMAT}`;
  const { error } = await admin.storage
    .from(PROFILE_PHOTO.BUCKET)
    .upload(path, photo, {
      contentType: PROFILE_PHOTO.OUTPUT_TYPE,
    });

  return error
    ? PROFILE_PHOTO_RESULT.FAILED
    : replaceStoredPhoto(admin, workerId, path);
};
