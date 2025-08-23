import Aside from "@/components/dashboard/aside";
import ProfileCard from "@/components/dashboard/matches/card";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import MatchesHeader from "@/components/dashboard/matches/header";
// import LiveStream from "@/components/dashboard/matches/live";

function Dashboard() {
  return (
    <div className="bg-white h-screen overflow-hidden flex">
      <Aside />
      <div className="w-full">
        <MatchesHeader />

        <div className="md:flex gap-6 md:py-6 justify-center">
          
            <ProfileCard />
          
          <div className=" hidden md:block">
      
            <MatchProfileDetails />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
