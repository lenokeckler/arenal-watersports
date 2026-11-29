import type { Locator, Page } from "@playwright/test";
import { ARIA_ROLE, PATHS } from "@/app/constants";
import { SYSTEM_NAVIGATION_COPY } from "@/app/features/access/system-navigation/constants/SystemNavigationCopy.constants";
import {
  E2E_PROFILE_PHOTO_CHOOSE_PATTERN,
  E2E_PROFILE_PHOTO_COPY,
  E2E_PROFILE_PHOTO_IMAGE_SELECTOR,
} from "../constants/E2eProfilePhoto.constants";
import { getMainRegion } from "../support/mainRegion";
import type { ProfilePhotoSample } from "../support/models/ProfilePhotoSample.interface";

export const createProfilePhotoPage = (page: Page) => {
  const getTrigger = (): Locator =>
    getMainRegion(page).getByRole(ARIA_ROLE.BUTTON, {
      name: E2E_PROFILE_PHOTO_COPY.CHANGE,
    });
  const getSheet = (): Locator =>
    page.getByRole(ARIA_ROLE.DIALOG, {
      name: E2E_PROFILE_PHOTO_COPY.SHEET_TITLE,
    });
  const getSheetButton = (name: string): Locator =>
    getSheet().getByRole(ARIA_ROLE.BUTTON, {
      exact: true,
      name,
    });
  const getMenu = (): Locator =>
    page.getByRole(ARIA_ROLE.REGION, {
      name: SYSTEM_NAVIGATION_COPY.MENU_LABEL,
    });

  return {
    getTrigger,
    getSheet,
    getFrame: (): Locator =>
      getSheet().getByRole(ARIA_ROLE.GROUP, {
        name: E2E_PROFILE_PHOTO_COPY.CROP_LABEL,
      }),
    getSaveButton: (): Locator =>
      getSheetButton(E2E_PROFILE_PHOTO_COPY.SAVE),
    getRemoveOption: (): Locator =>
      getSheetButton(E2E_PROFILE_PHOTO_COPY.REMOVE),
    getConfirmRemoval: (): Locator =>
      getSheetButton(E2E_PROFILE_PHOTO_COPY.REMOVE_CONFIRM),
    getAlert: (): Locator =>
      getSheet().getByRole(ARIA_ROLE.ALERT),
    getPhoto: (): Locator =>
      getTrigger().locator(
        E2E_PROFILE_PHOTO_IMAGE_SELECTOR
      ),
    getMenu,
    getMenuPhoto: (): Locator =>
      getMenu().locator(E2E_PROFILE_PHOTO_IMAGE_SELECTOR),
    goTo: async (): Promise<void> => {
      await page.goto(PATHS.PROFILE.ROOT);
    },
    openSheet: (): Promise<void> => getTrigger().click(),
    openMenu: (): Promise<void> =>
      page
        .getByRole(ARIA_ROLE.NAVIGATION, {
          name: SYSTEM_NAVIGATION_COPY.LABEL,
        })
        .getByRole(ARIA_ROLE.BUTTON, {
          name: SYSTEM_NAVIGATION_COPY.MENU,
        })
        .click(),
    chooseFile: async (
      sample: ProfilePhotoSample
    ): Promise<void> => {
      const chooser = page.waitForEvent("filechooser");
      await getSheet()
        .getByRole(ARIA_ROLE.BUTTON, {
          name: E2E_PROFILE_PHOTO_CHOOSE_PATTERN,
        })
        .click();
      await (await chooser).setFiles(sample);
    },
  };
};
