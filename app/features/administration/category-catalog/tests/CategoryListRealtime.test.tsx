import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { render, within } from "@testing-library/react";
import { useRealtimeRefresh } from "@/app/components/realtime/hooks/useRealtimeRefresh";
import CategoryListRealtime from "../components/CategoryListRealtime";
import { CATEGORY_LIST_REALTIME_COPY } from "../constants/CategoryListRealtimeCopy.constants";
import { createCategoryListRealtimePage } from "./CategoryListRealtime.page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

vi.mock(
  "@/app/components/realtime/hooks/useRealtimeRefresh",
  () => ({ useRealtimeRefresh: vi.fn() })
);

describe("CategoryListRealtime", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows nothing while live updates are connected", () => {
    vi.mocked(useRealtimeRefresh).mockReturnValue(false);
    render(<CategoryListRealtime />);

    expect(
      createCategoryListRealtimePage().queryNotice()
    ).not.toBeInTheDocument();
  });

  it("warns that the list may be stale when live updates are down", () => {
    vi.mocked(useRealtimeRefresh).mockReturnValue(true);
    render(<CategoryListRealtime />);
    const notice =
      createCategoryListRealtimePage().getNotice();

    expect(
      within(notice).getByText(
        CATEGORY_LIST_REALTIME_COPY.LIVE_UPDATES_LOST_TITLE
      )
    ).toBeInTheDocument();
    expect(
      within(notice).getByText(
        CATEGORY_LIST_REALTIME_COPY.LIVE_UPDATES_LOST_BODY
      )
    ).toBeInTheDocument();
  });
});
