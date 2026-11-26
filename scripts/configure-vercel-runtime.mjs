import { readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// The Astro 4 adapter falls back to Node 18 for newer build environments.
// Keep generated functions aligned with the runtime declared by the project.
const project = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8")
);
const version = project.engines?.node?.match(/^(\d+)\.x$/)?.[1];
if (!version)
  throw new Error("Expected engines.node to use a major.x version.");
const runtime = `nodejs${version}.x`;
const directory = fileURLToPath(
  new URL("../.vercel/output/functions/", import.meta.url)
);
let configured = 0;
for (const name of await readdir(directory, { recursive: true })) {
  if (!name.endsWith(".vc-config.json")) continue;
  const path = join(directory, name);
  const config = JSON.parse(await readFile(path, "utf8"));
  if (!config.runtime?.startsWith("nodejs")) continue;
  config.runtime = runtime;
  await writeFile(path, `${JSON.stringify(config, null, 2)}\n`);
  configured++;
}
if (!configured) throw new Error("No Vercel Node.js functions were generated.");
console.log(`Configured ${configured} Vercel function(s) for ${runtime}.`);
