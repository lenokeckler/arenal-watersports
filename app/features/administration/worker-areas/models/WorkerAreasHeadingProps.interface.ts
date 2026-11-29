import type { WorkerAreasOverview } from "@/app/services/worker-areas/models/WorkerAreasOverview.interface";
import type { NullableRef } from "@/app/types";

export interface WorkerAreasHeadingProps {
  overview: NullableRef<WorkerAreasOverview>;
}
