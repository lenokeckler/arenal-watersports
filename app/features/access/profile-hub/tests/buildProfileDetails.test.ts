import { describe, expect, it } from "vitest";
import { PROFILE_IDENTITY_COPY } from "../constants/ProfileIdentityCopy.constants";
import { buildProfileDetails } from "../utils/buildProfileDetails";
import { PROFILE_IDENTITY } from "./ProfileIdentity.constants";

const labelsOf = (
  overrides: Partial<typeof PROFILE_IDENTITY>
): string[] =>
  buildProfileDetails({
    ...PROFILE_IDENTITY,
    ...overrides,
  }).map((detail) => detail.label);

describe("buildProfileDetails", () => {
  it("lists the role, the areas and the marks in that order", () => {
    expect(labelsOf({})).toEqual([
      PROFILE_IDENTITY_COPY.ROLE,
      PROFILE_IDENTITY_COPY.AREAS,
      PROFILE_IDENTITY_COPY.MARKS,
    ]);
  });

  it("keeps only the role when areas and marks add nothing", () => {
    expect(
      labelsOf({
        areas: [PROFILE_IDENTITY.role],
        marks: [],
      })
    ).toEqual([PROFILE_IDENTITY_COPY.ROLE]);
  });
});
