import type { ReactNode } from "react";
import type { ActionSheetPlacement } from "./ActionSheetPlacement.type";

export interface ActionSheetProps {
  children: ReactNode;
  onClose: () => void;
  placement?: ActionSheetPlacement;
  title: string;
}
