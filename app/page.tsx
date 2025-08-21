import Aside from "@/components/dashboard/aside";
import MatchesHeader from "@/components/dashboard/matches/header";
export default function Home() {
  return (
    <div className="flex items-start " >
      <Aside />

      <MatchesHeader />
    </div>
  );
}
