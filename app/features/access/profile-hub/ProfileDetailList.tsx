import Text from "@/app/components/text/Text";
import type { ProfileDetailListProps } from "./models/ProfileDetailListProps.interface";
import {
  PROFILE_DETAIL_LABEL_CLASS,
  PROFILE_DETAIL_ROW_CLASS,
  PROFILE_DETAIL_VALUE_CLASS,
  PROFILE_DETAILS_CLASS,
} from "./styles/ProfileIdentity.styles";

const ProfileDetailList = ({
  details,
}: ProfileDetailListProps): React.JSX.Element => (
  <div className={PROFILE_DETAILS_CLASS}>
    {details.map((detail) => (
      <div
        key={detail.label}
        className={PROFILE_DETAIL_ROW_CLASS}
      >
        <Text className={PROFILE_DETAIL_LABEL_CLASS}>
          {detail.label}
        </Text>
        <Text className={PROFILE_DETAIL_VALUE_CLASS}>
          {detail.value}
        </Text>
      </div>
    ))}
  </div>
);

export default ProfileDetailList;
