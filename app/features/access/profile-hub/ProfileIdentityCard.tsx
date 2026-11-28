import Text from "@/app/components/text/Text";
import WorkerAvatar from "@/app/components/worker-avatar/WorkerAvatar";
import { PROFILE_IDENTITY_COPY } from "./constants/ProfileIdentityCopy.constants";
import type { ProfileIdentityCardProps } from "./models/ProfileIdentityCardProps.interface";
import ProfileDetailList from "./ProfileDetailList";
import {
  PROFILE_AVATAR_CLASS,
  PROFILE_IDENTITY_CLASS,
  PROFILE_NAME_CLASS,
  PROFILE_USERNAME_CLASS,
} from "./styles/ProfileIdentity.styles";
import { buildProfileDetails } from "./utils/buildProfileDetails";
import { getProfileInitials } from "./utils/getProfileInitials";

const ProfileIdentityCard = ({
  identity,
}: ProfileIdentityCardProps): React.JSX.Element => (
  <div className={PROFILE_IDENTITY_CLASS}>
    <WorkerAvatar
      className={PROFILE_AVATAR_CLASS}
      initials={getProfileInitials(identity.fullName)}
      photoUrl={identity.photoUrl}
    />
    <Text className={PROFILE_NAME_CLASS}>
      {identity.fullName}
    </Text>
    <Text className={PROFILE_USERNAME_CLASS}>
      {PROFILE_IDENTITY_COPY.USERNAME(identity.username)}
    </Text>
    <ProfileDetailList
      details={buildProfileDetails(identity)}
    />
  </div>
);

export default ProfileIdentityCard;
