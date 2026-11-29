import type { WorkerListDisplayRow } from "./WorkerListDisplayRow.interface";

export interface WorkerListDetailsSheetProps {
  onClose: () => void;
  row: WorkerListDisplayRow;
}
