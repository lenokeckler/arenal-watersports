import type { NullableRef } from "@/app/types";

export interface SystemNavigationMenuIdentity {
  fullName: string;
  photoUrl: NullableRef<string>;
  role: string;
  username: string;
}
