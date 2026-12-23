import { system, world } from "@minecraft/server";
import * as S from "./state";
import { breedOfEntity } from "./breeds";
import { logError } from "./diag";
import {
  addCommand,
  computeMood,
  grudgeOf,
  hasMem,
  moodOf,
  nearestPlace,
  recordLeft,
  recordTamed,
  rememberPlace,
  roleOf,
  setMood,
  sharePlaces,
} from "./ai";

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
    // v1.8 memory: an owner who left the horse in the rain is remembered.
    const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
    if (ownerId) {
      let ownerFar = true;
      try {
        const o = world.getEntity(ownerId);
        if (o && o.dimension && o.dimension.id === h.dimension.id) {
          ownerFar = Math.sqrt((o.location.x - h.location.x) ** 2 + (o.location.z - h.location.z) ** 2) > 16;
        }
      } catch {
        ownerFar = true;
      }
      if (ownerFar) recordLeft(h, ownerId);
    }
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
      addCommand(h, "call");
      brains.delete(h.id);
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
    brains.delete(h.id);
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

// ---- v1.8: Utility AI brain with hysteresis and LOD -----------------------

interface Brain {
  goal: string;
  until: number;
  nextThink: number;
  target?: { x: number; y: number; z: number };
  score: number;
}

interface Cand {
  goal: string;
  score: number;
  target?: { x: number; y: number; z: number };
}

const brains = new Map<string, Brain>();
const sentinelWarnAt = new Map<string, number>();
const pushAt = new Map<string, number>();
const playAt = new Map<string, number>();
const scoutAt = new Map<string, number>();
const scoutTurn = new Map<string, number>();

// LOD (level of detail): near horses think every 1-1.5 s, middle ones every
// 3-5 s, far ones (> 64 blocks) skip the brain and catch up on return.
const LOD_NEAR = 32;
const LOD_MID = 64;
const LOCK_MIN = 5000;
const LOCK_VAR = 5000;
const HYSTERESIS = 15;
const URGENT = 85;

export const GOAL_RU: Record<string, string> = {
  idle: "отдыхает",
  water: "идёт к воде",
  food: "ищет корм",
  salt: "ищет соль",
  sleep: "спит или ищет сон",
  hide: "прячется от грозы",
  call: "бежит на кличку",
  herd: "идёт в строю табуна",
  friend: "гуляет с другом",
  play: "играет",
  sentinel: "стоит на посту",
  leader: "ведёт табун к корму или воде",
  nanny: "присматривает за жеребятами",
  scout: "разведывает места",
  yield: "уступает кормушку",
  bell: "идёт к дому по колоколу",
  fire: "спасается от огня",
  avoid: "отходит от обидчика",
};

const THREAT_RU: Record<string, string> = {
  zombie: "Зомби",
  husk: "Хаск",
  drowned: "Утопленник",
  zombie_villager: "Зомби-житель",
  zombie_villager_v2: "Зомби-житель",
  skeleton: "Скелет",
  stray: "Зимогор",
  pillager: "Разбойник",
  vindicator: "Поборник",
  evocation_illager: "Заклинатель",
  creeper: "Крипер",
  spider: "Паук",
  cave_spider: "Пещерный паук",
  witch: "Ведьма",
  wolf: "Волк",
};

function goalOf(h: any): string {
  const g = h.getDynamicProperty(S.K.goal) as string | undefined;
  return g && GOAL_RU[g] ? g : "idle";
}

function setGoalProp(h: any, goal: string): void {
  try {
    if (h.getDynamicProperty(S.K.goal) !== goal) h.setDynamicProperty(S.K.goal, goal);
  } catch {
    // ignore
  }
}

function dist2(a: any, b: any): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2);
}

function hashSide(s: string): number {
  let sum = 0;
  for (let i = 0; i < s.length; i++) sum = (sum + s.charCodeAt(i)) % 7;
  return sum % 2 === 0 ? 1 : -1;
}

function findThreat(dim: any, loc: any, radius: number, tamed: boolean): any | undefined {
  try {
    const mobs = dim.getEntities({ location: loc, maxDistance: radius, families: ["monster"] });
    let best: any;
    let bestD = Infinity;
    for (const m of mobs) {
      if (!S.HOSTILE_TYPES.has(m.typeId)) continue;
      if (m.typeId === "minecraft:wolf" && tamed) continue;
      const d2 = (m.location.x - loc.x) ** 2 + (m.location.z - loc.z) ** 2;
      if (d2 < bestD) {
        bestD = d2;
        best = m;
      }
    }
    return best;
  } catch {
    return undefined;
  }
}

function fireOf(h: any): boolean {
  try {
    if ((h as any).isOnFire === true) return true;
    return h.getComponent("minecraft:onfire") !== undefined;
  } catch {
    return false;
  }
}

function groundY(dim: any, x: number, y: number, z: number): number {
  const bx = Math.floor(x);
  const bz = Math.floor(z);
  const by = Math.floor(y);
  for (let dy = 5; dy >= -5; dy--) {
    try {
      const b = dim.getBlock({ x: bx, y: by + dy, z: bz });
      if (b && b.isSolid && b.typeId !== "minecraft:water" && !b.typeId.includes("leaves")) return by + dy + 1;
    } catch {
      // chunk may not be loaded
    }
  }
  return y;
}

