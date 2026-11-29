import Button from "@/app/components/button/Button";
import { BUTTON } from "@/app/components/button/constants";
import { BUTTON_TYPES } from "@/app/constants";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import type { WorkerListRowProps } from "../models/WorkerListRowProps.interface";
import { WORKER_LIST_DETAILS_BUTTON_CLASS } from "../styles/WorkerList.styles";

const WorkerListDetailsButton = ({
  onOpenDetails,
  row,
}: WorkerListRowProps): React.JSX.Element => (
  <Button
    type={BUTTON_TYPES.BUTTON}
    variant={BUTTON.BASE}
    aria-label={WORKER_LIST_COPY.DETAILS_LABEL(
      row.fullName
    )}
    className={WORKER_LIST_DETAILS_BUTTON_CLASS}
    onClick={() => onOpenDetails(row.id)}
  >
    {WORKER_LIST_COPY.DETAILS}
  </Button>
);

export default WorkerListDetailsButton;
