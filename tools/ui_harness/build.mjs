// Bundles src + UI bridge with fake @minecraft modules for headless checks.
import { build } from "esbuild";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
export const OUT_FILE = path.join(root, "out/ui_harness/bundle.mjs");

export async function buildHarness() {
  mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  await build({
    entryPoints: [path.join(here, "bridge.mjs")],
    bundle: true,
    format: "esm",
    target: "es2022",
    platform: "node",
    outfile: OUT_FILE,
    alias: {
      "@minecraft/server": path.join(here, "mock_server.mjs"),
      "@minecraft/server-ui": path.join(here, "mock_ui.mjs"),
    },
    logLevel: "warning",
  });
  return OUT_FILE;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const f = await buildHarness();
  console.log(`harness built: ${path.relative(root, f)}`);
}
