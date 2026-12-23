import { system, world } from "@minecraft/server";
import * as S from "./state";
import { breedOfEntity } from "./breeds";
import { logError } from "./diag";

// v1.6 herd behaviour: leader, mother, fear, rest/sleep, weather, owner
// recognition and self-feeding. Block scans are cached per horse so the same
// area is not checked again and again.

type Weather = "clear" | "rain" | "thunder";

const weatherByDim = new Map<string, Weather>();

export function initWeather(): void {
  try {
    (world.afterEvents as any).weatherChange?.subscribe((ev: any) => {
      const dim = ev?.dimension;
      if (!dim) return;
      const w = String(ev.newWeather ?? "").toLowerCase();
      weatherByDim.set(dim.id, w.includes("thunder") ? "thunder" : w.includes("rain") ? "rain" : "clear");
    });
  } catch (e) {
    logError("initWeather", e);
  }
}

export function weatherOf(dim: any): Weather {
  try {
    return weatherByDim.get(dim.id) ?? "clear";
  } catch {
    return "clear";
  }
}

// ---- v1.7: winter, trees, cold, name call --------------------------------

const LEAF_BLOCKS = [
  "minecraft:oak_leaves",
  "minecraft:birch_leaves",
  "minecraft:spruce_leaves",
  "minecraft:jungle_leaves",
  "minecraft:acacia_leaves",
  "minecraft:dark_oak_leaves",
  "minecraft:mangrove_leaves",
  "minecraft:cherry_leaves",
  "minecraft:azalea_leaves",
  "minecraft:azalea_leaves_flowered",
];

const SNOW_BLOCKS = [
  "minecraft:snow_layer",
  "minecraft:snow",
  "minecraft:powder_snow",
  "minecraft:ice",
  "minecraft:packed_ice",
  "minecraft:blue_ice",
  "minecraft:frosted_ice",
];

export const WARM_BLOCKS = ["hs:stall", "minecraft:campfire", "minecraft:soul_campfire"];

// Winter is detected by nearby snow and ice blocks (the stable API has no biome call).
export function isWinterAt(h: any): boolean {
  return cachedFind(h, "snow", SNOW_BLOCKS, 3, -1, 1) !== undefined;
}

export function hasWintershoe(h: any): boolean {
  try {
    return h.getDynamicProperty(S.K.shoe) === "hs:winter_horseshoe";
  } catch {
    return false;
  }
}

export function isCold(h: any): boolean {
  try {
    const t = h.getDynamicProperty(S.K.cold);
    return typeof t === "number" && Date.now() - t < 600000;
  } catch {
    return false;
  }
}

function notifyOwner(h: any, text: string): void {
  try {
    const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
    if (!ownerId) return;
    const o = world.getEntity(ownerId);
    if (!o || !o.dimension || o.dimension.id !== h.dimension.id) return;
    const d = Math.sqrt((o.location.x - h.location.x) ** 2 + (o.location.z - h.location.z) ** 2);
    if (d <= 20) (o as any).onScreenDisplay?.setActionBar?.(text);
  } catch {
    // ignore
  }
}

export function catchCold(h: any): void {
  try {
    h.setDynamicProperty(S.K.cold, Date.now());
    h.setDynamicProperty(S.K.warm, 0);
    notifyOwner(h, `🤧 ${S.entityName(h)} простудился(ась) под дождём! Согрей в стойле или дай пучок трав.`);
  } catch (e) {
    logError("catchCold", e);
  }
}

export function cureCold(h: any, how: "herb" | "warm"): void {
  try {
    h.setDynamicProperty(S.K.cold, undefined);
    h.setDynamicProperty(S.K.warm, 0);
    h.removeEffect("slowness");
    const loc = h.location;
    h.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.3, z: loc.z });
    const why = how === "herb" ? "травы" : "тёплое стойло";
    notifyOwner(h, `💚 ${S.entityName(h)} здорова! Помогло: ${why}.`);
  } catch (e) {
    logError("cureCold", e);
  }
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// A horse answers when the player calls its name in nearby chat (or with
// /scriptevent hs:call <name>). Word bounds keep short names inside other
// words from triggering the call.
export function onChatCall(player: any, message: string): void {
  if (!player || typeof message !== "string") return;
  const text = message.trim().toLowerCase();
  if (text.length < 2) return;
  let horses: any[] = [];
  try {
    horses = player.dimension.getEntities({ location: player.location, maxDistance: 24, families: ["horse"] });
  } catch {
    return;
  }
  const now = Date.now();
  let called = 0;
  for (const h of horses) {
    if (called >= 4) break;
    try {
      if (!S.isTamed(h) || h.hasTag("hs_downed")) continue;
      const raw = (h.getDynamicProperty(S.K.name) as string | undefined) ?? (h.nameTag || "");
      const name = raw.trim().toLowerCase();
      if (name.length < 2) continue;
      const re = new RegExp(`(^|[^a-zа-яё0-9])${escapeRe(name)}($|[^a-zа-яё0-9])`, "i");
      if (!re.test(text)) continue;
      h.setDynamicProperty(S.K.call, now + 12000);
      h.setDynamicProperty(S.K.rest, 0);
      try {
        h.removeEffect("slowness");
      } catch {
        // ignore
      }
      h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      called++;
      player.onScreenDisplay?.setActionBar?.(`🐴 ${S.entityName(h)} услышал(а) кличку и бежит!`);
    } catch {
      // ignore
    }
  }
  if (called > 0) {
    try {
      player.playSound("mob.horse.ambient");
    } catch {
      // ignore
    }
  }
}