function groundPoint(dim: any, p: { x: number; y: number; z: number }): { x: number; y: number; z: number } {
  return { x: p.x, y: groundY(dim, p.x, p.y, p.z), z: p.z };
}

function clearRest(h: any): void {
  if (Math.round(S.getNum(h, S.K.rest, 0)) > 0) {
    h.setDynamicProperty(S.K.rest, 0);
    try {
      h.removeEffect("slowness");
    } catch {
      // ignore
    }
  }
}

function catchUp(h: any, elapsedMs: number): void {
  // Far away (> 64 blocks) the brain does not run; on return thirst and rest
  // are settled by the elapsed time.
  const minutes = Math.min(60, elapsedMs / 60000);
  const thirst = Math.max(0, S.getNum(h, S.K.thirst, 100) - minutes * 1.5);
  S.setNum(h, S.K.thirst, thirst);
  S.setNum(h, S.K.rest, 0);
  try {
    h.removeEffect("slowness");
  } catch {
    // ignore
  }
}

function updateMood(h: any, dim: any, night: boolean): void {
  S.setNum(h, S.K.moodT, Date.now());
  let nearFriend = false;
  let ownerNear = false;
  try {
    const others = dim.getEntities({ location: h.location, maxDistance: 10, families: ["horse"] });
    nearFriend = others.some((o: any) => o.id !== h.id);
  } catch {
    // ignore
  }
  const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
  if (ownerId) {
    try {
      const o = world.getEntity(ownerId);
      ownerNear = !!o && o.dimension?.id === dim.id && dist2(o.location, h.location) < 12;
    } catch {
      // ignore
    }
  }
  // A walk with a friend cures sadness.
  if (nearFriend && S.speedHorizontal(h) > 0.05) {
    const t = S.getNum(h, S.K.friendT, 0) + 3000;
    if (t >= 6000) {
      S.setNum(h, S.K.walkedAt, Date.now());
      S.setNum(h, S.K.friendT, 0);
    } else {
      S.setNum(h, S.K.friendT, t);
    }
  }
  setMood(h, computeMood(h, { night, nearFriend, ownerNear }));
}

function recognizeOwner(h: any, dim: any, now: number): void {
  const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
  if (!ownerId) return;
  if (!hasMem(h, "tamed", ownerId)) recordTamed(h, ownerId);
  let owner: any;
  try {
    owner = world.getEntity(ownerId);
  } catch {
    owner = undefined;
  }
  if (!owner || !owner.dimension || owner.dimension.id !== dim.id) return;
  const d = dist2(owner.location, h.location);
  if (d < 6) {
    const prev = ownerSeen.get(h.id);
    ownerSeen.set(h.id, now);
    if (ownerSeen.size > 400) ownerSeen.clear();
    if (prev !== undefined && now - prev > 15000) {
      try {
        owner.onScreenDisplay?.setActionBar?.(`🐴 ${S.entityName(h)} узнал(а) тебя!`);
        dim.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      } catch {
        // ignore
      }
    }
  }
}

function ownerEntityOf(h: any, dim: any): any {
  const id = h.getDynamicProperty(S.K.owner) as string | undefined;
  if (!id) return undefined;
  try {
    const o = world.getEntity(id);
    return o && o.dimension && o.dimension.id === dim.id ? o : undefined;
  } catch {
    return undefined;
  }
}

function formationTarget(h: any, leader: any): { x: number; y: number; z: number } {
  // Formation: the leader is in front, foals and the nanny stay in the centre,
  // brave adults walk on the flanks.
  const ll = leader.location;
  let rot = 0;
  try {
    rot = (leader.getRotation().y * Math.PI) / 180;
  } catch {
    rot = 0;
  }
  const fx = -Math.sin(rot);
  const fz = Math.cos(rot);
  const rx = -fz;
  const rz = fx;
  const side = hashSide(h.id);
  let back = 1.2;
  let lat = 2.4 * side;
  if (S.isBaby(h)) {
    back = 2.6;
    lat = 0.7 * side;
  } else {
    const role = roleOf(h);
    if (role === "nanny") {
      back = 2.2;
      lat = 1.4 * side;
    } else if (role === "sentinel") {
      back = 0.5;
      lat = 3.2 * side;
    } else if (role === "leader") {
      back = 0;
      lat = 0;
    }
  }
  return { x: ll.x - fx * back + rx * lat, y: ll.y, z: ll.z - fz * back + rz * lat };
}

function foalsNear(dim: any, loc: any, radius: number): any[] {
  try {
    return dim.getEntities({ location: loc, maxDistance: radius, families: ["horse"] }).filter((e: any) => S.isBaby(e));
  } catch {
    return [];
  }
}

function herdCenterOf(h: any, dim: any, leader?: any): { x: number; y: number; z: number } {
  const base = leader && leader.dimension && leader.dimension.id === dim.id ? leader.location : h.location;
  let x = base.x;
  let y = base.y;
  let z = base.z;
  let n = 1;
  try {
    const near = dim.getEntities({ location: h.location, maxDistance: 16, families: ["horse"] });
    for (const o of near) {
      if (o.id === h.id || o.hasTag("hs_lead") || S.isBaby(o)) continue;
      x += o.location.x;
      y += o.location.y;
      z += o.location.z;
      n++;
    }
  } catch {
    // ignore
  }
  return { x: x / n, y: y / n, z: z / n };
}

