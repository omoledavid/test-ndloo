// import Aside from "@/components/dashboard/aside";
// import ProfileCard from "@/components/dashboard/matches/card";
// import UserCard from "@/components/dashboard/matches/card";
// import MatchesHeader from "@/components/dashboard/matches/header";
import CreateAccount from "./createaccount/page";
// import MatchProfileDetails from "@/components/dashboard/matches/details";
// import LiveStream from "@/components/dashboard/matches/live";
export default function Home() {
  return (
    <div className="flex items-start bg-white ">
      {/* <Aside />

      <div className="w-full ">
        <MatchesHeader />
        <div className="flex items-center justify-center " >
          <ProfileCard />
          <div>
            <LiveStream />
            <MatchProfileDetails />
          </div>
        </div>
      </div> */}
      <CreateAccount />
    </div>
  );
}
