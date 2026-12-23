import { readFile } from "node:fs/promises";
import path from "node:path";

const MARKER = "<!-- release-highlights -->";
const version = process.argv[2];

if (!version) {
  console.log("No release version provided; skipping release highlights.");
  process.exit(0);
}

const file = path.join("docs", "release-highlights", `${version}.md`);
let highlights;
try {
  highlights = (await readFile(file, "utf8")).trim();
} catch (err) {
  if (err?.code === "ENOENT") {
    console.log(`No release highlights file for ${version}; skipping.`);
    process.exit(0);
  }
  throw err;
}

if (!highlights) {
  console.log(`Release highlights file for ${version} is empty; skipping.`);
  process.exit(0);
}

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.warn("GITHUB_TOKEN is not set; skipping release highlights.");
  process.exit(0);
}

const repository = process.env.GITHUB_REPOSITORY || "figorr/meteocat-card";
const tag = version.startsWith("v") ? version : `v${version}`;
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "meteocat-card-release-highlights",
};

const releaseResponse = await fetch(
  `https://api.github.com/repos/${repository}/releases/tags/${encodeURIComponent(tag)}`,
  { headers }
);
if (!releaseResponse.ok) {
  throw new Error(
    `Could not load GitHub release ${tag}: ${releaseResponse.status} ${await releaseResponse.text()}`
  );
}
const release = await releaseResponse.json();
const currentBody = release.body || "";
if (currentBody.includes(MARKER)) {
  console.log(`Release highlights already present on ${tag}; skipping.`);
  process.exit(0);
}

const body = `${MARKER}\n${highlights}\n\n---\n\n${currentBody}`.trimEnd();
const updateResponse = await fetch(
  `https://api.github.com/repos/${repository}/releases/${release.id}`,
  {
    method: "PATCH",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ body }),
  }
);
if (!updateResponse.ok) {
  throw new Error(
    `Could not update GitHub release ${tag}: ${updateResponse.status} ${await updateResponse.text()}`
  );
}
console.log(`Release highlights added to ${tag}.`);
