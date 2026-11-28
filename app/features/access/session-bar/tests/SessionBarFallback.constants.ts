import { PATHS, SUPABASE_WORK_AREA } from "@/app/constants";
import type { WorkModeOverview } from "@/app/services/work-mode/models/WorkModeOverview.interface";

export const OPERATIONS_MODE_OVERVIEW: WorkModeOverview = {
  areas: [
    SUPABASE_WORK_AREA.OPERATIONS,
    SUPABASE_WORK_AREA.RESERVATIONS,
  ],
  current: SUPABASE_WORK_AREA.OPERATIONS,
};

export const NO_MODE_OVERVIEW: WorkModeOverview = {
  ...OPERATIONS_MODE_OVERVIEW,
  current: null,
};

export const SCREENS_WITHOUT_MENU = [
  {
    overview: OPERATIONS_MODE_OVERVIEW,
    pathname: PATHS.MODE,
  },
  { overview: NO_MODE_OVERVIEW, pathname: PATHS.HOME },
  { overview: null, pathname: PATHS.HOME },
];

export const SCREEN_WITH_MENU_PATHNAME = PATHS.BOARD;
