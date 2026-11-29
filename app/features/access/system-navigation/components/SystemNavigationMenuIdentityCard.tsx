import { Text } from "@/app/components";
import WorkerAvatar from "@/app/components/worker-avatar/WorkerAvatar";
import type { SystemNavigationMenuIdentityCardProps } from "../models/SystemNavigationMenuIdentityCardProps.interface";
import {
  SYSTEM_NAVIGATION_MENU_AVATAR_CLASS,
  SYSTEM_NAVIGATION_MENU_IDENTITY_CLASS,
  SYSTEM_NAVIGATION_MENU_IDENTITY_META_CLASS,
  SYSTEM_NAVIGATION_MENU_IDENTITY_NAME_CLASS,
  SYSTEM_NAVIGATION_MENU_IDENTITY_TEXT_CLASS,
} from "../styles/SystemNavigation.styles";
import { buildSystemNavigationInitials } from "../utils/buildSystemNavigationInitials";
import { resolveSystemNavigationDisplayName } from "../utils/resolveSystemNavigationDisplayName";

const SystemNavigationMenuIdentityCard = ({
  identity,
}: SystemNavigationMenuIdentityCardProps): React.JSX.Element => {
  const displayName =
    resolveSystemNavigationDisplayName(identity);

  return (
    <div className={SYSTEM_NAVIGATION_MENU_IDENTITY_CLASS}>
      <WorkerAvatar
        className={SYSTEM_NAVIGATION_MENU_AVATAR_CLASS}
        initials={buildSystemNavigationInitials(
          displayName
        )}
        photoUrl={identity.photoUrl}
      />
      <div
        className={
          SYSTEM_NAVIGATION_MENU_IDENTITY_TEXT_CLASS
        }
      >
        <Text
          className={
            SYSTEM_NAVIGATION_MENU_IDENTITY_NAME_CLASS
          }
        >
          {displayName}
        </Text>
        <Text
          className={
            SYSTEM_NAVIGATION_MENU_IDENTITY_META_CLASS
          }
        >
          {identity.role}
        </Text>
      </div>
    </div>
  );
};

export default SystemNavigationMenuIdentityCard;
