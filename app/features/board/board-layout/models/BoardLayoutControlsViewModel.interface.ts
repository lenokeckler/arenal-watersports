import type { BoardLayoutColumns } from "@/app/constants";
import type { NullableRef } from "@/app/types";

export interface BoardLayoutControlsViewModel {
  columns: NullableRef<BoardLayoutColumns>;
  handleColumnsChange: (
    columns: BoardLayoutColumns
  ) => void;
  hasCards: boolean;
}
