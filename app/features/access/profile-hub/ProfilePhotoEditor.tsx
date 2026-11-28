"use client";

import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import MaterialIcon from "@/app/components/icons/material-icon/MaterialIcon";
import { MATERIAL_ICON_NAME } from "@/app/components/icons/material-icon/constants/MaterialIconName.constants";
import InlineText from "@/app/components/text/InlineText";
import WorkerAvatar from "@/app/components/worker-avatar/WorkerAvatar";
import { BUTTON_TYPES } from "@/app/constants";
import { PROFILE_PHOTO_COPY } from "./constants/ProfilePhotoCopy.constants";
import { PROFILE_PHOTO_STEP } from "./constants/ProfilePhotoStep.constants";
import { useProfilePhotoEditorViewModel } from "./hooks/useProfilePhotoEditorViewModel";
import type { ProfilePhotoEditorProps } from "./models/ProfilePhotoEditorProps.interface";
import ProfilePhotoSheet from "./ProfilePhotoSheet";
import { PROFILE_AVATAR_CLASS } from "./styles/ProfileIdentity.styles";
import {
  PROFILE_PHOTO_BADGE_CLASS,
  PROFILE_PHOTO_TRIGGER_CLASS,
} from "./styles/ProfilePhoto.styles";

const ProfilePhotoEditor = ({
  initials,
  photoUrl,
}: ProfilePhotoEditorProps): React.JSX.Element => {
  const editor = useProfilePhotoEditorViewModel();

  return (
    <>
      <Button
        type={BUTTON_TYPES.BUTTON}
        variant={BUTTON.BASE}
        aria-label={PROFILE_PHOTO_COPY.CHANGE}
        className={PROFILE_PHOTO_TRIGGER_CLASS}
        onClick={() =>
          editor.showStep(PROFILE_PHOTO_STEP.OPTIONS)
        }
      >
        <WorkerAvatar
          className={PROFILE_AVATAR_CLASS}
          initials={initials}
          photoUrl={photoUrl}
        />
        <InlineText className={PROFILE_PHOTO_BADGE_CLASS}>
          <MaterialIcon
            name={MATERIAL_ICON_NAME.PHOTO_CAMERA}
          />
        </InlineText>
      </Button>
      {editor.step !== PROFILE_PHOTO_STEP.CLOSED && (
        <ProfilePhotoSheet
          editor={editor}
          hasPhoto={photoUrl !== null}
        />
      )}
    </>
  );
};

export default ProfilePhotoEditor;
