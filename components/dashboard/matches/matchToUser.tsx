import { Match } from "@/types/Matches";
import { User } from "@/types/Matches";
// import { calculateAge } from "@/lib/utils"; // already defined in your utils

export function matchToUser(match: Match): User {
  return {
    type: "user",
    id: match.id,
    attribute: {
      firstname: match.attribute.firstname,
      lastname: match.attribute.lastname,
      dob: match.attribute.dob,
      is_online: match.attribute.is_online,
      interests: match.attribute.interests,
      last_seen: match.attribute.last_seen,
      age: match.attribute.age,
      profile_image:
        match.attribute.profile_image ?? "/images/profileDetail.svg",
    },
    relationships: {
      images: match.relationships.images,
    },
  };
}
