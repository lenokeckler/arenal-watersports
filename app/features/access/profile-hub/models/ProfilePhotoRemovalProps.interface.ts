import type { NullableRef } from "@/app/types";

export interface ProfilePhotoRemovalProps {
  errorMessage: NullableRef<string>;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}
