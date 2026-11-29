import { act, renderHook } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { REALTIME } from "@/app/components/realtime/constants/Realtime.constants";
import { createRealtimeHarness } from "@/app/components/realtime/tests/RealtimeHarness";
import { CATEGORY_LIST_REALTIME } from "../constants/CategoryListRealtime.constants";
import { useCategoryListRealtimeViewModel } from "../hooks/useCategoryListRealtimeViewModel";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));

vi.mock("@/app/services/supabase/client", () => ({
  createBrowserSupabaseClient: vi.fn(),
}));

describe("useCategoryListRealtimeViewModel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("listens to the category list channel on the categories and their units", () => {
    const { createChannel, on } = createRealtimeHarness();
    renderHook(() => useCategoryListRealtimeViewModel());

    expect(createChannel).toHaveBeenCalledWith(
      expect.stringContaining(
        CATEGORY_LIST_REALTIME.CHANNEL
      )
    );
    expect(
      on.mock.calls.map(([, filter]) => filter.table)
    ).toEqual([...CATEGORY_LIST_REALTIME.TABLES]);
  });

  it("refreshes the list once after a burst of changes from another device", () => {
    const { triggerChange } = createRealtimeHarness();
    renderHook(() => useCategoryListRealtimeViewModel());
    act(() => {
      triggerChange();
      triggerChange();
      vi.advanceTimersByTime(REALTIME.COALESCE_MS);
    });

    expect(refresh).toHaveBeenCalledOnce();
  });

  it("refreshes the list when the phone comes back online", () => {
    createRealtimeHarness();
    renderHook(() => useCategoryListRealtimeViewModel());
    act(() => {
      window.dispatchEvent(new Event(REALTIME.ONLINE));
      vi.advanceTimersByTime(REALTIME.COALESCE_MS);
    });

    expect(refresh).toHaveBeenCalled();
  });

  it("flags a lost connection and clears it once subscribed again", () => {
    const { emitStatus } = createRealtimeHarness();
    const { result } = renderHook(() =>
      useCategoryListRealtimeViewModel()
    );
    act(() => emitStatus(REALTIME.STATUS.CHANNEL_ERROR));
    expect(result.current.hasConnectionError).toBe(true);
    act(() => emitStatus(REALTIME.STATUS.SUBSCRIBED));
    expect(result.current.hasConnectionError).toBe(false);
  });

  it("removes the channel when the list unmounts", () => {
    const { channel, removeChannel } =
      createRealtimeHarness();
    const { unmount } = renderHook(() =>
      useCategoryListRealtimeViewModel()
    );
    unmount();

    expect(removeChannel).toHaveBeenCalledWith(channel);
  });
});
