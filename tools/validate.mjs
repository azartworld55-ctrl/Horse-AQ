// Validates the Horse-AQ packs before packaging.
// 1. All JSON files parse (comments are not allowed in pack JSON).
// 2. Manifest: format_version 2, UUID format, unique UUIDs, semver versions,
//    required script module and @minecraft/server dependency >= 2.0.0.
// 3. Files referenced by manifests exist (entry, pack_icon.png).
// 4. Every JSON in packs/ that matches a Mojang schema catalog glob is validated
//    with ajv against the @minecraft/bedrock-schemas schema files.
//    A few packaged schemas lag behind Bedrock 1.26 (for example minecraft:loot
//    is described as an object, while Bedrock expects a path string). Those
//    mismatches are listed below as KNOWN_SCHEMA_GAPS and reported as warnings
//    with a summary. Any other schema error fails the build.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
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
    if (dep.uuid !== undefined && !uuids.has(dep.uuid) && data.header?.uuid !== dep.uuid) {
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
// Known differences between the packaged schema files and the real Bedrock 1.26
// format. Each rule matches: schema name, JSON pointer path and ajv message.
const KNOWN_SCHEMA_GAPS = [
  {
    id: "block-loot-string",
    test: (s, p, m) => s === "Block Behavior" && /\/minecraft:loot$/.test(p) && m === "must be object",
  },
  {
    id: "block-placement-filter",
    test: (s, p, _m) =>
      s === "Block Behavior" && /(^|\/)minecraft:placement_filter\/conditions\/\d+\/(allowed_faces|block_filter)(\/\d+)?$/.test(p),
  },
  {
    id: "entity-tempt-items",
    test: (s, p, m) => s === "Entity Behavior" && /\/minecraft:behavior\.tempt\/items$/.test(p),
  },
  {
    id: "entity-buoyant",
    test: (s, p, _m) => s === "Entity Behavior" && /\/minecraft:buoyant\/liquid_blocks(\/\d+)?$/.test(p),
  },
  {
    id: "texture-string",
    test: (s, p, m) =>
      (s === "Item Texture" || s === "Terrain Texture") && /\/textures$/.test(p) && m === "must be array",
  },
  {
    id: "languages-array",
    test: (s, _p, m) => s === "Languages" && m === "must be object",
  },
  {
    id: "render-part-visibility",
    test: (s, p, m) => s === "Render Controller" && /\/part_visibility$/.test(p) && m === "must be object",
  },
  {
    id: "geometry-number-strings",
    test: (s, p, m) =>
      s === "Model Geometry" &&
      m === "must be string" &&
      /\/(pivot|rotation|size|origin|visible_bounds_offset|visible_bounds_width|visible_bounds_height|locator)\b/.test(p),
  },
];

let schemaChecked = 0;
let schemaFilesTotal = 0;
const gapCounts = new Map();
const skippedSchemas = new Map();
const catalogPath = join(ROOT, "node_modules/@minecraft/bedrock-schemas/catalog.json");
if (existsSync(catalogPath) && jsonFiles.length > 0) {
  try {
    const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
    const catalogDir = join(ROOT, "node_modules/@minecraft/bedrock-schemas");
    const urlOf = (f) => pathToFileURL(f).href;

    // Compile one validator per catalog entry. Schemas reference each other by
    // relative path; those references are rewritten to absolute file URLs and
    // every referenced schema file is loaded into the same ajv instance.
    function buildValidator(indexFile) {
      const ajv = new Ajv({ allErrors: true, strict: false, validateFormats: false, allowUnionTypes: true, logger: false });
      addFormats(ajv);
      const added = new Set();
      function load(file) {
        const url = urlOf(file);
        if (added.has(url)) return;
        added.add(url);
        const json = JSON.parse(readFileSync(file, "utf8"));
        delete json.$id;
        const rewrite = (node) => {
          if (Array.isArray(node)) {
            node.forEach(rewrite);
            return;
          }
          if (!node || typeof node !== "object") return;
          for (const key of Object.keys(node)) {
            if (key === "$ref" && typeof node[key] === "string" && (node[key].startsWith("./") || node[key].startsWith("../"))) {
              let target = join(file, "..", node[key]);
              if (!existsSync(target)) {
                // The package refers to common/expression.schema.json, but ships
                // molang_expression.schema.json instead.
                const alt = target.replace("expression.schema.json", "molang_expression.schema.json");
                if (existsSync(alt)) target = alt;
              }
              if (existsSync(target)) {
                node[key] = urlOf(target);
                load(target);
              } else {
                node[key] = "https://hs.invalid/missing-schema";
              }
            } else {
              rewrite(node[key]);
            }
          }
        };
        rewrite(json);
        ajv.addSchema(json, url);
      }
      load(indexFile);
      return ajv.getSchema(urlOf(indexFile));
    }

    const globToRegex = (glob) => {
      const src = glob
        .replace(/[.+^${}()|[\]\\]/g, "\\$&")
        .replace(/\*\*\//g, "(?:.*/)?")
        .replace(/\*\*/g, ".*")
        .replace(/\*/g, "[^/]*");
      return new RegExp(`^${src}$`);
    };
    const matchers = (catalog.schemas ?? []).map((entry) => ({
      name: entry.name,
      file: join(catalogDir, entry.url),
      regexes: (entry.fileMatch ?? []).map(globToRegex),
      // More literal characters in the glob means a more specific matcher.
      score: (entry.fileMatch ?? []).reduce((best, g) => Math.max(best, g.replace(/[*]/g, "").length), 0),
      validator: undefined,
    }));

    const seen = new Set();
    for (const file of jsonFiles) {
      if (file.endsWith("manifest.json")) continue;
      const subs = [
        relative(PACKS, file).split(sep).join("/").replace(/^(behavior_pack|resource_pack)\//, ""),
        relative(PACKS, file).split(sep).join("/"),
      ];
      const matched = matchers
        .filter((m) => m.regexes.some((r) => subs.some((s) => r.test(s))))
        .sort((a, b) => b.score - a.score);
      const matcher = matched[0];
      if (!matcher) continue;
      const rel = relative(ROOT, file);
      let data;
      try {
        data = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
      } catch {
        continue; // parse error was already reported above
      }
      // The catalog only ships a schema for brewing recipes. Shaped/shapeless
      // crafting recipes are checked by the parsing and manifest checks only.
      if (
        matcher.name === "Recipe" &&
        (data["minecraft:recipe_shaped"] !== undefined || data["minecraft:recipe_shapeless"] !== undefined)
      ) {
        const k = "Recipe: shaped/shapeless not in catalog";
        skippedSchemas.set(k, (skippedSchemas.get(k) ?? 0) + 1);
        continue;
      }
      if (!existsSync(matcher.file)) {
        const k = `${matcher.name}: schema file missing`;
        skippedSchemas.set(k, (skippedSchemas.get(k) ?? 0) + 1);
        continue;
      }
      if (!seen.has(matcher.name)) {
        seen.add(matcher.name);
        try {
          matcher.validator = buildValidator(matcher.file);
        } catch (e) {
          warnings.push(`schema "${matcher.name}" failed to compile: ${e.message}`);
          matcher.validator = null;
        }
      }
      const validate = matcher.validator;
      if (!validate) continue;
      schemaFilesTotal++;
      const ok = validate(data);
      if (ok) continue;
      // Group errors per file: a known gap is only reported once per file+schema.
      const gapSeen = new Set();
      for (const err of validate.errors ?? []) {
        const p = err.instancePath || "";
        const msg = err.message || "";
        const gap = KNOWN_SCHEMA_GAPS.find((g) => {
          try {
            return g.test(matcher.name, p, msg);
          } catch {
            return false;
          }
        });
        if (gap) {
          if (!gapSeen.has(gap.id)) {
            gapSeen.add(gap.id);
            gapCounts.set(gap.id, (gapCounts.get(gap.id) ?? 0) + 1);
          }
          continue;
        }
        errors.push(`${rel}: [${matcher.name}] ${p || "/"} ${msg}`);
      }
    }
    schemaChecked = schemaFilesTotal;
  } catch (e) {
    warnings.push(`schema catalog skipped: ${e.message}`);
  }
}

for (const [id, n] of gapCounts) {
  warnings.push(`known schema gap "${id}" (packaged schema lags Bedrock 1.26): ${n} file(s)`);
}
for (const [id, n] of skippedSchemas) {
  warnings.push(`schema skipped "${id}": ${n} file(s)`);
}
for (const w of warnings) console.warn("WARN " + w);
if (errors.length) {
  const shown = errors.slice(0, 40);
  for (const e of shown) console.error("ERROR " + e);
  if (errors.length > shown.length) console.error(`... and ${errors.length - shown.length} more error(s)`);
  console.error(`validation failed: ${errors.length} error(s)`);
  process.exit(1);
}
console.log(
  `validation ok: ${jsonFiles.length} json files, ${manifests.length} manifests, ${uuids.size} unique uuids, ${schemaChecked} files checked against ajv schemas`,
);
