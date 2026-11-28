import { test as pendingTest } from "../support/pendingWorkerTest";
import {
  E2E_FULL_VISIBILITY_RATIO,
  E2E_MIN_SCROLL_OFFSET_PX,
  E2E_OVERFLOW_VIEWPORT_MULTIPLE,
  E2E_PRESENCE_COUNT,
  E2E_SYSTEM_ROUTES,
} from "../constants/E2eSessionBarPresence.constants";
import { createSessionBarPage } from "../pages/SessionBar.page";
import {
  expect,
  test,
} from "../support/sessionBarPresenceTest";
import { addOperationsArea } from "../support/addOperationsArea";
import { addReservationsArea } from "../support/addReservationsArea";
import { submitActiveWorkerSignIn } from "../support/submitActiveWorkerSignIn";
import { createWorkModePage } from "../pages/WorkMode.page";
import { E2E_OPERATIONS_AREA_LABEL } from "../constants/E2eWorkMode.constants";
import { PATHS } from "@/app/constants";
import { getMainRegion } from "../support/mainRegion";
import { STATELESS_PRE_LOGIN_SCREENS } from "../support/preLoginScreens";

test.describe("Sign out on every authenticated screen", () => {
  for (const route of E2E_SYSTEM_ROUTES) {
    test(`offers exactly one way to sign out on ${route}`, async ({
      resolvePresenceRoute,
      signedInPage: page,
    }) => {
      const sessionBar = createSessionBarPage(page);

      await sessionBar.goTo(
        await resolvePresenceRoute(route)
      );

      await expect(getMainRegion(page)).toBeVisible();
      await expect(
        sessionBar.getSignOutEntry()
      ).toHaveCount(E2E_PRESENCE_COUNT.EXACTLY_ONE);
      await sessionBar.revealSignOut();
      await expect(
        sessionBar.getAllLogoutButtons()
      ).toHaveCount(E2E_PRESENCE_COUNT.EXACTLY_ONE);
    });

    test(`keeps the way to sign out in the viewport at load and after scrolling on ${route}`, async ({
      resolvePresenceRoute,
      signedInPage: page,
    }) => {
      const sessionBar = createSessionBarPage(page);

      await sessionBar.goTo(
        await resolvePresenceRoute(route)
      );

      await expect(
        sessionBar.getSignOutEntry()
      ).toBeInViewport({
        ratio: E2E_FULL_VISIBILITY_RATIO,
      });

      await expect(async () => {
        await sessionBar.addOverflow(
          E2E_OVERFLOW_VIEWPORT_MULTIPLE
        );
        await sessionBar.scrollToBottom();

        expect(
          await sessionBar.readScrollOffset()
        ).toBeGreaterThan(E2E_MIN_SCROLL_OFFSET_PX);
      }).toPass();

      await expect(
        sessionBar.getSignOutEntry()
      ).toBeInViewport({
        ratio: E2E_FULL_VISIBILITY_RATIO,
      });
    });
  }
});

test.describe("Sign out on the change-mode screen", () => {
  test("lets a worker with several areas sign out after a mode is active", async ({
    activeWorker,
    page,
  }) => {
    const sessionBar = createSessionBarPage(page);
    await addReservationsArea(activeWorker.id);
    await addOperationsArea(activeWorker.id);
    await submitActiveWorkerSignIn(page, activeWorker);
    await expect(page).toHaveURL(PATHS.MODE);
    await createWorkModePage(page)
      .getCard(E2E_OPERATIONS_AREA_LABEL)
      .click();
    await expect(page).toHaveURL(PATHS.HOME);

    await sessionBar.goTo(PATHS.MODE);
    await expect(page).toHaveURL(PATHS.MODE);
    await sessionBar.signOut();

    await expect(page).toHaveURL(PATHS.ACCESS.LOGIN);
  });
});

test.describe("Session bar never on a pre-login screen", () => {
  for (const screen of STATELESS_PRE_LOGIN_SCREENS) {
    test(`shows no banner and no sign-out button on ${screen.route}`, async ({
      page,
    }) => {
      const sessionBar = createSessionBarPage(page);

      await screen.open(page);

      await expect(
        screen.getReadyMarker(page)
      ).toBeVisible();
      await expect(sessionBar.getBar()).toHaveCount(
        E2E_PRESENCE_COUNT.NONE
      );
      await expect(
        sessionBar.getAllLogoutButtons()
      ).toHaveCount(E2E_PRESENCE_COUNT.NONE);
    });
  }
});

pendingTest.describe(
  "Session bar on the first sign-in screen",
  () => {
    pendingTest(
      "shows no banner and no sign-out button",
      async ({ firstSignInPage, page }) => {
        const sessionBar = createSessionBarPage(page);

        await expect(
          firstSignInPage.getHeading()
        ).toBeVisible();
        await expect(sessionBar.getBar()).toHaveCount(
          E2E_PRESENCE_COUNT.NONE
        );
        await expect(
          sessionBar.getAllLogoutButtons()
        ).toHaveCount(E2E_PRESENCE_COUNT.NONE);
      }
    );
  }
);
