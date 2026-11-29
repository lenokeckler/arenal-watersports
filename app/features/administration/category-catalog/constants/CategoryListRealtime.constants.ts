import { SUPABASE_TABLE } from "@/app/constants";

export const CATEGORY_LIST_REALTIME = {
  CHANNEL: "category-list",
  TABLES: [
    SUPABASE_TABLE.EQUIPMENT_CATEGORIES,
    SUPABASE_TABLE.EQUIPMENT_UNITS,
  ],
} as const;
