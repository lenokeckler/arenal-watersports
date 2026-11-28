import ActionSheet from "@/app/components/action-sheet/ActionSheet";
import ProfilePhotoCropper from "./components/ProfilePhotoCropper";
import ProfilePhotoOptions from "./components/ProfilePhotoOptions";
import ProfilePhotoRemoval from "./components/ProfilePhotoRemoval";
import { PROFILE_PHOTO_COPY } from "./constants/ProfilePhotoCopy.constants";
import { PROFILE_PHOTO_STEP } from "./constants/ProfilePhotoStep.constants";
import type { ProfilePhotoSheetProps } from "./models/ProfilePhotoSheetProps.interface";

const ProfilePhotoSheet = ({
  editor,
  hasPhoto,
}: ProfilePhotoSheetProps): React.JSX.Element => (
  <ActionSheet
    title={PROFILE_PHOTO_COPY.SHEET_TITLE}
    onClose={editor.close}
  >
    {editor.step === PROFILE_PHOTO_STEP.OPTIONS && (
      <ProfilePhotoOptions
        hasPhoto={hasPhoto}
        onChoose={editor.choosePhoto}
        onRemove={() =>
          editor.showStep(PROFILE_PHOTO_STEP.REMOVAL)
        }
      />
    )}
    {editor.step === PROFILE_PHOTO_STEP.CROP &&
      editor.sourceUrl && (
        <ProfilePhotoCropper
          errorMessage={editor.errorMessage}
          isPending={editor.isPending}
          sourceUrl={editor.sourceUrl}
          onCancel={() =>
            editor.showStep(PROFILE_PHOTO_STEP.OPTIONS)
          }
          onSave={editor.save}
        />
      )}
    {editor.step === PROFILE_PHOTO_STEP.REMOVAL && (
      <ProfilePhotoRemoval
        errorMessage={editor.errorMessage}
        isPending={editor.isPending}
        onCancel={() =>
          editor.showStep(PROFILE_PHOTO_STEP.OPTIONS)
        }
        onConfirm={editor.remove}
      />
    )}
  </ActionSheet>
);

export default ProfilePhotoSheet;
