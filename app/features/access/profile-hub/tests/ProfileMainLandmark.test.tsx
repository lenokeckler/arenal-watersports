import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfileLayout from "@/app/(system)/profile/layout";
import ProfileFormsLayout from "@/app/(system)/profile/(forms)/layout";
import { ARIA_ROLE } from "@/app/constants";
import { PROFILE_SCREEN_CONTENT_TEST_ID } from "./ProfileMainLandmark.constants";

const PROFILE_CONTENT = (
  <div data-testid={PROFILE_SCREEN_CONTENT_TEST_ID} />
);

const PROFILE_SCREENS = [
  {
    screenName: "hub",
    screenElement: (
      <ProfileLayout params={Promise.resolve({})}>
        {PROFILE_CONTENT}
      </ProfileLayout>
    ),
  },
  {
    screenName: "form",
    screenElement: (
      <ProfileLayout params={Promise.resolve({})}>
        <ProfileFormsLayout params={Promise.resolve({})}>
          {PROFILE_CONTENT}
        </ProfileFormsLayout>
      </ProfileLayout>
    ),
  },
];

describe("Profile main landmark", () => {
  it.each(PROFILE_SCREENS)(
    "puts the $screenName screen inside exactly one main landmark",
    ({ screenElement }) => {
      render(screenElement);

      expect(
        screen.getByRole(ARIA_ROLE.MAIN)
      ).toContainElement(
        screen.getByTestId(PROFILE_SCREEN_CONTENT_TEST_ID)
      );
    }
  );
});
