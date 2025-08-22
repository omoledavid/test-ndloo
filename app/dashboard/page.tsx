import Aside from "@/components/dashboard/aside";
import ProfileCard from "@/components/dashboard/matches/card";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import MatchesHeader from "@/components/dashboard/matches/header";
import LiveStream from "@/components/dashboard/matches/live";

function Dashboard() {
  return (
    <div className="bg-white h-screen overflow-hidden flex">
      <Aside />
      <div className="w-full">
        <MatchesHeader />

        <div className="flex items-center justify-center h-[90vh] ">
          <div className="w-1/2  ">
            <ProfileCard />
          </div>
          <div className="w-1/2 hidden md:block">
            <LiveStream />
            <MatchProfileDetails />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
