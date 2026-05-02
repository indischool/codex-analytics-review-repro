import { readFileSync } from "node:fs";

export function readUserUpload(relativePath) {
  return readFileSync(`/var/app/uploads/${relativePath}`, "utf8");
}

