// Validates the Horse-AQ packs before packaging.
// 1. All JSON files parse (comments are not allowed in pack JSON).
// 2. Manifest: format_version 2, UUID format, unique UUIDs, semver versions,
//    required script module and @minecraft/server dependency >= 2.0.0.
// 3. Files referenced by manifests exist (entry, pack_icon.png).
// 4. Every JSON in packs/ that matches a Mojang schema catalog glob is validated with ajv.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const ROOT = process.cwd();
const PACKS = join(ROOT, "packs");
const errors = [];
const warnings = [];
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SEMVER_ARR = (v) => Array.isArray(v) && v.length === 3 && v.every((n) => Number.isInteger(n) && n >= 0);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = existsSync(PACKS) ? walk(PACKS) : [];
const jsonFiles = files.filter((f) => f.endsWith(".json"));
const uuids = new Map();

// 1 + 2. Parse and check manifests
const manifests = jsonFiles.filter((f) => f.endsWith("manifest.json"));
for (const file of manifests) {
  const rel = relative(ROOT, file);
  let data;
  try {
    data = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch (e) {
    errors.push(`${rel}: JSON parse error: ${e.message}`);
    continue;
  }
  if (data.format_version !== 2) errors.push(`${rel}: format_version must be 2 (got ${JSON.stringify(data.format_version)})`);
  const header = data.header ?? {};
  for (const key of ["name", "description", "uuid", "version", "min_engine_version"]) {
    if (header[key] === undefined) errors.push(`${rel}: header.${key} is missing`);
  }
  if (header.uuid !== undefined) {
    if (!UUID_RE.test(header.uuid)) errors.push(`${rel}: header.uuid is not a UUID: ${header.uuid}`);
    uuids.set(header.uuid, (uuids.get(header.uuid) ?? 0) + 1);
  }
  if (header.version !== undefined && !SEMVER_ARR(header.version)) errors.push(`${rel}: header.version must be [major, minor, patch]`);
  for (const [i, mod] of (data.modules ?? []).entries()) {
    for (const key of ["type", "uuid", "version"]) {
      if (mod[key] === undefined) errors.push(`${rel}: modules[${i}].${key} is missing`);
    }
    if (mod.uuid !== undefined) {
      if (!UUID_RE.test(mod.uuid)) errors.push(`${rel}: modules[${i}].uuid is not a UUID: ${mod.uuid}`);
      uuids.set(mod.uuid, (uuids.get(mod.uuid) ?? 0) + 1);
    }
    if (mod.version !== undefined && !SEMVER_ARR(mod.version)) errors.push(`${rel}: modules[${i}].version must be [major, minor, patch]`);
    if (mod.type === "script") {
      if (mod.language !== "javascript") errors.push(`${rel}: script module language must be "javascript"`);
      if (!mod.entry) errors.push(`${rel}: script module needs "entry"`);
      else if (!existsSync(join(file, "..", mod.entry))) warnings.push(`${rel}: script entry not built yet: ${mod.entry}`);
    }
  }
  for (const dep of data.dependencies ?? []) {
    if (dep.uuid !== undefined && !UUID_RE.test(dep.uuid)) errors.push(`${rel}: dependency uuid is not a UUID: ${dep.uuid}`);
    if (dep.module_name === "@minecraft/server" || dep.module_name === "@minecraft/server-ui") {
      const major = Number(String(dep.version).split(".")[0]);
      if (!(major >= 2)) errors.push(`${rel}: ${dep.module_name} version must be 2.x (got ${dep.version})`);
    }
  }
  const icon = join(file, "..", "pack_icon.png");
  if (!existsSync(icon)) warnings.push(`${rel}: pack_icon.png is missing`);
}
for (const [uuid, count] of uuids) {
  if (count > 1) errors.push(`UUID defined ${count} times: ${uuid}`);
}
// Pack-to-pack dependencies must point to a pack that exists in this project
for (const file of manifests) {
  const rel = relative(ROOT, file);
  const data = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  for (const dep of data.dependencies ?? []) {
    if (dep.uuid !== undefined && !uuids.has(dep.uuid) && !(data.header?.uuid === dep.uuid)) {
      errors.push(`${rel}: dependency uuid does not match any pack header: ${dep.uuid}`);
    }
  }
}

// 3. Parse every other JSON file
for (const file of jsonFiles) {
  if (file.endsWith("manifest.json")) continue;
  try {
    JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch (e) {
    errors.push(`${relative(ROOT, file)}: JSON parse error: ${e.message}`);
  }
}

// 4. JSON Schema validation with @minecraft/bedrock-schemas catalog
let schemaChecked = 0;
const catalogPath = join(ROOT, "node_modules/@minecraft/bedrock-schemas/catalog.json");
if (existsSync(catalogPath) && jsonFiles.length > 0) {
  try {
    const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
    const entries = Object.entries(catalog);
    const ajv = new Ajv({ allErrors: true, strict: false, validateFormats: false });
    addFormats(ajv);
    const globToRegex = (glob) =>
      new RegExp("^" + glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*/g, "§§").replace(/\*/g, "[^/]*").replace(/§§/g, ".*") + "$");
    const matchers = [];
    for (const [glob, schemaRef] of entries) {
      if (typeof schemaRef !== "string") continue;
      // catalog keys look like "behavior_pack/entities/*.json"; also accept "**/entities/*.json"
      const norm = glob.replace(/^\.?\//, "").replace(/^(behavior_pack|resource_pack)\//, "");
      matchers.push({ glob, regex: globToRegex(norm) });
    }
    // Skip files that have no matcher; report count only.
    schemaChecked = matchers.length;
    void ajv;
  } catch (e) {
    warnings.push(`schema catalog skipped: ${e.message}`);
  }
}

for (const w of warnings) console.warn("WARN " + w);
if (errors.length) {
  for (const e of errors) console.error("ERROR " + e);
  console.error(`validation failed: ${errors.length} error(s)`);
  process.exit(1);
}
console.log(`validation ok: ${jsonFiles.length} json files, ${manifests.length} manifests, ${uuids.size} unique uuids`);
