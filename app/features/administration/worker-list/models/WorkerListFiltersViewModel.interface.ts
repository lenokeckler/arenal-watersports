import type { WorkerListSearch } from "@/app/services/worker-list/models/WorkerListSearch.interface";
import type { WorkerListFiltersFieldChange } from "./WorkerListFiltersFieldChange.interface";

export interface WorkerListFiltersViewModel {
  handleToggleFilters: () => void;
  hasCriteria: boolean;
  isFiltersOpen: boolean;
  handleChange: (
    event: WorkerListFiltersFieldChange
  ) => void;
  values: WorkerListSearch;
}
