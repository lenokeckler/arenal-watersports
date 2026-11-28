import { CARD_GRID_SIZE } from "./constants/CardGrid.constants";
import type { CardGridSize } from "./models/CardGridSize.type";

export const resolveCardGridSize = (
  hasUniqueUnits: boolean
): CardGridSize =>
  hasUniqueUnits
    ? CARD_GRID_SIZE.FEATURED
    : CARD_GRID_SIZE.STANDARD;
