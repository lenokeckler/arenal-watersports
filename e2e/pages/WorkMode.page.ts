import type { Locator, Page } from "@playwright/test";
import { ARIA_ROLE, PATHS } from "@/app/constants";
import { SYSTEM_NAVIGATION_COPY } from "@/app/features/access/system-navigation/constants/SystemNavigationCopy.constants";
import { E2E_WORK_MODE_COPY } from "../constants/E2eWorkMode.constants";
import { createSystemNavigationPage } from "./SystemNavigation.page";

export const createWorkModePage = (page: Page) => ({
  getCard: (areaLabel: string): Locator =>
    page.getByRole(ARIA_ROLE.BUTTON, {
      name: new RegExp(areaLabel),
    }),
  getCurrentBadge: (): Locator =>
    page.getByText(E2E_WORK_MODE_COPY.CURRENT, {
      exact: true,
    }),
  openMenu: (): Promise<void> =>
    createSystemNavigationPage(page).openMenu(),
  getCurrentModeInMenu: (areaLabel: string): Locator =>
    createSystemNavigationPage(page)
      .getMenuLink(SYSTEM_NAVIGATION_COPY.CHANGE_MODE)
      .getByText(
        SYSTEM_NAVIGATION_COPY.CURRENT_MODE(areaLabel),
        { exact: true }
      ),
  getChangeModeLink: (): Locator =>
    createSystemNavigationPage(page).getMenuLink(
      SYSTEM_NAVIGATION_COPY.CHANGE_MODE
    ),
  goTo: async (): Promise<void> => {
    await page.goto(PATHS.MODE);
  },
});
