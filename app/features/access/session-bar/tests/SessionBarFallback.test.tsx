import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { render } from "@testing-library/react";
import { usePathname } from "next/navigation";
import SessionBarFallback from "../SessionBarFallback";
import { LOGOUT_COPY } from "../constants/LogoutCopy.constants";
import { useLogoutViewModel } from "../hooks/useLogoutViewModel";
import { IDLE_PROPS } from "./SessionBarView.constants";
import { createSessionBarViewPage } from "./SessionBarView.page";
import {
  OPERATIONS_MODE_OVERVIEW,
  SCREENS_WITHOUT_MENU,
  SCREEN_WITH_MENU_PATHNAME,
} from "./SessionBarFallback.constants";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

vi.mock("../hooks/useLogoutViewModel", () => ({
  useLogoutViewModel: vi.fn(),
}));

describe("SessionBarFallback", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(useLogoutViewModel).mockReturnValue(
      IDLE_PROPS
    );
  });

  it.each(SCREENS_WITHOUT_MENU)(
    "offers sign out on $pathname when the menu is not there",
    ({ overview, pathname }) => {
      vi.mocked(usePathname).mockReturnValue(pathname);

      render(<SessionBarFallback overview={overview} />);

      expect(
        createSessionBarViewPage().getButton(
          LOGOUT_COPY.BUTTON
        )
      ).toBeInTheDocument();
    }
  );

  it("stays out of the way when the menu already offers sign out", () => {
    vi.mocked(usePathname).mockReturnValue(
      SCREEN_WITH_MENU_PATHNAME
    );

    const { container } = render(
      <SessionBarFallback
        overview={OPERATIONS_MODE_OVERVIEW}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
