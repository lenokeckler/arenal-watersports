import type { WorkModeOverview } from "@/app/services/work-mode/models/WorkModeOverview.interface";
import type { NullableRef } from "@/app/types";

export interface SessionBarFallbackProps {
  overview: NullableRef<WorkModeOverview>;
}
