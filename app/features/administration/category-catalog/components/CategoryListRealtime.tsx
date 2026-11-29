"use client";

import { Text } from "@/app/components";
import { ARIA_ROLE } from "@/app/constants";
import type { NullableRef } from "@/app/types";
import { CATEGORY_LIST_REALTIME_COPY } from "../constants/CategoryListRealtimeCopy.constants";
import { useCategoryListRealtimeViewModel } from "../hooks/useCategoryListRealtimeViewModel";
import {
  CATEGORY_LIST_REALTIME_NOTICE_BODY_CLASS,
  CATEGORY_LIST_REALTIME_NOTICE_CLASS,
  CATEGORY_LIST_REALTIME_NOTICE_TITLE_CLASS,
} from "../styles/CategoryListRealtime.styles";

const CategoryListRealtime =
  (): NullableRef<React.JSX.Element> => {
    const { hasConnectionError } =
      useCategoryListRealtimeViewModel();

    return hasConnectionError ? (
      <div
        role={ARIA_ROLE.ALERT}
        className={CATEGORY_LIST_REALTIME_NOTICE_CLASS}
      >
        <Text
          className={
            CATEGORY_LIST_REALTIME_NOTICE_TITLE_CLASS
          }
        >
          {
            CATEGORY_LIST_REALTIME_COPY.LIVE_UPDATES_LOST_TITLE
          }
        </Text>
        <Text
          className={
            CATEGORY_LIST_REALTIME_NOTICE_BODY_CLASS
          }
        >
          {
            CATEGORY_LIST_REALTIME_COPY.LIVE_UPDATES_LOST_BODY
          }
        </Text>
      </div>
    ) : null;
  };

export default CategoryListRealtime;
