import { world } from "@minecraft/server";
import * as S from "./state";
import { breedOfEntity } from "./breeds";

// v1.8 "Масштабное обновление ИИ": roles, mood, limited memory, places,
// learned commands and transparent market prices. The movement brain itself
// lives in behavior.ts and uses these helpers.

// ---- Roles ---------------------------------------------------------------

export type Role = "" | "leader" | "sentinel" | "nanny" | "scout";

export interface RoleDef {
  id: Role;
  ru: string;
  emoji: string;
  desc: string;
}

export const ROLE_DEFS: RoleDef[] = [
  { id: "", ru: "Без роли", emoji: "➖", desc: "Обычное поведение лошади." },
  { id: "leader", ru: "Вожак", emoji: "🐎", desc: "Собирает табун за собой и ведёт к кормушке или поилке." },
  { id: "sentinel", ru: "Дозорный", emoji: "🔭", desc: "Стоит в стороне на возвышенности и первым чует врагов (радиус 14)." },
  { id: "nanny", ru: "Нянька", emoji: "🧸", desc: "Держит жеребят в 8 блоках и успокаивает их в грозу." },
  { id: "scout", ru: "Разведчик", emoji: "🧭", desc: "Запоминает воду, деревни и укрытия и делится памятью с табуном." },
];

export function roleOf(h: any): Role {
  const v = h.getDynamicProperty(S.K.role) as string | undefined;
  return ROLE_DEFS.some((r) => r.id === v) ? (v as Role) : "";
}

export function roleDefOf(role: Role): RoleDef {
  return ROLE_DEFS.find((r) => r.id === role) ?? ROLE_DEFS[0];
}

export function setRole(h: any, role: Role): void {
  try {
    if (role === "") h.setDynamicProperty(S.K.role, undefined);
    else h.setDynamicProperty(S.K.role, role);
  } catch {
    // ignore
  }
}

// ---- Mood ----------------------------------------------------------------

export type Mood = "inspired" | "calm" | "tired" | "sad";

export const MOOD_DEFS: Record<Mood, { ru: string; emoji: string }> = {
  inspired: { ru: "Воодушевлённая", emoji: "✨" },
  calm: { ru: "Спокойная", emoji: "🌿" },
  tired: { ru: "Усталая", emoji: "😴" },
  sad: { ru: "Грустная / Злая", emoji: "😠" },
};

export function moodOf(h: any): Mood {
  const v = h.getDynamicProperty(S.K.mood) as string | undefined;
  return v === "inspired" || v === "calm" || v === "tired" || v === "sad" ? v : "calm";
}

export function setMood(h: any, mood: Mood): void {
  try {
    if (h.getDynamicProperty(S.K.mood) !== mood) h.setDynamicProperty(S.K.mood, mood);
  } catch {
    // ignore
  }
}

function coldNow(h: any): boolean {
  try {
    const t = h.getDynamicProperty(S.K.cold);
    return typeof t === "number" && Date.now() - t < 600000;
  } catch {
    return false;
  }
}

export function computeMood(
  h: any,
  ctx: { night: boolean; nearFriend: boolean; ownerNear: boolean },
): Mood {
  const now = Date.now();
  const hp = S.healthOf(h);
  const hpFrac = hp.cur / Math.max(1, hp.max);
  const thirst = S.getNum(h, S.K.thirst, 100);
  const st = S.getNum(h, S.K.stamina, 100);
  const hurt = now - S.getNum(h, S.K.hurtAt, 0) < 120000;
  const grudge = activeGrudgeOf(h) > 0.15;
  const cold = coldNow(h);
  const loved = now - S.getNum(h, S.K.lovedAt, 0) < 180000;
  const slept = now - S.getNum(h, S.K.sleptAt, 0) < 600000;
  const walked = now - S.getNum(h, S.K.walkedAt, 0) < 300000;

  // Sad / angry: pain, insult, cold, hunger, thirst, loneliness.
  let sad = 0;
  if (hurt) sad += 25;
  if (grudge) sad += 20;
  if (cold) sad += 15;
  if (hpFrac < 0.35) sad += 20;
  if (thirst < 25) sad += 20;
  if (S.isTamed(h) && !ctx.ownerNear && !ctx.nearFriend) sad += 15;
  if (loved || slept || walked) sad = Math.max(0, sad - 45);
  if (sad >= 30) return "sad";

  // Tired: night without rest, low stamina, low health.
  let tired = 0;
  if (ctx.night && S.getNum(h, S.K.rest, 0) === 0) tired += 20;
  if (st < 25) tired += 25;
  if (hpFrac < 0.5) tired += 10;
  if (ctx.night) tired += 5;
  if (loved || slept) tired = Math.max(0, tired - 25);
  if (tired >= 25) return "tired";

  // Inspired: well fed, healthy, loved and in good company during the day.
  if (
    !ctx.night &&
    hpFrac >= 0.8 &&
    thirst >= 60 &&
    !cold &&
    !hurt &&
    st >= 40 &&
    (loved || ctx.ownerNear || ctx.nearFriend)
  ) {
    return "inspired";
  }
  return "calm";
}