function sentinelPost(h: any, dim: any, leader: any): { x: number; y: number; z: number } {
  if (!leader || !leader.dimension || leader.dimension.id !== dim.id) return h.location;
  const base = leader.location;
  const ang = ((Math.floor(Date.now() / 8000) % 12) * 30 * Math.PI) / 180;
  const x = base.x + Math.cos(ang) * 4.5;
  const z = base.z + Math.sin(ang) * 4.5;
  return { x, y: groundY(dim, x, base.y, z), z };
}

function turnHead(h: any, now: number): void {
  try {
    const yaw = Math.sin(now / 1500) * 70;
    const loc = h.location;
    h.teleport({ x: loc.x, y: loc.y, z: loc.z }, { rotation: { x: 0, y: yaw } });
  } catch {
    // ignore
  }
}

function sentinelWarn(h: any, mob: any, now: number): void {
  if (now - (sentinelWarnAt.get(h.id) ?? 0) < 6000) return;
  sentinelWarnAt.set(h.id, now);
  if (sentinelWarnAt.size > 400) sentinelWarnAt.clear();
  const loc = h.location;
  const mobId = String(mob?.typeId ?? "").replace("minecraft:", "");
  const mobRu = THREAT_RU[mobId] ?? mobId;
  try {
    h.dimension.spawnParticle("minecraft:villager_happy", { x: loc.x, y: loc.y + 2.4, z: loc.z });
    h.dimension.playSound("mob.horse.angry", loc);
  } catch {
    // ignore
  }
  for (const pl of world.getAllPlayers()) {
    try {
      if (pl.dimension.id !== h.dimension.id) continue;
      if (dist2(pl.location, loc) > 20) continue;
      pl.onScreenDisplay?.setActionBar?.(`🔭 Дозорный ${S.entityName(h)} чует опасность: ${mobRu}!`);
    } catch {
      // ignore
    }
  }
}

function scoutWork(h: any, dim: any, now: number): void {
  if (now - (scoutAt.get(h.id) ?? 0) < 7000) return;
  scoutAt.set(h.id, now);
  if (scoutAt.size > 400) scoutAt.clear();
  const turn = (scoutTurn.get(h.id) ?? 0) % 3;
  scoutTurn.set(h.id, turn + 1);
  if (turn === 0) {
    const water = cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 10);
    if (water) rememberPlace(h, "water", water);
  } else if (turn === 1) {
    const village = cachedFind(h, "village", ["minecraft:bell", "minecraft:composter"], 10);
    if (village) rememberPlace(h, "village", village);
  } else {
    const shelter = cachedFind(h, "shelter", ["hs:stall", "minecraft:campfire", "minecraft:soul_campfire"], 10);
    if (shelter) rememberPlace(h, "shelter", shelter);
  }
  const home = h.getDynamicProperty(S.K.home) as string | undefined;
  if (home) {
    const a = home.split(",").map(Number);
    if (a.length === 3 && a.every((n) => !Number.isNaN(n))) rememberPlace(h, "home", { x: a[0], y: a[1], z: a[2] });
  }
  sharePlaces(h, dim);
}

function brainSet(h: any, goal: string, score: number, until: number, target: any, now: number): void {
  brains.set(h.id, { goal, score, until, nextThink: now + 1000, target });
  setGoalProp(h, goal);
}

function troughContest(h: any, dim: any, trough: any, now: number): void {
  let others: any[] = [];
  try {
    others = dim.getEntities({ location: trough, maxDistance: 3, families: ["horse"] });
  } catch {
    return;
  }
  const rivals = others.filter((o: any) => o.id !== h.id && !o.hasTag("hs_lead") && !o.hasTag("hs_downed"));
  if (rivals.length === 0) return;
  const rank = (e: any): number => {
    if (S.isBaby(e)) return 100;
    const hp = S.healthOf(e);
    if (hp.cur < hp.max * 0.4) return 90;
    const tr = S.traitOf(e).id;
    return tr === "brave" || tr === "stubborn" ? 3 : tr === "fast" ? 2 : tr === "calm" ? 1 : 0;
  };
  const my = rank(h);
  const top = rivals.reduce((m, o) => Math.max(m, rank(o)), 0);
  if (my < top) {
    // Foals and injured herdmates always win; a bold rival pushes the weaker one away.
    if (top < 2) return;
    S.setNum(h, S.K.yield, now + 4000);
    try {
      if (now - (pushAt.get(h.id) ?? 0) > 4000) {
        pushAt.set(h.id, now);
        dim.playSound("mob.horse.angry", h.location);
      }
    } catch {
      // ignore
    }
    return;
  }
  if (my >= 2 && my < 90) {
    let pushed = false;
    for (const o of rivals) {
      const r = rank(o);
      if (r >= my || r >= 90) continue;
      S.setNum(o, S.K.yield, now + 4000);
      brains.delete(o.id);
      pushed = true;
    }
    if (pushed) {
      try {
        if (now - (pushAt.get(h.id) ?? 0) > 3000) {
          pushAt.set(h.id, now);
          dim.playSound("mob.horse.angry", h.location);
          dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
        }
      } catch {
        // ignore
      }
    }
  }
}

