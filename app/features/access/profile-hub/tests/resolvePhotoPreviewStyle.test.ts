import { describe, expect, it } from "vitest";
import { resolvePhotoPreviewStyle } from "../utils/resolvePhotoPreviewStyle";
import {
  CENTERED_PHOTO_CROP,
  LANDSCAPE_SIZE,
} from "./photoFraming.constants";

describe("resolvePhotoPreviewStyle", () => {
  it("styles nothing until the photo size is known", () => {
    expect(
      resolvePhotoPreviewStyle(null, CENTERED_PHOTO_CROP)
    ).toEqual({});
  });

  it("sizes and centres the preview", () => {
    expect(
      resolvePhotoPreviewStyle(
        LANDSCAPE_SIZE,
        CENTERED_PHOTO_CROP
      )
    ).toEqual({
      height: LANDSCAPE_SIZE.height,
      transform:
        "translate(calc(-50% + 0px), calc(-50% + 0px))",
      width: LANDSCAPE_SIZE.width,
    });
  });
});
