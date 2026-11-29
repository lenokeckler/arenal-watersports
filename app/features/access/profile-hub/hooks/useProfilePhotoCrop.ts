import { useRef, useState } from "react";
import type { NullableRef } from "@/app/types";
import { PROFILE_PHOTO_ARROW_MOVE } from "../constants/ProfilePhotoArrowMove.constants";
import { PROFILE_PHOTO_CENTERED_CROP } from "../constants/ProfilePhotoCenteredCrop.constants";
import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";
import type { PhotoCrop } from "../models/PhotoCrop.interface";
import type { PhotoPoint } from "../models/PhotoPoint.interface";
import type { PhotoSize } from "../models/PhotoSize.interface";
import type {
  PhotoKeyboardEvent,
  PhotoLoadEvent,
  PhotoPointerEvent,
} from "../models/ProfilePhotoGestureEvents.type";
import { clampPhotoCrop } from "../utils/clampPhotoCrop";
import { measurePointerGap } from "../utils/measurePointerGap";

export const useProfilePhotoCrop = () => {
  const imageRef =
    useRef<NullableRef<HTMLImageElement>>(null);
  const pointers = useRef(new Map<number, PhotoPoint>());
  const [size, setSize] =
    useState<NullableRef<PhotoSize>>(null);
  const [crop, setCrop] = useState(
    PROFILE_PHOTO_CENTERED_CROP
  );

  const update = (
    change: (current: PhotoCrop) => PhotoCrop
  ): void => {
    if (size) {
      setCrop((current) =>
        clampPhotoCrop(size, change(current))
      );
    }
  };

  const moveBy = ({ x, y }: PhotoPoint): void =>
    update(({ offset, zoom }) => ({
      offset: { x: offset.x + x, y: offset.y + y },
      zoom,
    }));

  const handleImageLoad = ({
    currentTarget,
  }: PhotoLoadEvent): void => {
    imageRef.current = currentTarget;
    setSize({
      height: currentTarget.naturalHeight,
      width: currentTarget.naturalWidth,
    });
    setCrop(PROFILE_PHOTO_CENTERED_CROP);
  };

  const handlePointerDown = (
    event: PhotoPointerEvent
  ): void => {
    event.currentTarget.setPointerCapture?.(
      event.pointerId
    );
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handlePointerMove = (
    event: PhotoPointerEvent
  ): void => {
    const previous = pointers.current.get(event.pointerId);

    if (!previous) {
      return;
    }

    const next = { x: event.clientX, y: event.clientY };
    const before = [...pointers.current.values()];
    pointers.current.set(event.pointerId, next);
    const after = [...pointers.current.values()];

    if (after.length < PROFILE_PHOTO_CROP.PINCH_POINTERS) {
      moveBy({
        x: next.x - previous.x,
        y: next.y - previous.y,
      });
      return;
    }

    const previousGap = measurePointerGap(before);

    if (previousGap > 0) {
      const ratio = measurePointerGap(after) / previousGap;
      update(({ offset, zoom }) => ({
        offset,
        zoom: zoom * ratio,
      }));
    }
  };

  const handlePointerEnd = (
    event: PhotoPointerEvent
  ): void => {
    pointers.current.delete(event.pointerId);
  };

  const handleKeyDown = (
    event: PhotoKeyboardEvent
  ): void => {
    const step = PROFILE_PHOTO_ARROW_MOVE[event.key];

    if (step) {
      event.preventDefault();
      moveBy(step);
    }
  };

  const changeZoom = (zoom: number): void =>
    update(({ offset }) => ({ offset, zoom }));

  return {
    changeZoom,
    crop,
    handleImageLoad,
    handleKeyDown,
    handlePointerDown,
    handlePointerEnd,
    handlePointerMove,
    imageRef,
    size,
  };
};