function foalBehavior(h: any, p: any, dim: any, weather: Weather, night: boolean): void {
  const now = Date.now();
  // A nanny keeps foals within 8 blocks and calms them in thunder.
  let nanny: any;
  const nannyId = h.getDynamicProperty(S.K.foalNanny) as string | undefined;
  if (nannyId) {
    try {
      nanny = world.getEntity(nannyId);
    } catch {
      nanny = undefined;
    }
    if (nanny && (nanny.dimension?.id !== dim.id || roleOf(nanny) !== "nanny")) nanny = undefined;
  }
  let mom: any;
  const momId = h.getDynamicProperty(S.K.mother) as string | undefined;
  if (momId) {
    try {
      mom = world.getEntity(momId);
    } catch {
      mom = undefined;
    }
    if (mom && mom.dimension?.id !== dim.id) mom = undefined;
  }
  const storm = weather === "thunder";
  const momD = mom ? dist2(mom.location, h.location) : Infinity;
  let target: any;
  let goToNanny = false;
  if (nanny && (storm || !mom || momD > 12)) {
    target = nanny.location;
    goToNanny = true;
  } else if (mom) {
    target = mom.location;
  }
  setGoalProp(h, goToNanny ? "herd" : "idle");
  if (target) {
    const d = dist2(target, h.location);
    const br = breedOfEntity(h.typeId);
    if (!goToNanny && br && br.perk === "glide" && !h.hasTag(FOAL_FLY_TAG) && mom) {
      const momFlies = mom.getDynamicProperty(S.K.flight) === true;
      if (d > 3 && d < 24 && (momFlies || Math.random() < 0.2)) startFoalTakeoff(h, mom);
      else if (d > 3.2 && d < 28) stepToward(h, target, 0.65);
    } else if (d > (goToNanny ? 4.5 : 3.2) && d < 32) {
      stepToward(h, target, goToNanny ? 0.7 : 0.65);
    }
    if (night && d < 4) h.addEffect("slowness", 60, { amplifier: 5, showParticles: false });
    if (goToNanny && storm && d < 8 && Math.random() < 0.05) {
      try {
        dim.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 0.8, z: h.location.z });
      } catch {
        // ignore
      }
    }
  }
  // A nanny calms a scared foal.
  if (goToNanny && h.hasTag("hs_flee")) {
    try {
      h.removeTag("hs_flee");
    } catch {
      // ignore
    }
  }
  S.setNum(h, S.K.seen, now);
}

function executeSleep(
  h: any,
  dim: any,
  weather: Weather,
  night: boolean,
  target: { x: number; y: number; z: number } | undefined,
  now: number,
): void {
  let rest = Math.round(S.getNum(h, S.K.rest, 0));
  const sheltered = !!cachedFind(h, "warm", WARM_BLOCKS, 4) || !!cachedFind(h, "tree", LEAF_BLOCKS, 4, 1, 8);
  if (rest === 0) {
    if (weather !== "clear" && !sheltered && target) {
      if (dist2(target, h.location) > 1.8) {
        stepToward(h, target, 0.7);
        return;
      }
    }
    const wantNight = night;
    h.setDynamicProperty(S.K.rest, wantNight ? 2 : 1);
    if (!wantNight) S.setNum(h, S.K.goalUntil, now + 45000);
    rest = wantNight ? 2 : 1;
  }
  const napOver = rest === 1 && !night && now > S.getNum(h, S.K.goalUntil, 0) && S.getNum(h, S.K.goalUntil, 0) > 0;
  const wake =
    (night && rest === 1) || (!night && rest === 2) || napOver || (weather !== "clear" && !sheltered);
  if (wake) {
    h.setDynamicProperty(S.K.rest, 0);
    if (rest === 2) S.setNum(h, S.K.sleptAt, now);
    try {
      h.removeEffect("slowness");
    } catch {
      // ignore
    }
    return;
  }
  try {
    h.addEffect("slowness", 80, { amplifier: rest === 2 ? 6 : 3, showParticles: false });
  } catch {
    // ignore
  }
  if (rest === 2 && Math.random() < 0.06) {
    try {
      dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
    } catch {
      // ignore
    }
  }
}

function idleBehavior(h: any, dim: any, weather: Weather, night: boolean): void {
  const rest = Math.round(S.getNum(h, S.K.rest, 0));
  if (rest > 0) return;
  const idle = S.speedHorizontal(h) < 0.06;
  const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
  let ownerClose = false;
  if (ownerId) {
    try {
      const o = world.getEntity(ownerId);
      if (o && o.dimension && o.dimension.id === dim.id) ownerClose = dist2(o.location, h.location) < 7;
    } catch {
      ownerClose = false;
    }
  }
  const mode = h.getDynamicProperty(S.K.mode) as string | undefined;
  if (idle && weather === "clear" && !ownerClose && mode !== "follow" && Math.random() < 0.06) {
    h.setDynamicProperty(S.K.rest, night ? 2 : 1);
    return;
  }
  if (moodOf(h) === "inspired" && Math.random() < 0.05) {
    try {
      dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
    } catch {
      // ignore
    }
    if (Math.random() < 0.3) {
      try {
        h.applyImpulse({ x: 0, y: 0.25, z: 0 });
      } catch {
        // ignore
      }
    }
  }
}

