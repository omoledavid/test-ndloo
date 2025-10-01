import { MatchImage, MatchUser } from "@/types/Matches";
import { calculateAge } from "@/lib/utils";

export function matchToUser(match: MatchUser): MatchUser {
  return {
    ...match, // spread existing structure (type, id, attribute, relationships, etc.)
    attribute: {
      ...match.attribute,
      // overwrite age if missing
      age: match.attribute.age || calculateAge(match.attribute.dob),
    },
    relationships: {
      images: (match.relationships?.images ?? []).map(
        (img, index): MatchImage => ({
          ...img, // preserve id/type
          id: img.id ?? index, // fallback if no id
          attributes: {
            ...img.attributes,
            path: img.attributes.path, //  always string
            is_main: index === 0, // first one is main
            order: index,
          },
        })
      ),
    },
  };
}
