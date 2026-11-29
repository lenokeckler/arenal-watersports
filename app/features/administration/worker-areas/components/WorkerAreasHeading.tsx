import ScreenHeader from "@/app/components/screen-header/ScreenHeader";
import Text from "@/app/components/text/Text";
import { ADMINISTRATION_SCREEN_TITLE_ID } from "@/app/constants";
import { WORKER_AREAS_COPY } from "../constants/WorkerAreasCopy.constants";
import type { WorkerAreasHeadingProps } from "../models/WorkerAreasHeadingProps.interface";
import {
  WORKER_AREAS_HEADING_CLASS,
  WORKER_AREAS_SUMMARY_CLASS,
} from "../styles/WorkerAreas.styles";

const WorkerAreasHeading = ({
  overview,
}: WorkerAreasHeadingProps): React.JSX.Element => (
  <div className={WORKER_AREAS_HEADING_CLASS}>
    <ScreenHeader
      title={WORKER_AREAS_COPY.HEADING}
      titleId={ADMINISTRATION_SCREEN_TITLE_ID}
      hasLogo={false}
    />
    {overview && (
      <Text className={WORKER_AREAS_SUMMARY_CLASS}>
        {WORKER_AREAS_COPY.WORKER_SUMMARY(
          overview.fullName,
          overview.username
        )}
      </Text>
    )}
  </div>
);

export default WorkerAreasHeading;
