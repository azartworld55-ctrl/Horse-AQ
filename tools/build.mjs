// Bundles src/main.ts -> packs/behavior_pack/scripts/main.js with esbuild.
import { build } from "esbuild";
import { mkdirSync } from "node:fs";

const release = process.argv.includes("--release");
mkdirSync("packs/behavior_pack/scripts", { recursive: true });

const result = await build({
  entryPoints: ["src/main.ts"],
  bundle: true,
  format: "esm",
  target: "es2022",
  platform: "neutral",
  outfile: "packs/behavior_pack/scripts/main.js",
  minify: release,
  sourcemap: release ? false : "inline",
  external: ["@minecraft/server", "@minecraft/server-ui"],
  logLevel: "info",
  metafile: true,
});

const bytes = Object.values(result.metafile.outputs)[0]?.bytes ?? 0;
console.log(`build ok: packs/behavior_pack/scripts/main.js (${bytes} bytes, ${release ? "release" : "debug"})`);
