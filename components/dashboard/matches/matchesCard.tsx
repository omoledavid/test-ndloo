import { UserDetails } from "./details";
interface MatchesCardProps {
  user: UserDetails;
  onNext: () => void;
}

export default function MatchesCard({ user, onNext }: MatchesCardProps) {
  console.log("user", user);

  return <div className="h-full bg-amber-700 w-full ">
    <button className="bg-blue-600 p-6 flex items-center justify-center px-3" onClick={onNext} >
      next user
    </button>
  </div>;
}
