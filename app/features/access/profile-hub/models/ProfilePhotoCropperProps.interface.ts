import type { NullableRef } from "@/app/types";

export interface ProfilePhotoCropperProps {
  errorMessage: NullableRef<string>;
  isPending: boolean;
  onCancel: () => void;
  onSave: (photo: NullableRef<File>) => Promise<void>;
  sourceUrl: string;
}
