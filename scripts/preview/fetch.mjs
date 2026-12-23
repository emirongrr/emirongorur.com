// Preloaded by index.mjs: answers the site's blog queries from the draft copy.
import fs from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

// groq-js is a dependency of sanity.
const require = createRequire(`${process.cwd()}/node_modules/sanity/package.json`);
const { parse, evaluate } = await import(
  pathToFileURL(require.resolve("groq-js")).href
);
const realFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = new URL(typeof input === "string" ? input : (input.url ?? input));
  const query = url.searchParams.get("query");
  if (
    !url.hostname.endsWith(".sanity.io") ||
    !url.pathname.includes("/data/query/") ||
    !query?.includes('"Post"')
  ) {
    return realFetch(input, init);
  }

  const params = {};
  for (const [key, value] of url.searchParams) {
    if (key.startsWith("$")) params[key.slice(1)] = JSON.parse(value);
  }
  const dataset = JSON.parse(
    fs.readFileSync(process.env.DRAFT_PREVIEW_STORE, "utf8"),
  );
  const value = await evaluate(parse(query, { params }), { dataset, params });
  return Response.json({ result: await value.get(), ms: 1 });
};
