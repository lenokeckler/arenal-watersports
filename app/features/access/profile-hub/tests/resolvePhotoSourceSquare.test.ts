import { describe, expect, it } from "vitest";
import { resolvePhotoSourceSquare } from "../utils/resolvePhotoSourceSquare";
import {
  CENTERED_PHOTO_CROP,
  LANDSCAPE_SIDE_ROOM,
  LANDSCAPE_SIZE,
} from "./photoFraming.constants";

describe("resolvePhotoSourceSquare", () => {
  it("takes the middle square of a centred photo", () => {
    expect(
      resolvePhotoSourceSquare(
        LANDSCAPE_SIZE,
        CENTERED_PHOTO_CROP
      )
    ).toEqual({
      side: LANDSCAPE_SIZE.height,
      x: LANDSCAPE_SIDE_ROOM,
      y: 0,
    });
  });

  it("takes the left edge when the photo is dragged fully to the right", () => {
    expect(
      resolvePhotoSourceSquare(LANDSCAPE_SIZE, {
        ...CENTERED_PHOTO_CROP,
        offset: { x: LANDSCAPE_SIDE_ROOM, y: 0 },
      }).x
    ).toBe(0);
  });
});