export function initChatCall(): void {
  const handler = (ev: any) => {
    const sender = ev?.sender;
    const msg = String(ev?.message ?? "");
    // beforeEvents run read-only, so the work is moved to the next tick.
    system.run(() => {
      try {
        onChatCall(sender, msg);
      } catch (e) {
        logError("chatCall", e);
      }
    });
  };
  try {
    const after = (world as any).afterEvents?.chatSend;
    if (after && typeof after.subscribe === "function") {
      after.subscribe(handler);
      return;
    }
    const before = (world as any).beforeEvents?.chatSend;
    if (before && typeof before.subscribe === "function") before.subscribe(handler);
  } catch (e) {
    // chat events are not in the stable 2.0 types; /scriptevent hs:call still works
    logError("initChatCall", e);
  }
}

const FOAL_FLY_TAG = "hs_foal_fly";

function startFoalTakeoff(h: any, mom: any): void {
  try {
    const loc = h.location;
    const ml = mom.location;
    const dx = ml.x - loc.x;
    const dz = ml.z - loc.z;
    const len = Math.sqrt(dx * dx + dz * dz) || 1;
    h.addTag(FOAL_FLY_TAG);
    h.setDynamicProperty(S.K.rest, 0);
    h.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });
    h.applyImpulse({ x: (dx / len) * 0.35, y: 0.55, z: (dz / len) * 0.35 });
    h.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 0.9, z: loc.z });
  } catch {
    // ignore
  }
}

// Winged foals learn to fly: they hop into the air when the mother is flying
// away and glide after her, then land right behind her.
export function tickFoalFlight(): void {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let list: any[] = [];
    try {
      list = dim.getEntities({ tags: [FOAL_FLY_TAG] });
    } catch {
      continue;
    }
    for (const h of list) {
      try {
        const momId = h.getDynamicProperty(S.K.mother) as string | undefined;
        if (!momId || !S.isBaby(h)) {
          h.removeTag(FOAL_FLY_TAG);
          continue;
        }
        let mom: any;
        try {
          mom = world.getEntity(momId);
        } catch {
          mom = undefined;
        }
        if (!mom || !mom.dimension || mom.dimension.id !== dim.id) {
          h.removeTag(FOAL_FLY_TAG);
          continue;
        }
        const loc = h.location;
        const ml = mom.location;
        const d3 = Math.sqrt((ml.x - loc.x) ** 2 + (ml.y - loc.y) ** 2 + (ml.z - loc.z) ** 2);
        if (d3 <= 2.6 || d3 > 26) {
          h.removeTag(FOAL_FLY_TAG);
          h.clearVelocity();
          continue;
        }
        h.addEffect("slow_falling", 20, { amplifier: 0, showParticles: false });
        const dx = ml.x - loc.x;
        const dz = ml.z - loc.z;
        const len = Math.sqrt(dx * dx + dz * dz) || 1;
        const lift = ml.y > loc.y + 0.5 ? 0.2 : -0.1;
        const cur = h.getVelocity();
        h.applyImpulse({
          x: Math.max(-0.3, Math.min(0.3, (dx / len) * 0.3 - cur.x)),
          y: Math.max(-0.3, Math.min(0.3, lift - cur.y)),
          z: Math.max(-0.3, Math.min(0.3, (dz / len) * 0.3 - cur.z)),
        });
      } catch {
        // ignore
      }
    }
  }
}

// ---- Cached block search -------------------------------------------------

interface ScanEntry {
  t: number;
  q: string;
  res: { x: number; y: number; z: number } | undefined;
}

