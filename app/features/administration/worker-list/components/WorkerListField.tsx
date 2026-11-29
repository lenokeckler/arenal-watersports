import InlineText from "@/app/components/text/InlineText";
import Text from "@/app/components/text/Text";
import type { WorkerListCardEntry } from "../models/WorkerListCardEntry.interface";
import {
  WORKER_LIST_CARD_FIELD_CLASS,
  WORKER_LIST_CARD_LABEL_CLASS,
  WORKER_LIST_CARD_VALUE_CLASS,
} from "../styles/WorkerList.styles";

const WorkerListField = ({
  label,
  value,
}: WorkerListCardEntry): React.JSX.Element => (
  <div className={WORKER_LIST_CARD_FIELD_CLASS}>
    <InlineText className={WORKER_LIST_CARD_LABEL_CLASS}>
      {label}
    </InlineText>
    <Text className={WORKER_LIST_CARD_VALUE_CLASS}>
      {value}
    </Text>
  </div>
);

export default WorkerListField;
