"use client";

import { usePathname } from "next/navigation";
import type { WorkModeOverview } from "@/app/services/work-mode/models/WorkModeOverview.interface";
import type { NullableRef } from "@/app/types";
import { shouldShowSystemNavigation } from "@/app/utils/work-mode/shouldShowSystemNavigation";
import type { SessionBarFallbackViewModel } from "../models/SessionBarFallbackViewModel.interface";

export const useSessionBarFallbackViewModel = (
  overview: NullableRef<WorkModeOverview>
): SessionBarFallbackViewModel => {
  const pathname = usePathname();

  return {
    isMenuAvailable: shouldShowSystemNavigation(
      overview,
      pathname
    ),
  };
};
