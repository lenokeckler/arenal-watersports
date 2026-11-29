import {
  STRING,
  WORKER_LIST_QUERY,
  WORKER_LIST_SEARCH_PATTERN,
} from "@/app/constants";
import { escapeLikePattern } from "@/app/utils/like-pattern/escapeLikePattern";

export const buildWorkerSearchFilter = (
  text: string
): string => {
  const literal = text.replace(
    WORKER_LIST_SEARCH_PATTERN.ANY_ALIAS,
    STRING.Empty
  );
  const value = JSON.stringify(
    `%${escapeLikePattern(literal)}%`
  );

  return WORKER_LIST_QUERY.SEARCH_COLUMNS.map(
    (column) =>
      `${column}.${WORKER_LIST_QUERY.OPERATOR.CONTAINS}.${value}`
  ).join(STRING.COMMA);
};
