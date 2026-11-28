import type { BoardLayoutColumns } from "@/app/constants";
import { boardLayoutActions } from "@/app/store";
import {
  useAppDispatch,
  useAppSelector,
} from "@/app/store/hooks";
import { persistBoardLayout } from "@/app/utils/board-layout/persistBoardLayout";
import type { BoardLayoutControlsViewModel } from "../models/BoardLayoutControlsViewModel.interface";

export const useBoardLayoutControlsViewModel =
  (): BoardLayoutControlsViewModel => {
    const dispatch = useAppDispatch();
    const { cards, columns, order } = useAppSelector(
      (state) => state.boardLayout
    );

    const handleColumnsChange = (
      nextColumns: BoardLayoutColumns
    ): void => {
      dispatch(boardLayoutActions.setColumns(nextColumns));
      persistBoardLayout({ columns: nextColumns, order });
    };

    return {
      columns,
      handleColumnsChange,
      hasCards: cards.length > 0,
    };
  };
