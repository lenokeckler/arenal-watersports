import { describe, expect, it } from "vitest";
import { clampPhotoCrop } from "../utils/clampPhotoCrop";
import {
  CENTERED_PHOTO_CROP,
  FAR_OFFSET,
  LANDSCAPE_SIDE_ROOM,
  LANDSCAPE_SIZE,
} from "./photoFraming.constants";

describe("clampPhotoCrop", () => {
  it("never lets the photo leave an empty area inside the frame", () => {
    const crop = clampPhotoCrop(LANDSCAPE_SIZE, {
      ...CENTERED_PHOTO_CROP,
      offset: { x: FAR_OFFSET, y: FAR_OFFSET },
    });

    expect(crop.offset).toEqual({
      x: LANDSCAPE_SIDE_ROOM,
      y: 0,
    });
  });

  it("applies the same limit in the opposite direction", () => {
    const crop = clampPhotoCrop(LANDSCAPE_SIZE, {
      ...CENTERED_PHOTO_CROP,
      offset: { x: -FAR_OFFSET, y: 0 },
    });

    expect(crop.offset.x).toBe(-LANDSCAPE_SIDE_ROOM);
  });
});