function behaviorOf(h: any, p: any, dim: any, weather: Weather, night: boolean, dist: number): void {
  if (h.hasTag("hs_downed") || h.hasTag("hs_lead")) return;
  const now = Date.now();
  const tamed = S.isTamed(h);
  const ridden = S.isRidden(h);
  const baby = S.isBaby(h);
  const trait = S.traitOf(h).id;

  // LOD catch-up when the horse was out of simulation range.
  const seen = S.getNum(h, S.K.seen, 0);
  if (seen > 0 && now - seen > 60000) catchUp(h, now - seen);
  S.setNum(h, S.K.seen, now);

  if (now - S.getNum(h, S.K.moodT, 0) > 3000) updateMood(h, dim, night);
  if (tamed && !baby) recognizeOwner(h, dim, now);

  if (ridden) return;
  if (baby) {
    foalBehavior(h, p, dim, weather, night);
    return;
  }

  const callUntil = S.getNum(h, S.K.call, 0);
  const owner = ownerEntityOf(h, dim);
  const threat = findThreat(dim, h.location, 8, tamed);

  // Interrupt level: fire is handled at once.
  if (fireOf(h)) {
    const water = cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water"], 8);
    if (water) {
      const d = dist2(water, h.location);
      if (d > 1.6) stepToward(h, water, 0.95);
      else {
        try {
          (h as any).extinguishFire?.(true);
        } catch {
          // ignore
        }
      }
    }
    brainSet(h, "fire", 100, now + 1500, water, now);
    return;
  }

  if (threat) {
    const storm = weather === "thunder";
    // v2.0: on a full moon night horses fear the dark much less.
    const calmMoon = S.isFullMoonNight();
    const shyPanic = trait === "shy" && (!calmMoon || Math.random() < 0.25);
    if ((shyPanic || (!tamed && storm && trait !== "brave" && trait !== "calm")) && Math.random() < 0.75) {
      panic(h, threat.location);
      brainSet(h, "idle", 60, now, undefined, now);
      return;
    }
    clearRest(h);
  }

  if (callUntil > 0 && (callUntil <= now || !owner)) S.setNum(h, S.K.call, 0);
  const callTarget = owner && callUntil > now ? owner.location : undefined;

  // Grudge: a horse moves away from the player who hurt it (until the treat
  // or time clears the insult).
  const gr = grudgeOf(h, p.id);
  let avoidTarget: { x: number; y: number; z: number } | undefined;
  if (gr > 0.15) {
    const d = dist2(p.location, h.location);
    if (d < 6) {
      const dx = h.location.x - p.location.x;
      const dz = h.location.z - p.location.z;
      const len = Math.sqrt(dx * dx + dz * dz) || 1;
      avoidTarget = { x: h.location.x + (dx / len) * 4, y: h.location.y, z: h.location.z + (dz / len) * 4 };
    }
  }

  let b = brains.get(h.id);
  if (!b) {
    b = { goal: "idle", until: 0, nextThink: 0, score: 0 };
    brains.set(h.id, b);
  }
  if (brains.size > 900) brains.clear();

  let leader: any;
  if (now >= b.nextThink) {
    const rest = Math.round(S.getNum(h, S.K.rest, 0));
    const thirst = S.getNum(h, S.K.thirst, 100);
    const hp = S.healthOf(h);
    const hpFrac = hp.cur / Math.max(1, hp.max);
    const st = S.getNum(h, S.K.stamina, 100);
    const mood = moodOf(h);
    const role = tamed ? roleOf(h) : "";

    const lid = h.getDynamicProperty(S.K.herdLeader) as string | undefined;
    if (lid) {
      try {
        leader = world.getEntity(lid);
      } catch {
        leader = undefined;
      }
      if (leader && (!leader.dimension || leader.dimension.id !== dim.id)) leader = undefined;
      if (leader && !S.isTamed(h) && !leader.hasTag("hs_herd")) {
        try {
          leader.addTag("hs_herd");
        } catch {
          // ignore
        }
      }
    }

    const cands: Cand[] = [];

    // --- Urgent: call, bell, yield, grudge ---
    if (callTarget && dist2(callTarget, h.location) > 2.2 && dist2(callTarget, h.location) < 48) {
      cands.push({ goal: "call", score: 95, target: callTarget });
    }
    if (tamed && S.getNum(h, S.K.bell, 0) > now) {
      const t = { x: S.getNum(h, S.K.goalX, 0), y: S.getNum(h, S.K.goalY, 0), z: S.getNum(h, S.K.goalZ, 0) };
      if (dist2(t, h.location) > 3) cands.push({ goal: "bell", score: 86, target: t });
      else S.setNum(h, S.K.bell, 0);
    }
    if (S.getNum(h, S.K.yield, 0) > now) cands.push({ goal: "yield", score: 92 });
    if (avoidTarget) cands.push({ goal: "avoid", score: 80 + gr * 10, target: avoidTarget });

    // --- Physiology: water, food, salt, sleep ---
    if (rest > 0) {
      cands.push({ goal: "sleep", score: 94, target: undefined });
    } else {
      if (thirst < 45) {
        const water =
          cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 8) ??
          nearestPlace(h, "water");
        if (water) cands.push({ goal: "water", score: Math.min(96, 50 + (50 - thirst) * 0.9), target: water });
      }
      if (hpFrac < 0.75 || Math.random() < 0.05) {
        const trough = cachedFind(h, "trough", ["hs:feed_trough"], 8);
        const grass =
          trough ??
          cachedFind(h, "grass", ["minecraft:short_grass", "minecraft:grass", "minecraft:tall_grass", "minecraft:fern"], 6, -1, 0);
        if (grass) cands.push({ goal: "food", score: Math.min(96, 55 + (1 - hpFrac) * 40), target: grass });
      }
      if (st < 30 || mood === "tired") {
        const salt = cachedFind(h, "salt", ["hs:salt_lick"], 6);
        if (salt) cands.push({ goal: "salt", score: 57, target: salt });
      }
      if (night || mood === "tired" || st < 25) {
        let sleepTarget: { x: number; y: number; z: number } | undefined;
        if (weather !== "clear") {
          sleepTarget = cachedFind(h, "warm", WARM_BLOCKS, 8) ?? cachedFind(h, "tree", LEAF_BLOCKS, 8, 2, 10);
        }
        cands.push({ goal: "sleep", score: night && rest === 0 ? 64 : mood === "tired" ? 62 : 60, target: sleepTarget });
      }
      if (weather === "thunder" && trait !== "brave") {
        const tree = cachedFind(h, "tree", LEAF_BLOCKS, 8, 3, 10);
        if (tree && dist2(tree, h.location) > 1.8) cands.push({ goal: "hide", score: 70, target: tree });
      }
    }

    // --- Social: herd formation and roles ---
    const leadCmdActive = leader ? S.getNum(leader, S.K.leadCmd, 0) > now : false;
    if (!tamed) {
      if (leader && rest === 0 && roleOf(leader) !== "sentinel") {
        cands.push({ goal: "herd", score: dist2(leader.location, h.location) > 3.5 ? 46 : 18, target: formationTarget(h, leader) });
      }
    } else if (leader && leadCmdActive) {
      cands.push({ goal: "herd", score: 70, target: formationTarget(h, leader) });
    } else if (role === "leader") {
      if (S.getNum(h, S.K.leadCmd, 0) > now) {
        const goalTarget =
          cachedFind(h, "trough", ["hs:feed_trough"], 16) ??
          cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 16);
        if (goalTarget) cands.push({ goal: "leader", score: 78, target: goalTarget });
      } else {
        cands.push({ goal: "leader", score: 22, target: herdCenterOf(h, dim, leader) });
      }
    } else if (role === "sentinel") {
      cands.push({ goal: "sentinel", score: 50, target: sentinelPost(h, dim, leader) });
    } else if (role === "nanny") {
      const foals = foalsNear(dim, h.location, 12);
      let stray: any;
      for (const f of foals) {
        try {
          f.setDynamicProperty(S.K.foalNanny, h.id);
        } catch {
          // ignore
        }
        const d = dist2(f.location, h.location);
        if (d > 5 && (!stray || d > dist2(stray.location, h.location))) stray = f;
      }
      if (foals.length > 0) {
        cands.push({
          goal: "nanny",
          score: weather === "thunder" ? 82 : stray ? 58 : 30,
          target: stray ? stray.location : foals[0].location,
        });
      }
    } else if (role === "scout") {
      scoutWork(h, dim, now);
      const ang = ((Math.floor(now / 9000) * 37 + (h.id.charCodeAt(0) || 0)) % 360) * (Math.PI / 180);
      const target = groundPoint(dim, {
        x: h.location.x + Math.cos(ang) * 7,
        y: h.location.y,
        z: h.location.z + Math.sin(ang) * 7,
      });
      cands.push({ goal: "scout", score: 28, target });
    }

    // --- Friend, play, idle ---
    let friend: any;
    try {
      const others = dim.getEntities({ location: h.location, maxDistance: 12, families: ["horse"] });
      let bd = Infinity;
      for (const o of others) {
        if (o.id === h.id || o.hasTag("hs_lead")) continue;
        const d = dist2(o.location, h.location);
        if (d < bd) {
          bd = d;
          friend = o;
        }
      }
    } catch {
      friend = undefined;
    }
    if (friend) {
      if (dist2(friend.location, h.location) > 4.5) cands.push({ goal: "friend", score: 36, target: friend.location });
      else cands.push({ goal: "friend", score: 20, target: undefined });
    }
    if (
      rest === 0 &&
      weather === "clear" &&
      !night &&
      (mood === "inspired" || mood === "calm") &&
      now - (playAt.get(h.id) ?? 0) > 12000 &&
      Math.random() < 0.18
    ) {
      cands.push({ goal: "play", score: 30 });
    }
    cands.push({ goal: "idle", score: 10 });

    cands.sort((a, c) => c.score - a.score);
    let best: Cand = cands[0] ?? { goal: "idle", score: 10 };

    // Hysteresis: a started task is kept for 5-10 seconds, unless something
    // urgent happens (score >= 85) or the new task is much more important.
    if (now < b.until) {
      const cur = cands.find((c) => c.goal === b.goal);
      if (cur && best.score < URGENT && best.score < cur.score + HYSTERESIS) best = cur;
    }
    if (best.goal !== b.goal) {
      b.goal = best.goal;
      b.until = now + LOCK_MIN + Math.random() * LOCK_VAR;
      if (best.goal === "play") playAt.set(h.id, now);
    }
    b.score = best.score;
    b.target = best.target;
    setGoalProp(h, b.goal);
    b.nextThink = now + (dist <= LOD_NEAR ? 1000 + Math.random() * 500 : 3000 + Math.random() * 2000);
  }

  // --- Execute the chosen goal ---
  const target = b.target;
  switch (b.goal) {
    case "avoid":
      if (avoidTarget && dist2(avoidTarget, h.location) > 0.5) stepToward(h, avoidTarget, 0.65);
      break;
    case "call":
      if (owner && callUntil > now) {
        if (dist2(owner.location, h.location) > 2.2) stepToward(h, owner.location, 0.85);
      }
      break;
    case "bell": {
      if (S.getNum(h, S.K.bell, 0) <= now) {
        S.setNum(h, S.K.bell, 0);
        break;
      }
      const t = { x: S.getNum(h, S.K.goalX, 0), y: S.getNum(h, S.K.goalY, 0), z: S.getNum(h, S.K.goalZ, 0) };
      if (dist2(t, h.location) > 3) stepToward(h, t, 0.75);
      else S.setNum(h, S.K.bell, 0);
      break;
    }
    case "yield": {
      if (S.getNum(h, S.K.yield, 0) <= now) break;
      const trough = cachedFind(h, "trough", ["hs:feed_trough"], 8);
      if (trough) {
        const dx = h.location.x - trough.x;
        const dz = h.location.z - trough.z;
        const len = Math.sqrt(dx * dx + dz * dz) || 1;
        stepToward(h, { x: trough.x + (dx / len) * 3.2, y: h.location.y, z: trough.z + (dz / len) * 3.2 }, 0.6);
      }
      break;
    }
    case "water":
      if (target) {
        if (dist2(target, h.location) > 2.2) stepToward(h, target, 0.62);
      }
      break;
    case "food":
      if (target) {
        if (dist2(target, h.location) > 2.0) {
          stepToward(h, target, 0.55);
        } else {
          const trough = cachedFind(h, "trough", ["hs:feed_trough"], 6);
          if (trough && dist2(trough, h.location) < 3) troughContest(h, dim, trough, now);
        }
      }
      break;
    case "salt":
      if (target && dist2(target, h.location) > 1.8) stepToward(h, target, 0.55);
      break;
    case "hide":
      if (target && dist2(target, h.location) > 1.8) stepToward(h, target, 0.8);
      break;
    case "herd":
      if (target) {
        const d = dist2(target, h.location);
        if (d > 1.2) stepToward(h, target, d > 10 ? 0.85 : 0.58);
      }
      break;
    case "sleep":
      executeSleep(h, dim, weather, night, target, now);
      break;
    case "leader": {
      const cmdUntil = S.getNum(h, S.K.leadCmd, 0);
      if (target) {
        const d = dist2(target, h.location);
        if (cmdUntil > now) {
          if (d > 2.2) stepToward(h, target, 0.72);
        } else if (d > 6) {
          stepToward(h, target, 0.5);
        }
      }
      break;
    }
    case "sentinel": {
      const th = findThreat(dim, h.location, 14, true);
      if (th) sentinelWarn(h, th, now);
      if (target) {
        if (dist2(target, h.location) > 1.2) stepToward(h, target, 0.5);
        else turnHead(h, now);
      }
      break;
    }
    case "nanny":
      if (target && dist2(target, h.location) > 3.5) stepToward(h, target, 0.6);
      break;
    case "scout":
      if (target && dist2(target, h.location) > 1.5) stepToward(h, target, 0.5);
      break;
    case "friend":
      if (target && dist2(target, h.location) > 4.5) stepToward(h, target, 0.5);
      break;
    case "play":
      if (now - (playAt.get(h.id) ?? 0) > 1800) {
        playAt.set(h.id, now);
        try {
          const a = Math.random() * Math.PI * 2;
          h.applyImpulse({ x: Math.cos(a) * 0.25, y: 0.3, z: Math.sin(a) * 0.25 });
          dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
        } catch {
          // ignore
        }
      }
      break;
    case "idle":
    default:
      idleBehavior(h, dim, weather, night);
      break;
  }
}

