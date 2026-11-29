import type { MaterialIconName } from "@/app/components/icons/material-icon/models/MaterialIconName.type";

export interface SystemNavigationMenuDestination {
  label: string;
  description?: string;
  href: string;
  icon: MaterialIconName;
}
