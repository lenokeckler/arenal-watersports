import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  WORKER_ACCOUNT_STATE,
  GRANTABLE_WORKER_MARKS,
  SUPABASE_WORK_AREA,
  SUPABASE_WORKER_MARK,
  WORKER_AREA_FIELD,
  WORKER_AREA_INTENT,
  WORKER_MARK_FIELD,
} from "@/app/constants";
import WorkerMarkNotice from "../components/WorkerMarkNotice";
import WorkerMarksPanel from "../components/WorkerMarksPanel";
import {
  WORKER_AREAS_COPY,
  WORKER_MARK_CHANGED_NOTICE,
  WORKER_MARK_LABEL,
} from "../constants/WorkerAreasCopy.constants";
import { readWorkerAreasSearch } from "../utils/readWorkerAreasSearch";
import { resolveWorkerMarkStatus } from "../utils/resolveWorkerMarkStatus";

vi.mock("@/app/services/worker-areas", () => ({
  changeWorkerMarkAsSignedIn: vi.fn(),
}));

const OVERVIEW = {
  accountState: WORKER_ACCOUNT_STATE.ACTIVE,
  hasPersonalEmail: false,
  areas: [SUPABASE_WORK_AREA.OPERATIONS],
  baseRole: SUPABASE_WORK_AREA.OPERATIONS,
  fullName: "Celso Rojas",
  id: "33333333-3333-3333-3333-333333333333",
  expiresAt: null,
  isExternalGuide: false,
  marks: [],
  username: "celso",
};

const GUIDE = SUPABASE_WORKER_MARK.GUIDE;

const REMOVED_MARK_TEXTS =
  /Sin asignar|^Asignada$|Aparece en la lista|Sube y reemplaza|Crea cuentas temporales/;

const UNKNOWN_MARK = "unknown_mark";

describe("resolveWorkerMarkStatus", () => {
  it("offers to put a missing mark", () => {
    expect(
      resolveWorkerMarkStatus(OVERVIEW, GUIDE)
    ).toEqual({
      intent: WORKER_AREA_INTENT.GRANT,
    });
  });

  it("offers to remove a mark that is set", () => {
    expect(
      resolveWorkerMarkStatus(
        { ...OVERVIEW, marks: [GUIDE] },
        GUIDE
      )
    ).toEqual({
      intent: WORKER_AREA_INTENT.REVOKE,
    });
  });
});

describe("readWorkerAreasSearch for marks", () => {
  it("reads the mark notice", () => {
    expect(
      readWorkerAreasSearch({
        [WORKER_AREA_FIELD.USERNAME]: OVERVIEW.username,
        [WORKER_MARK_FIELD.MARK]: GUIDE,
        [WORKER_MARK_FIELD.MARK_NOTICE]:
          WORKER_AREA_INTENT.REVOKE,
      })
    ).toMatchObject({
      mark: GUIDE,
      markNotice: WORKER_AREA_INTENT.REVOKE,
    });
  });

  it("ignores a mark that is not offered here", () => {
    expect(
      readWorkerAreasSearch({
        [WORKER_MARK_FIELD.MARK]: UNKNOWN_MARK,
      })
    ).toMatchObject({ mark: null });
  });
});

describe("WorkerMarksPanel", () => {
  it("shows each mark with Asignar and no explanation or state words", () => {
    render(<WorkerMarksPanel overview={OVERVIEW} />);

    for (const mark of GRANTABLE_WORKER_MARKS) {
      expect(
        screen.getByText(WORKER_MARK_LABEL[mark])
      ).toBeInTheDocument();
    }
    expect(
      screen.getAllByRole("button", {
        name: WORKER_AREAS_COPY.MARK_GRANT,
      })
    ).toHaveLength(GRANTABLE_WORKER_MARKS.length);
    expect(
      screen.queryByText(REMOVED_MARK_TEXTS)
    ).toBeNull();
  });

  it("offers Quitar only on the mark that is set", () => {
    render(
      <WorkerMarksPanel
        overview={{
          ...OVERVIEW,
          marks: [SUPABASE_WORKER_MARK.GENERAL_MANAGER],
        }}
      />
    );

    expect(
      screen.getByRole("button", {
        name: WORKER_AREAS_COPY.REVOKE,
      })
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("button", {
        name: WORKER_AREAS_COPY.MARK_GRANT,
      })
    ).toHaveLength(GRANTABLE_WORKER_MARKS.length - 1);
    expect(
      screen.queryByText(REMOVED_MARK_TEXTS)
    ).toBeNull();
  });
});

describe("WorkerMarkNotice", () => {
  it("says which mark was put", () => {
    render(
      <WorkerMarkNotice
        search={{
          accountNotice: null,
          area: null,
          mark: GUIDE,
          markNotice: WORKER_AREA_INTENT.GRANT,
          notice: null,
          username: OVERVIEW.username,
        }}
      />
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      WORKER_MARK_CHANGED_NOTICE[WORKER_AREA_INTENT.GRANT](
        WORKER_MARK_LABEL[GUIDE]
      )
    );
  });
});
