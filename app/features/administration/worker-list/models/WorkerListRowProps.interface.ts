import type { WorkerListDisplayRow } from "./WorkerListDisplayRow.interface";

export interface WorkerListRowProps {
  onOpenDetails: (workerId: string) => void;
  row: WorkerListDisplayRow;
}
