import { afterEach, describe, expect, it } from "vitest";
import {
  BOARD_LAYOUT_COLUMNS,
  DEFAULT_BOARD_LAYOUT,
} from "@/app/constants";
import { readStoredBoardLayout } from "@/app/utils/board-layout/readStoredBoardLayout";
import { createBoardLayoutControlsPage } from "./BoardLayoutControls.page";
import {
  JET_SKI_CARD,
  KAYAK_CARD,
  SUP_CARD,
} from "./BoardLayoutControls.constants";
import {
  publishBoardCards,
  renderBoardLayoutControls,
  resetBoardLayoutStore,
} from "./renderBoardLayoutControls";

const ALL_CARDS = [JET_SKI_CARD, KAYAK_CARD, SUP_CARD];
const COLUMN_OPTIONS = Object.values(BOARD_LAYOUT_COLUMNS);

describe("BoardLayoutControls", () => {
  afterEach(() => {
    window.localStorage.clear();
    resetBoardLayoutStore();
  });

  it("shows nothing while the board has no categories", () => {
    renderBoardLayoutControls([]);
    const page = createBoardLayoutControlsPage();

    expect(page.queryControls()).not.toBeInTheDocument();
  });

  it("offers only the cards per row, without a list to order the categories", () => {
    renderBoardLayoutControls(ALL_CARDS);
    const page = createBoardLayoutControlsPage();

    expect(page.queryOrderList()).not.toBeInTheDocument();
    expect(page.getButtons()).toHaveLength(
      COLUMN_OPTIONS.length
    );
  });

  it("marks no column count until one is chosen", () => {
    renderBoardLayoutControls(ALL_CARDS);
    const page = createBoardLayoutControlsPage();

    COLUMN_OPTIONS.forEach((columns) => {
      expect(
        page.getColumnsButton(columns)
      ).toHaveAttribute("aria-pressed", "false");
    });
  });

  it("offers two or three cards per row and saves the choice on the device", async () => {
    renderBoardLayoutControls(ALL_CARDS);
    const page = createBoardLayoutControlsPage();

    await page.chooseColumns(BOARD_LAYOUT_COLUMNS.THREE);

    expect(
      page.getColumnsButton(BOARD_LAYOUT_COLUMNS.THREE)
    ).toHaveAttribute("aria-pressed", "true");
    expect(readStoredBoardLayout().columns).toBe(
      BOARD_LAYOUT_COLUMNS.THREE
    );

    await page.chooseColumns(BOARD_LAYOUT_COLUMNS.TWO);

    expect(readStoredBoardLayout().columns).toBe(
      BOARD_LAYOUT_COLUMNS.TWO
    );
  });

  it("keeps the saved order when the cards per row change", async () => {
    renderBoardLayoutControls(ALL_CARDS, {
      columns: null,
      order: [SUP_CARD.id, JET_SKI_CARD.id],
    });
    const page = createBoardLayoutControlsPage();

    await page.chooseColumns(BOARD_LAYOUT_COLUMNS.THREE);

    expect(readStoredBoardLayout().order).toEqual([
      SUP_CARD.id,
      JET_SKI_CARD.id,
    ]);
  });

  it("shows the saved columns as the chosen option", () => {
    renderBoardLayoutControls(ALL_CARDS, {
      columns: BOARD_LAYOUT_COLUMNS.TWO,
      order: [],
    });
    const page = createBoardLayoutControlsPage();

    expect(
      page.getColumnsButton(BOARD_LAYOUT_COLUMNS.TWO)
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("saves nothing when administration changes the categories", () => {
    renderBoardLayoutControls([JET_SKI_CARD, KAYAK_CARD]);

    publishBoardCards([JET_SKI_CARD, SUP_CARD]);

    expect(readStoredBoardLayout()).toEqual(
      DEFAULT_BOARD_LAYOUT
    );
  });
});
