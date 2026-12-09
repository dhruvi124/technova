import git from "isomorphic-git";
import http from "isomorphic-git/http/node";
import fs from "fs";
import path from "path";

const dir = path.resolve(".");

async function main() {
  const token = process.argv[2] || process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  console.log("Preparing to push to https://github.com/dhruvi124/technova-websites.git ...");
  
  if (!token) {
    console.error("Error: Please provide your GitHub Personal Access Token as an argument or set GITHUB_TOKEN.");
    process.exit(1);
  }

  try {
    const pushResult = await git.push({
      fs,
      http,
      dir,
      remote: "technova",
      ref: "main",
      onAuth: () => ({ username: token }),
    });
    console.log("SUCCESS! Push completed successfully:", pushResult);
  } catch (err) {
    console.error("Push failed:", err.message);
    if (err.data) {
      console.error("Details:", JSON.stringify(err.data, null, 2));
    }
    process.exit(1);
  }
}

main();
