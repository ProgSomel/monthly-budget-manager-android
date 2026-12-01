// Builds the website's UI as a static bundle for the Android app, WITHOUT
// touching the website repo: the frontend sources are copied into .web/
// (gitignored), given a static-export next.config.js, built there, and the
// result is copied into www/ for Capacitor.
//
// Env:
//   API_BASE_URL   public backend URL (required for release builds)
//   FRONTEND_DIR   path to the website's frontend (default ../monthly-budget-manager/frontend)
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const loadEnv = (file) => {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
};
loadEnv(join(root, ".env"));

const frontend = resolve(root, process.env.FRONTEND_DIR || "../monthly-budget-manager/frontend");
const apiBase = process.env.API_BASE_URL;
const stage = join(root, ".web");
const www = join(root, "www");

if (!existsSync(join(frontend, "package.json"))) {
  console.error(`Website frontend not found at ${frontend}. Set FRONTEND_DIR.`);
  process.exit(1);
}
if (!apiBase) {
  console.error("API_BASE_URL is not set. Put it in .env (see .env.example).");
  process.exit(1);
}
if (!apiBase.startsWith("https://")) {
  console.warn(`Warning: API_BASE_URL is ${apiBase}; Android blocks plain http by default.`);
}

// Fresh copy of the sources, keeping .web/node_modules between builds.
for (const entry of ["app", "components", "lib", "public"]) rmSync(join(stage, entry), { recursive: true, force: true });
rmSync(join(stage, ".next"), { recursive: true, force: true });
rmSync(join(stage, "out"), { recursive: true, force: true });
const copy = ["app", "components", "lib", "public", "package.json", "package-lock.json",
  "jsconfig.json", "tailwind.config.js", "postcss.config.js"];
for (const entry of copy) {
  const src = join(frontend, entry);
  if (existsSync(src)) cpSync(src, join(stage, entry), { recursive: true });
}

writeFileSync(
  join(stage, "next.config.js"),
  `module.exports = { output: "export", trailingSlash: true, images: { unoptimized: true } };\n`,
);

const run = (cmd, env = {}) =>
  execSync(cmd, { cwd: stage, stdio: "inherit", env: { ...process.env, ...env } });

run("npm ci --no-audit --no-fund");
run("npx next build", { NEXT_PUBLIC_API_BASE_URL: apiBase, NEXT_TELEMETRY_DISABLED: "1" });

rmSync(www, { recursive: true, force: true });
cpSync(join(stage, "out"), www, { recursive: true });

// Android-only: a tiny script that reports the web UI's light/dark theme to
// the native AppTheme plugin so the system bars match. Added to every page.
cpSync(join(root, "scripts", "app-theme.js"), join(www, "app-theme.js"));
const injectInto = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) injectInto(p);
    else if (entry.name.endsWith(".html")) {
      const html = readFileSync(p, "utf8");
      if (!html.includes("</head>")) throw new Error(`No </head> in ${p}`);
      writeFileSync(p, html.replace("</head>", '<script src="/app-theme.js"></script></head>'));
    }
  }
};
injectInto(www);
console.log(`\nWeb bundle ready in www/ (API: ${apiBase})`);
