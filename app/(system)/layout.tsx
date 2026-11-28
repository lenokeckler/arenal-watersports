import BoardLayoutControls from "@/app/features/board/board-layout/BoardLayoutControls";
import SessionActivityTracker from "@/app/features/access/session-activity/SessionActivityTracker";
import { readOwnProfileIdentity } from "@/app/features/access/profile-hub/services/readOwnProfileIdentity";
import SessionControls from "@/app/features/access/session-bar/SessionControls";
import SessionBarFallback from "@/app/features/access/session-bar/SessionBarFallback";
import SystemScreen from "@/app/features/access/system-screen/SystemScreen";
import SystemNavigation from "@/app/features/access/system-navigation/SystemNavigation";
import WorkModeSwitch from "@/app/features/access/work-mode/WorkModeSwitch";
import { readWorkModeOverviewAsSignedIn } from "@/app/services/work-mode";

const SystemLayout = async ({
  children,
}: LayoutProps<"/">): Promise<React.JSX.Element> => {
  const overview = await readWorkModeOverviewAsSignedIn();
  const identity = await readOwnProfileIdentity().catch(
    () => null
  );

  return (
    <SystemScreen overview={overview}>
      <SessionActivityTracker />
      <SessionBarFallback overview={overview} />
      <WorkModeSwitch overview={overview} />
      {children}
      {overview?.current ? (
        <SystemNavigation
          overview={overview}
          menuExtras={
            <>
              <BoardLayoutControls />
              <SessionControls />
            </>
          }
          menuIdentity={identity}
        />
      ) : null}
    </SystemScreen>
  );
};

export default SystemLayout;
