import FormSuccessNotice from "@/app/components/form-success-notice/FormSuccessNotice";
import NoticeUrlCleaner from "@/app/components/notice-url-cleaner/NoticeUrlCleaner";
import ScreenBack from "@/app/components/screen-back/ScreenBack";
import Title from "@/app/components/title/Title";
import {
  PATHS,
  PROFILE_SCREEN_TITLE_ID,
  TitleVariant,
} from "@/app/constants";
import { PROFILE_COPY } from "./constants/ProfileCopy.constants";
import type { ProfileHubProps } from "./models/ProfileHubProps.interface";
import ProfileEntryList from "./ProfileEntryList";
import ProfileIdentityCard from "./ProfileIdentityCard";
import { readOwnProfileIdentity } from "./services/readOwnProfileIdentity";
import { buildProfileEntries } from "./utils/buildProfileEntries";
import { resolvePersonalEmailState } from "./utils/resolvePersonalEmailState";
import { resolveProfileNoticeMessage } from "./utils/resolveProfileNoticeMessage";
import {
  PROFILE_SCREEN_CLASS,
  PROFILE_SCREEN_TITLE_CLASS,
} from "./styles/ProfileHub.styles";

const ProfileHub = async ({
  notice,
}: ProfileHubProps): Promise<React.JSX.Element> => {
  const noticeMessage = resolveProfileNoticeMessage(notice);
  const identity = await readOwnProfileIdentity().catch(
    () => null
  );
  const entries = buildProfileEntries({
    personalEmailState: await resolvePersonalEmailState(),
  });

  return (
    <div className={PROFILE_SCREEN_CLASS}>
      <ScreenBack fallbackHref={PATHS.HOME} />
      <Title
        id={PROFILE_SCREEN_TITLE_ID}
        variant={TitleVariant.PRIMARY}
        text={PROFILE_COPY.TITLE}
        className={PROFILE_SCREEN_TITLE_CLASS}
      />
      <FormSuccessNotice message={noticeMessage} />
      {identity && (
        <ProfileIdentityCard identity={identity} />
      )}
      <ProfileEntryList entries={entries} />
      {noticeMessage ? (
        <NoticeUrlCleaner cleanPath={PATHS.PROFILE.ROOT} />
      ) : null}
    </div>
  );
};

export default ProfileHub;
