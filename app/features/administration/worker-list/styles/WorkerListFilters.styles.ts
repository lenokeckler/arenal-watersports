import { LINK_ACTION_CLASS } from "@/app/components/link/styles/Link.styles";

export const WORKER_LIST_FILTERS_FORM_CLASS =
  "grid grid-cols-2 items-end gap-sm rounded-2xl border border-outline-variant bg-surface-container p-sm lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]";

export const WORKER_LIST_FILTERS_QUERY_CLASS =
  "col-span-2 min-w-0 lg:col-span-1";

export const WORKER_LIST_FILTERS_TOGGLE_CLASS =
  "col-span-2 min-h-11 rounded-lg border border-outline px-md text-button font-semibold text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden";

const WORKER_LIST_FILTERS_FIELD_CLASS = "min-w-0";

const WORKER_LIST_FILTERS_CLOSED_FIELD_CLASS = `${WORKER_LIST_FILTERS_FIELD_CLASS} hidden md:block`;

export const resolveWorkerListFilterFieldClass = (
  isOpen: boolean
): string =>
  isOpen
    ? WORKER_LIST_FILTERS_FIELD_CLASS
    : WORKER_LIST_FILTERS_CLOSED_FIELD_CLASS;

export const WORKER_LIST_FILTERS_SELECT_SIZE_CLASS = "h-14";

export const WORKER_LIST_FILTERS_SUBMIT_CLASS =
  "col-span-2 flex items-stretch gap-sm [&>*:first-child]:flex-1 lg:col-span-1";

export const WORKER_LIST_FILTERS_CLEAR_CLASS = `${LINK_ACTION_CLASS} mt-sm`;
