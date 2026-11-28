import { describe, expect, it } from "vitest";
import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import { resolvePhotoScale } from "../utils/resolvePhotoScale";
import {
  DOUBLE_ZOOM,
  LANDSCAPE_SIZE,
} from "./photoFraming.constants";

describe("resolvePhotoScale", () => {
  it("makes the shorter side fill the frame at the minimum zoom", () => {
    const scale = resolvePhotoScale(
      LANDSCAPE_SIZE,
      PROFILE_PHOTO_CROP.MIN_ZOOM
    );

    expect(LANDSCAPE_SIZE.height * scale).toBe(
      PROFILE_PHOTO_CROP.VIEWPORT_PX
    );
  });

  it("grows with the zoom", () => {
    expect(
      resolvePhotoScale(LANDSCAPE_SIZE, DOUBLE_ZOOM)
    ).toBe(
      resolvePhotoScale(
        LANDSCAPE_SIZE,
        PROFILE_PHOTO_CROP.MIN_ZOOM
      ) * DOUBLE_ZOOM
    );
  });
});