const scanCache = new Map<string, ScanEntry>();
const SCAN_TTL = 6000;

export function cachedFind(
  h: any,
  kind: string,
  ids: string[],
  radius: number,
  dyMin = -2,
  dyMax = 2,
): { x: number; y: number; z: number } | undefined {
  let key: string;
  let q: string;
  let loc: any;
  try {
    loc = h.location;
    key = `${h.id}:${kind}`;
    q = `${Math.floor(loc.x / 4)},${Math.floor(loc.y / 4)},${Math.floor(loc.z / 4)}`;
  } catch {
    return undefined;
  }
  const now = Date.now();
  const hit = scanCache.get(key);
  if (hit && hit.q === q && now - hit.t < SCAN_TTL) return hit.res;
  if (scanCache.size > 700) scanCache.clear();
  let best: { x: number; y: number; z: number } | undefined;
  let bestD = Infinity;
  let dim: any;
  try {
    dim = h.dimension;
  } catch {
    return undefined;
  }
  const bx = Math.floor(loc.x);
  const by = Math.floor(loc.y);
  const bz = Math.floor(loc.z);
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dz = -radius; dz <= radius; dz++) {
      const d2 = dx * dx + dz * dz;
      if (d2 >= bestD) continue;
      for (let dy = dyMin; dy <= dyMax; dy++) {
        try {
          const b = dim.getBlock({ x: bx + dx, y: by + dy, z: bz + dz });
          if (b && ids.includes(b.typeId)) {
            bestD = d2;
            best = { x: bx + dx + 0.5, y: by + dy, z: bz + dz + 0.5 };
            break;
          }
        } catch {
          // chunk not loaded
        }
      }
    }
  }
  scanCache.set(key, { t: now, q, res: best });
  return best;
}

// ---- Movement helpers ----------------------------------------------------

function stepToward(h: any, t: { x: number; y: number; z: number }, speed: number): void {
  try {
    const loc = h.location;
    const dx = t.x - loc.x;
    const dz = t.z - loc.z;
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d < 0.4) return;
    const s = Math.min(speed, d);
    let dy = 0;
    if (t.y > loc.y + 1.1) dy = 0.5;
    else if (t.y < loc.y - 1.1) dy = -0.5;
    h.teleport({ x: loc.x + (dx / d) * s, y: loc.y + dy, z: loc.z + (dz / d) * s });
  } catch {
    // ignore
  }
}

export function isNightNow(): boolean {
  try {
    const t = (world as any).getTimeOfDay ? world.getTimeOfDay() : 0;
    return t > 13000 && t < 23000;
  } catch {
    return false;
  }
}

export function panic(h: any, from: { x: number; z: number }): void {
  try {
    const loc = h.location;
    let dx = loc.x - from.x;
    let dz = loc.z - from.z;
    let d = Math.sqrt(dx * dx + dz * dz);
    if (d < 0.1) {
      const a = Math.random() * Math.PI * 2;
      dx = Math.cos(a);
      dz = Math.sin(a);
      d = 1;
    }
    h.applyImpulse({ x: (dx / d) * 0.55, y: 0.22, z: (dz / d) * 0.55 });
    h.addEffect("speed", 60, { amplifier: 2, showParticles: false });
    h.addTag("hs_flee");
    h.setDynamicProperty(S.K.rest, 0);
  } catch (e) {
    logError("panic", e);
  }
}

// ---- Owner recognition ---------------------------------------------------

const ownerSeen = new Map<string, number>();
const strangerWarn = new Map<string, number>();

export function strangerWarnTick(horseId: string): boolean {
  const now = Date.now();
  const last = strangerWarn.get(horseId) ?? 0;
  if (now - last < 4000) return false;
  strangerWarn.set(horseId, now);
  if (strangerWarn.size > 400) strangerWarn.clear();
  return true;
}

// ---- Main behaviour tick -------------------------------------------------

