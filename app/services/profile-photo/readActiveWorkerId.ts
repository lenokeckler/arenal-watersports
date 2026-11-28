import { SUPABASE_RPC } from "@/app/constants";
import { readSignedInUserId } from "@/app/services/authentication/readSignedInUserId";
import { createClient as createServerClient } from "@/app/services/supabase/server";
import type { NullableRef } from "@/app/types";

export const readActiveWorkerId = async (): Promise<
  NullableRef<string>
> => {
  const supabase = await createServerClient();
  const workerId = await readSignedInUserId(supabase);

  if (!workerId) {
    return null;
  }

  const { data, error } = await supabase.rpc(
    SUPABASE_RPC.IS_ACTIVE_WORKER
  );

  return !error && data === true ? workerId : null;
};
