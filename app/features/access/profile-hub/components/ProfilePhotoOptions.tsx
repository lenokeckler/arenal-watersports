import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import MaterialIcon from "@/app/components/icons/material-icon/MaterialIcon";
import { MATERIAL_ICON_NAME } from "@/app/components/icons/material-icon/constants/MaterialIconName.constants";
import InlineText from "@/app/components/text/InlineText";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import { BUTTON_TYPES } from "@/app/constants";
import { PROFILE_PHOTO_COPY } from "../constants/ProfilePhotoCopy.constants";
import type { ProfilePhotoOptionsProps } from "../models/ProfilePhotoOptionsProps.interface";
import {
  PROFILE_PHOTO_CAMERA_OPTION_CLASS,
  PROFILE_PHOTO_MOUSE_TEXT_CLASS,
  PROFILE_PHOTO_OPTION_CLASS,
  PROFILE_PHOTO_REMOVE_OPTION_CLASS,
  PROFILE_PHOTO_STACK_CLASS,
  PROFILE_PHOTO_TOUCH_TEXT_CLASS,
} from "../styles/ProfilePhoto.styles";
import ProfilePhotoPicker from "./ProfilePhotoPicker";

const ProfilePhotoOptions = ({
  hasPhoto,
  onChoose,
  onRemove,
}: ProfilePhotoOptionsProps): React.JSX.Element => (
  <div className={PROFILE_PHOTO_STACK_CLASS}>
    <ProfilePhotoPicker
      capture={PROFILE_PHOTO.CAPTURE_USER}
      className={PROFILE_PHOTO_CAMERA_OPTION_CLASS}
      onChoose={onChoose}
    >
      <MaterialIcon
        name={MATERIAL_ICON_NAME.PHOTO_CAMERA}
      />
      <InlineText>
        {PROFILE_PHOTO_COPY.TAKE_PHOTO}
      </InlineText>
    </ProfilePhotoPicker>
    <ProfilePhotoPicker
      className={PROFILE_PHOTO_OPTION_CLASS}
      onChoose={onChoose}
    >
      <MaterialIcon
        name={MATERIAL_ICON_NAME.PHOTO_LIBRARY}
      />
      <InlineText
        className={PROFILE_PHOTO_TOUCH_TEXT_CLASS}
      >
        {PROFILE_PHOTO_COPY.CHOOSE_GALLERY}
      </InlineText>
      <InlineText
        className={PROFILE_PHOTO_MOUSE_TEXT_CLASS}
      >
        {PROFILE_PHOTO_COPY.CHOOSE_FILE}
      </InlineText>
    </ProfilePhotoPicker>
    {hasPhoto && (
      <Button
        type={BUTTON_TYPES.BUTTON}
        variant={BUTTON.BASE}
        className={PROFILE_PHOTO_REMOVE_OPTION_CLASS}
        onClick={onRemove}
      >
        <MaterialIcon name={MATERIAL_ICON_NAME.DELETE} />
        <InlineText>{PROFILE_PHOTO_COPY.REMOVE}</InlineText>
      </Button>
    )}
  </div>
);

export default ProfilePhotoOptions;
