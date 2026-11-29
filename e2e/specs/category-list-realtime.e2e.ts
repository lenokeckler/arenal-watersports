import { expect, test } from "@playwright/test";
import { CATEGORY_STATUS } from "@/app/features/administration/category-catalog/constants/CategoryStatus.constants";
import { resolveDeletableCategoryName } from "../constants/E2eCategoryFixtures.constants";
import { E2E_CATEGORY_LIST_REALTIME } from "../constants/E2eCategoryListRealtime.constants";
import { E2E_COUNT } from "../constants/E2eRuntime.constants";
import { createCategoryListPage } from "../pages/CategoryList.page";
import {
  removeDeletableCategory,
  seedDeletableCategory,
  setCategoryStatus,
} from "../support/categoryFixtures";
import { logInAsAdmin } from "../support/logInAsAdmin";

test.describe("Category list realtime", () => {
  test("shows another worker's inactivation and deletion without navigating", async ({
    page,
  }, testInfo) => {
    const categoryName = resolveDeletableCategoryName(
      testInfo.project.name,
      E2E_CATEGORY_LIST_REALTIME.SCENARIO
    );
    const convergence = {
      timeout:
        E2E_CATEGORY_LIST_REALTIME.CONVERGENCE_TIMEOUT_MS,
    };
    await removeDeletableCategory(categoryName);
    await seedDeletableCategory(categoryName);

    try {
      await logInAsAdmin(page);
      const categoryListPage = createCategoryListPage(page);
      await categoryListPage.goToCategory(categoryName);
      await expect(
        categoryListPage.getCategoryCard(categoryName)
      ).toBeVisible();
      await expect(
        categoryListPage.getCategoryInactiveChip(
          categoryName
        )
      ).toHaveCount(E2E_COUNT.NONE);
      const listUrl = page.url();

      await setCategoryStatus(
        categoryName,
        CATEGORY_STATUS.INACTIVE
      );
      await expect(
        categoryListPage.getCategoryInactiveChip(
          categoryName
        )
      ).toBeVisible(convergence);

      await removeDeletableCategory(categoryName);
      await expect(
        categoryListPage.getCategoryCard(categoryName)
      ).toHaveCount(E2E_COUNT.NONE, convergence);
      expect(page.url()).toBe(listUrl);
    } finally {
      await removeDeletableCategory(categoryName);
    }
  });
});
