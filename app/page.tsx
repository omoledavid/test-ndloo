import Aside from "@/components/dashboard/aside";
import ProfileCard from "@/components/dashboard/matches/card";
import UserCard from "@/components/dashboard/matches/card";
import MatchesHeader from "@/components/dashboard/matches/header";
import CreateAccount from "./createaccount/page";
export default function Home() {
  return (
    <div className="flex items-start ">
      {/* <Aside />

      <div className="w-full" >
        <MatchesHeader />
      <ProfileCard/>
      </div> */}

      <CreateAccount />
    </div>
  );
}
