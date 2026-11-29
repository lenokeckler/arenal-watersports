import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PAGINATION, PATHS } from "@/app/constants";
import { buildWorkerAreasPath } from "@/app/utils/worker-areas/buildWorkerAreasPath";
import {
  WORKER_LIST_COLUMNS,
  WORKER_LIST_COPY,
} from "../constants/WorkerListCopy.constants";
import WorkerListView from "../WorkerListView";
import { resolveWorkerListPageHref } from "../utils/resolveWorkerListPageHref";
import {
  WORKER_LIST_TEST_DISPLAY_ROW,
  WORKER_LIST_TEST_PAGE,
  WORKER_LIST_TEST_SEARCH,
  WORKER_LIST_TEST_UNFILTERED_SEARCH,
} from "./WorkerList.constants";
import { createWorkerListViewPage } from "./WorkerListView.page";

describe("WorkerListView", () => {
  it("shows the required columns and external guide details", () => {
    render(
      <WorkerListView
        page={WORKER_LIST_TEST_PAGE}
        rows={[WORKER_LIST_TEST_DISPLAY_ROW]}
        search={WORKER_LIST_TEST_SEARCH}
      />
    );
    const workerListPage = createWorkerListViewPage();

    expect(workerListPage.getColumnHeaders()).toEqual(
      WORKER_LIST_COLUMNS
    );
    expect(
      workerListPage.getTextOccurrences(
        WORKER_LIST_TEST_DISPLAY_ROW.fullName
      )
    ).toHaveLength(
      PAGINATION.ONE_PAGE + PAGINATION.ONE_PAGE
    );
    expect(
      workerListPage.getTextOccurrences(
        WORKER_LIST_TEST_DISPLAY_ROW.status
      )
    ).toHaveLength(PAGINATION.ONE_PAGE);
    expect(
      workerListPage.getCard(
        WORKER_LIST_TEST_DISPLAY_ROW.fullName
      )
    ).toHaveTextContent(
      WORKER_LIST_TEST_DISPLAY_ROW.status
    );
    expect(
      workerListPage.getNextPageLink()
    ).toHaveAttribute(
      "href",
      resolveWorkerListPageHref(
        PAGINATION.ONE_PAGE,
        WORKER_LIST_TEST_SEARCH
      )
    );
  });

  it("shows an explicit empty state for a valid empty page", () => {
    render(
      <WorkerListView
        page={{
          ...WORKER_LIST_TEST_PAGE,
          items: [],
          pageCount: PAGINATION.ONE_PAGE,
          totalCount: PAGINATION.ZERO_RESULTS,
        }}
        rows={[]}
        search={WORKER_LIST_TEST_SEARCH}
      />
    );

    expect(
      createWorkerListViewPage().getEmptyState()
    ).toHaveTextContent(WORKER_LIST_COPY.EMPTY);
  });

  it("links each worker to their account", () => {
    render(
      <WorkerListView
        page={WORKER_LIST_TEST_PAGE}
        rows={[WORKER_LIST_TEST_DISPLAY_ROW]}
        search={WORKER_LIST_TEST_SEARCH}
      />
    );

    for (const link of createWorkerListViewPage().getLinks(
      WORKER_LIST_TEST_DISPLAY_ROW.fullName
    )) {
      expect(link).toHaveAttribute(
        "href",
        buildWorkerAreasPath(
          WORKER_LIST_TEST_DISPLAY_ROW.username
        )
      );
    }
  });

  it("offers registration and the report, and nothing to clear yet", () => {
    render(
      <WorkerListView
        page={WORKER_LIST_TEST_PAGE}
        rows={[WORKER_LIST_TEST_DISPLAY_ROW]}
        search={WORKER_LIST_TEST_UNFILTERED_SEARCH}
      />
    );
    const workerListPage = createWorkerListViewPage();

    expect(
      workerListPage.getLink(
        WORKER_LIST_COPY.REGISTER_WORKER
      )
    ).toHaveAttribute(
      "href",
      PATHS.ADMINISTRATION.WORKERS_NEW
    );
    expect(
      workerListPage.getLink(
        WORKER_LIST_COPY.RESERVATIONS_REPORT
      )
    ).toHaveAttribute(
      "href",
      PATHS.ADMINISTRATION.RESERVATIONS_BY_WORKER
    );
    expect(
      workerListPage.queryLink(
        WORKER_LIST_COPY.FILTER_CLEAR
      )
    ).toBeNull();
  });

  it("keeps the searched text in the box and offers to clear it", () => {
    render(
      <WorkerListView
        page={WORKER_LIST_TEST_PAGE}
        rows={[WORKER_LIST_TEST_DISPLAY_ROW]}
        search={{
          ...WORKER_LIST_TEST_UNFILTERED_SEARCH,
          query: "celso",
        }}
      />
    );
    const workerListPage = createWorkerListViewPage();

    expect(workerListPage.getSearchInput()).toHaveValue(
      "celso"
    );
    expect(
      workerListPage.getLink(WORKER_LIST_COPY.FILTER_CLEAR)
    ).toHaveAttribute("href", PATHS.ADMINISTRATION.WORKERS);
  });
});