export function tickBehavior(): void {
  const night = isNightNow();
  const players = world.getAllPlayers();
  if (players.length === 0) return;
  const seen = new Map<string, { h: any; dim: any; p: any; dist: number; weather: Weather }>();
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
      horses = dim.getEntities({ location: p.location, maxDistance: LOD_MID, families: ["horse"] });
    } catch {
      continue;
    }
    for (const h of horses) {
      const d = dist2(h.location, p.location);
      const prev = seen.get(h.id);
      if (!prev || d < prev.dist) seen.set(h.id, { h, dim, p, dist: d, weather });
    }
  }
  for (const item of seen.values()) {
    const { h, dim, p, dist, weather } = item;
    try {
      // Rain makes the coat wet; clear weather dries it.
      const wet = h.getDynamicProperty(S.K.wet) === true;
      if (weather === "clear" && wet) h.setDynamicProperty(S.K.wet, false);
      else if (weather !== "clear" && !wet) h.setDynamicProperty(S.K.wet, true);
      // Winter: snow and ice slow horses down (winter horseshoes help).
      const br = breedOfEntity(h.typeId);
      if (!h.hasTag("hs_lead")) {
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
      }
      behaviorOf(h, p, dim, weather, night, dist);
    } catch (e) {
      logError("behavior", e);
    }
  }
}

