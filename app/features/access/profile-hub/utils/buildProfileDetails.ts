import { PROFILE_IDENTITY_COPY } from "../constants/ProfileIdentityCopy.constants";
import type { ProfileDetail } from "../models/ProfileDetail.interface";
import type { ProfileIdentity } from "../models/ProfileIdentity.interface";

export const buildProfileDetails = ({
  areas,
  marks,
  role,
}: ProfileIdentity): ProfileDetail[] => {
  const details: ProfileDetail[] = [
    { label: PROFILE_IDENTITY_COPY.ROLE, value: role },
  ];

  if (areas.some((area) => area !== role)) {
    details.push({
      label: PROFILE_IDENTITY_COPY.AREAS,
      value: areas.join(PROFILE_IDENTITY_COPY.SEPARATOR),
    });
  }

  if (marks.length > 0) {
    details.push({
      label: PROFILE_IDENTITY_COPY.MARKS,
      value: marks.join(PROFILE_IDENTITY_COPY.SEPARATOR),
    });
  }

  return details;
};
