import type { NullableUndefined } from "@/app/types";
import type { WorkerListDisplayRow } from "./WorkerListDisplayRow.interface";

export interface WorkerListRecordsViewModel {
  detailsRow: NullableUndefined<WorkerListDisplayRow>;
  handleCloseDetails: () => void;
  handleOpenDetails: (workerId: string) => void;
}
