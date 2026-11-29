import type { Locator, Page } from "@playwright/test";
import { ARIA_ROLE, PATHS } from "@/app/constants";
import { E2E_PROFILE_COPY } from "../constants/E2eProfile.constants";
import {
  E2E_HALF,
  E2E_SYSTEM_FRAME_OPERATION,
} from "../constants/E2eSystemFrame.constants";
import { failE2eOperation } from "../support/failE2eOperation";
import { getMainRegion } from "../support/mainRegion";
import type { ScrollMetrics } from "../support/models/ScrollMetrics.interface";

export const createSystemFramePage = (page: Page) => {
  const getProfileOptions = (): Locator =>
    getMainRegion(page)
      .getByRole(ARIA_ROLE.LIST)
      .filter({ hasText: E2E_PROFILE_COPY.PASSWORD_ENTRY });

  const goToHome = async (): Promise<void> => {
    await page.goto(PATHS.HOME);
  };

  const goToProfile = async (): Promise<void> => {
    await page.goto(PATHS.PROFILE.ROOT);
  };

  const readScrollMetrics = (): Promise<ScrollMetrics> =>
    page.evaluate(() => ({
      documentHeight: document.documentElement.scrollHeight,
      viewportHeight: window.innerHeight,
    }));

  const readProfileOptionsCentreOffset =
    async (): Promise<number> => {
      const box = await getProfileOptions().boundingBox();
      const area = await getMainRegion(page).boundingBox();
      if (!box || !area) {
        return failE2eOperation(
          E2E_SYSTEM_FRAME_OPERATION.MEASURE_OPTIONS,
          E2E_SYSTEM_FRAME_OPERATION.NOT_LAID_OUT
        );
      }
      return Math.abs(
        box.x +
          box.width * E2E_HALF -
          (area.x + area.width * E2E_HALF)
      );
    };

  return {
    getProfileOptions,
    goToHome,
    goToProfile,
    readScrollMetrics,
    readProfileOptionsCentreOffset,
  };
};
