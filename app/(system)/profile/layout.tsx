import { PROFILE_MAIN_CLASS } from "@/app/styles/ProfileLayout.styles";

const ProfileLayout = ({
  children,
}: LayoutProps<"/profile">): React.JSX.Element => (
  <main className={PROFILE_MAIN_CLASS}>{children}</main>
);

export default ProfileLayout;
