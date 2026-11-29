import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ARIA_ROLE } from "@/app/constants";
import DepositsView from "../DepositsView";
import DepositsError from "../components/DepositsError";
import DepositsLoading from "../components/DepositsLoading";
import {
  HEADING_LEVEL_ONE,
  ONE_PAGE_EACH,
} from "./DepositsReport.constants";

const DEPOSIT_SCREENS = [
  {
    state: "list",
    screenElement: (
      <DepositsView
        {...ONE_PAGE_EACH}
        pendingDeposits={[]}
        retainedDeposits={[]}
      />
    ),
  },
  {
    state: "loading",
    screenElement: <DepositsLoading />,
  },
  {
    state: "error",
    screenElement: <DepositsError reset={vi.fn()} />,
  },
];

describe("Deposits report main landmark", () => {
  it.each(DEPOSIT_SCREENS)(
    "puts the whole $state screen inside one main landmark",
    ({ screenElement }) => {
      render(screenElement);

      expect(
        screen.getByRole(ARIA_ROLE.MAIN)
      ).toContainElement(
        screen.getByRole(ARIA_ROLE.HEADING, {
          level: HEADING_LEVEL_ONE,
        })
      );
    }
  );
});
