/*
  Puts the site online:   npm run deploy
  Checks the content, builds the site, and pushes the built pages to the public repository that GitHub Pages serves.
  The source stays in its own private repository. Stops at the first problem.
*/
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SITE = "https://github.com/USERNAME/USERNAME.github.io.git"; // CHANGE THIS
const root = fileURLToPath(new URL("..", import.meta.url));
const out = `${root}.site`; // a copy of the public repository, ignored by git here

const run = (cmd, args, cwd = root) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
const read = (cmd, args, cwd = root) => execFileSync(cmd, args, { cwd, encoding: "utf8" }).trim();

run(process.execPath, ["tools/check.mjs"]);
run(process.execPath, ["node_modules/vite/bin/vite.js", "build"]);

if (!fs.existsSync(`${out}/.git`)) run("git", ["clone", SITE, out]);
else run("git", ["pull", "--ff-only", "origin", "main"], out);

for (const name of fs.readdirSync(out)) if (name !== ".git") fs.rmSync(`${out}/${name}`, { recursive: true });
fs.cpSync(`${root}dist`, out, { recursive: true });
fs.writeFileSync(`${out}/.nojekyll`, ""); // serve the files as they are

run("git", ["add", "-A"], out);
if (!read("git", ["status", "--porcelain"], out)) {
  console.log("Nothing changed. The site is up to date.");
} else {
  run("git", ["commit", "-q", "-m", `Publish ${read("git", ["log", "-1", "--format=%h %s"])}`], out);
  run("git", ["push", "origin", "HEAD:main"], out);
  console.log("Pushed. The site shows it in about a minute.");
}
