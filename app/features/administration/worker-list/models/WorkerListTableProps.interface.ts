import type { WorkerListDisplayRow } from "./WorkerListDisplayRow.interface";

export interface WorkerListTableProps {
  onOpenDetails: (workerId: string) => void;
  rows: readonly WorkerListDisplayRow[];
}
