import Link from "@/app/components/link/Link";
import InlineText from "@/app/components/text/InlineText";
import Text from "@/app/components/text/Text";
import { buildWorkerAreasPath } from "@/app/utils/worker-areas/buildWorkerAreasPath";
import {
  WORKER_LIST_COLUMNS,
  WORKER_LIST_COPY,
} from "../constants/WorkerListCopy.constants";
import type { WorkerListRowProps } from "../models/WorkerListRowProps.interface";
import type { WorkerListTableProps } from "../models/WorkerListTableProps.interface";
import {
  WORKER_LIST_CARD_USERNAME_CLASS,
  WORKER_LIST_TABLE_ACTION_CELL_CLASS,
  WORKER_LIST_TABLE_CAPTION_CLASS,
  WORKER_LIST_TABLE_CELL_CLASS,
  WORKER_LIST_TABLE_CENTER_CELL_CLASS,
  WORKER_LIST_TABLE_CLASS,
  WORKER_LIST_TABLE_LINK_CLASS,
  WORKER_LIST_TABLE_WRAPPER_CLASS,
  resolveWorkerListHeaderClass,
  resolveWorkerListHeaderLabelClass,
} from "../styles/WorkerList.styles";
import WorkerListDetailsButton from "./WorkerListDetailsButton";

const WorkerListTableRow = ({
  onOpenDetails,
  row,
}: WorkerListRowProps): React.JSX.Element => (
  <tr>
    <th
      scope="row"
      className={WORKER_LIST_TABLE_CELL_CLASS}
    >
      <Link
        href={buildWorkerAreasPath(row.username)}
        className={WORKER_LIST_TABLE_LINK_CLASS}
      >
        {row.fullName}
      </Link>
      <Text className={WORKER_LIST_CARD_USERNAME_CLASS}>
        {row.username}
      </Text>
    </th>
    <td className={WORKER_LIST_TABLE_CENTER_CELL_CLASS}>
      {row.baseRole}
    </td>
    <td className={WORKER_LIST_TABLE_CENTER_CELL_CLASS}>
      {row.status}
    </td>
    <td className={WORKER_LIST_TABLE_ACTION_CELL_CLASS}>
      <WorkerListDetailsButton
        onOpenDetails={onOpenDetails}
        row={row}
      />
    </td>
  </tr>
);

const WorkerListTable = ({
  onOpenDetails,
  rows,
}: WorkerListTableProps): React.JSX.Element => (
  <div className={WORKER_LIST_TABLE_WRAPPER_CLASS}>
    <table className={WORKER_LIST_TABLE_CLASS}>
      <caption className={WORKER_LIST_TABLE_CAPTION_CLASS}>
        {WORKER_LIST_COPY.TITLE}
      </caption>
      <thead>
        <tr>
          {WORKER_LIST_COLUMNS.map((column) => (
            <th
              key={column}
              scope="col"
              className={resolveWorkerListHeaderClass(
                column
              )}
            >
              <InlineText
                className={resolveWorkerListHeaderLabelClass(
                  column
                )}
              >
                {column}
              </InlineText>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <WorkerListTableRow
            key={row.id}
            onOpenDetails={onOpenDetails}
            row={row}
          />
        ))}
      </tbody>
    </table>
  </div>
);

export default WorkerListTable;