// ---- Limited memory ------------------------------------------------------

const MEM_MAX = 8;
const MEM_TTL = 3 * 24 * 3600 * 1000; // events fade after 3 days
const GRUDGE_MS = 10 * 60 * 1000; // an insult fades in about 10 minutes
const PMEM_MAX = 5;
const PMEM_TTL = 14 * 24 * 3600 * 1000;

export const MEM_RU: Record<string, string> = {
  fav: "кормил(а) любимым лакомством",
  saved: "спас(ла) после падения",
  hit: "ударил(а)",
  left: "оставил(а) под дождём",
  tamed: "приручил(а)",
  play: "играл(а)",
};

export interface MemEvent {
  k: string;
  p?: string;
  t: number;
}

interface Pmem {
  fed: number;
  saved: number;
  hitT: number;
  hits: number;
  leftT: number;
  tamed: boolean;
  last: number;
}

export function memOf(h: any): MemEvent[] {
  try {
    const raw = h.getDynamicProperty(S.K.mem) as string | undefined;
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const now = Date.now();
    return arr
      .filter((e: any) => e && typeof e.k === "string" && typeof e.t === "number" && now - e.t < MEM_TTL)
      .slice(-MEM_MAX) as MemEvent[];
  } catch {
    return [];
  }
}

function saveMem(h: any, list: MemEvent[]): void {
  try {
    h.setDynamicProperty(S.K.mem, list.length > 0 ? JSON.stringify(list.slice(-MEM_MAX)) : undefined);
  } catch {
    // ignore
  }
}

export function recordMem(h: any, kind: string, playerId?: string): void {
  try {
    const list = memOf(h);
    list.push({ k: kind, p: playerId, t: Date.now() });
    saveMem(h, list);
  } catch {
    // ignore
  }
}

export function hasMem(h: any, kind: string, playerId?: string): boolean {
  return memOf(h).some((e) => e.k === kind && (playerId === undefined || e.p === playerId));
}

function pmemOf(h: any): Record<string, Pmem> {
  try {
    const raw = h.getDynamicProperty(S.K.pmem) as string | undefined;
    if (!raw) return {};
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object") return {};
    return obj as Record<string, Pmem>;
  } catch {
    return {};
  }
}

function savePmem(h: any, map: Record<string, Pmem>): void {
  try {
    const now = Date.now();
    let keys = Object.keys(map).filter((k) => now - (map[k].last ?? 0) < PMEM_TTL);
    if (keys.length > PMEM_MAX) {
      keys.sort((a, b) => (map[b].last ?? 0) - (map[a].last ?? 0));
      keys = keys.slice(0, PMEM_MAX);
    }
    const out: Record<string, Pmem> = {};
    for (const k of keys) out[k] = map[k];
    h.setDynamicProperty(S.K.pmem, keys.length > 0 ? JSON.stringify(out) : undefined);
  } catch {
    // ignore
  }
}

function bumpPmem(h: any, playerId: string, fn: (e: Pmem) => void): void {
  const map = pmemOf(h);
  const e: Pmem = map[playerId] ?? { fed: 0, saved: 0, hitT: 0, hits: 0, leftT: 0, tamed: false, last: 0 };
  fn(e);
  e.last = Date.now();
  map[playerId] = e;
  savePmem(h, map);
}

export function recordFavorite(h: any, playerId: string): void {
  recordMem(h, "fav", playerId);
  S.setNum(h, S.K.lovedAt, Date.now());
  bumpPmem(h, playerId, (e) => {
    e.fed++;
    // A favourite treat clears the grudge at once.
    e.hits = 0;
    e.hitT = 0;
  });
}

