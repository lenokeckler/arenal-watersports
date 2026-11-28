"use client";

import type { NullableRef } from "@/app/types";
import SessionBar from "./SessionBar";
import { useSessionBarFallbackViewModel } from "./hooks/useSessionBarFallbackViewModel";
import type { SessionBarFallbackProps } from "./models/SessionBarFallbackProps.interface";

const SessionBarFallback = ({
  overview,
}: SessionBarFallbackProps): NullableRef<React.JSX.Element> => {
  const { isMenuAvailable } =
    useSessionBarFallbackViewModel(overview);

  return isMenuAvailable ? null : <SessionBar />;
};

export default SessionBarFallback;
