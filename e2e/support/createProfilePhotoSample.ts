import sharp from "sharp";
import {
  E2E_PROFILE_PHOTO_FILE,
  E2E_PROFILE_PHOTO_SAMPLE_SVG,
} from "../constants/E2eProfilePhoto.constants";
import type { ProfilePhotoSample } from "./models/ProfilePhotoSample.interface";

export const createProfilePhotoSample =
  async (): Promise<ProfilePhotoSample> => ({
    buffer: await sharp(
      Buffer.from(E2E_PROFILE_PHOTO_SAMPLE_SVG)
    )
      .png()
      .toBuffer(),
    mimeType: E2E_PROFILE_PHOTO_FILE.MIME_TYPE,
    name: E2E_PROFILE_PHOTO_FILE.NAME,
  });
