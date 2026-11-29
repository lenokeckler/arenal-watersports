"use client";

import { useState } from "react";
import { STRING } from "@/app/constants";
import type { WorkerListRecordsProps } from "../models/WorkerListRecordsProps.interface";
import type { WorkerListRecordsViewModel } from "../models/WorkerListRecordsViewModel.interface";

export const useWorkerListRecordsViewModel = ({
  rows,
}: WorkerListRecordsProps): WorkerListRecordsViewModel => {
  const [detailsId, setDetailsId] = useState<string>(
    STRING.Empty
  );

  return {
    detailsRow: rows.find((row) => row.id === detailsId),
    handleCloseDetails: () => setDetailsId(STRING.Empty),
    handleOpenDetails: setDetailsId,
  };
};