export function recordSaved(h: any, playerId: string): void {
  recordMem(h, "saved", playerId);
  S.setNum(h, S.K.lovedAt, Date.now());
  bumpPmem(h, playerId, (e) => {
    e.saved++;
  });
}

export function recordHit(h: any, playerId: string): void {
  recordMem(h, "hit", playerId);
  S.setNum(h, S.K.hurtAt, Date.now());
  bumpPmem(h, playerId, (e) => {
    e.hits = Math.min(5, e.hits + 1);
    e.hitT = Date.now();
  });
}

export function recordLeft(h: any, playerId: string): void {
  recordMem(h, "left", playerId);
  bumpPmem(h, playerId, (e) => {
    e.leftT = Date.now();
  });
}

export function recordTamed(h: any, playerId: string): void {
  recordMem(h, "tamed", playerId);
  bumpPmem(h, playerId, (e) => {
    e.tamed = true;
  });
}

// 0..1: how strong the grudge against one player is right now.
export function grudgeOf(h: any, playerId: string): number {
  const e = pmemOf(h)[playerId];
  if (!e || !e.hitT || e.hits <= 0) return 0;
  const age = Date.now() - e.hitT;
  if (age > GRUDGE_MS) return 0;
  const decay = 1 - age / GRUDGE_MS;
  return Math.min(1, e.hits * 0.4) * decay;
}

export function activeGrudgeOf(h: any): number {
  const now = Date.now();
  let best = 0;
  for (const pid of Object.keys(pmemOf(h))) {
    const e = pmemOf(h)[pid];
    if (!e || !e.hitT || e.hits <= 0) continue;
    const age = now - e.hitT;
    if (age > GRUDGE_MS) continue;
    best = Math.max(best, Math.min(1, e.hits * 0.4) * (1 - age / GRUDGE_MS));
  }
  return best;
}

export function memSummary(h: any): string {
  const now = Date.now();
  const map = pmemOf(h);
  let fed = 0;
  let saved = 0;
  let hits = 0;
  let left = 0;
  for (const pid of Object.keys(map)) {
    const e = map[pid];
    if (!e) continue;
    fed += e.fed ?? 0;
    saved += e.saved ?? 0;
    if (e.hitT && now - e.hitT < GRUDGE_MS) hits += e.hits ?? 0;
    if (e.leftT && now - e.leftT < 3600000) left++;
  }
  return `любимых лакомств ${fed}, спасений ${saved}, обид ${hits}, брошен под дождём ${left}`;
}

// ---- Places (scout memory, max 5 per horse) ------------------------------

const PLACE_MAX = 5;
const PLACE_TTL = 30 * 60 * 1000;

export interface Place {
  k: string;
  x: number;
  y: number;
  z: number;
  t: number;
}

export function placesOf(h: any): Place[] {
  try {
    const raw = h.getDynamicProperty(S.K.places) as string | undefined;
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const now = Date.now();
    return arr
      .filter((p: any) => p && typeof p.k === "string" && typeof p.x === "number" && now - p.t < PLACE_TTL)
      .slice(-PLACE_MAX) as Place[];
  } catch {
    return [];
  }
}

function savePlaces(h: any, list: Place[]): void {
  try {
    h.setDynamicProperty(S.K.places, list.length > 0 ? JSON.stringify(list.slice(-PLACE_MAX)) : undefined);
  } catch {
    // ignore
  }
}

export function rememberPlace(h: any, kind: string, loc: { x: number; y: number; z: number }): void {
  try {
    const list = placesOf(h);
    const near = list.find((p) => p.k === kind && Math.hypot(p.x - loc.x, p.z - loc.z) < 6);
    const entry: Place = { k: kind, x: loc.x, y: loc.y, z: loc.z, t: Date.now() };
    if (near) {
      near.x = entry.x;
      near.y = entry.y;
      near.z = entry.z;
      near.t = entry.t;
    } else {
      list.push(entry);
    }
    while (list.length > PLACE_MAX) list.shift();
    savePlaces(h, list);
  } catch {
    // ignore
  }
}

