import ProfileCard from "@/components/dashboard/matches/card";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import LiveStream from "@/components/dashboard/matches/live";

export default function DashboardHome() {
  return (
    <div className="border border-blue-700 w-full"  >
      <h2 className="text-blue-700">My Matches page</h2>
    </div>
  );
}

// <div className="flex justify-center  md:flex-row gap-6 w-full px-4">
//     <ProfileCard />
//     <div className="hidden md:flex flex-col gap-6 md:w-1/2 lg:w-2/5">
//       <LiveStream />
//       <MatchProfileDetails />
//     </div>
//   </div>
