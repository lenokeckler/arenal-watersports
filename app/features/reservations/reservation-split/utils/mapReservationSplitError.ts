import { RESERVATION_SPLIT_ERROR } from "../constants/ReservationSplitError.constants";
import { RESERVATION_SPLIT_FEEDBACK_COPY } from "../constants/ReservationSplitFeedbackCopy.constants";
import type { ReservationSplitActionResult } from "../models/ReservationSplitActionResult.type";
import type { Nullable } from "@/app/types";

export const mapReservationSplitError = (
  error: unknown,
  departureCount: number
): Nullable<ReservationSplitActionResult> => {
  if (!(error instanceof Error)) {
    return null;
  }

  if (
    error.message.includes(
      RESERVATION_SPLIT_ERROR.INVALID_TIME_MESSAGE
    )
  ) {
    return {
      ok: false,
      errors: {
        departures: Array.from(
          { length: departureCount },
          () => ({
            time: RESERVATION_SPLIT_FEEDBACK_COPY.TIME_INVALID,
          })
        ),
      },
    };
  }

  const match =
    RESERVATION_SPLIT_ERROR.FORM_ERROR_LOOKUP.find(
      ({ message }) => error.message.includes(message)
    );

  if (!match) {
    return null;
  }

  return {
    ok: false,
    errors: { departures: [] },
    formError: match.formError,
  };
};