function behaviorOf(h: any, p: any, dim: any, weather: Weather, night: boolean): void {
  if (h.hasTag("hs_downed")) return;
  const tamed = S.isTamed(h);
  const ridden = S.isRidden(h);
  const rest = Math.round(S.getNum(h, S.K.rest, 0));
  const baby = S.isBaby(h);

  // Foal follows its mother. Winged foals also hop and glide after her.
  if (baby) {
    const momId = h.getDynamicProperty(S.K.mother) as string | undefined;
    if (momId && !ridden) {
      let mom: any;
      try {
        mom = world.getEntity(momId);
      } catch {
        mom = undefined;
      }
      if (mom && mom.dimension && mom.dimension.id === dim.id) {
        const loc = h.location;
        const ml = mom.location;
        const d = Math.sqrt((ml.x - loc.x) ** 2 + (ml.z - loc.z) ** 2);
        const br = breedOfEntity(h.typeId);
        if (br && br.perk === "glide" && !h.hasTag(FOAL_FLY_TAG)) {
          const momFlies = mom.getDynamicProperty(S.K.flight) === true;
          if (d > 3 && d < 24 && (momFlies || Math.random() < 0.2)) {
            startFoalTakeoff(h, mom);
          } else if (d > 3.2 && d < 28) {
            stepToward(h, ml, 0.65);
          }
        } else if (d > 3.2 && d < 28) {
          stepToward(h, ml, 0.65);
        }
        if (night && d < 4) h.addEffect("slowness", 60, { amplifier: 5, showParticles: false });
      }
    }
    return;
  }

  // Threat scan: hostile mobs near the horse.
  let threat: any;
  if (!ridden) {
    try {
      const mobs = dim.getEntities({ location: h.location, maxDistance: 8, families: ["monster"] });
      let bestD = Infinity;
      for (const m of mobs) {
        if (!S.HOSTILE_TYPES.has(m.typeId)) continue;
        if (m.typeId === "minecraft:wolf" && tamed) continue;
        const dx = m.location.x - h.location.x;
        const dz = m.location.z - h.location.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD) {
          bestD = d2;
          threat = m;
        }
      }
    } catch {
      // chunk may not be loaded
    }
  }

  const trait = S.traitOf(h).id;
  if (threat) {
    const pug = trait === "shy";
    const storm = weather === "thunder" && trait !== "brave" && trait !== "calm";
    if ((pug || (!tamed && storm)) && Math.random() < 0.75) {
      panic(h, threat.location);
      return;
    }
    if (rest > 0) {
      h.setDynamicProperty(S.K.rest, 0);
      try {
        h.removeEffect("slowness");
      } catch {
        // ignore
      }
    }
  }

  // Tamed horses recognise the owner when the owner comes close again.
  if (tamed) {
    const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
    const loc = h.location;
    if (ownerId) {
      let owner: any;
      try {
        owner = world.getEntity(ownerId);
      } catch {
        owner = undefined;
      }
      if (owner && owner.dimension && owner.dimension.id === dim.id) {
        const d = Math.sqrt((owner.location.x - loc.x) ** 2 + (owner.location.z - loc.z) ** 2);
        if (d < 6) {
          const now = Date.now();
          const prev = ownerSeen.get(h.id);
          ownerSeen.set(h.id, now);
          if (ownerSeen.size > 400) ownerSeen.clear();
          if (prev !== undefined && now - prev > 15000) {
            try {
              owner.onScreenDisplay?.setActionBar?.(`🐴 ${S.entityName(h)} узнал(а) тебя!`);
              dim.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.4, z: loc.z });
            } catch {
              // ignore
            }
          }
        }
      }
    }
  }

  if (ridden) return;

  // Called by name: run to the owner for a short time.
  const callUntil = S.getNum(h, S.K.call, 0);
  if (callUntil > Date.now()) {
    const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
    let caller: any;
    try {
      caller = ownerId ? world.getEntity(ownerId) : undefined;
    } catch {
      caller = undefined;
    }
    if (caller && caller.dimension && caller.dimension.id === dim.id) {
      const dx = caller.location.x - h.location.x;
      const dz = caller.location.z - h.location.z;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > 2.2 && d < 48) {
        stepToward(h, caller.location, 0.85);
        return;
      }
    } else {
      h.setDynamicProperty(S.K.call, 0);
    }
  } else if (callUntil > 0) {
    h.setDynamicProperty(S.K.call, 0);
  }

  // Thunder: horses hide under a tree.
  if (weather === "thunder" && trait !== "brave" && rest === 0 && !ridden) {
    const tree = cachedFind(h, "tree", LEAF_BLOCKS, 8, 3, 10);
    if (tree) {
      const loc = h.location;
      const d2 = Math.sqrt((tree.x - loc.x) ** 2 + (tree.z - loc.z) ** 2);
      if (d2 > 1.8) {
        stepToward(h, { x: tree.x, y: loc.y, z: tree.z }, 0.8);
        return;
      }
    }
  }

  // Untamed herd members follow the leader.
  if (!tamed && rest === 0) {
    const leaderId = h.getDynamicProperty(S.K.herdLeader) as string | undefined;
    if (leaderId) {
      let leader: any;
      try {
        leader = world.getEntity(leaderId);
      } catch {
        leader = undefined;
      }
      if (leader && leader.dimension && leader.dimension.id === dim.id) {
        const loc = h.location;
        const ll = leader.location;
        const d = Math.sqrt((ll.x - loc.x) ** 2 + (ll.z - loc.z) ** 2);
        if (d > 4 && d < 26) stepToward(h, ll, 0.55);
      }
    }
  }

  // Rest by day and sleep at night.
  if (rest === 0) {
    const idle = S.speedHorizontal(h) < 0.06;
    const ownerClose = tamed && !!(h.getDynamicProperty(S.K.owner) as string | undefined) && (() => {
      try {
        const o = world.getEntity(h.getDynamicProperty(S.K.owner) as string);
        if (!o || !o.dimension || o.dimension.id !== dim.id) return false;
        return Math.sqrt((o.location.x - h.location.x) ** 2 + (o.location.z - h.location.z) ** 2) < 7;
      } catch {
        return false;
      }
    })();
    const mode = h.getDynamicProperty(S.K.mode) as string | undefined;
    if (idle && !threat && mode !== "follow" && !ownerClose && weather === "clear") {
      if (night && Math.random() < 0.35) {
        h.setDynamicProperty(S.K.rest, 2);
      } else if (!night && Math.random() < 0.06) {
        h.setDynamicProperty(S.K.rest, 1);
      }
    }
  } else {
    const wake = (night && rest === 1) || (!night && rest === 2) || weather !== "clear";
    if (wake) {
      h.setDynamicProperty(S.K.rest, 0);
      try {
        h.removeEffect("slowness");
      } catch {
        // ignore
      }
    } else {
      try {
        h.addEffect("slowness", 80, { amplifier: rest === 2 ? 6 : 3, showParticles: false });
      } catch {
        // ignore
      }
      return;
    }
  }
  if (rest > 0) return;

  // Seek water when thirsty.
  const thirst = S.getNum(h, S.K.thirst, 100);
  if (thirst < 45) {
    const water = cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 8);
    if (water) {
      const loc = h.location;
      const d = Math.sqrt((water.x - loc.x) ** 2 + (water.z - loc.z) ** 2);
      if (d > 2.2) stepToward(h, water, 0.6);
    }
  } else {
    // Seek food when hurt or hungry.
    const hp = S.healthOf(h);
    const hungry = hp.cur < hp.max * 0.75 || Math.random() < 0.05;
    if (hungry) {
      const trough = cachedFind(h, "trough", ["hs:feed_trough"], 8);
      const target =
        trough ?? cachedFind(h, "grass", ["minecraft:short_grass", "minecraft:grass", "minecraft:tall_grass", "minecraft:fern"], 6, -1, 0);
      if (target) {
        const loc = h.location;
        const d = Math.sqrt((target.x - loc.x) ** 2 + (target.z - loc.z) ** 2);
        if (d > 1.8) stepToward(h, target, 0.55);
      }
    }
  }
}