export function nearestPlace(h: any, kind: string, radius = 48): Place | undefined {
  const loc = h.location;
  let best: Place | undefined;
  let bestD = radius;
  for (const p of placesOf(h)) {
    if (p.k !== kind) continue;
    const d = Math.hypot(p.x - loc.x, p.z - loc.z);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

// A scout shares remembered places with the herd around it.
export function sharePlaces(from: any, dim: any): void {
  try {
    const list = placesOf(from);
    if (list.length === 0) return;
    const others = dim.getEntities({ location: from.location, maxDistance: 24, families: ["horse"] });
    for (const o of others) {
      if (o.id === from.id) continue;
      for (const p of list) rememberPlace(o, p.k, { x: p.x, y: p.y, z: p.z });
    }
  } catch {
    // ignore
  }
}

// ---- Learned commands ----------------------------------------------------

export const CMD_RU: Record<string, string> = {
  follow: "Идти следом",
  stay: "Стоять здесь",
  call: "Отклик на кличку",
  fly: "Взлёт и посадка",
};

export function commandsOf(h: any): string[] {
  try {
    const raw = h.getDynamicProperty(S.K.cmd) as string | undefined;
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((c: any) => typeof c === "string" && CMD_RU[c]).slice(0, 8);
  } catch {
    return [];
  }
}

export function addCommand(h: any, id: string): void {
  if (!CMD_RU[id]) return;
  try {
    const list = commandsOf(h);
    if (list.includes(id)) return;
    list.push(id);
    h.setDynamicProperty(S.K.cmd, JSON.stringify(list.slice(0, 8)));
  } catch {
    // ignore
  }
}

// ---- Market price breakdown ----------------------------------------------

export interface PriceLine {
  ru: string;
  v: number;
  note?: string;
}

export interface PriceResult {
  total: number;
  lines: PriceLine[];
  groomed: boolean;
}

const TRAIT_PRICE: Record<string, number> = {
  brave: 2,
  fast: 2,
  friendly: 2,
  calm: 1,
  shy: 0,
  stubborn: -1,
};

const MOOD_PRICE: Record<Mood, number> = {
  inspired: 2,
  calm: 0,
  tired: -1,
  sad: -2,
};

// v1.8: transparent price = breed + training + trust + trait + mood +
// commands + green bonus for a well-groomed horse.
export function priceBreakdown(h: any): PriceResult {
  const br = breedOfEntity(h.typeId);
  const lines: PriceLine[] = [];
  const base = br ? 10 + Math.round((br.health[0] + br.health[1]) / 8) : 8;
  lines.push({ ru: `Порода «${br ? br.name.ru : S.breedLabel(h)}»`, v: base });

  const lvl = Math.min(6, Math.floor(S.getNum(h, S.K.xp, 0) / 10));
  lines.push({ ru: "Прокачка", v: lvl });

  const trust = Math.round(S.bondOf(h)) * 2;
  lines.push({ ru: `Доверие ${S.bondStars(S.bondLevel(h))}`, v: trust });

  const tr = S.traitOf(h);
  const traitV = TRAIT_PRICE[tr.id] ?? 0;
  lines.push({ ru: `Характер: ${tr.ru}`, v: traitV });

  const mood = moodOf(h);
  const moodV = MOOD_PRICE[mood];
  lines.push({ ru: `Настроение: ${MOOD_DEFS[mood].ru}`, v: moodV });

  const cmds = commandsOf(h);
  lines.push({ ru: `Команды: ${cmds.length > 0 ? cmds.map((c) => CMD_RU[c]).join(", ") : "нет"}`, v: cmds.length });

  const hp = S.healthOf(h);
  const groomed =
    hp.cur >= hp.max * 0.95 &&
    !coldNow(h) &&
    h.getDynamicProperty(S.K.wet) !== true &&
    !h.hasTag("hs_downed") &&
    S.bondOf(h) >= 3 &&
    (mood === "inspired" || mood === "calm");
  lines.push({ ru: "Ухоженная лошадь", v: groomed ? 3 : 0, note: groomed ? "зелёный бонус" : undefined });

  const total = Math.max(3, lines.reduce((s, l) => s + l.v, 0));
  return { total, lines, groomed };
}

export function playerNearGeneric(h: any, id: string): boolean {
  try {
    return world.getAllPlayers().some((p) => p.id === id);
  } catch {
    return false;
  }
}
