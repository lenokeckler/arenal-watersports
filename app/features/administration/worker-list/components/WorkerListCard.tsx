import Link from "@/app/components/link/Link";
import Text from "@/app/components/text/Text";
import Title from "@/app/components/title/Title";
import { STRING, TitleVariant } from "@/app/constants";
import { buildWorkerAreasPath } from "@/app/utils/worker-areas/buildWorkerAreasPath";
import type { WorkerListRowProps } from "../models/WorkerListRowProps.interface";
import {
  WORKER_LIST_CARD_CLASS,
  WORKER_LIST_CARD_IDENTITY_CLASS,
  WORKER_LIST_CARD_LINK_CLASS,
  WORKER_LIST_CARD_NAME_CLASS,
  WORKER_LIST_CARD_USERNAME_CLASS,
  WORKER_LIST_CARD_VALUE_CLASS,
} from "../styles/WorkerList.styles";
import WorkerListDetailsButton from "./WorkerListDetailsButton";

const WorkerListCard = ({
  onOpenDetails,
  row,
}: WorkerListRowProps): React.JSX.Element => (
  <article
    aria-label={row.fullName}
    className={WORKER_LIST_CARD_CLASS}
  >
    <div className={WORKER_LIST_CARD_IDENTITY_CLASS}>
      <Title
        variant={TitleVariant.SECONDARY}
        className={WORKER_LIST_CARD_NAME_CLASS}
        text={row.fullName}
      >
        <Link
          href={buildWorkerAreasPath(row.username)}
          className={WORKER_LIST_CARD_LINK_CLASS}
        >
          {row.fullName}
        </Link>
      </Title>
      <Text className={WORKER_LIST_CARD_USERNAME_CLASS}>
        {row.username}
      </Text>
      <Text className={WORKER_LIST_CARD_VALUE_CLASS}>
        {[row.baseRole, row.status].join(
          `${STRING.SPACE}${STRING.MIDDLE_DOT}${STRING.SPACE}`
        )}
      </Text>
    </div>
    <WorkerListDetailsButton
      onOpenDetails={onOpenDetails}
      row={row}
    />
  </article>
);

export default WorkerListCard;
