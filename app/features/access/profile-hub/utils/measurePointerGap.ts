import type { PhotoPoint } from "../models/PhotoPoint.interface";

export const measurePointerGap = ([
  first,
  second,
]: PhotoPoint[]): number =>
  Math.hypot(first.x - second.x, first.y - second.y);
