import { screen } from "@testing-library/react";
import { LIST_PAGINATION_COPY } from "@/app/components/list-pagination/constants/ListPaginationCopy.constants";
import { ARIA_ROLE, STRING } from "@/app/constants";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";

export const createWorkerListViewPage = () => ({
  getCard: (fullName: string) =>
    screen.getByRole(ARIA_ROLE.ARTICLE, { name: fullName }),
  getColumnHeaders: () =>
    screen
      .getAllByRole(ARIA_ROLE.COLUMNHEADER)
      .map(
        (columnHeader) =>
          columnHeader.textContent ?? STRING.Empty
      ),
  getEmptyState: () => screen.getByRole(ARIA_ROLE.STATUS),
  getLink: (name: string) =>
    screen.getByRole(ARIA_ROLE.LINK, { name }),
  getLinks: (name: string) =>
    screen.getAllByRole(ARIA_ROLE.LINK, { name }),
  getSearchInput: () =>
    screen.getByLabelText(WORKER_LIST_COPY.SEARCH_LABEL, {
      exact: false,
    }),
  queryLink: (name: string) =>
    screen.queryByRole(ARIA_ROLE.LINK, { name }),
  getNextPageLink: () =>
    screen.getByRole(ARIA_ROLE.LINK, {
      name: LIST_PAGINATION_COPY.NEXT,
    }),
  getTextOccurrences: (text: string) =>
    screen.getAllByText(text, { exact: true }),
  getTitle: (title: string) =>
    screen.getByRole(ARIA_ROLE.HEADING, { name: title }),
});
