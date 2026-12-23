/** Prefix a /public path with the base path; next/image doesn't do this itself. */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
