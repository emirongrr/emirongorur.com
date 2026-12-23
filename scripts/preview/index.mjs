/**
 * Local preview of unpublished posts: npm run preview
 *
 * Runs the real site on http://localhost:3987 with drafts included, and reads
 * the latest drafts on every page load. Needs `npx sanity login` once. It only
 * reads from Sanity and never changes the live site.
 */
import { execFile, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import net from "node:net";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const PORT = 3987; // Also used by the Studio button in src/sanity/PostInput.tsx.
const NEXT_PORT = 3988;
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const require = createRequire(path.join(root, "package.json"));
require("@next/env").loadEnvConfig(root, true);

const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "keunudgs";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const store = path.join(root, "node_modules/.cache/draft-preview.json");
const sanityRoot = path.join(root, "node_modules/sanity");
const { bin } = JSON.parse(
  fs.readFileSync(path.join(sanityRoot, "package.json"), "utf8"),
);
const sanityBin = path.join(sanityRoot, bin.sanity ?? bin);

function readDrafts() {
  const args = [
    ...[sanityBin, "documents", "query"],
    '*[_type in ["Post", "author", "sanity.imageAsset"]]',
    ...["--project", project, "--dataset", dataset],
    // This version still returns drafts by default.
    ...["--api-version", "2021-06-07"],
  ];
  return new Promise((resolve, reject) => {
    execFile(
      process.execPath,
      args,
      { cwd: root, maxBuffer: 5e7 },
      (error, stdout, stderr) => {
        if (error) return reject(new Error(stderr || error.message));
        const posts = new Map();
        for (const doc of JSON.parse(stdout.slice(stdout.indexOf("[")))) {
          const isDraft = doc._id.startsWith("drafts.");
          const _id = doc._id.replace(/^drafts\./, "");
          if (!isDraft && posts.has(_id)) continue;
          if (doc._type === "Post") doc.isPublished = true;
          posts.set(_id, { ...doc, _id });
        }
        fs.mkdirSync(path.dirname(store), { recursive: true });
        fs.writeFileSync(store, JSON.stringify([...posts.values()]));
        resolve();
      },
    );
  });
}

let pending = null;
const refresh = () =>
  (pending ??= readDrafts().finally(() => (pending = null)));

console.log("Reading drafts from Sanity...");
try {
  await refresh();
} catch (error) {
  console.error(`${error.message}\nTry: npx sanity login`);
  process.exit(1);
}

const next = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    ...["dev", "-p", String(NEXT_PORT), "-H", "localhost"],
  ],
  {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_SANITY_PROJECT_ID: project,
      NEXT_PUBLIC_SANITY_DATASET: dataset,
      DRAFT_PREVIEW_STORE: store,
      NODE_OPTIONS: `--import ${pathToFileURL(path.join(here, "fetch.mjs")).href}`,
    },
  },
);
next.on("exit", (code) => {
  process.exit(code ?? 0);
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => next.kill());
}

const server = http.createServer(async (req, res) => {
  const headers = { ...req.headers };
  if (req.headers.accept?.includes("text/html")) {
    await refresh().catch((error) => console.error(error.message));
    // Makes `next dev` skip its data cache, so a plain reload shows new edits.
    headers["cache-control"] = "no-cache";
  }
  const upstream = http.request(
    { host: "localhost", port: NEXT_PORT, method: req.method, path: req.url, headers },
    (reply) => {
      res.writeHead(reply.statusCode, reply.headers);
      reply.pipe(res);
    },
  );
  upstream.on("error", () => {
    if (!res.headersSent) res.writeHead(502, { "Retry-After": "2" });
    res.end("The preview is still starting. Reload in a few seconds.");
  });
  req.pipe(upstream);
});

// Hot reload uses a WebSocket.
server.on("upgrade", (req, socket, head) => {
  const upstream = net.connect(NEXT_PORT, "localhost", () => {
    const lines = [`${req.method} ${req.url} HTTP/1.1`];
    for (let i = 0; i < req.rawHeaders.length; i += 2) {
      lines.push(`${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}`);
    }
    upstream.write(`${lines.join("\r\n")}\r\n\r\n`);
    upstream.write(head);
    upstream.pipe(socket).pipe(upstream);
  });
  upstream.on("error", () => socket.destroy());
  socket.on("error", () => upstream.destroy());
});

server.on("error", (error) => {
  console.error(error.message);
  next.kill();
});
// Loopback only: drafts must not be reachable from the local network.
server.listen(PORT, "localhost", () =>
  console.log(`Draft preview: http://localhost:${PORT}`),
);
