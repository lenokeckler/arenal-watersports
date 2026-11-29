import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  PAGINATION,
  WORKER_LIST_QUERY_PARAMETER,
  WORKER_LIST_SEARCH_MAX_LENGTH,
} from "@/app/constants";
import type { ServerSupabaseClient } from "@/app/services/supabase/models/ServerSupabaseClient.type";
import { buildWorkerQuery } from "../readWorkerRows";
import { buildWorkerSearchFilter } from "../utils/buildWorkerSearchFilter";
import { resolveWorkerListSearch } from "../utils/resolveWorkerListSearch";

const AS_OF = "2026-10-29T18:00:00.000Z";

const or = vi.fn();
const order = vi.fn();
const select = vi.fn();
const query = { or, order, select };
const supabase = {
  from: vi.fn(() => query),
} as unknown as ServerSupabaseClient;

describe("resolveWorkerListSearch with a search text", () => {
  it("trims the text", () => {
    expect(
      resolveWorkerListSearch({
        [WORKER_LIST_QUERY_PARAMETER.QUERY]: "  celso ",
      }).query
    ).toBe("celso");
  });

  it("ignores a blank text", () => {
    expect(
      resolveWorkerListSearch({
        [WORKER_LIST_QUERY_PARAMETER.QUERY]: "   ",
      }).query
    ).toBeUndefined();
  });

  it("cuts a text longer than the limit", () => {
    expect(
      resolveWorkerListSearch({
        [WORKER_LIST_QUERY_PARAMETER.QUERY]: "a".repeat(
          WORKER_LIST_SEARCH_MAX_LENGTH + 1
        ),
      }).query
    ).toHaveLength(WORKER_LIST_SEARCH_MAX_LENGTH);
  });
});

describe("buildWorkerSearchFilter", () => {
  it("looks in the name and in the username", () => {
    expect(buildWorkerSearchFilter("celso")).toBe(
      String.raw`full_name.ilike."%celso%",username.ilike."%celso%"`
    );
  });

  it("keeps commas and parentheses inside the quoted value", () => {
    expect(
      buildWorkerSearchFilter("a,status.eq.active)")
    ).toBe(
      String.raw`full_name.ilike."%a,status.eq.active)%",username.ilike."%a,status.eq.active)%"`
    );
  });

  it("escapes quotes so the value cannot be closed", () => {
    expect(
      buildWorkerSearchFilter(String.raw`a"b`)
    ).toContain(String.raw`."%a\"b%"`);
  });

  it("matches wildcards literally", () => {
    expect(buildWorkerSearchFilter("100%_")).toContain(
      String.raw`."%100\\%\\_%"`
    );
  });

  it("drops the asterisk PostgREST reads as a wildcard", () => {
    expect(buildWorkerSearchFilter("a*b")).toContain(
      String.raw`."%ab%"`
    );
  });
});

describe("buildWorkerQuery with a search text", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    or.mockReturnValue(query);
    order.mockReturnValue(query);
    select.mockReturnValue(query);
  });

  it("adds the search filter", () => {
    buildWorkerQuery(
      supabase,
      {
        baseRole: undefined,
        pageIndex: PAGINATION.DEFAULT_PAGE,
        query: "celso",
        status: undefined,
      },
      AS_OF
    );

    expect(or).toHaveBeenCalledWith(
      buildWorkerSearchFilter("celso")
    );
  });

  it("adds no filter without a text", () => {
    buildWorkerQuery(
      supabase,
      {
        baseRole: undefined,
        pageIndex: PAGINATION.DEFAULT_PAGE,
        query: undefined,
        status: undefined,
      },
      AS_OF
    );

    expect(or).not.toHaveBeenCalled();
  });
});
