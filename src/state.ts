import { Entity, Player, world } from "@minecraft/server";
import { BREEDS, Breed, breedOfEntity, getBreed } from "./breeds";

export const K = {
  trust: "hs:trust",
  stamina: "hs:stamina",
  thirst: "hs:thirst",
  gait: "hs:gait",
  downed: "hs:downed",
  infected: "hs:infected",
  orig: "hs:orig",
  tamed: "hs:tamed",
  parents: "hs:parents",
  mode: "hs:mode",
  owner: "hs:owner",
  shoe: "hs:shoe",
  shoeDura: "hs:shoe_dura",
  lamp: "hs:lamp",
  tether: "hs:tether",
  lasso: "hs:lasso",
  lassoBy: "hs:lasso_by",
  trait: "hs:trait",
  foalFed: "hs:foal_fed",
  xp: "hs:xp_speed",
  name: "hs:name",
  pull: "hs:pull",
  veltrap: "hs:veltrap",
  quest: "hs:quest",
  lastQuest: "hs:lastquest",
  lastPos: "hs:lastpos",
  home: "hs:home",
  ach: "hs:ach",
  breeds: "hs:tamed_breeds",
  armorEnch: "hs:armor_ench",
  bags: "hs:bags",
  foal: "hs:foal",
  herdLeader: "hs:herd_leader",
  mother: "hs:mother",
  rest: "hs:rest",
  wet: "hs:wet",
  flight: "hs:flight",
  flyBase: "hs:fly_base",
  flySt: "hs:fly_st",
  cold: "hs:cold",
  warm: "hs:warm",
  call: "hs:call",
  // v1.8 AI: roles, mood, memory, places, commands and goals
  role: "hs:role",
  mood: "hs:mood",
  moodT: "hs:mood_t",
  goal: "hs:goal",
  goalUntil: "hs:goal_until",
  goalX: "hs:goal_x",
  goalY: "hs:goal_y",
  goalZ: "hs:goal_z",
  mem: "hs:mem",
  pmem: "hs:pmem",
  places: "hs:places",
  seen: "hs:seen",
  fellAt: "hs:fell_at",
  lovedAt: "hs:loved_at",
  sleptAt: "hs:slept_at",
  walkedAt: "hs:walked_at",
  hurtAt: "hs:hurt_at",
  friendT: "hs:friend_t",
  cmd: "hs:cmd",
  bell: "hs:bell",
  yield: "hs:yield",
  trader: "hs:trader",
  foalNanny: "hs:foal_nanny",
  leadCmd: "hs:lead_cmd",
  patAt: "hs:pat_at",
} as const;

// Sets the horse command mode and keeps the hs_follow tag in sync for fast lookups.
export function setMode(e: Entity, mode: "free" | "stay" | "follow"): void {
  try {
    e.setDynamicProperty(K.mode, mode);
  } catch {
    // ignore
  }
  try {
    if (mode === "follow") e.addTag("hs_follow");
    else e.removeTag("hs_follow");
  } catch {
    // ignore
  }
}

export const VELTRAPS = [
  "white", "orange", "magenta", "light_blue", "yellow", "lime", "pink", "gray",
  "light_gray", "cyan", "purple", "blue", "brown", "green", "red", "black",
] as const;

export function veltrapIndex(itemId: string): number {
  if (!itemId.startsWith("hs:veltrap_")) return 0;
  const c = itemId.slice("hs:veltrap_".length);
  const i = VELTRAPS.indexOf(c as (typeof VELTRAPS)[number]);
  return i < 0 ? 0 : i + 1;
}

export const HORSE_TYPES = new Set<string>([
  "minecraft:horse",
  "minecraft:donkey",
  "minecraft:mule",
  "minecraft:skeleton_horse",
  "minecraft:zombie_horse",
  ...BREEDS.map((b) => `hs:${b.id}`),
]);

export const VANILLA_HORSE_TYPES = new Set<string>([
  "minecraft:horse",
  "minecraft:donkey",
  "minecraft:mule",
  "minecraft:skeleton_horse",
  "minecraft:zombie_horse",
]);

export const ZOMBIE_TYPES = [
  "minecraft:zombie",
  "minecraft:husk",
  "minecraft:drowned",
  "minecraft:zombie_villager",
  "minecraft:zombie_villager_v2",
];

export const LASSO_ALLOW = [
  "minecraft:zombie",
  "minecraft:husk",
  "minecraft:drowned",
  "minecraft:skeleton",
  "minecraft:spider",
  "minecraft:cave_spider",
  "minecraft:pillager",
  "minecraft:vindicator",
  "minecraft:witch",
  "minecraft:slime",
  "minecraft:magma_cube",
  "minecraft:cow",
  "minecraft:pig",
  "minecraft:sheep",
  "minecraft:chicken",
  "minecraft:rabbit",
  "minecraft:villager",
  "minecraft:wolf",
  "minecraft:cat",
  "minecraft:trader_llama",
];

