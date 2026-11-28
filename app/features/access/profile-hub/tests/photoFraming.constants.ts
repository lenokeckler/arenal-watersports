import { PROFILE_PHOTO_CROP } from "../constants/ProfilePhotoCrop.constants";

const VIEWPORT = PROFILE_PHOTO_CROP.VIEWPORT_PX;
const WIDTH_TO_HEIGHT = 2;

export const LANDSCAPE_SIZE = {
  height: VIEWPORT,
  width: VIEWPORT * WIDTH_TO_HEIGHT,
} as const;

export const LANDSCAPE_SIDE_ROOM =
  (LANDSCAPE_SIZE.width - VIEWPORT) / 2;

export const CENTERED_PHOTO_CROP = {
  offset: { x: 0, y: 0 },
  zoom: PROFILE_PHOTO_CROP.MIN_ZOOM,
};

export const FAR_OFFSET = VIEWPORT * VIEWPORT;

export const DOUBLE_ZOOM =
  PROFILE_PHOTO_CROP.MIN_ZOOM * WIDTH_TO_HEIGHT;

export const POINTER_PAIR = [
  { x: 0, y: 0 },
  { x: 3, y: 4 },
];

export const POINTER_PAIR_GAP = 5;

export const SOURCE_SQUARE = {
  side: LANDSCAPE_SIZE.height,
  x: 0,
  y: 0,
};
