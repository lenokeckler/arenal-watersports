import { describe, expect, it } from "vitest";
import { measurePointerGap } from "../utils/measurePointerGap";
import {
  POINTER_PAIR,
  POINTER_PAIR_GAP,
} from "./photoFraming.constants";

describe("measurePointerGap", () => {
  it("measures the distance between two fingers", () => {
    expect(measurePointerGap(POINTER_PAIR)).toBe(
      POINTER_PAIR_GAP
    );
  });
});