export const HOSTILE_TYPES = new Set<string>([
  "minecraft:zombie",
  "minecraft:husk",
  "minecraft:drowned",
  "minecraft:zombie_villager",
  "minecraft:zombie_villager_v2",
  "minecraft:skeleton",
  "minecraft:stray",
  "minecraft:pillager",
  "minecraft:vindicator",
  "minecraft:evocation_illager",
  "minecraft:creeper",
  "minecraft:spider",
  "minecraft:cave_spider",
  "minecraft:witch",
  "minecraft:wolf",
]);

export const LASSO_DENY = new Set([
  "minecraft:warden",
  "minecraft:iron_golem",
  "minecraft:wither",
  "minecraft:creeper",
  "minecraft:enderman",
  "minecraft:ender_dragon",
  "minecraft:player",
  "minecraft:elder_guardian",
]);

export interface FoodDef {
  heal: number;
  bond: number;
  stamina?: number;
  thirst?: number;
}

export const FOODS: Record<string, FoodDef> = {
  "minecraft:apple": { heal: 4, bond: 0.25 },
  "minecraft:golden_apple": { heal: 12, bond: 0.5 },
  "minecraft:golden_carrot": { heal: 5, bond: 0.35 },
  "minecraft:carrot": { heal: 3, bond: 0.2 },
  "minecraft:wheat": { heal: 2, bond: 0.15 },
  "minecraft:sugar": { heal: 1, bond: 0.2 },
  "minecraft:bread": { heal: 4, bond: 0.25 },
  "minecraft:hay_block": { heal: 20, bond: 0.4 },
  "hs:oats": { heal: 3, bond: 0.25 },
  "hs:clover": { heal: 4, bond: 0.3 },
  "hs:sweet_carrot": { heal: 5, bond: 0.4 },
  "hs:oat_sheaf": { heal: 8, bond: 0.5 },
  "hs:oat_mash": { heal: 10, bond: 0.7 },
  "hs:sugar_cube": { heal: 3, bond: 0.5 },
  // v1.7 crops and feeds: rye = satiety, barley = trust, sunflower = stamina
  "hs:rye": { heal: 6, bond: 0.2 },
  "hs:barley": { heal: 3, bond: 0.5 },
  "hs:sunflower": { heal: 2, bond: 0.25, stamina: 30 },
  "hs:grain_mix": { heal: 12, bond: 0.8, stamina: 25 },
  "hs:herb_bundle": { heal: 2, bond: 0.2 },
};

export const BREED_FOOD: Record<string, string> = {
  "minecraft:horse": "minecraft:apple",
  "minecraft:donkey": "minecraft:wheat",
  "minecraft:mule": "minecraft:carrot",
  "minecraft:skeleton_horse": "minecraft:golden_carrot",
  "minecraft:zombie_horse": "minecraft:rotten_flesh",
};

export interface ShoeDef {
  name: string;
  amp: number;
  durability: number;
}

export const SHOES: Record<string, ShoeDef> = {
  "hs:copper_horseshoe": { name: "Медная", amp: 1, durability: 250 },
  "hs:iron_horseshoe": { name: "Железная", amp: 1, durability: 600 },
  "hs:gold_horseshoe": { name: "Золотая", amp: 2, durability: 180 },
  "hs:diamond_horseshoe": { name: "Алмазная", amp: 2, durability: 1800 },
  "hs:netherite_horseshoe": { name: "Незеритовая", amp: 2, durability: 3200 },
  "hs:winter_horseshoe": { name: "Зимняя", amp: 1, durability: 500 },
  "hs:light_horseshoe": { name: "Лёгкая", amp: 3, durability: 140 },
};

export const TRAITS = [
  { id: "brave", ru: "Смелая", emoji: "🦁" },
  { id: "shy", ru: "Пугливая", emoji: "🐰" },
  { id: "calm", ru: "Спокойная", emoji: "🌿" },
  { id: "fast", ru: "Резвая", emoji: "⚡" },
  { id: "stubborn", ru: "Упрямая", emoji: "🪨" },
  { id: "friendly", ru: "Дружелюбная", emoji: "💛" },
];

export const GAIT_NAMES = ["Шаг", "Рысь", "Галоп", "Карьер"];

export function traitOf(e: Entity): { id: string; ru: string; emoji: string } {
  const id = (e.getDynamicProperty(K.trait) as string | undefined) ?? "calm";
  return TRAITS.find((t) => t.id === id) ?? TRAITS[2];
}

