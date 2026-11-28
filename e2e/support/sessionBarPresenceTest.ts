import { PATHS } from "@/app/constants";
import { E2E_SESSION_BAR_PRESENCE_COUNT } from "../constants/E2eSessionBarPresence.constants";
import { E2E_INVENTORY_COUNT_ROUTE } from "../constants/E2eSystemRoute.constants";
import { test as base } from "./activeWorkerTest";
import { createInventoryCountHistoryFixture } from "./createInventoryCountHistoryFixture";
import { deleteInventoryCountByNotes } from "./deleteInventoryCountByNotes";
import type { ResolvePresenceRoute } from "./models/ResolvePresenceRoute.type";
import { resolveSystemRoute } from "./resolveSystemRoute";

export const test = base.extend<{
  resolvePresenceRoute: ResolvePresenceRoute;
}>({
  resolvePresenceRoute: async (
    { activeWorker },
    provide
  ) => {
    const notes = E2E_SESSION_BAR_PRESENCE_COUNT.NOTES(
      activeWorker.username
    );

    await provide(async (route) => {
      if (route !== E2E_INVENTORY_COUNT_ROUTE) {
        return resolveSystemRoute(route);
      }

      return PATHS.OPERATIONS.INVENTORY_COUNT(
        await createInventoryCountHistoryFixture(
          notes,
          E2E_SESSION_BAR_PRESENCE_COUNT.UNIT_CODE
        )
      );
    });
    await deleteInventoryCountByNotes(notes);
  },
});

export { expect } from "./activeWorkerTest";
