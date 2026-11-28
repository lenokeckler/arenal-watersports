import type { CalendarDate } from "@/app/types";
import { getCalendarToday } from "@/app/components/calendar/utils/getCalendarToday";

export const isCalendarDateBeforeToday = (
  date: CalendarDate
): boolean => {
  const today = getCalendarToday(new Date());

  return (
    Date.UTC(date.year, date.month - 1, date.day) <
    Date.UTC(today.year, today.month - 1, today.day)
  );
};
