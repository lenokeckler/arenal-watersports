import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import { renderCroppedPhoto } from "../utils/renderCroppedPhoto";
import { SOURCE_SQUARE } from "./photoFraming.constants";

const stubCanvas = (context: unknown): void => {
  vi.spyOn(
    HTMLCanvasElement.prototype,
    "getContext"
  ).mockReturnValue(context as never);
  vi.spyOn(
    HTMLCanvasElement.prototype,
    "toBlob"
  ).mockImplementation((resolve) =>
    resolve(
      new Blob([], { type: PROFILE_PHOTO_CROP.EXPORT_TYPE })
    )
  );
};

describe("renderCroppedPhoto", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("draws the chosen square into a square file of the output size", async () => {
    const context = {
      drawImage: vi.fn(),
      fillRect: vi.fn(),
    };
    const image = new Image();
    stubCanvas(context);

    const photo = await renderCroppedPhoto(
      image,
      SOURCE_SQUARE
    );

    expect(context.drawImage).toHaveBeenCalledWith(
      image,
      SOURCE_SQUARE.x,
      SOURCE_SQUARE.y,
      SOURCE_SQUARE.side,
      SOURCE_SQUARE.side,
      0,
      0,
      PROFILE_PHOTO.OUTPUT_SIZE_PX,
      PROFILE_PHOTO.OUTPUT_SIZE_PX
    );
    expect(photo?.name).toBe(
      PROFILE_PHOTO_CROP.EXPORT_NAME
    );
    expect(photo?.type).toBe(
      PROFILE_PHOTO_CROP.EXPORT_TYPE
    );
  });

  it("returns nothing when the browser cannot draw", async () => {
    stubCanvas(null);

    await expect(
      renderCroppedPhoto(new Image(), SOURCE_SQUARE)
    ).resolves.toBeNull();
  });
});