export function assignTrait(e: Entity): void {
  if (e.getDynamicProperty(K.trait) !== undefined) return;
  const t = TRAITS[Math.floor(Math.random() * TRAITS.length)];
  try {
    e.setDynamicProperty(K.trait, t.id);
  } catch {
    // entity may not allow dynamic properties
  }
}

export function getNum(e: Entity, key: string, def: number): number {
  const v = e.getDynamicProperty(key);
  return typeof v === "number" ? v : def;
}

export function setNum(e: Entity, key: string, value: number): void {
  try {
    e.setDynamicProperty(key, value);
  } catch {
    // ignore
  }
}

export function isHorseEntity(e: Entity): boolean {
  return HORSE_TYPES.has(e.typeId);
}

export function isBaby(e: Entity): boolean {
  try {
    return e.getComponent("minecraft:is_baby") !== undefined;
  } catch {
    return false;
  }
}

export function isTamed(e: Entity): boolean {
  if (!isHorseEntity(e)) return false;
  try {
    if (e.getComponent("minecraft:is_tamed")) return true;
  } catch {
    // ignore
  }
  return e.getDynamicProperty(K.tamed) === true;
}

export function markTamed(e: Entity): void {
  try {
    e.setDynamicProperty(K.tamed, true);
  } catch {
    // ignore
  }
}

export function bondOf(e: Entity): number {
  return Math.max(0, Math.min(5, getNum(e, K.trust, 0)));
}

export function bondLevel(e: Entity): number {
  return Math.floor(bondOf(e));
}

export function bondStars(level: number): string {
  const n = Math.max(0, Math.min(5, level));
  return "★".repeat(n) + "☆".repeat(5 - n);
}

export function breedLabel(e: Entity): string {
  const b = breedOfEntity(e.typeId);
  if (b) return b.name.ru;
  switch (e.typeId) {
    case "minecraft:horse":
      return "Лошадь";
    case "minecraft:donkey":
      return "Осёл";
    case "minecraft:mule":
      return "Мул";
    case "minecraft:skeleton_horse":
      return "Лошадь-скелет";
    case "minecraft:zombie_horse":
      return "Зомби-лошадь";
    default:
      return "Лошадь";
  }
}

export function breedDef(e: Entity): Breed | undefined {
  return breedOfEntity(e.typeId);
}

export function entityName(e: Entity): string {
  return e.nameTag && e.nameTag.length > 0 ? e.nameTag : breedLabel(e);
}

export function healthOf(e: Entity): { cur: number; max: number } {
  try {
    const hp = e.getComponent("minecraft:health");
    if (hp) return { cur: hp.currentValue, max: hp.effectiveMax };
  } catch {
    // ignore
  }
  return { cur: 1, max: 1 };
}

export function bar(value: number, max: number, width = 10): string {
  const n = Math.max(0, Math.min(width, Math.round((value / Math.max(1, max)) * width)));
  return "§a" + "█".repeat(n) + "§7" + "░".repeat(width - n);
}

export function ownerOf(e: Entity): Player | undefined {
  const id = e.getDynamicProperty(K.owner) as string | undefined;
  if (!id) return undefined;
  return world.getAllPlayers().find((p) => p.id === id);
}

export function isRidden(e: Entity): boolean {
  try {
    const riders = e.getComponent("minecraft:riding") as unknown as { getRiders?: () => Entity[] } | undefined;
    if (riders && typeof riders.getRiders === "function") return riders.getRiders().length > 0;
  } catch {
    // ignore
  }
  return false;
}

export function riderOf(e: Entity): Player | undefined {
  for (const p of world.getAllPlayers()) {
    try {
      if (p.getComponent("minecraft:riding")) {
        const rc = e.getComponent("minecraft:rideable") as unknown as { getRiders?: () => Entity[] } | undefined;
        if (rc && typeof rc.getRiders === "function") {
          if (rc.getRiders().some((r) => r.id === p.id)) return p;
        }
      }
    } catch {
      // ignore
    }
  }
  return undefined;
}

export function getBondDef(e: Entity): Breed | undefined {
  return breedOfEntity(e.typeId) ?? (e.typeId === "minecraft:horse" ? getBreed("arabian") : undefined);
}

// v2.0: full moon night calms shy horses and wakes the Moon Circle.
export function isFullMoonNight(): boolean {
  try {
    const phase = (world as any).getMoonPhase ? world.getMoonPhase() : -1;
    if (phase !== 0) return false;
    const t = (world as any).getTimeOfDay ? world.getTimeOfDay() : 0;
    return t > 13000 && t < 23000;
  } catch {
    return false;
  }
}

export function speedHorizontal(e: Entity): number {
  try {
    const v = e.getVelocity();
    return Math.sqrt(v.x * v.x + v.z * v.z);
  } catch {
    return 0;
  }
}
