import { KEYBOARD } from "@/app/constants";
import type { PhotoPoint } from "../models/PhotoPoint.interface";
import { PROFILE_PHOTO_CROP } from "./ProfilePhotoCrop.constants";

const STEP = PROFILE_PHOTO_CROP.KEYBOARD_STEP_PX;

export const PROFILE_PHOTO_ARROW_MOVE: Record<
  string,
  PhotoPoint
> = {
  [KEYBOARD.ARROW_DOWN]: { x: 0, y: STEP },
  [KEYBOARD.ARROW_LEFT]: { x: -STEP, y: 0 },
  [KEYBOARD.ARROW_RIGHT]: { x: STEP, y: 0 },
  [KEYBOARD.ARROW_UP]: { x: 0, y: -STEP },
};
