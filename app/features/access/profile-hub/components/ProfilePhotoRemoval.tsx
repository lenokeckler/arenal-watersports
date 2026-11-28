import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import Text from "@/app/components/text/Text";
import { ARIA_ROLE, BUTTON_TYPES } from "@/app/constants";
import { PROFILE_PHOTO_COPY } from "../constants/ProfilePhotoCopy.constants";
import type { ProfilePhotoRemovalProps } from "../models/ProfilePhotoRemovalProps.interface";
import {
  PROFILE_PHOTO_ACTIONS_CLASS,
  PROFILE_PHOTO_DANGER_CLASS,
  PROFILE_PHOTO_ERROR_CLASS,
  PROFILE_PHOTO_QUESTION_CLASS,
  PROFILE_PHOTO_SECONDARY_CLASS,
  PROFILE_PHOTO_STACK_CLASS,
} from "../styles/ProfilePhoto.styles";

const ProfilePhotoRemoval = ({
  errorMessage,
  isPending,
  onCancel,
  onConfirm,
}: ProfilePhotoRemovalProps): React.JSX.Element => (
  <div className={PROFILE_PHOTO_STACK_CLASS}>
    <Text className={PROFILE_PHOTO_QUESTION_CLASS}>
      {PROFILE_PHOTO_COPY.REMOVE_QUESTION}
    </Text>
    {errorMessage && (
      <Text
        role={ARIA_ROLE.ALERT}
        className={PROFILE_PHOTO_ERROR_CLASS}
      >
        {errorMessage}
      </Text>
    )}
    <div className={PROFILE_PHOTO_ACTIONS_CLASS}>
      <Button
        type={BUTTON_TYPES.BUTTON}
        variant={BUTTON.BASE}
        autoFocus
        className={PROFILE_PHOTO_SECONDARY_CLASS}
        disabled={isPending}
        onClick={onCancel}
      >
        {PROFILE_PHOTO_COPY.REMOVE_CANCEL}
      </Button>
      <Button
        type={BUTTON_TYPES.BUTTON}
        variant={BUTTON.BASE}
        className={PROFILE_PHOTO_DANGER_CLASS}
        disabled={isPending}
        onClick={onConfirm}
      >
        {PROFILE_PHOTO_COPY.REMOVE_CONFIRM}
      </Button>
    </div>
  </div>
);

export default ProfilePhotoRemoval;
