// utils/image.ts
export function getImagePath(
  path: string | { attributes: { path: string } } | null | undefined
): string {
  if (!path) return "/default.jpg";

  if (typeof path === "string") return path;

  if (typeof path === "object" && "attributes" in path) {
    return path.attributes.path;
  }

  return "/default.jpg";
}
