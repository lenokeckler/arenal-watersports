import { WORK_AREA_LABEL } from "@/app/constants";
import type { WorkArea } from "@/app/types";
import { SYSTEM_NAVIGATION_COPY } from "../constants/SystemNavigationCopy.constants";
import {
  SYSTEM_NAVIGATION_CHANGE_MODE_DESTINATION,
  SYSTEM_NAVIGATION_MENU_SECTIONS,
  SYSTEM_NAVIGATION_PROFILE_DESTINATION,
} from "../constants/SystemNavigationMenuSections.constants";
import type { SystemNavigationMenuDestination } from "../models/SystemNavigationMenuDestination.interface";
import type { SystemNavigationMenuSection } from "../models/SystemNavigationMenuSection.interface";

const buildChangeModeDestination = (
  area: WorkArea
): SystemNavigationMenuDestination => ({
  ...SYSTEM_NAVIGATION_CHANGE_MODE_DESTINATION,
  description: SYSTEM_NAVIGATION_COPY.CURRENT_MODE(
    WORK_AREA_LABEL[area]
  ),
});

const buildAccountSection = (
  area: WorkArea,
  canChangeMode: boolean
): SystemNavigationMenuSection => ({
  label: SYSTEM_NAVIGATION_COPY.ACCOUNT_SECTION,
  destinations: canChangeMode
    ? [
        SYSTEM_NAVIGATION_PROFILE_DESTINATION,
        buildChangeModeDestination(area),
      ]
    : [SYSTEM_NAVIGATION_PROFILE_DESTINATION],
});

export const buildSystemNavigationMenuSections = (
  area: WorkArea,
  canChangeMode: boolean
): readonly SystemNavigationMenuSection[] => [
  ...SYSTEM_NAVIGATION_MENU_SECTIONS[area],
  buildAccountSection(area, canChangeMode),
];
