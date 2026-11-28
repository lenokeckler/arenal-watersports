import type { ReactNode } from "react";
import type { NullableUndefined } from "@/app/types";

export interface ProfilePhotoPickerProps {
  capture?: NullableUndefined<"user">;
  children: ReactNode;
  className: string;
  onChoose: (file: File) => void;
}
