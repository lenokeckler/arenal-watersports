import { redirect } from "next/navigation";
import BackLink from "@/app/components/back-link/BackLink";
import {
  PATHS,
  WIDE_LAYOUT_MARKER_PROPS,
} from "@/app/constants";
import { readWorkerAreasOverviewAsSignedIn } from "@/app/services/worker-areas";
import { isAdministratorSignedIn } from "@/app/services/worker-registration";
import WorkerAccountNotice from "./components/WorkerAccountNotice";
import WorkerAreaNotice from "./components/WorkerAreaNotice";
import WorkerAreasHeading from "./components/WorkerAreasHeading";
import WorkerAreasResult from "./components/WorkerAreasResult";
import WorkerMarkNotice from "./components/WorkerMarkNotice";
import { WORKER_AREAS_COPY } from "./constants/WorkerAreasCopy.constants";
import type { WorkerAreasProps } from "./models/WorkerAreasProps.interface";
import { WORKER_AREAS_STACK_CLASS } from "./styles/WorkerAreas.styles";
import { readWorkerAreasSearch } from "./utils/readWorkerAreasSearch";

const WorkerAreas = async ({
  query,
}: WorkerAreasProps): Promise<React.JSX.Element> => {
  if (!(await isAdministratorSignedIn())) {
    redirect(PATHS.HOME);
  }

  const search = readWorkerAreasSearch(query);

  if (!search.username) {
    redirect(PATHS.ADMINISTRATION.WORKERS);
  }

  const overview = await readWorkerAreasOverviewAsSignedIn(
    search.username
  );

  return (
    <div
      {...WIDE_LAYOUT_MARKER_PROPS}
      className={WORKER_AREAS_STACK_CLASS}
    >
      <BackLink
        href={PATHS.ADMINISTRATION.WORKERS}
        label={WORKER_AREAS_COPY.BACK}
      />
      <WorkerAreasHeading overview={overview} />
      <WorkerAccountNotice search={search} />
      <WorkerAreaNotice search={search} />
      <WorkerMarkNotice search={search} />
      <WorkerAreasResult
        overview={overview}
        username={search.username}
      />
    </div>
  );
};

export default WorkerAreas;
