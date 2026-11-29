import { LINK_ACTION_CLASS } from "@/app/components/link/styles/Link.styles";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";

export const WORKER_LIST_CONTENT_CLASS =
  "mx-auto flex w-full max-w-4xl flex-col gap-md px-md py-md pb-xl";

export const WORKER_LIST_RECORDS_CLASS =
  "flex flex-col gap-sm";

export const WORKER_LIST_EMPTY_CLASS =
  "rounded-2xl border border-outline-variant bg-surface-container p-md text-body-base text-on-surface-variant";

export const WORKER_LIST_CARDS_CLASS =
  "grid grid-cols-1 gap-sm lg:grid-cols-2 xl:hidden";

export const WORKER_LIST_CARD_CLASS =
  "relative flex items-center justify-between gap-sm rounded-2xl border border-outline-variant bg-surface-container p-sm focus-within:border-primary hover:border-primary/60";

export const WORKER_LIST_CARD_IDENTITY_CLASS =
  "flex min-w-0 flex-col";

export const WORKER_LIST_CARD_NAME_CLASS =
  "break-words text-title-sm font-semibold text-on-surface";

export const WORKER_LIST_CARD_USERNAME_CLASS =
  "break-all font-mono text-label-mono text-on-surface-variant";

export const WORKER_LIST_CARD_FIELD_CLASS =
  "flex min-w-0 flex-col break-words";

export const WORKER_LIST_CARD_LABEL_CLASS =
  "font-mono text-label-mono text-on-surface-variant";

export const WORKER_LIST_CARD_VALUE_CLASS =
  "break-words text-body-base text-on-surface";

export const WORKER_LIST_TABLE_WRAPPER_CLASS =
  "hidden overflow-x-auto rounded-2xl border border-outline-variant bg-surface-container xl:block";

export const WORKER_LIST_TABLE_CLASS =
  "w-full table-fixed border-collapse text-left";

export const WORKER_LIST_TABLE_CAPTION_CLASS = "sr-only";

export const WORKER_LIST_TABLE_HEADER_CLASS =
  "border-b border-outline-variant px-sm py-md font-mono text-label-mono text-on-surface-variant";

export const WORKER_LIST_TABLE_CELL_CLASS =
  "break-words border-b border-outline-variant px-sm py-xs align-middle text-body-base text-on-surface";

export const WORKER_LIST_TABLE_CENTER_CELL_CLASS = `${WORKER_LIST_TABLE_CELL_CLASS} text-center`;

export const WORKER_LIST_PAGINATION_CLASS =
  "flex flex-wrap items-center justify-between gap-sm";

export const WORKER_LIST_PAGE_LINK_CLASS =
  "inline-flex min-h-12 items-center justify-center rounded-lg border border-outline px-md text-button font-semibold text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const WORKER_LIST_CARD_LINK_CLASS =
  "text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const WORKER_LIST_TABLE_LINK_CLASS =
  "inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const WORKER_LIST_ACTIONS_CLASS =
  "grid grid-cols-2 gap-sm sm:flex sm:justify-end";

export const WORKER_LIST_REGISTER_LINK_CLASS =
  "inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-md text-center text-button font-semibold text-on-primary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const WORKER_LIST_REPORT_LINK_CLASS = `${LINK_ACTION_CLASS} text-center`;

export const WORKER_LIST_DETAILS_BUTTON_CLASS =
  "relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-outline px-sm text-button font-semibold text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const WORKER_LIST_TABLE_ACTION_CELL_CLASS =
  "border-b border-outline-variant px-sm py-xs text-center align-middle";

export const WORKER_LIST_DETAILS_CLASS =
  "flex flex-col gap-md";

const WORKER_LIST_COLUMN_HEADER_CLASS: Record<
  string,
  string
> = {
  [WORKER_LIST_COPY.COLUMNS.FULL_NAME]: "w-2/5 text-left",
  [WORKER_LIST_COPY.COLUMNS.BASE_ROLE]: "w-1/4 text-center",
  [WORKER_LIST_COPY.COLUMNS.STATUS]: "w-1/5 text-center",
  [WORKER_LIST_COPY.COLUMNS.DETAILS]: "text-center",
};

export const resolveWorkerListHeaderClass = (
  column: string
): string =>
  `${WORKER_LIST_TABLE_HEADER_CLASS} ${WORKER_LIST_COLUMN_HEADER_CLASS[column]}`;

export const resolveWorkerListHeaderLabelClass = (
  column: string
): string =>
  column === WORKER_LIST_COPY.COLUMNS.DETAILS
    ? "sr-only"
    : "";
