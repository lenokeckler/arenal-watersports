import { DATABASE_TABLE_WORKERS } from "@/app/constants/profile-photo/ProfilePhotoTable.constants";
import type { NullableRef } from "@/app/types";
import type { ProfilePhotoAdminClient } from "./models/ProfilePhotoAdminClient.type";

export const writeStoredPhotoPath = async (
  admin: ProfilePhotoAdminClient,
  workerId: string,
  path: NullableRef<string>
): Promise<boolean> => {
  const { error } = await admin
    .from(DATABASE_TABLE_WORKERS)
    .update({ avatar_path: path })
    .eq("id", workerId);

  return !error;
};
