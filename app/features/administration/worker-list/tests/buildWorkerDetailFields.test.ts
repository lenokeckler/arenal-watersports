import { describe, expect, it } from "vitest";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import { buildWorkerDetailFields } from "../utils/buildWorkerDetailFields";
import { WORKER_LIST_TEST_DISPLAY_ROW } from "./WorkerList.constants";

const getLabels = (
  fields: ReturnType<typeof buildWorkerDetailFields>
) => fields.map(({ label }) => label);

describe("buildWorkerDetailFields", () => {
  it("says only role and status when there is nothing extra", () => {
    expect(
      getLabels(
        buildWorkerDetailFields({
          ...WORKER_LIST_TEST_DISPLAY_ROW,
          additionalAreas: WORKER_LIST_COPY.EMPTY_VALUE,
          expiresAt: WORKER_LIST_COPY.NO_EXPIRY,
          marks: WORKER_LIST_COPY.EMPTY_VALUE,
        })
      )
    ).toEqual([
      WORKER_LIST_COPY.COLUMNS.BASE_ROLE,
      WORKER_LIST_COPY.COLUMNS.STATUS,
    ]);
  });

  it("adds extra areas, marks and expiry when they exist", () => {
    expect(
      getLabels(
        buildWorkerDetailFields(
          WORKER_LIST_TEST_DISPLAY_ROW
        )
      )
    ).toEqual([
      WORKER_LIST_COPY.COLUMNS.BASE_ROLE,
      WORKER_LIST_COPY.COLUMNS.STATUS,
      WORKER_LIST_COPY.COLUMNS.ADDITIONAL_AREAS,
      WORKER_LIST_COPY.COLUMNS.MARKS,
      WORKER_LIST_COPY.COLUMNS.EXPIRY_DATE,
    ]);
  });
});
