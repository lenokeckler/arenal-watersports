import Link from "@/app/components/link/Link";
import { PATHS } from "@/app/constants";
import { WORKER_LIST_COPY } from "../constants/WorkerListCopy.constants";
import {
  WORKER_LIST_ACTIONS_CLASS,
  WORKER_LIST_REGISTER_LINK_CLASS,
  WORKER_LIST_REPORT_LINK_CLASS,
} from "../styles/WorkerList.styles";

const WorkerListActions = (): React.JSX.Element => (
  <div className={WORKER_LIST_ACTIONS_CLASS}>
    <Link
      href={PATHS.ADMINISTRATION.RESERVATIONS_BY_WORKER}
      className={WORKER_LIST_REPORT_LINK_CLASS}
    >
      {WORKER_LIST_COPY.RESERVATIONS_REPORT}
    </Link>
    <Link
      href={PATHS.ADMINISTRATION.WORKERS_NEW}
      className={WORKER_LIST_REGISTER_LINK_CLASS}
    >
      {WORKER_LIST_COPY.REGISTER_WORKER}
    </Link>
  </div>
);

export default WorkerListActions;
