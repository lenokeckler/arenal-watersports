import { useEffect, useState } from "react";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import type { NullableRef } from "@/app/types";
import { deleteProfilePhoto } from "../actions/deleteProfilePhoto";
import { submitProfilePhoto } from "../actions/submitProfilePhoto";
import { PROFILE_PHOTO_MESSAGE } from "../constants/ProfilePhotoMessage.constants";
import {
  PROFILE_PHOTO_STEP,
  type ProfilePhotoStep,
} from "../constants/ProfilePhotoStep.constants";
import type { ProfilePhotoEditorViewModel } from "../models/ProfilePhotoEditorViewModel.interface";

export const useProfilePhotoEditorViewModel =
  (): ProfilePhotoEditorViewModel => {
    const [step, setStep] = useState<ProfilePhotoStep>(
      PROFILE_PHOTO_STEP.CLOSED
    );
    const [sourceUrl, setSourceUrl] =
      useState<NullableRef<string>>(null);
    const [errorMessage, setErrorMessage] =
      useState<NullableRef<string>>(null);
    const [isPending, setIsPending] = useState(false);

    useEffect(
      () => () => {
        if (sourceUrl) {
          URL.revokeObjectURL(sourceUrl);
        }
      },
      [sourceUrl]
    );

    const showStep = (nextStep: ProfilePhotoStep): void => {
      setErrorMessage(null);
      setStep(nextStep);

      if (nextStep !== PROFILE_PHOTO_STEP.CROP) {
        setSourceUrl(null);
      }
    };

    const choosePhoto = (file: File): void => {
      setSourceUrl(URL.createObjectURL(file));
      showStep(PROFILE_PHOTO_STEP.CROP);
    };

    const run = async (
      change: () => Promise<ProfilePhotoResult>
    ): Promise<void> => {
      setIsPending(true);
      setErrorMessage(null);
      const result = await change().catch(
        () => PROFILE_PHOTO_RESULT.FAILED
      );
      setIsPending(false);

      if (result === PROFILE_PHOTO_RESULT.DONE) {
        showStep(PROFILE_PHOTO_STEP.CLOSED);
        return;
      }

      setErrorMessage(PROFILE_PHOTO_MESSAGE[result]);
    };

    const save = (
      photo: NullableRef<File>
    ): Promise<void> =>
      run(() => {
        if (!photo) {
          return Promise.resolve(
            PROFILE_PHOTO_RESULT.INVALID_IMAGE
          );
        }

        const formData = new FormData();
        formData.set(PROFILE_PHOTO.FORM_FIELD, photo);

        return submitProfilePhoto(formData);
      });

    const close = (): void => {
      if (!isPending) {
        showStep(PROFILE_PHOTO_STEP.CLOSED);
      }
    };

    return {
      choosePhoto,
      close,
      errorMessage,
      isPending,
      remove: () => run(deleteProfilePhoto),
      save,
      showStep,
      sourceUrl,
      step,
    };
  };
