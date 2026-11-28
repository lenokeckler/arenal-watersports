import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import type { ServerSupabaseClient } from "@/app/services/supabase/models/ServerSupabaseClient.type";
import type { NullableRef } from "@/app/types";

export const readProfilePhotoUrl = async (
  supabase: ServerSupabaseClient,
  path: NullableRef<string>
): Promise<NullableRef<string>> => {
  if (!path) {
    return null;
  }

  const { data, error } = await supabase.storage
    .from(PROFILE_PHOTO.BUCKET)
    .createSignedUrl(
      path,
      PROFILE_PHOTO.SIGNED_URL_SECONDS
    );

  return error ? null : data.signedUrl;
};