// ---- Herd leadership transfer --------------------------------------------

export function tickHerd(): void {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let list: any[] = [];
    try {
      list = dim.getEntities({ families: ["horse"] });
    } catch {
      continue;
    }
    const members: any[] = [];
    for (const h of list) {
      if (S.isTamed(h) || S.isBaby(h) || h.hasTag("hs_lead")) continue;
      const lid = h.getDynamicProperty(S.K.herdLeader) as string | undefined;
      if (!lid) continue;
      try {
        if (!h.hasTag("hs_herd")) h.addTag("hs_herd");
      } catch {
        // ignore
      }
      members.push(h);
    }
    for (const h of members) {
      const lid = h.getDynamicProperty(S.K.herdLeader) as string | undefined;
      let leader: any;
      try {
        leader = lid ? world.getEntity(lid) : undefined;
      } catch {
        leader = undefined;
      }
      const leaderGone = !leader || (leader.dimension && leader.dimension.id !== dim.id);
      let weak = leaderGone;
      if (leader && !weak) {
        const hp = S.healthOf(leader);
        const st = S.getNum(leader, S.K.stamina, 100);
        const d = dist2(leader.location, h.location);
        weak =
          hp.cur < hp.max * 0.4 ||
          st < 15 ||
          S.isTamed(leader) ||
          S.isRidden(leader) ||
          d > 36;
      }
      if (!weak) continue;
      const peers = members.filter(
        (m) => (m.getDynamicProperty(S.K.herdLeader) as string | undefined) === lid && !S.isBaby(m),
      );
      if (peers.length < 2) continue;
      let best: any;
      let bestScore = -1;
      for (const m of peers) {
        if (m.hasTag("hs_downed")) continue;
        const hp = S.healthOf(m);
        const frac = hp.cur / Math.max(1, hp.max);
        const tr = S.traitOf(m).id;
        const score = frac + (tr === "brave" ? 0.5 : tr === "fast" ? 0.2 : tr === "shy" ? -0.3 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = m;
        }
      }
      if (!best || best.id === lid) continue;
      for (const m of peers) {
        try {
          m.setDynamicProperty(S.K.herdLeader, best.id);
          m.addTag("hs_herd");
        } catch {
          // ignore
        }
      }
      try {
        if (!best.getDynamicProperty(S.K.name)) best.nameTag = "Вожак";
        best.dimension.spawnParticle("minecraft:villager_happy", {
          x: best.location.x,
          y: best.location.y + 1.6,
          z: best.location.z,
        });
        best.dimension.playSound("mob.horse.ambient", best.location);
      } catch {
        // ignore
      }
    }
  }
}

