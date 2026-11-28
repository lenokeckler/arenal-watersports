"use client";

import { useRef } from "react";
import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import { PROFILE_PHOTO } from "@/app/constants/profile-photo/ProfilePhoto.constants";
import { BUTTON_TYPES, STRING } from "@/app/constants";
import type { ProfilePhotoPickerProps } from "../models/ProfilePhotoPickerProps.interface";
import { PROFILE_PHOTO_INPUT_CLASS } from "../styles/ProfilePhoto.styles";

const ProfilePhotoPicker = ({
  capture,
  children,
  className,
  onChoose,
}: ProfilePhotoPickerProps): React.JSX.Element => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <Button
        type={BUTTON_TYPES.BUTTON}
        variant={BUTTON.BASE}
        className={className}
        onClick={() => inputRef.current?.click()}
      >
        {children}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={PROFILE_PHOTO.ACCEPTED_TYPES}
        capture={capture}
        className={PROFILE_PHOTO_INPUT_CLASS}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = STRING.Empty;

          if (file) {
            onChoose(file);
          }
        }}
      />
    </>
  );
};

export default ProfilePhotoPicker;
