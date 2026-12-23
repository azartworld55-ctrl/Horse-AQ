import { world, ItemStack } from "@minecraft/server";
import * as S from "./state";
import { BREEDS } from "./breeds";

const STRUCT_CD = "hs:struct_cd";
const NORMAL = BREEDS.filter((b) => !b.mythical);

function put(dim: any, x: number, y: number, z: number, type: string): void {
  try {
    dim.setBlockType({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) }, type);
  } catch {
    // chunk is not loaded
  }
}

function topSolid(dim: any, x: number, y: number, z: number): number {
  for (let dy = 10; dy >= -12; dy--) {
    try {
      const b = dim.getBlock({ x: Math.floor(x), y: Math.floor(y + dy), z: Math.floor(z) });
      if (!b) continue;
      if (b.isSolid && b.typeId !== "minecraft:water" && b.typeId !== "minecraft:flowing_water" && b.typeId !== "minecraft:leaves" && b.typeId !== "minecraft:oak_leaves") {
        return Math.floor(y + dy) + 1;
      }
    } catch {
      // ignore
    }
  }
  return Math.floor(y);
}

function findSite(dim: any, px: number, py: number, pz: number): { x: number; y: number; z: number } | undefined {
  for (let attempt = 0; attempt < 6; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 28 + Math.random() * 14;
    const x = Math.floor(px + Math.cos(angle) * dist);
    const z = Math.floor(pz + Math.sin(angle) * dist);
    const y = topSolid(dim, x, py + 3, z);
    let ok = true;
    let sum = 0;
    let n = 0;
    for (let dx = -4; dx <= 4 && ok; dx += 2) {
      for (let dz = -4; dz <= 4 && ok; dz += 2) {
        const gy = topSolid(dim, x + dx, y + 2, z + dz);
        if (Math.abs(gy - y) > 1) ok = false;
        sum += gy;
        n++;
      }
    }
    if (!ok || n === 0) continue;
    const gy = Math.floor(sum / n);
    try {
      const ground = dim.getBlock({ x, y: gy - 1, z });
      if (!ground) continue;
      const t: string = ground.typeId;
      if (t.includes("water") || t.includes("lava") || t.includes("leaves") || t === "minecraft:ice" || t === "minecraft:packed_ice") continue;
    } catch {
      continue;
    }
    return { x, y: gy, z };
  }
  return undefined;
}