// ---- Village bell --------------------------------------------------------

// A village bell calls tamed horses: they get alert and come closer to their
// home trough or the nearest hitching post.
export function onBellRing(p: any, b: any): void {
  const now = Date.now();
  let horses: any[] = [];
  try {
    horses = b.dimension.getEntities({ location: b.location, maxDistance: 32, families: ["horse"] });
  } catch {
    horses = [];
  }
  let n = 0;
  for (const h of horses) {
    if (!S.isTamed(h) || h.hasTag("hs_downed") || h.hasTag("hs_lead")) continue;
    try {
      let target: { x: number; y: number; z: number } | undefined;
      const home = h.getDynamicProperty(S.K.home) as string | undefined;
      if (home) {
        const a = home.split(",").map(Number);
        if (a.length === 3 && a.every((v) => !Number.isNaN(v))) target = { x: a[0], y: a[1], z: a[2] };
      }
      if (!target) {
        const post = cachedFind(h, "hitch", ["hs:hitching_post", "hs:feed_trough"], 10);
        if (post) target = post;
      }
      if (!target) target = { x: b.location.x + 0.5, y: b.location.y + 1, z: b.location.z + 0.5 };
      S.setNum(h, S.K.goalX, target.x);
      S.setNum(h, S.K.goalY, target.y);
      S.setNum(h, S.K.goalZ, target.z);
      S.setNum(h, S.K.bell, now + 15000);
      S.setNum(h, S.K.rest, 0);
      brains.delete(h.id);
      h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
      n++;
    } catch {
      // ignore
    }
  }
  try {
    if (n > 0) {
      b.dimension.playSound("mob.horse.ambient", b.location);
      p.onScreenDisplay?.setActionBar?.(`🔔 Колокол: ${n} лош. насторожились и идут к дому или коновязи.`);
    } else {
      p.onScreenDisplay?.setActionBar?.("🔔 Колокол звенит, но приручённых лошадей рядом нет.");
    }
  } catch {
    // ignore
  }
}

export { goalOf };
