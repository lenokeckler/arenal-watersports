import {
  E2E_PROFILE_PHOTO_FILE,
  E2E_PROFILE_PHOTO_SCREENSHOT_BASENAME as BASENAME,
} from "../constants/E2eProfilePhoto.constants";
import { createProfilePhotoPage } from "../pages/ProfilePhoto.page";
import { expect, test } from "../support/activeWorkerTest";
import { captureFullPage } from "../support/captureFullPage";
import { createProfilePhotoSample } from "../support/createProfilePhotoSample";

test.describe("Profile photo screenshots", () => {
  test("captures every state of the photo", async ({
    signedInPage: page,
  }, testInfo) => {
    const photoPage = createProfilePhotoPage(page);
    const capture = (baseName: string): Promise<void> =>
      captureFullPage(
        page,
        baseName,
        testInfo.project.name
      );
    await photoPage.goTo();
    await expect(photoPage.getTrigger()).toBeVisible();
    await capture(BASENAME.EMPTY);

    await photoPage.openSheet();
    await expect(photoPage.getSheet()).toBeVisible();
    await capture(BASENAME.OPTIONS);

    await photoPage.chooseFile(
      await createProfilePhotoSample()
    );
    await expect(photoPage.getSaveButton()).toBeEnabled();
    await capture(BASENAME.FRAMING);

    await photoPage.getSaveButton().click();
    await expect(photoPage.getPhoto()).toBeVisible();
    await capture(BASENAME.SAVED);

    await photoPage.openMenu();
    await expect(photoPage.getMenuPhoto()).toBeVisible();
    await capture(BASENAME.MENU);

    await photoPage.goTo();
    await photoPage.openSheet();
    await photoPage.getRemoveOption().click();
    await expect(
      photoPage.getConfirmRemoval()
    ).toBeVisible();
    await capture(BASENAME.REMOVAL);
    await photoPage.getConfirmRemoval().click();
    await expect(photoPage.getPhoto()).toHaveCount(0);

    await photoPage.openSheet();
    await photoPage.chooseFile({
      buffer: Buffer.from(
        E2E_PROFILE_PHOTO_FILE.UNREADABLE_CONTENT
      ),
      mimeType: E2E_PROFILE_PHOTO_FILE.MIME_TYPE,
      name: E2E_PROFILE_PHOTO_FILE.NAME,
    });
    await expect(photoPage.getAlert()).toBeVisible();
    await capture(BASENAME.UNREADABLE);
  });
});
