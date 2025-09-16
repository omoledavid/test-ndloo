// utils/image.ts
export function getImagePath(
  path: string | { attributes: { path: string } }
): string {
  if (typeof path === "string") return path;
  return path.attributes.path;
}
