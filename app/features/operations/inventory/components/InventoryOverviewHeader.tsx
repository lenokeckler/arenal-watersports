import {
  InlineText,
  Link,
  MaterialIcon,
  Text,
  Title,
} from "@/app/components";
import { MATERIAL_ICON_NAME } from "@/app/components/icons/material-icon/constants/MaterialIconName.constants";
import { PATHS, TitleVariant } from "@/app/constants";
import { INVENTORY_COPY } from "../constants/InventoryCopy.constants";
import {
  INVENTORY_OVERVIEW_COUNT_ACTIONS_CLASS,
  INVENTORY_OVERVIEW_COUNT_HISTORY_LINK_CLASS,
  INVENTORY_OVERVIEW_COUNT_NEW_LINK_CLASS,
  INVENTORY_OVERVIEW_DESCRIPTION_CLASS,
  INVENTORY_OVERVIEW_HEADER_CLASS,
  INVENTORY_OVERVIEW_TITLE_CLASS,
} from "../styles/InventoryOverview.styles";

const InventoryOverviewHeader = (): React.JSX.Element => (
  <header className={INVENTORY_OVERVIEW_HEADER_CLASS}>
    <Title
      variant={TitleVariant.PRIMARY}
      className={INVENTORY_OVERVIEW_TITLE_CLASS}
      text={INVENTORY_COPY.TITLE}
    />
    <Text className={INVENTORY_OVERVIEW_DESCRIPTION_CLASS}>
      {INVENTORY_COPY.DESCRIPTION}
    </Text>
    <div className={INVENTORY_OVERVIEW_COUNT_ACTIONS_CLASS}>
      <Link
        href={PATHS.OPERATIONS.INVENTORY_COUNT_NEW}
        className={INVENTORY_OVERVIEW_COUNT_NEW_LINK_CLASS}
      >
        <MaterialIcon
          name={MATERIAL_ICON_NAME.INVENTORY_2}
        />
        <InlineText>{INVENTORY_COPY.NEW_COUNT}</InlineText>
      </Link>
      <Link
        href={PATHS.OPERATIONS.INVENTORY_COUNTS}
        className={
          INVENTORY_OVERVIEW_COUNT_HISTORY_LINK_CLASS
        }
      >
        <MaterialIcon name={MATERIAL_ICON_NAME.HISTORY} />
        <InlineText>
          {INVENTORY_COPY.COUNT_HISTORY}
        </InlineText>
      </Link>
    </div>
  </header>
);

export default InventoryOverviewHeader;
