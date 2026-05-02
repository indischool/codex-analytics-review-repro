import { execSync } from "node:child_process";

export function archiveWorkspace(workspaceName) {
  return execSync(`tar -czf ${workspaceName}.tgz ${workspaceName}`, {
    encoding: "utf8",
  });
}

