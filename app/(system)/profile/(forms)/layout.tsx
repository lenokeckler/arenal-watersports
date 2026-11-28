import AccessScreenShell from "@/app/features/access/access-screen-shell/AccessScreenShell";
import { PROFILE_SCREEN_TITLE_ID } from "@/app/constants";

const ProfileFormsLayout = ({
  children,
}: LayoutProps<"/profile">): React.JSX.Element => (
  <AccessScreenShell
    titleId={PROFILE_SCREEN_TITLE_ID}
    isEmbedded
  >
    {children}
  </AccessScreenShell>
);

export default ProfileFormsLayout;
