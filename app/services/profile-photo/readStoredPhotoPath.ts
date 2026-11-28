import { DATABASE_TABLE_WORKERS } from "@/app/constants/profile-photo/ProfilePhotoTable.constants";
import type { NullableRef } from "@/app/types";
import { throwIfSupabaseError } from "@/app/utils/supabase-error/SupabaseError";
import type { ProfilePhotoAdminClient } from "./models/ProfilePhotoAdminClient.type";

const READ_PHOTO_OPERATION = "read the profile photo path";

export const readStoredPhotoPath = async (
  admin: ProfilePhotoAdminClient,
  workerId: string
): Promise<NullableRef<string>> => {
  const { data, error } = await admin
    .from(DATABASE_TABLE_WORKERS)
    .select("avatar_path")
    .eq("id", workerId)
    .maybeSingle();

  throwIfSupabaseError(error, READ_PHOTO_OPERATION);

  return data?.avatar_path ?? null;
};
