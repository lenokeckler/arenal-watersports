import type { NullableRef } from "@/app/types";
import type { ProfilePhotoStep } from "../constants/ProfilePhotoStep.constants";

export interface ProfilePhotoEditorViewModel {
  choosePhoto: (file: File) => void;
  close: () => void;
  errorMessage: NullableRef<string>;
  isPending: boolean;
  remove: () => Promise<void>;
  save: (photo: NullableRef<File>) => Promise<void>;
  showStep: (step: ProfilePhotoStep) => void;
  sourceUrl: NullableRef<string>;
  step: ProfilePhotoStep;
}
