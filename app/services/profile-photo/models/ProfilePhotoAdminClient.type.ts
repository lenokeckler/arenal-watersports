import type { createClient } from "@/app/services/supabase/serviceRole";

export type ProfilePhotoAdminClient = ReturnType<
  typeof createClient
>;
