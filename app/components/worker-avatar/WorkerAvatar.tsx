import Image from "@/app/components/image/Image";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import { STRING } from "@/app/constants";
import InlineText from "@/app/components/text/InlineText";
import type { WorkerAvatarProps } from "./models/WorkerAvatarProps.interface";
import { WORKER_AVATAR_IMAGE_CLASS } from "./styles/WorkerAvatar.styles";

const WorkerAvatar = ({
  className,
  initials,
  photoUrl,
}: WorkerAvatarProps): React.JSX.Element => (
  <InlineText className={className}>
    {photoUrl ? (
      <Image
        src={photoUrl}
        alt={STRING.Empty}
        width={PROFILE_PHOTO.OUTPUT_SIZE_PX}
        height={PROFILE_PHOTO.OUTPUT_SIZE_PX}
        unoptimized
        className={WORKER_AVATAR_IMAGE_CLASS}
      />
    ) : (
      initials
    )}
  </InlineText>
);

export default WorkerAvatar;
