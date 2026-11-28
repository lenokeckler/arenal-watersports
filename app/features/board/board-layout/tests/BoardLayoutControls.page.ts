import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ARIA_ROLE } from "@/app/constants";
import { BOARD_LAYOUT_COPY } from "../constants/BoardLayoutCopy.constants";

export const createBoardLayoutControlsPage = () => {
  const user = userEvent.setup();

  const queryControls = () =>
    screen.queryByRole(ARIA_ROLE.GROUP, {
      name: BOARD_LAYOUT_COPY.SECTION_LABEL,
    });

  const queryOrderList = () =>
    screen.queryByRole(ARIA_ROLE.LIST);

  const getColumnsButton = (columns: number) =>
    screen.getByRole(ARIA_ROLE.BUTTON, {
      name: BOARD_LAYOUT_COPY.COLUMNS_OPTION_ARIA(columns),
    });

  const getButtons = () =>
    screen.getAllByRole(ARIA_ROLE.BUTTON);

  const chooseColumns = async (columns: number) => {
    await user.click(getColumnsButton(columns));
  };

  return {
    chooseColumns,
    getButtons,
    getColumnsButton,
    queryControls,
    queryOrderList,
  };
};
