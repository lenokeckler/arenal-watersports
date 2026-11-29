import type { Locator, Page } from "@playwright/test";
import { ARIA_ROLE, PATHS } from "@/app/constants";
import { WORKER_LIST_COPY } from "@/app/features/administration/worker-list/constants/WorkerListCopy.constants";
import { buildWorkerAreasPath } from "@/app/utils/worker-areas/buildWorkerAreasPath";
import { HEADING_LEVEL } from "../constants/E2eRuntime.constants";
import { getMainRegion } from "../support/mainRegion";

export const createWorkerAreasPage = (page: Page) => {
  const main = getMainRegion(page);
  const locators = {
    getAreaRow: (areaLabel: string): Locator =>
      main
        .getByText(areaLabel, { exact: true })
        .locator("xpath=../.."),
    getRowButton: (
      rowLabel: string,
      buttonLabel: string
    ): Locator =>
      main
        .getByText(rowLabel, { exact: true })
        .locator("xpath=../..")
        .getByRole(ARIA_ROLE.BUTTON, { name: buttonLabel }),
    getExpiryDateInput: (label: string): Locator =>
      main.getByLabel(label, { exact: true }),
    getExtendButton: (label: string): Locator =>
      main.getByRole(ARIA_ROLE.BUTTON, { name: label }),
    getAlert: (message: string): Locator =>
      main
        .getByRole(ARIA_ROLE.ALERT)
        .filter({ hasText: message }),
    getHeading: (): Locator =>
      main.getByRole(ARIA_ROLE.HEADING, {
        level: HEADING_LEVEL.PAGE,
      }),
    getMessage: (message: string): Locator =>
      main.getByText(message, { exact: true }),
    getNotice: (message: string): Locator =>
      main
        .getByRole(ARIA_ROLE.STATUS)
        .filter({ hasText: message }),
    getSearchButton: (): Locator =>
      main.getByRole(ARIA_ROLE.BUTTON, {
        name: WORKER_LIST_COPY.FILTER_APPLY,
        exact: true,
      }),
    getReservationsReportLink: (): Locator =>
      main.getByRole(ARIA_ROLE.LINK, {
        name: WORKER_LIST_COPY.RESERVATIONS_REPORT,
      }),
    getSearchInput: (): Locator =>
      main.getByLabel(WORKER_LIST_COPY.SEARCH_LABEL),
    getWorkerLink: (username: string): Locator =>
      main
        .locator(
          `a[href="${buildWorkerAreasPath(username)}"]`
        )
        .filter({ visible: true }),
  };

  const searchList = async (
    username: string
  ): Promise<void> => {
    await page.goto(PATHS.ADMINISTRATION.WORKERS);
    await locators.getSearchInput().fill(username);
    await locators.getSearchButton().click();
  };

  return {
    ...locators,
    goTo: async (): Promise<void> => {
      await page.goto(PATHS.ADMINISTRATION.WORKER_AREAS);
    },
    press: (
      areaLabel: string,
      buttonLabel: string
    ): Promise<void> =>
      locators
        .getAreaRow(areaLabel)
        .getByRole(ARIA_ROLE.BUTTON, { name: buttonLabel })
        .click(),
    search: async (username: string): Promise<void> => {
      await searchList(username);
      await locators.getWorkerLink(username).click();
    },
    searchList,
  };
};
