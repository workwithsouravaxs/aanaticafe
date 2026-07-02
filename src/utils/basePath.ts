export const BASE_PATH = "/aanaticafe";

export function prefixPath(path: string): string {
  if (path.startsWith("/")) {
    return `${BASE_PATH}${path}`;
  }
  return path;
}
