import { useRouter } from "next/navigation";
import { useRealtimeRefresh } from "@/app/components/realtime/hooks/useRealtimeRefresh";
import { CATEGORY_LIST_REALTIME } from "../constants/CategoryListRealtime.constants";
import type { CategoryListRealtimeViewModel } from "../models/CategoryListRealtimeViewModel.interface";

export const useCategoryListRealtimeViewModel =
  (): CategoryListRealtimeViewModel => {
    const router = useRouter();
    const hasConnectionError = useRealtimeRefresh({
      channelName: CATEGORY_LIST_REALTIME.CHANNEL,
      onRefresh: router.refresh,
      tables: CATEGORY_LIST_REALTIME.TABLES,
    });
    return { hasConnectionError };
  };