export function tickBehavior(): void {
  const night = isNightNow();
  const players = world.getAllPlayers();
  const seen = new Set<string>();
  for (const p of players) {
    let dim: any;
    try {
      dim = p.dimension;
    } catch {
      continue;
    }
    const weather = weatherOf(dim);
    let horses: any[] = [];
    try {
      horses = dim.getEntities({ location: p.location, maxDistance: 32, families: ["horse"] });
    } catch {
      continue;
    }
    for (const h of horses) {
      if (seen.has(h.id)) continue;
      seen.add(h.id);
      try {
        // Rain makes the coat wet; clear weather dries it.
        const wet = h.getDynamicProperty(S.K.wet) === true;
        if (weather === "clear" && wet) h.setDynamicProperty(S.K.wet, false);
        else if (weather !== "clear" && !wet) h.setDynamicProperty(S.K.wet, true);
        // Winter: snow and ice slow horses down (winter horseshoes help).
        const br = breedOfEntity(h.typeId);
        if ((!br || br.perk !== "fire") && !hasWintershoe(h) && isWinterAt(h)) {
          try {
            h.addEffect("slowness", 60, { amplifier: 0, showParticles: false });
          } catch {
            // ignore
          }
        }
        // Rain and thunder can give an adult horse a cold.
        if (weather !== "clear" && !S.isBaby(h) && !h.hasTag("hs_downed") && !isCold(h)) {
          if ((!br || br.perk !== "fire") && Math.random() < 0.006) catchCold(h);
        }
        behaviorOf(h, p, dim, weather, night);
      } catch (e) {
        logError("behavior", e);
      }
    }
  }
}
