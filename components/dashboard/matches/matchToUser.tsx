import { Match } from "@/types/Matches";
import { User, ImageRelationship } from "@/types/Matches";
import { calculateAge } from "@/lib/utils"; // already defined in your utils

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
      age:
        match.attribute.age ??
        (match.attribute.dob ? calculateAge(match.attribute.dob) : 0), // fallback if no age provided
      profile_image:
        match.attribute.profile_image ?? "/images/profileDetail.svg",
    },
    relationships: {
      images: (match.relationships.images ?? []).map(
        (path, index): ImageRelationship => ({
          id: index, // since backend doesn't provide id, use index
          type: "image",
          attributes: {
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            is_main: index === 0 ? 1 : 0,
            name: `image-${index}`,
            order: index,
            path, // <-- backend's string goes here
          },
        })
      ),
    },
  };
}
