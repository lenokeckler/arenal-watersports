import { describe, expect, it } from "vitest";
import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import { clampPhotoZoom } from "../utils/clampPhotoZoom";
import { DOUBLE_ZOOM } from "./photoFraming.constants";

describe("clampPhotoZoom", () => {
  it("keeps a zoom inside the allowed range", () => {
    expect(clampPhotoZoom(DOUBLE_ZOOM)).toBe(DOUBLE_ZOOM);
  });

  it("never goes below the minimum zoom", () => {
    expect(clampPhotoZoom(0)).toBe(
      PROFILE_PHOTO_CROP.MIN_ZOOM
    );
  });

  it("never goes above the maximum zoom", () => {
    expect(
      clampPhotoZoom(
        PROFILE_PHOTO_CROP.MAX_ZOOM * DOUBLE_ZOOM
      )
    ).toBe(PROFILE_PHOTO_CROP.MAX_ZOOM);
  });
});
