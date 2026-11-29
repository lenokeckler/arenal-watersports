import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { PROFILE_PHOTO_RESULT } from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import { ARIA_ROLE } from "@/app/constants";
import ProfilePhotoEditor from "../ProfilePhotoEditor";
import { PROFILE_PHOTO_COPY } from "../constants/ProfilePhotoCopy.constants";
import { PROFILE_PHOTO_MESSAGE } from "../constants/ProfilePhotoMessage.constants";
import {
  EDITOR_INITIALS,
  EDITOR_PHOTO_URL,
} from "./ProfilePhotoEditor.constants";

const deleteProfilePhoto = vi.hoisted(() => vi.fn());

vi.mock("../actions/deleteProfilePhoto", () => ({
  deleteProfilePhoto,
}));

vi.mock("../actions/submitProfilePhoto", () => ({
  submitProfilePhoto: vi.fn(),
}));

const clickButton = (name: string): void => {
  fireEvent.click(
    screen.getByRole(ARIA_ROLE.BUTTON, { name })
  );
};

const openRemoval = (): void => {
  render(
    <ProfilePhotoEditor
      initials={EDITOR_INITIALS}
      photoUrl={EDITOR_PHOTO_URL}
    />
  );
  clickButton(PROFILE_PHOTO_COPY.CHANGE);
  fireEvent.click(
    screen.getByText(PROFILE_PHOTO_COPY.REMOVE)
  );
};

describe("ProfilePhotoEditor", () => {
  beforeEach(() => {
    deleteProfilePhoto.mockReset();
  });

  it("offers no removal while there is no photo", () => {
    render(
      <ProfilePhotoEditor
        initials={EDITOR_INITIALS}
        photoUrl={null}
      />
    );

    clickButton(PROFILE_PHOTO_COPY.CHANGE);

    expect(
      screen.getByRole(ARIA_ROLE.DIALOG)
    ).toBeVisible();
    expect(
      screen.queryByText(PROFILE_PHOTO_COPY.REMOVE)
    ).not.toBeInTheDocument();
  });

  it("asks before removing and closes once the photo is gone", async () => {
    deleteProfilePhoto.mockResolvedValue(
      PROFILE_PHOTO_RESULT.DONE
    );
    openRemoval();

    expect(deleteProfilePhoto).not.toHaveBeenCalled();
    clickButton(PROFILE_PHOTO_COPY.REMOVE_CONFIRM);

    await waitFor(() =>
      expect(
        screen.queryByRole(ARIA_ROLE.DIALOG)
      ).not.toBeInTheDocument()
    );
    expect(deleteProfilePhoto).toHaveBeenCalledOnce();
  });

  it.each([
    PROFILE_PHOTO_RESULT.FAILED,
    PROFILE_PHOTO_RESULT.NOT_ALLOWED,
  ])(
    "stays open and explains why when the result is %s",
    async (result) => {
      deleteProfilePhoto.mockResolvedValue(result);
      openRemoval();

      clickButton(PROFILE_PHOTO_COPY.REMOVE_CONFIRM);

      expect(
        await screen.findByRole(ARIA_ROLE.ALERT)
      ).toHaveTextContent(
        String(PROFILE_PHOTO_MESSAGE[result])
      );
    }
  );
});
