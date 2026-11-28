// @vitest-environment node
import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import { PROFILE_PHOTO_RESULT } from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { encodeProfilePhoto } from "../encodeProfilePhoto";
import { readActiveWorkerId } from "../readActiveWorkerId";
import { readStoredPhotoPath } from "../readStoredPhotoPath";
import { removeOwnProfilePhoto } from "../removeOwnProfilePhoto";
import { saveOwnProfilePhoto } from "../saveOwnProfilePhoto";
import { writeStoredPhotoPath } from "../writeStoredPhotoPath";
import {
  OWNER_ID,
  OWN_FOLDER_PATH,
  PREVIOUS_PATH,
} from "./saveProfilePhoto.constants";

const storage = vi.hoisted(() => ({
  remove: vi.fn(),
  upload: vi.fn(),
}));
const createServiceRole = vi.hoisted(() => vi.fn());

vi.mock("@/app/services/supabase/serviceRole", () => ({
  createClient: createServiceRole,
}));
vi.mock("../encodeProfilePhoto", () => ({
  encodeProfilePhoto: vi.fn(),
}));
vi.mock("../readActiveWorkerId", () => ({
  readActiveWorkerId: vi.fn(),
}));
vi.mock("../readStoredPhotoPath", () => ({
  readStoredPhotoPath: vi.fn(),
}));
vi.mock("../writeStoredPhotoPath", () => ({
  writeStoredPhotoPath: vi.fn(),
}));

const createPhotoFile = (size = 10): File =>
  new File([new Uint8Array(size)], "photo.jpg");

describe("own profile photo", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    createServiceRole.mockReturnValue({
      storage: { from: () => storage },
    });
    storage.upload.mockResolvedValue({ error: null });
    storage.remove.mockResolvedValue({ error: null });
    vi.mocked(readActiveWorkerId).mockResolvedValue(
      OWNER_ID
    );
    vi.mocked(encodeProfilePhoto).mockResolvedValue(
      Buffer.from("image")
    );
    vi.mocked(readStoredPhotoPath).mockResolvedValue(
      PREVIOUS_PATH
    );
    vi.mocked(writeStoredPhotoPath).mockResolvedValue(true);
  });

  it.each([
    [
      "saving",
      () => saveOwnProfilePhoto(createPhotoFile()),
    ],
    ["removing", () => removeOwnProfilePhoto()],
  ])(
    "never reaches the server key when %s without an active session",
    async (_action, run) => {
      vi.mocked(readActiveWorkerId).mockResolvedValue(null);

      await expect(run()).resolves.toBe(
        PROFILE_PHOTO_RESULT.NOT_ALLOWED
      );
      expect(createServiceRole).not.toHaveBeenCalled();
    }
  );

  it("stores the photo in the folder of whoever is signed in and drops the previous one", async () => {
    await expect(
      saveOwnProfilePhoto(createPhotoFile())
    ).resolves.toBe(PROFILE_PHOTO_RESULT.DONE);

    const [path] = storage.upload.mock.calls[0];
    expect(path).toMatch(OWN_FOLDER_PATH);
    expect(writeStoredPhotoPath).toHaveBeenCalledWith(
      expect.anything(),
      OWNER_ID,
      path
    );
    expect(storage.remove).toHaveBeenCalledWith([
      PREVIOUS_PATH,
    ]);
  });

  it("refuses a file over the limit before reading it", async () => {
    await expect(
      saveOwnProfilePhoto(
        createPhotoFile(PROFILE_PHOTO.MAX_UPLOAD_BYTES + 1)
      )
    ).resolves.toBe(PROFILE_PHOTO_RESULT.TOO_LARGE);
    expect(encodeProfilePhoto).not.toHaveBeenCalled();
  });

  it("uploads nothing when the file is not a real photo", async () => {
    vi.mocked(encodeProfilePhoto).mockResolvedValue(null);

    await expect(
      saveOwnProfilePhoto(createPhotoFile())
    ).resolves.toBe(PROFILE_PHOTO_RESULT.INVALID_IMAGE);
    expect(storage.upload).not.toHaveBeenCalled();
  });

  it("deletes the new file when the account cannot be updated", async () => {
    vi.mocked(writeStoredPhotoPath).mockResolvedValue(
      false
    );

    await expect(
      saveOwnProfilePhoto(createPhotoFile())
    ).resolves.toBe(PROFILE_PHOTO_RESULT.FAILED);

    expect(storage.remove).toHaveBeenCalledWith([
      storage.upload.mock.calls[0][0],
    ]);
    expect(storage.remove).not.toHaveBeenCalledWith([
      PREVIOUS_PATH,
    ]);
  });

  it("clears the account and deletes the file when removing", async () => {
    await expect(removeOwnProfilePhoto()).resolves.toBe(
      PROFILE_PHOTO_RESULT.DONE
    );

    expect(writeStoredPhotoPath).toHaveBeenCalledWith(
      expect.anything(),
      OWNER_ID,
      null
    );
    expect(storage.remove).toHaveBeenCalledWith([
      PREVIOUS_PATH,
    ]);
  });
});
