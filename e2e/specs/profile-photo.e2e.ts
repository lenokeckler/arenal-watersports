import {
  E2E_PROFILE_PHOTO_ARROW_KEY,
  E2E_PROFILE_PHOTO_FILE,
} from "../constants/E2eProfilePhoto.constants";
import { createProfilePhotoPage } from "../pages/ProfilePhoto.page";
import { expect, test } from "../support/activeWorkerTest";
import { createProfilePhotoSample } from "../support/createProfilePhotoSample";

test.describe("Profile photo", () => {
  test("frames, saves, shows and removes the own photo", async ({
    signedInPage: page,
  }) => {
    const photoPage = createProfilePhotoPage(page);
    await photoPage.goTo();
    await expect(photoPage.getPhoto()).toHaveCount(0);

    await photoPage.openSheet();
    await expect(photoPage.getRemoveOption()).toHaveCount(
      0
    );
    await photoPage.chooseFile(
      await createProfilePhotoSample()
    );
    await expect(photoPage.getSaveButton()).toBeEnabled();
    await photoPage
      .getFrame()
      .press(E2E_PROFILE_PHOTO_ARROW_KEY);
    await photoPage.getSaveButton().click();

    await expect(photoPage.getSheet()).toBeHidden();
    await expect(photoPage.getPhoto()).toBeVisible();

    await page.reload();
    await expect(photoPage.getPhoto()).toBeVisible();
    await photoPage.openMenu();
    await expect(photoPage.getMenuPhoto()).toBeVisible();

    await photoPage.goTo();
    await photoPage.openSheet();
    await photoPage.getRemoveOption().click();
    await photoPage.getConfirmRemoval().click();

    await expect(photoPage.getSheet()).toBeHidden();
    await expect(photoPage.getPhoto()).toHaveCount(0);
  });

  test("explains why a file that is not an image cannot be saved", async ({
    signedInPage: page,
  }) => {
    const photoPage = createProfilePhotoPage(page);
    await photoPage.goTo();
    await photoPage.openSheet();

    await photoPage.chooseFile({
      buffer: Buffer.from(
        E2E_PROFILE_PHOTO_FILE.UNREADABLE_CONTENT
      ),
      mimeType: E2E_PROFILE_PHOTO_FILE.MIME_TYPE,
      name: E2E_PROFILE_PHOTO_FILE.NAME,
    });

    await expect(photoPage.getAlert()).toBeVisible();
    await expect(photoPage.getSaveButton()).toBeDisabled();
  });
});
