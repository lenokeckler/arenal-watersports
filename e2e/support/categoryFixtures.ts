import { createServiceRoleSupabaseClient } from "@/app/services/supabase";
import { throwIfSupabaseError } from "@/app/utils/supabase-error/SupabaseError";
import { E2E_ADMIN_ACCOUNT } from "../constants/E2eAccounts.constants";
import { DEFAULT_CATEGORY_FIXTURE_BEHAVIOR } from "../constants/E2eCategoryFixtures.constants";
import type { CategoryFixtureBehavior } from "../models/CategoryFixtureBehavior.interface";
import type { CategoryStatus } from "@/app/features/administration/category-catalog/models/CategoryStatus.type";

export const seedCategoryWithBehavior = async (
  categoryName: string,
  overrides: Partial<CategoryFixtureBehavior> = {}
): Promise<void> => {
  const supabase = createServiceRoleSupabaseClient();
  const behavior = {
    ...DEFAULT_CATEGORY_FIXTURE_BEHAVIOR,
    ...overrides,
  };

  const { error: deleteError } = await supabase
    .from("equipment_categories")
    .delete()
    .eq("name", categoryName);
  throwIfSupabaseError(
    deleteError,
    "seedCategoryWithBehavior.delete"
  );

  const { error: insertError } = await supabase
    .from("equipment_categories")
    .insert({
      created_by: E2E_ADMIN_ACCOUNT.workerId,
      default_duration_minutes:
        behavior.defaultDurationMinutes,
      has_motor: behavior.hasMotor,
      is_reservable: behavior.isReservable,
      name: categoryName,
      tracking_mode: behavior.trackingMode,
      updated_by: E2E_ADMIN_ACCOUNT.workerId,
      usage_metric: behavior.usageMetric,
    });
  throwIfSupabaseError(
    insertError,
    "seedCategoryWithBehavior.insert"
  );
};

export const seedDeletableCategory = (
  categoryName: string
): Promise<void> => seedCategoryWithBehavior(categoryName);

export const removeDeletableCategory = async (
  categoryName: string
): Promise<void> => {
  const supabase = createServiceRoleSupabaseClient();

  const { error } = await supabase
    .from("equipment_categories")
    .delete()
    .eq("name", categoryName);
  throwIfSupabaseError(error, "removeDeletableCategory");
};

export const findCategoryId = async (
  categoryName: string
): Promise<string> => {
  const supabase = createServiceRoleSupabaseClient();

  const { data: category, error } = await supabase
    .from("equipment_categories")
    .select("id")
    .eq("name", categoryName)
    .maybeSingle();
  throwIfSupabaseError(error, "findCategoryId");
  if (!category) {
    throw new Error(
      `findCategoryId: no category named ${categoryName}`
    );
  }

  return category.id;
};

export const setCategoryStatus = async (
  categoryName: string,
  status: CategoryStatus
): Promise<void> => {
  const supabase = createServiceRoleSupabaseClient();

  const { error } = await supabase
    .from("equipment_categories")
    .update({ status })
    .eq("name", categoryName);
  throwIfSupabaseError(error, "setCategoryStatus");
};
