import type { NullableRef } from "@/app/types";

export interface ProfileIdentity {
  areas: string[];
  fullName: string;
  marks: string[];
  photoUrl: NullableRef<string>;
  role: string;
  username: string;
}
