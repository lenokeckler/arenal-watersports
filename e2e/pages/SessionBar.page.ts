import {
  expect,
  type Locator,
  type Page,
} from "@playwright/test";
import { ARIA_ROLE } from "@/app/constants";
import { SYSTEM_NAVIGATION_COPY } from "@/app/features/access/system-navigation/constants/SystemNavigationCopy.constants";
import { getMainRegion } from "../support/mainRegion";
import {
  E2E_LOGOUT_COPY,
  E2E_SIGN_OUT_REVEAL_RETRY_MS,
} from "../constants/E2eLogout.constants";

export const createSessionBarPage = (page: Page) => {
  const getBar = (): Locator =>
    page.getByRole(ARIA_ROLE.BANNER);
  const getMenuButton = (): Locator =>
    page
      .getByRole(ARIA_ROLE.NAVIGATION, {
        name: SYSTEM_NAVIGATION_COPY.LABEL,
      })
      .getByRole(ARIA_ROLE.BUTTON, {
        name: SYSTEM_NAVIGATION_COPY.MENU,
      });
  const getSignOutHost = (): Locator =>
    getBar().or(
      page.getByRole(ARIA_ROLE.REGION, {
        name: SYSTEM_NAVIGATION_COPY.MENU_LABEL,
      })
    );
  const getLogoutButton = (name: string): Locator =>
    getSignOutHost().getByRole(ARIA_ROLE.BUTTON, { name });
  const getIdleButton = (): Locator =>
    getLogoutButton(E2E_LOGOUT_COPY.BUTTON);
  const getConfirmButton = (): Locator =>
    getLogoutButton(E2E_LOGOUT_COPY.CONFIRM);

  const getPendingButton = (): Locator =>
    getLogoutButton(E2E_LOGOUT_COPY.PENDING);

  const getAllLogoutButtons = (): Locator =>
    page.getByRole(ARIA_ROLE.BUTTON, {
      name: E2E_LOGOUT_COPY.BUTTON,
    });

  const getSignOutEntry = (): Locator =>
    getBar()
      .getByRole(ARIA_ROLE.BUTTON, {
        name: E2E_LOGOUT_COPY.BUTTON,
      })
      .or(getMenuButton());

  const revealSignOut = async (): Promise<void> => {
    await expect(getSignOutEntry()).toBeVisible();
    await expect(async () => {
      if (!(await getIdleButton().isVisible())) {
        await getMenuButton().click();
      }

      await expect(getIdleButton()).toBeVisible({
        timeout: E2E_SIGN_OUT_REVEAL_RETRY_MS,
      });
    }).toPass();
  };

  const press = async (): Promise<void> => {
    await revealSignOut();
    await getIdleButton().click();
  };
  const confirmSignOut = (): Promise<void> =>
    getConfirmButton().click();
  const doubleTapConfirm = (): Promise<void> =>
    getConfirmButton().evaluate<
      void,
      undefined,
      HTMLElement
    >((button) => {
      button.click();
      button.click();
    });

  return {
    goTo: async (route: string): Promise<void> => {
      await page.goto(route);
    },
    getAllLogoutButtons,
    getBar,
    addOverflow: (
      viewportMultiple: number
    ): Promise<void> =>
      getMainRegion(page).evaluate((main, multiple) => {
        const spacer = document.createElement("div");
        spacer.style.height = `${window.innerHeight * multiple}px`;
        main.appendChild(spacer);
      }, viewportMultiple),
    readScrollOffset: (): Promise<number> =>
      page.evaluate(() => window.scrollY),
    scrollToBottom: (): Promise<void> =>
      page.evaluate(() =>
        window.scrollTo({
          top: document.documentElement.scrollHeight,
        })
      ),
    getIdleButton,
    getConfirmButton,
    getPendingButton,
    getSignOutEntry,
    revealSignOut,
    press,
    confirmSignOut,
    doubleTapConfirm,
    signOut: async (): Promise<void> => {
      await press();
      await confirmSignOut();
    },
  };
};