function chest(dim: any, x: number, y: number, z: number, loot: [string, number][]): void {
  put(dim, x, y, z, "minecraft:chest");
  let placed = false;
  try {
    const blk: any = dim.getBlock({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) });
    const comp = blk?.getComponent("minecraft:inventory") ?? blk?.getComponent("inventory");
    const container = comp?.container;
    if (container) {
      for (const [id, n] of loot) {
        try {
          container.addItem(new ItemStack(id, n));
          placed = true;
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore
  }
  if (!placed) {
    for (const [id, n] of loot) {
      try {
        dim.spawnItem(new ItemStack(id, n), { x: x + 0.5, y: y + 1.2, z: z + 0.5 });
      } catch {
        // ignore
      }
    }
  }
}

function spawn(dim: any, typeId: string, x: number, y: number, z: number, baby = false): any {
  try {
    const e = dim.spawnEntity(typeId, { x: x + 0.5, y, z: z + 0.5 });
    if (baby) {
      try {
        e.triggerEvent("minecraft:entity_born");
      } catch {
        // ignore
      }
    } else {
      S.assignTrait(e);
    }
    return e;
  } catch {
    return undefined;
  }
}

function buildVillageStable(dim: any, x: number, y: number, z: number): void {
  for (let dx = 0; dx <= 8; dx++) for (let dz = 0; dz <= 5; dz++) put(dim, x + dx, y, z + dz, "minecraft:oak_planks");
  for (let dx = 0; dx <= 8; dx++) {
    for (let dy = 1; dy <= 3; dy++) put(dim, x + dx, y + dy, z + 5, dy === 3 ? "minecraft:oak_log" : "minecraft:oak_planks");
    for (let dz = 0; dz <= 5; dz++) put(dim, x + dx, y + 4, z + dz, "minecraft:oak_slab");
  }
  for (const dx of [0, 4, 8]) for (let dy = 1; dy <= 3; dy++) put(dim, x + dx, y + dy, z, dy === 3 ? "minecraft:oak_log" : "minecraft:oak_fence");
  put(dim, x + 1, y + 1, z + 4, "hs:stall");
  put(dim, x + 7, y + 1, z + 4, "hs:stall");
  put(dim, x + 2, y + 1, z + 4, "hs:feed_trough");
  put(dim, x + 6, y + 1, z + 4, "hs:water_trough");
  put(dim, x + 8, y + 1, z + 2, "hs:saddle_rack");
  put(dim, x + 4, y + 1, z + 1, "hs:hitching_post");
  chest(dim, x + 4, y + 1, z + 4, [
    ["hs:oats", 8],
    ["minecraft:saddle", 1],
    ["minecraft:apple", 4],
    ["hs:iron_horseshoe", 1],
    ["minecraft:lead", 1],
  ]);
  spawn(dim, "hs:farrier", x + 3, y + 1, z + 2);
}

function buildWildPaddock(dim: any, x: number, y: number, z: number): void {
  for (let dx = 0; dx <= 10; dx++) {
    for (let dz = 0; dz <= 10; dz++) {
      const edge = dx === 0 || dz === 0 || dx === 10 || dz === 10;
      if (!edge) continue;
      if (dx >= 5 && dx <= 6 && dz === 0) {
        put(dim, x + dx, y, z + dz, "hs:paddock_gate");
        continue;
      }
      if (Math.random() < 0.08) continue;
      put(dim, x + dx, y, z + dz, "minecraft:oak_fence");
      put(dim, x + dx, y + 1, z + dz, "minecraft:oak_fence");
    }
  }
  put(dim, x + 2, y, z + 5, "hs:water_trough");
  put(dim, x + 8, y, z + 5, "hs:feed_trough");
  put(dim, x + 4, y, z - 1, "hs:hitching_post");
  const br = NORMAL[Math.floor(Math.random() * NORMAL.length)];
  const horses: any[] = [];
  let leaderId: string | undefined;
  for (let i = 0; i < 3; i++) {
    const h = spawn(dim, `hs:${br.id}`, x + 2 + i * 3, y + 1, z + 3 + (i % 2) * 3);
    if (h && i === 0) {
      leaderId = h.id;
      try {
        h.nameTag = "Вожак";
      } catch {
        // ignore
      }
    } else if (h && leaderId) {
      try {
        h.setDynamicProperty(S.K.herdLeader, leaderId);
      } catch {
        // ignore
      }
    }
    horses.push(h);
  }
  const foal = spawn(dim, `hs:${br.id}`, x + 5, y + 1, z + 7, true);
  if (foal && leaderId) {
    try {
      foal.setDynamicProperty(S.K.mother, leaderId);
    } catch {
      // ignore
    }
  }
}

function buildAbandonedRanch(dim: any, x: number, y: number, z: number): void {
  for (let dx = 0; dx <= 8; dx++) {
    for (let dz = 0; dz <= 6; dz++) {
      if ((dx + dz) % 2 === 0) put(dim, x + dx, y, z + dz, Math.random() < 0.25 ? "minecraft:coarse_dirt" : "minecraft:spruce_planks");
    }
  }
  for (let dx = 0; dx <= 8; dx++) {
    for (let dz = 0; dz <= 6; dz++) {
      if (dx !== 0 && dx !== 8 && dz !== 0 && dz !== 6) continue;
      if (Math.random() < 0.45) continue;
      put(dim, x + dx, y + 1, z + dz, "minecraft:spruce_fence");
    }
  }
  put(dim, x + 1, y + 1, z + 5, "hs:stall");
  put(dim, x + 7, y + 1, z + 5, "hs:stall");
  put(dim, x + 4, y + 1, z + 5, "hs:saddle_rack");
  put(dim, x + 3, y + 1, z + 2, "hs:feed_trough");
  chest(dim, x + 5, y + 1, z + 2, [
    ["hs:iron_horseshoe", 1],
    ["hs:gold_horseshoe", 1],
    ["hs:contract_book", 1],
    ["hs:oat_seeds", 3],
    ["minecraft:bread", 2],
  ]);
  put(dim, x + 2, y + 1, z + 1, "minecraft:short_grass");
  put(dim, x + 6, y + 1, z + 4, "minecraft:short_grass");
}

function buildNomadCamp(dim: any, x: number, y: number, z: number): void {
  // two wool tents
  for (let dx = 1; dx <= 3; dx++) {
    for (let dz = 1; dz <= 4; dz++) put(dim, x + dx, y + 1, z + dz, "minecraft:white_wool");
  }
  for (let dx = 1; dx <= 3; dx++) put(dim, x + dx, y + 2, z + 1, "minecraft:white_wool");
  for (let dx = 1; dx <= 3; dx++) for (let dz = 1; dz <= 4; dz++) if (dx === 2) put(dim, x + dx, y + 2, z + dz, "minecraft:red_wool");
  for (let dx = 5; dx <= 7; dx++) {
    for (let dz = 2; dz <= 5; dz++) put(dim, x + dx, y + 1, z + dz, "minecraft:yellow_wool");
  }
  for (let dx = 5; dx <= 7; dx++) for (let dz = 2; dz <= 5; dz++) if (dx === 6) put(dim, x + dx, y + 2, z + dz, "minecraft:orange_wool");
  put(dim, x + 4, y + 1, z + 3, "minecraft:campfire");
  put(dim, x + 4, y + 1, z + 5, "minecraft:oak_log");
  put(dim, x + 4, y + 1, z, "hs:hitching_post");
  put(dim, x + 2, y + 1, z + 6, "hs:feed_trough");
  chest(dim, x + 6, y + 1, z + 1, [
    ["hs:oat_mash", 1],
    ["hs:sugar_cube", 2],
    ["hs:oats", 4],
    ["minecraft:emerald", 2],
  ]);
  spawn(dim, "hs:trader", x + 3, y + 1, z + 3);
}

function buildDawnSanctuary(dim: any, x: number, y: number, z: number): void {
  for (let dx = 0; dx <= 8; dx++) for (let dz = 0; dz <= 8; dz++) put(dim, x + dx, y, z + dz, "minecraft:quartz_block");
  for (const [dx, dz] of [[0, 0], [8, 0], [0, 8], [8, 8]]) {
    for (let dy = 1; dy <= 4; dy++) put(dim, x + dx, y + dy, z + dz, "minecraft:quartz_pillar");
    put(dim, x + dx, y + 5, z + dz, "minecraft:glowstone");
  }
  for (const [dx, dz] of [[4, 0], [4, 8], [0, 4], [8, 4]]) {
    put(dim, x + dx, y + 1, z + dz, "minecraft:quartz_pillar");
    put(dim, x + dx, y + 2, z + dz, "minecraft:glowstone");
  }
  const flowers: [number, number, string][] = [
    [1, 1, "minecraft:poppy"], [7, 1, "minecraft:dandelion"], [1, 7, "minecraft:cornflower"], [7, 7, "minecraft:lily_of_the_valley"],
    [4, 4, "minecraft:pink_tulip"], [2, 4, "minecraft:azure_bluet"], [6, 4, "minecraft:oxeye_daisy"],
  ];
  for (const [dx, dz, f] of flowers) {
    put(dim, x + dx, y + 1, z + dz, f);
  }
  const br = BREEDS.find((b) => b.id === (Math.random() < 0.5 ? "unicorn" : "pegasus"));
  if (br) {
    const e = spawn(dim, `hs:${br.id}`, x + 4, y + 1, z + 4);
    if (e) {
      try {
        e.nameTag = br.name.ru;
      } catch {
        // ignore
      }
    }
  }
}

function buildAshAltar(dim: any, x: number, y: number, z: number): void {
  for (let dx = 0; dx <= 8; dx++) for (let dz = 0; dz <= 8; dz++) put(dim, x + dx, y, z + dz, "minecraft:blackstone");
  for (const [dx, dz] of [[0, 0], [8, 0], [0, 8], [8, 8]]) {
    for (let dy = 1; dy <= 3; dy++) put(dim, x + dx, y + dy, z + dz, "minecraft:polished_basalt");
    put(dim, x + dx, y + 4, z + dz, "minecraft:shroomlight");
    put(dim, x + dx, y + 1, z + dz, "minecraft:magma");
  }
  for (const [dx, dz] of [[4, 4], [3, 4], [5, 4], [4, 3], [4, 5]]) put(dim, x + dx, y + 1, z + dz, "minecraft:gilded_blackstone");
  put(dim, x + 4, y + 2, z + 4, "minecraft:shroomlight");
  const br = BREEDS.find((b) => b.id === (Math.random() < 0.5 ? "infernal" : "phantom_steed"));
  if (br) {
    const e = spawn(dim, `hs:${br.id}`, x + 4, y + 1, z + 2);
    if (e) {
      try {
        e.nameTag = br.name.ru;
      } catch {
        // ignore
      }
    }
  }
  chest(dim, x + 1, y + 1, z + 7, [["minecraft:golden_apple", 1], ["minecraft:golden_carrot", 2]]);
}

const BUILDERS: { id: string; name: string; weight: number; build: (dim: any, x: number, y: number, z: number) => void }[] = [
  { id: "stable", name: "Деревенская конюшня", weight: 24, build: buildVillageStable },
  { id: "paddock", name: "Дикий загон", weight: 24, build: buildWildPaddock },
  { id: "ranch", name: "Заброшенное ранчо", weight: 20, build: buildAbandonedRanch },
  { id: "camp", name: "Кочевой лагерь", weight: 14, build: buildNomadCamp },
  { id: "sanctuary", name: "Святилище рассвета", weight: 9, build: buildDawnSanctuary },
  { id: "ash_altar", name: "Алтарь пепла", weight: 9, build: buildAshAltar },
];

// v2.1 admin: /scriptevent hs:struct [id] places an old-style simple structure.
export function legacyPlaceNames(): { id: string; title: string }[] {
  return BUILDERS.map((b) => ({ id: b.id, title: b.name }));
}

const LEGACY_ALIASES: Record<string, string> = {
  конюшня: "stable", загон: "paddock", ранчо: "ranch", лагерь: "camp",
  святилище: "sanctuary", святлище: "sanctuary", пепел: "ash_altar", "алтарь_пепла": "ash_altar",
};

export function placeLegacyNear(player: any, rawName?: string): { ok: boolean; text: string } {
  if (!player) return { ok: false, text: "§c[hs] Нужен игрок." };
  let builder: (typeof BUILDERS)[number] | undefined;
  const raw = String(rawName ?? "").trim().toLowerCase().replace(/^hs:/, "");
  if (!raw || raw === "random" || raw === "случайная" || raw === "случайное") {
    builder = pickBuilder();
  } else {
    const id = LEGACY_ALIASES[raw] ?? raw;
    builder = BUILDERS.find((b) => b.id === id || b.name.toLowerCase() === raw);
    if (!builder) {
      return {
        ok: false,
        text: `§c[hs] Неизвестное старое место «${rawName}». §7Доступно: ${BUILDERS.map((b) => b.id).join(", ")}`,
      };
    }
  }
  try {
    const dim = player.dimension;
    if (dim.id !== "minecraft:overworld") {
      return { ok: false, text: "§c[hs] Старые места ставятся только в Верхнем мире." };
    }
    const site = findSite(dim, player.location.x, player.location.y, player.location.z);
    if (!site) return { ok: false, text: "§c[hs] Рядом не нашлось ровного места. Попробуй на открытой поляне." };
    builder.build(dim, site.x, site.y, site.z);
    return {
      ok: true,
      text: `§6[Табуны и Сёдла] §rПостроено старое место: §e${builder.name} §7(${site.x}, ${site.y}, ${site.z})`,
    };
  } catch (e) {
    return { ok: false, text: `§c[hs] Не удалось построить: ${String((e as any)?.message ?? e)}` };
  }
}

function pickBuilder(): (typeof BUILDERS)[number] {
  const total = BUILDERS.reduce((s, b) => s + b.weight, 0);
  let r = Math.random() * total;
  for (const b of BUILDERS) {
    r -= b.weight;
    if (r <= 0) return b;
  }
  return BUILDERS[0];
}

export function tickStructures(): void {
  const players = world.getAllPlayers();
  if (players.length === 0) return;

  // Wandering trader shows up now and then near a player.
  if (Math.random() < 0.25) {
    const p = players[Math.floor(Math.random() * players.length)];
    try {
      const dim = p.dimension;
      const near = dim.getEntities({ location: p.location, maxDistance: 80, type: "hs:trader" });
      if (near.length === 0) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 24 + Math.random() * 10;
        const x = Math.floor(p.location.x + Math.cos(angle) * dist);
        const z = Math.floor(p.location.z + Math.sin(angle) * dist);
        const y = topSolid(dim, x, p.location.y + 3, z);
        spawn(dim, "hs:trader", x, y, z);
        try {
          p.onScreenDisplay.setActionBar("🧳 Неподалёку бродит Бродячий Коновод.");
        } catch {
          // ignore
        }
      }
    } catch {
      // ignore
    }
  }

  let last = 0;
  try {
    last = (world.getDynamicProperty(STRUCT_CD) as number | undefined) ?? 0;
  } catch {
    last = 0;
  }
  if (Date.now() - last < 150000) return;
  if (Math.random() > 0.6) return;

  const p = players[Math.floor(Math.random() * players.length)];
  let dim: any;
  try {
    dim = p.dimension;
  } catch {
    return;
  }
  if (dim.id !== "minecraft:overworld") return;
  const site = findSite(dim, p.location.x, p.location.y, p.location.z);
  if (!site) return;
  const builder = pickBuilder();
  try {
    builder.build(dim, site.x, site.y, site.z);
    world.setDynamicProperty(STRUCT_CD, Date.now());
    for (const pl of players) {
      try {
        if (pl.dimension.id !== dim.id) continue;
        const dx = pl.location.x - site.x;
        const dz = pl.location.z - site.z;
        if (dx * dx + dz * dz < 110 * 110) {
          pl.sendMessage(`§6[Табуны и Сёдла] §rНедалеко появилось место: §e${builder.name} §r(${site.x}, ${site.y}, ${site.z}).`);
        }
      } catch {
        // ignore
      }
    }
  } catch {
    // ignore
  }
}
