// @vitest-environment node
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import { encodeProfilePhoto } from "../encodeProfilePhoto";
import {
  ACCEPTED_FORMATS,
  BROKEN_JPEG_HEADER,
  DISGUISED_FILES,
  LOCATION_EXIF,
  SOURCE_COLOR,
  SOURCE_PHOTO,
} from "./encodeProfilePhoto.constants";

const createPhoto = () =>
  sharp({
    create: { ...SOURCE_PHOTO, background: SOURCE_COLOR },
  });

describe("encodeProfilePhoto", () => {
  it.each(ACCEPTED_FORMATS)(
    "turns a %s photo into a new square WebP",
    async (format) => {
      const source = await createPhoto()
        .toFormat(format)
        .toBuffer();

      const encoded = await encodeProfilePhoto(source);
      const metadata = await sharp(
        encoded ?? Buffer.alloc(0)
      ).metadata();

      expect(metadata).toMatchObject({
        format: PROFILE_PHOTO.OUTPUT_FORMAT,
        height: PROFILE_PHOTO.OUTPUT_SIZE_PX,
        width: PROFILE_PHOTO.OUTPUT_SIZE_PX,
      });
    }
  );

  it("removes the metadata that says where the photo was taken", async () => {
    const source = await createPhoto()
      .jpeg()
      .withExif(LOCATION_EXIF)
      .toBuffer();
    expect(
      (await sharp(source).metadata()).exif
    ).toBeDefined();

    const encoded = await encodeProfilePhoto(source);
    const metadata = await sharp(
      encoded ?? Buffer.alloc(0)
    ).metadata();

    expect(metadata.exif).toBeUndefined();
    expect(metadata.xmp).toBeUndefined();
  });

  it.each(DISGUISED_FILES)(
    "refuses $kind whatever its name says",
    async ({ content }) => {
      await expect(
        encodeProfilePhoto(Buffer.from(content, "binary"))
      ).resolves.toBeNull();
    }
  );

  it("refuses a file that only starts like a photo", async () => {
    await expect(
      encodeProfilePhoto(Buffer.from(BROKEN_JPEG_HEADER))
    ).resolves.toBeNull();
  });
});
