import ActionSheet from "@/app/components/action-sheet/ActionSheet";
import { ACTION_SHEET_PLACEMENT } from "@/app/components/action-sheet/constants/ActionSheetPlacement.constants";
import Link from "@/app/components/link/Link";
import Text from "@/app/components/text/Text";
import { buildWorkerAreasPath } from "@/app/utils/worker-areas/buildWorkerAreasPath";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import type { WorkerListDetailsSheetProps } from "../models/WorkerListDetailsSheetProps.interface";
import {
  WORKER_LIST_CARD_USERNAME_CLASS,
  WORKER_LIST_DETAILS_CLASS,
  WORKER_LIST_REGISTER_LINK_CLASS,
} from "../styles/WorkerList.styles";
import { buildWorkerDetailFields } from "../utils/buildWorkerDetailFields";
import WorkerListField from "./WorkerListField";

const WorkerListDetailsSheet = ({
  onClose,
  row,
}: WorkerListDetailsSheetProps): React.JSX.Element => (
  <ActionSheet
    title={row.fullName}
    onClose={onClose}
    placement={ACTION_SHEET_PLACEMENT.SIDE}
  >
    <div className={WORKER_LIST_DETAILS_CLASS}>
      <Text className={WORKER_LIST_CARD_USERNAME_CLASS}>
        {row.username}
      </Text>
      {buildWorkerDetailFields(row).map((field) => (
        <WorkerListField
          key={field.label}
          label={field.label}
          value={field.value}
        />
      ))}
      <Link
        href={buildWorkerAreasPath(row.username)}
        className={WORKER_LIST_REGISTER_LINK_CLASS}
      >
        {WORKER_LIST_COPY.OPEN_ACCOUNT}
      </Link>
    </div>
  </ActionSheet>
);

export default WorkerListDetailsSheet;
