import {
  WORKER_AREA_INTENT,
  type GrantableWorkerMark,
} from "@/app/constants";
import type { WorkerAreasOverview } from "@/app/services/worker-areas/models/WorkerAreasOverview.interface";
import type { WorkerMarkStatus } from "../models/WorkerMarkStatus.interface";

export const resolveWorkerMarkStatus = (
  { marks }: WorkerAreasOverview,
  mark: GrantableWorkerMark
): WorkerMarkStatus => ({
  intent: marks.includes(mark)
    ? WORKER_AREA_INTENT.REVOKE
    : WORKER_AREA_INTENT.GRANT,
});
