"use client";

import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import Image from "@/app/components/image/Image";
import InlineText from "@/app/components/text/InlineText";
import Label from "@/app/components/text/Label";
import Text from "@/app/components/text/Text";
import {
  ARIA_ROLE,
  BUTTON_TYPES,
  STRING,
} from "@/app/constants";
import { PROFILE_PHOTO_COPY } from "../constants/ProfilePhotoCopy.constants";
import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import { useProfilePhotoCropperViewModel } from "../hooks/useProfilePhotoCropperViewModel";
import type { ProfilePhotoCropperProps } from "../models/ProfilePhotoCropperProps.interface";
import {
  PROFILE_PHOTO_ACTIONS_CLASS,
  PROFILE_PHOTO_ERROR_CLASS,
  PROFILE_PHOTO_HINT_CLASS,
  PROFILE_PHOTO_PRIMARY_CLASS,
  PROFILE_PHOTO_RANGE_CLASS,
  PROFILE_PHOTO_SECONDARY_CLASS,
  PROFILE_PHOTO_STACK_CLASS,
  PROFILE_PHOTO_VIEWPORT_CLASS,
  PROFILE_PHOTO_ZOOM_CLASS,
} from "../styles/ProfilePhoto.styles";

const ProfilePhotoCropper = (
  props: ProfilePhotoCropperProps
): React.JSX.Element => {
  const cropper = useProfilePhotoCropperViewModel(props);

  return (
    <div className={PROFILE_PHOTO_STACK_CLASS}>
      <div
        role={ARIA_ROLE.GROUP}
        aria-label={PROFILE_PHOTO_COPY.CROP_LABEL}
        tabIndex={0}
        className={PROFILE_PHOTO_VIEWPORT_CLASS}
        onKeyDown={cropper.handleKeyDown}
        onPointerCancel={cropper.handlePointerEnd}
        onPointerDown={cropper.handlePointerDown}
        onPointerMove={cropper.handlePointerMove}
        onPointerUp={cropper.handlePointerEnd}
      >
        <Image
          src={props.sourceUrl}
          alt={STRING.Empty}
          width={PROFILE_PHOTO_CROP.VIEWPORT_PX}
          height={PROFILE_PHOTO_CROP.VIEWPORT_PX}
          unoptimized
          draggable={false}
          className={cropper.previewClassName}
          style={cropper.previewStyle}
          onLoad={cropper.handleImageLoad}
          onError={cropper.handleImageError}
        />
      </div>
      <Text className={PROFILE_PHOTO_HINT_CLASS}>
        {PROFILE_PHOTO_COPY.CROP_HINT}
      </Text>
      <Label className={PROFILE_PHOTO_ZOOM_CLASS}>
        <InlineText>{PROFILE_PHOTO_COPY.ZOOM}</InlineText>
        <input
          type="range"
          min={PROFILE_PHOTO_CROP.MIN_ZOOM}
          max={PROFILE_PHOTO_CROP.MAX_ZOOM}
          step={PROFILE_PHOTO_CROP.ZOOM_STEP}
          value={cropper.zoom}
          className={PROFILE_PHOTO_RANGE_CLASS}
          onChange={(event) =>
            cropper.changeZoom(Number(event.target.value))
          }
        />
      </Label>
      {cropper.errorMessage && (
        <Text
          role={ARIA_ROLE.ALERT}
          className={PROFILE_PHOTO_ERROR_CLASS}
        >
          {cropper.errorMessage}
        </Text>
      )}
      <div className={PROFILE_PHOTO_ACTIONS_CLASS}>
        <Button
          type={BUTTON_TYPES.BUTTON}
          variant={BUTTON.BASE}
          className={PROFILE_PHOTO_SECONDARY_CLASS}
          disabled={props.isPending}
          onClick={props.onCancel}
        >
          {PROFILE_PHOTO_COPY.CANCEL_CROP}
        </Button>
        <Button
          type={BUTTON_TYPES.BUTTON}
          variant={BUTTON.BASE}
          className={PROFILE_PHOTO_PRIMARY_CLASS}
          disabled={!cropper.canSave}
          onClick={cropper.handleSave}
        >
          {cropper.saveLabel}
        </Button>
      </div>
    </div>
  );
};

export default ProfilePhotoCropper;
