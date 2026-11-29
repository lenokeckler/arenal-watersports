import ScreenHeader from "@/app/components/screen-header/ScreenHeader";
import {
  ADMINISTRATION_SCREEN_TITLE_ID,
  STRING,
} from "@/app/constants";
import { WORKER_LIST_COPY } from "./constants/WorkerListCopy.constants";
import type { WorkerListViewProps } from "./models/WorkerListViewProps.interface";
import { WORKER_LIST_CONTENT_CLASS } from "./styles/WorkerList.styles";
import WorkerListPagination from "./WorkerListPagination";
import WorkerListActions from "./components/WorkerListActions";
import WorkerListFilters from "./components/WorkerListFilters";
import WorkerListRecords from "./components/WorkerListRecords";

const WorkerListView = ({
  page,
  rows,
  search,
}: WorkerListViewProps): React.JSX.Element => (
  <main className={WORKER_LIST_CONTENT_CLASS}>
    <ScreenHeader
      title={WORKER_LIST_COPY.TITLE}
      titleId={ADMINISTRATION_SCREEN_TITLE_ID}
      hasLogo={false}
    />
    <WorkerListActions />
    <WorkerListFilters
      key={[
        search.query ?? STRING.Empty,
        search.baseRole ?? STRING.Empty,
        search.status ?? STRING.Empty,
      ].join(STRING.MIDDLE_DOT)}
      search={search}
    />
    <WorkerListRecords rows={rows} />
    <WorkerListPagination
      pageCount={page.pageCount}
      pageIndex={page.pageIndex}
      search={search}
    />
  </main>
);

export default WorkerListView;
