import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import type { WorkerListCardEntry } from "../models/WorkerListCardEntry.interface";
import type { WorkerListDisplayRow } from "../models/WorkerListDisplayRow.interface";

const EMPTY_DETAIL_VALUES: readonly string[] = [
  WORKER_LIST_COPY.EMPTY_VALUE,
  WORKER_LIST_COPY.NO_EXPIRY,
];

export const buildWorkerDetailFields = (
  row: WorkerListDisplayRow
): WorkerListCardEntry[] =>
  [
    {
      label: WORKER_LIST_COPY.COLUMNS.BASE_ROLE,
      value: row.baseRole,
    },
    {
      label: WORKER_LIST_COPY.COLUMNS.STATUS,
      value: row.status,
    },
    {
      label: WORKER_LIST_COPY.COLUMNS.ADDITIONAL_AREAS,
      value: row.additionalAreas,
    },
    {
      label: WORKER_LIST_COPY.COLUMNS.MARKS,
      value: row.marks,
    },
    {
      label: WORKER_LIST_COPY.COLUMNS.EXPIRY_DATE,
      value: row.expiresAt,
    },
  ].filter(
    ({ value }) => !EMPTY_DETAIL_VALUES.includes(value)
  );
