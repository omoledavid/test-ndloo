import ProfileCard from "@/components/dashboard/matches/profileCard";
import { useAuthStore } from "@/store/useAuthStore";

function MatchesPage() {
  console.log("Rendering MatchesPage");
const {user} = useAuthStore();
console.log("User from store:", user);
  return <div>
    <ProfileCard user={user!} distance={5}
    
    />
  </div>;
}

export default MatchesPage;
