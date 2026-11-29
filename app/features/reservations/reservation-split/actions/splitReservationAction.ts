"use server";

import { revalidatePath } from "next/cache";
import { PATHS } from "@/app/constants";
import { reportServerError } from "@/app/services/observability";
import { assertReservationCalendarAccess } from "@/app/services/reservations/assertReservationCalendarAccess";
import { RESERVATION_SPLIT_ERROR } from "../constants/ReservationSplitError.constants";
import { RESERVATION_SPLIT_FEEDBACK_COPY } from "../constants/ReservationSplitFeedbackCopy.constants";
import type { ReservationSplitActionResult } from "../models/ReservationSplitActionResult.type";
import { splitReservation } from "../services/splitReservation";
import { isReservationSplitInput } from "../utils/isReservationSplitInput";
import { mapReservationSplitError } from "../utils/mapReservationSplitError";
import { validateReservationSplitInput } from "../utils/validateReservationSplitInput";

const buildSubmitFailure =
  (): ReservationSplitActionResult => ({
    ok: false,
    errors: { departures: [] },
    formError: RESERVATION_SPLIT_FEEDBACK_COPY.SUBMIT_ERROR,
  });

const resolveSplitFailure = (
  error: unknown,
  departureCount: number
): ReservationSplitActionResult => {
  const refusal = mapReservationSplitError(
    error,
    departureCount
  );

  if (refusal) {
    return refusal;
  }

  reportServerError(
    RESERVATION_SPLIT_ERROR.OPERATION.SPLIT,
    error
  );
  return buildSubmitFailure();
};

export const splitReservationAction = async (
  input: unknown
): Promise<ReservationSplitActionResult> => {
  if (!isReservationSplitInput(input)) {
    return buildSubmitFailure();
  }

  await assertReservationCalendarAccess();

  const errors = validateReservationSplitInput(input);

  if (errors) {
    return { ok: false, errors };
  }

  try {
    const departures = await splitReservation(input);
    revalidatePath(PATHS.RESERVATIONS.CALENDAR);
    return { ok: true, departures };
  } catch (error) {
    return resolveSplitFailure(
      error,
      input.departures.length
    );
  }
};
