import { throwIfSupabaseError } from "@/app/utils/supabase-error/SupabaseError";
import { requireBoardSupabase } from "./requireBoardSupabase";

const OPERATION =
  "read whether the units of the category are interchangeable";

export const readBoardCategoryHasUniqueUnits = async (
  categoryId: string
): Promise<boolean> => {
  const supabase = await requireBoardSupabase();
  const { data, error } = await supabase
    .from("equipment_categories")
    .select("units_are_interchangeable")
    .eq("id", categoryId)
    .maybeSingle();
  throwIfSupabaseError(error, OPERATION);

  return data?.units_are_interchangeable === false;
};
