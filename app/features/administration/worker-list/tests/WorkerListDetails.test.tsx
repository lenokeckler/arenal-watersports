import {
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ACTION_SHEET_COPY } from "@/app/components/action-sheet/constants/ActionSheetCopy.constants";
import { ARIA_ROLE } from "@/app/constants";
import { buildWorkerAreasPath } from "@/app/utils/worker-areas/buildWorkerAreasPath";
import WorkerListRecords from "../components/WorkerListRecords";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import { WORKER_LIST_TEST_DISPLAY_ROW } from "./WorkerList.constants";

const ROW = {
  ...WORKER_LIST_TEST_DISPLAY_ROW,
  additionalAreas: WORKER_LIST_COPY.EMPTY_VALUE,
};

const openDetails = async () => {
  const user = userEvent.setup();
  render(<WorkerListRecords rows={[ROW]} />);
  const [button] = screen.getAllByRole(ARIA_ROLE.BUTTON, {
    name: WORKER_LIST_COPY.DETAILS_LABEL(ROW.fullName),
  });
  await user.click(button);
  return {
    dialog: screen.getByRole(ARIA_ROLE.DIALOG),
    user,
  };
};

describe("worker details panel", () => {
  it("stays closed and keeps marks and expiry off the list", () => {
    render(<WorkerListRecords rows={[ROW]} />);

    expect(screen.queryByRole(ARIA_ROLE.DIALOG)).toBeNull();
    expect(screen.queryByText(ROW.marks)).toBeNull();
    expect(screen.queryByText(ROW.expiresAt)).toBeNull();
  });

  it("opens with what the worker has and a way into the account", async () => {
    const { dialog } = await openDetails();
    const panel = within(dialog);

    expect(panel.getByText(ROW.marks)).toBeInTheDocument();
    expect(
      panel.getByText(ROW.expiresAt)
    ).toBeInTheDocument();
    expect(
      panel.queryByText(
        WORKER_LIST_COPY.COLUMNS.ADDITIONAL_AREAS
      )
    ).toBeNull();
    expect(
      panel.getByRole(ARIA_ROLE.LINK, {
        name: WORKER_LIST_COPY.OPEN_ACCOUNT,
      })
    ).toHaveAttribute(
      "href",
      buildWorkerAreasPath(ROW.username)
    );
  });

  it("closes again", async () => {
    const { dialog, user } = await openDetails();

    await user.click(
      within(dialog).getByRole(ARIA_ROLE.BUTTON, {
        name: ACTION_SHEET_COPY.CLOSE,
      })
    );

    expect(screen.queryByRole(ARIA_ROLE.DIALOG)).toBeNull();
  });
});
