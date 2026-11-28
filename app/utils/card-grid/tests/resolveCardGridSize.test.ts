import { describe, expect, it } from "vitest";
import { CARD_GRID_SIZE } from "../constants/CardGrid.constants";
import { resolveCardGridSize } from "../resolveCardGridSize";

describe("resolveCardGridSize", () => {
  it("features the cards of a category whose units are not interchangeable", () => {
    expect(resolveCardGridSize(true)).toBe(
      CARD_GRID_SIZE.FEATURED
    );
  });

  it("keeps the usual size for interchangeable units, however few are shown", () => {
    expect(resolveCardGridSize(false)).toBe(
      CARD_GRID_SIZE.STANDARD
    );
  });
});
