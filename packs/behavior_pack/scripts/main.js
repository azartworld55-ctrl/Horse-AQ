// src/main.ts
import { world as world13, system as system8 } from "@minecraft/server";

// src/breeds.json
var breeds_default = {
  breeds: [
    {
      id: "arabian",
      name: { ru: "\u0410\u0440\u0430\u0431\u0441\u043A\u0430\u044F", en: "Arabian" },
      health: [22, 26],
      speed: [0.28, 0.34],
      jump: [0.7, 0.9],
      scale: 0.96,
      slots: 9,
      water: 0.7,
      tame: [3, 5],
      favorite: "apple",
      perk: "maneuver",
      mythical: false,
      coat: { hue: -0.02, sat: 1.2, val: 0.95 }
    },
    {
      id: "akhal_teke",
      name: { ru: "\u0410\u0445\u0430\u043B\u0442\u0435\u043A\u0438\u043D\u0441\u043A\u0430\u044F", en: "Akhal-Teke" },
      health: [20, 24],
      speed: [0.3, 0.36],
      jump: [0.6, 0.8],
      scale: 1.02,
      slots: 9,
      water: 0.45,
      tame: [4, 6],
      favorite: "hs:sugar_cube",
      perk: "shimmer",
      mythical: false,
      coat: { hue: 0.04, sat: 1.6, val: 1.9 }
    },
    {
      id: "friesian",
      name: { ru: "\u0424\u0440\u0438\u0437\u0441\u043A\u0430\u044F", en: "Friesian" },
      health: [30, 34],
      speed: [0.24, 0.3],
      jump: [0.55, 0.75],
      scale: 1.08,
      slots: 15,
      water: 1,
      tame: [4, 6],
      favorite: "hs:sweet_carrot",
      perk: "dark_resist",
      mythical: false,
      coat: { hue: 0, sat: 0.12, val: 0.42 }
    },
    {
      id: "shire",
      name: { ru: "\u0428\u0430\u0439\u0440", en: "Shire" },
      health: [46, 52],
      speed: [0.11, 0.15],
      jump: [0.4, 0.52],
      scale: 1.24,
      slots: 27,
      water: 0.8,
      tame: [1, 3],
      favorite: "bread",
      perk: "ram",
      mythical: false,
      coat: { hue: -0.02, sat: 0.95, val: 0.62 }
    },
    {
      id: "clydesdale",
      name: { ru: "\u041A\u043B\u0430\u0439\u0434\u0441\u0434\u0435\u0439\u043B", en: "Clydesdale" },
      health: [40, 44],
      speed: [0.13, 0.17],
      jump: [0.42, 0.55],
      scale: 1.18,
      slots: 27,
      water: 1,
      tame: [1, 3],
      favorite: "apple",
      perk: "ram",
      mythical: false,
      coat: { hue: 0.01, sat: 1.35, val: 1.25 }
    },
    {
      id: "mustang",
      name: { ru: "\u041C\u0443\u0441\u0442\u0430\u043D\u0433", en: "Mustang" },
      health: [26, 30],
      speed: [0.27, 0.34],
      jump: [0.6, 0.8],
      scale: 1,
      slots: 12,
      water: 0.75,
      tame: [5, 8],
      favorite: "hs:oat_sheaf",
      perk: "plains",
      mythical: false,
      coat: { hue: 0.01, sat: 0.65, val: 1.05 }
    },
    {
      id: "appaloosa",
      name: { ru: "\u0410\u043F\u043F\u0430\u043B\u0443\u0437\u0430", en: "Appaloosa" },
      health: [24, 28],
      speed: [0.25, 0.31],
      jump: [0.7, 0.95],
      scale: 1,
      slots: 12,
      water: 1,
      tame: [2, 4],
      favorite: "carrot",
      perk: "agile",
      mythical: false,
      coat: {
        hue: 0.08,
        sat: 0.22,
        val: 2.6,
        pattern: "spots",
        density: 0.16,
        spot: { hue: 0.07, sat: 0.4, val: 0.28 }
      }
    },
    {
      id: "andalusian",
      name: { ru: "\u0410\u043D\u0434\u0430\u043B\u0443\u0437\u0441\u043A\u0430\u044F", en: "Andalusian" },
      health: [26, 32],
      speed: [0.24, 0.3],
      jump: [0.6, 0.8],
      scale: 1.04,
      slots: 12,
      water: 0.8,
      tame: [3, 5],
      favorite: "hs:oat_mash",
      perk: "brave",
      mythical: false,
      coat: { hue: 0, sat: 0.07, val: 1.7, pattern: "dapple", density: 0.34 }
    },
    {
      id: "icelandic",
      name: { ru: "\u0418\u0441\u043B\u0430\u043D\u0434\u0441\u043A\u0430\u044F", en: "Icelandic" },
      health: [26, 30],
      speed: [0.18, 0.24],
      jump: [0.5, 0.65],
      scale: 0.9,
      slots: 15,
      water: 1.4,
      tame: [1, 3],
      favorite: "hs:clover",
      perk: "tolt",
      mythical: false,
      coat: { hue: 0.07, sat: 0.9, val: 1.75 }
    },
    {
      id: "haflinger",
      name: { ru: "\u0425\u0430\u0439\u0444\u043B\u0438\u043D\u0433\u0435\u0440", en: "Haflinger" },
      health: [26, 30],
      speed: [0.18, 0.22],
      jump: [0.6, 0.75],
      scale: 0.92,
      slots: 15,
      water: 1,
      tame: [1, 2],
      favorite: "sugar",
      perk: "mountain",
      mythical: false,
      coat: { hue: -5e-3, sat: 1.6, val: 1.35 }
    },
    {
      id: "unicorn",
      name: { ru: "\u0415\u0434\u0438\u043D\u043E\u0440\u043E\u0433", en: "Unicorn" },
      health: [34, 38],
      speed: [0.3, 0.36],
      jump: [0.75, 0.95],
      scale: 0.95,
      slots: 15,
      water: 1.1,
      tame: [1, 1],
      favorite: "golden_apple",
      perk: "heal_rider",
      mythical: true,
      coat: { hue: 0, sat: 0.03, val: 3.2 }
    },
    {
      id: "pegasus",
      name: { ru: "\u041F\u0435\u0433\u0430\u0441", en: "Pegasus" },
      health: [28, 32],
      speed: [0.3, 0.36],
      jump: [0.85, 1.05],
      scale: 1,
      slots: 15,
      water: 1,
      tame: [1, 1],
      favorite: "golden_carrot",
      perk: "glide",
      mythical: true,
      coat: { hue: 0, sat: 0.08, val: 2.4 }
    },
    {
      id: "infernal",
      name: { ru: "\u0418\u043D\u0444\u0435\u0440\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u043A\u0430\u043A\u0443\u043D", en: "Infernal Steed" },
      health: [34, 40],
      speed: [0.28, 0.34],
      jump: [0.7, 0.85],
      scale: 1.05,
      slots: 15,
      water: 0.1,
      tame: [1, 1],
      favorite: "golden_apple",
      perk: "fire",
      mythical: true,
      coat: { hue: 0.03, sat: 1.4, val: 0.55 }
    },
    {
      id: "phantom_steed",
      name: { ru: "\u041B\u0443\u043D\u043D\u044B\u0439 \u0444\u0430\u043D\u0442\u043E\u043C", en: "Moonlit Phantom" },
      health: [26, 30],
      speed: [0.26, 0.32],
      jump: [0.7, 0.85],
      scale: 1,
      slots: 15,
      water: 0.9,
      tame: [1, 1],
      favorite: "golden_carrot",
      perk: "night",
      mythical: true,
      coat: { hue: 0.6, sat: 0.5, val: 1.3 }
    }
  ]
};

// src/breeds.ts
var NAMESPACE = "hs";
var BREEDS = breeds_default.breeds;
function getBreed(id) {
  return BREEDS.find((b) => b.id === id);
}
function breedOfEntity(typeId) {
  if (!typeId.startsWith(`${NAMESPACE}:`)) return void 0;
  return getBreed(typeId.slice(NAMESPACE.length + 1));
}
var MYTHICAL_BREEDS = BREEDS.filter((b) => b.mythical);

// src/items.ts
import { system as system7 } from "@minecraft/server";

// src/state.ts
import { world } from "@minecraft/server";
var K = {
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
  leadCmd: "hs:lead_cmd"
};
function setMode(e, mode) {
  try {
    e.setDynamicProperty(K.mode, mode);
  } catch {
  }
  try {
    if (mode === "follow") e.addTag("hs_follow");
    else e.removeTag("hs_follow");
  } catch {
  }
}
var VELTRAPS = [
  "white",
  "orange",
  "magenta",
  "light_blue",
  "yellow",
  "lime",
  "pink",
  "gray",
  "light_gray",
  "cyan",
  "purple",
  "blue",
  "brown",
  "green",
  "red",
  "black"
];
function veltrapIndex(itemId) {
  if (!itemId.startsWith("hs:veltrap_")) return 0;
  const c = itemId.slice("hs:veltrap_".length);
  const i = VELTRAPS.indexOf(c);
  return i < 0 ? 0 : i + 1;
}
var HORSE_TYPES = /* @__PURE__ */ new Set([
  "minecraft:horse",
  "minecraft:donkey",
  "minecraft:mule",
  "minecraft:skeleton_horse",
  "minecraft:zombie_horse",
  ...BREEDS.map((b) => `hs:${b.id}`)
]);
var ZOMBIE_TYPES = [
  "minecraft:zombie",
  "minecraft:husk",
  "minecraft:drowned",
  "minecraft:zombie_villager",
  "minecraft:zombie_villager_v2"
];
var LASSO_ALLOW = [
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
  "minecraft:trader_llama"
];
var HOSTILE_TYPES = /* @__PURE__ */ new Set([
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
  "minecraft:wolf"
]);
var LASSO_DENY = /* @__PURE__ */ new Set([
  "minecraft:warden",
  "minecraft:iron_golem",
  "minecraft:wither",
  "minecraft:creeper",
  "minecraft:enderman",
  "minecraft:ender_dragon",
  "minecraft:player",
  "minecraft:elder_guardian"
]);
var FOODS = {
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
  "hs:herb_bundle": { heal: 2, bond: 0.2 }
};
var BREED_FOOD = {
  "minecraft:horse": "minecraft:apple",
  "minecraft:donkey": "minecraft:wheat",
  "minecraft:mule": "minecraft:carrot",
  "minecraft:skeleton_horse": "minecraft:golden_carrot",
  "minecraft:zombie_horse": "minecraft:rotten_flesh"
};
var SHOES = {
  "hs:copper_horseshoe": { name: "\u041C\u0435\u0434\u043D\u0430\u044F", amp: 1, durability: 250 },
  "hs:iron_horseshoe": { name: "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F", amp: 1, durability: 600 },
  "hs:gold_horseshoe": { name: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F", amp: 2, durability: 180 },
  "hs:diamond_horseshoe": { name: "\u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F", amp: 2, durability: 1800 },
  "hs:netherite_horseshoe": { name: "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F", amp: 2, durability: 3200 },
  "hs:winter_horseshoe": { name: "\u0417\u0438\u043C\u043D\u044F\u044F", amp: 1, durability: 500 },
  "hs:light_horseshoe": { name: "\u041B\u0451\u0433\u043A\u0430\u044F", amp: 3, durability: 140 }
};
var TRAITS = [
  { id: "brave", ru: "\u0421\u043C\u0435\u043B\u0430\u044F", emoji: "\u{1F981}" },
  { id: "shy", ru: "\u041F\u0443\u0433\u043B\u0438\u0432\u0430\u044F", emoji: "\u{1F430}" },
  { id: "calm", ru: "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u0430\u044F", emoji: "\u{1F33F}" },
  { id: "fast", ru: "\u0420\u0435\u0437\u0432\u0430\u044F", emoji: "\u26A1" },
  { id: "stubborn", ru: "\u0423\u043F\u0440\u044F\u043C\u0430\u044F", emoji: "\u{1FAA8}" },
  { id: "friendly", ru: "\u0414\u0440\u0443\u0436\u0435\u043B\u044E\u0431\u043D\u0430\u044F", emoji: "\u{1F49B}" }
];
var GAIT_NAMES = ["\u0428\u0430\u0433", "\u0420\u044B\u0441\u044C", "\u0413\u0430\u043B\u043E\u043F", "\u041A\u0430\u0440\u044C\u0435\u0440"];
function traitOf(e) {
  const id = e.getDynamicProperty(K.trait) ?? "calm";
  return TRAITS.find((t) => t.id === id) ?? TRAITS[2];
}
function assignTrait(e) {
  if (e.getDynamicProperty(K.trait) !== void 0) return;
  const t = TRAITS[Math.floor(Math.random() * TRAITS.length)];
  try {
    e.setDynamicProperty(K.trait, t.id);
  } catch {
  }
}
function getNum(e, key, def) {
  const v = e.getDynamicProperty(key);
  return typeof v === "number" ? v : def;
}
function setNum(e, key, value) {
  try {
    e.setDynamicProperty(key, value);
  } catch {
  }
}
function isHorseEntity(e) {
  return HORSE_TYPES.has(e.typeId);
}
function isBaby(e) {
  try {
    return e.getComponent("minecraft:is_baby") !== void 0;
  } catch {
    return false;
  }
}
function isTamed(e) {
  if (!isHorseEntity(e)) return false;
  try {
    if (e.getComponent("minecraft:is_tamed")) return true;
  } catch {
  }
  return e.getDynamicProperty(K.tamed) === true;
}
function markTamed(e) {
  try {
    e.setDynamicProperty(K.tamed, true);
  } catch {
  }
}
function bondOf(e) {
  return Math.max(0, Math.min(5, getNum(e, K.trust, 0)));
}
function bondLevel(e) {
  return Math.floor(bondOf(e));
}
function bondStars(level) {
  const n = Math.max(0, Math.min(5, level));
  return "\u2605".repeat(n) + "\u2606".repeat(5 - n);
}
function breedLabel(e) {
  const b = breedOfEntity(e.typeId);
  if (b) return b.name.ru;
  switch (e.typeId) {
    case "minecraft:horse":
      return "\u041B\u043E\u0448\u0430\u0434\u044C";
    case "minecraft:donkey":
      return "\u041E\u0441\u0451\u043B";
    case "minecraft:mule":
      return "\u041C\u0443\u043B";
    case "minecraft:skeleton_horse":
      return "\u041B\u043E\u0448\u0430\u0434\u044C-\u0441\u043A\u0435\u043B\u0435\u0442";
    case "minecraft:zombie_horse":
      return "\u0417\u043E\u043C\u0431\u0438-\u043B\u043E\u0448\u0430\u0434\u044C";
    default:
      return "\u041B\u043E\u0448\u0430\u0434\u044C";
  }
}
function entityName(e) {
  return e.nameTag && e.nameTag.length > 0 ? e.nameTag : breedLabel(e);
}
function healthOf(e) {
  try {
    const hp = e.getComponent("minecraft:health");
    if (hp) return { cur: hp.currentValue, max: hp.effectiveMax };
  } catch {
  }
  return { cur: 1, max: 1 };
}
function bar(value, max, width = 10) {
  const n = Math.max(0, Math.min(width, Math.round(value / Math.max(1, max) * width)));
  return "\xA7a" + "\u2588".repeat(n) + "\xA77" + "\u2591".repeat(width - n);
}
function isRidden(e) {
  try {
    const riders = e.getComponent("minecraft:riding");
    if (riders && typeof riders.getRiders === "function") return riders.getRiders().length > 0;
  } catch {
  }
  return false;
}
function speedHorizontal(e) {
  try {
    const v = e.getVelocity();
    return Math.sqrt(v.x * v.x + v.z * v.z);
  } catch {
    return 0;
  }
}

// src/ui.ts
import { world as world8, system as system5, ItemStack as ItemStack3 } from "@minecraft/server";
import { ActionFormData as ActionFormData4, ModalFormData as ModalFormData2 } from "@minecraft/server-ui";

// src/quests.ts
import { world as world2, system as system2, ItemStack } from "@minecraft/server";
import { ActionFormData as ActionFormData2 } from "@minecraft/server-ui";

// src/achievements.ts
import { system } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
var ACHIEVEMENTS = [
  { id: "first_ride", title: "\u041F\u0435\u0440\u0432\u044B\u0439 \u0437\u0430\u0435\u0437\u0434", desc: "\u0421\u044F\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C \u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C.", xp: 15 },
  { id: "thunder", title: "\u041E\u0441\u0435\u0434\u043B\u0430\u043B \u0433\u0440\u043E\u043C-\u043A\u043E\u043D\u044F", desc: "\u041E\u0441\u0435\u0434\u043B\u0430\u0439 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u043A\u0430\u043A\u0443\u043D\u0430.", xp: 50 },
  { id: "tamer", title: "\u041F\u0440\u0438\u0440\u0443\u0447\u0438\u043B \u0432\u0441\u0435 \u043F\u043E\u0440\u043E\u0434\u044B", desc: "\u041F\u0440\u0438\u0440\u0443\u0447\u0438 10 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u043F\u043E\u0440\u043E\u0434 \u043B\u043E\u0448\u0430\u0434\u0435\u0439.", xp: 150 },
  { id: "rear", title: "\u041D\u0430 \u0434\u044B\u0431\u044B", desc: "\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u043B\u043E\u0448\u0430\u0434\u044C \u043D\u0430 \u0434\u044B\u0431\u044B \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435.", xp: 20 },
  { id: "breeder", title: "\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043E\u043A", desc: "\u041F\u043E\u043B\u0443\u0447\u0438 \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043A\u0430 \u043E\u0442 \u0434\u0432\u0443\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439.", xp: 40 },
  { id: "cart", title: "\u041A\u0430\u0440\u0430\u0432\u0430\u043D", desc: "\u041F\u0440\u0438\u0446\u0435\u043F\u0438 \u043F\u043E\u0432\u043E\u0437\u043A\u0443 \u043A \u043B\u043E\u0448\u0430\u0434\u0438.", xp: 25 },
  { id: "foal_found", title: "\u0421\u043F\u0430\u0441\u0430\u0442\u0435\u043B\u044C \u0436\u0435\u0440\u0435\u0431\u044F\u0442", desc: "\u041D\u0430\u0439\u0434\u0438 \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u043D\u043E\u0433\u043E \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043A\u0430 \u043F\u043E \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0443.", xp: 30 },
  { id: "trader", title: "\u0422\u043E\u0440\u0433\u043E\u0432\u0435\u0446", desc: "\u041F\u0440\u043E\u0434\u0430\u0439 \u043B\u043E\u0448\u0430\u0434\u044C \u0411\u0440\u043E\u0434\u044F\u0447\u0435\u043C\u0443 \u041A\u043E\u043D\u043E\u0432\u043E\u0434\u0443.", xp: 30 },
  { id: "legend", title: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u043A\u043E\u043D\u044E\u0448\u043D\u0438", desc: "\u0421\u043E\u0431\u0435\u0440\u0438 \u0432\u0441\u0435 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F.", xp: 100 }
];
var NORMAL_BREED_IDS = BREEDS.filter((b) => !b.mythical).map((b) => b.id);
function load(player) {
  try {
    const raw = player.getDynamicProperty(K.ach);
    if (!raw) return {};
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}
function save(player, data) {
  try {
    player.setDynamicProperty(K.ach, JSON.stringify(data));
  } catch {
  }
}
function grant(player, id) {
  if (!player || typeof player.getDynamicProperty !== "function") return;
  const def = ACHIEVEMENTS.find((a) => a.id === id);
  if (!def) return;
  const data = load(player);
  if (data[id]) return;
  data[id] = true;
  save(player, data);
  try {
    player.addExperience(def.xp);
  } catch {
  }
  try {
    player.onScreenDisplay.setActionBar(`\u{1F3C6} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435: ${def.title} (+${def.xp} \u043E\u043F\u044B\u0442\u0430)`);
    player.playSound("random.levelup");
  } catch {
  }
  if (id !== "legend") {
    const total2 = ACHIEVEMENTS.filter((a) => a.id !== "legend").every((a) => load(player)[a.id] === true);
    if (total2) grant(player, "legend");
  }
}
function tamedBreeds(player) {
  try {
    const raw = player.getDynamicProperty(K.breeds);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
function recordTamedBreed(player, breedId) {
  if (!player || !breedId) return;
  if (!NORMAL_BREED_IDS.includes(breedId)) return;
  const list = tamedBreeds(player);
  if (list.includes(breedId)) return;
  list.push(breedId);
  try {
    player.setDynamicProperty(K.breeds, JSON.stringify(list));
  } catch {
  }
  if (NORMAL_BREED_IDS.every((id) => list.includes(id))) grant(player, "tamer");
}
function recordRide(player, br) {
  grant(player, "first_ride");
  if (br && br.mythical) grant(player, "thunder");
  if (br && br.id) recordTamedBreed(player, br.id);
}
function openAchievementsMenu(player) {
  const data = load(player);
  const lines = ACHIEVEMENTS.map((a) => `${data[a.id] ? "\xA7a\u2714" : "\xA77\u2716"} \xA7f${a.title} \xA77(+${a.xp} \u043E\u043F\u044B\u0442\u0430)
\xA77   ${a.desc}`);
  const done = ACHIEVEMENTS.filter((a) => data[a.id]).length;
  const body = `\xA77\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E: \xA7e${done}/${ACHIEVEMENTS.length}

${lines.join("\n")}`;
  new ActionFormData().title("\u{1F3C6} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F").body(body).button("OK").show(player).catch(() => void 0);
  system.run(() => void 0);
}

// src/quests.ts
var NORMAL_BREEDS = [
  "arabian",
  "akhal_teke",
  "friesian",
  "shire",
  "clydesdale",
  "mustang",
  "appaloosa",
  "andalusian",
  "icelandic",
  "haflinger"
];
var QUESTS = [
  {
    id: "oats",
    title: () => "\u041F\u0440\u0438\u043D\u0435\u0441\u0438 16 \u043E\u0432\u0441\u0430",
    desc: () => "\u0421\u043E\u0431\u0435\u0440\u0438 16 \u043E\u0432\u0441\u0430 (\u0440\u0430\u0441\u0442\u0451\u0442 \u0438\u0437 \u0441\u0435\u043C\u044F\u043D \u043E\u0432\u0441\u0430, \u043F\u0430\u0434\u0430\u0435\u0442 \u0438\u0437 \u0442\u0440\u0430\u0432\u044B) \u0438 \u043F\u0440\u0438\u043D\u0435\u0441\u0438 \u0435\u0433\u043E.",
    need: 16,
    emeralds: 4,
    reward: [["hs:sugar_cube", 2]]
  },
  {
    id: "zombie",
    title: () => "\u041F\u043E\u0439\u043C\u0430\u0439 \u0437\u043E\u043C\u0431\u0438 \u043B\u0430\u0441\u0441\u043E",
    desc: () => "\u0411\u0440\u043E\u0441\u044C \u043B\u0430\u0441\u0441\u043E \u0432 \u0437\u043E\u043C\u0431\u0438, \u043A\u0430\u0434\u0430\u0432\u0440\u0430, \u0443\u0442\u043E\u043F\u043B\u0435\u043D\u043D\u0438\u043A\u0430 \u0438\u043B\u0438 \u0437\u043E\u043C\u0431\u0438-\u0436\u0438\u0442\u0435\u043B\u044F.",
    need: 1,
    emeralds: 4,
    reward: [["hs:iron_horseshoe", 1]]
  },
  {
    id: "ride",
    title: () => "\u041F\u0440\u043E\u0435\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C 400 \u0431\u043B\u043E\u043A\u043E\u0432",
    desc: () => "\u0421\u043A\u0430\u0447\u0438 \u0432\u0435\u0440\u0445\u043E\u043C \u043D\u0430 \u043B\u044E\u0431\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438: \u043F\u0443\u0442\u044C \u043F\u043E\u0434 \u0441\u0435\u0434\u043B\u043E\u043C \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C.",
    need: 400,
    emeralds: 5,
    reward: [["hs:oat_mash", 2]]
  },
  {
    id: "sell_breed",
    title: (q) => `\u041F\u0440\u043E\u0434\u0430\u0439 \u043B\u043E\u0448\u0430\u0434\u044C \u043F\u043E\u0440\u043E\u0434\u044B \xAB${breedRu(q.breed)}\xBB`,
    desc: (q) => `\u041F\u0440\u043E\u0434\u0430\u0439 \u0411\u0440\u043E\u0434\u044F\u0447\u0435\u043C\u0443 \u041A\u043E\u043D\u043E\u0432\u043E\u0434\u0443 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C \u043F\u043E\u0440\u043E\u0434\u044B \xAB${breedRu(q.breed)}\xBB.`,
    need: 1,
    emeralds: 6,
    reward: [["minecraft:golden_carrot", 3]]
  },
  {
    id: "save",
    title: () => "\u0421\u043F\u0430\u0441\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C",
    desc: () => "\u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C \u0435\u0451 \u043D\u0430 \u043D\u043E\u0433\u0438.",
    need: 1,
    emeralds: 5,
    reward: [["minecraft:golden_apple", 2]]
  },
  {
    id: "mythic",
    title: () => "\u041E\u0441\u0435\u0434\u043B\u0430\u0439 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u043A\u0430\u043A\u0443\u043D\u0430",
    desc: () => "\u0421\u044F\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C \u043D\u0430 \u0435\u0434\u0438\u043D\u043E\u0440\u043E\u0433\u0430, \u043F\u0435\u0433\u0430\u0441\u0430, \u0438\u043D\u0444\u0435\u0440\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0438\u043B\u0438 \u043B\u0443\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u043D\u0442\u043E\u043C\u0430.",
    need: 1,
    emeralds: 10,
    reward: [["minecraft:golden_apple", 2], ["hs:mythic_horn", 1]]
  },
  {
    id: "feed5",
    title: () => "\u041D\u0430\u043A\u043E\u0440\u043C\u0438 5 \u043B\u043E\u0448\u0430\u0434\u0435\u0439",
    desc: () => "\u041F\u043E\u043A\u043E\u0440\u043C\u0438 5 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0432\u043A\u0443\u0441\u043D\u043E\u0441\u0442\u044F\u043C\u0438: \u044F\u0431\u043B\u043E\u043A\u043E, \u043C\u043E\u0440\u043A\u043E\u0432\u044C, \u043E\u0432\u0451\u0441, \u043A\u043B\u0435\u0432\u0435\u0440, \u043C\u0435\u0448\u0430\u043D\u043A\u0430.",
    need: 5,
    emeralds: 4,
    reward: [["hs:sugar_cube", 2]]
  },
  {
    id: "caravan",
    title: () => "\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043A\u0430\u0440\u0430\u0432\u0430\u043D \u0434\u043E \u0442\u043E\u0447\u043A\u0438",
    desc: (q) => `\u041F\u0440\u0438\u0446\u0435\u043F\u0438 \u0433\u0440\u0443\u0437\u043E\u0432\u0443\u044E \u0442\u0435\u043B\u0435\u0433\u0443 \u043A \u043B\u043E\u0448\u0430\u0434\u0438 \u0438 \u043F\u0440\u0438\u0432\u0435\u0434\u0438 \u043A\u0430\u0440\u0430\u0432\u0430\u043D \u043A \u0442\u043E\u0447\u043A\u0435 X ${Math.round(q.tr ?? 0)}, Z ${Math.round(q.tz ?? 0)}.`,
    need: 1,
    emeralds: 8,
    reward: [["hs:iron_horseshoe", 1], ["hs:oat_mash", 2]]
  },
  {
    id: "foal",
    title: () => "\u041D\u0430\u0439\u0434\u0438 \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u043D\u043E\u0433\u043E \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043A\u0430",
    desc: () => "\u0416\u0435\u0440\u0435\u0431\u0451\u043D\u043E\u043A \u043F\u043E\u0442\u0435\u0440\u044F\u043B\u0441\u044F \u0432 \u043E\u043A\u0440\u0443\u0433\u0435. \u041D\u0430\u0439\u0434\u0438 \u0435\u0433\u043E \u0438 \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u043F\u043E\u0431\u043B\u0438\u0436\u0435.",
    need: 1,
    emeralds: 6,
    reward: [["minecraft:golden_apple", 2]]
  }
];
function spawnLostFoal(player) {
  try {
    const normal = BREEDS.filter((b) => !b.mythical);
    const br = normal[Math.floor(Math.random() * normal.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 32 + Math.random() * 20;
    const loc = player.location;
    const x = Math.floor(loc.x + Math.cos(angle) * dist);
    const z = Math.floor(loc.z + Math.sin(angle) * dist);
    let y = Math.floor(loc.y);
    const dim = player.dimension;
    for (let dy = 12; dy >= -12; dy--) {
      const b = dim.getBlock({ x, y: Math.floor(loc.y) + dy, z });
      if (b && b.isSolid) {
        y = Math.floor(loc.y) + dy + 1;
        break;
      }
    }
    const foal = dim.spawnEntity(`hs:${br.id}`, { x: x + 0.5, y, z: z + 0.5 });
    try {
      foal.triggerEvent("minecraft:entity_born");
    } catch {
    }
    foal.addTag("hs_lost_foal");
    try {
      foal.setDynamicProperty(K.foal, player.id);
    } catch {
    }
    try {
      foal.nameTag = "\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043D\u044B\u0439 \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043E\u043A";
    } catch {
    }
    const ns = x > loc.x ? z > loc.z ? "\u044E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u043A" : "\u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u043A" : z > loc.z ? "\u044E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434" : "\u0441\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434";
    try {
      player.onScreenDisplay.setActionBar(`\u{1F434} \u0416\u0435\u0440\u0435\u0431\u0451\u043D\u043E\u043A \u043F\u043E\u0442\u0435\u0440\u044F\u043B\u0441\u044F \u0432 ${Math.round(dist)} \u0431\u043B\u043E\u043A\u0430\u0445 \u043D\u0430 ${ns} (X ${x}, Z ${z}).`);
    } catch {
    }
  } catch {
  }
}
function breedRu(id) {
  if (!id) return "?";
  const b = getBreed(id);
  return b ? b.name.ru : id;
}
function defOf(id) {
  return QUESTS.find((q) => q.id === id);
}
function getQuest(player) {
  const raw = player.getDynamicProperty(K.quest);
  if (!raw) return void 0;
  try {
    const q = JSON.parse(raw);
    return q && typeof q.id === "string" ? q : void 0;
  } catch {
    return void 0;
  }
}
function saveQuest(player, q) {
  try {
    player.setDynamicProperty(K.quest, q ? JSON.stringify(q) : void 0);
  } catch {
  }
}
function qCount(player, typeId) {
  try {
    const c = player.getComponent("minecraft:inventory")?.container;
    if (!c) return 0;
    let n = 0;
    for (let i = 0; i < c.size; i++) {
      const it = c.getItem(i);
      if (it && it.typeId === typeId) n += it.amount;
    }
    return n;
  } catch {
    return 0;
  }
}
function qTake(player, typeId, count) {
  if (qCount(player, typeId) < count) return false;
  try {
    const c = player.getComponent("minecraft:inventory")?.container;
    if (!c) return false;
    let left = count;
    for (let i = 0; i < c.size && left > 0; i++) {
      const it = c.getItem(i);
      if (!it || it.typeId !== typeId) continue;
      const take = Math.min(left, it.amount);
      if (it.amount > take) {
        it.amount -= take;
        c.setItem(i, it);
      } else {
        c.setItem(i, void 0);
      }
      left -= take;
    }
    return left === 0;
  } catch {
    return false;
  }
}
function qGive(player, typeId, count) {
  try {
    player.getComponent("minecraft:inventory")?.container?.addItem(new ItemStack(typeId, count));
  } catch {
  }
}
function progressOf(player, q) {
  if (q.id === "oats") return Math.min(16, qCount(player, "hs:oats"));
  return Math.min(defOf(q.id)?.need ?? 1, q.prog);
}
function isDone(player, q) {
  return q.done === true || progressOf(player, q) >= (defOf(q.id)?.need ?? 1);
}
function questEvent(player, kind, data) {
  const q = getQuest(player);
  if (!q) return;
  let changed = false;
  const match = q.id === kind || q.id === "feed5" && kind === "feed";
  if (match) {
    if (kind === "sell_breed") {
      if (data && q.breed === data) {
        q.prog = 1;
        changed = true;
      }
    } else if (kind === "feed") {
      if (!q.done) {
        q.prog = Math.min(defOf(q.id)?.need ?? 5, q.prog + 1);
        changed = true;
      }
    } else if (kind !== "ride" && !q.done) {
      q.prog = 1;
      changed = true;
    }
  }
  if (changed) {
    const done = isDone(player, q);
    if (done) q.done = true;
    saveQuest(player, q);
    if (done) notifyDone(player, q);
  }
}
function notifyDone(player, q) {
  try {
    const d = defOf(q.id);
    player.onScreenDisplay.setActionBar(`\u2705 \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D: ${d ? d.title(q) : q.id}. \u0421\u0434\u0430\u0439 \u0435\u0433\u043E \u043A\u043E\u043D\u043E\u0432\u043E\u0434\u0443 \u0438\u043B\u0438 \u0448\u043E\u0440\u043D\u0438\u043A\u0443!`);
    player.playSound("random.orb");
  } catch {
  }
}
function tickQuests() {
  for (const p of world2.getAllPlayers()) {
    let mounted = false;
    try {
      const r = p.getComponent("minecraft:riding");
      mounted = !!(r && r.entityRidingOn);
    } catch {
      mounted = false;
    }
    const loc = p.location;
    let last;
    try {
      const raw = p.getDynamicProperty(K.lastPos);
      if (raw) last = raw.split(",").map(Number);
    } catch {
      last = void 0;
    }
    const q = getQuest(p);
    if (mounted && last && q && q.id === "ride" && !q.done) {
      const d = Math.sqrt((loc.x - last[0]) ** 2 + (loc.z - last[2]) ** 2);
      if (d > 0.5 && d < 25) {
        q.prog = Math.round((q.prog + d) * 10) / 10;
        if (q.prog >= 400) {
          q.done = true;
          notifyDone(p, q);
        }
        saveQuest(p, q);
      }
    }
    if (mounted && q && q.id === "oats" && !q.done) {
    }
    if (mounted && q && q.id === "caravan" && !q.done && q.tr !== void 0 && q.tz !== void 0) {
      const d = Math.sqrt((loc.x - q.tr) ** 2 + (loc.z - q.tz) ** 2);
      if (d < 8) {
        let pull;
        try {
          const h = p.getComponent("minecraft:riding")?.entityRidingOn;
          pull = h?.getDynamicProperty(K.pull);
        } catch {
          pull = void 0;
        }
        if (pull) {
          q.done = true;
          notifyDone(p, q);
          saveQuest(p, q);
        } else {
          try {
            p.onScreenDisplay.setActionBar("\u{1F6DE} \u0422\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0435! \u041D\u043E \u0442\u0435\u043B\u0435\u0433\u0430 \u043D\u0435 \u043F\u0440\u0438\u0446\u0435\u043F\u043B\u0435\u043D\u0430 \u043A \u043B\u043E\u0448\u0430\u0434\u0438.");
          } catch {
          }
        }
      }
    }
    if (q && q.id === "foal" && !q.done) {
      let foal;
      try {
        foal = p.dimension.getEntities({ tags: ["hs_lost_foal"], location: loc, maxDistance: 90 }).find((e) => e.getDynamicProperty(K.foal) === p.id);
      } catch {
        foal = void 0;
      }
      if (!foal) {
        if (!q.t0 || Date.now() - q.t0 > 3e4) {
          spawnLostFoal(p);
          q.t0 = Date.now();
          saveQuest(p, q);
        }
      } else {
        const dx = foal.location.x - loc.x;
        const dz = foal.location.z - loc.z;
        if (dx * dx + dz * dz < 36) {
          q.done = true;
          notifyDone(p, q);
          saveQuest(p, q);
        }
      }
    }
    try {
      p.setDynamicProperty(K.lastPos, `${loc.x},${loc.y},${loc.z}`);
    } catch {
    }
  }
}
function questSummary(player) {
  const q = getQuest(player);
  if (!q) return "\xA77\u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442: \xA7f\u043D\u0435\u0442 (\u0432\u043E\u0437\u044C\u043C\u0438 \u043D\u043E\u0432\u044B\u0439 \u0443 \u043A\u043E\u043D\u043E\u0432\u043E\u0434\u0430 \u0438\u043B\u0438 \u0448\u043E\u0440\u043D\u0438\u043A\u0430)";
  const d = defOf(q.id);
  if (!d) return "";
  const prog = progressOf(player, q);
  const mark = isDone(player, q) ? "\xA7a\u0433\u043E\u0442\u043E\u0432 \u043A \u0441\u0434\u0430\u0447\u0435" : `\xA7e${Math.floor(prog)}/${d.need}`;
  return `\xA77\u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442: \xA7f${d.title(q)} \xA77(${mark}\xA77)`;
}
function acceptRandomQuest(player) {
  let last = "";
  try {
    last = player.getDynamicProperty(K.lastQuest) ?? "";
  } catch {
    last = "";
  }
  const pool = QUESTS.filter((q2) => q2.id !== last);
  const d = pool[Math.floor(Math.random() * pool.length)];
  const q = { id: d.id, prog: 0 };
  if (d.id === "sell_breed") q.breed = NORMAL_BREEDS[Math.floor(Math.random() * NORMAL_BREEDS.length)];
  if (d.id === "caravan") {
    const angle = Math.random() * Math.PI * 2;
    const dist = 110 + Math.random() * 70;
    q.tr = Math.round(player.location.x + Math.cos(angle) * dist);
    q.tz = Math.round(player.location.z + Math.sin(angle) * dist);
  }
  if (d.id === "foal") q.t0 = Date.now();
  saveQuest(player, q);
  if (d.id === "foal") spawnLostFoal(player);
  try {
    player.setDynamicProperty(K.lastQuest, d.id);
  } catch {
  }
  player.playSound("random.click");
  player.onScreenDisplay.setActionBar(`\u{1F4DC} \u041D\u043E\u0432\u044B\u0439 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442: ${d.title(q)}`);
}
function turnInQuest(player) {
  const q = getQuest(player);
  if (!q) {
    player.onScreenDisplay.setActionBar("\u{1F4DC} \u0423 \u0442\u0435\u0431\u044F \u043D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430.");
    return false;
  }
  const d = defOf(q.id);
  if (!d) return false;
  if (!isDone(player, q)) {
    player.onScreenDisplay.setActionBar(`\u{1F4DC} \u0415\u0449\u0451 \u043D\u0435 \u0433\u043E\u0442\u043E\u0432\u043E: ${Math.floor(progressOf(player, q))}/${d.need}`);
    return false;
  }
  if (q.id === "oats" && !qTake(player, "hs:oats", d.need)) {
    player.onScreenDisplay.setActionBar("\u{1F4DC} \u041D\u0443\u0436\u043D\u043E 16 \u043E\u0432\u0441\u0430 \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435.");
    return false;
  }
  qGive(player, "minecraft:emerald", d.emeralds);
  for (const [id, n] of d.reward) qGive(player, id, n);
  saveQuest(player, void 0);
  if (q.id === "foal") {
    try {
      const foal = player.dimension.getEntities({ tags: ["hs_lost_foal"], location: player.location, maxDistance: 12 }).find((e) => e.getDynamicProperty(K.foal) === player.id);
      if (foal) {
        foal.removeTag("hs_lost_foal");
        foal.setDynamicProperty(K.foal, void 0);
        foal.setDynamicProperty(K.tamed, true);
        foal.setDynamicProperty(K.owner, player.id);
        setNum(foal, K.trust, 2);
        foal.nameTag = "\u041D\u0430\u0439\u0434\u0451\u043D\u044B\u0448";
        player.dimension.spawnParticle("minecraft:heart_particle", { x: foal.location.x, y: foal.location.y + 1, z: foal.location.z });
      }
    } catch {
    }
    grant(player, "foal_found");
  }
  player.playSound("random.levelup");
  player.onScreenDisplay.setActionBar(`\u{1F3C6} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u0441\u0434\u0430\u043D! \u041D\u0430\u0433\u0440\u0430\u0434\u0430: ${d.emeralds} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0438 \u043F\u043E\u0434\u0430\u0440\u043A\u0438.`);
  return true;
}
function openQuestMenu(player) {
  const q = getQuest(player);
  const form = new ActionFormData2().title("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B \u043A\u043E\u043D\u044E\u0448\u043D\u0438");
  if (q) {
    const d = defOf(q.id);
    if (d) {
      const done = isDone(player, q);
      const prog = progressOf(player, q);
      form.body(
        `\xA7l${d.title(q)}
\xA7r\xA77${d.desc(q)}

\xA77\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441: ${done ? "\xA7a\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E" : `\xA7e${Math.floor(prog)}/${d.need}`}
\xA77\u041D\u0430\u0433\u0440\u0430\u0434\u0430: \xA7a${d.emeralds} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432\xA77` + (d.reward.length > 0 ? " \u0438 " + d.reward.map(([id, n]) => `${id.replace("minecraft:", "").replace("hs:", "")} x${n}`).join(", ") : "")
      ).button(done ? "\u2705 \u0421\u0434\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442" : "\u23F3 \u0415\u0449\u0451 \u043D\u0435 \u0433\u043E\u0442\u043E\u0432\u043E").button("\u21A9 \u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F \u043E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
      form.show(player).then((res) => {
        if (res.canceled) return;
        system2.run(() => {
          try {
            if (res.selection === 0) turnInQuest(player);
            else if (res.selection === 1) {
              saveQuest(player, void 0);
              player.onScreenDisplay.setActionBar("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D.");
            }
          } catch {
          }
        });
      });
      return;
    }
  }
  form.body("\xA77\u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u043E\u0432 \u043D\u0435\u0442. \u0412\u043E\u0437\u044C\u043C\u0438 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u2014 \u043D\u0430\u0433\u0440\u0430\u0434\u0430: \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u044B \u0438 \u043F\u043E\u0434\u0430\u0440\u043A\u0438 \u0434\u043B\u044F \u043B\u043E\u0448\u0430\u0434\u0435\u0439.").button("\u{1F4DC} \u0412\u0437\u044F\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    system2.run(() => {
      try {
        if (res.selection === 0) acceptRandomQuest(player);
      } catch {
      }
    });
  });
}

// src/extras.ts
import { world as world3, system as system3, ItemStack as ItemStack2 } from "@minecraft/server";
import { ActionFormData as ActionFormData3, ModalFormData } from "@minecraft/server-ui";
var ITEM_RU = {
  "minecraft:oak_planks": "\u0414\u043E\u0441\u043A\u0438",
  "minecraft:cobblestone": "\u0411\u0443\u043B\u044B\u0436\u043D\u0438\u043A",
  "minecraft:apple": "\u042F\u0431\u043B\u043E\u043A\u043E",
  "minecraft:bread": "\u0425\u043B\u0435\u0431",
  "minecraft:wheat": "\u041F\u0448\u0435\u043D\u0438\u0446\u0430",
  "minecraft:hay_block": "\u0421\u043D\u043E\u043F \u0441\u0435\u043D\u0430",
  "minecraft:emerald": "\u0418\u0437\u0443\u043C\u0440\u0443\u0434",
  "minecraft:golden_apple": "\u0417\u043E\u043B\u043E\u0442\u043E\u0435 \u044F\u0431\u043B\u043E\u043A\u043E",
  "minecraft:golden_carrot": "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043C\u043E\u0440\u043A\u043E\u0432\u044C",
  "minecraft:carrot": "\u041C\u043E\u0440\u043A\u043E\u0432\u044C",
  "minecraft:saddle": "\u0421\u0435\u0434\u043B\u043E",
  "minecraft:leather": "\u041A\u043E\u0436\u0430",
  "hs:oats": "\u041E\u0432\u0451\u0441",
  "hs:oat_seeds": "\u0421\u0435\u043C\u0435\u043D\u0430 \u043E\u0432\u0441\u0430",
  "hs:oat_sheaf": "\u041E\u0432\u0441\u044F\u043D\u044B\u0439 \u0441\u043D\u043E\u043F",
  "hs:oat_mash": "\u041E\u0432\u0441\u044F\u043D\u0430\u044F \u043C\u0435\u0448\u0430\u043D\u043A\u0430",
  "hs:clover": "\u041A\u043B\u0435\u0432\u0435\u0440",
  "hs:sweet_carrot": "\u0421\u043B\u0430\u0434\u043A\u0430\u044F \u043C\u043E\u0440\u043A\u043E\u0432\u044C",
  "hs:sugar_cube": "\u0421\u0430\u0445\u0430\u0440\u043D\u044B\u0439 \u043A\u0443\u0431\u0438\u043A",
  "hs:rye": "\u0420\u043E\u0436\u044C",
  "hs:barley": "\u042F\u0447\u043C\u0435\u043D\u044C",
  "hs:sunflower": "\u041F\u043E\u0434\u0441\u043E\u043B\u043D\u0443\u0445",
  "hs:rye_seeds": "\u0421\u0435\u043C\u0435\u043D\u0430 \u0440\u0436\u0438",
  "hs:barley_seeds": "\u0421\u0435\u043C\u0435\u043D\u0430 \u044F\u0447\u043C\u0435\u043D\u044F",
  "hs:sunflower_seeds": "\u0421\u0435\u043C\u0435\u043D\u0430 \u043F\u043E\u0434\u0441\u043E\u043B\u043D\u0443\u0445\u0430",
  "hs:grain_mix": "\u0417\u0435\u0440\u043D\u043E\u0432\u0430\u044F \u043C\u0435\u0448\u0430\u043D\u043A\u0430",
  "hs:herb_bundle": "\u041F\u0443\u0447\u043E\u043A \u0442\u0440\u0430\u0432"
};
function itemRu(typeId) {
  return ITEM_RU[typeId] ?? typeId.replace("minecraft:", "").replace("hs:", "");
}
function heldContainer(player) {
  try {
    return player.getComponent("minecraft:inventory")?.container;
  } catch {
    return void 0;
  }
}
function syncHorseVisuals(h) {
  try {
    const vt = Math.max(0, Math.min(16, Math.round(getNum(h, K.veltrap, 0))));
    if (h.getProperty("hs:veltrap") !== vt) h.setProperty("hs:veltrap", vt);
  } catch {
  }
  try {
    const lamp = h.getDynamicProperty(K.lamp) === true;
    if (h.getProperty("hs:lamp") !== lamp) h.setProperty("hs:lamp", lamp);
  } catch {
  }
  try {
    let bags = false;
    const inv = h.getComponent("minecraft:inventory");
    bags = inv?.container?.getItem?.(0)?.typeId === "hs:saddle_pack";
    if (h.getProperty("hs:bags") !== bags) h.setProperty("hs:bags", bags);
  } catch {
  }
}
function nameHorse(player, h) {
  const cur = (h.getDynamicProperty(K.name) ?? (h.nameTag || breedLabel(h))).slice(0, 32);
  const mf = new ModalFormData().title("\u270F \u041A\u043B\u0438\u0447\u043A\u0430 \u043B\u043E\u0448\u0430\u0434\u0438").textField("\u041A\u043B\u0438\u0447\u043A\u0430", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0412\u0435\u0442\u0435\u0440", { defaultValue: cur }).submitButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C");
  mf.show(player).then((r) => {
    if (r.canceled) return;
    const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
    if (name.length === 0) return;
    system3.run(() => {
      try {
        h.setDynamicProperty(K.name, name);
        h.nameTag = name;
        player.onScreenDisplay.setActionBar(`\u{1F4D6} \u041A\u043B\u0438\u0447\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430: ${name}`);
        player.playSound("random.orb");
      } catch {
      }
    });
  }).catch(() => void 0);
}
function openNameBookMenu(player) {
  const form = new ActionFormData3().title("\u{1F4D6} \u041A\u043D\u0438\u0433\u0430 \u043A\u043B\u0438\u0447\u0435\u043A").body("\xA77\u0414\u0430\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0440\u044F\u0434\u043E\u043C \u043A\u043B\u0438\u0447\u043A\u0443. \u041A\u043B\u0438\u0447\u043A\u0430 \u0438 \u0440\u043E\u0434\u043E\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0432\u0438\u0434\u043D\u044B \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435 \u043B\u043E\u0448\u0430\u0434\u0438.").button("\u270F \u0414\u0430\u0442\u044C \u043A\u043B\u0438\u0447\u043A\u0443 \u043B\u043E\u0448\u0430\u0434\u0438 \u0440\u044F\u0434\u043E\u043C").button("\u{1F3C6} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    system3.run(() => {
      try {
        if (res.selection === 0) {
          let horses = [];
          try {
            horses = player.dimension.getEntities({ location: player.location, maxDistance: 8, families: ["horse"] });
          } catch {
            horses = [];
          }
          const h = horses.find((e) => isTamed(e)) ?? horses[0];
          if (!h) {
            player.onScreenDisplay.setActionBar("\u{1F4D6} \u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043B\u043E\u0448\u0430\u0434\u0438.");
            return;
          }
          nameHorse(player, h);
        } else if (res.selection === 1) {
          openAchievementsMenu(player);
        }
      } catch {
      }
    });
  }).catch(() => void 0);
}
function equipVeltrap(player, h, itemId, consume) {
  const idx = veltrapIndex(itemId);
  if (idx <= 0) return false;
  if (!isTamed(h)) {
    player.onScreenDisplay.setActionBar("\u{1F9E3} \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0438\u0440\u0443\u0447\u0438 \u043B\u043E\u0448\u0430\u0434\u044C.");
    return true;
  }
  h.setDynamicProperty(K.veltrap, idx);
  syncHorseVisuals(h);
  consume();
  try {
    player.playSound("mob.horse.leather");
    player.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
  } catch {
  }
  player.onScreenDisplay.setActionBar(`\u{1F9E3} \u0412\u0430\u043B\u044C\u0442\u0440\u0430\u043F \u043D\u0430\u0434\u0435\u0442 \u043D\u0430 ${entityName(h)}.`);
  return true;
}
function bagsOf(h) {
  try {
    const raw = h.getDynamicProperty(K.bags);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((e) => e && typeof e.id === "string" && typeof e.n === "number").slice(0, 27);
  } catch {
    return [];
  }
}
function saveBags(h, list) {
  try {
    h.setDynamicProperty(K.bags, list.length > 0 ? JSON.stringify(list.slice(0, 27)) : void 0);
  } catch {
  }
}
function openBagsMenu(player, h) {
  const list = bagsOf(h);
  const hasPack = (() => {
    try {
      const inv = h.getComponent("minecraft:inventory");
      return inv?.container?.getItem?.(0)?.typeId === "hs:saddle_pack";
    } catch {
      return false;
    }
  })();
  if (!hasPack && list.length === 0) {
    player.onScreenDisplay.setActionBar("\u{1F392} \u041D\u0430\u0434\u0435\u043D\u044C \u043B\u043E\u0448\u0430\u0434\u0438 \u0412\u044C\u044E\u0447\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C 27 \u0441\u043B\u043E\u0442\u043E\u0432 \u0441\u0443\u043C\u043E\u043A.");
    return;
  }
  const form = new ActionFormData3().title(`\u{1F392} \u0421\u0443\u043C\u043A\u0438: ${entityName(h)}`).body(`\xA77\u0421\u043B\u043E\u0442\u043E\u0432 \u0437\u0430\u043D\u044F\u0442\u043E: \xA7e${list.length}/27
\xA77\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u0435\u0434\u043C\u0435\u0442, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u043E\u043F\u043A\u0443.`);
  for (const b of list) form.button(`\u0417\u0430\u0431\u0440\u0430\u0442\u044C: ${itemRu(b.id)} x${b.n}`);
  form.button("\u{1F4E5} \u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u0440\u0443\u043A\u0438");
  form.button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system3.run(() => {
      try {
        const cur = bagsOf(h);
        if (sel < list.length) {
          const entry = cur[sel];
          if (!entry) return;
          const inv = heldContainer(player);
          if (!inv) return;
          inv.addItem(new ItemStack2(entry.id, entry.n));
          cur.splice(sel, 1);
          saveBags(h, cur);
          player.playSound("random.pop");
        } else if (sel === list.length) {
          const inv = heldContainer(player);
          const idx = player.selectedSlotIndex;
          const held = inv?.getItem(idx);
          if (!held) {
            player.onScreenDisplay.setActionBar("\u{1F392} \u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0432 \u0440\u0443\u043A\u0443.");
            return;
          }
          if (held.maxAmount <= 1) {
            player.onScreenDisplay.setActionBar("\u{1F392} \u0412 \u0441\u0443\u043C\u043A\u0438 \u043A\u043B\u0430\u0434\u0443\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u043F\u043A\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432 (\u043D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B \u0438 \u0431\u0440\u043E\u043D\u044E).");
            return;
          }
          const existing = cur.find((e) => e.id === held.typeId && e.n < 64);
          let put2 = held.amount;
          if (existing) {
            const space = 64 - existing.n;
            const move = Math.min(space, put2);
            existing.n += move;
            put2 -= move;
          }
          if (put2 > 0) {
            if (cur.length >= 27) {
              player.onScreenDisplay.setActionBar("\u{1F392} \u0421\u0443\u043C\u043A\u0438 \u043F\u043E\u043B\u043D\u044B (27 \u0441\u043B\u043E\u0442\u043E\u0432).");
              return;
            }
            cur.push({ id: held.typeId, n: put2 });
            put2 = 0;
          }
          saveBags(h, cur);
          inv.setItem(idx, void 0);
          player.playSound("random.pop");
        }
      } catch {
      }
    });
  }).catch(() => void 0);
}
function openCartMenu(player, cart) {
  const comp = cart.getComponent("minecraft:inventory") ?? cart.getComponent("inventory");
  const c = comp?.container;
  if (!c) {
    player.onScreenDisplay.setActionBar("\u{1F6DE} \u0423 \u0442\u0435\u043B\u0435\u0433\u0438 \u043D\u0435\u0442 \u0441\u0443\u043D\u0434\u0443\u043A\u0430.");
    return;
  }
  const totals = {};
  for (let i = 0; i < c.size; i++) {
    try {
      const it = c.getItem(i);
      if (it) totals[it.typeId] = (totals[it.typeId] ?? 0) + it.amount;
    } catch {
    }
  }
  const ids = Object.keys(totals).slice(0, 20);
  const bodyText = `\xA77\u0413\u0440\u0443\u0437: \xA7e${Object.keys(totals).length} \u0432\u0438\u0434\u043E\u0432\xA77, \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u0441\u043B\u043E\u0442\u043E\u0432: \xA7e${c.emptySlotsCount ?? "?"}/54
\xA77\u041F\u043E\u043B\u043E\u0436\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u0440\u0443\u043A\u0438 \u0438\u043B\u0438 \u0437\u0430\u0431\u0435\u0440\u0438 \u0441\u0442\u043E\u043F\u043A\u0443. \u0412 \u0442\u0435\u043B\u0435\u0433\u0435 \u043C\u043E\u0433\u0443\u0442 \u0435\u0445\u0430\u0442\u044C 2 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430.`;
  const form = new ActionFormData3().title("\u{1F6DE} \u0413\u0440\u0443\u0437\u043E\u0432\u0430\u044F \u0442\u0435\u043B\u0435\u0433\u0430").body(bodyText);
  for (const id of ids) form.button(`\u0417\u0430\u0431\u0440\u0430\u0442\u044C: ${itemRu(id)} x${totals[id]}`);
  form.button("\u{1F4E5} \u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u0440\u0443\u043A\u0438");
  form.button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system3.run(() => {
      try {
        if (sel < ids.length) {
          const id = ids[sel];
          let left = 64;
          for (let i = 0; i < c.size && left > 0; i++) {
            const it = c.getItem(i);
            if (!it || it.typeId !== id) continue;
            const take = Math.min(left, it.amount);
            if (it.amount > take) {
              it.amount -= take;
              c.setItem(i, it);
            } else {
              c.setItem(i, void 0);
            }
            left -= take;
            const inv = heldContainer(player);
            if (inv) inv.addItem(new ItemStack2(id, take));
          }
          player.playSound("random.pop");
        } else if (sel === ids.length) {
          const inv = heldContainer(player);
          const idx = player.selectedSlotIndex;
          const held = inv?.getItem(idx);
          if (!held) {
            player.onScreenDisplay.setActionBar("\u{1F6DE} \u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0432 \u0440\u0443\u043A\u0443.");
            return;
          }
          if (held.maxAmount <= 1) {
            player.onScreenDisplay.setActionBar("\u{1F6DE} \u0412 \u0442\u0435\u043B\u0435\u0433\u0443 \u043A\u043B\u0430\u0434\u0443\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u043F\u043A\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432.");
            return;
          }
          const stack = new ItemStack2(held.typeId, held.amount);
          const leftover = c.addItem(stack);
          if (leftover) {
            player.onScreenDisplay.setActionBar("\u{1F6DE} \u0412 \u0442\u0435\u043B\u0435\u0433\u0435 \u043D\u0435\u0442 \u043C\u0435\u0441\u0442\u0430.");
            return;
          }
          inv.setItem(idx, void 0);
          player.playSound("random.pop");
        }
      } catch {
      }
    });
  }).catch(() => void 0);
}

// src/flight.ts
import { world as world6 } from "@minecraft/server";

// src/diag.ts
import { world as world4 } from "@minecraft/server";
var MAX_RECENT = 40;
var recent = [];
var counts = /* @__PURE__ */ new Map();
var total = 0;
function logError(context, err) {
  total++;
  let msg;
  if (err instanceof Error) msg = `${err.name}: ${err.message}`;
  else {
    try {
      msg = typeof err === "string" ? err : JSON.stringify(err);
    } catch {
      msg = String(err);
    }
  }
  if (!msg) msg = "unknown error";
  const key = `${context}|${msg}`;
  const now = Date.now();
  const rec = counts.get(key) ?? { n: 0, last: 0 };
  rec.n++;
  counts.set(key, rec);
  if (rec.n <= 3 || now - rec.last > 3e4) {
    rec.last = now;
    const line = `[${new Date(now).toISOString()}] ${context}: ${msg}`;
    recent.push(line);
    if (recent.length > MAX_RECENT) recent.shift();
    try {
      const c = globalThis.console;
      if (c && typeof c.warn === "function") c.warn(`[hs:diag] ${line}`);
    } catch {
    }
  }
}
function recentErrors(limit = 10) {
  return recent.slice(-limit);
}
function sendDiag(player) {
  try {
    const lines = recentErrors(10);
    if (lines.length === 0) {
      player.sendMessage(`\xA7a[hs:diag] \xA7r\u041E\u0448\u0438\u0431\u043E\u043A \u043D\u0435\u0442. \u0412\u0441\u0435\u0433\u043E \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0447\u0435\u043D\u043E: ${total}.`);
      return;
    }
    player.sendMessage(`\xA76[hs:diag] \xA7r\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u043E\u0448\u0438\u0431\u043A\u0438 (\u0432\u0441\u0435\u0433\u043E \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0447\u0435\u043D\u043E: ${total}):
\xA77${lines.join("\n\xA77")}`);
  } catch (e) {
    logError("sendDiag", e);
  }
}
function safeHandler(context, handler) {
  return (ev) => {
    try {
      handler(ev);
    } catch (e) {
      logError(context, e);
    }
  };
}
function safeTick(context, fn) {
  try {
    fn();
  } catch (e) {
    logError(context, e);
  }
}

// src/ai.ts
import { world as world5 } from "@minecraft/server";
var ROLE_DEFS = [
  { id: "", ru: "\u0411\u0435\u0437 \u0440\u043E\u043B\u0438", emoji: "\u2796", desc: "\u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043B\u043E\u0448\u0430\u0434\u0438." },
  { id: "leader", ru: "\u0412\u043E\u0436\u0430\u043A", emoji: "\u{1F40E}", desc: "\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0430\u0431\u0443\u043D \u0437\u0430 \u0441\u043E\u0431\u043E\u0439 \u0438 \u0432\u0435\u0434\u0451\u0442 \u043A \u043A\u043E\u0440\u043C\u0443\u0448\u043A\u0435 \u0438\u043B\u0438 \u043F\u043E\u0438\u043B\u043A\u0435." },
  { id: "sentinel", ru: "\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439", emoji: "\u{1F52D}", desc: "\u0421\u0442\u043E\u0438\u0442 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043D\u0430 \u0432\u043E\u0437\u0432\u044B\u0448\u0435\u043D\u043D\u043E\u0441\u0442\u0438 \u0438 \u043F\u0435\u0440\u0432\u044B\u043C \u0447\u0443\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 (\u0440\u0430\u0434\u0438\u0443\u0441 14)." },
  { id: "nanny", ru: "\u041D\u044F\u043D\u044C\u043A\u0430", emoji: "\u{1F9F8}", desc: "\u0414\u0435\u0440\u0436\u0438\u0442 \u0436\u0435\u0440\u0435\u0431\u044F\u0442 \u0432 8 \u0431\u043B\u043E\u043A\u0430\u0445 \u0438 \u0443\u0441\u043F\u043E\u043A\u0430\u0438\u0432\u0430\u0435\u0442 \u0438\u0445 \u0432 \u0433\u0440\u043E\u0437\u0443." },
  { id: "scout", ru: "\u0420\u0430\u0437\u0432\u0435\u0434\u0447\u0438\u043A", emoji: "\u{1F9ED}", desc: "\u0417\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u0442 \u0432\u043E\u0434\u0443, \u0434\u0435\u0440\u0435\u0432\u043D\u0438 \u0438 \u0443\u043A\u0440\u044B\u0442\u0438\u044F \u0438 \u0434\u0435\u043B\u0438\u0442\u0441\u044F \u043F\u0430\u043C\u044F\u0442\u044C\u044E \u0441 \u0442\u0430\u0431\u0443\u043D\u043E\u043C." }
];
function roleOf(h) {
  const v = h.getDynamicProperty(K.role);
  return ROLE_DEFS.some((r) => r.id === v) ? v : "";
}
function roleDefOf(role) {
  return ROLE_DEFS.find((r) => r.id === role) ?? ROLE_DEFS[0];
}
function setRole(h, role) {
  try {
    if (role === "") h.setDynamicProperty(K.role, void 0);
    else h.setDynamicProperty(K.role, role);
  } catch {
  }
}
var MOOD_DEFS = {
  inspired: { ru: "\u0412\u043E\u043E\u0434\u0443\u0448\u0435\u0432\u043B\u0451\u043D\u043D\u0430\u044F", emoji: "\u2728" },
  calm: { ru: "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u0430\u044F", emoji: "\u{1F33F}" },
  tired: { ru: "\u0423\u0441\u0442\u0430\u043B\u0430\u044F", emoji: "\u{1F634}" },
  sad: { ru: "\u0413\u0440\u0443\u0441\u0442\u043D\u0430\u044F / \u0417\u043B\u0430\u044F", emoji: "\u{1F620}" }
};
function moodOf(h) {
  const v = h.getDynamicProperty(K.mood);
  return v === "inspired" || v === "calm" || v === "tired" || v === "sad" ? v : "calm";
}
function setMood(h, mood) {
  try {
    if (h.getDynamicProperty(K.mood) !== mood) h.setDynamicProperty(K.mood, mood);
  } catch {
  }
}
function coldNow(h) {
  try {
    const t = h.getDynamicProperty(K.cold);
    return typeof t === "number" && Date.now() - t < 6e5;
  } catch {
    return false;
  }
}
function computeMood(h, ctx) {
  const now = Date.now();
  const hp = healthOf(h);
  const hpFrac = hp.cur / Math.max(1, hp.max);
  const thirst = getNum(h, K.thirst, 100);
  const st = getNum(h, K.stamina, 100);
  const hurt = now - getNum(h, K.hurtAt, 0) < 12e4;
  const grudge = activeGrudgeOf(h) > 0.15;
  const cold = coldNow(h);
  const loved = now - getNum(h, K.lovedAt, 0) < 18e4;
  const slept = now - getNum(h, K.sleptAt, 0) < 6e5;
  const walked = now - getNum(h, K.walkedAt, 0) < 3e5;
  let sad = 0;
  if (hurt) sad += 25;
  if (grudge) sad += 20;
  if (cold) sad += 15;
  if (hpFrac < 0.35) sad += 20;
  if (thirst < 25) sad += 20;
  if (isTamed(h) && !ctx.ownerNear && !ctx.nearFriend) sad += 15;
  if (loved || slept || walked) sad = Math.max(0, sad - 45);
  if (sad >= 30) return "sad";
  let tired = 0;
  if (ctx.night && getNum(h, K.rest, 0) === 0) tired += 20;
  if (st < 25) tired += 25;
  if (hpFrac < 0.5) tired += 10;
  if (ctx.night) tired += 5;
  if (loved || slept) tired = Math.max(0, tired - 25);
  if (tired >= 25) return "tired";
  if (!ctx.night && hpFrac >= 0.8 && thirst >= 60 && !cold && !hurt && st >= 40 && (loved || ctx.ownerNear || ctx.nearFriend)) {
    return "inspired";
  }
  return "calm";
}
var MEM_MAX = 8;
var MEM_TTL = 3 * 24 * 3600 * 1e3;
var GRUDGE_MS = 10 * 60 * 1e3;
var PMEM_MAX = 5;
var PMEM_TTL = 14 * 24 * 3600 * 1e3;
function memOf(h) {
  try {
    const raw = h.getDynamicProperty(K.mem);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const now = Date.now();
    return arr.filter((e) => e && typeof e.k === "string" && typeof e.t === "number" && now - e.t < MEM_TTL).slice(-MEM_MAX);
  } catch {
    return [];
  }
}
function saveMem(h, list) {
  try {
    h.setDynamicProperty(K.mem, list.length > 0 ? JSON.stringify(list.slice(-MEM_MAX)) : void 0);
  } catch {
  }
}
function recordMem(h, kind, playerId) {
  try {
    const list = memOf(h);
    list.push({ k: kind, p: playerId, t: Date.now() });
    saveMem(h, list);
  } catch {
  }
}
function hasMem(h, kind, playerId) {
  return memOf(h).some((e) => e.k === kind && (playerId === void 0 || e.p === playerId));
}
function pmemOf(h) {
  try {
    const raw = h.getDynamicProperty(K.pmem);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object") return {};
    return obj;
  } catch {
    return {};
  }
}
function savePmem(h, map) {
  try {
    const now = Date.now();
    let keys = Object.keys(map).filter((k) => now - (map[k].last ?? 0) < PMEM_TTL);
    if (keys.length > PMEM_MAX) {
      keys.sort((a, b) => (map[b].last ?? 0) - (map[a].last ?? 0));
      keys = keys.slice(0, PMEM_MAX);
    }
    const out = {};
    for (const k of keys) out[k] = map[k];
    h.setDynamicProperty(K.pmem, keys.length > 0 ? JSON.stringify(out) : void 0);
  } catch {
  }
}
function bumpPmem(h, playerId, fn) {
  const map = pmemOf(h);
  const e = map[playerId] ?? { fed: 0, saved: 0, hitT: 0, hits: 0, leftT: 0, tamed: false, last: 0 };
  fn(e);
  e.last = Date.now();
  map[playerId] = e;
  savePmem(h, map);
}
function recordFavorite(h, playerId) {
  recordMem(h, "fav", playerId);
  setNum(h, K.lovedAt, Date.now());
  bumpPmem(h, playerId, (e) => {
    e.fed++;
    e.hits = 0;
    e.hitT = 0;
  });
}
function recordSaved(h, playerId) {
  recordMem(h, "saved", playerId);
  setNum(h, K.lovedAt, Date.now());
  bumpPmem(h, playerId, (e) => {
    e.saved++;
  });
}
function recordHit(h, playerId) {
  recordMem(h, "hit", playerId);
  setNum(h, K.hurtAt, Date.now());
  bumpPmem(h, playerId, (e) => {
    e.hits = Math.min(5, e.hits + 1);
    e.hitT = Date.now();
  });
}
function recordLeft(h, playerId) {
  recordMem(h, "left", playerId);
  bumpPmem(h, playerId, (e) => {
    e.leftT = Date.now();
  });
}
function recordTamed(h, playerId) {
  recordMem(h, "tamed", playerId);
  bumpPmem(h, playerId, (e) => {
    e.tamed = true;
  });
}
function grudgeOf(h, playerId) {
  const e = pmemOf(h)[playerId];
  if (!e || !e.hitT || e.hits <= 0) return 0;
  const age = Date.now() - e.hitT;
  if (age > GRUDGE_MS) return 0;
  const decay = 1 - age / GRUDGE_MS;
  return Math.min(1, e.hits * 0.4) * decay;
}
function activeGrudgeOf(h) {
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
function memSummary(h) {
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
    if (e.leftT && now - e.leftT < 36e5) left++;
  }
  return `\u043B\u044E\u0431\u0438\u043C\u044B\u0445 \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432 ${fed}, \u0441\u043F\u0430\u0441\u0435\u043D\u0438\u0439 ${saved}, \u043E\u0431\u0438\u0434 ${hits}, \u0431\u0440\u043E\u0448\u0435\u043D \u043F\u043E\u0434 \u0434\u043E\u0436\u0434\u0451\u043C ${left}`;
}
var PLACE_MAX = 5;
var PLACE_TTL = 30 * 60 * 1e3;
function placesOf(h) {
  try {
    const raw = h.getDynamicProperty(K.places);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const now = Date.now();
    return arr.filter((p) => p && typeof p.k === "string" && typeof p.x === "number" && now - p.t < PLACE_TTL).slice(-PLACE_MAX);
  } catch {
    return [];
  }
}
function savePlaces(h, list) {
  try {
    h.setDynamicProperty(K.places, list.length > 0 ? JSON.stringify(list.slice(-PLACE_MAX)) : void 0);
  } catch {
  }
}
function rememberPlace(h, kind, loc) {
  try {
    const list = placesOf(h);
    const near = list.find((p) => p.k === kind && Math.hypot(p.x - loc.x, p.z - loc.z) < 6);
    const entry = { k: kind, x: loc.x, y: loc.y, z: loc.z, t: Date.now() };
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
  }
}
function nearestPlace(h, kind, radius = 48) {
  const loc = h.location;
  let best;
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
function sharePlaces(from, dim) {
  try {
    const list = placesOf(from);
    if (list.length === 0) return;
    const others = dim.getEntities({ location: from.location, maxDistance: 24, families: ["horse"] });
    for (const o of others) {
      if (o.id === from.id) continue;
      for (const p of list) rememberPlace(o, p.k, { x: p.x, y: p.y, z: p.z });
    }
  } catch {
  }
}
var CMD_RU = {
  follow: "\u0418\u0434\u0442\u0438 \u0441\u043B\u0435\u0434\u043E\u043C",
  stay: "\u0421\u0442\u043E\u044F\u0442\u044C \u0437\u0434\u0435\u0441\u044C",
  call: "\u041E\u0442\u043A\u043B\u0438\u043A \u043D\u0430 \u043A\u043B\u0438\u0447\u043A\u0443",
  fly: "\u0412\u0437\u043B\u0451\u0442 \u0438 \u043F\u043E\u0441\u0430\u0434\u043A\u0430"
};
function commandsOf(h) {
  try {
    const raw = h.getDynamicProperty(K.cmd);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((c) => typeof c === "string" && CMD_RU[c]).slice(0, 8);
  } catch {
    return [];
  }
}
function addCommand(h, id) {
  if (!CMD_RU[id]) return;
  try {
    const list = commandsOf(h);
    if (list.includes(id)) return;
    list.push(id);
    h.setDynamicProperty(K.cmd, JSON.stringify(list.slice(0, 8)));
  } catch {
  }
}
var TRAIT_PRICE = {
  brave: 2,
  fast: 2,
  friendly: 2,
  calm: 1,
  shy: 0,
  stubborn: -1
};
var MOOD_PRICE = {
  inspired: 2,
  calm: 0,
  tired: -1,
  sad: -2
};
function priceBreakdown(h) {
  const br = breedOfEntity(h.typeId);
  const lines = [];
  const base = br ? 10 + Math.round((br.health[0] + br.health[1]) / 8) : 8;
  lines.push({ ru: `\u041F\u043E\u0440\u043E\u0434\u0430 \xAB${br ? br.name.ru : breedLabel(h)}\xBB`, v: base });
  const lvl = Math.min(6, Math.floor(getNum(h, K.xp, 0) / 10));
  lines.push({ ru: "\u041F\u0440\u043E\u043A\u0430\u0447\u043A\u0430", v: lvl });
  const trust = Math.round(bondOf(h)) * 2;
  lines.push({ ru: `\u0414\u043E\u0432\u0435\u0440\u0438\u0435 ${bondStars(bondLevel(h))}`, v: trust });
  const tr = traitOf(h);
  const traitV = TRAIT_PRICE[tr.id] ?? 0;
  lines.push({ ru: `\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440: ${tr.ru}`, v: traitV });
  const mood = moodOf(h);
  const moodV = MOOD_PRICE[mood];
  lines.push({ ru: `\u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435: ${MOOD_DEFS[mood].ru}`, v: moodV });
  const cmds = commandsOf(h);
  lines.push({ ru: `\u041A\u043E\u043C\u0430\u043D\u0434\u044B: ${cmds.length > 0 ? cmds.map((c) => CMD_RU[c]).join(", ") : "\u043D\u0435\u0442"}`, v: cmds.length });
  const hp = healthOf(h);
  const groomed = hp.cur >= hp.max * 0.95 && !coldNow(h) && h.getDynamicProperty(K.wet) !== true && !h.hasTag("hs_downed") && bondOf(h) >= 3 && (mood === "inspired" || mood === "calm");
  lines.push({ ru: "\u0423\u0445\u043E\u0436\u0435\u043D\u043D\u0430\u044F \u043B\u043E\u0448\u0430\u0434\u044C", v: groomed ? 3 : 0, note: groomed ? "\u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u043E\u043D\u0443\u0441" : void 0 });
  const total2 = Math.max(3, lines.reduce((s, l) => s + l.v, 0));
  return { total: total2, lines, groomed };
}

// src/flight.ts
var mounts = /* @__PURE__ */ new Map();
var jumpHeld = /* @__PURE__ */ new Map();
var HOVER_MAX = 24;
function mountOf(p) {
  try {
    const r = p.getComponent("minecraft:riding");
    return r && r.entityRidingOn;
  } catch {
    return void 0;
  }
}
function buttonPressed(p, button) {
  try {
    const info = p.inputInfo;
    if (!info || typeof info.getButtonState !== "function") return false;
    return String(info.getButtonState(button)).toLowerCase() === "pressed";
  } catch {
    return false;
  }
}
function isFlying(h) {
  try {
    return h.getDynamicProperty(K.flight) === true;
  } catch {
    return false;
  }
}
function endFlight(h, player, msg) {
  try {
    h.setDynamicProperty(K.flight, void 0);
    h.setDynamicProperty(K.flyBase, void 0);
  } catch (e) {
    logError("flight.end", e);
  }
  if (player) {
    try {
      player.addEffect("slow_falling", 80, { amplifier: 0, showParticles: false });
      if (msg) player.onScreenDisplay.setActionBar(msg);
    } catch {
    }
  }
}
function startFlight(player, h) {
  const st = getNum(h, K.flySt, 100);
  if (st < 15) {
    player.onScreenDisplay.setActionBar("\u{1FABD} \u041C\u0430\u043B\u043E \u0441\u0438\u043B \u0434\u043B\u044F \u0432\u0437\u043B\u0451\u0442\u0430: \u043E\u0442\u0434\u043E\u0445\u043D\u0438 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435.");
    return false;
  }
  try {
    h.setDynamicProperty(K.flight, true);
    h.setDynamicProperty(K.flyBase, Math.floor(h.location.y));
    h.setDynamicProperty(K.rest, 0);
    h.removeEffect("slowness");
    addCommand(h, "fly");
    mounts.set(player.id, h.id);
    h.applyImpulse({ x: 0, y: 0.75, z: 0 });
    player.addEffect("slow_falling", 240, { amplifier: 0, showParticles: false });
    player.onScreenDisplay.setActionBar("\u{1FABD} \u0412\u0437\u043B\u0451\u0442! \u0421\u043C\u043E\u0442\u0440\u0438, \u043A\u0443\u0434\u0430 \u043B\u0435\u0442\u0435\u0442\u044C, \u0438 \u0436\u043C\u0438 \u0432\u043F\u0435\u0440\u0451\u0434. \u0421\u043C\u043E\u0442\u0440\u0438 \u0432\u043D\u0438\u0437 \u0438\u043B\u0438 \u043F\u0440\u0438\u0441\u044F\u0434\u044C, \u0447\u0442\u043E\u0431\u044B \u0441\u0435\u0441\u0442\u044C.");
  } catch (e) {
    logError("flight.takeoff", e);
    endFlight(h, player, "\u{1FABD} \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u0437\u043B\u0435\u0442\u0435\u0442\u044C.");
    return false;
  }
  return true;
}
function tickFlight() {
  for (const p of world6.getAllPlayers()) {
    let h;
    try {
      h = mountOf(p);
    } catch {
      h = void 0;
    }
    const tracked = mounts.get(p.id);
    if (tracked) {
      if (!h || h.id !== tracked || !isHorseEntity(h)) {
        let old;
        try {
          old = world6.getEntity(tracked);
        } catch {
          old = void 0;
        }
        if (old && isFlying(old)) endFlight(old, p, "\u{1FABD} \u041F\u043E\u043B\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D.");
        mounts.delete(p.id);
        continue;
      }
    }
    if (!h || !isHorseEntity(h)) {
      jumpHeld.delete(p.id);
      continue;
    }
    let st = Math.max(0, Math.min(100, getNum(h, K.flySt, 100)));
    if (!isFlying(h)) {
      if (st < 100) setNum(h, K.flySt, Math.min(100, st + 0.6));
      const br2 = breedOfEntity(h.typeId);
      if (!br2 || br2.perk !== "glide" || !isTamed(h) || h.hasTag("hs_downed")) {
        jumpHeld.delete(p.id);
        continue;
      }
      let jump = buttonPressed(p, "Jump");
      const prevJump = jumpHeld.get(p.id) === true;
      jumpHeld.set(p.id, jump);
      if (!jump || prevJump) continue;
      let onGround = false;
      try {
        onGround = h.isOnGround === true;
      } catch {
        onGround = false;
      }
      let lookUp = false;
      try {
        lookUp = p.getViewDirection().y > 0.5;
      } catch {
        lookUp = false;
      }
      if (lookUp || !onGround) startFlight(p, h);
      continue;
    }
    const br = breedOfEntity(h.typeId);
    if (!br || br.perk !== "glide" || !isTamed(h) || h.hasTag("hs_downed")) {
      endFlight(h, p, "\u{1FABD} \u041F\u043E\u043B\u0451\u0442 \u043F\u0440\u0435\u043A\u0440\u0430\u0449\u0451\u043D.");
      mounts.delete(p.id);
      continue;
    }
    try {
      const loc = h.location;
      const base = getNum(h, K.flyBase, Math.floor(loc.y));
      const maxY = Math.min(base + HOVER_MAX, 300);
      let fwd = 0;
      let strafe = 0;
      try {
        const mv = p.inputInfo?.getMovementVector?.();
        if (mv) {
          fwd = Math.max(-1, Math.min(1, Number(mv.y) || 0));
          strafe = Math.max(-1, Math.min(1, Number(mv.x) || 0));
        }
      } catch {
      }
      const dir = p.getViewDirection();
      if (dir.y < -0.6 || buttonPressed(p, "Sneak")) {
        endFlight(h, p, "\u{1FABD} \u041F\u0435\u0433\u0430\u0441 \u043F\u043B\u0430\u0432\u043D\u043E \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0437\u0435\u043C\u043B\u044E.");
        mounts.delete(p.id);
        continue;
      }
      const len = Math.sqrt(dir.x * dir.x + dir.z * dir.z) || 1;
      const fx = dir.x / len;
      const fz = dir.z / len;
      const rx = -fz;
      const rz = fx;
      const speed = 0.6;
      let vx = fx * fwd * speed + rx * strafe * speed * 0.7;
      let vz = fz * fwd * speed + rz * strafe * speed * 0.7;
      let climb = fwd !== 0 ? dir.y * Math.abs(fwd) * 0.45 : dir.y * 0.12;
      if (st <= 0) {
        vx = fx * fwd * 0.18;
        vz = fz * fwd * 0.18;
        climb = -0.4;
      }
      if (loc.y >= maxY) climb = Math.min(climb, -0.1);
      if (loc.y <= base - 40 && climb < 0) climb = 0;
      const cur = h.getVelocity();
      h.applyImpulse({
        x: Math.max(-0.8, Math.min(0.8, vx - cur.x)),
        y: Math.max(-0.6, Math.min(0.6, climb - cur.y)),
        z: Math.max(-0.8, Math.min(0.8, vz - cur.z))
      });
      p.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });
      if (st > 0) {
        st = Math.max(0, st - 0.25);
        setNum(h, K.flySt, st);
      }
      let onGround = false;
      try {
        onGround = h.isOnGround === true;
      } catch {
        onGround = false;
      }
      if (onGround && st <= 0) {
        endFlight(h, p, "\u{1FABD} \u041F\u0435\u0433\u0430\u0441 \u0443\u0441\u0442\u0430\u043B \u0438 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0438\u043B\u0441\u044F. \u041E\u0442\u0434\u043E\u0445\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u043D\u043E\u0432\u0430 \u0432\u0437\u043B\u0435\u0442\u0435\u0442\u044C.");
        mounts.delete(p.id);
        continue;
      }
      if (onGround && Math.abs(climb) < 0.05 && base - loc.y > 1 && fwd === 0) {
        endFlight(h, p, "\u{1FABD} \u041F\u0435\u0433\u0430\u0441 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0438\u043B\u0441\u044F.");
        mounts.delete(p.id);
        continue;
      }
      const alt = Math.max(0, Math.round(loc.y - base));
      const warn = st <= 0 ? " \xA7c\u26A0 \u0423\u0441\u0442\u0430\u043B \u2014 \u0441\u043D\u0438\u0436\u0430\u0435\u0442\u0441\u044F" : loc.y >= maxY ? " \xA7e\u21E7 \u041F\u0440\u0435\u0434\u0435\u043B \u0432\u044B\u0441\u043E\u0442\u044B" : "";
      p.onScreenDisplay.setActionBar(`\u{1FABD} \u041F\u043E\u043B\u0451\u0442  ${bar(st, 100, 8)} ${Math.round(st)}%  \xA77\u0432\u044B\u0441\u043E\u0442\u0430: \xA7f${alt} \u043C${warn} \xA77\u2014 \u0432\u043D\u0438\u0437 = \u043F\u043E\u0441\u0430\u0434\u043A\u0430`);
    } catch (e) {
      logError("flight.tick", e);
    }
  }
}
function flightStamina(h) {
  return Math.round(getNum(h, K.flySt, 100));
}

// src/behavior.ts
import { system as system4, world as world7 } from "@minecraft/server";
var weatherByDim = /* @__PURE__ */ new Map();
function initWeather() {
  try {
    world7.afterEvents.weatherChange?.subscribe((ev) => {
      const dim = ev?.dimension;
      if (!dim) return;
      const w = String(ev.newWeather ?? "").toLowerCase();
      weatherByDim.set(dim.id, w.includes("thunder") ? "thunder" : w.includes("rain") ? "rain" : "clear");
    });
  } catch (e) {
    logError("initWeather", e);
  }
}
function weatherOf(dim) {
  try {
    return weatherByDim.get(dim.id) ?? "clear";
  } catch {
    return "clear";
  }
}
var LEAF_BLOCKS = [
  "minecraft:oak_leaves",
  "minecraft:birch_leaves",
  "minecraft:spruce_leaves",
  "minecraft:jungle_leaves",
  "minecraft:acacia_leaves",
  "minecraft:dark_oak_leaves",
  "minecraft:mangrove_leaves",
  "minecraft:cherry_leaves",
  "minecraft:azalea_leaves",
  "minecraft:azalea_leaves_flowered"
];
var SNOW_BLOCKS = [
  "minecraft:snow_layer",
  "minecraft:snow",
  "minecraft:powder_snow",
  "minecraft:ice",
  "minecraft:packed_ice",
  "minecraft:blue_ice",
  "minecraft:frosted_ice"
];
var WARM_BLOCKS = ["hs:stall", "minecraft:campfire", "minecraft:soul_campfire"];
function isWinterAt(h) {
  return cachedFind(h, "snow", SNOW_BLOCKS, 3, -1, 1) !== void 0;
}
function hasWintershoe(h) {
  try {
    return h.getDynamicProperty(K.shoe) === "hs:winter_horseshoe";
  } catch {
    return false;
  }
}
function isCold(h) {
  try {
    const t = h.getDynamicProperty(K.cold);
    return typeof t === "number" && Date.now() - t < 6e5;
  } catch {
    return false;
  }
}
function notifyOwner(h, text) {
  try {
    const ownerId = h.getDynamicProperty(K.owner);
    if (!ownerId) return;
    const o = world7.getEntity(ownerId);
    if (!o || !o.dimension || o.dimension.id !== h.dimension.id) return;
    const d = Math.sqrt((o.location.x - h.location.x) ** 2 + (o.location.z - h.location.z) ** 2);
    if (d <= 20) o.onScreenDisplay?.setActionBar?.(text);
  } catch {
  }
}
function catchCold(h) {
  try {
    h.setDynamicProperty(K.cold, Date.now());
    h.setDynamicProperty(K.warm, 0);
    const ownerId = h.getDynamicProperty(K.owner);
    if (ownerId) {
      let ownerFar = true;
      try {
        const o = world7.getEntity(ownerId);
        if (o && o.dimension && o.dimension.id === h.dimension.id) {
          ownerFar = Math.sqrt((o.location.x - h.location.x) ** 2 + (o.location.z - h.location.z) ** 2) > 16;
        }
      } catch {
        ownerFar = true;
      }
      if (ownerFar) recordLeft(h, ownerId);
    }
    notifyOwner(h, `\u{1F927} ${entityName(h)} \u043F\u0440\u043E\u0441\u0442\u0443\u0434\u0438\u043B\u0441\u044F(\u0430\u0441\u044C) \u043F\u043E\u0434 \u0434\u043E\u0436\u0434\u0451\u043C! \u0421\u043E\u0433\u0440\u0435\u0439 \u0432 \u0441\u0442\u043E\u0439\u043B\u0435 \u0438\u043B\u0438 \u0434\u0430\u0439 \u043F\u0443\u0447\u043E\u043A \u0442\u0440\u0430\u0432.`);
  } catch (e) {
    logError("catchCold", e);
  }
}
function cureCold(h, how) {
  try {
    h.setDynamicProperty(K.cold, void 0);
    h.setDynamicProperty(K.warm, 0);
    h.removeEffect("slowness");
    const loc = h.location;
    h.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.3, z: loc.z });
    const why = how === "herb" ? "\u0442\u0440\u0430\u0432\u044B" : "\u0442\u0451\u043F\u043B\u043E\u0435 \u0441\u0442\u043E\u0439\u043B\u043E";
    notifyOwner(h, `\u{1F49A} ${entityName(h)} \u0437\u0434\u043E\u0440\u043E\u0432\u0430! \u041F\u043E\u043C\u043E\u0433\u043B\u043E: ${why}.`);
  } catch (e) {
    logError("cureCold", e);
  }
}
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function onChatCall(player, message) {
  if (!player || typeof message !== "string") return;
  const text = message.trim().toLowerCase();
  if (text.length < 2) return;
  let horses = [];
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
      if (!isTamed(h) || h.hasTag("hs_downed")) continue;
      const raw = h.getDynamicProperty(K.name) ?? (h.nameTag || "");
      const name = raw.trim().toLowerCase();
      if (name.length < 2) continue;
      const re = new RegExp(`(^|[^a-z\u0430-\u044F\u04510-9])${escapeRe(name)}($|[^a-z\u0430-\u044F\u04510-9])`, "i");
      if (!re.test(text)) continue;
      h.setDynamicProperty(K.call, now + 12e3);
      h.setDynamicProperty(K.rest, 0);
      addCommand(h, "call");
      brains.delete(h.id);
      try {
        h.removeEffect("slowness");
      } catch {
      }
      h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      called++;
      player.onScreenDisplay?.setActionBar?.(`\u{1F434} ${entityName(h)} \u0443\u0441\u043B\u044B\u0448\u0430\u043B(\u0430) \u043A\u043B\u0438\u0447\u043A\u0443 \u0438 \u0431\u0435\u0436\u0438\u0442!`);
    } catch {
    }
  }
  if (called > 0) {
    try {
      player.playSound("mob.horse.ambient");
    } catch {
    }
  }
}
function initChatCall() {
  const handler = (ev) => {
    const sender = ev?.sender;
    const msg = String(ev?.message ?? "");
    system4.run(() => {
      try {
        onChatCall(sender, msg);
      } catch (e) {
        logError("chatCall", e);
      }
    });
  };
  try {
    const after = world7.afterEvents?.chatSend;
    if (after && typeof after.subscribe === "function") {
      after.subscribe(handler);
      return;
    }
    const before = world7.beforeEvents?.chatSend;
    if (before && typeof before.subscribe === "function") before.subscribe(handler);
  } catch (e) {
    logError("initChatCall", e);
  }
}
var FOAL_FLY_TAG = "hs_foal_fly";
function startFoalTakeoff(h, mom) {
  try {
    const loc = h.location;
    const ml = mom.location;
    const dx = ml.x - loc.x;
    const dz = ml.z - loc.z;
    const len = Math.sqrt(dx * dx + dz * dz) || 1;
    h.addTag(FOAL_FLY_TAG);
    h.setDynamicProperty(K.rest, 0);
    h.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });
    h.applyImpulse({ x: dx / len * 0.35, y: 0.55, z: dz / len * 0.35 });
    h.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 0.9, z: loc.z });
  } catch {
  }
}
function tickFoalFlight() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world7.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: [FOAL_FLY_TAG] });
    } catch {
      continue;
    }
    for (const h of list) {
      try {
        const momId = h.getDynamicProperty(K.mother);
        if (!momId || !isBaby(h)) {
          h.removeTag(FOAL_FLY_TAG);
          continue;
        }
        let mom;
        try {
          mom = world7.getEntity(momId);
        } catch {
          mom = void 0;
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
          x: Math.max(-0.3, Math.min(0.3, dx / len * 0.3 - cur.x)),
          y: Math.max(-0.3, Math.min(0.3, lift - cur.y)),
          z: Math.max(-0.3, Math.min(0.3, dz / len * 0.3 - cur.z))
        });
      } catch {
      }
    }
  }
}
var scanCache = /* @__PURE__ */ new Map();
var SCAN_TTL = 6e3;
function cachedFind(h, kind, ids, radius, dyMin = -2, dyMax = 2) {
  let key;
  let q;
  let loc;
  try {
    loc = h.location;
    key = `${h.id}:${kind}`;
    q = `${Math.floor(loc.x / 4)},${Math.floor(loc.y / 4)},${Math.floor(loc.z / 4)}`;
  } catch {
    return void 0;
  }
  const now = Date.now();
  const hit = scanCache.get(key);
  if (hit && hit.q === q && now - hit.t < SCAN_TTL) return hit.res;
  if (scanCache.size > 700) scanCache.clear();
  let best;
  let bestD = Infinity;
  let dim;
  try {
    dim = h.dimension;
  } catch {
    return void 0;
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
        }
      }
    }
  }
  scanCache.set(key, { t: now, q, res: best });
  return best;
}
function stepToward(h, t, speed) {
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
    h.teleport({ x: loc.x + dx / d * s, y: loc.y + dy, z: loc.z + dz / d * s });
  } catch {
  }
}
function isNightNow() {
  try {
    const t = world7.getTimeOfDay ? world7.getTimeOfDay() : 0;
    return t > 13e3 && t < 23e3;
  } catch {
    return false;
  }
}
function panic(h, from) {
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
    h.applyImpulse({ x: dx / d * 0.55, y: 0.22, z: dz / d * 0.55 });
    h.addEffect("speed", 60, { amplifier: 2, showParticles: false });
    h.addTag("hs_flee");
    h.setDynamicProperty(K.rest, 0);
    brains.delete(h.id);
  } catch (e) {
    logError("panic", e);
  }
}
var ownerSeen = /* @__PURE__ */ new Map();
var strangerWarn = /* @__PURE__ */ new Map();
function strangerWarnTick(horseId) {
  const now = Date.now();
  const last = strangerWarn.get(horseId) ?? 0;
  if (now - last < 4e3) return false;
  strangerWarn.set(horseId, now);
  if (strangerWarn.size > 400) strangerWarn.clear();
  return true;
}
var brains = /* @__PURE__ */ new Map();
var sentinelWarnAt = /* @__PURE__ */ new Map();
var pushAt = /* @__PURE__ */ new Map();
var playAt = /* @__PURE__ */ new Map();
var scoutAt = /* @__PURE__ */ new Map();
var scoutTurn = /* @__PURE__ */ new Map();
var LOD_NEAR = 32;
var LOD_MID = 64;
var LOCK_MIN = 5e3;
var LOCK_VAR = 5e3;
var HYSTERESIS = 15;
var URGENT = 85;
var GOAL_RU = {
  idle: "\u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442",
  water: "\u0438\u0434\u0451\u0442 \u043A \u0432\u043E\u0434\u0435",
  food: "\u0438\u0449\u0435\u0442 \u043A\u043E\u0440\u043C",
  salt: "\u0438\u0449\u0435\u0442 \u0441\u043E\u043B\u044C",
  sleep: "\u0441\u043F\u0438\u0442 \u0438\u043B\u0438 \u0438\u0449\u0435\u0442 \u0441\u043E\u043D",
  hide: "\u043F\u0440\u044F\u0447\u0435\u0442\u0441\u044F \u043E\u0442 \u0433\u0440\u043E\u0437\u044B",
  call: "\u0431\u0435\u0436\u0438\u0442 \u043D\u0430 \u043A\u043B\u0438\u0447\u043A\u0443",
  herd: "\u0438\u0434\u0451\u0442 \u0432 \u0441\u0442\u0440\u043E\u044E \u0442\u0430\u0431\u0443\u043D\u0430",
  friend: "\u0433\u0443\u043B\u044F\u0435\u0442 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C",
  play: "\u0438\u0433\u0440\u0430\u0435\u0442",
  sentinel: "\u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043F\u043E\u0441\u0442\u0443",
  leader: "\u0432\u0435\u0434\u0451\u0442 \u0442\u0430\u0431\u0443\u043D \u043A \u043A\u043E\u0440\u043C\u0443 \u0438\u043B\u0438 \u0432\u043E\u0434\u0435",
  nanny: "\u043F\u0440\u0438\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u0435\u0442 \u0437\u0430 \u0436\u0435\u0440\u0435\u0431\u044F\u0442\u0430\u043C\u0438",
  scout: "\u0440\u0430\u0437\u0432\u0435\u0434\u044B\u0432\u0430\u0435\u0442 \u043C\u0435\u0441\u0442\u0430",
  yield: "\u0443\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u043A\u043E\u0440\u043C\u0443\u0448\u043A\u0443",
  bell: "\u0438\u0434\u0451\u0442 \u043A \u0434\u043E\u043C\u0443 \u043F\u043E \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u0443",
  fire: "\u0441\u043F\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u043E\u0433\u043D\u044F",
  avoid: "\u043E\u0442\u0445\u043E\u0434\u0438\u0442 \u043E\u0442 \u043E\u0431\u0438\u0434\u0447\u0438\u043A\u0430"
};
var THREAT_RU = {
  zombie: "\u0417\u043E\u043C\u0431\u0438",
  husk: "\u0425\u0430\u0441\u043A",
  drowned: "\u0423\u0442\u043E\u043F\u043B\u0435\u043D\u043D\u0438\u043A",
  zombie_villager: "\u0417\u043E\u043C\u0431\u0438-\u0436\u0438\u0442\u0435\u043B\u044C",
  zombie_villager_v2: "\u0417\u043E\u043C\u0431\u0438-\u0436\u0438\u0442\u0435\u043B\u044C",
  skeleton: "\u0421\u043A\u0435\u043B\u0435\u0442",
  stray: "\u0417\u0438\u043C\u043E\u0433\u043E\u0440",
  pillager: "\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A",
  vindicator: "\u041F\u043E\u0431\u043E\u0440\u043D\u0438\u043A",
  evocation_illager: "\u0417\u0430\u043A\u043B\u0438\u043D\u0430\u0442\u0435\u043B\u044C",
  creeper: "\u041A\u0440\u0438\u043F\u0435\u0440",
  spider: "\u041F\u0430\u0443\u043A",
  cave_spider: "\u041F\u0435\u0449\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0443\u043A",
  witch: "\u0412\u0435\u0434\u044C\u043C\u0430",
  wolf: "\u0412\u043E\u043B\u043A"
};
function goalOf(h) {
  const g = h.getDynamicProperty(K.goal);
  return g && GOAL_RU[g] ? g : "idle";
}
function setGoalProp(h, goal) {
  try {
    if (h.getDynamicProperty(K.goal) !== goal) h.setDynamicProperty(K.goal, goal);
  } catch {
  }
}
function dist2(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2);
}
function hashSide(s) {
  let sum = 0;
  for (let i = 0; i < s.length; i++) sum = (sum + s.charCodeAt(i)) % 7;
  return sum % 2 === 0 ? 1 : -1;
}
function findThreat(dim, loc, radius, tamed) {
  try {
    const mobs = dim.getEntities({ location: loc, maxDistance: radius, families: ["monster"] });
    let best;
    let bestD = Infinity;
    for (const m of mobs) {
      if (!HOSTILE_TYPES.has(m.typeId)) continue;
      if (m.typeId === "minecraft:wolf" && tamed) continue;
      const d2 = (m.location.x - loc.x) ** 2 + (m.location.z - loc.z) ** 2;
      if (d2 < bestD) {
        bestD = d2;
        best = m;
      }
    }
    return best;
  } catch {
    return void 0;
  }
}
function fireOf(h) {
  try {
    if (h.isOnFire === true) return true;
    return h.getComponent("minecraft:onfire") !== void 0;
  } catch {
    return false;
  }
}
function groundY(dim, x, y, z) {
  const bx = Math.floor(x);
  const bz = Math.floor(z);
  const by = Math.floor(y);
  for (let dy = 5; dy >= -5; dy--) {
    try {
      const b = dim.getBlock({ x: bx, y: by + dy, z: bz });
      if (b && b.isSolid && b.typeId !== "minecraft:water" && !b.typeId.includes("leaves")) return by + dy + 1;
    } catch {
    }
  }
  return y;
}
function groundPoint(dim, p) {
  return { x: p.x, y: groundY(dim, p.x, p.y, p.z), z: p.z };
}
function clearRest(h) {
  if (Math.round(getNum(h, K.rest, 0)) > 0) {
    h.setDynamicProperty(K.rest, 0);
    try {
      h.removeEffect("slowness");
    } catch {
    }
  }
}
function catchUp(h, elapsedMs) {
  const minutes = Math.min(60, elapsedMs / 6e4);
  const thirst = Math.max(0, getNum(h, K.thirst, 100) - minutes * 1.5);
  setNum(h, K.thirst, thirst);
  setNum(h, K.rest, 0);
  try {
    h.removeEffect("slowness");
  } catch {
  }
}
function updateMood(h, dim, night) {
  setNum(h, K.moodT, Date.now());
  let nearFriend = false;
  let ownerNear = false;
  try {
    const others = dim.getEntities({ location: h.location, maxDistance: 10, families: ["horse"] });
    nearFriend = others.some((o) => o.id !== h.id);
  } catch {
  }
  const ownerId = h.getDynamicProperty(K.owner);
  if (ownerId) {
    try {
      const o = world7.getEntity(ownerId);
      ownerNear = !!o && o.dimension?.id === dim.id && dist2(o.location, h.location) < 12;
    } catch {
    }
  }
  if (nearFriend && speedHorizontal(h) > 0.05) {
    const t = getNum(h, K.friendT, 0) + 3e3;
    if (t >= 6e3) {
      setNum(h, K.walkedAt, Date.now());
      setNum(h, K.friendT, 0);
    } else {
      setNum(h, K.friendT, t);
    }
  }
  setMood(h, computeMood(h, { night, nearFriend, ownerNear }));
}
function recognizeOwner(h, dim, now) {
  const ownerId = h.getDynamicProperty(K.owner);
  if (!ownerId) return;
  if (!hasMem(h, "tamed", ownerId)) recordTamed(h, ownerId);
  let owner;
  try {
    owner = world7.getEntity(ownerId);
  } catch {
    owner = void 0;
  }
  if (!owner || !owner.dimension || owner.dimension.id !== dim.id) return;
  const d = dist2(owner.location, h.location);
  if (d < 6) {
    const prev = ownerSeen.get(h.id);
    ownerSeen.set(h.id, now);
    if (ownerSeen.size > 400) ownerSeen.clear();
    if (prev !== void 0 && now - prev > 15e3) {
      try {
        owner.onScreenDisplay?.setActionBar?.(`\u{1F434} ${entityName(h)} \u0443\u0437\u043D\u0430\u043B(\u0430) \u0442\u0435\u0431\u044F!`);
        dim.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      } catch {
      }
    }
  }
}
function ownerEntityOf(h, dim) {
  const id = h.getDynamicProperty(K.owner);
  if (!id) return void 0;
  try {
    const o = world7.getEntity(id);
    return o && o.dimension && o.dimension.id === dim.id ? o : void 0;
  } catch {
    return void 0;
  }
}
function formationTarget(h, leader) {
  const ll = leader.location;
  let rot = 0;
  try {
    rot = leader.getRotation().y * Math.PI / 180;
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
  if (isBaby(h)) {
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
function foalsNear(dim, loc, radius) {
  try {
    return dim.getEntities({ location: loc, maxDistance: radius, families: ["horse"] }).filter((e) => isBaby(e));
  } catch {
    return [];
  }
}
function herdCenterOf(h, dim, leader) {
  const base = leader && leader.dimension && leader.dimension.id === dim.id ? leader.location : h.location;
  let x = base.x;
  let y = base.y;
  let z = base.z;
  let n = 1;
  try {
    const near = dim.getEntities({ location: h.location, maxDistance: 16, families: ["horse"] });
    for (const o of near) {
      if (o.id === h.id || o.hasTag("hs_lead") || isBaby(o)) continue;
      x += o.location.x;
      y += o.location.y;
      z += o.location.z;
      n++;
    }
  } catch {
  }
  return { x: x / n, y: y / n, z: z / n };
}
function sentinelPost(h, dim, leader) {
  if (!leader || !leader.dimension || leader.dimension.id !== dim.id) return h.location;
  const base = leader.location;
  const ang = Math.floor(Date.now() / 8e3) % 12 * 30 * Math.PI / 180;
  const x = base.x + Math.cos(ang) * 4.5;
  const z = base.z + Math.sin(ang) * 4.5;
  return { x, y: groundY(dim, x, base.y, z), z };
}
function turnHead(h, now) {
  try {
    const yaw = Math.sin(now / 1500) * 70;
    const loc = h.location;
    h.teleport({ x: loc.x, y: loc.y, z: loc.z }, { rotation: { x: 0, y: yaw } });
  } catch {
  }
}
function sentinelWarn(h, mob, now) {
  if (now - (sentinelWarnAt.get(h.id) ?? 0) < 6e3) return;
  sentinelWarnAt.set(h.id, now);
  if (sentinelWarnAt.size > 400) sentinelWarnAt.clear();
  const loc = h.location;
  const mobId = String(mob?.typeId ?? "").replace("minecraft:", "");
  const mobRu = THREAT_RU[mobId] ?? mobId;
  try {
    h.dimension.spawnParticle("minecraft:villager_happy", { x: loc.x, y: loc.y + 2.4, z: loc.z });
    h.dimension.playSound("mob.horse.angry", loc);
  } catch {
  }
  for (const pl of world7.getAllPlayers()) {
    try {
      if (pl.dimension.id !== h.dimension.id) continue;
      if (dist2(pl.location, loc) > 20) continue;
      pl.onScreenDisplay?.setActionBar?.(`\u{1F52D} \u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 ${entityName(h)} \u0447\u0443\u0435\u0442 \u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C: ${mobRu}!`);
    } catch {
    }
  }
}
function scoutWork(h, dim, now) {
  if (now - (scoutAt.get(h.id) ?? 0) < 7e3) return;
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
  const home = h.getDynamicProperty(K.home);
  if (home) {
    const a = home.split(",").map(Number);
    if (a.length === 3 && a.every((n) => !Number.isNaN(n))) rememberPlace(h, "home", { x: a[0], y: a[1], z: a[2] });
  }
  sharePlaces(h, dim);
}
function brainSet(h, goal, score, until, target, now) {
  brains.set(h.id, { goal, score, until, nextThink: now + 1e3, target });
  setGoalProp(h, goal);
}
function troughContest(h, dim, trough, now) {
  let others = [];
  try {
    others = dim.getEntities({ location: trough, maxDistance: 3, families: ["horse"] });
  } catch {
    return;
  }
  const rivals = others.filter((o) => o.id !== h.id && !o.hasTag("hs_lead") && !o.hasTag("hs_downed"));
  if (rivals.length === 0) return;
  const rank = (e) => {
    if (isBaby(e)) return 100;
    const hp = healthOf(e);
    if (hp.cur < hp.max * 0.4) return 90;
    const tr = traitOf(e).id;
    return tr === "brave" || tr === "stubborn" ? 3 : tr === "fast" ? 2 : tr === "calm" ? 1 : 0;
  };
  const my = rank(h);
  const top = rivals.reduce((m, o) => Math.max(m, rank(o)), 0);
  if (my < top) {
    if (top < 2) return;
    setNum(h, K.yield, now + 4e3);
    try {
      if (now - (pushAt.get(h.id) ?? 0) > 4e3) {
        pushAt.set(h.id, now);
        dim.playSound("mob.horse.angry", h.location);
      }
    } catch {
    }
    return;
  }
  if (my >= 2 && my < 90) {
    let pushed = false;
    for (const o of rivals) {
      const r = rank(o);
      if (r >= my || r >= 90) continue;
      setNum(o, K.yield, now + 4e3);
      brains.delete(o.id);
      pushed = true;
    }
    if (pushed) {
      try {
        if (now - (pushAt.get(h.id) ?? 0) > 3e3) {
          pushAt.set(h.id, now);
          dim.playSound("mob.horse.angry", h.location);
          dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
        }
      } catch {
      }
    }
  }
}
function foalBehavior(h, p, dim, weather, night) {
  const now = Date.now();
  let nanny;
  const nannyId = h.getDynamicProperty(K.foalNanny);
  if (nannyId) {
    try {
      nanny = world7.getEntity(nannyId);
    } catch {
      nanny = void 0;
    }
    if (nanny && (nanny.dimension?.id !== dim.id || roleOf(nanny) !== "nanny")) nanny = void 0;
  }
  let mom;
  const momId = h.getDynamicProperty(K.mother);
  if (momId) {
    try {
      mom = world7.getEntity(momId);
    } catch {
      mom = void 0;
    }
    if (mom && mom.dimension?.id !== dim.id) mom = void 0;
  }
  const storm = weather === "thunder";
  const momD = mom ? dist2(mom.location, h.location) : Infinity;
  let target;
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
      const momFlies = mom.getDynamicProperty(K.flight) === true;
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
      }
    }
  }
  if (goToNanny && h.hasTag("hs_flee")) {
    try {
      h.removeTag("hs_flee");
    } catch {
    }
  }
  setNum(h, K.seen, now);
}
function executeSleep(h, dim, weather, night, target, now) {
  let rest = Math.round(getNum(h, K.rest, 0));
  const sheltered = !!cachedFind(h, "warm", WARM_BLOCKS, 4) || !!cachedFind(h, "tree", LEAF_BLOCKS, 4, 1, 8);
  if (rest === 0) {
    if (weather !== "clear" && !sheltered && target) {
      if (dist2(target, h.location) > 1.8) {
        stepToward(h, target, 0.7);
        return;
      }
    }
    const wantNight = night;
    h.setDynamicProperty(K.rest, wantNight ? 2 : 1);
    if (!wantNight) setNum(h, K.goalUntil, now + 45e3);
    rest = wantNight ? 2 : 1;
  }
  const napOver = rest === 1 && !night && now > getNum(h, K.goalUntil, 0) && getNum(h, K.goalUntil, 0) > 0;
  const wake = night && rest === 1 || !night && rest === 2 || napOver || weather !== "clear" && !sheltered;
  if (wake) {
    h.setDynamicProperty(K.rest, 0);
    if (rest === 2) setNum(h, K.sleptAt, now);
    try {
      h.removeEffect("slowness");
    } catch {
    }
    return;
  }
  try {
    h.addEffect("slowness", 80, { amplifier: rest === 2 ? 6 : 3, showParticles: false });
  } catch {
  }
  if (rest === 2 && Math.random() < 0.06) {
    try {
      dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
    } catch {
    }
  }
}
function idleBehavior(h, dim, weather, night) {
  const rest = Math.round(getNum(h, K.rest, 0));
  if (rest > 0) return;
  const idle = speedHorizontal(h) < 0.06;
  const ownerId = h.getDynamicProperty(K.owner);
  let ownerClose = false;
  if (ownerId) {
    try {
      const o = world7.getEntity(ownerId);
      if (o && o.dimension && o.dimension.id === dim.id) ownerClose = dist2(o.location, h.location) < 7;
    } catch {
      ownerClose = false;
    }
  }
  const mode = h.getDynamicProperty(K.mode);
  if (idle && weather === "clear" && !ownerClose && mode !== "follow" && Math.random() < 0.06) {
    h.setDynamicProperty(K.rest, night ? 2 : 1);
    return;
  }
  if (moodOf(h) === "inspired" && Math.random() < 0.05) {
    try {
      dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
    } catch {
    }
    if (Math.random() < 0.3) {
      try {
        h.applyImpulse({ x: 0, y: 0.25, z: 0 });
      } catch {
      }
    }
  }
}
function behaviorOf(h, p, dim, weather, night, dist) {
  if (h.hasTag("hs_downed") || h.hasTag("hs_lead")) return;
  const now = Date.now();
  const tamed = isTamed(h);
  const ridden = isRidden(h);
  const baby = isBaby(h);
  const trait = traitOf(h).id;
  const seen = getNum(h, K.seen, 0);
  if (seen > 0 && now - seen > 6e4) catchUp(h, now - seen);
  setNum(h, K.seen, now);
  if (now - getNum(h, K.moodT, 0) > 3e3) updateMood(h, dim, night);
  if (tamed && !baby) recognizeOwner(h, dim, now);
  if (ridden) return;
  if (baby) {
    foalBehavior(h, p, dim, weather, night);
    return;
  }
  const callUntil = getNum(h, K.call, 0);
  const owner = ownerEntityOf(h, dim);
  const threat = findThreat(dim, h.location, 8, tamed);
  if (fireOf(h)) {
    const water = cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water"], 8);
    if (water) {
      const d = dist2(water, h.location);
      if (d > 1.6) stepToward(h, water, 0.95);
      else {
        try {
          h.extinguishFire?.(true);
        } catch {
        }
      }
    }
    brainSet(h, "fire", 100, now + 1500, water, now);
    return;
  }
  if (threat) {
    const storm = weather === "thunder";
    if ((trait === "shy" || !tamed && storm && trait !== "brave" && trait !== "calm") && Math.random() < 0.75) {
      panic(h, threat.location);
      brainSet(h, "idle", 60, now, void 0, now);
      return;
    }
    clearRest(h);
  }
  if (callUntil > 0 && (callUntil <= now || !owner)) setNum(h, K.call, 0);
  const callTarget = owner && callUntil > now ? owner.location : void 0;
  const gr = grudgeOf(h, p.id);
  let avoidTarget;
  if (gr > 0.15) {
    const d = dist2(p.location, h.location);
    if (d < 6) {
      const dx = h.location.x - p.location.x;
      const dz = h.location.z - p.location.z;
      const len = Math.sqrt(dx * dx + dz * dz) || 1;
      avoidTarget = { x: h.location.x + dx / len * 4, y: h.location.y, z: h.location.z + dz / len * 4 };
    }
  }
  let b = brains.get(h.id);
  if (!b) {
    b = { goal: "idle", until: 0, nextThink: 0, score: 0 };
    brains.set(h.id, b);
  }
  if (brains.size > 900) brains.clear();
  let leader;
  if (now >= b.nextThink) {
    const rest = Math.round(getNum(h, K.rest, 0));
    const thirst = getNum(h, K.thirst, 100);
    const hp = healthOf(h);
    const hpFrac = hp.cur / Math.max(1, hp.max);
    const st = getNum(h, K.stamina, 100);
    const mood = moodOf(h);
    const role = tamed ? roleOf(h) : "";
    const lid = h.getDynamicProperty(K.herdLeader);
    if (lid) {
      try {
        leader = world7.getEntity(lid);
      } catch {
        leader = void 0;
      }
      if (leader && (!leader.dimension || leader.dimension.id !== dim.id)) leader = void 0;
      if (leader && !isTamed(h) && !leader.hasTag("hs_herd")) {
        try {
          leader.addTag("hs_herd");
        } catch {
        }
      }
    }
    const cands = [];
    if (callTarget && dist2(callTarget, h.location) > 2.2 && dist2(callTarget, h.location) < 48) {
      cands.push({ goal: "call", score: 95, target: callTarget });
    }
    if (tamed && getNum(h, K.bell, 0) > now) {
      const t = { x: getNum(h, K.goalX, 0), y: getNum(h, K.goalY, 0), z: getNum(h, K.goalZ, 0) };
      if (dist2(t, h.location) > 3) cands.push({ goal: "bell", score: 86, target: t });
      else setNum(h, K.bell, 0);
    }
    if (getNum(h, K.yield, 0) > now) cands.push({ goal: "yield", score: 92 });
    if (avoidTarget) cands.push({ goal: "avoid", score: 80 + gr * 10, target: avoidTarget });
    if (rest > 0) {
      cands.push({ goal: "sleep", score: 94, target: void 0 });
    } else {
      if (thirst < 45) {
        const water = cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 8) ?? nearestPlace(h, "water");
        if (water) cands.push({ goal: "water", score: Math.min(96, 50 + (50 - thirst) * 0.9), target: water });
      }
      if (hpFrac < 0.75 || Math.random() < 0.05) {
        const trough = cachedFind(h, "trough", ["hs:feed_trough"], 8);
        const grass = trough ?? cachedFind(h, "grass", ["minecraft:short_grass", "minecraft:grass", "minecraft:tall_grass", "minecraft:fern"], 6, -1, 0);
        if (grass) cands.push({ goal: "food", score: Math.min(96, 55 + (1 - hpFrac) * 40), target: grass });
      }
      if (st < 30 || mood === "tired") {
        const salt = cachedFind(h, "salt", ["hs:salt_lick"], 6);
        if (salt) cands.push({ goal: "salt", score: 57, target: salt });
      }
      if (night || mood === "tired" || st < 25) {
        let sleepTarget;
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
    const leadCmdActive = leader ? getNum(leader, K.leadCmd, 0) > now : false;
    if (!tamed) {
      if (leader && rest === 0 && roleOf(leader) !== "sentinel") {
        cands.push({ goal: "herd", score: dist2(leader.location, h.location) > 3.5 ? 46 : 18, target: formationTarget(h, leader) });
      }
    } else if (leader && leadCmdActive) {
      cands.push({ goal: "herd", score: 70, target: formationTarget(h, leader) });
    } else if (role === "leader") {
      if (getNum(h, K.leadCmd, 0) > now) {
        const goalTarget = cachedFind(h, "trough", ["hs:feed_trough"], 16) ?? cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 16);
        if (goalTarget) cands.push({ goal: "leader", score: 78, target: goalTarget });
      } else {
        cands.push({ goal: "leader", score: 22, target: herdCenterOf(h, dim, leader) });
      }
    } else if (role === "sentinel") {
      cands.push({ goal: "sentinel", score: 50, target: sentinelPost(h, dim, leader) });
    } else if (role === "nanny") {
      const foals = foalsNear(dim, h.location, 12);
      let stray;
      for (const f of foals) {
        try {
          f.setDynamicProperty(K.foalNanny, h.id);
        } catch {
        }
        const d = dist2(f.location, h.location);
        if (d > 5 && (!stray || d > dist2(stray.location, h.location))) stray = f;
      }
      if (foals.length > 0) {
        cands.push({
          goal: "nanny",
          score: weather === "thunder" ? 82 : stray ? 58 : 30,
          target: stray ? stray.location : foals[0].location
        });
      }
    } else if (role === "scout") {
      scoutWork(h, dim, now);
      const ang = (Math.floor(now / 9e3) * 37 + (h.id.charCodeAt(0) || 0)) % 360 * (Math.PI / 180);
      const target2 = groundPoint(dim, {
        x: h.location.x + Math.cos(ang) * 7,
        y: h.location.y,
        z: h.location.z + Math.sin(ang) * 7
      });
      cands.push({ goal: "scout", score: 28, target: target2 });
    }
    let friend;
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
      friend = void 0;
    }
    if (friend) {
      if (dist2(friend.location, h.location) > 4.5) cands.push({ goal: "friend", score: 36, target: friend.location });
      else cands.push({ goal: "friend", score: 20, target: void 0 });
    }
    if (rest === 0 && weather === "clear" && !night && (mood === "inspired" || mood === "calm") && now - (playAt.get(h.id) ?? 0) > 12e3 && Math.random() < 0.18) {
      cands.push({ goal: "play", score: 30 });
    }
    cands.push({ goal: "idle", score: 10 });
    cands.sort((a, c) => c.score - a.score);
    let best = cands[0] ?? { goal: "idle", score: 10 };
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
    b.nextThink = now + (dist <= LOD_NEAR ? 1e3 + Math.random() * 500 : 3e3 + Math.random() * 2e3);
  }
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
      if (getNum(h, K.bell, 0) <= now) {
        setNum(h, K.bell, 0);
        break;
      }
      const t = { x: getNum(h, K.goalX, 0), y: getNum(h, K.goalY, 0), z: getNum(h, K.goalZ, 0) };
      if (dist2(t, h.location) > 3) stepToward(h, t, 0.75);
      else setNum(h, K.bell, 0);
      break;
    }
    case "yield": {
      if (getNum(h, K.yield, 0) <= now) break;
      const trough = cachedFind(h, "trough", ["hs:feed_trough"], 8);
      if (trough) {
        const dx = h.location.x - trough.x;
        const dz = h.location.z - trough.z;
        const len = Math.sqrt(dx * dx + dz * dz) || 1;
        stepToward(h, { x: trough.x + dx / len * 3.2, y: h.location.y, z: trough.z + dz / len * 3.2 }, 0.6);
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
        if (dist2(target, h.location) > 2) {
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
      const cmdUntil = getNum(h, K.leadCmd, 0);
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
        }
      }
      break;
    case "idle":
    default:
      idleBehavior(h, dim, weather, night);
      break;
  }
}
function tickBehavior() {
  const night = isNightNow();
  const players = world7.getAllPlayers();
  if (players.length === 0) return;
  const seen = /* @__PURE__ */ new Map();
  for (const p of players) {
    let dim;
    try {
      dim = p.dimension;
    } catch {
      continue;
    }
    const weather = weatherOf(dim);
    let horses = [];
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
      const wet = h.getDynamicProperty(K.wet) === true;
      if (weather === "clear" && wet) h.setDynamicProperty(K.wet, false);
      else if (weather !== "clear" && !wet) h.setDynamicProperty(K.wet, true);
      const br = breedOfEntity(h.typeId);
      if (!h.hasTag("hs_lead")) {
        if ((!br || br.perk !== "fire") && !hasWintershoe(h) && isWinterAt(h)) {
          try {
            h.addEffect("slowness", 60, { amplifier: 0, showParticles: false });
          } catch {
          }
        }
        if (weather !== "clear" && !isBaby(h) && !h.hasTag("hs_downed") && !isCold(h)) {
          if ((!br || br.perk !== "fire") && Math.random() < 6e-3) catchCold(h);
        }
      }
      behaviorOf(h, p, dim, weather, night, dist);
    } catch (e) {
      logError("behavior", e);
    }
  }
}
function tickHerd() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world7.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ families: ["horse"] });
    } catch {
      continue;
    }
    const members = [];
    for (const h of list) {
      if (isTamed(h) || isBaby(h) || h.hasTag("hs_lead")) continue;
      const lid = h.getDynamicProperty(K.herdLeader);
      if (!lid) continue;
      try {
        if (!h.hasTag("hs_herd")) h.addTag("hs_herd");
      } catch {
      }
      members.push(h);
    }
    for (const h of members) {
      const lid = h.getDynamicProperty(K.herdLeader);
      let leader;
      try {
        leader = lid ? world7.getEntity(lid) : void 0;
      } catch {
        leader = void 0;
      }
      const leaderGone = !leader || leader.dimension && leader.dimension.id !== dim.id;
      let weak = leaderGone;
      if (leader && !weak) {
        const hp = healthOf(leader);
        const st = getNum(leader, K.stamina, 100);
        const d = dist2(leader.location, h.location);
        weak = hp.cur < hp.max * 0.4 || st < 15 || isTamed(leader) || isRidden(leader) || d > 36;
      }
      if (!weak) continue;
      const peers = members.filter(
        (m) => m.getDynamicProperty(K.herdLeader) === lid && !isBaby(m)
      );
      if (peers.length < 2) continue;
      let best;
      let bestScore = -1;
      for (const m of peers) {
        if (m.hasTag("hs_downed")) continue;
        const hp = healthOf(m);
        const frac = hp.cur / Math.max(1, hp.max);
        const tr = traitOf(m).id;
        const score = frac + (tr === "brave" ? 0.5 : tr === "fast" ? 0.2 : tr === "shy" ? -0.3 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = m;
        }
      }
      if (!best || best.id === lid) continue;
      for (const m of peers) {
        try {
          m.setDynamicProperty(K.herdLeader, best.id);
          m.addTag("hs_herd");
        } catch {
        }
      }
      try {
        if (!best.getDynamicProperty(K.name)) best.nameTag = "\u0412\u043E\u0436\u0430\u043A";
        best.dimension.spawnParticle("minecraft:villager_happy", {
          x: best.location.x,
          y: best.location.y + 1.6,
          z: best.location.z
        });
        best.dimension.playSound("mob.horse.ambient", best.location);
      } catch {
      }
    }
  }
}
function onBellRing(p, b) {
  const now = Date.now();
  let horses = [];
  try {
    horses = b.dimension.getEntities({ location: b.location, maxDistance: 32, families: ["horse"] });
  } catch {
    horses = [];
  }
  let n = 0;
  for (const h of horses) {
    if (!isTamed(h) || h.hasTag("hs_downed") || h.hasTag("hs_lead")) continue;
    try {
      let target;
      const home = h.getDynamicProperty(K.home);
      if (home) {
        const a = home.split(",").map(Number);
        if (a.length === 3 && a.every((v) => !Number.isNaN(v))) target = { x: a[0], y: a[1], z: a[2] };
      }
      if (!target) {
        const post = cachedFind(h, "hitch", ["hs:hitching_post", "hs:feed_trough"], 10);
        if (post) target = post;
      }
      if (!target) target = { x: b.location.x + 0.5, y: b.location.y + 1, z: b.location.z + 0.5 };
      setNum(h, K.goalX, target.x);
      setNum(h, K.goalY, target.y);
      setNum(h, K.goalZ, target.z);
      setNum(h, K.bell, now + 15e3);
      setNum(h, K.rest, 0);
      brains.delete(h.id);
      h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
      n++;
    } catch {
    }
  }
  try {
    if (n > 0) {
      b.dimension.playSound("mob.horse.ambient", b.location);
      p.onScreenDisplay?.setActionBar?.(`\u{1F514} \u041A\u043E\u043B\u043E\u043A\u043E\u043B: ${n} \u043B\u043E\u0448. \u043D\u0430\u0441\u0442\u043E\u0440\u043E\u0436\u0438\u043B\u0438\u0441\u044C \u0438 \u0438\u0434\u0443\u0442 \u043A \u0434\u043E\u043C\u0443 \u0438\u043B\u0438 \u043A\u043E\u043D\u043E\u0432\u044F\u0437\u0438.`);
    } else {
      p.onScreenDisplay?.setActionBar?.("\u{1F514} \u041A\u043E\u043B\u043E\u043A\u043E\u043B \u0437\u0432\u0435\u043D\u0438\u0442, \u043D\u043E \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0440\u044F\u0434\u043E\u043C \u043D\u0435\u0442.");
    }
  } catch {
  }
}

// src/ui.ts
var ENCH_RU = {
  protection: "\u0417\u0430\u0449\u0438\u0442\u0430",
  fire_protection: "\u041E\u0433\u043D\u0435\u0443\u043F\u043E\u0440\u043D\u043E\u0441\u0442\u044C",
  feather_falling: "\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",
  projectile_protection: "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432",
  blast_protection: "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0432\u0437\u0440\u044B\u0432\u043E\u0432",
  thorns: "\u0428\u0438\u043F\u044B",
  unbreaking: "\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C"
};
function armorEnchText(h) {
  try {
    const raw = h.getDynamicProperty(K.armorEnch);
    if (!raw) return "\u043D\u0435\u0442";
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length === 0) return "\u043D\u0435\u0442";
    return arr.map((e) => `${ENCH_RU[e.id] ?? e.id} ${e.lvl}`).join(", ");
  } catch {
    return "\u043D\u0435\u0442";
  }
}
function containerOf(p) {
  try {
    return p.getComponent("minecraft:inventory")?.container;
  } catch {
    return void 0;
  }
}
function countItem(p, typeId) {
  const c = containerOf(p);
  if (!c) return 0;
  let n = 0;
  for (let i = 0; i < c.size; i++) {
    try {
      const it = c.getItem(i);
      if (it && it.typeId === typeId) n += it.amount;
    } catch {
    }
  }
  return n;
}
function takeItem(p, typeId, count) {
  if (countItem(p, typeId) < count) return false;
  const c = containerOf(p);
  if (!c) return false;
  let left = count;
  for (let i = 0; i < c.size && left > 0; i++) {
    try {
      const it = c.getItem(i);
      if (!it || it.typeId !== typeId) continue;
      const take = Math.min(left, it.amount);
      if (it.amount > take) {
        it.amount -= take;
        c.setItem(i, it);
      } else {
        c.setItem(i, void 0);
      }
      left -= take;
    } catch {
    }
  }
  return left === 0;
}
function giveItem(p, typeId, count = 1) {
  const c = containerOf(p);
  if (!c) return;
  try {
    c.addItem(new ItemStack3(typeId, count));
  } catch {
  }
}
function openHorseMenu(player, h) {
  const br = breedOfEntity(h.typeId);
  const hp = healthOf(h);
  const bond = bondOf(h);
  const lvl = bondLevel(h);
  const trait = traitOf(h);
  const gait = Math.round(getNum(h, K.gait, 1));
  const st = getNum(h, K.stamina, 100);
  const thirst = getNum(h, K.thirst, 100);
  const boot = getNum(h, K.xp, 0);
  const shoeId = h.getDynamicProperty(K.shoe);
  const shoe = shoeId ? SHOES[shoeId] : void 0;
  const parents = h.getDynamicProperty(K.parents) ?? "\u2014";
  const klichka = h.getDynamicProperty(K.name) ?? (h.nameTag && h.nameTag.length > 0 ? h.nameTag : "\u2014");
  const veltrapIdx = Math.round(getNum(h, K.veltrap, 0));
  const veltrapRu = veltrapIdx > 0 ? VELTRAPS[Math.min(VELTRAPS.length, veltrapIdx) - 1] : "\u043D\u0435\u0442";
  const bagsN = bagsOf(h).length;
  const downed = h.hasTag("hs_downed");
  const mode = h.getDynamicProperty(K.mode) ?? "free";
  const modeRu = mode === "follow" ? "\u0418\u0434\u0442\u0438 \u0441\u043B\u0435\u0434\u043E\u043C" : mode === "stay" ? "\u0416\u0434\u0430\u0442\u044C \u0437\u0434\u0435\u0441\u044C" : "\u041F\u0430\u0441\u0442\u0438\u0441\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E";
  const rest = Math.round(getNum(h, K.rest, 0));
  const flying = h.getDynamicProperty(K.flight) === true;
  const stateRu = flying ? "\u{1FABD} \u0412 \u043F\u043E\u043B\u0451\u0442\u0435" : rest === 2 ? "\u{1F4A4} \u0421\u043F\u0438\u0442" : rest === 1 ? "\u{1F634} \u041E\u0442\u0434\u044B\u0445\u0430\u0435\u0442" : "\u0411\u043E\u0434\u0440\u0441\u0442\u0432\u0443\u0435\u0442";
  const wet = h.getDynamicProperty(K.wet) === true ? "\u043C\u043E\u043A\u0440\u0430\u044F" : "\u0441\u0443\u0445\u0430\u044F";
  const sick = isCold(h);
  const flyLine = br && br.perk === "glide" ? `
\u{1FABD} \u0421\u0438\u043B\u044B \u043F\u043E\u043B\u0451\u0442\u0430: \xA7f${flightStamina(h)}% \xA77(\u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432\u0432\u0435\u0440\u0445 \u0432\u0435\u0440\u0445\u043E\u043C \u2014 \u0432\u0437\u043B\u0451\u0442, \u0432\u043D\u0438\u0437 \u2014 \u043F\u043E\u0441\u0430\u0434\u043A\u0430)` : "";
  const roleDef = roleDefOf(roleOf(h));
  const moodDef = MOOD_DEFS[moodOf(h)];
  const goalRu = GOAL_RU[goalOf(h)] ?? "\u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442";
  const cmds = commandsOf(h);
  const cmdsRu = cmds.length > 0 ? cmds.map((c) => CMD_RU[c] ?? c).join(", ") : "\u043D\u0435\u0442";
  const body = [
    `\xA7l\u{1F40E} ${entityName(h)}`,
    `\xA77\u041A\u043B\u0438\u0447\u043A\u0430: \xA7f${klichka}`,
    `\xA77\u041F\u043E\u0440\u043E\u0434\u0430: \xA7f${breedLabel(h)}${br && br.mythical ? " \u2728" : ""}`,
    `${trait.emoji} \u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440: \xA7f${trait.ru}`,
    `${roleDef.emoji} \u0420\u043E\u043B\u044C: \xA7f${roleDef.ru} \xA77| \u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435: \xA7f${moodDef.emoji} ${moodDef.ru}`,
    `\u2764 \u0414\u043E\u0432\u0435\u0440\u0438\u0435: \xA7f${bondStars(lvl)} \xA77(${bond.toFixed(1)}/5)`,
    `\u{1F46A} \u0420\u043E\u0434\u0438\u0442\u0435\u043B\u0438: \xA7f${parents}`,
    `\u2764 \u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435: \xA7f${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}`,
    `\u26A1 \u0412\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u044C: \xA7f${Math.round(st)}%`,
    `\u{1F4A7} \u0416\u0430\u0436\u0434\u0430: \xA7f${Math.round(thirst)}%`,
    `\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: \xA7f${GAIT_NAMES[gait]} \xA77| \u041A\u043E\u043C\u0430\u043D\u0434\u0430: \xA7f${modeRu}`,
    `\u{1F3AF} \u0417\u0430\u043D\u044F\u0442\u0438\u0435: \xA7f${goalRu}`,
    `\u{1F393} \u041A\u043E\u043C\u0430\u043D\u0434\u044B: \xA7f${cmdsRu}`,
    `\u{1F9E0} \u041F\u0430\u043C\u044F\u0442\u044C: \xA7f${memSummary(h)}`,
    `\u{1F3C6} \u041F\u0440\u043E\u043A\u0430\u0447\u043A\u0430: \xA7f\u0443\u0440. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10)`,
    `\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430: \xA7f${shoe ? `${shoe.name} (${getNum(h, K.shoeDura, shoe.durability)})` : "\u043D\u0435\u0442"}`,
    `\u{1F9E3} \u0412\u0430\u043B\u044C\u0442\u0440\u0430\u043F: \xA7f${veltrapRu} \xA77| \u{1F392} \u0421\u0443\u043C\u043A\u0438: \xA7f${bagsN}/27`,
    `\u2728 \u0417\u0430\u0447\u0430\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u0440\u043E\u043D\u0438: \xA7f${armorEnchText(h)}`,
    `\u{1F6CF} \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435: \xA7f${stateRu} \xA77| \u0428\u0435\u0440\u0441\u0442\u044C: \xA7f${wet}`,
    sick ? "\xA7c\u{1F927} \u041F\u0440\u043E\u0441\u0442\u0443\u0436\u0435\u043D\u0430: \u0434\u0430\u0439 \u043F\u0443\u0447\u043E\u043A \u0442\u0440\u0430\u0432 \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u0432 \u0442\u0451\u043F\u043B\u043E\u0435 \u0441\u0442\u043E\u0439\u043B\u043E/\u043A\u043E\u0441\u0442\u0451\u0440." : "\u{1F927} \u041F\u0440\u043E\u0441\u0442\u0443\u0434\u0430: \xA7f\u043D\u0435\u0442",
    downed ? "\xA7c\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430! \u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C." : ""
  ].filter((l) => l.length > 0).join("\n") + flyLine;
  const form = new ActionFormData4().title("\u{1F4CB} \u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043B\u043E\u0448\u0430\u0434\u0438").body(body).button(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[gait]}`).button(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${modeRu}`).button("\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C").button("\u270F \u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C").button("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430\u0442\u044C (\u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u0432 \u0440\u0443\u043A\u0435)").button("\u{1F5D1} \u0421\u043D\u044F\u0442\u044C \u043F\u043E\u0434\u043A\u043E\u0432\u0443").button("\u{1F998} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B (\u0434\u043E\u0432\u0435\u0440\u0438\u0435 4+)").button("\u{1F392} \u0421\u0443\u043C\u043A\u0438 (27)").button(`\u{1F396} \u0420\u043E\u043B\u044C \u0432 \u0442\u0430\u0431\u0443\u043D\u0435: ${roleDef.ru}`).button("\u{1F4E3} \u0421\u043E\u0437\u0432\u0430\u0442\u044C \u0442\u0430\u0431\u0443\u043D \u0438 \u0432\u0435\u0441\u0442\u0438 \u043A \u043A\u043E\u0440\u043C\u0443\u0448\u043A\u0435").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system5.run(() => {
      try {
        if (sel === 0) {
          const ng = (gait + 1) % 4;
          setNum(h, K.gait, ng);
          player.playSound("random.click");
          player.onScreenDisplay.setActionBar(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[ng]}`);
        } else if (sel === 1) {
          const next = mode === "follow" ? "stay" : mode === "stay" ? "free" : "follow";
          setMode(h, next);
          if (next === "follow") addCommand(h, "follow");
          if (next === "stay") addCommand(h, "stay");
          h.setDynamicProperty(K.owner, player.id);
          const ru = next === "follow" ? "\u0418\u0434\u0442\u0438 \u0441\u043B\u0435\u0434\u043E\u043C" : next === "stay" ? "\u0416\u0434\u0430\u0442\u044C \u0437\u0434\u0435\u0441\u044C" : "\u041F\u0430\u0441\u0442\u0438\u0441\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E";
          player.onScreenDisplay.setActionBar(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${ru}`);
        } else if (sel === 2) {
          const old = bondLevel(h);
          setNum(h, K.trust, Math.min(5, bondOf(h) + 0.15));
          h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
          player.playSound("mob.horse.ambient");
          const nl = bondLevel(h);
          if (nl !== old) player.onScreenDisplay.setActionBar(`\u{1F496} \u0414\u043E\u0432\u0435\u0440\u0438\u0435: ${bondStars(nl)}`);
        } else if (sel === 3) {
          const mf = new ModalFormData2().title("\u270F \u0418\u043C\u044F \u043B\u043E\u0448\u0430\u0434\u0438").textField("\u0418\u043C\u044F", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0412\u0435\u0442\u0435\u0440", { defaultValue: entityName(h) }).submitButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C");
          mf.show(player).then((r) => {
            if (r.canceled) return;
            const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
            if (name.length > 0) {
              system5.run(() => {
                try {
                  h.setDynamicProperty(K.name, name);
                  h.nameTag = name;
                } catch {
                }
              });
            }
          });
        } else if (sel === 4) {
          const inv = containerOf(player);
          const idx = player.selectedSlotIndex;
          const held = inv?.getItem(idx);
          if (held && SHOES[held.typeId]) {
            if (held.amount > 1) {
              held.amount -= 1;
              inv.setItem(idx, held);
            } else {
              inv.setItem(idx, void 0);
            }
            h.setDynamicProperty(K.shoe, held.typeId);
            setNum(h, K.shoeDura, SHOES[held.typeId].durability);
            player.playSound("random.anvil_use");
            player.onScreenDisplay.setActionBar(`\u{1F97E} \u041D\u0430\u0434\u0435\u0442\u0430 \u043F\u043E\u0434\u043A\u043E\u0432\u0430: ${SHOES[held.typeId].name}`);
          } else {
            player.onScreenDisplay.setActionBar("\u{1F97E} \u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u043E\u0434\u043A\u043E\u0432\u0443 \u0432 \u0440\u0443\u043A\u0443 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438.");
          }
        } else if (sel === 5) {
          h.setDynamicProperty(K.shoe, void 0);
          h.setDynamicProperty(K.shoeDura, void 0);
          player.playSound("random.anvil_use");
          player.onScreenDisplay.setActionBar("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430 \u0441\u043D\u044F\u0442\u0430.");
        } else if (sel === 6) {
          if (bondLevel(h) >= 4) {
            try {
              h.applyImpulse({ x: 0, y: 0.45, z: 0 });
              h.playSound("mob.horse.angry");
              h.dimension.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x, y: h.location.y + 1.6, z: h.location.z });
              grant(player, "rear");
            } catch {
            }
          } else {
            player.onScreenDisplay.setActionBar("\u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u043D\u0438\u0436\u0435 4 \u2014 \u043B\u043E\u0448\u0430\u0434\u044C \u043D\u0435 \u0441\u043B\u0443\u0448\u0430\u0435\u0442\u0441\u044F.");
          }
        } else if (sel === 7) {
          openBagsMenu(player, h);
        } else if (sel === 8) {
          openRoleMenu(player, h);
        } else if (sel === 9) {
          if (roleOf(h) !== "leader") {
            player.onScreenDisplay.setActionBar("\u{1F4E3} \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0437\u043D\u0430\u0447\u044C \u0440\u043E\u043B\u044C \xAB\u0412\u043E\u0436\u0430\u043A\xBB \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435.");
          } else {
            setNum(h, K.leadCmd, Date.now() + 2e4);
            setNum(h, K.rest, 0);
            let n = 0;
            try {
              const horses = player.dimension.getEntities({ location: h.location, maxDistance: 24, families: ["horse"] });
              for (const o of horses) {
                if (o.id === h.id || !isTamed(o) || isRidden(o) || o.hasTag("hs_downed")) continue;
                o.setDynamicProperty(K.herdLeader, h.id);
                setNum(o, K.rest, 0);
                n++;
              }
            } catch {
            }
            h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.6, z: h.location.z });
            player.playSound("mob.horse.ambient");
            player.onScreenDisplay.setActionBar(`\u{1F4E3} \u0412\u043E\u0436\u0430\u043A ${entityName(h)} \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0430\u0431\u0443\u043D (${n} \u043B\u043E\u0448.) \u0438 \u0432\u0435\u0434\u0451\u0442 \u043A \u043A\u043E\u0440\u043C\u0443\u0448\u043A\u0435 \u0438\u043B\u0438 \u043F\u043E\u0438\u043B\u043A\u0435.`);
          }
        }
      } catch {
      }
    });
  });
}
function openRoleMenu(player, h) {
  const cur = roleOf(h);
  const form = new ActionFormData4().title("\u{1F396} \u0420\u043E\u043B\u044C \u0432 \u0442\u0430\u0431\u0443\u043D\u0435").body(`\xA77\u041B\u043E\u0448\u0430\u0434\u044C: \xA7f${entityName(h)}
\xA77\u0420\u043E\u043B\u044C \u0434\u0430\u0451\u0442 \u0431\u043E\u043D\u0443\u0441\u044B \u0432 \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0438.`);
  for (const d of ROLE_DEFS) {
    form.button(`${d.emoji} ${d.ru}${d.id === cur ? " \u2713" : ""} \u2014 ${d.desc}`);
  }
  form.button("\u274C \u041D\u0430\u0437\u0430\u0434");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system5.run(() => {
      try {
        if (sel >= ROLE_DEFS.length) return;
        const d = ROLE_DEFS[sel];
        setRole(h, d.id);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`\u{1F396} \u0420\u043E\u043B\u044C: ${d.emoji} ${d.ru}`);
      } catch {
      }
    });
  }).catch(() => void 0);
}
function showScroll(player) {
  let list = [];
  try {
    list = player.dimension.getEntities({ families: ["horse"] }).filter((e) => isTamed(e));
  } catch {
    list = [];
  }
  const lines = list.slice(0, 15).map((h, i) => {
    const hp = healthOf(h);
    const loc = h.location;
    return `${i + 1}. ${entityName(h)} \u2014 ${breedLabel(h)}, \u2764${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}, ${h.hasTag("hs_downed") ? "\u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430" : "\u0432 \u0441\u0442\u0440\u043E\u044E"}, (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})`;
  });
  const body = lines.length > 0 ? lines.join("\n") : "\u041F\u043E\u0431\u043B\u0438\u0437\u043E\u0441\u0442\u0438 \u043D\u0435\u0442 \u0442\u0432\u043E\u0438\u0445 \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439.";
  new ActionFormData4().title("\u{1F4DC} \u0421\u0432\u0438\u0442\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439").body(body).button("OK").show(player).catch(() => void 0);
}
var BREEDS_RU = {
  arabian: "\u0410\u0440\u0430\u0431\u0441\u043A\u0430\u044F",
  akhal_teke: "\u0410\u0445\u0430\u043B\u0442\u0435\u043A\u0438\u043D\u0441\u043A\u0430\u044F",
  friesian: "\u0424\u0440\u0438\u0437\u0441\u043A\u0430\u044F",
  shire: "\u0428\u0430\u0439\u0440",
  clydesdale: "\u041A\u043B\u0430\u0439\u0434\u0441\u0434\u0435\u0439\u043B",
  mustang: "\u041C\u0443\u0441\u0442\u0430\u043D\u0433",
  appaloosa: "\u0410\u043F\u043F\u0430\u043B\u0443\u0437\u0430",
  andalusian: "\u0410\u043D\u0434\u0430\u043B\u0443\u0437\u0441\u043A\u0430\u044F",
  icelandic: "\u0418\u0441\u043B\u0430\u043D\u0434\u0441\u043A\u0430\u044F",
  haflinger: "\u0425\u0430\u0439\u0444\u043B\u0438\u043D\u0433\u0435\u0440"
};
var TRADER_OFFERS = [
  ...[
    "arabian",
    "akhal_teke",
    "friesian",
    "shire",
    "clydesdale",
    "mustang",
    "appaloosa",
    "andalusian",
    "icelandic",
    "haflinger"
  ].map((id) => ({ name: `\u{1F95A} \u042F\u0439\u0446\u043E \u043F\u043E\u0440\u043E\u0434\u044B \xAB${BREEDS_RU[id] ?? id}\xBB`, base: 12, breed: id })),
  { name: "\u{1F33E} \u041E\u0432\u0451\u0441 x4", base: 1, item: "hs:oats", count: 4 },
  { name: "\u{1F340} \u041A\u043B\u0435\u0432\u0435\u0440 x2", base: 1, item: "hs:clover", count: 2 },
  { name: "\u{1F955} \u0421\u043B\u0430\u0434\u043A\u0430\u044F \u043C\u043E\u0440\u043A\u043E\u0432\u044C x2", base: 2, item: "hs:sweet_carrot", count: 2 },
  { name: "\u{1F963} \u041E\u0432\u0441\u044F\u043D\u0430\u044F \u043C\u0435\u0448\u0430\u043D\u043A\u0430", base: 3, item: "hs:oat_mash", count: 1 },
  { name: "\u{1F331} \u0421\u0435\u043C\u0435\u043D\u0430 \u0440\u0436\u0438 x4", base: 1, item: "hs:rye_seeds", count: 4 },
  { name: "\u{1F331} \u0421\u0435\u043C\u0435\u043D\u0430 \u044F\u0447\u043C\u0435\u043D\u044F x4", base: 1, item: "hs:barley_seeds", count: 4 },
  { name: "\u{1F33B} \u0421\u0435\u043C\u0435\u043D\u0430 \u043F\u043E\u0434\u0441\u043E\u043B\u043D\u0443\u0445\u0430 x2", base: 2, item: "hs:sunflower_seeds", count: 2 },
  { name: "\u{1F33E} \u0420\u043E\u0436\u044C x4", base: 1, item: "hs:rye", count: 4 },
  { name: "\u{1F33E} \u042F\u0447\u043C\u0435\u043D\u044C x4", base: 1, item: "hs:barley", count: 4 }
];
function dayPrice(day, index, base) {
  const h = Math.abs(Math.sin(day * 12.9898 + index * 78.233) * 43758.5453) % 1;
  const mult = [0.75, 0.8, 1, 1.15, 1.25][Math.floor(h * 5)];
  return Math.max(1, Math.round(base * mult));
}
function emeraldWord(n) {
  const m = n % 100;
  if (m >= 11 && m <= 14) return "\u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432";
  const k = n % 10;
  return k === 1 ? "\u0438\u0437\u0443\u043C\u0440\u0443\u0434" : k >= 2 && k <= 4 ? "\u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430" : "\u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432";
}
function showDeal(player, h, mode, back) {
  const pb = priceBreakdown(h);
  const lines = pb.lines.map((l) => `${l.v > 0 ? "\xA7a+" : l.v < 0 ? "\xA7c" : "\xA77"}${l.v} \xA7f\u2014 ${l.ru}${l.note ? ` \xA7a(${l.note})` : ""}`).join("\n");
  const title = mode === "buy" ? `\u{1F434} \u041A\u0443\u043F\u0438\u0442\u044C: ${entityName(h)}` : `\u{1F434} \u041F\u0440\u043E\u0434\u0430\u0442\u044C: ${entityName(h)}`;
  const body = `\xA77\u041F\u043E\u0440\u043E\u0434\u0430: \xA7f${breedLabel(h)}
\xA77\u0426\u0435\u043D\u0430 \u043F\u043E \u0444\u0430\u043A\u0442\u043E\u0440\u0430\u043C:
${lines}
\xA77\u0418\u0442\u043E\u0433\u043E: \xA7a${pb.total} ${emeraldWord(pb.total)}
` + (mode === "buy" ? "\xA77\u041B\u043E\u0448\u0430\u0434\u044C \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u0432\u043E\u0435\u0439 \u0438 \u0431\u0443\u0434\u0435\u0442 \u0441\u043B\u0443\u0448\u0430\u0442\u044C\u0441\u044F." : "\xA77\u041B\u043E\u0448\u0430\u0434\u044C \u0443\u0439\u0434\u0451\u0442 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u044B \u0431\u0443\u0434\u0443\u0442 \u0432\u044B\u0434\u0430\u043D\u044B \u0441\u0440\u0430\u0437\u0443.");
  new ActionFormData4().title(title).body(body).button(mode === "buy" ? `\u2705 \u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 ${pb.total}` : `\u2705 \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0437\u0430 ${pb.total}`).button("\u274C \u041D\u0430\u0437\u0430\u0434").show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system5.run(() => {
      try {
        if (sel === 1) {
          back();
          return;
        }
        const price = priceBreakdown(h).total;
        const name = entityName(h);
        const br = breedOfEntity(h.typeId);
        if (mode === "sell") {
          h.remove();
          giveItem(player, "minecraft:emerald", price);
          player.playSound("random.orb");
          player.onScreenDisplay.setActionBar(`\u{1F434} \u041F\u0440\u043E\u0434\u0430\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.`);
          questEvent(player, "sell_breed", br ? br.id : "");
          grant(player, "trader");
        } else {
          if (countItem(player, "minecraft:emerald") < price) {
            player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
            return;
          }
          let loc;
          try {
            loc = h.location;
          } catch {
            return;
          }
          if (!takeItem(player, "minecraft:emerald", price)) {
            player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
            return;
          }
          const trait = traitOf(h).id;
          const trust = Math.max(1, bondOf(h));
          const tag = h.nameTag;
          const typeId = h.typeId;
          const adopted = player.dimension.spawnEntity(typeId, loc);
          try {
            adopted.triggerEvent("hs:spawn_tame_adult");
          } catch {
          }
          markTamed(adopted);
          adopted.setDynamicProperty(K.tamed, true);
          adopted.setDynamicProperty(K.owner, player.id);
          adopted.setDynamicProperty(K.trait, trait);
          setNum(adopted, K.trust, trust);
          setMood(adopted, "calm");
          if (tag) adopted.nameTag = tag;
          try {
            h.remove();
          } catch {
          }
          player.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.4, z: loc.z });
          player.playSound("mob.horse.ambient");
          player.onScreenDisplay.setActionBar(`\u{1F434} \u041A\u0443\u043F\u043B\u0435\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432!`);
        }
      } catch {
      }
    });
  }).catch(() => void 0);
}
function openSellMenu(player) {
  let horses = [];
  try {
    horses = player.dimension.getEntities({ location: player.location, maxDistance: 12, families: ["horse"] }).filter((h) => isTamed(h) && !h.hasTag("hs_downed") && h.getDynamicProperty(K.trader) === void 0);
  } catch {
    horses = [];
  }
  if (horses.length === 0) {
    player.onScreenDisplay.setActionBar("\u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438.");
    return;
  }
  const list = horses.slice(0, 12);
  const form = new ActionFormData4().title("\u{1F434} \u0420\u044B\u043D\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439").body(
    "\xA77\u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u043F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0440\u044F\u0434\u043E\u043C.\n\xA77\u0426\u0435\u043D\u0430 \u043F\u043E \u0444\u0430\u043A\u0442\u043E\u0440\u0430\u043C: \u043F\u043E\u0440\u043E\u0434\u0430 + \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0430 + \u0434\u043E\u0432\u0435\u0440\u0438\u0435 + \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440 + \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 + \u043A\u043E\u043C\u0430\u043D\u0434\u044B + \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u043E\u043D\u0443\u0441 \u0437\u0430 \u0443\u0445\u043E\u0436\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C.\n\xA77\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0432\u0435\u0441\u044C \u0440\u0430\u0441\u0447\u0451\u0442."
  );
  for (const h of list) {
    form.button(`\u{1F434} ${entityName(h)} (${breedLabel(h)}) \u2014 ${priceBreakdown(h).total} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432`);
  }
  form.button("\u274C \u041D\u0430\u0437\u0430\u0434");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system5.run(() => {
      try {
        if (sel === list.length) {
          openTraderMenu(player);
          return;
        }
        const h = list[sel];
        if (!h) return;
        showDeal(player, h, "sell", () => openSellMenu(player));
      } catch {
      }
    });
  }).catch(() => void 0);
}
function openTraderMenu(player) {
  let day = 0;
  try {
    day = world8.getDay();
  } catch {
    day = 0;
  }
  const offers = TRADER_OFFERS.map((o, i) => ({ ...o, cost: dayPrice(day, i, o.base) }));
  let lots = [];
  try {
    const trader = player.dimension.getEntities({ location: player.location, maxDistance: 12, type: "hs:trader" })[0];
    if (trader) {
      lots = player.dimension.getEntities({ location: trader.location, maxDistance: 20, families: ["horse"] }).filter((h) => h.getDynamicProperty(K.trader) === trader.id && !h.hasTag("hs_downed")).slice(0, 4);
    }
  } catch {
    lots = [];
  }
  const form = new ActionFormData4().title("\u{1F9F3} \u0411\u0440\u043E\u0434\u044F\u0447\u0438\u0439 \u041A\u043E\u043D\u043E\u0432\u043E\u0434").body(
    "\xA77\u041F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0438 \u043F\u0440\u043E\u0434\u0430\u0451\u0442 \u044F\u0439\u0446\u0430 \u043F\u043E\u0440\u043E\u0434, \u043A\u043E\u0440\u043C\u0430.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald") + `
\xA77\u0426\u0435\u043D\u044B \u0434\u043D\u044F (\u0434\u0435\u043D\u044C ${day}) \u2014 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.` + (lots.length > 0 ? `
\xA77\u041D\u0430 \u043F\u043E\u0432\u043E\u0434\u043A\u0435 \u0443 \u041A\u043E\u043D\u043E\u0432\u043E\u0434\u0430: \xA7e${lots.length} \u043B\u043E\u0448.` : "") + "\n" + questSummary(player)
  );
  for (const o of offers) {
    const arrow = o.cost < o.base ? "\u{1F4C9}" : o.cost > o.base ? "\u{1F4C8}" : "";
    form.button(`${o.name} \u2014 ${o.cost} ${emeraldWord(o.cost)} ${arrow}`.trim());
  }
  for (const h of lots) {
    const price = priceBreakdown(h).total;
    form.button(`\u{1F434} \u041A\u0443\u043F\u0438\u0442\u044C \u0441 \u043F\u043E\u0432\u043E\u0434\u043A\u0430: ${breedLabel(h)} \u2014 ${price} ${emeraldWord(price)}`);
  }
  form.button("\u{1F434} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u043B\u043E\u0448\u0430\u0434\u044C (\u0440\u044B\u043D\u043E\u043A)");
  form.button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system5.run(() => {
      try {
        if (sel < offers.length) {
          const o = offers[sel];
          if (!takeItem(player, "minecraft:emerald", o.cost)) {
            player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
            return;
          }
          if (o.breed) {
            const loc = player.location;
            player.dimension.spawnEntity(`hs:${o.breed}`, { x: loc.x + 2, y: loc.y, z: loc.z });
            player.onScreenDisplay.setActionBar(`\u{1F95A} \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043F\u043E\u0440\u043E\u0434\u0430: ${BREEDS_RU[o.breed]}`);
          } else if (o.item) {
            giveItem(player, o.item, o.count ?? 1);
          }
          player.playSound("random.orb");
        } else if (sel < offers.length + lots.length) {
          const h = lots[sel - offers.length];
          if (h) showDeal(player, h, "buy", () => openTraderMenu(player));
        } else if (sel === offers.length + lots.length) {
          system5.run(() => openSellMenu(player));
        } else if (sel === offers.length + lots.length + 1) {
          system5.run(() => openQuestMenu(player));
        }
      } catch {
      }
    });
  });
}
var FARRIER_OFFERS = [
  { label: "\u{1F97E} \u041C\u0435\u0434\u043D\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 2 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 2, item: "hs:copper_horseshoe", count: 1 },
  { label: "\u{1F97E} \u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 4 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 4, item: "hs:iron_horseshoe", count: 1 },
  { label: "\u{1F97E} \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 5 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 5, item: "hs:gold_horseshoe", count: 1 },
  { label: "\u{1F97E} \u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 8 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 8, item: "hs:diamond_horseshoe", count: 1 },
  { label: "\u{1F97E} \u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 14 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 14, item: "hs:netherite_horseshoe", count: 1 },
  { label: "\u{1F97E} \u0417\u0438\u043C\u043D\u044F\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 6 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 6, item: "hs:winter_horseshoe", count: 1 },
  { label: "\u{1F97E} \u041B\u0451\u0433\u043A\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u2014 6 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 6, item: "hs:light_horseshoe", count: 1 },
  { label: "\u{1F3C7} \u0421\u043A\u0430\u043A\u043E\u0432\u043E\u0435 \u0441\u0435\u0434\u043B\u043E \u2014 5 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 5, item: "hs:saddle_race", count: 1 },
  { label: "\u{1F3C7} \u0411\u043E\u0435\u0432\u043E\u0435 \u0441\u0435\u0434\u043B\u043E \u2014 6 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 6, item: "hs:saddle_battle", count: 1 },
  { label: "\u{1F3C7} \u0412\u044C\u044E\u0447\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E \u2014 6 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 6, item: "hs:saddle_pack", count: 1 },
  { label: "\u{1F3C7} \u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0441\u0435\u0434\u043B\u043E \u2014 10 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 10, item: "hs:saddle_royal", count: 1 },
  { label: "\u{1F6E1} \u041C\u0435\u0434\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F \u2014 6 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 6, item: "hs:copper_horse_armor", count: 1 },
  { label: "\u{1F6E1} \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F \u2014 12 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 12, item: "hs:emerald_horse_armor", count: 1 },
  { label: "\u{1F6E1} \u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F \u2014 18 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 18, item: "hs:netherite_horse_armor", count: 1 },
  { label: "\u{1FAA2} \u0425\u043B\u044B\u0441\u0442 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 3, item: "hs:whip", count: 1 },
  { label: "\u{1FAA2} \u041B\u0430\u0441\u0441\u043E \u2014 4 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 4, item: "hs:lasso", count: 1 },
  { label: "\u{1F4DC} \u0421\u0432\u0438\u0442\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 3, item: "hs:horse_scroll", count: 1 },
  { label: "\u{1F4A1} \u0424\u043E\u043D\u0430\u0440\u044C \u043D\u0430 \u0441\u0435\u0434\u043B\u043E \u2014 4 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 4, item: "hs:saddle_lamp", count: 1 }
];
function openFarrierMenu(player) {
  const form = new ActionFormData4().title("\u{1F528} \u041C\u0430\u0441\u0442\u0435\u0440-\u0428\u043E\u0440\u043D\u0438\u043A").body("\xA77\u041F\u0440\u043E\u0434\u0430\u0451\u0442 \u043F\u043E\u0434\u043A\u043E\u0432\u044B, \u0441\u0451\u0434\u043B\u0430, \u0431\u0440\u043E\u043D\u044E \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald") + "\n" + questSummary(player));
  for (const o of FARRIER_OFFERS) form.button(o.label);
  form.button("\u{1F33E} \u0421\u0434\u0430\u0442\u044C 16 \u043E\u0432\u0441\u0430 \u2014 2 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430");
  form.button("\u{1F7EB} \u0421\u0434\u0430\u0442\u044C 8 \u043A\u043E\u0436\u0438 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430");
  form.button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system5.run(() => {
      try {
        if (sel < FARRIER_OFFERS.length) {
          const o = FARRIER_OFFERS[sel];
          if (!takeItem(player, "minecraft:emerald", o.cost)) {
            player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
            return;
          }
          giveItem(player, o.item, o.count);
          player.playSound("random.orb");
        } else if (sel === FARRIER_OFFERS.length) {
          if (takeItem(player, "hs:oats", 16)) {
            giveItem(player, "minecraft:emerald", 2);
            player.playSound("random.orb");
          } else player.onScreenDisplay.setActionBar("\u041D\u0443\u0436\u043D\u043E 16 \u043E\u0432\u0441\u0430.");
        } else if (sel === FARRIER_OFFERS.length + 1) {
          if (takeItem(player, "minecraft:leather", 8)) {
            giveItem(player, "minecraft:emerald", 3);
            player.playSound("random.orb");
          } else player.onScreenDisplay.setActionBar("\u041D\u0443\u0436\u043D\u043E 8 \u043A\u043E\u0436\u0438.");
        } else if (sel === FARRIER_OFFERS.length + 2) {
          system5.run(() => openQuestMenu(player));
        }
      } catch {
      }
    });
  });
}

// src/systems.ts
import { world as world11, system as system6 } from "@minecraft/server";

// src/structures.ts
import { world as world9, ItemStack as ItemStack4 } from "@minecraft/server";
var STRUCT_CD = "hs:struct_cd";
var NORMAL = BREEDS.filter((b) => !b.mythical);
function put(dim, x, y, z, type) {
  try {
    dim.setBlockType({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) }, type);
  } catch {
  }
}
function topSolid(dim, x, y, z) {
  for (let dy = 10; dy >= -12; dy--) {
    try {
      const b = dim.getBlock({ x: Math.floor(x), y: Math.floor(y + dy), z: Math.floor(z) });
      if (!b) continue;
      if (b.isSolid && b.typeId !== "minecraft:water" && b.typeId !== "minecraft:flowing_water" && b.typeId !== "minecraft:leaves" && b.typeId !== "minecraft:oak_leaves") {
        return Math.floor(y + dy) + 1;
      }
    } catch {
    }
  }
  return Math.floor(y);
}
function findSite(dim, px, py, pz) {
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
        const gy2 = topSolid(dim, x + dx, y + 2, z + dz);
        if (Math.abs(gy2 - y) > 1) ok = false;
        sum += gy2;
        n++;
      }
    }
    if (!ok || n === 0) continue;
    const gy = Math.floor(sum / n);
    try {
      const ground = dim.getBlock({ x, y: gy - 1, z });
      if (!ground) continue;
      const t = ground.typeId;
      if (t.includes("water") || t.includes("lava") || t.includes("leaves") || t === "minecraft:ice" || t === "minecraft:packed_ice") continue;
    } catch {
      continue;
    }
    return { x, y: gy, z };
  }
  return void 0;
}
function chest(dim, x, y, z, loot) {
  put(dim, x, y, z, "minecraft:chest");
  let placed = false;
  try {
    const blk = dim.getBlock({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) });
    const comp = blk?.getComponent("minecraft:inventory") ?? blk?.getComponent("inventory");
    const container = comp?.container;
    if (container) {
      for (const [id, n] of loot) {
        try {
          container.addItem(new ItemStack4(id, n));
          placed = true;
        } catch {
        }
      }
    }
  } catch {
  }
  if (!placed) {
    for (const [id, n] of loot) {
      try {
        dim.spawnItem(new ItemStack4(id, n), { x: x + 0.5, y: y + 1.2, z: z + 0.5 });
      } catch {
      }
    }
  }
}
function spawn(dim, typeId, x, y, z, baby = false) {
  try {
    const e = dim.spawnEntity(typeId, { x: x + 0.5, y, z: z + 0.5 });
    if (baby) {
      try {
        e.triggerEvent("minecraft:entity_born");
      } catch {
      }
    } else {
      assignTrait(e);
    }
    return e;
  } catch {
    return void 0;
  }
}
function buildVillageStable(dim, x, y, z) {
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
    ["minecraft:lead", 1]
  ]);
  spawn(dim, "hs:farrier", x + 3, y + 1, z + 2);
}
function buildWildPaddock(dim, x, y, z) {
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
  const horses = [];
  let leaderId;
  for (let i = 0; i < 3; i++) {
    const h = spawn(dim, `hs:${br.id}`, x + 2 + i * 3, y + 1, z + 3 + i % 2 * 3);
    if (h && i === 0) {
      leaderId = h.id;
      try {
        h.nameTag = "\u0412\u043E\u0436\u0430\u043A";
      } catch {
      }
    } else if (h && leaderId) {
      try {
        h.setDynamicProperty(K.herdLeader, leaderId);
      } catch {
      }
    }
    horses.push(h);
  }
  const foal = spawn(dim, `hs:${br.id}`, x + 5, y + 1, z + 7, true);
  if (foal && leaderId) {
    try {
      foal.setDynamicProperty(K.mother, leaderId);
    } catch {
    }
  }
}
function buildAbandonedRanch(dim, x, y, z) {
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
    ["minecraft:bread", 2]
  ]);
  put(dim, x + 2, y + 1, z + 1, "minecraft:short_grass");
  put(dim, x + 6, y + 1, z + 4, "minecraft:short_grass");
}
function buildNomadCamp(dim, x, y, z) {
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
    ["minecraft:emerald", 2]
  ]);
  spawn(dim, "hs:trader", x + 3, y + 1, z + 3);
}
function buildDawnSanctuary(dim, x, y, z) {
  for (let dx = 0; dx <= 8; dx++) for (let dz = 0; dz <= 8; dz++) put(dim, x + dx, y, z + dz, "minecraft:quartz_block");
  for (const [dx, dz] of [[0, 0], [8, 0], [0, 8], [8, 8]]) {
    for (let dy = 1; dy <= 4; dy++) put(dim, x + dx, y + dy, z + dz, "minecraft:quartz_pillar");
    put(dim, x + dx, y + 5, z + dz, "minecraft:glowstone");
  }
  for (const [dx, dz] of [[4, 0], [4, 8], [0, 4], [8, 4]]) {
    put(dim, x + dx, y + 1, z + dz, "minecraft:quartz_pillar");
    put(dim, x + dx, y + 2, z + dz, "minecraft:glowstone");
  }
  const flowers = [
    [1, 1, "minecraft:poppy"],
    [7, 1, "minecraft:dandelion"],
    [1, 7, "minecraft:cornflower"],
    [7, 7, "minecraft:lily_of_the_valley"],
    [4, 4, "minecraft:pink_tulip"],
    [2, 4, "minecraft:azure_bluet"],
    [6, 4, "minecraft:oxeye_daisy"]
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
      }
    }
  }
}
function buildAshAltar(dim, x, y, z) {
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
      }
    }
  }
  chest(dim, x + 1, y + 1, z + 7, [["minecraft:golden_apple", 1], ["minecraft:golden_carrot", 2]]);
}
var BUILDERS = [
  { name: "\u0414\u0435\u0440\u0435\u0432\u0435\u043D\u0441\u043A\u0430\u044F \u043A\u043E\u043D\u044E\u0448\u043D\u044F", weight: 24, build: buildVillageStable },
  { name: "\u0414\u0438\u043A\u0438\u0439 \u0437\u0430\u0433\u043E\u043D", weight: 24, build: buildWildPaddock },
  { name: "\u0417\u0430\u0431\u0440\u043E\u0448\u0435\u043D\u043D\u043E\u0435 \u0440\u0430\u043D\u0447\u043E", weight: 20, build: buildAbandonedRanch },
  { name: "\u041A\u043E\u0447\u0435\u0432\u043E\u0439 \u043B\u0430\u0433\u0435\u0440\u044C", weight: 14, build: buildNomadCamp },
  { name: "\u0421\u0432\u044F\u0442\u0438\u043B\u0438\u0449\u0435 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430", weight: 9, build: buildDawnSanctuary },
  { name: "\u0410\u043B\u0442\u0430\u0440\u044C \u043F\u0435\u043F\u043B\u0430", weight: 9, build: buildAshAltar }
];
function pickBuilder() {
  const total2 = BUILDERS.reduce((s, b) => s + b.weight, 0);
  let r = Math.random() * total2;
  for (const b of BUILDERS) {
    r -= b.weight;
    if (r <= 0) return b;
  }
  return BUILDERS[0];
}
function tickStructures() {
  const players = world9.getAllPlayers();
  if (players.length === 0) return;
  if (Math.random() < 0.25) {
    const p2 = players[Math.floor(Math.random() * players.length)];
    try {
      const dim2 = p2.dimension;
      const near = dim2.getEntities({ location: p2.location, maxDistance: 80, type: "hs:trader" });
      if (near.length === 0) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 24 + Math.random() * 10;
        const x = Math.floor(p2.location.x + Math.cos(angle) * dist);
        const z = Math.floor(p2.location.z + Math.sin(angle) * dist);
        const y = topSolid(dim2, x, p2.location.y + 3, z);
        spawn(dim2, "hs:trader", x, y, z);
        try {
          p2.onScreenDisplay.setActionBar("\u{1F9F3} \u041D\u0435\u043F\u043E\u0434\u0430\u043B\u0451\u043A\u0443 \u0431\u0440\u043E\u0434\u0438\u0442 \u0411\u0440\u043E\u0434\u044F\u0447\u0438\u0439 \u041A\u043E\u043D\u043E\u0432\u043E\u0434.");
        } catch {
        }
      }
    } catch {
    }
  }
  let last = 0;
  try {
    last = world9.getDynamicProperty(STRUCT_CD) ?? 0;
  } catch {
    last = 0;
  }
  if (Date.now() - last < 15e4) return;
  if (Math.random() > 0.6) return;
  const p = players[Math.floor(Math.random() * players.length)];
  let dim;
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
    world9.setDynamicProperty(STRUCT_CD, Date.now());
    for (const pl of players) {
      try {
        if (pl.dimension.id !== dim.id) continue;
        const dx = pl.location.x - site.x;
        const dz = pl.location.z - site.z;
        if (dx * dx + dz * dz < 110 * 110) {
          pl.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u041D\u0435\u0434\u0430\u043B\u0435\u043A\u043E \u043F\u043E\u044F\u0432\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u0441\u0442\u043E: \xA7e${builder.name} \xA7r(${site.x}, ${site.y}, ${site.z}).`);
        }
      } catch {
      }
    }
  } catch {
  }
}

// src/world.ts
import { world as world10, ItemStack as ItemStack5, BlockPermutation } from "@minecraft/server";
var CROPS = {
  "hs:oat_crop": { stages: 4 },
  "hs:clover_plant": { stages: 3 },
  "hs:sweet_carrot_crop": { stages: 4 },
  "hs:rye_crop": { stages: 4 },
  "hs:barley_crop": { stages: 4 },
  "hs:sunflower_crop": { stages: 4 }
};
var cropSlice = 0;
function tickCrops() {
  const slice = cropSlice;
  cropSlice = (cropSlice + 1) % 4;
  for (const p of world10.getAllPlayers()) {
    const dim = p.dimension;
    const bx = Math.floor(p.location.x);
    const by = Math.floor(p.location.y);
    const bz = Math.floor(p.location.z);
    for (let dx = -8; dx <= 8; dx++) {
      if ((dx + 8 & 3) !== slice) continue;
      for (let dz = -8; dz <= 8; dz++) {
        for (let dy = -1; dy <= 2; dy++) {
          try {
            const b = dim.getBlock({ x: bx + dx, y: by + dy, z: bz + dz });
            if (!b) continue;
            const info = CROPS[b.typeId];
            if (!info) continue;
            let st;
            try {
              st = b.permutation.getState("hs:growth");
            } catch {
              continue;
            }
            if (typeof st !== "number" || st >= info.stages - 1) continue;
            if (Math.random() > 0.22) continue;
            const next = st + 1;
            dim.setBlockPermutation({ x: bx + dx, y: by + dy, z: bz + dz }, BlockPermutation.resolve(b.typeId, { "hs:growth": next }));
            if (next === info.stages - 1 && Math.random() < 0.5) {
              dim.spawnParticle("minecraft:villager_happy", { x: bx + dx + 0.5, y: by + dy + 0.6, z: bz + dz + 0.5 });
            }
          } catch {
          }
        }
      }
    }
  }
}
var GRASS_DROPS = [
  ["hs:oat_seeds", 0.1],
  ["hs:rye_seeds", 0.06],
  ["hs:barley_seeds", 0.06],
  ["hs:sunflower_seeds", 0.04]
];
var GRASS_BLOCKS = /* @__PURE__ */ new Set([
  "minecraft:short_grass",
  "minecraft:grass",
  "minecraft:tall_grass",
  "minecraft:fern",
  "minecraft:large_fern"
]);
function onBreakBlock(ev) {
  const b = ev.block;
  if (!b) return;
  if (!GRASS_BLOCKS.has(b.typeId)) return;
  let total2 = 0;
  for (const [, chance] of GRASS_DROPS) total2 += chance;
  total2 = Math.min(1, total2);
  if (Math.random() > total2) return;
  let roll = Math.random() * total2;
  let seed = GRASS_DROPS[0][0];
  for (const [id, chance] of GRASS_DROPS) {
    if (roll < chance) {
      seed = id;
      break;
    }
    roll -= chance;
  }
  try {
    b.dimension.spawnItem(new ItemStack5(seed, 1), { x: b.location.x + 0.5, y: b.location.y + 0.3, z: b.location.z + 0.5 });
  } catch {
  }
}
var ENCH_RU2 = {
  protection: "\u0417\u0430\u0449\u0438\u0442\u0430",
  fire_protection: "\u041E\u0433\u043D\u0435\u0443\u043F\u043E\u0440\u043D\u043E\u0441\u0442\u044C",
  feather_falling: "\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",
  projectile_protection: "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432",
  blast_protection: "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0432\u0437\u0440\u044B\u0432\u043E\u0432",
  thorns: "\u0428\u0438\u043F\u044B",
  unbreaking: "\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C"
};
function applyAnvilEnchant(p, b) {
  try {
    const inv = p.getComponent("minecraft:inventory")?.container;
    const held = inv?.getItem(p.selectedSlotIndex);
    if (!held) return;
    const enchComp = held.getComponent("minecraft:enchantable");
    const list = enchComp && typeof enchComp.getEnchantments === "function" ? enchComp.getEnchantments() : [];
    if (list.length === 0) return;
    const horses = b.dimension.getEntities({ location: b.location, maxDistance: 6, families: ["horse"] }).filter((h2) => isTamed(h2));
    const h = horses.find((e) => {
      try {
        const hi = e.getComponent("minecraft:inventory");
        return !!hi?.container?.getItem?.(1);
      } catch {
        return false;
      }
    });
    if (!h) {
      p.onScreenDisplay.setActionBar("\u2692 \u041D\u0443\u0436\u043D\u0430 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u0430\u044F \u043B\u043E\u0448\u0430\u0434\u044C \u0432 \u0431\u0440\u043E\u043D\u0435 \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0430\u043A\u043E\u0432\u0430\u043B\u044C\u043D\u0435\u0439.");
      return;
    }
    const pick = list[0];
    const id = String(pick?.type?.id ?? pick?.id ?? "protection");
    const lvl = Math.max(1, Math.min(3, Number(pick?.level ?? 1)));
    let cur = [];
    try {
      const raw = h.getDynamicProperty(K.armorEnch);
      if (raw) {
        const a = JSON.parse(raw);
        if (Array.isArray(a)) cur = a;
      }
    } catch {
      cur = [];
    }
    const ex = cur.find((e) => e.id === id);
    if (ex) {
      if (ex.lvl >= 3) {
        p.onScreenDisplay.setActionBar(`\u2692 \u0423 \u0431\u0440\u043E\u043D\u0438 \u0443\u0436\u0435 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C: ${ENCH_RU2[id] ?? id} 3 \u0443\u0440.`);
        return;
      }
      ex.lvl = Math.min(3, ex.lvl + 1);
    } else {
      if (cur.length >= 3) {
        p.onScreenDisplay.setActionBar("\u2692 \u0423 \u0431\u0440\u043E\u043D\u0438 \u0443\u0436\u0435 3 \u0437\u0430\u0447\u0430\u0440\u043E\u0432\u0430\u043D\u0438\u044F.");
        return;
      }
      cur.push({ id, lvl });
    }
    h.setDynamicProperty(K.armorEnch, JSON.stringify(cur));
    if (held.amount > 1) {
      held.amount -= 1;
      inv.setItem(p.selectedSlotIndex, held);
    } else {
      inv.setItem(p.selectedSlotIndex, void 0);
    }
    p.playSound("random.anvil_use");
    b.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
    p.onScreenDisplay.setActionBar(`\u2692 \u0411\u0440\u043E\u043D\u044F \u0443\u0441\u0438\u043B\u0435\u043D\u0430: ${ENCH_RU2[id] ?? id} ${ex ? ex.lvl : lvl} \u0443\u0440.`);
  } catch {
  }
}
function onInteractBlock(ev) {
  const p = ev.player;
  const b = ev.block;
  if (!p || !b) return;
  if (String(b.typeId).includes("anvil")) {
    applyAnvilEnchant(p, b);
    return;
  }
  if (b.typeId === "minecraft:bell") {
    try {
      onBellRing(p, b);
    } catch {
    }
    return;
  }
  if (b.typeId === "hs:feed_trough") {
    try {
      const horses = b.dimension.getEntities({ location: b.location, maxDistance: 10, families: ["horse"] }).filter((h) => isTamed(h) && !isBaby(h));
      if (horses.length === 0) {
        p.onScreenDisplay.setActionBar("\u{1F3E0} \u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0440\u043C\u0443\u0448\u043A\u0443 \u0434\u043E\u043C\u043E\u043C.");
        return;
      }
      const home = `${b.location.x},${b.location.y + 1},${b.location.z}`;
      for (const h of horses) {
        h.setDynamicProperty(K.home, home);
        if (h.getDynamicProperty(K.mode) === "follow" || !h.getDynamicProperty(K.mode)) setMode(h, "stay");
        h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      }
      p.playSound("random.orb");
      p.onScreenDisplay.setActionBar(`\u{1F3E0} \u041A\u043E\u0440\u043C\u0443\u0448\u043A\u0430 \u0441\u0442\u0430\u043B\u0430 \u0434\u043E\u043C\u043E\u043C \u0434\u043B\u044F ${horses.length} \u043B\u043E\u0448. \u041B\u043E\u0448\u0430\u0434\u0438 \u0441\u0430\u043C\u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u0441\u044F \u0441\u044E\u0434\u0430.`);
    } catch {
    }
    return;
  }
  if (b.typeId !== "hs:hitching_post") return;
  try {
    const horses = b.dimension.getEntities({ location: b.location, maxDistance: 5, families: ["horse"] }).filter((h2) => isTamed(h2) && !isRidden(h2));
    const h = horses[0];
    if (!h) {
      p.onScreenDisplay.setActionBar("\u{1F434} \u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0434\u043B\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u0438.");
      return;
    }
    setMode(h, "stay");
    h.setDynamicProperty(K.tether, `${b.location.x},${b.location.y + 1},${b.location.z}`);
    h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
    addCommand(h, "stay");
    p.playSound("mob.horse.leather");
    p.onScreenDisplay.setActionBar(`\u{1F434} ${entityName(h)} \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430 \u043A \u043F\u0435\u0440\u0435\u043A\u043B\u0430\u0434\u0438\u043D\u0435.`);
  } catch {
  }
}

// src/systems.ts
var GAIT_DRAIN = [0, 0.5, 0.9, 1.5];
function mountOf2(p) {
  try {
    const r = p.getComponent("minecraft:riding");
    return r && r.entityRidingOn;
  } catch {
    return void 0;
  }
}
function nearbyHorses(dim, loc, dist) {
  try {
    return dim.getEntities({ location: loc, maxDistance: dist, families: ["horse"] });
  } catch {
    return [];
  }
}
function isNight() {
  try {
    const t = world11.getTimeOfDay ? world11.getTimeOfDay() : 0;
    return t > 13e3 && t < 23e3;
  } catch {
    return false;
  }
}
function topSolid2(dim, x, y, z) {
  for (let dy = 14; dy >= -14; dy--) {
    try {
      const b = dim.getBlock({ x: Math.floor(x), y: Math.floor(y + dy), z: Math.floor(z) });
      if (!b) continue;
      if (b.isSolid && b.typeId !== "minecraft:water" && b.typeId !== "minecraft:lava") return Math.floor(y + dy) + 1;
    } catch {
    }
  }
  return Math.floor(y);
}
function applyHorseEffects(h, gait, stamina) {
  try {
    h.removeEffect("speed");
    h.removeEffect("slowness");
  } catch {
  }
  if (stamina <= 0 || gait <= 0) {
    if (stamina <= 0) {
      try {
        h.addEffect("slowness", 40, { amplifier: 1, showParticles: false });
      } catch {
      }
    }
    return;
  }
  const shoeId = h.getDynamicProperty(K.shoe);
  const shoe = shoeId ? SHOES[shoeId] : void 0;
  const amp = Math.min(3, gait - 1 + (shoe && shoe.amp >= 2 ? 1 : 0));
  try {
    h.addEffect("speed", 40, { amplifier: amp, showParticles: false });
  } catch {
  }
}
function treadPerks(h, rider) {
  const br = breedOfEntity(h.typeId);
  if (!br) return;
  const dim = h.dimension;
  const loc = h.location;
  try {
    switch (br.perk) {
      case "heal_rider":
        if (rider) rider.addEffect("regeneration", 40, { amplifier: 0, showParticles: false });
        if (Math.random() < 0.15) dim.spawnParticle("minecraft:villager_happy", loc);
        break;
      case "glide":
        if (rider) {
          rider.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });
          if (speedHorizontal(h) > 0.2) rider.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });
        }
        break;
      case "fire": {
        if (rider) rider.addEffect("fire_resistance", 60, { amplifier: 0, showParticles: false });
        if (Math.random() < 0.2) dim.spawnParticle("minecraft:basic_flame_particle", loc);
        try {
          const below = dim.getBlock({ x: Math.floor(loc.x), y: Math.floor(loc.y - 0.5), z: Math.floor(loc.z) });
          if (below && (below.typeId === "minecraft:lava" || below.typeId === "minecraft:flowing_lava")) {
            const v = h.getVelocity();
            h.teleport({ x: loc.x + v.x * 0.05, y: loc.y + 0.12, z: loc.z + v.z * 0.05 });
          }
        } catch {
        }
        break;
      }
      case "night":
        if (isNight()) {
          try {
            h.addEffect("speed", 40, { amplifier: 1, showParticles: false });
          } catch {
          }
        }
        break;
      case "shimmer":
        if (Math.random() < 0.1) dim.spawnParticle("minecraft:villager_happy", loc);
        break;
      default:
        break;
    }
  } catch {
  }
}
function applySaddleAndLamp(h, rider, br) {
  if (br && br.mythical) questEvent(rider, "mythic");
  try {
    const inv = h.getComponent("minecraft:inventory");
    const saddleId = inv?.container?.getItem?.(0)?.typeId;
    if (saddleId === "hs:saddle_race") {
      rider.addEffect("speed", 40, { amplifier: 1, showParticles: false });
    } else if (saddleId === "hs:saddle_battle") {
      rider.addEffect("resistance", 40, { amplifier: 0, showParticles: false });
    }
  } catch {
  }
  if (h.getDynamicProperty(K.lamp) === true) {
    const night = isNight();
    if (night) {
      try {
        rider.addEffect("night_vision", 80, { amplifier: 0, showParticles: false });
      } catch {
      }
    }
    if (Math.random() < 0.2) {
      try {
        h.dimension.spawnParticle("minecraft:basic_flame_particle", { x: h.location.x, y: h.location.y + 1.9, z: h.location.z });
      } catch {
      }
    }
  }
}
function tickRiders() {
  for (const p of world11.getAllPlayers()) {
    const h = mountOf2(p);
    if (!h || !isHorseEntity(h)) continue;
    assignTrait(h);
    let gait = Math.max(0, Math.min(3, Math.round(getNum(h, K.gait, 1))));
    let st = getNum(h, K.stamina, 100);
    const trait = traitOf(h).id;
    const moving = speedHorizontal(h) > 0.08;
    const br = breedOfEntity(h.typeId);
    const mood = moodOf(h);
    if (moving && gait > 0) {
      let drain = GAIT_DRAIN[gait];
      if (trait === "fast") drain *= 1.2;
      if (trait === "calm") drain *= 0.9;
      if (mood === "inspired") drain *= 0.9;
      if (mood === "sad") drain *= 1.15;
      if (br && br.perk === "tolt" && gait === 1) drain *= 0.6;
      st -= drain;
    } else {
      let regen = 1.6 * (br && br.perk === "mountain" ? 1.2 : 1);
      if (weatherOf(h.dimension) !== "clear") regen *= 0.65;
      if (isCold(h)) regen *= 0.5;
      if (mood === "inspired") regen *= 1.1;
      st += regen;
    }
    st = Math.max(0, Math.min(100, st));
    setNum(h, K.stamina, st);
    if (st <= 0) gait = 0;
    applyHorseEffects(h, gait, st);
    if (!hasWintershoe(h) && (!br || br.perk !== "fire") && isWinterAt(h)) {
      try {
        h.addEffect("slowness", 40, { amplifier: 0, showParticles: false });
      } catch {
      }
    }
    if ((mood === "tired" || mood === "sad") && (moving || gait > 0)) {
      try {
        h.addEffect("slowness", 40, { amplifier: mood === "sad" ? 1 : 0, showParticles: false });
      } catch {
      }
    } else if (mood === "inspired" && !moving && Math.random() < 0.05) {
      try {
        h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
      } catch {
      }
    }
    treadPerks(h, p);
    applySaddleAndLamp(h, p, br);
    const ownerId = h.getDynamicProperty(K.owner);
    if (isTamed(h) && ownerId && ownerId !== p.id) {
      if (strangerWarnTick(h.id)) {
        try {
          p.onScreenDisplay.setActionBar(`\u{1F434} ${entityName(h)} \u043D\u0435 \u0441\u043B\u0443\u0448\u0430\u0435\u0442\u0441\u044F \u0447\u0443\u0436\u043E\u0433\u043E: \u044D\u0442\u043E \u043B\u043E\u0448\u0430\u0434\u044C \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430.`);
        } catch {
        }
      }
      try {
        h.removeEffect("speed");
        h.addEffect("slowness", 20, { amplifier: 1, showParticles: false });
      } catch {
      }
    } else if (isTamed(h) && ownerId === p.id && Math.random() < 0.04) {
      try {
        h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
      } catch {
      }
    }
    recordRide(p, br);
    recordTamedBreed(p, br?.id);
    syncHorseVisuals(h);
    try {
      const raw = h.getDynamicProperty(K.armorEnch);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        for (const e of list) {
          if (e.id === "protection" || e.id === "projectile_protection" || e.id === "blast_protection") {
            p.addEffect("resistance", 40, { amplifier: Math.max(0, Math.min(1, Number(e.lvl) - 1)), showParticles: false });
          } else if (e.id === "fire_protection") {
            p.addEffect("fire_resistance", 40, { amplifier: 0, showParticles: false });
          } else if (e.id === "feather_falling") {
            p.addEffect("slow_falling", 40, { amplifier: 0, showParticles: false });
          }
        }
      }
    } catch {
    }
    try {
      p.onScreenDisplay.setActionBar(`\u{1F40E} ${GAIT_NAMES[gait]}  \xA7f${bar(st, 100, 8)} \xA77\u0412\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u044C`);
    } catch {
    }
  }
}
function tickLasso() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world11.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_lassoed"] });
    } catch {
      list = [];
    }
    for (const e of list) {
      const pid = e.getDynamicProperty(K.lassoBy);
      const p = pid ? world11.getAllPlayers().find((pl) => pl.id === pid) : void 0;
      if (!p) {
        e.removeTag("hs_lassoed");
        try {
          e.setDynamicProperty(K.lassoBy, void 0);
        } catch {
        }
        continue;
      }
      try {
        const dx = e.location.x - p.location.x;
        const dz = e.location.z - p.location.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist > 22) {
          e.removeTag("hs_lassoed");
          continue;
        }
        if (dist > 2.2) {
          e.teleport({ x: p.location.x + dx / dist * 1.8, y: p.location.y, z: p.location.z + dz / dist * 1.8 });
          e.clearVelocity();
        }
      } catch {
      }
    }
  }
}
function tickDowned() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world11.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_downed"] });
    } catch {
      list = [];
    }
    for (const h of list) {
      const until = getNum(h, K.downed, 0);
      if (Date.now() > until) {
        h.removeTag("hs_downed");
        if (h.getDynamicProperty(K.infected) === true) {
          const loc = h.location;
          const orig = h.getDynamicProperty(K.orig);
          const trust = getNum(h, K.trust, 1);
          const nameTag = h.nameTag;
          try {
            const zh = dim.spawnEntity("minecraft:zombie_horse", loc);
            if (orig) zh.setDynamicProperty(K.orig, orig);
            zh.setDynamicProperty(K.infected, true);
            zh.setDynamicProperty(K.tamed, false);
            setNum(zh, K.trust, trust);
            if (nameTag) zh.nameTag = nameTag;
            dim.spawnParticle("minecraft:villager_happy", loc);
            dim.playSound("mob.zombie.infect", loc);
          } catch {
          }
          try {
            h.applyDamage(1e3);
          } catch {
          }
        } else {
          try {
            h.applyDamage(1e3);
          } catch {
          }
        }
        continue;
      }
      try {
        if (Math.random() < 0.5) dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
        const left = Math.ceil((until - Date.now()) / 1e3);
        for (const p of world11.getAllPlayers()) {
          if (p.dimension.id !== h.dimension.id) continue;
          const dx = p.location.x - h.location.x;
          const dz = p.location.z - h.location.z;
          if (dx * dx + dz * dz < 100) p.onScreenDisplay.setActionBar(`\u2B50 ${entityName(h)} \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430: ${left} \u0441. \u041F\u043E\u043A\u043E\u0440\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u043F\u0430\u0441\u0442\u0438!`);
        }
      } catch {
      }
    }
  }
}
function tickZombies() {
  for (const p of world11.getAllPlayers()) {
    const dim = p.dimension;
    let mobs = [];
    try {
      mobs = dim.getEntities({ location: p.location, maxDistance: 24, families: ["monster"] });
    } catch {
      continue;
    }
    let handled = 0;
    for (const z of mobs) {
      if (!ZOMBIE_TYPES.includes(z.typeId)) continue;
      if (handled++ >= 8) break;
      if (Math.random() > 0.45) continue;
      let horses = [];
      try {
        horses = dim.getEntities({ location: z.location, maxDistance: 9, families: ["horse"] });
      } catch {
        continue;
      }
      if (horses.length === 0) continue;
      const h = horses[0];
      if (h.hasTag("hs_downed")) continue;
      try {
        h.applyDamage(2, { cause: "entityAttack", damagingEntity: z });
        const br = breedOfEntity(h.typeId);
        if (br && br.perk === "fire") continue;
        dim.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x, y: h.location.y + 1, z: h.location.z });
      } catch {
      }
    }
  }
}
function tickCare() {
  const done = /* @__PURE__ */ new Set();
  for (const p of world11.getAllPlayers()) {
    const dim = p.dimension;
    const horses = nearbyHorses(dim, p.location, 36);
    for (const h of horses) {
      if (isBaby(h)) continue;
      if (done.has(h.id)) continue;
      done.add(h.id);
      assignTrait(h);
      syncHorseVisuals(h);
      if (isCold(h)) {
        try {
          h.addEffect("slowness", 120, { amplifier: 0, showParticles: false });
        } catch {
        }
        if (cachedFind(h, "warm", WARM_BLOCKS, 4)) {
          const w = getNum(h, K.warm, 0) + 1;
          setNum(h, K.warm, w);
          if (w >= 3) cureCold(h, "warm");
        } else if (getNum(h, K.warm, 0) > 0) {
          setNum(h, K.warm, 0);
        }
      } else if (getNum(h, K.warm, 0) !== 0) {
        setNum(h, K.warm, 0);
      }
      const br = breedOfEntity(h.typeId);
      try {
        const rawEnch = h.getDynamicProperty(K.armorEnch);
        const enchList = rawEnch ? JSON.parse(rawEnch) : [];
        if (Array.isArray(enchList)) {
          for (const e of enchList) {
            if (e.id === "protection" || e.id === "projectile_protection" || e.id === "blast_protection") {
              h.addEffect("resistance", 120, { amplifier: Math.max(0, Math.min(1, Number(e.lvl) - 1)), showParticles: false });
            } else if (e.id === "fire_protection") {
              h.addEffect("fire_resistance", 120, { amplifier: 0, showParticles: false });
            } else if (e.id === "feather_falling") {
              h.addEffect("slow_falling", 120, { amplifier: 0, showParticles: false });
            }
          }
        }
      } catch {
      }
      const home = h.getDynamicProperty(K.home);
      if (home && isTamed(h) && !isRidden(h) && !h.hasTag("hs_downed")) {
        const hp = home.split(",").map(Number);
        if (hp.length === 3 && hp.every((n) => !Number.isNaN(n))) {
          const dx = hp[0] + 0.5 - h.location.x;
          const dz = hp[2] + 0.5 - h.location.z;
          const d = Math.sqrt(dx * dx + dz * dz);
          if (d > 9) {
            try {
              h.teleport({ x: h.location.x + dx / d * 1.2, y: h.location.y, z: h.location.z + dz / d * 1.2 });
            } catch {
            }
          }
        }
      }
      let thirst = getNum(h, K.thirst, 100);
      const nearWater = !!cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 3);
      if (nearWater) thirst = Math.min(100, thirst + 25);
      else thirst = Math.max(0, thirst - 2);
      setNum(h, K.thirst, thirst);
      if (thirst < 20) {
        try {
          h.addEffect("slowness", 80, { amplifier: 0, showParticles: false });
        } catch {
        }
      }
      if (cachedFind(h, "trough", ["hs:feed_trough"], 3)) {
        try {
          const hp = h.getComponent("minecraft:health");
          if (hp && hp.currentValue < hp.effectiveMax) hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + 2));
          setNum(h, K.stamina, Math.min(100, getNum(h, K.stamina, 100) + 10));
        } catch {
        }
      }
      if (cachedFind(h, "salt", ["hs:salt_lick"], 4)) {
        setNum(h, K.stamina, Math.min(100, getNum(h, K.stamina, 100) + 8));
      }
      const tether = h.getDynamicProperty(K.tether);
      if (tether) {
        if (isRidden(h)) {
          h.setDynamicProperty(K.tether, void 0);
        } else {
          const parts = tether.split(",").map(Number);
          if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
            const dx = h.location.x - parts[0];
            const dz = h.location.z - parts[2];
            const d = Math.sqrt(dx * dx + dz * dz);
            if (d > 6) {
              try {
                h.teleport({ x: parts[0] + dx / d * 3, y: parts[1], z: parts[2] + dz / d * 3 });
              } catch {
              }
            }
          }
        }
      }
      if (!br) continue;
    }
  }
}
function tickCarts() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world11.getDimension(dimName);
    let pulling = [];
    try {
      pulling = dim.getEntities({ tags: ["hs_pulling"] });
    } catch {
      continue;
    }
    for (const h of pulling) {
      const pullId = h.getDynamicProperty("hs:pull");
      if (!pullId) {
        h.removeTag("hs_pulling");
        continue;
      }
      let cart;
      try {
        cart = world11.getEntity(pullId);
      } catch {
        cart = void 0;
      }
      if (!cart || cart.dimension.id !== dim.id) {
        h.removeTag("hs_pulling");
        try {
          h.setDynamicProperty("hs:pull", void 0);
        } catch {
        }
        continue;
      }
      try {
        const rot = h.getRotation().y * (Math.PI / 180);
        const bx = h.location.x - Math.sin(rot) * 2.6;
        const bz = h.location.z + Math.cos(rot) * 2.6;
        cart.teleport({ x: bx, y: h.location.y, z: bz }, { rotation: { x: 0, y: h.getRotation().y } });
        if (cart.typeId === "hs:plow" && speedHorizontal(h) > 0.1) {
          for (let k = 1; k <= 2; k++) {
            const fx = h.location.x - Math.sin(rot) * k;
            const fz = h.location.z + Math.cos(rot) * k;
            const bp = { x: Math.floor(fx), y: Math.floor(h.location.y), z: Math.floor(fz) };
            const b = dim.getBlock(bp);
            if (b && (b.typeId === "minecraft:grass_block" || b.typeId === "minecraft:dirt" || b.typeId === "minecraft:grass_path" || b.typeId === "minecraft:dirt_with_roots")) {
              dim.setBlockType(bp, "minecraft:farmland");
              const above = dim.getBlock({ x: bp.x, y: bp.y + 1, z: bp.z });
              if (above && above.typeId !== "minecraft:air") dim.setBlockType({ x: bp.x, y: bp.y + 1, z: bp.z }, "minecraft:air");
            }
          }
        }
      } catch {
      }
    }
  }
}
function tickTraders() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world11.getDimension(dimName);
    let traders = [];
    try {
      traders = dim.getEntities({ type: "hs:trader" });
    } catch {
      traders = [];
    }
    for (const tr of traders) {
      let near = [];
      try {
        near = dim.getEntities({ location: tr.location, maxDistance: 48, families: ["horse"] });
      } catch {
        near = [];
      }
      const lot = near.filter((h) => h.getDynamicProperty(K.trader) === tr.id);
      if (lot.length < 2 && Date.now() - getNum(tr, "hs:lot_t", 0) > 8e3) {
        setNum(tr, "hs:lot_t", Date.now());
        const pool = BREEDS.filter((b) => !b.mythical);
        const need = 2 + Math.floor(Math.random() * 2) - lot.length;
        for (let i2 = 0; i2 < need; i2++) {
          const br = pool[Math.floor(Math.random() * pool.length)];
          const idx = lot.length + i2;
          const loc = { x: tr.location.x + (idx - 1) * 2 + 1.5, y: tr.location.y, z: tr.location.z + 2 };
          try {
            const h = dim.spawnEntity(`hs:${br.id}`, loc);
            try {
              h.triggerEvent("hs:spawn_adult");
            } catch {
            }
            assignTrait(h);
            setNum(h, K.trust, 1 + Math.round(Math.random() * 20) / 10);
            setMood(h, "calm");
            h.setDynamicProperty(K.trader, tr.id);
            h.addTag("hs_lead");
            lot.push(h);
          } catch (e) {
            logError("traderLot", e);
          }
        }
      }
      let rot = 0;
      try {
        rot = tr.getRotation().y * Math.PI / 180;
      } catch {
        rot = 0;
      }
      const fx = -Math.sin(rot);
      const fz = Math.cos(rot);
      const rx = -fz;
      const rz = fx;
      let i = 0;
      for (const h of lot) {
        i++;
        const side = i % 2 === 0 ? 1 : -1;
        const back = 1.7 + (i > 2 ? 1.3 : 0);
        const tx = tr.location.x - fx * back + rx * side * 1.35;
        const tz = tr.location.z - fz * back + rz * side * 1.35;
        try {
          const dx = tx - h.location.x;
          const dz = tz - h.location.z;
          const d = Math.sqrt(dx * dx + dz * dz);
          if (d > 0.7) {
            const s = Math.min(0.24, d);
            h.teleport({ x: h.location.x + dx / d * s, y: h.location.y, z: h.location.z + dz / d * s });
          }
        } catch {
        }
      }
    }
    let leads = [];
    try {
      leads = dim.getEntities({ tags: ["hs_lead"] });
    } catch {
      leads = [];
    }
    for (const h of leads) {
      const tid = h.getDynamicProperty(K.trader);
      let tr;
      try {
        tr = tid ? world11.getEntity(tid) : void 0;
      } catch {
        tr = void 0;
      }
      if (!tr || !tr.dimension || tr.dimension.id !== dim.id) {
        try {
          h.removeTag("hs_lead");
          h.setDynamicProperty(K.trader, void 0);
        } catch {
        }
      }
    }
  }
}
function trySpawnHerd() {
  for (const p of world11.getAllPlayers()) {
    if (Math.random() > 0.12) continue;
    const dim = p.dimension;
    const existing = nearbyHorses(dim, p.location, 48).filter((h) => !isTamed(h));
    if (existing.length >= 10) continue;
    const pool = BREEDS.filter((b) => !b.mythical);
    const br = pool[Math.floor(Math.random() * pool.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 20 + Math.random() * 12;
    const x = p.location.x + Math.cos(angle) * dist;
    const z = p.location.z + Math.sin(angle) * dist;
    const y = topSolid2(dim, x, p.location.y + 2, z);
    const count = 1 + Math.floor(Math.random() * 3);
    let leaderId;
    for (let i = 0; i < count; i++) {
      try {
        const e = dim.spawnEntity(`hs:${br.id}`, { x: x + (Math.random() - 0.5) * 5, y, z: z + (Math.random() - 0.5) * 5 });
        assignTrait(e);
        if (i === 0) {
          leaderId = e.id;
          try {
            e.nameTag = "\u0412\u043E\u0436\u0430\u043A";
          } catch {
          }
        } else if (leaderId) {
          e.setDynamicProperty(K.herdLeader, leaderId);
          try {
            e.addTag("hs_herd");
          } catch {
          }
        }
      } catch (e) {
        logError("spawnHerd", e);
      }
    }
    if (leaderId && Math.random() < 0.6) {
      try {
        const foal = dim.spawnEntity(`hs:${br.id}`, { x, y, z });
        try {
          foal.triggerEvent("minecraft:entity_born");
        } catch {
        }
        foal.setDynamicProperty(K.mother, leaderId);
        foal.setDynamicProperty(K.herdLeader, leaderId);
        try {
          foal.addTag("hs_herd");
        } catch {
        }
      } catch (e) {
        logError("spawnFoal", e);
      }
    }
  }
}
function onHurt(ev) {
  const h = ev.hurtEntity;
  if (!isHorseEntity(h)) return;
  assignTrait(h);
  const dmg = ev.damageSource;
  const attacker = dmg?.damagingEntity;
  if (attacker && traitOf(h).id === "shy" && !isTamed(h) && !h.hasTag("hs_downed") && Math.random() < 0.7) {
    panic(h, attacker.location);
  }
  if (attacker && attacker.typeId === "minecraft:player") {
    recordHit(h, attacker.id);
  }
  const cause = String(dmg?.cause ?? "").toLowerCase();
  if (cause === "fall" || cause === "falldamage" || cause === "fall_damage") {
    setNum(h, K.fellAt, Date.now());
  }
  if (attacker && attacker.typeId === "minecraft:player" && isTamed(h)) {
    const cur = bondOf(h);
    setNum(h, K.trust, Math.max(0, cur - 0.5));
    try {
      const p = attacker;
      if (p.onScreenDisplay && Math.floor(cur) > Math.floor(bondOf(h))) {
        p.onScreenDisplay.setActionBar(`\u{1F494} \u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u0441\u043D\u0438\u0437\u0438\u043B\u043E\u0441\u044C: ${bondStars(bondLevel(h))}`);
      }
    } catch {
    }
  }
}
function onDie(ev) {
  const dead = ev.deadEntity;
  if (!isHorseEntity(dead)) return;
  if (dead.hasTag("hs_downed")) return;
  if (isBaby(dead)) return;
  if (!isTamed(dead)) return;
  const src = ev.damageSource;
  const killer = src?.damagingEntity;
  const byZombie = !!killer && ZOMBIE_TYPES.includes(killer.typeId);
  try {
    const loc = dead.location;
    const dim = dead.dimension;
    const repl = dim.spawnEntity(dead.typeId, loc);
    try {
      repl.triggerEvent("hs:spawn_tame_adult");
    } catch {
    }
    markTamed(repl);
    repl.setDynamicProperty(K.tamed, true);
    const keys = [K.trust, K.trait, K.parents, K.shoe, K.shoeDura, K.orig, K.mode];
    for (const key of keys) {
      const v = dead.getDynamicProperty(key);
      if (v !== void 0) {
        try {
          repl.setDynamicProperty(key, v);
        } catch {
        }
      }
    }
    if (dead.nameTag) repl.nameTag = dead.nameTag;
    if (byZombie) {
      repl.setDynamicProperty(K.infected, true);
      if (!repl.getDynamicProperty(K.orig)) {
        repl.setDynamicProperty(K.orig, dead.typeId);
      }
    }
    setNum(repl, K.downed, Date.now() + 6e4);
    repl.addTag("hs_downed");
    try {
      const hp = repl.getComponent("minecraft:health");
      if (hp) hp.setCurrentValue(1);
      repl.addEffect("slowness", 200, { amplifier: 10, showParticles: false });
    } catch {
    }
    dim.spawnParticle("minecraft:villager_happy", { x: loc.x, y: loc.y + 1.2, z: loc.z });
    dim.playSound("mob.horse.death", loc);
  } catch {
  }
}
function tickFollow() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world11.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_follow"] });
    } catch {
      continue;
    }
    for (const h of list) {
      if (h.hasTag("hs_downed") || isBaby(h)) continue;
      const mode = h.getDynamicProperty(K.mode);
      if (mode !== "follow" || !isTamed(h)) {
        h.removeTag("hs_follow");
        continue;
      }
      if (isRidden(h)) continue;
      const ownerId = h.getDynamicProperty(K.owner);
      if (!ownerId) continue;
      let owner;
      try {
        owner = world11.getEntity(ownerId);
      } catch {
        owner = void 0;
      }
      if (!owner || owner.dimension.id !== dim.id) continue;
      const dx = owner.location.x - h.location.x;
      const dz = owner.location.z - h.location.z;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > 5 && d < 40) {
        try {
          h.teleport({ x: h.location.x + dx / d * 0.7, y: owner.location.y > h.location.y + 1.2 ? owner.location.y : h.location.y, z: h.location.z + dz / d * 0.7 });
        } catch {
        }
      }
    }
  }
}
function tickShoes() {
  for (const p of world11.getAllPlayers()) {
    const h = mountOf2(p);
    if (!h || !isHorseEntity(h)) continue;
    const shoeId = h.getDynamicProperty(K.shoe);
    if (!shoeId || !SHOES[shoeId]) continue;
    if (speedHorizontal(h) > 0.15) {
      let dura = getNum(h, K.shoeDura, SHOES[shoeId].durability);
      dura -= 1;
      if (dura <= 0) {
        h.setDynamicProperty(K.shoe, void 0);
        h.setDynamicProperty(K.shoeDura, void 0);
        try {
          p.onScreenDisplay.setActionBar("\u{1F528} \u041F\u043E\u0434\u043A\u043E\u0432\u0430 \u0438\u0437\u043D\u043E\u0441\u0438\u043B\u0430\u0441\u044C \u0438 \u0441\u043B\u043E\u043C\u0430\u043B\u0430\u0441\u044C!");
          p.playSound("random.break");
        } catch {
        }
      } else {
        setNum(h, K.shoeDura, dura);
      }
    }
  }
}
function startSystems() {
  initWeather();
  initChatCall();
  system6.runInterval(() => safeTick("tickRiders", tickRiders), 10);
  system6.runInterval(() => {
    safeTick("tickLasso", tickLasso);
    safeTick("tickDowned", tickDowned);
    safeTick("tickFollow", tickFollow);
    safeTick("tickShoes", tickShoes);
  }, 10);
  system6.runInterval(() => safeTick("tickFlight", tickFlight), 2);
  system6.runInterval(() => safeTick("tickCarts", tickCarts), 2);
  system6.runInterval(() => safeTick("tickFoalFlight", tickFoalFlight), 5);
  system6.runInterval(() => safeTick("tickBehavior", tickBehavior), 10);
  system6.runInterval(() => safeTick("tickHerd", tickHerd), 60);
  system6.runInterval(() => safeTick("tickTraders", tickTraders), 10);
  system6.runInterval(() => safeTick("tickZombies", tickZombies), 20);
  system6.runInterval(() => {
    safeTick("tickCare", tickCare);
    safeTick("trySpawnHerd", trySpawnHerd);
  }, 100);
  system6.runInterval(() => safeTick("tickQuests", tickQuests), 20);
  system6.runInterval(() => safeTick("tickCrops", tickCrops), 100);
  system6.runInterval(() => safeTick("tickStructures", tickStructures), 200);
}
function showBondChange(p, h, oldLevel) {
  const lvl = bondLevel(h);
  if (lvl !== oldLevel) {
    const txt = lvl > oldLevel ? `\u{1F496} \u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u0432\u044B\u0440\u043E\u0441\u043B\u043E: ${bondStars(lvl)}` : `\u{1F494} \u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u0443\u043F\u0430\u043B\u043E: ${bondStars(lvl)}`;
    try {
      p.onScreenDisplay.setActionBar(txt);
    } catch {
    }
  }
}

// src/items.ts
var BREEDING_FOODS = /* @__PURE__ */ new Set(["hs:oat_mash", "minecraft:golden_carrot", "hs:sugar_cube", "hs:sweet_carrot", "hs:grain_mix"]);
function consumeHeld(player, itemStack) {
  try {
    const inv = player.getComponent("minecraft:inventory")?.container;
    const idx = player.selectedSlotIndex;
    const cur = inv?.getItem(idx);
    if (cur && cur.typeId === itemStack.typeId) {
      if (cur.amount > 1) {
        cur.amount -= 1;
        inv.setItem(idx, cur);
      } else {
        inv.setItem(idx, void 0);
      }
    }
  } catch {
  }
}
function favoriteOf(h) {
  const br = breedOfEntity(h.typeId);
  if (br) return br.favorite;
  return BREED_FOOD[h.typeId] ?? "minecraft:apple";
}
function tryBreed(player, h, itemId) {
  if (!BREEDING_FOODS.has(itemId)) return false;
  if (isBaby(h) || h.hasTag("hs_downed")) return false;
  if (!isTamed(h)) return false;
  const now = Date.now();
  const other = player.dimension.getEntities({ location: h.location, maxDistance: 6, families: ["horse"] }).find((e) => {
    if (e.id === h.id || isBaby(e) || !isTamed(e) || e.hasTag("hs_downed")) return false;
    if (e.typeId === "minecraft:mule" || e.typeId === "minecraft:donkey") return false;
    const t = getNum(e, "hs:bred_ready", 0);
    return now - t < 2e4 && now - t > 1e3;
  });
  if (other) {
    const a = breedOfEntity(other.typeId);
    const b = breedOfEntity(h.typeId);
    let childType = "minecraft:horse";
    if (a || b) {
      const pick = Math.random() < 0.5 ? a ?? b : b ?? a;
      if (pick) childType = `hs:${pick.id}`;
    }
    const loc = {
      x: (h.location.x + other.location.x) / 2,
      y: Math.max(h.location.y, other.location.y),
      z: (h.location.z + other.location.z) / 2
    };
    try {
      const baby = player.dimension.spawnEntity(childType, loc);
      try {
        baby.triggerEvent("minecraft:entity_born");
      } catch {
      }
      baby.setDynamicProperty(K.parents, `${entityName(other)} (${breedLabel(other)}) + ${entityName(h)} (${breedLabel(h)})`);
      try {
        baby.setDynamicProperty(K.mother, other.id);
      } catch (e) {
        logError("setMother", e);
      }
      assignTrait(baby);
      player.playSound("mob.horse.breath");
      player.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.3, z: loc.z });
      player.onScreenDisplay.setActionBar(`\u{1F434} \u0420\u043E\u0434\u0438\u043B\u0441\u044F \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043E\u043A: ${breedLabel(baby)}!`);
      grant(player, "breeder");
    } catch {
    }
    other.setDynamicProperty("hs:bred_ready", void 0);
    h.setDynamicProperty("hs:bred_ready", void 0);
    return true;
  }
  h.setDynamicProperty("hs:bred_ready", Date.now());
  player.onScreenDisplay.setActionBar("\u{1F49E} \u041B\u043E\u0448\u0430\u0434\u044C \u0433\u043E\u0442\u043E\u0432\u0430 \u043A \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043A\u0443 \u2014 \u043F\u043E\u043A\u043E\u0440\u043C\u0438 \u0442\u0430\u043A \u0436\u0435 \u0432\u0442\u043E\u0440\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C \u0440\u044F\u0434\u043E\u043C.");
  return false;
}
function feedHorse(player, h, itemStack) {
  const id = itemStack.typeId;
  const downed = h.hasTag("hs_downed");
  if (downed) {
    if (!FOODS[id] && id !== "minecraft:golden_apple") {
      player.onScreenDisplay.setActionBar("\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430 \u2014 \u043F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451 \u0435\u0434\u043E\u0439 \u0438\u043B\u0438 \u0437\u043E\u043B\u043E\u0442\u044B\u043C \u044F\u0431\u043B\u043E\u043A\u043E\u043C!");
      return true;
    }
    try {
      const hp = h.getComponent("minecraft:health");
      if (hp) hp.setCurrentValue(Math.max(1, hp.effectiveMax / 2));
      h.removeTag("hs_downed");
      h.setDynamicProperty(K.downed, void 0);
      h.setDynamicProperty(K.infected, void 0);
      h.removeEffect("slowness");
      h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      player.playSound("mob.horse.ambient");
      player.onScreenDisplay.setActionBar(`\u{1F496} ${entityName(h)} \u0432\u0441\u0442\u0430\u043B\u0430! \u0416\u0438\u0437\u043D\u0438 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u043D\u0430\u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443.`);
      questEvent(player, "save");
      consumeHeld(player, itemStack);
    } catch {
    }
    return true;
  }
  if (h.typeId === "minecraft:zombie_horse" && (id === "minecraft:golden_apple" || id === "hs:oat_mash")) {
    try {
      const orig = h.getDynamicProperty(K.orig) ?? "minecraft:horse";
      const loc = h.location;
      const nameTag = h.nameTag;
      const trust = getNum(h, K.trust, 1);
      const cured = h.dimension.spawnEntity(orig, loc);
      try {
        cured.triggerEvent("hs:spawn_tame_adult");
      } catch {
      }
      markTamed(cured);
      cured.setDynamicProperty(K.tamed, true);
      setNum(cured, K.trust, trust);
      if (nameTag) cured.nameTag = nameTag;
      h.remove();
      consumeHeld(player, itemStack);
      player.dimension.spawnParticle("minecraft:villager_happy", { x: loc.x, y: loc.y + 1.2, z: loc.z });
      player.playSound("mob.horse.ambient");
      player.onScreenDisplay.setActionBar(`\u2728 \u0417\u043E\u043C\u0431\u0438-\u043B\u043E\u0448\u0430\u0434\u044C \u0438\u0441\u0446\u0435\u043B\u0435\u043D\u0430: ${breedLabel(cured)}!`);
    } catch {
    }
    return true;
  }
  if (id === "hs:herb_bundle" && isCold(h)) {
    try {
      cureCold(h, "herb");
      player.playSound("mob.horse.eat");
      player.onScreenDisplay.setActionBar(`\u{1F33F} ${entityName(h)} \u0432\u044B\u043B\u0435\u0447\u0438\u043B\u0430\u0441\u044C \u043F\u0443\u0447\u043A\u043E\u043C \u0442\u0440\u0430\u0432!`);
      consumeHeld(player, itemStack);
    } catch {
    }
    return true;
  }
  const food = FOODS[id];
  if (!food) return false;
  if (tryBreed(player, h, id)) {
    consumeHeld(player, itemStack);
    return true;
  }
  try {
    const hp = h.getComponent("minecraft:health");
    if (hp && hp.currentValue < hp.effectiveMax) hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + food.heal));
    setNum(h, K.stamina, Math.min(100, getNum(h, K.stamina, 100) + (food.stamina ?? 15)));
    setNum(h, K.thirst, Math.min(100, getNum(h, K.thirst, 100) + (food.thirst ?? 6)));
    if (isBaby(h)) {
      setNum(h, K.foalFed, getNum(h, K.foalFed, 0) + 1);
    }
    h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
    player.playSound("mob.horse.eat");
    consumeHeld(player, itemStack);
    questEvent(player, "feed");
    if (isTamed(h)) {
      recordTamedBreed(player, breedOfEntity(h.typeId)?.id);
      const fav = favoriteOf(h);
      const oldLevel = bondLevel(h);
      let gain = fav === id ? food.bond * 2 : food.bond;
      if (fav === id) recordFavorite(h, player.id);
      const fellAt = getNum(h, K.fellAt, 0);
      if (fellAt > 0 && Date.now() - fellAt < 6e4) {
        recordSaved(h, player.id);
        setNum(h, K.fellAt, 0);
        gain += 1.5;
        player.onScreenDisplay.setActionBar(`\u{1F496} ${entityName(h)} \u0437\u0430\u043F\u043E\u043C\u043D\u0438\u043B\u0430 \u0441\u043F\u0430\u0441\u0435\u043D\u0438\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F! \u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u0432\u044B\u0440\u043E\u0441\u043B\u043E.`);
      }
      setNum(h, K.trust, Math.min(5, bondOf(h) + gain));
      if (!h.getDynamicProperty(K.owner)) h.setDynamicProperty(K.owner, player.id);
      showBondChange(player, h, oldLevel);
    } else {
      setNum(h, K.trust, Math.min(4.9, bondOf(h) + food.bond * (favoriteOf(h) === id ? 2 : 1) * 0.6));
      player.onScreenDisplay.setActionBar(`\u{1F434} ${breedLabel(h)} \u043F\u0440\u0438\u0432\u044B\u043A\u0430\u0435\u0442 \u043A \u0442\u0435\u0431\u0435: ${bondStars(bondLevel(h))} (\u0441\u0430\u0434\u0438\u0441\u044C \u0432\u0435\u0440\u0445\u043E\u043C, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0440\u0443\u0447\u0438\u0442\u044C)`);
    }
  } catch {
  }
  return true;
}
function onInteractEntity(ev) {
  const player = ev.player;
  const target = ev.target;
  if (!player || !target) return;
  try {
    if (target.typeId === "hs:trader") {
      if (!player.isSneaking) system7.run(() => openTraderMenu(player));
      return;
    }
    if (target.typeId === "hs:farrier") {
      if (!player.isSneaking) system7.run(() => openFarrierMenu(player));
      return;
    }
    if (target.typeId === "hs:cart") {
      if (!player.isSneaking) system7.run(() => openCartMenu(player, target));
      return;
    }
    if (!isHorseEntity(target)) return;
    assignTrait(target);
    if (player.isSneaking) {
      system7.run(() => openHorseMenu(player, target));
      return;
    }
    const held = ev.itemStack;
    if (held) {
      if (String(held.typeId).startsWith("hs:veltrap_")) {
        equipVeltrap(player, target, held.typeId, () => consumeHeld(player, held));
        return;
      }
      feedHorse(player, target, held);
    }
  } catch {
  }
}
function releaseLasso(player) {
  let released = false;
  try {
    const list = player.dimension.getEntities({ tags: ["hs_lassoed"] });
    for (const e of list) {
      if (e.getDynamicProperty(K.lassoBy) === player.id) {
        e.removeTag("hs_lassoed");
        e.setDynamicProperty(K.lassoBy, void 0);
        released = true;
      }
    }
  } catch {
  }
  if (released) {
    player.playSound("random.bow");
    player.onScreenDisplay.setActionBar("\u{1FAA2} \u041B\u0430\u0441\u0441\u043E \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u043E.");
  }
  return released;
}
function useLasso(player) {
  if (releaseLasso(player)) return;
  let hits = [];
  try {
    hits = player.getEntitiesFromViewDirection({ maxDistance: 14 });
  } catch {
    hits = [];
  }
  for (const hit of hits) {
    const e = hit.entity;
    if (!e || LASSO_DENY.has(e.typeId)) continue;
    if (HORSE_TYPES.has(e.typeId)) return;
    if (!LASSO_ALLOW.includes(e.typeId)) continue;
    try {
      e.addTag("hs_lassoed");
      e.setDynamicProperty(K.lassoBy, player.id);
      if (ZOMBIE_TYPES.includes(e.typeId)) questEvent(player, "zombie");
      player.playSound("random.bow");
      player.onScreenDisplay.setActionBar("\u{1FAA2} \u041F\u043E\u0439\u043C\u0430\u043D\u043E! \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u043B\u0430\u0441\u0441\u043E \u0441\u043D\u043E\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C.");
    } catch {
    }
    return;
  }
  player.onScreenDisplay.setActionBar("\u{1FAA2} \u0426\u0435\u043B\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 (\u0438\u043B\u0438 \u0435\u0451 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u043E\u0439\u043C\u0430\u0442\u044C).");
  player.playSound("random.bow");
}
function cycleGait(player, h) {
  const g = (Math.round(getNum(h, K.gait, 1)) + 1) % 4;
  setNum(h, K.gait, g);
  player.playSound("random.click");
  player.onScreenDisplay.setActionBar(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[g]}`);
}
function tryRam(player, h) {
  const br = breedOfEntity(h.typeId);
  const heavy = br && (br.perk === "ram" || br.id === "andalusian");
  if (!heavy) return;
  let list = [];
  try {
    list = h.dimension.getEntities({ location: h.location, maxDistance: 5 });
  } catch {
    return;
  }
  const rot = h.getRotation().y * (Math.PI / 180);
  const fx = -Math.sin(rot);
  const fz = Math.cos(rot);
  let hit = false;
  for (const e of list) {
    if (e.id === h.id || e.id === player.id) continue;
    if (HORSE_TYPES.has(e.typeId) || e.typeId === "hs:cart" || e.typeId === "hs:carriage" || e.typeId === "hs:plow") continue;
    const dx = e.location.x - h.location.x;
    const dz = e.location.z - h.location.z;
    const dot = dx * fx + dz * fz;
    if (dot < 0.5) continue;
    try {
      e.applyKnockback({ x: dx / Math.max(1, dot) * 1.6 + fx * 1.2, z: dz / Math.max(1, dot) * 1.6 + fz * 1.2 }, 0.5);
      e.applyDamage(6, { cause: "entityAttack", damagingEntity: player });
      hit = true;
    } catch {
    }
  }
  if (hit) {
    h.dimension.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x + fx * 1.5, y: h.location.y + 1, z: h.location.z + fz * 1.5 });
    player.playSound("mob.horse.attack");
  }
}
function useHorn(player) {
  const dim = player.dimension;
  let bound;
  try {
    bound = dim.getEntities({ location: player.location, maxDistance: 96, families: ["horse"] }).find((e) => {
      const br2 = breedOfEntity(e.typeId);
      return br2 && br2.mythical && isTamed(e);
    });
  } catch {
    bound = void 0;
  }
  if (bound) {
    try {
      const rot = player.getRotation().y * (Math.PI / 180);
      bound.teleport({ x: player.location.x - Math.sin(rot) * 3, y: player.location.y, z: player.location.z + Math.cos(rot) * 3 });
      dim.spawnParticle("minecraft:villager_happy", bound.location);
      player.playSound("raid.horn");
      player.onScreenDisplay.setActionBar(`\u2728 ${entityName(bound)} \u043F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u0420\u043E\u0433\u043E\u043C!`);
    } catch {
    }
    return;
  }
  const br = MYTHICAL_BREEDS[Math.floor(Math.random() * MYTHICAL_BREEDS.length)];
  try {
    const rot = player.getRotation().y * (Math.PI / 180);
    const loc = { x: player.location.x - Math.sin(rot) * 4, y: player.location.y, z: player.location.z + Math.cos(rot) * 4 };
    const e = dim.spawnEntity(`hs:${br.id}`, loc);
    assignTrait(e);
    markTamed(e);
    e.setDynamicProperty(K.tamed, true);
    e.setDynamicProperty(K.owner, player.id);
    setNum(e, K.trust, 3);
    dim.spawnParticle("minecraft:villager_happy", loc);
    player.playSound("raid.horn");
    player.onScreenDisplay.setActionBar(`\u2728 \u0420\u043E\u0433 \u043F\u0440\u0438\u0437\u0432\u0430\u043B: ${br.name.ru}!`);
  } catch {
  }
}
function useCart(player, itemId) {
  const entityId = itemId === "hs:cart" ? "hs:cart" : itemId === "hs:carriage" ? "hs:carriage" : "hs:plow";
  try {
    const loc = player.location;
    const cart = player.dimension.spawnEntity(entityId, { x: loc.x, y: loc.y, z: loc.z });
    const riding = player.getComponent("minecraft:riding");
    let horse = riding?.entityRidingOn;
    if (!horse || !isHorseEntity(horse)) {
      horse = player.dimension.getEntities({ location: loc, maxDistance: 8, families: ["horse"] }).find((h) => isTamed(h));
    }
    if (horse) {
      horse.setDynamicProperty("hs:pull", cart.id);
      try {
        horse.addTag("hs_pulling");
      } catch (e) {
        logError("cartTag", e);
      }
      player.onScreenDisplay.setActionBar(`\u{1F6DE} ${entityName(cart)} \u043F\u0440\u0438\u0446\u0435\u043F\u043B\u0435\u043D\u0430 \u043A \u043B\u043E\u0448\u0430\u0434\u0438.`);
      grant(player, "cart");
    } else {
      player.onScreenDisplay.setActionBar("\u{1F6DE} \u041F\u043E\u0432\u043E\u0437\u043A\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430. \u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u0441 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u044C\u044E \u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0441\u043D\u043E\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0446\u0435\u043F\u0438\u0442\u044C.");
    }
    player.playSound("block.wood.place");
  } catch {
  }
}
function onItemUse(ev) {
  const player = ev.source;
  const itemStack = ev.itemStack;
  if (!player || !itemStack) return;
  const id = itemStack.typeId;
  try {
    if (id === "hs:whip") {
      const riding = player.getComponent("minecraft:riding");
      const h = riding?.entityRidingOn;
      if (h && isHorseEntity(h)) {
        cycleGait(player, h);
        tryRam(player, h);
      } else {
        const near = player.dimension.getEntities({ location: player.location, maxDistance: 6, families: ["horse"] }).find((e) => isTamed(e));
        if (near) cycleGait(player, near);
        else player.onScreenDisplay.setActionBar("\u{1FAA2} \u0425\u043B\u044B\u0441\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u043B\u043E\u0448\u0430\u0434\u044C\u044E \u0432\u0435\u0440\u0445\u043E\u043C.");
      }
      return;
    }
    if (id === "hs:lasso") {
      useLasso(player);
      return;
    }
    if (id === "hs:mythic_horn") {
      useHorn(player);
      return;
    }
    if (id === "hs:horse_scroll") {
      system7.run(() => showScroll(player));
      return;
    }
    if (id === "hs:contract_book") {
      system7.run(() => openQuestMenu(player));
      return;
    }
    if (id === "hs:name_book") {
      system7.run(() => openNameBookMenu(player));
      return;
    }
    if (id === "hs:saddle_lamp") {
      const near = player.dimension.getEntities({ location: player.location, maxDistance: 8, families: ["horse"] }).find((e) => isTamed(e));
      if (near) {
        near.setDynamicProperty(K.lamp, true);
        syncHorseVisuals(near);
        consumeHeld(player, itemStack);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`\u{1F4A1} \u0424\u043E\u043D\u0430\u0440\u044C \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0441\u0435\u0434\u043B\u0435: ${entityName(near)}`);
      } else {
        player.onScreenDisplay.setActionBar("\u{1F4A1} \u041D\u0443\u0436\u043D\u0430 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u0430\u044F \u043B\u043E\u0448\u0430\u0434\u044C \u0440\u044F\u0434\u043E\u043C.");
      }
      return;
    }
    if (id === "hs:cart" || id === "hs:carriage" || id === "hs:plow") {
      useCart(player, id);
      consumeHeld(player, itemStack);
      return;
    }
  } catch (e) {
    logError("itemUse", e);
  }
}

// src/main.ts
var PREFIX = "hs";
system8.runTimeout(() => {
  world13.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.8.0 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
}, 40);
startSystems();
world13.afterEvents.itemUse.subscribe(safeHandler("itemUse", (ev) => onItemUse(ev)));
world13.afterEvents.playerInteractWithEntity.subscribe(
  safeHandler("playerInteractWithEntity", (ev) => onInteractEntity(ev))
);
world13.afterEvents.entityHurt.subscribe(safeHandler("entityHurt", (ev) => onHurt(ev)));
world13.afterEvents.entityDie.subscribe(safeHandler("entityDie", (ev) => onDie(ev)));
world13.afterEvents.playerBreakBlock.subscribe(safeHandler("playerBreakBlock", (ev) => onBreakBlock(ev)));
world13.afterEvents.playerInteractWithBlock.subscribe(
  safeHandler("playerInteractWithBlock", (ev) => onInteractBlock(ev))
);
system8.afterEvents.scriptEventReceive.subscribe(
  (event) => {
    try {
      if (event.id === `${PREFIX}:list`) {
        const list = BREEDS.map((b) => `${b.id} (${b.name.ru})${b.mythical ? " \u2728" : ""}`).join(", ");
        world13.sendMessage(`\xA76[${PREFIX}] \xA7r${list}`);
        return;
      }
      if (event.id === `${PREFIX}:breed`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const breed = getBreed(event.message.trim());
        if (!breed) {
          world13.sendMessage(`\xA7c[${PREFIX}] \u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043E\u0440\u043E\u0434\u044B: ${event.message}`);
          return;
        }
        const loc = player.location;
        player.dimension.spawnEntity(`hs:${breed.id}`, { x: loc.x + 2, y: loc.y, z: loc.z });
        world13.sendMessage(`\xA7a[${PREFIX}] \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043F\u043E\u0440\u043E\u0434\u0430: ${breed.name.ru}`);
        return;
      }
      if (event.id === `${PREFIX}:npc`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const npc = event.message.trim() === "farrier" ? "hs:farrier" : "hs:trader";
        const loc = player.location;
        player.dimension.spawnEntity(npc, { x: loc.x + 2, y: loc.y, z: loc.z });
        world13.sendMessage(`\xA7a[${PREFIX}] NPC \u043F\u0440\u0438\u0437\u0432\u0430\u043D: ${npc}`);
        return;
      }
      if (event.id === `${PREFIX}:diag`) {
        const player = event.sourceEntity;
        if (player && player.typeId === "minecraft:player") sendDiag(player);
        else world13.sendMessage(`\xA76[hs:diag] \xA7r\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u043E\u0448\u0438\u0431\u043A\u0438 \u043F\u0438\u0448\u0443\u0442\u0441\u044F \u0432 \u0436\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E (content log).`);
        return;
      }
      if (event.id === `${PREFIX}:call`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        onChatCall(player, String(event.message ?? ""));
        return;
      }
      if (event.id === `${PREFIX}:help`) {
        world13.sendMessage(
          "\xA76[hs] \xA7r/scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:call <\u043A\u043B\u0438\u0447\u043A\u0430>, hs:struct, hs:diag, hs:help"
        );
      }
      if (event.id === `${PREFIX}:struct`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const loc = player.location;
        try {
          world13.setDynamicProperty("hs:struct_cd", 0);
        } catch (e) {
          logError("struct", e);
        }
        world13.sendMessage(`\xA76[hs] \xA7r\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0440\u044F\u0434\u043E\u043C \u0441 (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})...`);
      }
    } catch (e) {
      logError("scriptEvent", e);
    }
  },
  { namespaces: [PREFIX] }
);
system8.runTimeout(() => {
  world13.sendMessage(
    "\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B. \u041F\u0435\u0433\u0430\u0441 \u0432\u0437\u043B\u0435\u0442\u0430\u0435\u0442 \u0441\u0430\u043C: \u0441\u044F\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432\u0432\u0435\u0440\u0445 (\u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u0440\u044B\u0436\u043E\u043A \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435). \u041A\u0440\u0438\u043A\u043D\u0438 \u043A\u043B\u0438\u0447\u043A\u0443 \u043B\u043E\u0448\u0430\u0434\u0438 \u0432 \u0447\u0430\u0442 \u0440\u044F\u0434\u043E\u043C \u2014 \u043E\u043D\u0430 \u043F\u0440\u0438\u0431\u0435\u0436\u0438\u0442. \u0412 1.8 \u043B\u043E\u0448\u0430\u0434\u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0438 \u043C\u043E\u0437\u0433: \u0440\u043E\u043B\u0438, \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u0438 \u043F\u0430\u043C\u044F\u0442\u044C (\u0441\u043C\u043E\u0442\u0440\u0438 \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435), \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0432\u043E\u0434\u0438\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u043D\u0430 \u043F\u043E\u0432\u043E\u0434\u043A\u0435, \u0430 \u0434\u0435\u0440\u0435\u0432\u0435\u043D\u0441\u043A\u0438\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B \u0437\u043E\u0432\u0451\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u043A \u0434\u043E\u043C\u0443."
  );
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvYWNoaWV2ZW1lbnRzLnRzIiwgIi4uLy4uLy4uL3NyYy9leHRyYXMudHMiLCAiLi4vLi4vLi4vc3JjL2ZsaWdodC50cyIsICIuLi8uLi8uLi9zcmMvZGlhZy50cyIsICIuLi8uLi8uLi9zcmMvYWkudHMiLCAiLi4vLi4vLi4vc3JjL2JlaGF2aW9yLnRzIiwgIi4uLy4uLy4uL3NyYy9zeXN0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdHJ1Y3R1cmVzLnRzIiwgIi4uLy4uLy4uL3NyYy93b3JsZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBNWVRISUNBTF9CUkVFRFMsIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBvbkl0ZW1Vc2UsIG9uSW50ZXJhY3RFbnRpdHkgfSBmcm9tIFwiLi9pdGVtc1wiO1xuaW1wb3J0IHsgc3RhcnRTeXN0ZW1zLCBvbkRpZSwgb25IdXJ0IH0gZnJvbSBcIi4vc3lzdGVtc1wiO1xuaW1wb3J0IHsgb25CcmVha0Jsb2NrLCBvbkludGVyYWN0QmxvY2sgfSBmcm9tIFwiLi93b3JsZFwiO1xuaW1wb3J0IHsgbG9nRXJyb3IsIHNhZmVIYW5kbGVyLCBzZW5kRGlhZyB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7IG9uQ2hhdENhbGwgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuXG5jb25zdCBQUkVGSVggPSBcImhzXCI7XG5cbnN5c3RlbS5ydW5UaW1lb3V0KCgpID0+IHtcbiAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDBBN3JcdTA0M0NcdTA0M0VcdTA0MzQgdjEuOC4wIFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRC4gXHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0OiAke0JSRUVEUy5sZW5ndGh9IChcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0NDU6ICR7TVlUSElDQUxfQlJFRURTLmxlbmd0aH0pLmApO1xufSwgNDApO1xuXG5zdGFydFN5c3RlbXMoKTtcblxud29ybGQuYWZ0ZXJFdmVudHMuaXRlbVVzZS5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJpdGVtVXNlXCIsIChldjogYW55KSA9PiBvbkl0ZW1Vc2UoZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckludGVyYWN0V2l0aEVudGl0eS5zdWJzY3JpYmUoXG4gIHNhZmVIYW5kbGVyKFwicGxheWVySW50ZXJhY3RXaXRoRW50aXR5XCIsIChldjogYW55KSA9PiBvbkludGVyYWN0RW50aXR5KGV2KSksXG4pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlIdXJ0LnN1YnNjcmliZShzYWZlSGFuZGxlcihcImVudGl0eUh1cnRcIiwgKGV2OiBhbnkpID0+IG9uSHVydChldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMuZW50aXR5RGllLnN1YnNjcmliZShzYWZlSGFuZGxlcihcImVudGl0eURpZVwiLCAoZXY6IGFueSkgPT4gb25EaWUoZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckJyZWFrQmxvY2suc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwicGxheWVyQnJlYWtCbG9ja1wiLCAoZXY6IGFueSkgPT4gb25CcmVha0Jsb2NrKGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5wbGF5ZXJJbnRlcmFjdFdpdGhCbG9jay5zdWJzY3JpYmUoXG4gIHNhZmVIYW5kbGVyKFwicGxheWVySW50ZXJhY3RXaXRoQmxvY2tcIiwgKGV2OiBhbnkpID0+IG9uSW50ZXJhY3RCbG9jayhldikpLFxuKTtcblxuc3lzdGVtLmFmdGVyRXZlbnRzLnNjcmlwdEV2ZW50UmVjZWl2ZS5zdWJzY3JpYmUoXG4gIChldmVudDogYW55KSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpsaXN0YCkge1xuICAgICAgICBjb25zdCBsaXN0ID0gQlJFRURTLm1hcCgoYikgPT4gYCR7Yi5pZH0gKCR7Yi5uYW1lLnJ1fSkke2IubXl0aGljYWwgPyBcIiBcdTI3MjhcIiA6IFwiXCJ9YCkuam9pbihcIiwgXCIpO1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Nlske1BSRUZJWH1dIFx1MDBBN3Ike2xpc3R9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpicmVlZGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBjb25zdCBicmVlZCA9IGdldEJyZWVkKGV2ZW50Lm1lc3NhZ2UudHJpbSgpKTtcbiAgICAgICAgaWYgKCFicmVlZCkge1xuICAgICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdjWyR7UFJFRklYfV0gXHUwNDFEXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEI6ICR7ZXZlbnQubWVzc2FnZX1gKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke2JyZWVkLmlkfWAsIHsgeDogbG9jLnggKyAyLCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdhWyR7UFJFRklYfV0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHticmVlZC5uYW1lLnJ1fWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06bnBjYCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IG5wYyA9IGV2ZW50Lm1lc3NhZ2UudHJpbSgpID09PSBcImZhcnJpZXJcIiA/IFwiaHM6ZmFycmllclwiIDogXCJoczp0cmFkZXJcIjtcbiAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KG5wYywgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBOUEMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEOiAke25wY31gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmRpYWdgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKHBsYXllciAmJiBwbGF5ZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgc2VuZERpYWcocGxheWVyKTtcbiAgICAgICAgZWxzZSB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3NltoczpkaWFnXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0MzhcdTA0NDhcdTA0NDNcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzNlx1MDQ0M1x1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQiBcdTA0NDFcdTA0M0VcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzhcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0UgKGNvbnRlbnQgbG9nKS5gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmNhbGxgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgICAgb25DaGF0Q2FsbChwbGF5ZXIsIFN0cmluZyhldmVudC5tZXNzYWdlID8/IFwiXCIpKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmhlbHBgKSB7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKFxuICAgICAgICAgIFwiXHUwMEE3Nltoc10gXHUwMEE3ci9zY3JpcHRldmVudCBoczpsaXN0LCBoczpicmVlZCA8aWQ+LCBoczpucGMgdHJhZGVyfGZhcnJpZXIsIGhzOmNhbGwgPFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMD4sIGhzOnN0cnVjdCwgaHM6ZGlhZywgaHM6aGVscFwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OnN0cnVjdGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgKHdvcmxkIGFzIGFueSkuc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6c3RydWN0X2NkXCIsIDApO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgbG9nRXJyb3IoXCJzdHJ1Y3RcIiwgZSk7XG4gICAgICAgIH1cbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbaHNdIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0MzhcdTA0NDFcdTA0M0EgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzggXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQ0MSAoJHtNYXRoLmZsb29yKGxvYy54KX0sICR7TWF0aC5mbG9vcihsb2MueSl9LCAke01hdGguZmxvb3IobG9jLnopfSkuLi5gKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcInNjcmlwdEV2ZW50XCIsIGUpO1xuICAgIH1cbiAgfSxcbiAgeyBuYW1lc3BhY2VzOiBbUFJFRklYXSB9LFxuKTtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShcbiAgICBcIlx1MDBBNzdbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzggXHUwNDNEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUyMDE0IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDIuIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcdTA0MzVcdTA0NDIgXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwLCBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQyIFx1MDQzQ1x1MDQzRVx1MDQzMVx1MDQzRVx1MDQzMiwgXHUwNDIwXHUwNDNFXHUwNDMzIFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ1MVx1MDQ0MiBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0NDUgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDNFXHUwNDMyLiBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzQgXHUwNDM4IFx1MDQyOFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQSBcdTA0MzRcdTA0MzBcdTA0NEVcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCLiBcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDEgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzMFx1MDQzQzogXHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSAoXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0VcdTA0M0EgXHUwNDMyIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzNFx1MDQ0M1x1MDQ0NVx1MDQzNSkuIFx1MDQxQVx1MDQ0MFx1MDQzOFx1MDQzQVx1MDQzRFx1MDQzOCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzMiBcdTA0NDdcdTA0MzBcdTA0NDIgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MjAxNCBcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMxXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDQyLiBcdTA0MTIgMS44IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0NDdcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNDXHUwNDNFXHUwNDM3XHUwNDMzOiBcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzgsIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzggXHUwNDNGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDRDIChcdTA0NDFcdTA0M0NcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDMyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzNSksIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0M0FcdTA0MzUsIFx1MDQzMCBcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCIFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzQSBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0NDMuXCIsXG4gICk7XG59LCAxMDApO1xuIiwgIntcbiAgXCJicmVlZHNcIjogW1xuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcmFiaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBcmFiaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMiwgMjZdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45XSxcbiAgICAgIFwic2NhbGVcIjogMC45NixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC43LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJhcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwibWFuZXV2ZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMS4yLCBcInZhbFwiOiAwLjk1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJha2hhbF90ZWtlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQ1XHUwNDMwXHUwNDNCXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBa2hhbC1UZWtlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMCwgMjRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wMixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC40NSxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3VnYXJfY3ViZVwiLFxuICAgICAgXCJwZXJrXCI6IFwic2hpbW1lclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDQsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS45IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJmcmllc2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyNFx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiRnJpZXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzMwLCAzNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC41NSwgMC43NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDgsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzQsIDZdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOnN3ZWV0X2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZGFya19yZXNpc3RcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMTIsIFwidmFsXCI6IDAuNDIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInNoaXJlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsIFwiZW5cIjogXCJTaGlyZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDYsIDUyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTEsIDAuMTVdLFxuICAgICAgXCJqdW1wXCI6IFswLjQsIDAuNTJdLFxuICAgICAgXCJzY2FsZVwiOiAxLjI0LFxuICAgICAgXCJzbG90c1wiOiAyNyxcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJicmVhZFwiLFxuICAgICAgXCJwZXJrXCI6IFwicmFtXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDIsIFwic2F0XCI6IDAuOTUsIFwidmFsXCI6IDAuNjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImNseWRlc2RhbGVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NDFcdTA0MzRcdTA0MzVcdTA0MzlcdTA0M0JcIiwgXCJlblwiOiBcIkNseWRlc2RhbGVcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzQwLCA0NF0sXG4gICAgICBcInNwZWVkXCI6IFswLjEzLCAwLjE3XSxcbiAgICAgIFwianVtcFwiOiBbMC40MiwgMC41NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMTgsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAxLjM1LCBcInZhbFwiOiAxLjI1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJtdXN0YW5nXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIFwiZW5cIjogXCJNdXN0YW5nXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNywgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC43NSxcbiAgICAgIFwidGFtZVwiOiBbNSwgOF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6b2F0X3NoZWFmXCIsXG4gICAgICBcInBlcmtcIjogXCJwbGFpbnNcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAwLjY1LCBcInZhbFwiOiAxLjA1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcHBhbG9vc2FcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgXCJlblwiOiBcIkFwcGFsb29zYVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjQsIDI4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjUsIDAuMzFdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuOTVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzIsIDRdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImNhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYWdpbGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjoge1xuICAgICAgICBcImh1ZVwiOiAwLjA4LFxuICAgICAgICBcInNhdFwiOiAwLjIyLFxuICAgICAgICBcInZhbFwiOiAyLjYsXG4gICAgICAgIFwicGF0dGVyblwiOiBcInNwb3RzXCIsXG4gICAgICAgIFwiZGVuc2l0eVwiOiAwLjE2LFxuICAgICAgICBcInNwb3RcIjogeyBcImh1ZVwiOiAwLjA3LCBcInNhdFwiOiAwLjQsIFwidmFsXCI6IDAuMjggfVxuICAgICAgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFuZGFsdXNpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFuZGFsdXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA0LFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfbWFzaFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYnJhdmVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDcsIFwidmFsXCI6IDEuNywgXCJwYXR0ZXJuXCI6IFwiZGFwcGxlXCIsIFwiZGVuc2l0eVwiOiAwLjM0IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpY2VsYW5kaWNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkljZWxhbmRpY1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjRdLFxuICAgICAgXCJqdW1wXCI6IFswLjUsIDAuNjVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjksXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjQsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOmNsb3ZlclwiLFxuICAgICAgXCJwZXJrXCI6IFwidG9sdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuOSwgXCJ2YWxcIjogMS43NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaGFmbGluZ2VyXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsIFwiZW5cIjogXCJIYWZsaW5nZXJcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjE4LCAwLjIyXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMC45MixcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwic3VnYXJcIixcbiAgICAgIFwicGVya1wiOiBcIm1vdW50YWluXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDA1LCBcInNhdFwiOiAxLjYsIFwidmFsXCI6IDEuMzUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInVuaWNvcm5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcIiwgXCJlblwiOiBcIlVuaWNvcm5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCAzOF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC43NSwgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiaGVhbF9yaWRlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjAzLCBcInZhbFwiOiAzLjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBlZ2FzdXNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcIiwgXCJlblwiOiBcIlBlZ2FzdXNcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI4LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC44NSwgMS4wNV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZ2xpZGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wOCwgXCJ2YWxcIjogMi40IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpbmZlcm5hbFwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcIiwgXCJlblwiOiBcIkluZmVybmFsIFN0ZWVkXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszNCwgNDBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAwLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiZmlyZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMywgXCJzYXRcIjogMS40LCBcInZhbFwiOiAwLjU1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJwaGFudG9tX3N0ZWVkXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcImVuXCI6IFwiTW9vbmxpdCBQaGFudG9tXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNiwgMC4zMl0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuOSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwibmlnaHRcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuNiwgXCJzYXRcIjogMC41LCBcInZhbFwiOiAxLjMgfVxuICAgIH1cbiAgXVxufVxuIiwgImltcG9ydCBkYXRhIGZyb20gXCIuL2JyZWVkcy5qc29uXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJlZWQge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiB7IHJ1OiBzdHJpbmc7IGVuOiBzdHJpbmcgfTtcbiAgaGVhbHRoOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzcGVlZDogW251bWJlciwgbnVtYmVyXTtcbiAganVtcDogW251bWJlciwgbnVtYmVyXTtcbiAgc2NhbGU6IG51bWJlcjtcbiAgc2xvdHM6IG51bWJlcjtcbiAgd2F0ZXI6IG51bWJlcjtcbiAgdGFtZTogW251bWJlciwgbnVtYmVyXTtcbiAgZmF2b3JpdGU6IHN0cmluZztcbiAgcGVyazogc3RyaW5nO1xuICBteXRoaWNhbDogYm9vbGVhbjtcbiAgY29hdDogUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG59XG5cbmV4cG9ydCBjb25zdCBOQU1FU1BBQ0UgPSBcImhzXCI7XG5cbmV4cG9ydCBjb25zdCBCUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBkYXRhLmJyZWVkcyBhcyB1bmtub3duIGFzIEJyZWVkW107XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZEVudGl0eUlkKGJyZWVkOiBCcmVlZCk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtOQU1FU1BBQ0V9OiR7YnJlZWQuaWR9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJyZWVkKGlkOiBzdHJpbmcpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRPZkVudGl0eSh0eXBlSWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgaWYgKCF0eXBlSWQuc3RhcnRzV2l0aChgJHtOQU1FU1BBQ0V9OmApKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gZ2V0QnJlZWQodHlwZUlkLnNsaWNlKE5BTUVTUEFDRS5sZW5ndGggKyAxKSk7XG59XG5cbmV4cG9ydCBjb25zdCBNWVRISUNBTF9CUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBCUkVFRFMuZmlsdGVyKChiKSA9PiBiLm15dGhpY2FsKTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuSG9yc2VNZW51LCBvcGVuVHJhZGVyTWVudSwgb3BlbkZhcnJpZXJNZW51LCBzaG93U2Nyb2xsIH0gZnJvbSBcIi4vdWlcIjtcbmltcG9ydCB7IHNob3dCb25kQ2hhbmdlIH0gZnJvbSBcIi4vc3lzdGVtc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RFdmVudCB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgb3Blbk5hbWVCb29rTWVudSwgb3BlbkNhcnRNZW51LCBlcXVpcFZlbHRyYXAsIHN5bmNIb3JzZVZpc3VhbHMgfSBmcm9tIFwiLi9leHRyYXNcIjtcbmltcG9ydCB7IGdyYW50LCByZWNvcmRUYW1lZEJyZWVkIH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7IGN1cmVDb2xkLCBpc0NvbGQgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuaW1wb3J0ICogYXMgQUkgZnJvbSBcIi4vYWlcIjtcblxuY29uc3QgQlJFRURJTkdfRk9PRFMgPSBuZXcgU2V0KFtcImhzOm9hdF9tYXNoXCIsIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgXCJoczpzdWdhcl9jdWJlXCIsIFwiaHM6c3dlZXRfY2Fycm90XCIsIFwiaHM6Z3JhaW5fbWl4XCJdKTtcblxuZnVuY3Rpb24gY29uc3VtZUhlbGQocGxheWVyOiBhbnksIGl0ZW1TdGFjazogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52ID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgY29uc3QgY3VyID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgaWYgKGN1ciAmJiBjdXIudHlwZUlkID09PSBpdGVtU3RhY2sudHlwZUlkKSB7XG4gICAgICBpZiAoY3VyLmFtb3VudCA+IDEpIHtcbiAgICAgICAgY3VyLmFtb3VudCAtPSAxO1xuICAgICAgICBpbnYuc2V0SXRlbShpZHgsIGN1cik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpbnYuc2V0SXRlbShpZHgsIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBmYXZvcml0ZU9mKGg6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGlmIChicikgcmV0dXJuIGJyLmZhdm9yaXRlO1xuICByZXR1cm4gUy5CUkVFRF9GT09EW2gudHlwZUlkXSA/PyBcIm1pbmVjcmFmdDphcHBsZVwiO1xufVxuXG5mdW5jdGlvbiB0cnlCcmVlZChwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICBpZiAoIUJSRUVESU5HX0ZPT0RTLmhhcyhpdGVtSWQpKSByZXR1cm4gZmFsc2U7XG4gIGlmIChTLmlzQmFieShoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIVMuaXNUYW1lZChoKSkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBvdGhlciA9IHBsYXllci5kaW1lbnNpb25cbiAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgIC5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIGlmIChlLmlkID09PSBoLmlkIHx8IFMuaXNCYWJ5KGUpIHx8ICFTLmlzVGFtZWQoZSkgfHwgZS5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybiBmYWxzZTtcbiAgICAgIGlmIChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bXVsZVwiIHx8IGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkb25rZXlcIikgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgdCA9IFMuZ2V0TnVtKGUsIFwiaHM6YnJlZF9yZWFkeVwiLCAwKTtcbiAgICAgIHJldHVybiBub3cgLSB0IDwgMjAwMDAgJiYgbm93IC0gdCA+IDEwMDA7XG4gICAgfSk7XG4gIGlmIChvdGhlcikge1xuICAgIC8vIHZhbmlsbGEtc3R5bGUgNTAvNTAgYnJlZWQgaW5oZXJpdGFuY2Ugd2l0aG91dCBoeWJyaWRzXG4gICAgY29uc3QgYSA9IGJyZWVkT2ZFbnRpdHkob3RoZXIudHlwZUlkKTtcbiAgICBjb25zdCBiID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgbGV0IGNoaWxkVHlwZSA9IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgaWYgKGEgfHwgYikge1xuICAgICAgY29uc3QgcGljayA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyBhID8/IGIgOiBiID8/IGE7XG4gICAgICBpZiAocGljaykgY2hpbGRUeXBlID0gYGhzOiR7cGljay5pZH1gO1xuICAgIH1cbiAgICBjb25zdCBsb2MgPSB7XG4gICAgICB4OiAoaC5sb2NhdGlvbi54ICsgb3RoZXIubG9jYXRpb24ueCkgLyAyLFxuICAgICAgeTogTWF0aC5tYXgoaC5sb2NhdGlvbi55LCBvdGhlci5sb2NhdGlvbi55KSxcbiAgICAgIHo6IChoLmxvY2F0aW9uLnogKyBvdGhlci5sb2NhdGlvbi56KSAvIDIsXG4gICAgfTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYmFieSA9IHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoY2hpbGRUeXBlLCBsb2MpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgYmFieS50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBiYWJ5LnNldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cywgYCR7Uy5lbnRpdHlOYW1lKG90aGVyKX0gKCR7Uy5icmVlZExhYmVsKG90aGVyKX0pICsgJHtTLmVudGl0eU5hbWUoaCl9ICgke1MuYnJlZWRMYWJlbChoKX0pYCk7XG4gICAgICAvLyBGb2FscyBmb2xsb3cgdGhlaXIgbW90aGVyICh0aGUgaG9yc2UgdGhhdCB3YXMgZmVkIGZpcnN0IC8gc2Vjb25kKS5cbiAgICAgIHRyeSB7XG4gICAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIG90aGVyLmlkKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzZXRNb3RoZXJcIiwgZSk7XG4gICAgICB9XG4gICAgICBTLmFzc2lnblRyYWl0KGJhYnkpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5icmVhdGhcIik7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjMsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MjBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBOiAke1MuYnJlZWRMYWJlbChiYWJ5KX0hYCk7XG4gICAgICBncmFudChwbGF5ZXIsIFwiYnJlZWRlclwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBvdGhlci5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIHVuZGVmaW5lZCk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIHVuZGVmaW5lZCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIERhdGUubm93KCkpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REM5RSBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzQSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0NDMgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0NDJcdTA0MzBcdTA0M0EgXHUwNDM2XHUwNDM1IFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiKTtcbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBmZWVkSG9yc2UocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgaWQgPSBpdGVtU3RhY2sudHlwZUlkO1xuICBjb25zdCBkb3duZWQgPSBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKTtcbiAgaWYgKGRvd25lZCkge1xuICAgIGlmICghUy5GT09EU1tpZF0gJiYgaWQgIT09IFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiKSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MkI1MCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDM1XHUwNDUxIFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQzOSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDRCXHUwNDNDIFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQyFcIik7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhwOiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgICBpZiAoaHApIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1heCgxLCBocC5lZmZlY3RpdmVNYXggLyAyKSk7XG4gICAgICBoLnJlbW92ZVRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5kb3duZWQsIHVuZGVmaW5lZCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHVuZGVmaW5lZCk7XG4gICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk2ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzAhIFx1MDQxNlx1MDQzOFx1MDQzN1x1MDQzRFx1MDQzOCBcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDNEXHUwNDMwXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDNEXHUwNDQzLmApO1xuICAgICAgcXVlc3RFdmVudChwbGF5ZXIsIFwic2F2ZVwiKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICAvLyBjdXJlIHpvbWJpZSBob3JzZVxuICBpZiAoaC50eXBlSWQgPT09IFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiICYmIChpZCA9PT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIgfHwgaWQgPT09IFwiaHM6b2F0X21hc2hcIikpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgb3JpZyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIm1pbmVjcmFmdDpob3JzZVwiO1xuICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgIGNvbnN0IG5hbWVUYWcgPSBoLm5hbWVUYWc7XG4gICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICBjb25zdCBjdXJlZCA9IGguZGltZW5zaW9uLnNwYXduRW50aXR5KG9yaWcsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBjdXJlZC50cmlnZ2VyRXZlbnQoXCJoczpzcGF3bl90YW1lX2FkdWx0XCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgUy5tYXJrVGFtZWQoY3VyZWQpO1xuICAgICAgY3VyZWQuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICBTLnNldE51bShjdXJlZCwgUy5LLnRydXN0LCB0cnVzdCk7XG4gICAgICBpZiAobmFtZVRhZykgY3VyZWQubmFtZVRhZyA9IG5hbWVUYWc7XG4gICAgICBoLnJlbW92ZSgpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4yLCB6OiBsb2MueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzhcdTA0NDFcdTA0NDZcdTA0MzVcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7Uy5icmVlZExhYmVsKGN1cmVkKX0hYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgLy8gSGVyYnMgY3VyZSBhIGNvbGQgYXQgb25jZS5cbiAgaWYgKGlkID09PSBcImhzOmhlcmJfYnVuZGxlXCIgJiYgaXNDb2xkKGgpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGN1cmVDb2xkKGgsIFwiaGVyYlwiKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuZWF0XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REYzRiAke1MuZW50aXR5TmFtZShoKX0gXHUwNDMyXHUwNDRCXHUwNDNCXHUwNDM1XHUwNDQ3XHUwNDM4XHUwNDNCXHUwNDMwXHUwNDQxXHUwNDRDIFx1MDQzRlx1MDQ0M1x1MDQ0N1x1MDQzQVx1MDQzRVx1MDQzQyBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzIhYCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgY29uc3QgZm9vZCA9IFMuRk9PRFNbaWRdO1xuICBpZiAoIWZvb2QpIHJldHVybiBmYWxzZTtcbiAgLy8gYnJlZWRpbmcgKHRhbWVkIGFkdWx0cylcbiAgaWYgKHRyeUJyZWVkKHBsYXllciwgaCwgaWQpKSB7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyBmb29kLmhlYWwpKTtcbiAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIChmb29kLnN0YW1pbmEgPz8gMTUpKSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApICsgKGZvb2QudGhpcnN0ID8/IDYpKSk7XG4gICAgaWYgKFMuaXNCYWJ5KGgpKSB7XG4gICAgICBTLnNldE51bShoLCBTLksuZm9hbEZlZCwgUy5nZXROdW0oaCwgUy5LLmZvYWxGZWQsIDApICsgMSk7XG4gICAgfVxuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuZWF0XCIpO1xuICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJmZWVkXCIpO1xuICAgIGlmIChTLmlzVGFtZWQoaCkpIHtcbiAgICAgIHJlY29yZFRhbWVkQnJlZWQocGxheWVyLCBicmVlZE9mRW50aXR5KGgudHlwZUlkKT8uaWQpO1xuICAgICAgY29uc3QgZmF2ID0gZmF2b3JpdGVPZihoKTtcbiAgICAgIGNvbnN0IG9sZExldmVsID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICBsZXQgZ2FpbiA9IGZhdiA9PT0gaWQgPyBmb29kLmJvbmQgKiAyIDogZm9vZC5ib25kO1xuICAgICAgLy8gdjEuOCBtZW1vcnk6IGEgZmF2b3VyaXRlIHRyZWF0IGlzIHJlbWVtYmVyZWQgYW5kIGNsZWFycyBhIGdydWRnZSBhdCBvbmNlLlxuICAgICAgaWYgKGZhdiA9PT0gaWQpIEFJLnJlY29yZEZhdm9yaXRlKGgsIHBsYXllci5pZCk7XG4gICAgICAvLyBTYXZpbmcgYSBob3JzZSB3aXRoaW4gNjAgc2Vjb25kcyBhZnRlciBhIGZhbGwgZ2l2ZXMgYSBiaWcsIGxhc3RpbmcgYm9vc3QuXG4gICAgICBjb25zdCBmZWxsQXQgPSBTLmdldE51bShoLCBTLksuZmVsbEF0LCAwKTtcbiAgICAgIGlmIChmZWxsQXQgPiAwICYmIERhdGUubm93KCkgLSBmZWxsQXQgPCA2MDAwMCkge1xuICAgICAgICBBSS5yZWNvcmRTYXZlZChoLCBwbGF5ZXIuaWQpO1xuICAgICAgICBTLnNldE51bShoLCBTLksuZmVsbEF0LCAwKTtcbiAgICAgICAgZ2FpbiArPSAxLjU7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzRVx1MDQzQ1x1MDQzRFx1MDQzOFx1MDQzQlx1MDQzMCBcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1IFx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiEgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQzMlx1MDQ0Qlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzRS5gKTtcbiAgICAgIH1cbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5taW4oNSwgUy5ib25kT2YoaCkgKyBnYWluKSk7XG4gICAgICBpZiAoIWguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgIHNob3dCb25kQ2hhbmdlKHBsYXllciwgaCwgb2xkTGV2ZWwpO1xuICAgIH0gZWxzZSB7XG4gICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDQuOSwgUy5ib25kT2YoaCkgKyBmb29kLmJvbmQgKiAoZmF2b3JpdGVPZihoKSA9PT0gaWQgPyAyIDogMSkgKiAwLjYpKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmJyZWVkTGFiZWwoaCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQ0Qlx1MDQzQVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0EgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDM1OiAke1MuYm9uZFN0YXJzKFMuYm9uZExldmVsKGgpKX0gKFx1MDQ0MVx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzhcdTA0NDJcdTA0NEMpYCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSW50ZXJhY3RFbnRpdHkoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXIgPSBldi5wbGF5ZXI7XG4gIGNvbnN0IHRhcmdldCA9IGV2LnRhcmdldDtcbiAgaWYgKCFwbGF5ZXIgfHwgIXRhcmdldCkgcmV0dXJuO1xuICB0cnkge1xuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOnRyYWRlclwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5UcmFkZXJNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczpmYXJyaWVyXCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkZhcnJpZXJNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczpjYXJ0XCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkNhcnRNZW51KHBsYXllciwgdGFyZ2V0KSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghUy5pc0hvcnNlRW50aXR5KHRhcmdldCkpIHJldHVybjtcbiAgICBTLmFzc2lnblRyYWl0KHRhcmdldCk7XG4gICAgaWYgKHBsYXllci5pc1NuZWFraW5nKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5Ib3JzZU1lbnUocGxheWVyLCB0YXJnZXQpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaGVsZCA9IGV2Lml0ZW1TdGFjaztcbiAgICBpZiAoaGVsZCkge1xuICAgICAgaWYgKFN0cmluZyhoZWxkLnR5cGVJZCkuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSB7XG4gICAgICAgIGVxdWlwVmVsdHJhcChwbGF5ZXIsIHRhcmdldCwgaGVsZC50eXBlSWQsICgpID0+IGNvbnN1bWVIZWxkKHBsYXllciwgaGVsZCkpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBmZWVkSG9yc2UocGxheWVyLCB0YXJnZXQsIGhlbGQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcmVsZWFzZUxhc3NvKHBsYXllcjogYW55KTogYm9vbGVhbiB7XG4gIGxldCByZWxlYXNlZCA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbGFzc29lZFwiXSB9KTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5KSA9PT0gcGxheWVyLmlkKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHVuZGVmaW5lZCk7XG4gICAgICAgIHJlbGVhc2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChyZWxlYXNlZCkge1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0UuXCIpO1xuICB9XG4gIHJldHVybiByZWxlYXNlZDtcbn1cblxuZnVuY3Rpb24gdXNlTGFzc28ocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgaWYgKHJlbGVhc2VMYXNzbyhwbGF5ZXIpKSByZXR1cm47XG4gIGxldCBoaXRzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhpdHMgPSBwbGF5ZXIuZ2V0RW50aXRpZXNGcm9tVmlld0RpcmVjdGlvbih7IG1heERpc3RhbmNlOiAxNCB9KTtcbiAgfSBjYXRjaCB7XG4gICAgaGl0cyA9IFtdO1xuICB9XG4gIGZvciAoY29uc3QgaGl0IG9mIGhpdHMpIHtcbiAgICBjb25zdCBlID0gaGl0LmVudGl0eTtcbiAgICBpZiAoIWUgfHwgUy5MQVNTT19ERU5ZLmhhcyhlLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgIGlmIChTLkhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCkpIHJldHVybjtcbiAgICBpZiAoIVMuTEFTU09fQUxMT1cuaW5jbHVkZXMoZS50eXBlSWQpKSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgZS5hZGRUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHBsYXllci5pZCk7XG4gICAgICBpZiAoUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoZS50eXBlSWQpKSBxdWVzdEV2ZW50KHBsYXllciwgXCJ6b21iaWVcIik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQxRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzRSEgXHUwNDE4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0VcdTA0NDJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MjZcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNEXHUwNDM1IFx1MDQzRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzNVx1MDQzRFx1MDQzMCAoXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzVcdTA0M0JcdTA0NENcdTA0MzdcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDQyXHUwNDRDKS5cIik7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xufVxuXG5mdW5jdGlvbiBjeWNsZUdhaXQocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBnID0gKE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSArIDEpICUgNDtcbiAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIGcpO1xuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ119YCk7XG59XG5cbmZ1bmN0aW9uIHRyeVJhbShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGhlYXZ5ID0gYnIgJiYgKGJyLnBlcmsgPT09IFwicmFtXCIgfHwgYnIuaWQgPT09IFwiYW5kYWx1c2lhblwiKTtcbiAgaWYgKCFoZWF2eSkgcmV0dXJuO1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gaC5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUgfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCByb3QgPSBoLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgY29uc3QgZnggPSAtTWF0aC5zaW4ocm90KTtcbiAgY29uc3QgZnogPSBNYXRoLmNvcyhyb3QpO1xuICBsZXQgaGl0ID0gZmFsc2U7XG4gIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgaWYgKGUuaWQgPT09IGguaWQgfHwgZS5pZCA9PT0gcGxheWVyLmlkKSBjb250aW51ZTtcbiAgICBpZiAoUy5IT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpIHx8IGUudHlwZUlkID09PSBcImhzOmNhcnRcIiB8fCBlLnR5cGVJZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGUudHlwZUlkID09PSBcImhzOnBsb3dcIikgY29udGludWU7XG4gICAgY29uc3QgZHggPSBlLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgY29uc3QgZG90ID0gZHggKiBmeCArIGR6ICogZno7XG4gICAgaWYgKGRvdCA8IDAuNSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGUuYXBwbHlLbm9ja2JhY2soeyB4OiAoZHggLyBNYXRoLm1heCgxLCBkb3QpKSAqIDEuNiArIGZ4ICogMS4yLCB6OiAoZHogLyBNYXRoLm1heCgxLCBkb3QpKSAqIDEuNiArIGZ6ICogMS4yIH0sIDAuNSk7XG4gICAgICBlLmFwcGx5RGFtYWdlKDYsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiBwbGF5ZXIgfSk7XG4gICAgICBoaXQgPSB0cnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGlmIChoaXQpIHtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmNyaXRpY2FsX2hpdF9lbWl0dGVyXCIsIHsgeDogaC5sb2NhdGlvbi54ICsgZnggKiAxLjUsIHk6IGgubG9jYXRpb24ueSArIDEsIHo6IGgubG9jYXRpb24ueiArIGZ6ICogMS41IH0pO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYXR0YWNrXCIpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHVzZUhvcm4ocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGltID0gcGxheWVyLmRpbWVuc2lvbjtcbiAgbGV0IGJvdW5kOiBhbnkgfCB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgYm91bmQgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOTYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG4gICAgICByZXR1cm4gYnIgJiYgYnIubXl0aGljYWwgJiYgUy5pc1RhbWVkKGUpO1xuICAgIH0pO1xuICB9IGNhdGNoIHtcbiAgICBib3VuZCA9IHVuZGVmaW5lZDtcbiAgfVxuICBpZiAoYm91bmQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgcm90ID0gcGxheWVyLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICAgIGJvdW5kLnRlbGVwb3J0KHsgeDogcGxheWVyLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogMywgeTogcGxheWVyLmxvY2F0aW9uLnksIHo6IHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDMgfSk7XG4gICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBib3VuZC5sb2NhdGlvbik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFpZC5ob3JuXCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCAke1MuZW50aXR5TmFtZShib3VuZCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0MjBcdTA0M0VcdTA0MzNcdTA0M0VcdTA0M0MhYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGJyID0gTVlUSElDQUxfQlJFRURTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE1ZVEhJQ0FMX0JSRUVEUy5sZW5ndGgpXTtcbiAgdHJ5IHtcbiAgICBjb25zdCByb3QgPSBwbGF5ZXIuZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgIGNvbnN0IGxvYyA9IHsgeDogcGxheWVyLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogNCwgeTogcGxheWVyLmxvY2F0aW9uLnksIHo6IHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDQgfTtcbiAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIGxvYyk7XG4gICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICBTLm1hcmtUYW1lZChlKTtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICBTLnNldE51bShlLCBTLksudHJ1c3QsIDMpO1xuICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhaWQuaG9yblwiKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4IFx1MDQyMFx1MDQzRVx1MDQzMyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0I6ICR7YnIubmFtZS5ydX0hYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHVzZUNhcnQocGxheWVyOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IGVudGl0eUlkID0gaXRlbUlkID09PSBcImhzOmNhcnRcIiA/IFwiaHM6Y2FydFwiIDogaXRlbUlkID09PSBcImhzOmNhcnJpYWdlXCIgPyBcImhzOmNhcnJpYWdlXCIgOiBcImhzOnBsb3dcIjtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgY29uc3QgY2FydCA9IHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoZW50aXR5SWQsIHsgeDogbG9jLngsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgbGV0IGhvcnNlID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICBpZiAoIWhvcnNlIHx8ICFTLmlzSG9yc2VFbnRpdHkoaG9yc2UpKSB7XG4gICAgICBob3JzZSA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmluZCgoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkpO1xuICAgIH1cbiAgICBpZiAoaG9yc2UpIHtcbiAgICAgIGhvcnNlLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIiwgY2FydC5pZCk7XG4gICAgICB0cnkge1xuICAgICAgICBob3JzZS5hZGRUYWcoXCJoc19wdWxsaW5nXCIpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcImNhcnRUYWdcIiwgZSk7XG4gICAgICB9XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVERURFICR7Uy5lbnRpdHlOYW1lKGNhcnQpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5gKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJjYXJ0XCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MUZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwLiBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0VcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDQxIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEUgXHUwNDM4IFx1MDQzOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDLlwiKTtcbiAgICB9XG4gICAgcGxheWVyLnBsYXlTb3VuZChcImJsb2NrLndvb2QucGxhY2VcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkl0ZW1Vc2UoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXIgPSBldi5zb3VyY2U7XG4gIGNvbnN0IGl0ZW1TdGFjayA9IGV2Lml0ZW1TdGFjaztcbiAgaWYgKCFwbGF5ZXIgfHwgIWl0ZW1TdGFjaykgcmV0dXJuO1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIHRyeSB7XG4gICAgaWYgKGlkID09PSBcImhzOndoaXBcIikge1xuICAgICAgY29uc3QgcmlkaW5nID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgICAgY29uc3QgaCA9IHJpZGluZz8uZW50aXR5UmlkaW5nT247XG4gICAgICBpZiAoaCAmJiBTLmlzSG9yc2VFbnRpdHkoaCkpIHtcbiAgICAgICAgY3ljbGVHYWl0KHBsYXllciwgaCk7XG4gICAgICAgIHRyeVJhbShwbGF5ZXIsIGgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbmVhciA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgICAgICAgaWYgKG5lYXIpIGN5Y2xlR2FpdChwbGF5ZXIsIG5lYXIpO1xuICAgICAgICBlbHNlIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQxIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bGFzc29cIikge1xuICAgICAgdXNlTGFzc28ocGxheWVyKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOm15dGhpY19ob3JuXCIpIHtcbiAgICAgIHVzZUhvcm4ocGxheWVyKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmhvcnNlX3Njcm9sbFwiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IHNob3dTY3JvbGwocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpjb250cmFjdF9ib29rXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOm5hbWVfYm9va1wiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5OYW1lQm9va01lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpzYWRkbGVfbGFtcFwiKSB7XG4gICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gICAgICBpZiAobmVhcikge1xuICAgICAgICBuZWFyLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCwgdHJ1ZSk7XG4gICAgICAgIHN5bmNIb3JzZVZpc3VhbHMobmVhcik7XG4gICAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDM3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDM1XHUwNDNGXHUwNDNCXHUwNDUxXHUwNDNEIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzU6ICR7Uy5lbnRpdHlOYW1lKG5lYXIpfWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDQTEgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNhcnRcIiB8fCBpZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGlkID09PSBcImhzOnBsb3dcIikge1xuICAgICAgdXNlQ2FydChwbGF5ZXIsIGlkKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcIml0ZW1Vc2VcIiwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IHsgZ2V0QnJlZWQgfTtcbiIsICJpbXBvcnQgeyBFbnRpdHksIFBsYXllciwgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEJSRUVEUywgQnJlZWQsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5cbmV4cG9ydCBjb25zdCBLID0ge1xuICB0cnVzdDogXCJoczp0cnVzdFwiLFxuICBzdGFtaW5hOiBcImhzOnN0YW1pbmFcIixcbiAgdGhpcnN0OiBcImhzOnRoaXJzdFwiLFxuICBnYWl0OiBcImhzOmdhaXRcIixcbiAgZG93bmVkOiBcImhzOmRvd25lZFwiLFxuICBpbmZlY3RlZDogXCJoczppbmZlY3RlZFwiLFxuICBvcmlnOiBcImhzOm9yaWdcIixcbiAgdGFtZWQ6IFwiaHM6dGFtZWRcIixcbiAgcGFyZW50czogXCJoczpwYXJlbnRzXCIsXG4gIG1vZGU6IFwiaHM6bW9kZVwiLFxuICBvd25lcjogXCJoczpvd25lclwiLFxuICBzaG9lOiBcImhzOnNob2VcIixcbiAgc2hvZUR1cmE6IFwiaHM6c2hvZV9kdXJhXCIsXG4gIGxhbXA6IFwiaHM6bGFtcFwiLFxuICB0ZXRoZXI6IFwiaHM6dGV0aGVyXCIsXG4gIGxhc3NvOiBcImhzOmxhc3NvXCIsXG4gIGxhc3NvQnk6IFwiaHM6bGFzc29fYnlcIixcbiAgdHJhaXQ6IFwiaHM6dHJhaXRcIixcbiAgZm9hbEZlZDogXCJoczpmb2FsX2ZlZFwiLFxuICB4cDogXCJoczp4cF9zcGVlZFwiLFxuICBuYW1lOiBcImhzOm5hbWVcIixcbiAgcHVsbDogXCJoczpwdWxsXCIsXG4gIHZlbHRyYXA6IFwiaHM6dmVsdHJhcFwiLFxuICBxdWVzdDogXCJoczpxdWVzdFwiLFxuICBsYXN0UXVlc3Q6IFwiaHM6bGFzdHF1ZXN0XCIsXG4gIGxhc3RQb3M6IFwiaHM6bGFzdHBvc1wiLFxuICBob21lOiBcImhzOmhvbWVcIixcbiAgYWNoOiBcImhzOmFjaFwiLFxuICBicmVlZHM6IFwiaHM6dGFtZWRfYnJlZWRzXCIsXG4gIGFybW9yRW5jaDogXCJoczphcm1vcl9lbmNoXCIsXG4gIGJhZ3M6IFwiaHM6YmFnc1wiLFxuICBmb2FsOiBcImhzOmZvYWxcIixcbiAgaGVyZExlYWRlcjogXCJoczpoZXJkX2xlYWRlclwiLFxuICBtb3RoZXI6IFwiaHM6bW90aGVyXCIsXG4gIHJlc3Q6IFwiaHM6cmVzdFwiLFxuICB3ZXQ6IFwiaHM6d2V0XCIsXG4gIGZsaWdodDogXCJoczpmbGlnaHRcIixcbiAgZmx5QmFzZTogXCJoczpmbHlfYmFzZVwiLFxuICBmbHlTdDogXCJoczpmbHlfc3RcIixcbiAgY29sZDogXCJoczpjb2xkXCIsXG4gIHdhcm06IFwiaHM6d2FybVwiLFxuICBjYWxsOiBcImhzOmNhbGxcIixcbiAgLy8gdjEuOCBBSTogcm9sZXMsIG1vb2QsIG1lbW9yeSwgcGxhY2VzLCBjb21tYW5kcyBhbmQgZ29hbHNcbiAgcm9sZTogXCJoczpyb2xlXCIsXG4gIG1vb2Q6IFwiaHM6bW9vZFwiLFxuICBtb29kVDogXCJoczptb29kX3RcIixcbiAgZ29hbDogXCJoczpnb2FsXCIsXG4gIGdvYWxVbnRpbDogXCJoczpnb2FsX3VudGlsXCIsXG4gIGdvYWxYOiBcImhzOmdvYWxfeFwiLFxuICBnb2FsWTogXCJoczpnb2FsX3lcIixcbiAgZ29hbFo6IFwiaHM6Z29hbF96XCIsXG4gIG1lbTogXCJoczptZW1cIixcbiAgcG1lbTogXCJoczpwbWVtXCIsXG4gIHBsYWNlczogXCJoczpwbGFjZXNcIixcbiAgc2VlbjogXCJoczpzZWVuXCIsXG4gIGZlbGxBdDogXCJoczpmZWxsX2F0XCIsXG4gIGxvdmVkQXQ6IFwiaHM6bG92ZWRfYXRcIixcbiAgc2xlcHRBdDogXCJoczpzbGVwdF9hdFwiLFxuICB3YWxrZWRBdDogXCJoczp3YWxrZWRfYXRcIixcbiAgaHVydEF0OiBcImhzOmh1cnRfYXRcIixcbiAgZnJpZW5kVDogXCJoczpmcmllbmRfdFwiLFxuICBjbWQ6IFwiaHM6Y21kXCIsXG4gIGJlbGw6IFwiaHM6YmVsbFwiLFxuICB5aWVsZDogXCJoczp5aWVsZFwiLFxuICB0cmFkZXI6IFwiaHM6dHJhZGVyXCIsXG4gIGZvYWxOYW5ueTogXCJoczpmb2FsX25hbm55XCIsXG4gIGxlYWRDbWQ6IFwiaHM6bGVhZF9jbWRcIixcbn0gYXMgY29uc3Q7XG5cbi8vIFNldHMgdGhlIGhvcnNlIGNvbW1hbmQgbW9kZSBhbmQga2VlcHMgdGhlIGhzX2ZvbGxvdyB0YWcgaW4gc3luYyBmb3IgZmFzdCBsb29rdXBzLlxuZXhwb3J0IGZ1bmN0aW9uIHNldE1vZGUoZTogRW50aXR5LCBtb2RlOiBcImZyZWVcIiB8IFwic3RheVwiIHwgXCJmb2xsb3dcIik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsubW9kZSwgbW9kZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgaWYgKG1vZGUgPT09IFwiZm9sbG93XCIpIGUuYWRkVGFnKFwiaHNfZm9sbG93XCIpO1xuICAgIGVsc2UgZS5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBjb25zdCBWRUxUUkFQUyA9IFtcbiAgXCJ3aGl0ZVwiLCBcIm9yYW5nZVwiLCBcIm1hZ2VudGFcIiwgXCJsaWdodF9ibHVlXCIsIFwieWVsbG93XCIsIFwibGltZVwiLCBcInBpbmtcIiwgXCJncmF5XCIsXG4gIFwibGlnaHRfZ3JheVwiLCBcImN5YW5cIiwgXCJwdXJwbGVcIiwgXCJibHVlXCIsIFwiYnJvd25cIiwgXCJncmVlblwiLCBcInJlZFwiLCBcImJsYWNrXCIsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgZnVuY3Rpb24gdmVsdHJhcEluZGV4KGl0ZW1JZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgaWYgKCFpdGVtSWQuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSByZXR1cm4gMDtcbiAgY29uc3QgYyA9IGl0ZW1JZC5zbGljZShcImhzOnZlbHRyYXBfXCIubGVuZ3RoKTtcbiAgY29uc3QgaSA9IFZFTFRSQVBTLmluZGV4T2YoYyBhcyAodHlwZW9mIFZFTFRSQVBTKVtudW1iZXJdKTtcbiAgcmV0dXJuIGkgPCAwID8gMCA6IGkgKyAxO1xufVxuXG5leHBvcnQgY29uc3QgSE9SU0VfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDpob3JzZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIixcbiAgLi4uQlJFRURTLm1hcCgoYikgPT4gYGhzOiR7Yi5pZH1gKSxcbl0pO1xuXG5leHBvcnQgY29uc3QgVkFOSUxMQV9IT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBaT01CSUVfVFlQRVMgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlcl92MlwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0FMTE9XID0gW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnNwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpjYXZlX3NwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpwaWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp2aW5kaWNhdG9yXCIsXG4gIFwibWluZWNyYWZ0OndpdGNoXCIsXG4gIFwibWluZWNyYWZ0OnNsaW1lXCIsXG4gIFwibWluZWNyYWZ0Om1hZ21hX2N1YmVcIixcbiAgXCJtaW5lY3JhZnQ6Y293XCIsXG4gIFwibWluZWNyYWZ0OnBpZ1wiLFxuICBcIm1pbmVjcmFmdDpzaGVlcFwiLFxuICBcIm1pbmVjcmFmdDpjaGlja2VuXCIsXG4gIFwibWluZWNyYWZ0OnJhYmJpdFwiLFxuICBcIm1pbmVjcmFmdDp2aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp3b2xmXCIsXG4gIFwibWluZWNyYWZ0OmNhdFwiLFxuICBcIm1pbmVjcmFmdDp0cmFkZXJfbGxhbWFcIixcbl07XG5cbmV4cG9ydCBjb25zdCBIT1NUSUxFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnN0cmF5XCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6ZXZvY2F0aW9uX2lsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y3JlZXBlclwiLFxuICBcIm1pbmVjcmFmdDpzcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y2F2ZV9zcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6d29sZlwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBMQVNTT19ERU5ZID0gbmV3IFNldChbXG4gIFwibWluZWNyYWZ0OndhcmRlblwiLFxuICBcIm1pbmVjcmFmdDppcm9uX2dvbGVtXCIsXG4gIFwibWluZWNyYWZ0OndpdGhlclwiLFxuICBcIm1pbmVjcmFmdDpjcmVlcGVyXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVybWFuXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVyX2RyYWdvblwiLFxuICBcIm1pbmVjcmFmdDpwbGF5ZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZWxkZXJfZ3VhcmRpYW5cIixcbl0pO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZvb2REZWYge1xuICBoZWFsOiBudW1iZXI7XG4gIGJvbmQ6IG51bWJlcjtcbiAgc3RhbWluYT86IG51bWJlcjtcbiAgdGhpcnN0PzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgRk9PRFM6IFJlY29yZDxzdHJpbmcsIEZvb2REZWY+ID0ge1xuICBcIm1pbmVjcmFmdDphcHBsZVwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMjUgfSxcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IHsgaGVhbDogNSwgYm9uZDogMC4zNSB9LFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogeyBoZWFsOiAzLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogeyBoZWFsOiAyLCBib25kOiAwLjE1IH0sXG4gIFwibWluZWNyYWZ0OnN1Z2FyXCI6IHsgaGVhbDogMSwgYm9uZDogMC4yIH0sXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogeyBoZWFsOiAyMCwgYm9uZDogMC40IH0sXG4gIFwiaHM6b2F0c1wiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMjUgfSxcbiAgXCJoczpjbG92ZXJcIjogeyBoZWFsOiA0LCBib25kOiAwLjMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRfc2hlYWZcIjogeyBoZWFsOiA4LCBib25kOiAwLjUgfSxcbiAgXCJoczpvYXRfbWFzaFwiOiB7IGhlYWw6IDEwLCBib25kOiAwLjcgfSxcbiAgXCJoczpzdWdhcl9jdWJlXCI6IHsgaGVhbDogMywgYm9uZDogMC41IH0sXG4gIC8vIHYxLjcgY3JvcHMgYW5kIGZlZWRzOiByeWUgPSBzYXRpZXR5LCBiYXJsZXkgPSB0cnVzdCwgc3VuZmxvd2VyID0gc3RhbWluYVxuICBcImhzOnJ5ZVwiOiB7IGhlYWw6IDYsIGJvbmQ6IDAuMiB9LFxuICBcImhzOmJhcmxleVwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuNSB9LFxuICBcImhzOnN1bmZsb3dlclwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMjUsIHN0YW1pbmE6IDMwIH0sXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuOCwgc3RhbWluYTogMjUgfSxcbiAgXCJoczpoZXJiX2J1bmRsZVwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMiB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEJSRUVEX0ZPT0Q6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0OmhvcnNlXCI6IFwibWluZWNyYWZ0OmFwcGxlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiOiBcIm1pbmVjcmFmdDp3aGVhdFwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCI6IFwibWluZWNyYWZ0OmNhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiOiBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOiBcIm1pbmVjcmFmdDpyb3R0ZW5fZmxlc2hcIixcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hvZURlZiB7XG4gIG5hbWU6IHN0cmluZztcbiAgYW1wOiBudW1iZXI7XG4gIGR1cmFiaWxpdHk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNIT0VTOiBSZWNvcmQ8c3RyaW5nLCBTaG9lRGVmPiA9IHtcbiAgXCJoczpjb3BwZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiAyNTAgfSxcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogNjAwIH0sXG4gIFwiaHM6Z29sZF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDE4MCB9LFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0M0NcdTA0MzBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAwIH0sXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMzIwMCB9LFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDUwMCB9LFxuICBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGFtcDogMywgZHVyYWJpbGl0eTogMTQwIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFJBSVRTID0gW1xuICB7IGlkOiBcImJyYXZlXCIsIHJ1OiBcIlx1MDQyMVx1MDQzQ1x1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdUREODFcIiB9LFxuICB7IGlkOiBcInNoeVwiLCBydTogXCJcdTA0MUZcdTA0NDNcdTA0MzNcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVEQzMwXCIgfSxcbiAgeyBpZDogXCJjYWxtXCIsIHJ1OiBcIlx1MDQyMVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0NcdURGM0ZcIiB9LFxuICB7IGlkOiBcImZhc3RcIiwgcnU6IFwiXHUwNDIwXHUwNDM1XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1MjZBMVwiIH0sXG4gIHsgaWQ6IFwic3R1YmJvcm5cIiwgcnU6IFwiXHUwNDIzXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRVx1REVBOFwiIH0sXG4gIHsgaWQ6IFwiZnJpZW5kbHlcIiwgcnU6IFwiXHUwNDE0XHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REM5QlwiIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgR0FJVF9OQU1FUyA9IFtcIlx1MDQyOFx1MDQzMFx1MDQzM1wiLCBcIlx1MDQyMFx1MDQ0Qlx1MDQ0MVx1MDQ0Q1wiLCBcIlx1MDQxM1x1MDQzMFx1MDQzQlx1MDQzRVx1MDQzRlwiLCBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQ0Q1x1MDQzNVx1MDQ0MFwiXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHRyYWl0T2YoZTogRW50aXR5KTogeyBpZDogc3RyaW5nOyBydTogc3RyaW5nOyBlbW9qaTogc3RyaW5nIH0ge1xuICBjb25zdCBpZCA9IChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiY2FsbVwiO1xuICByZXR1cm4gVFJBSVRTLmZpbmQoKHQpID0+IHQuaWQgPT09IGlkKSA/PyBUUkFJVFNbMl07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc3NpZ25UcmFpdChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQpICE9PSB1bmRlZmluZWQpIHJldHVybjtcbiAgY29uc3QgdCA9IFRSQUlUU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBUUkFJVFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCwgdC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGVudGl0eSBtYXkgbm90IGFsbG93IGR5bmFtaWMgcHJvcGVydGllc1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgZGVmOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCB2ID0gZS5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgcmV0dXJuIHR5cGVvZiB2ID09PSBcIm51bWJlclwiID8gdiA6IGRlZjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldE51bShlOiBFbnRpdHksIGtleTogc3RyaW5nLCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0hvcnNlRW50aXR5KGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICByZXR1cm4gSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQmFieShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfYmFieVwiKSAhPT0gdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVGFtZWQoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIGlmICghaXNIb3JzZUVudGl0eShlKSkgcmV0dXJuIGZhbHNlO1xuICB0cnkge1xuICAgIGlmIChlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppc190YW1lZFwiKSkgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiBlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkKSA9PT0gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1hcmtUYW1lZChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkLCB0cnVlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRPZihlOiBFbnRpdHkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5taW4oNSwgZ2V0TnVtKGUsIEsudHJ1c3QsIDApKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kTGV2ZWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguZmxvb3IoYm9uZE9mKGUpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRTdGFycyhsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGxldmVsKSk7XG4gIHJldHVybiBcIlx1MjYwNVwiLnJlcGVhdChuKSArIFwiXHUyNjA2XCIucmVwZWF0KDUgLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkTGFiZWwoZTogRW50aXR5KTogc3RyaW5nIHtcbiAgY29uc3QgYiA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICBpZiAoYikgcmV0dXJuIGIubmFtZS5ydTtcbiAgc3dpdGNoIChlLnR5cGVJZCkge1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6aG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6ZG9ua2V5XCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUVcdTA0NDFcdTA0NTFcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0Om11bGVcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQ1x1MDQ0M1x1MDQzQlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy1cdTA0NDFcdTA0M0FcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDJcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWREZWYoZTogRW50aXR5KTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlbnRpdHlOYW1lKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIHJldHVybiBlLm5hbWVUYWcgJiYgZS5uYW1lVGFnLmxlbmd0aCA+IDAgPyBlLm5hbWVUYWcgOiBicmVlZExhYmVsKGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGVhbHRoT2YoZTogRW50aXR5KTogeyBjdXI6IG51bWJlcjsgbWF4OiBudW1iZXIgfSB7XG4gIHRyeSB7XG4gICAgY29uc3QgaHAgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgaWYgKGhwKSByZXR1cm4geyBjdXI6IGhwLmN1cnJlbnRWYWx1ZSwgbWF4OiBocC5lZmZlY3RpdmVNYXggfTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHsgY3VyOiAxLCBtYXg6IDEgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhcih2YWx1ZTogbnVtYmVyLCBtYXg6IG51bWJlciwgd2lkdGggPSAxMCk6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbih3aWR0aCwgTWF0aC5yb3VuZCgodmFsdWUgLyBNYXRoLm1heCgxLCBtYXgpKSAqIHdpZHRoKSkpO1xuICByZXR1cm4gXCJcdTAwQTdhXCIgKyBcIlx1MjU4OFwiLnJlcGVhdChuKSArIFwiXHUwMEE3N1wiICsgXCJcdTI1OTFcIi5yZXBlYXQod2lkdGggLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG93bmVyT2YoZTogRW50aXR5KTogUGxheWVyIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShLLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNSaWRkZW4oZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmlkZXJzID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgIGlmIChyaWRlcnMgJiYgdHlwZW9mIHJpZGVycy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHJpZGVycy5nZXRSaWRlcnMoKS5sZW5ndGggPiAwO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByaWRlck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICB0cnkge1xuICAgICAgaWYgKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSkge1xuICAgICAgICBjb25zdCByYyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGVhYmxlXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAocmMgJiYgdHlwZW9mIHJjLmdldFJpZGVycyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgaWYgKHJjLmdldFJpZGVycygpLnNvbWUoKHIpID0+IHIuaWQgPT09IHAuaWQpKSByZXR1cm4gcDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCb25kRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpID8/IChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6aG9yc2VcIiA/IGdldEJyZWVkKFwiYXJhYmlhblwiKSA6IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGVlZEhvcml6b250YWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gZS5nZXRWZWxvY2l0eSgpO1xuICAgIHJldHVybiBNYXRoLnNxcnQodi54ICogdi54ICsgdi56ICogdi56KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhLCBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBvcGVuUXVlc3RNZW51LCBxdWVzdFN1bW1hcnksIHF1ZXN0RXZlbnQgfSBmcm9tIFwiLi9xdWVzdHNcIjtcbmltcG9ydCB7IG9wZW5CYWdzTWVudSwgYmFnc09mIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyBncmFudCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgZmxpZ2h0U3RhbWluYSB9IGZyb20gXCIuL2ZsaWdodFwiO1xuaW1wb3J0IHsgR09BTF9SVSwgZ29hbE9mLCBpc0NvbGQgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuaW1wb3J0ICogYXMgQUkgZnJvbSBcIi4vYWlcIjtcblxuY29uc3QgRU5DSF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzBcIixcbiAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBmZWF0aGVyX2ZhbGxpbmc6IFwiXHUwNDFEXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQxXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIHByb2plY3RpbGVfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMlwiLFxuICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gIHRob3JuczogXCJcdTA0MjhcdTA0MzhcdTA0M0ZcdTA0NEJcIixcbiAgdW5icmVha2luZzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbn07XG5cbmZ1bmN0aW9uIGFybW9yRW5jaFRleHQoaDogYW55KTogc3RyaW5nIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSB8fCBhcnIubGVuZ3RoID09PSAwKSByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgICByZXR1cm4gYXJyLm1hcCgoZTogYW55KSA9PiBgJHtFTkNIX1JVW2UuaWRdID8/IGUuaWR9ICR7ZS5sdmx9YCkuam9pbihcIiwgXCIpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgfVxufVxuXG5mdW5jdGlvbiBjb250YWluZXJPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY291bnRJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuIDA7XG4gIGxldCBuID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCAmJiBpdC50eXBlSWQgPT09IHR5cGVJZCkgbiArPSBpdC5hbW91bnQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0YWtlSXRlbShwOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChjb3VudEl0ZW0ocCwgdHlwZUlkKSA8IGNvdW50KSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm4gZmFsc2U7XG4gIGxldCBsZWZ0ID0gY291bnQ7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gdHlwZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbGVmdCA9PT0gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuO1xuICB0cnkge1xuICAgIGMuYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5Ib3JzZU1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGNvbnN0IGJvbmQgPSBTLmJvbmRPZihoKTtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpO1xuICBjb25zdCBnYWl0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpO1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICBjb25zdCBib290ID0gUy5nZXROdW0oaCwgUy5LLnhwLCAwKTtcbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgcGFyZW50cyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlx1MjAxNFwiO1xuICBjb25zdCBrbGljaGthID0gKChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnICYmIGgubmFtZVRhZy5sZW5ndGggPiAwID8gaC5uYW1lVGFnIDogXCJcdTIwMTRcIikpO1xuICBjb25zdCB2ZWx0cmFwSWR4ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpO1xuICBjb25zdCB2ZWx0cmFwUnUgPSB2ZWx0cmFwSWR4ID4gMCA/IFMuVkVMVFJBUFNbTWF0aC5taW4oUy5WRUxUUkFQUy5sZW5ndGgsIHZlbHRyYXBJZHgpIC0gMV0gOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCBiYWdzTiA9IGJhZ3NPZihoKS5sZW5ndGg7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBjb25zdCBtb2RlID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiZnJlZVwiO1xuICBjb25zdCBtb2RlUnUgPSBtb2RlID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBtb2RlID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGNvbnN0IGZseWluZyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICBjb25zdCBzdGF0ZVJ1ID0gZmx5aW5nID8gXCJcdUQ4M0VcdURFQkQgXHUwNDEyIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzNVwiIDogcmVzdCA9PT0gMiA/IFwiXHVEODNEXHVEQ0E0IFx1MDQyMVx1MDQzRlx1MDQzOFx1MDQ0MlwiIDogcmVzdCA9PT0gMSA/IFwiXHVEODNEXHVERTM0IFx1MDQxRVx1MDQ0Mlx1MDQzNFx1MDQ0Qlx1MDQ0NVx1MDQzMFx1MDQzNVx1MDQ0MlwiIDogXCJcdTA0MTFcdTA0M0VcdTA0MzRcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzVcdTA0NDJcIjtcbiAgY29uc3Qgd2V0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgPT09IHRydWUgPyBcIlx1MDQzQ1x1MDQzRVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0RlwiIDogXCJcdTA0NDFcdTA0NDNcdTA0NDVcdTA0MzBcdTA0NEZcIjtcbiAgY29uc3Qgc2ljayA9IGlzQ29sZChoKTtcbiAgY29uc3QgZmx5TGluZSA9IGJyICYmIGJyLnBlcmsgPT09IFwiZ2xpZGVcIiA/IGBcXG5cdUQ4M0VcdURFQkQgXHUwNDIxXHUwNDM4XHUwNDNCXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwMEE3ZiR7ZmxpZ2h0U3RhbWluYShoKX0lIFx1MDBBNzcoXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiwgXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDM3IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzApYCA6IFwiXCI7XG4gIGNvbnN0IHJvbGVEZWYgPSBBSS5yb2xlRGVmT2YoQUkucm9sZU9mKGgpKTtcbiAgY29uc3QgbW9vZERlZiA9IEFJLk1PT0RfREVGU1tBSS5tb29kT2YoaCldO1xuICBjb25zdCBnb2FsUnUgPSBHT0FMX1JVW2dvYWxPZihoKV0gPz8gXCJcdTA0M0VcdTA0NDJcdTA0MzRcdTA0NEJcdTA0NDVcdTA0MzBcdTA0MzVcdTA0NDJcIjtcbiAgY29uc3QgY21kcyA9IEFJLmNvbW1hbmRzT2YoaCk7XG4gIGNvbnN0IGNtZHNSdSA9IGNtZHMubGVuZ3RoID4gMCA/IGNtZHMubWFwKChjKSA9PiBBSS5DTURfUlVbY10gPz8gYykuam9pbihcIiwgXCIpIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcblxuICBjb25zdCBib2R5ID0gW1xuICAgIGBcdTAwQTdsXHVEODNEXHVEQzBFICR7Uy5lbnRpdHlOYW1lKGgpfWAsXG4gICAgYFx1MDBBNzdcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzA6IFx1MDBBN2Yke2tsaWNoa2F9YCxcbiAgICBgXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogXHUwMEE3ZiR7Uy5icmVlZExhYmVsKGgpfSR7YnIgJiYgYnIubXl0aGljYWwgPyBcIiBcdTI3MjhcIiA6IFwiXCJ9YCxcbiAgICBgJHt0cmFpdC5lbW9qaX0gXHUwNDI1XHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM1XHUwNDQwOiBcdTAwQTdmJHt0cmFpdC5ydX1gLFxuICAgIGAke3JvbGVEZWYuZW1vaml9IFx1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QzogXHUwMEE3ZiR7cm9sZURlZi5ydX0gXHUwMEE3N3wgXHUwNDFEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHttb29kRGVmLmVtb2ppfSAke21vb2REZWYucnV9YCxcbiAgICBgXHUyNzY0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7Uy5ib25kU3RhcnMobHZsKX0gXHUwMEE3Nygke2JvbmQudG9GaXhlZCgxKX0vNSlgLFxuICAgIGBcdUQ4M0RcdURDNkEgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfWAsXG4gICAgYFx1Mjc2NCBcdTA0MTdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NENcdTA0MzU6IFx1MDBBN2Yke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfWAsXG4gICAgYFx1MjZBMSBcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke01hdGgucm91bmQoc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDQTcgXHUwNDE2XHUwNDMwXHUwNDM2XHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtNYXRoLnJvdW5kKHRoaXJzdCl9JWAsXG4gICAgYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6IFx1MDBBN2Yke1MuR0FJVF9OQU1FU1tnYWl0XX0gXHUwMEE3N3wgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHttb2RlUnV9YCxcbiAgICBgXHVEODNDXHVERkFGIFx1MDQxN1x1MDQzMFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7Z29hbFJ1fWAsXG4gICAgYFx1RDgzQ1x1REY5MyBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NEI6IFx1MDBBN2Yke2NtZHNSdX1gLFxuICAgIGBcdUQ4M0VcdURERTAgXHUwNDFGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDRDOiBcdTAwQTdmJHtBSS5tZW1TdW1tYXJ5KGgpfWAsXG4gICAgYFx1RDgzQ1x1REZDNiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDdcdTA0M0FcdTA0MzA6IFx1MDBBN2ZcdTA0NDNcdTA0NDAuICR7TWF0aC5mbG9vcihib290IC8gMTApICsgMX0gKCR7TWF0aC5mbG9vcihib290ICUgMTApfS8xMClgLFxuICAgIGBcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwOiBcdTAwQTdmJHtzaG9lID8gYCR7c2hvZS5uYW1lfSAoJHtTLmdldE51bShoLCBTLksuc2hvZUR1cmEsIHNob2UuZHVyYWJpbGl0eSl9KWAgOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwifWAsXG4gICAgYFx1RDgzRVx1RERFMyBcdTA0MTJcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0Y6IFx1MDBBN2Yke3ZlbHRyYXBSdX0gXHUwMEE3N3wgXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzODogXHUwMEE3ZiR7YmFnc059LzI3YCxcbiAgICBgXHUyNzI4IFx1MDQxN1x1MDQzMFx1MDQ0N1x1MDQzMFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0Mzg6IFx1MDBBN2Yke2FybW9yRW5jaFRleHQoaCl9YCxcbiAgICBgXHVEODNEXHVERUNGIFx1MDQyMVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0Rlx1MDQzRFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7c3RhdGVSdX0gXHUwMEE3N3wgXHUwNDI4XHUwNDM1XHUwNDQwXHUwNDQxXHUwNDQyXHUwNDRDOiBcdTAwQTdmJHt3ZXR9YCxcbiAgICBzaWNrID8gXCJcdTAwQTdjXHVEODNFXHVERDI3IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRFx1MDQzMDogXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzRlx1MDQ0M1x1MDQ0N1x1MDQzRVx1MDQzQSBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQ0QyBcdTA0MzIgXHUwNDQyXHUwNDUxXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOVx1MDQzQlx1MDQzRS9cdTA0M0FcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NTFcdTA0NDAuXCIgOiBcIlx1RDgzRVx1REQyNyBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0MzRcdTA0MzA6IFx1MDBBN2ZcdTA0M0RcdTA0MzVcdTA0NDJcIixcbiAgICBkb3duZWQgPyBcIlx1MDBBN2NcdTJCNTAgXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCEgXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQzNVx1MDQ1MSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0Qy5cIiA6IFwiXCIsXG4gIF1cbiAgICAuZmlsdGVyKChsKSA9PiBsLmxlbmd0aCA+IDApXG4gICAgLmpvaW4oXCJcXG5cIikgKyBmbHlMaW5lO1xuXG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1RENDQiBcdTA0MUZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpXG4gICAgLmJvZHkoYm9keSlcbiAgICAuYnV0dG9uKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tnYWl0XX1gKVxuICAgIC5idXR0b24oYFx1RDgzRVx1RERFRCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6ICR7bW9kZVJ1fWApXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1REM5NiBcdTA0MUZcdTA0M0VcdTA0MzNcdTA0M0JcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDJcdTA0NENcIilcbiAgICAuYnV0dG9uKFwiXHUyNzBGIFx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0Q1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIChcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzNSlcIilcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEREQxIFx1MDQyMVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NDNcIilcbiAgICAuYnV0dG9uKFwiXHVEODNFXHVERDk4IFx1MDQxMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCIChcdTA0MzRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgNCspXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzQ1x1REY5MiBcdTA0MjFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggKDI3KVwiKVxuICAgIC5idXR0b24oYFx1RDgzQ1x1REY5NiBcdTA0MjBcdTA0M0VcdTA0M0JcdTA0NEMgXHUwNDMyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQzNTogJHtyb2xlRGVmLnJ1fWApXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1RENFMyBcdTA0MjFcdTA0M0VcdTA0MzdcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEIFx1MDQzOCBcdTA0MzJcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDNBIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzNVwiKVxuICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuXG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChzZWwgPT09IDApIHtcbiAgICAgICAgICBjb25zdCBuZyA9IChnYWl0ICsgMSkgJSA0O1xuICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy5nYWl0LCBuZyk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbbmddfWApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gMSkge1xuICAgICAgICAgIGNvbnN0IG5leHQgPSBtb2RlID09PSBcImZvbGxvd1wiID8gXCJzdGF5XCIgOiBtb2RlID09PSBcInN0YXlcIiA/IFwiZnJlZVwiIDogXCJmb2xsb3dcIjtcbiAgICAgICAgICBTLnNldE1vZGUoaCwgbmV4dCk7XG4gICAgICAgICAgaWYgKG5leHQgPT09IFwiZm9sbG93XCIpIEFJLmFkZENvbW1hbmQoaCwgXCJmb2xsb3dcIik7XG4gICAgICAgICAgaWYgKG5leHQgPT09IFwic3RheVwiKSBBSS5hZGRDb21tYW5kKGgsIFwic3RheVwiKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgICAgY29uc3QgcnUgPSBuZXh0ID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBuZXh0ID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1RERFRCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6ICR7cnV9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAyKSB7XG4gICAgICAgICAgY29uc3Qgb2xkID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIDAuMTUpKTtcbiAgICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgICAgY29uc3QgbmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBpZiAobmwgIT09IG9sZCkgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6ICR7Uy5ib25kU3RhcnMobmwpfWApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gMykge1xuICAgICAgICAgIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKS50aXRsZShcIlx1MjcwRiBcdTA0MThcdTA0M0NcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpLnRleHRGaWVsZChcIlx1MDQxOFx1MDQzQ1x1MDQ0RlwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBTLmVudGl0eU5hbWUoaCkgfSkuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICAgICAgICAgIG1mLnNob3cocGxheWVyKS50aGVuKChyOiBhbnkpID0+IHtcbiAgICAgICAgICAgIGlmIChyLmNhbmNlbGVkKSByZXR1cm47XG4gICAgICAgICAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgICAgICAgICBpZiAobmFtZS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgICAgICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDQpIHtcbiAgICAgICAgICBjb25zdCBpbnYgPSBjb250YWluZXJPZihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKGhlbGQgJiYgUy5TSE9FU1toZWxkLnR5cGVJZF0pIHtcbiAgICAgICAgICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgICAgICAgICAgaGVsZC5hbW91bnQgLT0gMTtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCBoZWxkKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCBoZWxkLnR5cGVJZCk7XG4gICAgICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIFMuU0hPRVNbaGVsZC50eXBlSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6ICR7Uy5TSE9FU1toZWxkLnR5cGVJZF0ubmFtZX1gKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0MyBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzguXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDUpIHtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQ0MVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA2KSB7XG4gICAgICAgICAgaWYgKFMuYm9uZExldmVsKGgpID49IDQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGguYXBwbHlJbXB1bHNlKHsgeDogMCwgeTogMC40NSwgejogMCB9KTtcbiAgICAgICAgICAgICAgaC5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIik7XG4gICAgICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNiwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgICAgICBncmFudChwbGF5ZXIsIFwicmVhclwiKTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IDQgXHUyMDE0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLlwiKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA3KSB7XG4gICAgICAgICAgb3BlbkJhZ3NNZW51KHBsYXllciwgaCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA4KSB7XG4gICAgICAgICAgb3BlblJvbGVNZW51KHBsYXllciwgaCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA5KSB7XG4gICAgICAgICAgaWYgKEFJLnJvbGVPZihoKSAhPT0gXCJsZWFkZXJcIikge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDRTMgXHUwNDIxXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzRFx1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQ0QyBcdTA0NDBcdTA0M0VcdTA0M0JcdTA0NEMgXHUwMEFCXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXHUwMEJCIFx1MDQzMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzUuXCIpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBTLnNldE51bShoLCBTLksubGVhZENtZCwgRGF0ZS5ub3coKSArIDIwMDAwKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy5yZXN0LCAwKTtcbiAgICAgICAgICAgIGxldCBuID0gMDtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGNvbnN0IGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICAgICAgICAgIGZvciAoY29uc3QgbyBvZiBob3JzZXMpIHtcbiAgICAgICAgICAgICAgICBpZiAoby5pZCA9PT0gaC5pZCB8fCAhUy5pc1RhbWVkKG8pIHx8IFMuaXNSaWRkZW4obykgfHwgby5oYXNUYWcoXCJoc19kb3duZWRcIikpIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIG8uc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBoLmlkKTtcbiAgICAgICAgICAgICAgICBTLnNldE51bShvLCBTLksucmVzdCwgMCk7XG4gICAgICAgICAgICAgICAgbisrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjYsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRTMgXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDFcdTA0M0VcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEICgke259IFx1MDQzQlx1MDQzRVx1MDQ0OC4pIFx1MDQzOCBcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNBIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzNSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM4XHUwNDNCXHUwNDNBXHUwNDM1LmApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gb3BlblJvbGVNZW51KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgY3VyID0gQUkucm9sZU9mKGgpO1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0NcdURGOTYgXHUwNDIwXHUwNDNFXHUwNDNCXHUwNDRDIFx1MDQzMiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0MzVcIilcbiAgICAuYm9keShgXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QzogXHUwMEE3ZiR7Uy5lbnRpdHlOYW1lKGgpfVxcblx1MDBBNzdcdTA0MjBcdTA0M0VcdTA0M0JcdTA0NEMgXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDQyIFx1MDQzMVx1MDQzRVx1MDQzRFx1MDQ0M1x1MDQ0MVx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4LmApO1xuICBmb3IgKGNvbnN0IGQgb2YgQUkuUk9MRV9ERUZTKSB7XG4gICAgZm9ybS5idXR0b24oYCR7ZC5lbW9qaX0gJHtkLnJ1fSR7ZC5pZCA9PT0gY3VyID8gXCIgXHUyNzEzXCIgOiBcIlwifSBcdTIwMTQgJHtkLmRlc2N9YCk7XG4gIH1cbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDFEXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDM0XCIpO1xuICBmb3JtXG4gICAgLnNob3cocGxheWVyKVxuICAgIC50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaWYgKHNlbCA+PSBBSS5ST0xFX0RFRlMubGVuZ3RoKSByZXR1cm47XG4gICAgICAgICAgY29uc3QgZCA9IEFJLlJPTEVfREVGU1tzZWxdO1xuICAgICAgICAgIEFJLnNldFJvbGUoaCwgZC5pZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERjk2IFx1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QzogJHtkLmVtb2ppfSAke2QucnV9YCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KVxuICAgIC5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG5mdW5jdGlvbiBzaG93U2Nyb2xsKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGxpc3QgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pLmZpbHRlcigoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICB9IGNhdGNoIHtcbiAgICBsaXN0ID0gW107XG4gIH1cbiAgY29uc3QgbGluZXMgPSBsaXN0LnNsaWNlKDAsIDE1KS5tYXAoKGg6IGFueSwgaTogbnVtYmVyKSA9PiB7XG4gICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgcmV0dXJuIGAke2kgKyAxfS4gJHtTLmVudGl0eU5hbWUoaCl9IFx1MjAxNCAke1MuYnJlZWRMYWJlbChoKX0sIFx1Mjc2NCR7TWF0aC5jZWlsKGhwLmN1cil9LyR7TWF0aC5jZWlsKGhwLm1heCl9LCAke2guaGFzVGFnKFwiaHNfZG93bmVkXCIpID8gXCJcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzBcIiA6IFwiXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQ0RVwifSwgKCR7TWF0aC5mbG9vcihsb2MueCl9LCAke01hdGguZmxvb3IobG9jLnkpfSwgJHtNYXRoLmZsb29yKGxvYy56KX0pYDtcbiAgfSk7XG4gIGNvbnN0IGJvZHkgPSBsaW5lcy5sZW5ndGggPiAwID8gbGluZXMuam9pbihcIlxcblwiKSA6IFwiXHUwNDFGXHUwNDNFXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzJcdTA0M0VcdTA0MzhcdTA0NDUgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIjtcbiAgbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0RcdURDREMgXHUwNDIxXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOVwiKS5ib2R5KGJvZHkpLmJ1dHRvbihcIk9LXCIpLnNob3cocGxheWVyKS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG5pbnRlcmZhY2UgT2ZmZXIge1xuICBuYW1lOiBzdHJpbmc7XG4gIGJhc2U6IG51bWJlcjtcbiAgaXRlbT86IHN0cmluZztcbiAgY291bnQ/OiBudW1iZXI7XG4gIGJyZWVkPzogc3RyaW5nO1xufVxuXG5jb25zdCBCUkVFRFNfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGFyYWJpYW46IFwiXHUwNDEwXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGFraGFsX3Rla2U6IFwiXHUwNDEwXHUwNDQ1XHUwNDMwXHUwNDNCXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGZyaWVzaWFuOiBcIlx1MDQyNFx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBzaGlyZTogXCJcdTA0MjhcdTA0MzBcdTA0MzlcdTA0NDBcIixcbiAgY2x5ZGVzZGFsZTogXCJcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NDFcdTA0MzRcdTA0MzVcdTA0MzlcdTA0M0JcIiwgbXVzdGFuZzogXCJcdTA0MUNcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzNcIiwgYXBwYWxvb3NhOiBcIlx1MDQxMFx1MDQzRlx1MDQzRlx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQzMFwiLCBhbmRhbHVzaWFuOiBcIlx1MDQxMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLFxuICBpY2VsYW5kaWM6IFwiXHUwNDE4XHUwNDQxXHUwNDNCXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGhhZmxpbmdlcjogXCJcdTA0MjVcdTA0MzBcdTA0MzlcdTA0NDRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzNcdTA0MzVcdTA0NDBcIixcbn07XG5cbmNvbnN0IFRSQURFUl9PRkZFUlM6IE9mZmVyW10gPSBbXG4gIC4uLltcbiAgICBcImFyYWJpYW5cIiwgXCJha2hhbF90ZWtlXCIsIFwiZnJpZXNpYW5cIiwgXCJzaGlyZVwiLCBcImNseWRlc2RhbGVcIixcbiAgICBcIm11c3RhbmdcIiwgXCJhcHBhbG9vc2FcIiwgXCJhbmRhbHVzaWFuXCIsIFwiaWNlbGFuZGljXCIsIFwiaGFmbGluZ2VyXCIsXG4gIF0ubWFwKChpZCkgPT4gKHsgbmFtZTogYFx1RDgzRVx1REQ1QSBcdTA0MkZcdTA0MzlcdTA0NDZcdTA0M0UgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7QlJFRURTX1JVW2lkXSA/PyBpZH1cdTAwQkJgLCBiYXNlOiAxMiwgYnJlZWQ6IGlkIH0pKSxcbiAgeyBuYW1lOiBcIlx1RDgzQ1x1REYzRSBcdTA0MUVcdTA0MzJcdTA0NTFcdTA0NDEgeDRcIiwgYmFzZTogMSwgaXRlbTogXCJoczpvYXRzXCIsIGNvdW50OiA0IH0sXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGNDAgXHUwNDFBXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwIHgyXCIsIGJhc2U6IDEsIGl0ZW06IFwiaHM6Y2xvdmVyXCIsIGNvdW50OiAyIH0sXG4gIHsgbmFtZTogXCJcdUQ4M0VcdURENTUgXHUwNDIxXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QyB4MlwiLCBiYXNlOiAyLCBpdGVtOiBcImhzOnN3ZWV0X2NhcnJvdFwiLCBjb3VudDogMiB9LFxuICB7IG5hbWU6IFwiXHVEODNFXHVERDYzIFx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzBcIiwgYmFzZTogMywgaXRlbTogXCJoczpvYXRfbWFzaFwiLCBjb3VudDogMSB9LFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjMxIFx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzZcdTA0MzggeDRcIiwgYmFzZTogMSwgaXRlbTogXCJoczpyeWVfc2VlZHNcIiwgY291bnQ6IDQgfSxcbiAgeyBuYW1lOiBcIlx1RDgzQ1x1REYzMSBcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDRGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGIHg0XCIsIGJhc2U6IDEsIGl0ZW06IFwiaHM6YmFybGV5X3NlZWRzXCIsIGNvdW50OiA0IH0sXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGM0IgXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQzRVx1MDQzQlx1MDQzRFx1MDQ0M1x1MDQ0NVx1MDQzMCB4MlwiLCBiYXNlOiAyLCBpdGVtOiBcImhzOnN1bmZsb3dlcl9zZWVkc1wiLCBjb3VudDogMiB9LFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjNFIFx1MDQyMFx1MDQzRVx1MDQzNlx1MDQ0QyB4NFwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOnJ5ZVwiLCBjb3VudDogNCB9LFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjNFIFx1MDQyRlx1MDQ0N1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0QyB4NFwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOmJhcmxleVwiLCBjb3VudDogNCB9LFxuXTtcblxuLy8gVGhlIG1hcmtldCBjaGFuZ2VzIHByaWNlcyBldmVyeSBNaW5lY3JhZnQgZGF5ICgwLjc1eCAuLiAxLjI1eCBvZiB0aGUgYmFzZSBwcmljZSkuXG5mdW5jdGlvbiBkYXlQcmljZShkYXk6IG51bWJlciwgaW5kZXg6IG51bWJlciwgYmFzZTogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgaCA9IE1hdGguYWJzKE1hdGguc2luKGRheSAqIDEyLjk4OTggKyBpbmRleCAqIDc4LjIzMykgKiA0Mzc1OC41NDUzKSAlIDE7XG4gIGNvbnN0IG11bHQgPSBbMC43NSwgMC44LCAxLCAxLjE1LCAxLjI1XVtNYXRoLmZsb29yKGggKiA1KV07XG4gIHJldHVybiBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKGJhc2UgKiBtdWx0KSk7XG59XG5cbmZ1bmN0aW9uIGVtZXJhbGRXb3JkKG46IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IG0gPSBuICUgMTAwO1xuICBpZiAobSA+PSAxMSAmJiBtIDw9IDE0KSByZXR1cm4gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIjtcbiAgY29uc3QgayA9IG4gJSAxMDtcbiAgcmV0dXJuIGsgPT09IDEgPyBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFwiIDogayA+PSAyICYmIGsgPD0gNCA/IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIgOiBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiO1xufVxuXG4vLyB2MS44IGhvcnNlIG1hcmtldDogdGhlIHByaWNlIGlzIHNob3duIGJ5IGZhY3RvcnMgKGJyZWVkLCB0cmFpbmluZywgdHJ1c3QsXG4vLyB0cmFpdCwgbW9vZCwgY29tbWFuZHMsIGdyZWVuIGJvbnVzIGZvciBhIHdlbGwtZ3Jvb21lZCBob3JzZSkuXG5mdW5jdGlvbiBzaG93RGVhbChwbGF5ZXI6IGFueSwgaDogYW55LCBtb2RlOiBcImJ1eVwiIHwgXCJzZWxsXCIsIGJhY2s6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgY29uc3QgcGIgPSBBSS5wcmljZUJyZWFrZG93bihoKTtcbiAgY29uc3QgbGluZXMgPSBwYi5saW5lc1xuICAgIC5tYXAoKGwpID0+IGAke2wudiA+IDAgPyBcIlx1MDBBN2ErXCIgOiBsLnYgPCAwID8gXCJcdTAwQTdjXCIgOiBcIlx1MDBBNzdcIn0ke2wudn0gXHUwMEE3Zlx1MjAxNCAke2wucnV9JHtsLm5vdGUgPyBgIFx1MDBBN2EoJHtsLm5vdGV9KWAgOiBcIlwifWApXG4gICAgLmpvaW4oXCJcXG5cIik7XG4gIGNvbnN0IHRpdGxlID0gbW9kZSA9PT0gXCJidXlcIiA/IGBcdUQ4M0RcdURDMzQgXHUwNDFBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDOiAke1MuZW50aXR5TmFtZShoKX1gIDogYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEM6ICR7Uy5lbnRpdHlOYW1lKGgpfWA7XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtTLmJyZWVkTGFiZWwoaCl9XFxuXHUwMEE3N1x1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQ0XHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDMwXHUwNDNDOlxcbiR7bGluZXN9XFxuXHUwMEE3N1x1MDQxOFx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzRTogXHUwMEE3YSR7cGIudG90YWx9ICR7ZW1lcmFsZFdvcmQocGIudG90YWwpfVxcbmAgK1xuICAgIChtb2RlID09PSBcImJ1eVwiID8gXCJcdTAwQTc3XHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzJcdTA0M0VcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYuXCIgOiBcIlx1MDBBNzdcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQzXHUwNDM5XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMC4gXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCIFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0MzJcdTA0NEJcdTA0MzRcdTA0MzBcdTA0M0RcdTA0NEIgXHUwNDQxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzLlwiKTtcbiAgbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUodGl0bGUpXG4gICAgLmJvZHkoYm9keSlcbiAgICAuYnV0dG9uKG1vZGUgPT09IFwiYnV5XCIgPyBgXHUyNzA1IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MzdcdTA0MzAgJHtwYi50b3RhbH1gIDogYFx1MjcwNSBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDMwICR7cGIudG90YWx9YClcbiAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxRFx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzNFwiKVxuICAgIC5zaG93KHBsYXllcilcbiAgICAudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGlmIChzZWwgPT09IDEpIHtcbiAgICAgICAgICAgIGJhY2soKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgcHJpY2UgPSBBSS5wcmljZUJyZWFrZG93bihoKS50b3RhbDtcbiAgICAgICAgICBjb25zdCBuYW1lID0gUy5lbnRpdHlOYW1lKGgpO1xuICAgICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgICAgaWYgKG1vZGUgPT09IFwic2VsbFwiKSB7XG4gICAgICAgICAgICBoLnJlbW92ZSgpO1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIHByaWNlKTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDBBQiR7bmFtZX1cdTAwQkIgXHUwNDM3XHUwNDMwICR7cHJpY2V9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5gKTtcbiAgICAgICAgICAgIHF1ZXN0RXZlbnQocGxheWVyLCBcInNlbGxfYnJlZWRcIiwgYnIgPyBici5pZCA6IFwiXCIpO1xuICAgICAgICAgICAgZ3JhbnQocGxheWVyLCBcInRyYWRlclwiKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKGNvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIikgPCBwcmljZSkge1xuICAgICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZXQgbG9jOiBhbnk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIHByaWNlKSkge1xuICAgICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKS5pZDtcbiAgICAgICAgICAgIGNvbnN0IHRydXN0ID0gTWF0aC5tYXgoMSwgUy5ib25kT2YoaCkpO1xuICAgICAgICAgICAgY29uc3QgdGFnID0gaC5uYW1lVGFnO1xuICAgICAgICAgICAgY29uc3QgdHlwZUlkID0gaC50eXBlSWQ7XG4gICAgICAgICAgICBjb25zdCBhZG9wdGVkID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eSh0eXBlSWQsIGxvYyk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBhZG9wdGVkLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBTLm1hcmtUYW1lZChhZG9wdGVkKTtcbiAgICAgICAgICAgIGFkb3B0ZWQuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICAgICAgICBhZG9wdGVkLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgICAgICBhZG9wdGVkLnNldER5bmFtaWNQcm9wZXJ0eShTLksudHJhaXQsIHRyYWl0KTtcbiAgICAgICAgICAgIFMuc2V0TnVtKGFkb3B0ZWQsIFMuSy50cnVzdCwgdHJ1c3QpO1xuICAgICAgICAgICAgQUkuc2V0TW9vZChhZG9wdGVkLCBcImNhbG1cIik7XG4gICAgICAgICAgICBpZiAodGFnKSBhZG9wdGVkLm5hbWVUYWcgPSB0YWc7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBoLnJlbW92ZSgpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS40LCB6OiBsb2MueiB9KTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDFBXHUwNDQzXHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTAwQUIke25hbWV9XHUwMEJCIFx1MDQzN1x1MDQzMCAke3ByaWNlfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIhYCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSlcbiAgICAuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuZnVuY3Rpb24gb3BlblNlbGxNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEyLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSAmJiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyKSA9PT0gdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgaG9yc2VzID0gW107XG4gIH1cbiAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM2XHUwNDM4LlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgbGlzdCA9IGhvcnNlcy5zbGljZSgwLCAxMik7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1REMzNCBcdTA0MjBcdTA0NEJcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5XCIpXG4gICAgLmJvZHkoXG4gICAgICBcIlx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlxcblwiICtcbiAgICAgICAgXCJcdTAwQTc3XHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDRcdTA0MzBcdTA0M0FcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzBcdTA0M0M6IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMCArIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMCArIFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSArIFx1MDQ0NVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MCArIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSArIFx1MDQzQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0QiArIFx1MDQzN1x1MDQzNVx1MDQzQlx1MDQ1MVx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MzFcdTA0M0VcdTA0M0RcdTA0NDNcdTA0NDEgXHUwNDM3XHUwNDMwIFx1MDQ0M1x1MDQ0NVx1MDQzRVx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMuXFxuXCIgK1xuICAgICAgICBcIlx1MDBBNzdcdTA0MURcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0M1x1MDQzMlx1MDQzOFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDFcdTA0NEMgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyLlwiLFxuICAgICk7XG4gIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgZm9ybS5idXR0b24oYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSkgXHUyMDE0ICR7QUkucHJpY2VCcmVha2Rvd24oaCkudG90YWx9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMmApO1xuICB9XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQxRFx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzNFwiKTtcbiAgZm9ybVxuICAgIC5zaG93KHBsYXllcilcbiAgICAudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGlmIChzZWwgPT09IGxpc3QubGVuZ3RoKSB7XG4gICAgICAgICAgICBvcGVuVHJhZGVyTWVudShwbGF5ZXIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBoID0gbGlzdFtzZWxdO1xuICAgICAgICAgIGlmICghaCkgcmV0dXJuO1xuICAgICAgICAgIHNob3dEZWFsKHBsYXllciwgaCwgXCJzZWxsXCIsICgpID0+IG9wZW5TZWxsTWVudShwbGF5ZXIpKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pXG4gICAgLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVHJhZGVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgZGF5ID0gMDtcbiAgdHJ5IHtcbiAgICBkYXkgPSB3b3JsZC5nZXREYXkoKTtcbiAgfSBjYXRjaCB7XG4gICAgZGF5ID0gMDtcbiAgfVxuICBjb25zdCBvZmZlcnMgPSBUUkFERVJfT0ZGRVJTLm1hcCgobywgaSkgPT4gKHsgLi4ubywgY29zdDogZGF5UHJpY2UoZGF5LCBpLCBvLmJhc2UpIH0pKTtcbiAgLy8gdjEuODogaG9yc2VzIHRoYXQgdGhlIFdhbmRlcmluZyBUcmFkZXIgcmVhbGx5IGxlYWRzIG5lYXJieS5cbiAgbGV0IGxvdHM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgY29uc3QgdHJhZGVyID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiwgdHlwZTogXCJoczp0cmFkZXJcIiB9KVswXTtcbiAgICBpZiAodHJhZGVyKSB7XG4gICAgICBsb3RzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogdHJhZGVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjAsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmlsdGVyKChoOiBhbnkpID0+IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50cmFkZXIpID09PSB0cmFkZXIuaWQgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKVxuICAgICAgICAuc2xpY2UoMCwgNCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICBsb3RzID0gW107XG4gIH1cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNFXHVEREYzIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcIilcbiAgICAuYm9keShcbiAgICAgIFwiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0NEZcdTA0MzlcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0LCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICtcbiAgICAgICAgYFxcblx1MDBBNzdcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNEXHUwNDRGIChcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgJHtkYXl9KSBcdTIwMTQgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzNSBcdTA0NDNcdTA0NDJcdTA0NDBcdTA0M0UuYCArXG4gICAgICAgIChsb3RzLmxlbmd0aCA+IDAgPyBgXFxuXHUwMEE3N1x1MDQxRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0M0FcdTA0MzUgXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzMDogXHUwMEE3ZSR7bG90cy5sZW5ndGh9IFx1MDQzQlx1MDQzRVx1MDQ0OC5gIDogXCJcIikgK1xuICAgICAgICBcIlxcblwiICsgcXVlc3RTdW1tYXJ5KHBsYXllciksXG4gICAgKTtcbiAgZm9yIChjb25zdCBvIG9mIG9mZmVycykge1xuICAgIGNvbnN0IGFycm93ID0gby5jb3N0IDwgby5iYXNlID8gXCJcdUQ4M0RcdURDQzlcIiA6IG8uY29zdCA+IG8uYmFzZSA/IFwiXHVEODNEXHVEQ0M4XCIgOiBcIlwiO1xuICAgIGZvcm0uYnV0dG9uKGAke28ubmFtZX0gXHUyMDE0ICR7by5jb3N0fSAke2VtZXJhbGRXb3JkKG8uY29zdCl9ICR7YXJyb3d9YC50cmltKCkpO1xuICB9XG4gIGZvciAoY29uc3QgaCBvZiBsb3RzKSB7XG4gICAgY29uc3QgcHJpY2UgPSBBSS5wcmljZUJyZWFrZG93bihoKS50b3RhbDtcbiAgICBmb3JtLmJ1dHRvbihgXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0NDEgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDMwOiAke1MuYnJlZWRMYWJlbChoKX0gXHUyMDE0ICR7cHJpY2V9ICR7ZW1lcmFsZFdvcmQocHJpY2UpfWApO1xuICB9XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQzM0IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgKFx1MDQ0MFx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQzQSlcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDIzXHUwNDM5XHUwNDQyXHUwNDM4XCIpO1xuXG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChzZWwgPCBvZmZlcnMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgbyA9IG9mZmVyc1tzZWxdO1xuICAgICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIG8uY29zdCkpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChvLmJyZWVkKSB7XG4gICAgICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke28uYnJlZWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURENUEgXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHtCUkVFRFNfUlVbby5icmVlZF19YCk7XG4gICAgICAgICAgfSBlbHNlIGlmIChvLml0ZW0pIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgby5pdGVtLCBvLmNvdW50ID8/IDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPCBvZmZlcnMubGVuZ3RoICsgbG90cy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBoID0gbG90c1tzZWwgLSBvZmZlcnMubGVuZ3RoXTtcbiAgICAgICAgICBpZiAoaCkgc2hvd0RlYWwocGxheWVyLCBoLCBcImJ1eVwiLCAoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IG9mZmVycy5sZW5ndGggKyBsb3RzLmxlbmd0aCkge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblNlbGxNZW51KHBsYXllcikpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gb2ZmZXJzLmxlbmd0aCArIGxvdHMubGVuZ3RoICsgMSkge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuaW50ZXJmYWNlIFNob3BPZmZlciB7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGNvc3Q6IG51bWJlcjtcbiAgaXRlbTogc3RyaW5nO1xuICBjb3VudDogbnVtYmVyO1xufVxuXG5jb25zdCBGQVJSSUVSX09GRkVSUzogU2hvcE9mZmVyW10gPSBbXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDIsIGl0ZW06IFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTZcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiA0LCBpdGVtOiBcImhzOmlyb25faG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDUgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDUsIGl0ZW06IFwiaHM6Z29sZF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDEwXHUwNDNCXHUwNDNDXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogOCwgaXRlbTogXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MURcdTA0MzVcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCAxNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTQsIGl0ZW06IFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0RcdTA0NEZcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOndpbnRlcl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpsaWdodF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDIxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNSwgaXRlbTogXCJoczpzYWRkbGVfcmFjZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REZDNyBcdTA0MTFcdTA0M0VcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOnNhZGRsZV9iYXR0bGVcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpzYWRkbGVfcGFja1wiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REZDNyBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzJcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCAxMCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTAsIGl0ZW06IFwiaHM6c2FkZGxlX3JveWFsXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOmNvcHBlcl9ob3JzZV9hcm1vclwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgMTIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDEyLCBpdGVtOiBcImhzOmVtZXJhbGRfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDE4IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxOCwgaXRlbTogXCJoczpuZXRoZXJpdGVfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdURFQTIgXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAzLCBpdGVtOiBcImhzOndoaXBcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdURFQTIgXHUwNDFCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MjAxNCA0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiA0LCBpdGVtOiBcImhzOmxhc3NvXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVEQ0RDIFx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUyMDE0IDMgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDMsIGl0ZW06IFwiaHM6aG9yc2Vfc2Nyb2xsXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVEQ0ExIFx1MDQyNFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCA0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiA0LCBpdGVtOiBcImhzOnNhZGRsZV9sYW1wXCIsIGNvdW50OiAxIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkZhcnJpZXJNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1REQyOCBcdTA0MUNcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzVcdTA0NDAtXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXCIpXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QiwgXHUwNDQxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwLCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEUgXHUwNDM4IFx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0M1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0Qi5cXG5cdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2FcIiArIGNvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIikgKyBcIlxcblwiICsgcXVlc3RTdW1tYXJ5KHBsYXllcikpO1xuICBmb3IgKGNvbnN0IG8gb2YgRkFSUklFUl9PRkZFUlMpIGZvcm0uYnV0dG9uKG8ubGFiZWwpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzQ1x1REYzRSBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURGRUIgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDggXHUwNDNBXHUwNDNFXHUwNDM2XHUwNDM4IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MjNcdTA0MzlcdTA0NDJcdTA0MzhcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA8IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IG8gPSBGQVJSSUVSX09GRkVSU1tzZWxdO1xuICAgICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIG8uY29zdCkpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgby5pdGVtLCBvLmNvdW50KTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCkge1xuICAgICAgICAgIGlmICh0YWtlSXRlbShwbGF5ZXIsIFwiaHM6b2F0c1wiLCAxNikpIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyKTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIH0gZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAuXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoICsgMSkge1xuICAgICAgICAgIGlmICh0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmxlYXRoZXJcIiwgOCkpIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAzKTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIH0gZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGggKyAyKSB7XG4gICAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllcikpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuXG5leHBvcnQgeyBzaG93U2Nyb2xsIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgQlJFRURTLCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgZ3JhbnQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcblxuZXhwb3J0IGludGVyZmFjZSBBY3RpdmVRdWVzdCB7XG4gIGlkOiBzdHJpbmc7XG4gIGJyZWVkPzogc3RyaW5nO1xuICBwcm9nOiBudW1iZXI7XG4gIGRvbmU/OiBib29sZWFuO1xuICB0cj86IG51bWJlcjtcbiAgdHo/OiBudW1iZXI7XG4gIHQwPzogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUXVlc3REZWYge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogKHE6IEFjdGl2ZVF1ZXN0KSA9PiBzdHJpbmc7XG4gIGRlc2M6IChxOiBBY3RpdmVRdWVzdCkgPT4gc3RyaW5nO1xuICBuZWVkOiBudW1iZXI7XG4gIGVtZXJhbGRzOiBudW1iZXI7XG4gIHJld2FyZDogW3N0cmluZywgbnVtYmVyXVtdO1xufVxuXG5jb25zdCBOT1JNQUxfQlJFRURTID0gW1xuICBcImFyYWJpYW5cIiwgXCJha2hhbF90ZWtlXCIsIFwiZnJpZXNpYW5cIiwgXCJzaGlyZVwiLCBcImNseWRlc2RhbGVcIixcbiAgXCJtdXN0YW5nXCIsIFwiYXBwYWxvb3NhXCIsIFwiYW5kYWx1c2lhblwiLCBcImljZWxhbmRpY1wiLCBcImhhZmxpbmdlclwiLFxuXTtcblxuY29uc3QgUVVFU1RTOiBRdWVzdERlZltdID0gW1xuICB7XG4gICAgaWQ6IFwib2F0c1wiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQzNVx1MDQ0MVx1MDQzOCAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAgKFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ1MVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQxXHUwNDM1XHUwNDNDXHUwNDRGXHUwNDNEIFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCwgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NEIpIFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzVcdTA0NDFcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFLlwiLFxuICAgIG5lZWQ6IDE2LFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOnN1Z2FyX2N1YmVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiem9tYmllXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDM5IFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOCBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0VcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDMyIFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOCwgXHUwNDNBXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDMyXHUwNDQwXHUwNDMwLCBcdTA0NDNcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEYuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJyaWRlXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyA0MDAgXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDMyXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0M0FcdTA0MzBcdTA0NDdcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0NEVcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4OiBcdTA0M0ZcdTA0NDNcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRVx1MDQzQyBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxXHUwNDMwXHUwNDNDLlwiLFxuICAgIG5lZWQ6IDQwMCxcbiAgICBlbWVyYWxkczogNSxcbiAgICByZXdhcmQ6IFtbXCJoczpvYXRfbWFzaFwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJzZWxsX2JyZWVkXCIsXG4gICAgdGl0bGU6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHticmVlZFJ1KHEuYnJlZWQpfVx1MDBCQmAsXG4gICAgZGVzYzogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM1XHUwNDNDXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke2JyZWVkUnUocS5icmVlZCl9XHUwMEJCLmAsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNixcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCAzXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJzYXZlXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDIxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDM4IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzAgXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDM4LlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDUsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJteXRoaWNcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUVcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzBcdTA0MzkgXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwLCBcdTA0M0ZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzAsIFx1MDQzOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1x1MDQzMC5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiAxMCxcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdLCBbXCJoczpteXRoaWNfaG9yblwiLCAxXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJmZWVkNVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRFx1MDQzMFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCA1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOVwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzMlx1MDQzQVx1MDQ0M1x1MDQ0MVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Rlx1MDQzQ1x1MDQzODogXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFLCBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEMsIFx1MDQzRVx1MDQzMlx1MDQ1MVx1MDQ0MSwgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwLCBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzAuXCIsXG4gICAgbmVlZDogNSxcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczpzdWdhcl9jdWJlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcImNhcmF2YW5cIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEIFx1MDQzNFx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzhcIixcbiAgICBkZXNjOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOCBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0M0VcdTA0MzJcdTA0NDNcdTA0NEUgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDQzIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzBcdTA0M0QgXHUwNDNBIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzNSBYICR7TWF0aC5yb3VuZChxLnRyID8/IDApfSwgWiAke01hdGgucm91bmQocS50eiA/PyAwKX0uYCxcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA4LFxuICAgIHJld2FyZDogW1tcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLCBbXCJoczpvYXRfbWFzaFwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJmb2FsXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzNS4gXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzNVx1MDQzM1x1MDQzRSBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzNS5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA2LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl1dLFxuICB9LFxuXTtcblxuZnVuY3Rpb24gc3Bhd25Mb3N0Rm9hbChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IG5vcm1hbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICBjb25zdCBiciA9IG5vcm1hbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBub3JtYWwubGVuZ3RoKV07XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDMyICsgTWF0aC5yYW5kb20oKSAqIDIwO1xuICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICBjb25zdCB4ID0gTWF0aC5mbG9vcihsb2MueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKGxvYy56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gICAgbGV0IHkgPSBNYXRoLmZsb29yKGxvYy55KTtcbiAgICBjb25zdCBkaW0gPSBwbGF5ZXIuZGltZW5zaW9uO1xuICAgIGZvciAobGV0IGR5ID0gMTI7IGR5ID49IC0xMjsgZHktLSkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHgsIHk6IE1hdGguZmxvb3IobG9jLnkpICsgZHksIHogfSk7XG4gICAgICBpZiAoYiAmJiBiLmlzU29saWQpIHtcbiAgICAgICAgeSA9IE1hdGguZmxvb3IobG9jLnkpICsgZHkgKyAxO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgZm9hbCA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHg6IHggKyAwLjUsIHksIHo6IHogKyAwLjUgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwudHJpZ2dlckV2ZW50KFwibWluZWNyYWZ0OmVudGl0eV9ib3JuXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGZvYWwuYWRkVGFnKFwiaHNfbG9zdF9mb2FsXCIpO1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCwgcGxheWVyLmlkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgZm9hbC5uYW1lVGFnID0gXCJcdTA0MUZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBXCI7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgY29uc3QgbnMgPSB4ID4gbG9jLnggPyAoeiA+IGxvYy56ID8gXCJcdTA0NEVcdTA0MzNcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIgOiBcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRS1cdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0FcIikgOiAoeiA+IGxvYy56ID8gXCJcdTA0NEVcdTA0MzNcdTA0M0UtXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XCIgOiBcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRS1cdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIik7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDE2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBIFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzIgJHtNYXRoLnJvdW5kKGRpc3QpfSBcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDUgXHUwNDNEXHUwNDMwICR7bnN9IChYICR7eH0sIFogJHt6fSkuYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGJyZWVkUnUoaWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHN0cmluZyB7XG4gIGlmICghaWQpIHJldHVybiBcIj9cIjtcbiAgY29uc3QgYiA9IGdldEJyZWVkKGlkKTtcbiAgcmV0dXJuIGIgPyBiLm5hbWUucnUgOiBpZDtcbn1cblxuZnVuY3Rpb24gZGVmT2YoaWQ6IHN0cmluZyk6IFF1ZXN0RGVmIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIFFVRVNUUy5maW5kKChxKSA9PiBxLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRRdWVzdChwbGF5ZXI6IGFueSk6IEFjdGl2ZVF1ZXN0IHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksucXVlc3QpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKCFyYXcpIHJldHVybiB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgY29uc3QgcSA9IEpTT04ucGFyc2UocmF3KSBhcyBBY3RpdmVRdWVzdDtcbiAgICByZXR1cm4gcSAmJiB0eXBlb2YgcS5pZCA9PT0gXCJzdHJpbmdcIiA/IHEgOiB1bmRlZmluZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZVF1ZXN0KHBsYXllcjogYW55LCBxOiBBY3RpdmVRdWVzdCB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLnF1ZXN0LCBxID8gSlNPTi5zdHJpbmdpZnkocSkgOiB1bmRlZmluZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBxQ291bnQocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBjID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBpZiAoIWMpIHJldHVybiAwO1xuICAgIGxldCBuID0gMDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCAmJiBpdC50eXBlSWQgPT09IHR5cGVJZCkgbiArPSBpdC5hbW91bnQ7XG4gICAgfVxuICAgIHJldHVybiBuO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gMDtcbiAgfVxufVxuXG5mdW5jdGlvbiBxVGFrZShwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50OiBudW1iZXIpOiBib29sZWFuIHtcbiAgaWYgKHFDb3VudChwbGF5ZXIsIHR5cGVJZCkgPCBjb3VudCkgcmV0dXJuIGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGMgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGlmICghYykgcmV0dXJuIGZhbHNlO1xuICAgIGxldCBsZWZ0ID0gY291bnQ7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemUgJiYgbGVmdCA+IDA7IGkrKykge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gdHlwZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICB9XG4gICAgcmV0dXJuIGxlZnQgPT09IDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5mdW5jdGlvbiBxR2l2ZShwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyPy5hZGRJdGVtKG5ldyBJdGVtU3RhY2sodHlwZUlkLCBjb3VudCkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBwcm9ncmVzc09mKHBsYXllcjogYW55LCBxOiBBY3RpdmVRdWVzdCk6IG51bWJlciB7XG4gIGlmIChxLmlkID09PSBcIm9hdHNcIikgcmV0dXJuIE1hdGgubWluKDE2LCBxQ291bnQocGxheWVyLCBcImhzOm9hdHNcIikpO1xuICByZXR1cm4gTWF0aC5taW4oZGVmT2YocS5pZCk/Lm5lZWQgPz8gMSwgcS5wcm9nKTtcbn1cblxuZnVuY3Rpb24gaXNEb25lKHBsYXllcjogYW55LCBxOiBBY3RpdmVRdWVzdCk6IGJvb2xlYW4ge1xuICByZXR1cm4gcS5kb25lID09PSB0cnVlIHx8IHByb2dyZXNzT2YocGxheWVyLCBxKSA+PSAoZGVmT2YocS5pZCk/Lm5lZWQgPz8gMSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBxdWVzdEV2ZW50KHBsYXllcjogYW55LCBraW5kOiBzdHJpbmcsIGRhdGE/OiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkgcmV0dXJuO1xuICBsZXQgY2hhbmdlZCA9IGZhbHNlO1xuICBjb25zdCBtYXRjaCA9IHEuaWQgPT09IGtpbmQgfHwgKHEuaWQgPT09IFwiZmVlZDVcIiAmJiBraW5kID09PSBcImZlZWRcIik7XG4gIGlmIChtYXRjaCkge1xuICAgIGlmIChraW5kID09PSBcInNlbGxfYnJlZWRcIikge1xuICAgICAgaWYgKGRhdGEgJiYgcS5icmVlZCA9PT0gZGF0YSkge1xuICAgICAgICBxLnByb2cgPSAxO1xuICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09IFwiZmVlZFwiKSB7XG4gICAgICBpZiAoIXEuZG9uZSkge1xuICAgICAgICBxLnByb2cgPSBNYXRoLm1pbihkZWZPZihxLmlkKT8ubmVlZCA/PyA1LCBxLnByb2cgKyAxKTtcbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kICE9PSBcInJpZGVcIiAmJiAhcS5kb25lKSB7XG4gICAgICBxLnByb2cgPSAxO1xuICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgfVxuICB9XG4gIGlmIChjaGFuZ2VkKSB7XG4gICAgY29uc3QgZG9uZSA9IGlzRG9uZShwbGF5ZXIsIHEpO1xuICAgIGlmIChkb25lKSBxLmRvbmUgPSB0cnVlO1xuICAgIHNhdmVRdWVzdChwbGF5ZXIsIHEpO1xuICAgIGlmIChkb25lKSBub3RpZnlEb25lKHBsYXllciwgcSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gbm90aWZ5RG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcwNSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEOiAke2QgPyBkLnRpdGxlKHEpIDogcS5pZH0uIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcdTA0NDMhYCk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrUXVlc3RzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IG1vdW50ZWQgPSBmYWxzZTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgciA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgICBtb3VudGVkID0gISEociAmJiByLmVudGl0eVJpZGluZ09uKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIG1vdW50ZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgbG9jID0gcC5sb2NhdGlvbjtcbiAgICBsZXQgbGFzdDogbnVtYmVyW10gfCB1bmRlZmluZWQ7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IHAuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UG9zKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAocmF3KSBsYXN0ID0gcmF3LnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxhc3QgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGNvbnN0IHEgPSBnZXRRdWVzdChwKTtcbiAgICBpZiAobW91bnRlZCAmJiBsYXN0ICYmIHEgJiYgcS5pZCA9PT0gXCJyaWRlXCIgJiYgIXEuZG9uZSkge1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgobG9jLnggLSBsYXN0WzBdKSAqKiAyICsgKGxvYy56IC0gbGFzdFsyXSkgKiogMik7XG4gICAgICBpZiAoZCA+IDAuNSAmJiBkIDwgMjUpIHtcbiAgICAgICAgcS5wcm9nID0gTWF0aC5yb3VuZCgocS5wcm9nICsgZCkgKiAxMCkgLyAxMDtcbiAgICAgICAgaWYgKHEucHJvZyA+PSA0MDApIHtcbiAgICAgICAgICBxLmRvbmUgPSB0cnVlO1xuICAgICAgICAgIG5vdGlmeURvbmUocCwgcSk7XG4gICAgICAgIH1cbiAgICAgICAgc2F2ZVF1ZXN0KHAsIHEpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAobW91bnRlZCAmJiBxICYmIHEuaWQgPT09IFwib2F0c1wiICYmICFxLmRvbmUpIHtcbiAgICAgIC8vIG9hdHMgcHJvZ3Jlc3MgaXMgY291bnRlZCBmcm9tIHRoZSBpbnZlbnRvcnkgd2hlbiBuZWVkZWRcbiAgICB9XG4gICAgaWYgKG1vdW50ZWQgJiYgcSAmJiBxLmlkID09PSBcImNhcmF2YW5cIiAmJiAhcS5kb25lICYmIHEudHIgIT09IHVuZGVmaW5lZCAmJiBxLnR6ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxvYy54IC0gcS50cikgKiogMiArIChsb2MueiAtIHEudHopICoqIDIpO1xuICAgICAgaWYgKGQgPCA4KSB7XG4gICAgICAgIGxldCBwdWxsOiBhbnk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgaCA9IChwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55KT8uZW50aXR5UmlkaW5nT247XG4gICAgICAgICAgcHVsbCA9IGg/LmdldER5bmFtaWNQcm9wZXJ0eShTLksucHVsbCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIHB1bGwgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHB1bGwpIHtcbiAgICAgICAgICBxLmRvbmUgPSB0cnVlO1xuICAgICAgICAgIG5vdGlmeURvbmUocCwgcSk7XG4gICAgICAgICAgc2F2ZVF1ZXN0KHAsIHEpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDIyXHUwNDRCIFx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzUhIFx1MDQxRFx1MDQzRSBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzAgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAocSAmJiBxLmlkID09PSBcImZvYWxcIiAmJiAhcS5kb25lKSB7XG4gICAgICBsZXQgZm9hbDogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgZm9hbCA9IHAuZGltZW5zaW9uXG4gICAgICAgICAgLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbG9zdF9mb2FsXCJdLCBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogOTAgfSlcbiAgICAgICAgICAuZmluZCgoZTogYW55KSA9PiBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCkgPT09IHAuaWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGZvYWwgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIWZvYWwpIHtcbiAgICAgICAgaWYgKCFxLnQwIHx8IERhdGUubm93KCkgLSBxLnQwID4gMzAwMDApIHtcbiAgICAgICAgICBzcGF3bkxvc3RGb2FsKHApO1xuICAgICAgICAgIHEudDAgPSBEYXRlLm5vdygpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZHggPSBmb2FsLmxvY2F0aW9uLnggLSBsb2MueDtcbiAgICAgICAgY29uc3QgZHogPSBmb2FsLmxvY2F0aW9uLnogLSBsb2MuejtcbiAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMzYpIHtcbiAgICAgICAgICBxLmRvbmUgPSB0cnVlO1xuICAgICAgICAgIG5vdGlmeURvbmUocCwgcSk7XG4gICAgICAgICAgc2F2ZVF1ZXN0KHAsIHEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBwLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFBvcywgYCR7bG9jLnh9LCR7bG9jLnl9LCR7bG9jLnp9YCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHF1ZXN0U3VtbWFyeShwbGF5ZXI6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHJldHVybiBcIlx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDI6IFx1MDBBN2ZcdTA0M0RcdTA0MzVcdTA0NDIgKFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDQzIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzMCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwKVwiO1xuICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gIGlmICghZCkgcmV0dXJuIFwiXCI7XG4gIGNvbnN0IHByb2cgPSBwcm9ncmVzc09mKHBsYXllciwgcSk7XG4gIGNvbnN0IG1hcmsgPSBpc0RvbmUocGxheWVyLCBxKSA/IFwiXHUwMEE3YVx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0M0EgXHUwNDQxXHUwNDM0XHUwNDMwXHUwNDQ3XHUwNDM1XCIgOiBgXHUwMEE3ZSR7TWF0aC5mbG9vcihwcm9nKX0vJHtkLm5lZWR9YDtcbiAgcmV0dXJuIGBcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyOiBcdTAwQTdmJHtkLnRpdGxlKHEpfSBcdTAwQTc3KCR7bWFya31cdTAwQTc3KWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhY2NlcHRSYW5kb21RdWVzdChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgbGFzdCA9IFwiXCI7XG4gIHRyeSB7XG4gICAgbGFzdCA9IChwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UXVlc3QpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gXCJcIjtcbiAgfSBjYXRjaCB7XG4gICAgbGFzdCA9IFwiXCI7XG4gIH1cbiAgY29uc3QgcG9vbCA9IFFVRVNUUy5maWx0ZXIoKHEpID0+IHEuaWQgIT09IGxhc3QpO1xuICBjb25zdCBkID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldO1xuICBjb25zdCBxOiBBY3RpdmVRdWVzdCA9IHsgaWQ6IGQuaWQsIHByb2c6IDAgfTtcbiAgaWYgKGQuaWQgPT09IFwic2VsbF9icmVlZFwiKSBxLmJyZWVkID0gTk9STUFMX0JSRUVEU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBOT1JNQUxfQlJFRURTLmxlbmd0aCldO1xuICBpZiAoZC5pZCA9PT0gXCJjYXJhdmFuXCIpIHtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMTEwICsgTWF0aC5yYW5kb20oKSAqIDcwO1xuICAgIHEudHIgPSBNYXRoLnJvdW5kKHBsYXllci5sb2NhdGlvbi54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgcS50eiA9IE1hdGgucm91bmQocGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgfVxuICBpZiAoZC5pZCA9PT0gXCJmb2FsXCIpIHEudDAgPSBEYXRlLm5vdygpO1xuICBzYXZlUXVlc3QocGxheWVyLCBxKTtcbiAgaWYgKGQuaWQgPT09IFwiZm9hbFwiKSBzcGF3bkxvc3RGb2FsKHBsYXllcik7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFF1ZXN0LCBkLmlkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENEQyBcdTA0MURcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyOiAke2QudGl0bGUocSl9YCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0dXJuSW5RdWVzdChwbGF5ZXI6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDREMgXHUwNDIzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RiBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgaWYgKCFkKSByZXR1cm4gZmFsc2U7XG4gIGlmICghaXNEb25lKHBsYXllciwgcSkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0RDIFx1MDQxNVx1MDQ0OVx1MDQ1MSBcdTA0M0RcdTA0MzUgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNFOiAke01hdGguZmxvb3IocHJvZ3Jlc3NPZihwbGF5ZXIsIHEpKX0vJHtkLm5lZWR9YCk7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIGlmIChxLmlkID09PSBcIm9hdHNcIiAmJiAhcVRha2UocGxheWVyLCBcImhzOm9hdHNcIiwgZC5uZWVkKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAgXHUwNDMyIFx1MDQzOFx1MDQzRFx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzNS5cIik7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHFHaXZlKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBkLmVtZXJhbGRzKTtcbiAgZm9yIChjb25zdCBbaWQsIG5dIG9mIGQucmV3YXJkKSBxR2l2ZShwbGF5ZXIsIGlkLCBuKTtcbiAgc2F2ZVF1ZXN0KHBsYXllciwgdW5kZWZpbmVkKTtcbiAgaWYgKHEuaWQgPT09IFwiZm9hbFwiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGZvYWwgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xvc3RfZm9hbFwiXSwgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEyIH0pXG4gICAgICAgIC5maW5kKChlOiBhbnkpID0+IGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsKSA9PT0gcGxheWVyLmlkKTtcbiAgICAgIGlmIChmb2FsKSB7XG4gICAgICAgIGZvYWwucmVtb3ZlVGFnKFwiaHNfbG9zdF9mb2FsXCIpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCwgdW5kZWZpbmVkKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgICAgICBTLnNldE51bShmb2FsLCBTLksudHJ1c3QsIDIpO1xuICAgICAgICBmb2FsLm5hbWVUYWcgPSBcIlx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ1MVx1MDQzRFx1MDQ0Qlx1MDQ0OFwiO1xuICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBmb2FsLmxvY2F0aW9uLngsIHk6IGZvYWwubG9jYXRpb24ueSArIDEsIHo6IGZvYWwubG9jYXRpb24ueiB9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBncmFudChwbGF5ZXIsIFwiZm9hbF9mb3VuZFwiKTtcbiAgfVxuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmxldmVsdXBcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzYgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyIFx1MDQ0MVx1MDQzNFx1MDQzMFx1MDQzRCEgXHUwNDFEXHUwNDMwXHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwOiAke2QuZW1lcmFsZHN9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4LmApO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5RdWVzdE1lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKS50aXRsZShcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NEIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDM4XCIpO1xuICBpZiAocSkge1xuICAgIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgICBpZiAoZCkge1xuICAgICAgY29uc3QgZG9uZSA9IGlzRG9uZShwbGF5ZXIsIHEpO1xuICAgICAgY29uc3QgcHJvZyA9IHByb2dyZXNzT2YocGxheWVyLCBxKTtcbiAgICAgIGZvcm1cbiAgICAgICAgLmJvZHkoXG4gICAgICAgICAgYFx1MDBBN2wke2QudGl0bGUocSl9XFxuXHUwMEE3clx1MDBBNzcke2QuZGVzYyhxKX1cXG5cXG5cdTAwQTc3XHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQxOiAke2RvbmUgPyBcIlx1MDBBN2FcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0VcIiA6IGBcdTAwQTdlJHtNYXRoLmZsb29yKHByb2cpfS8ke2QubmVlZH1gfVxcblx1MDBBNzdcdTA0MURcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6IFx1MDBBN2Eke2QuZW1lcmFsZHN9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlx1MDBBNzdgICtcbiAgICAgICAgICAgIChkLnJld2FyZC5sZW5ndGggPiAwID8gXCIgXHUwNDM4IFwiICsgZC5yZXdhcmQubWFwKChbaWQsIG5dKSA9PiBgJHtpZC5yZXBsYWNlKFwibWluZWNyYWZ0OlwiLCBcIlwiKS5yZXBsYWNlKFwiaHM6XCIsIFwiXCIpfSB4JHtufWApLmpvaW4oXCIsIFwiKSA6IFwiXCIpLFxuICAgICAgICApXG4gICAgICAgIC5idXR0b24oZG9uZSA/IFwiXHUyNzA1IFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIiA6IFwiXHUyM0YzIFx1MDQxNVx1MDQ0OVx1MDQ1MSBcdTA0M0RcdTA0MzUgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNFXCIpXG4gICAgICAgIC5idXR0b24oXCJcdTIxQTkgXHUwNDFFXHUwNDQyXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDQyXHUwNDRDXHUwNDQxXHUwNDRGIFx1MDQzRVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzBcIilcbiAgICAgICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gICAgICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgICAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBpZiAocmVzLnNlbGVjdGlvbiA9PT0gMCkgdHVybkluUXVlc3QocGxheWVyKTtcbiAgICAgICAgICAgIGVsc2UgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDEpIHtcbiAgICAgICAgICAgICAgc2F2ZVF1ZXN0KHBsYXllciwgdW5kZWZpbmVkKTtcbiAgICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyIFx1MDQzRVx1MDQ0Mlx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9XG4gIGZvcm1cbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDNEXHUwNDM1XHUwNDQyLiBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDNFXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNSBcdTIwMTQgXHUwNDNEXHUwNDMwXHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwOiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0NEIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiKVxuICAgIC5idXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDEyXHUwNDM3XHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIilcbiAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAocmVzLnNlbGVjdGlvbiA9PT0gMCkgYWNjZXB0UmFuZG9tUXVlc3QocGxheWVyKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG4iLCAiaW1wb3J0IHsgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0IHsgQlJFRURTIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWNoRGVmIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgZGVzYzogc3RyaW5nO1xuICB4cDogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgQUNISUVWRU1FTlRTOiBBY2hEZWZbXSA9IFtcbiAgeyBpZDogXCJmaXJzdF9yaWRlXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0MzVcdTA0MzdcdTA0MzRcIiwgZGVzYzogXCJcdTA0MjFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMuXCIsIHhwOiAxNSB9LFxuICB7IGlkOiBcInRodW5kZXJcIiwgdGl0bGU6IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDNCIFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQy1cdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEZcIiwgZGVzYzogXCJcdTA0MUVcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzBcdTA0MzkgXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFx1MDQzMC5cIiwgeHA6IDUwIH0sXG4gIHsgaWQ6IFwidGFtZXJcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4XHUwNDNCIFx1MDQzMlx1MDQ0MVx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEJcIiwgZGVzYzogXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzggMTAgXHUwNDNFXHUwNDMxXHUwNDRCXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIsIHhwOiAxNTAgfSxcbiAgeyBpZDogXCJyZWFyXCIsIHRpdGxlOiBcIlx1MDQxRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEJcIiwgZGVzYzogXCJcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0MzhcdTA0M0NcdTA0MzggXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEIgXHUwNDMyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzNS5cIiwgeHA6IDIwIH0sXG4gIHsgaWQ6IFwiYnJlZWRlclwiLCB0aXRsZTogXCJcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDQ3XHUwNDM4IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDM0XHUwNDMyXHUwNDQzXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIiwgeHA6IDQwIH0sXG4gIHsgaWQ6IFwiY2FydFwiLCB0aXRsZTogXCJcdTA0MUFcdTA0MzBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzBcdTA0M0RcIiwgZGVzYzogXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDNBXHUwNDQzIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIsIHhwOiAyNSB9LFxuICB7IGlkOiBcImZvYWxfZm91bmRcIiwgdGl0bGU6IFwiXHUwNDIxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ0Rlx1MDQ0MlwiLCBkZXNjOiBcIlx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NDMuXCIsIHhwOiAzMCB9LFxuICB7IGlkOiBcInRyYWRlclwiLCB0aXRsZTogXCJcdTA0MjJcdTA0M0VcdTA0NDBcdTA0MzNcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDZcIiwgZGVzYzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzNVx1MDQzQ1x1MDQ0MyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMuXCIsIHhwOiAzMCB9LFxuICB7IGlkOiBcImxlZ2VuZFwiLCB0aXRsZTogXCJcdTA0MUJcdTA0MzVcdTA0MzNcdTA0MzVcdTA0M0RcdTA0MzRcdTA0MzAgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDM4XCIsIGRlc2M6IFwiXHUwNDIxXHUwNDNFXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQ0MVx1MDQzNSBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGLlwiLCB4cDogMTAwIH0sXG5dO1xuXG5jb25zdCBOT1JNQUxfQlJFRURfSURTID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpLm1hcCgoYikgPT4gYi5pZCk7XG5cbmZ1bmN0aW9uIGxvYWQocGxheWVyOiBhbnkpOiBSZWNvcmQ8c3RyaW5nLCBib29sZWFuPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYWNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiB7fTtcbiAgICBjb25zdCBkYXRhID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIHJldHVybiBkYXRhICYmIHR5cGVvZiBkYXRhID09PSBcIm9iamVjdFwiID8gZGF0YSA6IHt9O1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4ge307XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZShwbGF5ZXI6IGFueSwgZGF0YTogUmVjb3JkPHN0cmluZywgYm9vbGVhbj4pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hY2gsIEpTT04uc3RyaW5naWZ5KGRhdGEpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhc0FjaChwbGF5ZXI6IGFueSwgaWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gbG9hZChwbGF5ZXIpW2lkXSA9PT0gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdyYW50KHBsYXllcjogYW55LCBpZDogc3RyaW5nKTogdm9pZCB7XG4gIGlmICghcGxheWVyIHx8IHR5cGVvZiBwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5ICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybjtcbiAgY29uc3QgZGVmID0gQUNISUVWRU1FTlRTLmZpbmQoKGEpID0+IGEuaWQgPT09IGlkKTtcbiAgaWYgKCFkZWYpIHJldHVybjtcbiAgY29uc3QgZGF0YSA9IGxvYWQocGxheWVyKTtcbiAgaWYgKGRhdGFbaWRdKSByZXR1cm47XG4gIGRhdGFbaWRdID0gdHJ1ZTtcbiAgc2F2ZShwbGF5ZXIsIGRhdGEpO1xuICB0cnkge1xuICAgIHBsYXllci5hZGRFeHBlcmllbmNlKGRlZi54cCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNiBcdTA0MTRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzU6ICR7ZGVmLnRpdGxlfSAoKyR7ZGVmLnhwfSBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0MzApYCk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5sZXZlbHVwXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoaWQgIT09IFwibGVnZW5kXCIpIHtcbiAgICBjb25zdCB0b3RhbCA9IEFDSElFVkVNRU5UUy5maWx0ZXIoKGEpID0+IGEuaWQgIT09IFwibGVnZW5kXCIpLmV2ZXJ5KChhKSA9PiBsb2FkKHBsYXllcilbYS5pZF0gPT09IHRydWUpO1xuICAgIGlmICh0b3RhbCkgZ3JhbnQocGxheWVyLCBcImxlZ2VuZFwiKTtcbiAgfVxufVxuXG5mdW5jdGlvbiB0YW1lZEJyZWVkcyhwbGF5ZXI6IGFueSk6IHN0cmluZ1tdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5icmVlZHMpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheShhcnIpID8gYXJyLmZpbHRlcigoeCkgPT4gdHlwZW9mIHggPT09IFwic3RyaW5nXCIpIDogW107XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkVGFtZWRCcmVlZChwbGF5ZXI6IGFueSwgYnJlZWRJZDogc3RyaW5nIHwgdW5kZWZpbmVkKTogdm9pZCB7XG4gIGlmICghcGxheWVyIHx8ICFicmVlZElkKSByZXR1cm47XG4gIGlmICghTk9STUFMX0JSRUVEX0lEUy5pbmNsdWRlcyhicmVlZElkKSkgcmV0dXJuO1xuICBjb25zdCBsaXN0ID0gdGFtZWRCcmVlZHMocGxheWVyKTtcbiAgaWYgKGxpc3QuaW5jbHVkZXMoYnJlZWRJZCkpIHJldHVybjtcbiAgbGlzdC5wdXNoKGJyZWVkSWQpO1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmJyZWVkcywgSlNPTi5zdHJpbmdpZnkobGlzdCkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoTk9STUFMX0JSRUVEX0lEUy5ldmVyeSgoaWQpID0+IGxpc3QuaW5jbHVkZXMoaWQpKSkgZ3JhbnQocGxheWVyLCBcInRhbWVyXCIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkUmlkZShwbGF5ZXI6IGFueSwgYnI6IHsgaWQ/OiBzdHJpbmc7IG15dGhpY2FsPzogYm9vbGVhbiB9IHwgdW5kZWZpbmVkKTogdm9pZCB7XG4gIGdyYW50KHBsYXllciwgXCJmaXJzdF9yaWRlXCIpO1xuICBpZiAoYnIgJiYgYnIubXl0aGljYWwpIGdyYW50KHBsYXllciwgXCJ0aHVuZGVyXCIpO1xuICBpZiAoYnIgJiYgYnIuaWQpIHJlY29yZFRhbWVkQnJlZWQocGxheWVyLCBici5pZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQWNoaWV2ZW1lbnRzTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBkYXRhID0gbG9hZChwbGF5ZXIpO1xuICBjb25zdCBsaW5lcyA9IEFDSElFVkVNRU5UUy5tYXAoKGEpID0+IGAke2RhdGFbYS5pZF0gPyBcIlx1MDBBN2FcdTI3MTRcIiA6IFwiXHUwMEE3N1x1MjcxNlwifSBcdTAwQTdmJHthLnRpdGxlfSBcdTAwQTc3KCske2EueHB9IFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzMClcXG5cdTAwQTc3ICAgJHthLmRlc2N9YCk7XG4gIGNvbnN0IGRvbmUgPSBBQ0hJRVZFTUVOVFMuZmlsdGVyKChhKSA9PiBkYXRhW2EuaWRdKS5sZW5ndGg7XG4gIGNvbnN0IGJvZHkgPSBgXHUwMEE3N1x1MDQxMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRTogXHUwMEE3ZSR7ZG9uZX0vJHtBQ0hJRVZFTUVOVFMubGVuZ3RofVxcblxcbiR7bGluZXMuam9pbihcIlxcblwiKX1gO1xuICBuZXcgQWN0aW9uRm9ybURhdGEoKS50aXRsZShcIlx1RDgzQ1x1REZDNiBcdTA0MTRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEZcIikuYm9keShib2R5KS5idXR0b24oXCJPS1wiKS5zaG93KHBsYXllcikuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbiAgc3lzdGVtLnJ1bigoKSA9PiB1bmRlZmluZWQpO1xufVxuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEsIE1vZGFsRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IG9wZW5BY2hpZXZlbWVudHNNZW51IH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5cbmNvbnN0IElURU1fUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0Om9ha19wbGFua3NcIjogXCJcdTA0MTRcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzhcIixcbiAgXCJtaW5lY3JhZnQ6Y29iYmxlc3RvbmVcIjogXCJcdTA0MTFcdTA0NDNcdTA0M0JcdTA0NEJcdTA0MzZcdTA0M0RcdTA0MzhcdTA0M0FcIixcbiAgXCJtaW5lY3JhZnQ6YXBwbGVcIjogXCJcdTA0MkZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6YnJlYWRcIjogXCJcdTA0MjVcdTA0M0JcdTA0MzVcdTA0MzFcIixcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogXCJcdTA0MUZcdTA0NDhcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NDZcdTA0MzBcIixcbiAgXCJtaW5lY3JhZnQ6aGF5X2Jsb2NrXCI6IFwiXHUwNDIxXHUwNDNEXHUwNDNFXHUwNDNGIFx1MDQ0MVx1MDQzNVx1MDQzRFx1MDQzMFwiLFxuICBcIm1pbmVjcmFmdDplbWVyYWxkXCI6IFwiXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIsXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzNSBcdTA0NEZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJtaW5lY3JhZnQ6Y2Fycm90XCI6IFwiXHUwNDFDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwibWluZWNyYWZ0OnNhZGRsZVwiOiBcIlx1MDQyMVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRVwiLFxuICBcIm1pbmVjcmFmdDpsZWF0aGVyXCI6IFwiXHUwNDFBXHUwNDNFXHUwNDM2XHUwNDMwXCIsXG4gIFwiaHM6b2F0c1wiOiBcIlx1MDQxRVx1MDQzMlx1MDQ1MVx1MDQ0MVwiLFxuICBcImhzOm9hdF9zZWVkc1wiOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzBcIixcbiAgXCJoczpvYXRfc2hlYWZcIjogXCJcdTA0MUVcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDNGXCIsXG4gIFwiaHM6b2F0X21hc2hcIjogXCJcdTA0MUVcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwXCIsXG4gIFwiaHM6Y2xvdmVyXCI6IFwiXHUwNDFBXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXCIsXG4gIFwiaHM6c3dlZXRfY2Fycm90XCI6IFwiXHUwNDIxXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcImhzOnN1Z2FyX2N1YmVcIjogXCJcdTA0MjFcdTA0MzBcdTA0NDVcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDNBXCIsXG4gIFwiaHM6cnllXCI6IFwiXHUwNDIwXHUwNDNFXHUwNDM2XHUwNDRDXCIsXG4gIFwiaHM6YmFybGV5XCI6IFwiXHUwNDJGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRDXCIsXG4gIFwiaHM6c3VuZmxvd2VyXCI6IFwiXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDQxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDQ1XCIsXG4gIFwiaHM6cnllX3NlZWRzXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNlx1MDQzOFwiLFxuICBcImhzOmJhcmxleV9zZWVkc1wiOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NEZcdTA0NDdcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcIixcbiAgXCJoczpzdW5mbG93ZXJfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDQxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDQ1XHUwNDMwXCIsXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IFwiXHUwNDE3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICBcImhzOmhlcmJfYnVuZGxlXCI6IFwiXHUwNDFGXHUwNDQzXHUwNDQ3XHUwNDNFXHUwNDNBIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMlwiLFxufTtcblxuZnVuY3Rpb24gaXRlbVJ1KHR5cGVJZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIElURU1fUlVbdHlwZUlkXSA/PyB0eXBlSWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKTtcbn1cblxuZnVuY3Rpb24gaGVsZENvbnRhaW5lcihwbGF5ZXI6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuLy8gS2VlcHMgdmlzdWFsIHByb3BlcnRpZXMgb2YgdGhlIGhvcnNlIGluIHN5bmMgd2l0aCBpdHMgZ2VhciBmb3IgdGhlIHJlc291cmNlIHBhY2suXG5leHBvcnQgZnVuY3Rpb24gc3luY0hvcnNlVmlzdWFscyhoOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2dCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDE2LCBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy52ZWx0cmFwLCAwKSkpKTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOnZlbHRyYXBcIikgIT09IHZ0KSBoLnNldFByb3BlcnR5KFwiaHM6dmVsdHJhcFwiLCB2dCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgbGFtcCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOmxhbXBcIikgIT09IGxhbXApIGguc2V0UHJvcGVydHkoXCJoczpsYW1wXCIsIGxhbXApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGxldCBiYWdzID0gZmFsc2U7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgYmFncyA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZCA9PT0gXCJoczpzYWRkbGVfcGFja1wiO1xuICAgIGlmIChoLmdldFByb3BlcnR5KFwiaHM6YmFnc1wiKSAhPT0gYmFncykgaC5zZXRQcm9wZXJ0eShcImhzOmJhZ3NcIiwgYmFncyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTmFtZSBib29rIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG5hbWVIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGN1ciA9ICgoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gKGgubmFtZVRhZyB8fCBTLmJyZWVkTGFiZWwoaCkpKS5zbGljZSgwLCAzMik7XG4gIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1MjcwRiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpXG4gICAgLnRleHRGaWVsZChcIlx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMFwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBjdXIgfSlcbiAgICAuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICBtZi5zaG93KHBsYXllcikudGhlbigocjogYW55KSA9PiB7XG4gICAgaWYgKHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgaWYgKG5hbWUubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRDYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzMDogJHtuYW1lfWApO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5OYW1lQm9va01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQ0Q2IFx1MDQxQVx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0MzVcdTA0M0FcIilcbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MTRcdTA0MzBcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMuIFx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMCBcdTA0MzggXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzRFx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIilcbiAgICAuYnV0dG9uKFwiXHUyNzBGIFx1MDQxNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQ1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIHtcbiAgICAgICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBob3JzZXMgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIGhvcnNlcyA9IFtdO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKSA/PyBob3JzZXNbMF07XG4gICAgICAgICAgaWYgKCFoKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENENiBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIG5hbWVIb3JzZShwbGF5ZXIsIGgpO1xuICAgICAgICB9IGVsc2UgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDEpIHtcbiAgICAgICAgICBvcGVuQWNoaWV2ZW1lbnRzTWVudShwbGF5ZXIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbi8vIC0tLS0gVmVsdHJhcCAoYmxhbmtldCkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiBlcXVpcFZlbHRyYXAocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbUlkOiBzdHJpbmcsIGNvbnN1bWU6ICgpID0+IHZvaWQpOiBib29sZWFuIHtcbiAgY29uc3QgaWR4ID0gUy52ZWx0cmFwSW5kZXgoaXRlbUlkKTtcbiAgaWYgKGlkeCA8PSAwKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURERTMgXHUwNDIxXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMuXCIpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy52ZWx0cmFwLCBpZHgpO1xuICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICBjb25zdW1lKCk7XG4gIHRyeSB7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURERTMgXHUwNDEyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNGIFx1MDQzRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0MiBcdTA0M0RcdTA0MzAgJHtTLmVudGl0eU5hbWUoaCl9LmApO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuLy8gLS0tLSBTYWRkbGUgYmFncyAoMjcgc2xvdHMpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuaW50ZXJmYWNlIEJhZ0l0ZW0ge1xuICBpZDogc3RyaW5nO1xuICBuOiBudW1iZXI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWdzT2YoaDogYW55KTogQmFnSXRlbVtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgcmV0dXJuIGFyci5maWx0ZXIoKGUpID0+IGUgJiYgdHlwZW9mIGUuaWQgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIGUubiA9PT0gXCJudW1iZXJcIikuc2xpY2UoMCwgMjcpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZUJhZ3MoaDogYW55LCBsaXN0OiBCYWdJdGVtW10pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncywgbGlzdC5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgwLCAyNykpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5CYWdzTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGxpc3QgPSBiYWdzT2YoaCk7XG4gIGNvbnN0IGhhc1BhY2sgPSAoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpbnY6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgIHJldHVybiBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQgPT09IFwiaHM6c2FkZGxlX3BhY2tcIjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH0pKCk7XG4gIGlmICghaGFzUGFjayAmJiBsaXN0Lmxlbmd0aCA9PT0gMCkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0QyAyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNBLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKGBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiAke1MuZW50aXR5TmFtZShoKX1gKVxuICAgIC5ib2R5KGBcdTAwQTc3XHUwNDIxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzN1x1MDQzMFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzRTogXHUwMEE3ZSR7bGlzdC5sZW5ndGh9LzI3XFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDM3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQ0My5gKTtcbiAgZm9yIChjb25zdCBiIG9mIGxpc3QpIGZvcm0uYnV0dG9uKGBcdTA0MTdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEM6ICR7aXRlbVJ1KGIuaWQpfSB4JHtiLm59YCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjdXIgPSBiYWdzT2YoaCk7XG4gICAgICAgIGlmIChzZWwgPCBsaXN0Lmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGVudHJ5ID0gY3VyW3NlbF07XG4gICAgICAgICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBpZiAoIWludikgcmV0dXJuO1xuICAgICAgICAgIGludi5hZGRJdGVtKG5ldyBJdGVtU3RhY2soZW50cnkuaWQsIGVudHJ5Lm4pKTtcbiAgICAgICAgICBjdXIuc3BsaWNlKHNlbCwgMSk7XG4gICAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IGxpc3QubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaW52ID0gaGVsZENvbnRhaW5lcihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKCFoZWxkKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoaGVsZC5tYXhBbW91bnQgPD0gMSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDEyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDJcdTA0M0VcdTA0MzIgKFx1MDQzRFx1MDQzNSBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIgXHUwNDM4IFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RSkuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBleGlzdGluZyA9IGN1ci5maW5kKChlKSA9PiBlLmlkID09PSBoZWxkLnR5cGVJZCAmJiBlLm4gPCA2NCk7XG4gICAgICAgICAgbGV0IHB1dCA9IGhlbGQuYW1vdW50O1xuICAgICAgICAgIGlmIChleGlzdGluZykge1xuICAgICAgICAgICAgY29uc3Qgc3BhY2UgPSA2NCAtIGV4aXN0aW5nLm47XG4gICAgICAgICAgICBjb25zdCBtb3ZlID0gTWF0aC5taW4oc3BhY2UsIHB1dCk7XG4gICAgICAgICAgICBleGlzdGluZy5uICs9IG1vdmU7XG4gICAgICAgICAgICBwdXQgLT0gbW92ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHB1dCA+IDApIHtcbiAgICAgICAgICAgIGlmIChjdXIubGVuZ3RoID49IDI3KSB7XG4gICAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NEIgKDI3IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMikuXCIpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjdXIucHVzaCh7IGlkOiBoZWxkLnR5cGVJZCwgbjogcHV0IH0pO1xuICAgICAgICAgICAgcHV0ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgICBpbnYuc2V0SXRlbShpZHgsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuLy8gLS0tLSBDYXJnbyBjYXJ0IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5DYXJ0TWVudShwbGF5ZXI6IGFueSwgY2FydDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGNvbXA6IGFueSA9IGNhcnQuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKSA/PyBjYXJ0LmdldENvbXBvbmVudChcImludmVudG9yeVwiKTtcbiAgY29uc3QgYyA9IGNvbXA/LmNvbnRhaW5lcjtcbiAgaWYgKCFjKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDIzIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDQzXHUwNDNBXHUwNDMwLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgdG90YWxzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQpIHRvdGFsc1tpdC50eXBlSWRdID0gKHRvdGFsc1tpdC50eXBlSWRdID8/IDApICsgaXQuYW1vdW50O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGNvbnN0IGlkcyA9IE9iamVjdC5rZXlzKHRvdGFscykuc2xpY2UoMCwgMjApO1xuICBjb25zdCBib2R5VGV4dCA9XG4gICAgYFx1MDBBNzdcdTA0MTNcdTA0NDBcdTA0NDNcdTA0Mzc6IFx1MDBBN2Uke09iamVjdC5rZXlzKHRvdGFscykubGVuZ3RofSBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3LCBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UgXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyOiBcdTAwQTdlJHtjLmVtcHR5U2xvdHNDb3VudCA/PyBcIj9cIn0vNTRcXG5gICtcbiAgICBcIlx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzggXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0NDMuIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzUgXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDQzXHUwNDQyIFx1MDQzNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0QyAyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0MFx1MDQzMC5cIjtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVERURFIFx1MDQxM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzBcIikuYm9keShib2R5VGV4dCk7XG4gIGZvciAoY29uc3QgaWQgb2YgaWRzKSBmb3JtLmJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShpZCl9IHgke3RvdGFsc1tpZF19YCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgaWRzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGlkID0gaWRzW3NlbF07XG4gICAgICAgICAgbGV0IGxlZnQgPSA2NDtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZSAmJiBsZWZ0ID4gMDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgICAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSBpZCkgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgICAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZWZ0IC09IHRha2U7XG4gICAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgICBpZiAoaW52KSBpbnYuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGlkLCB0YWtlKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gaWRzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICAgIGlmICghaGVsZCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGhlbGQubWF4QW1vdW50IDw9IDEpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0NDMgXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3Qgc3RhY2sgPSBuZXcgSXRlbVN0YWNrKGhlbGQudHlwZUlkLCBoZWxkLmFtb3VudCk7XG4gICAgICAgICAgY29uc3QgbGVmdG92ZXIgPSBjLmFkZEl0ZW0oc3RhY2spO1xuICAgICAgICAgIGlmIChsZWZ0b3Zlcikge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzNSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCB7IHN5c3RlbSwgd29ybGQgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IgfSBmcm9tIFwiLi9kaWFnXCI7XG5pbXBvcnQgeyBhZGRDb21tYW5kIH0gZnJvbSBcIi4vYWlcIjtcblxuLy8gdjEuNi41IHBlZ2FzdXMgZmxpZ2h0IHdpdGhvdXQgYW4gaXRlbTogbG9vayB1cCAob3IgZG91YmxlLXRhcCBqdW1wIHdoaWxlXG4vLyBhaXJib3JuZSkgdG8gdGFrZSBvZmY7IGxvb2sgZG93biBvciBwcmVzcyBzbmVhayB0byBsYW5kLiBTdGVlcmluZyB1c2VzIGxvb2tcbi8vIGFuZCBtb3ZlbWVudCBpbnB1dCwgd2l0aCBhaXIgc3RhbWluYSwgaGVpZ2h0IGxpbWl0IGFuZCBhIHNhZmUgZm9yY2VkIGRlc2NlbnQuXG5cbmNvbnN0IG1vdW50cyA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KCk7XG5jb25zdCBqdW1wSGVsZCA9IG5ldyBNYXA8c3RyaW5nLCBib29sZWFuPigpO1xuY29uc3QgSE9WRVJfTUFYID0gMjQ7XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gYnV0dG9uUHJlc3NlZChwOiBhbnksIGJ1dHRvbjogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgaW5mbyA9IChwIGFzIGFueSkuaW5wdXRJbmZvO1xuICAgIGlmICghaW5mbyB8fCB0eXBlb2YgaW5mby5nZXRCdXR0b25TdGF0ZSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZmFsc2U7XG4gICAgcmV0dXJuIFN0cmluZyhpbmZvLmdldEJ1dHRvblN0YXRlKGJ1dHRvbikpLnRvTG93ZXJDYXNlKCkgPT09IFwicHJlc3NlZFwiO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzRmx5aW5nKGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0KSA9PT0gdHJ1ZTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIGVuZEZsaWdodChoOiBhbnksIHBsYXllcj86IGFueSwgbXNnPzogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmx5QmFzZSwgdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiZmxpZ2h0LmVuZFwiLCBlKTtcbiAgfVxuICBpZiAocGxheWVyKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIGlmIChtc2cpIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKG1zZyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc3RhcnRGbGlnaHQocGxheWVyOiBhbnksIGg6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5mbHlTdCwgMTAwKTtcbiAgaWYgKHN0IDwgMTUpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MUNcdTA0MzBcdTA0M0JcdTA0M0UgXHUwNDQxXHUwNDM4XHUwNDNCIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDJcdTA0MzA6IFx1MDQzRVx1MDQ0Mlx1MDQzNFx1MDQzRVx1MDQ0NVx1MDQzRFx1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDM1XHUwNDNDXHUwNDNCXHUwNDM1LlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0LCB0cnVlKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmx5QmFzZSwgTWF0aC5mbG9vcihoLmxvY2F0aW9uLnkpKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICBhZGRDb21tYW5kKGgsIFwiZmx5XCIpO1xuICAgIG1vdW50cy5zZXQocGxheWVyLmlkLCBoLmlkKTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNzUsIHo6IDAgfSk7XG4gICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAyNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MTJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIhIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCwgXHUwNDNBXHUwNDQzXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QywgXHUwNDM4IFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0NTFcdTA0MzQuIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImZsaWdodC50YWtlb2ZmXCIsIGUpO1xuICAgIGVuZEZsaWdodChoLCBwbGF5ZXIsIFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrRmxpZ2h0KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IGg6IGFueTtcbiAgICB0cnkge1xuICAgICAgaCA9IG1vdW50T2YocCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBoID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCB0cmFja2VkID0gbW91bnRzLmdldChwLmlkKTtcbiAgICBpZiAodHJhY2tlZCkge1xuICAgICAgaWYgKCFoIHx8IGguaWQgIT09IHRyYWNrZWQgfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICAvLyBSaWRlciBsYW5kZWQgb3IgZGlzbW91bnRlZCBtaWQtYWlyOiBzdG9wIHRoZSBmbGlnaHQgbW9kZS5cbiAgICAgICAgbGV0IG9sZDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG9sZCA9IHdvcmxkLmdldEVudGl0eSh0cmFja2VkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgb2xkID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvbGQgJiYgaXNGbHlpbmcob2xkKSkgZW5kRmxpZ2h0KG9sZCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0OFx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgbGV0IHN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpKTtcbiAgICBpZiAoIWlzRmx5aW5nKGgpKSB7XG4gICAgICAvLyBTdGFtaW5hIHJlY292ZXJzIHdoaWxlIHJpZGluZyBvbiB0aGUgZ3JvdW5kLlxuICAgICAgaWYgKHN0IDwgMTAwKSBTLnNldE51bShoLCBTLksuZmx5U3QsIE1hdGgubWluKDEwMCwgc3QgKyAwLjYpKTtcbiAgICAgIC8vIEl0ZW1sZXNzIHRha2VvZmY6IGxvb2sgdXAsIG9yIGRvdWJsZS10YXAganVtcCBpbiB0aGUgYWlyLlxuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgIGlmICghYnIgfHwgYnIucGVyayAhPT0gXCJnbGlkZVwiIHx8ICFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGxldCBqdW1wID0gYnV0dG9uUHJlc3NlZChwLCBcIkp1bXBcIik7XG4gICAgICBjb25zdCBwcmV2SnVtcCA9IGp1bXBIZWxkLmdldChwLmlkKSA9PT0gdHJ1ZTtcbiAgICAgIGp1bXBIZWxkLnNldChwLmlkLCBqdW1wKTtcbiAgICAgIGlmICghanVtcCB8fCBwcmV2SnVtcCkgY29udGludWU7XG4gICAgICBsZXQgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uR3JvdW5kID0gKGggYXMgYW55KS5pc09uR3JvdW5kID09PSB0cnVlO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBsZXQgbG9va1VwID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBsb29rVXAgPSBwLmdldFZpZXdEaXJlY3Rpb24oKS55ID4gMC41O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxvb2tVcCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKGxvb2tVcCB8fCAhb25Hcm91bmQpIHN0YXJ0RmxpZ2h0KHAsIGgpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZ2xpZGVcIiB8fCAhUy5pc1RhbWVkKGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBiYXNlID0gUy5nZXROdW0oaCwgUy5LLmZseUJhc2UsIE1hdGguZmxvb3IobG9jLnkpKTtcbiAgICAgIGNvbnN0IG1heFkgPSBNYXRoLm1pbihiYXNlICsgSE9WRVJfTUFYLCAzMDApO1xuXG4gICAgICBsZXQgZndkID0gMDtcbiAgICAgIGxldCBzdHJhZmUgPSAwO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbXYgPSAocCBhcyBhbnkpLmlucHV0SW5mbz8uZ2V0TW92ZW1lbnRWZWN0b3I/LigpO1xuICAgICAgICBpZiAobXYpIHtcbiAgICAgICAgICBmd2QgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LnkpIHx8IDApKTtcbiAgICAgICAgICBzdHJhZmUgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LngpIHx8IDApKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlucHV0IG1heSBiZSB1bmF2YWlsYWJsZSBvbiBzb21lIGhvc3RzXG4gICAgICB9XG4gICAgICBjb25zdCBkaXIgPSBwLmdldFZpZXdEaXJlY3Rpb24oKTtcbiAgICAgIC8vIExhbmQgd2hlbiB0aGUgcmlkZXIgbG9va3MgZG93biBvciBwcmVzc2VzIHNuZWFrLlxuICAgICAgaWYgKGRpci55IDwgLTAuNiB8fCBidXR0b25QcmVzc2VkKHAsIFwiU25lYWtcIikpIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkaXIueCAqIGRpci54ICsgZGlyLnogKiBkaXIueikgfHwgMTtcbiAgICAgIGNvbnN0IGZ4ID0gZGlyLnggLyBsZW47XG4gICAgICBjb25zdCBmeiA9IGRpci56IC8gbGVuO1xuICAgICAgY29uc3QgcnggPSAtZno7XG4gICAgICBjb25zdCByeiA9IGZ4O1xuXG4gICAgICBjb25zdCBzcGVlZCA9IDAuNjtcbiAgICAgIGxldCB2eCA9IGZ4ICogZndkICogc3BlZWQgKyByeCAqIHN0cmFmZSAqIHNwZWVkICogMC43O1xuICAgICAgbGV0IHZ6ID0gZnogKiBmd2QgKiBzcGVlZCArIHJ6ICogc3RyYWZlICogc3BlZWQgKiAwLjc7XG4gICAgICBsZXQgY2xpbWIgPSBmd2QgIT09IDAgPyBkaXIueSAqIE1hdGguYWJzKGZ3ZCkgKiAwLjQ1IDogZGlyLnkgKiAwLjEyO1xuICAgICAgaWYgKHN0IDw9IDApIHtcbiAgICAgICAgLy8gTm8gc3RhbWluYTogc2xvdyBmb3JjZWQgZGVzY2VudCwgc3RlZXJpbmcgaXMgd2Vhay5cbiAgICAgICAgdnggPSBmeCAqIGZ3ZCAqIDAuMTg7XG4gICAgICAgIHZ6ID0gZnogKiBmd2QgKiAwLjE4O1xuICAgICAgICBjbGltYiA9IC0wLjQ7XG4gICAgICB9XG4gICAgICBpZiAobG9jLnkgPj0gbWF4WSkgY2xpbWIgPSBNYXRoLm1pbihjbGltYiwgLTAuMSk7XG4gICAgICBpZiAobG9jLnkgPD0gYmFzZSAtIDQwICYmIGNsaW1iIDwgMCkgY2xpbWIgPSAwO1xuXG4gICAgICBjb25zdCBjdXIgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICBoLmFwcGx5SW1wdWxzZSh7XG4gICAgICAgIHg6IE1hdGgubWF4KC0wLjgsIE1hdGgubWluKDAuOCwgdnggLSBjdXIueCkpLFxuICAgICAgICB5OiBNYXRoLm1heCgtMC42LCBNYXRoLm1pbigwLjYsIGNsaW1iIC0gY3VyLnkpKSxcbiAgICAgICAgejogTWF0aC5tYXgoLTAuOCwgTWF0aC5taW4oMC44LCB2eiAtIGN1ci56KSksXG4gICAgICB9KTtcbiAgICAgIHAuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG5cbiAgICAgIGlmIChzdCA+IDApIHtcbiAgICAgICAgc3QgPSBNYXRoLm1heCgwLCBzdCAtIDAuMjUpO1xuICAgICAgICBTLnNldE51bShoLCBTLksuZmx5U3QsIHN0KTtcbiAgICAgIH1cblxuICAgICAgbGV0IG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBvbkdyb3VuZCA9IChoIGFzIGFueSkuaXNPbkdyb3VuZCA9PT0gdHJ1ZTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvbkdyb3VuZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIHN0IDw9IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0Ri4gXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIE1hdGguYWJzKGNsaW1iKSA8IDAuMDUgJiYgYmFzZSAtIGxvYy55ID4gMSAmJiBmd2QgPT09IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChsb2MueSAtIGJhc2UpKTtcbiAgICAgIGNvbnN0IHdhcm4gPSBzdCA8PSAwID8gXCIgXHUwMEE3Y1x1MjZBMCBcdTA0MjNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUyMDE0IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RlwiIDogbG9jLnkgPj0gbWF4WSA/IFwiIFx1MDBBN2VcdTIxRTcgXHUwNDFGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDM1XHUwNDNCIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQ0QlwiIDogXCJcIjtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0MiAgJHtTLmJhcihzdCwgMTAwLCA4KX0gJHtNYXRoLnJvdW5kKHN0KX0lICBcdTAwQTc3XHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDMwOiBcdTAwQTdmJHthbHR9IFx1MDQzQyR7d2Fybn0gXHUwMEE3N1x1MjAxNCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgPSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBgKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcImZsaWdodC50aWNrXCIsIGUpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZmxpZ2h0U3RhbWluYShoOiBhbnkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpO1xufVxuIiwgImltcG9ydCB7IHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5cbi8vIERpYWdub3N0aWNzOiBldmVyeSBjYXVnaHQgZXJyb3IgaXMgY291bnRlZCBhbmQgd3JpdHRlbiB0byB0aGUgY29udGVudCBsb2cuXG4vLyBUaGUgbGFzdCBlcnJvcnMgY2FuIGJlIHNob3duIHRvIGEgcGxheWVyIHdpdGggL3NjcmlwdGV2ZW50IGhzOmRpYWcuXG5cbmNvbnN0IE1BWF9SRUNFTlQgPSA0MDtcbmNvbnN0IHJlY2VudDogc3RyaW5nW10gPSBbXTtcbmNvbnN0IGNvdW50cyA9IG5ldyBNYXA8c3RyaW5nLCB7IG46IG51bWJlcjsgbGFzdDogbnVtYmVyIH0+KCk7XG5sZXQgdG90YWwgPSAwO1xuXG5leHBvcnQgZnVuY3Rpb24gbG9nRXJyb3IoY29udGV4dDogc3RyaW5nLCBlcnI6IHVua25vd24pOiB2b2lkIHtcbiAgdG90YWwrKztcbiAgbGV0IG1zZzogc3RyaW5nO1xuICBpZiAoZXJyIGluc3RhbmNlb2YgRXJyb3IpIG1zZyA9IGAke2Vyci5uYW1lfTogJHtlcnIubWVzc2FnZX1gO1xuICBlbHNlIHtcbiAgICB0cnkge1xuICAgICAgbXNnID0gdHlwZW9mIGVyciA9PT0gXCJzdHJpbmdcIiA/IGVyciA6IEpTT04uc3RyaW5naWZ5KGVycik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtc2cgPSBTdHJpbmcoZXJyKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFtc2cpIG1zZyA9IFwidW5rbm93biBlcnJvclwiO1xuICBjb25zdCBrZXkgPSBgJHtjb250ZXh0fXwke21zZ31gO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCByZWMgPSBjb3VudHMuZ2V0KGtleSkgPz8geyBuOiAwLCBsYXN0OiAwIH07XG4gIHJlYy5uKys7XG4gIGNvdW50cy5zZXQoa2V5LCByZWMpO1xuICAvLyBMb2cgdGhlIGZpcnN0IDMgaGl0cyBhbmQgdGhlbiBhdCBtb3N0IG9uZSBldmVyeSAzMCBzZWNvbmRzIHBlciB1bmlxdWUgZXJyb3IuXG4gIGlmIChyZWMubiA8PSAzIHx8IG5vdyAtIHJlYy5sYXN0ID4gMzAwMDApIHtcbiAgICByZWMubGFzdCA9IG5vdztcbiAgICBjb25zdCBsaW5lID0gYFske25ldyBEYXRlKG5vdykudG9JU09TdHJpbmcoKX1dICR7Y29udGV4dH06ICR7bXNnfWA7XG4gICAgcmVjZW50LnB1c2gobGluZSk7XG4gICAgaWYgKHJlY2VudC5sZW5ndGggPiBNQVhfUkVDRU5UKSByZWNlbnQuc2hpZnQoKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYyA9IChnbG9iYWxUaGlzIGFzIGFueSkuY29uc29sZTtcbiAgICAgIGlmIChjICYmIHR5cGVvZiBjLndhcm4gPT09IFwiZnVuY3Rpb25cIikgYy53YXJuKGBbaHM6ZGlhZ10gJHtsaW5lfWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY29uc29sZSBpcyBub3QgYXZhaWxhYmxlIG9uIHNvbWUgaG9zdHNcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVycm9yVG90YWwoKTogbnVtYmVyIHtcbiAgcmV0dXJuIHRvdGFsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjZW50RXJyb3JzKGxpbWl0ID0gMTApOiBzdHJpbmdbXSB7XG4gIHJldHVybiByZWNlbnQuc2xpY2UoLWxpbWl0KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlbmREaWFnKHBsYXllcjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGluZXMgPSByZWNlbnRFcnJvcnMoMTApO1xuICAgIGlmIChsaW5lcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3YVtoczpkaWFnXSBcdTAwQTdyXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNFXHUwNDNBIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0uYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3NltoczpkaWFnXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCAoXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0pOlxcblx1MDBBNzcke2xpbmVzLmpvaW4oXCJcXG5cdTAwQTc3XCIpfWApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJzZW5kRGlhZ1wiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FmZUhhbmRsZXI8RT4oY29udGV4dDogc3RyaW5nLCBoYW5kbGVyOiAoZXY6IEUpID0+IHZvaWQpOiAoZXY6IEUpID0+IHZvaWQge1xuICByZXR1cm4gKGV2OiBFKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGhhbmRsZXIoZXYpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKGNvbnRleHQsIGUpO1xuICAgIH1cbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhZmVUaWNrKGNvbnRleHQ6IHN0cmluZywgZm46ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBmbigpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoY29udGV4dCwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IHsgd29ybGQgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG4vLyB2MS44IFwiXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDQ4XHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MThcdTA0MThcIjogcm9sZXMsIG1vb2QsIGxpbWl0ZWQgbWVtb3J5LCBwbGFjZXMsXG4vLyBsZWFybmVkIGNvbW1hbmRzIGFuZCB0cmFuc3BhcmVudCBtYXJrZXQgcHJpY2VzLiBUaGUgbW92ZW1lbnQgYnJhaW4gaXRzZWxmXG4vLyBsaXZlcyBpbiBiZWhhdmlvci50cyBhbmQgdXNlcyB0aGVzZSBoZWxwZXJzLlxuXG4vLyAtLS0tIFJvbGVzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgdHlwZSBSb2xlID0gXCJcIiB8IFwibGVhZGVyXCIgfCBcInNlbnRpbmVsXCIgfCBcIm5hbm55XCIgfCBcInNjb3V0XCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm9sZURlZiB7XG4gIGlkOiBSb2xlO1xuICBydTogc3RyaW5nO1xuICBlbW9qaTogc3RyaW5nO1xuICBkZXNjOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBST0xFX0RFRlM6IFJvbGVEZWZbXSA9IFtcbiAgeyBpZDogXCJcIiwgcnU6IFwiXHUwNDExXHUwNDM1XHUwNDM3IFx1MDQ0MFx1MDQzRVx1MDQzQlx1MDQzOFwiLCBlbW9qaTogXCJcdTI3OTZcIiwgZGVzYzogXCJcdTA0MUVcdTA0MzFcdTA0NEJcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIiB9LFxuICB7IGlkOiBcImxlYWRlclwiLCBydTogXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIiwgZW1vamk6IFwiXHVEODNEXHVEQzBFXCIsIGRlc2M6IFwiXHUwNDIxXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRCBcdTA0MzdcdTA0MzAgXHUwNDQxXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQzOCBcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNBIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzNSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM4XHUwNDNCXHUwNDNBXHUwNDM1LlwiIH0sXG4gIHsgaWQ6IFwic2VudGluZWxcIiwgcnU6IFwiXHUwNDE0XHUwNDNFXHUwNDM3XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5XCIsIGVtb2ppOiBcIlx1RDgzRFx1REQyRFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQ0Mlx1MDQzRVx1MDQzOFx1MDQ0MiBcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0M0VcdTA0MzdcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTA0M0RcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDM4IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQ0Qlx1MDQzQyBcdTA0NDdcdTA0NDNcdTA0MzVcdTA0NDIgXHUwNDMyXHUwNDQwXHUwNDMwXHUwNDMzXHUwNDNFXHUwNDMyIChcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDNcdTA0NDEgMTQpLlwiIH0sXG4gIHsgaWQ6IFwibmFubnlcIiwgcnU6IFwiXHUwNDFEXHUwNDRGXHUwNDNEXHUwNDRDXHUwNDNBXHUwNDMwXCIsIGVtb2ppOiBcIlx1RDgzRVx1RERGOFwiLCBkZXNjOiBcIlx1MDQxNFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzOFx1MDQ0MiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NEZcdTA0NDIgXHUwNDMyIDggXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ1IFx1MDQzOCBcdTA0NDNcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0MzBcdTA0MzhcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDQ1IFx1MDQzMiBcdTA0MzNcdTA0NDBcdTA0M0VcdTA0MzdcdTA0NDMuXCIgfSxcbiAgeyBpZDogXCJzY291dFwiLCBydTogXCJcdTA0MjBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NDdcdTA0MzhcdTA0M0FcIiwgZW1vamk6IFwiXHVEODNFXHVEREVEXCIsIGRlc2M6IFwiXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDNFXHUwNDNDXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MywgXHUwNDM0XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMyXHUwNDNEXHUwNDM4IFx1MDQzOCBcdTA0NDNcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0MzhcdTA0NEYgXHUwNDM4IFx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0ZcdTA0MzBcdTA0M0NcdTA0NEZcdTA0NDJcdTA0NENcdTA0NEUgXHUwNDQxIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQzRVx1MDQzQy5cIiB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHJvbGVPZihoOiBhbnkpOiBSb2xlIHtcbiAgY29uc3QgdiA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yb2xlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIHJldHVybiBST0xFX0RFRlMuc29tZSgocikgPT4gci5pZCA9PT0gdikgPyAodiBhcyBSb2xlKSA6IFwiXCI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByb2xlRGVmT2Yocm9sZTogUm9sZSk6IFJvbGVEZWYge1xuICByZXR1cm4gUk9MRV9ERUZTLmZpbmQoKHIpID0+IHIuaWQgPT09IHJvbGUpID8/IFJPTEVfREVGU1swXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldFJvbGUoaDogYW55LCByb2xlOiBSb2xlKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHJvbGUgPT09IFwiXCIpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yb2xlLCB1bmRlZmluZWQpO1xuICAgIGVsc2UgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJvbGUsIHJvbGUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyAtLS0tIE1vb2QgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgdHlwZSBNb29kID0gXCJpbnNwaXJlZFwiIHwgXCJjYWxtXCIgfCBcInRpcmVkXCIgfCBcInNhZFwiO1xuXG5leHBvcnQgY29uc3QgTU9PRF9ERUZTOiBSZWNvcmQ8TW9vZCwgeyBydTogc3RyaW5nOyBlbW9qaTogc3RyaW5nIH0+ID0ge1xuICBpbnNwaXJlZDogeyBydTogXCJcdTA0MTJcdTA0M0VcdTA0M0VcdTA0MzRcdTA0NDNcdTA0NDhcdTA0MzVcdTA0MzJcdTA0M0JcdTA0NTFcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHUyNzI4XCIgfSxcbiAgY2FsbTogeyBydTogXCJcdTA0MjFcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzlcdTA0M0RcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNDXHVERjNGXCIgfSxcbiAgdGlyZWQ6IHsgcnU6IFwiXHUwNDIzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REUzNFwiIH0sXG4gIHNhZDogeyBydTogXCJcdTA0MTNcdTA0NDBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0RcdTA0MzBcdTA0NEYgLyBcdTA0MTdcdTA0M0JcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVERTIwXCIgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBtb29kT2YoaDogYW55KTogTW9vZCB7XG4gIGNvbnN0IHYgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9vZCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICByZXR1cm4gdiA9PT0gXCJpbnNwaXJlZFwiIHx8IHYgPT09IFwiY2FsbVwiIHx8IHYgPT09IFwidGlyZWRcIiB8fCB2ID09PSBcInNhZFwiID8gdiA6IFwiY2FsbVwiO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0TW9vZChoOiBhbnksIG1vb2Q6IE1vb2QpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vb2QpICE9PSBtb29kKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW9vZCwgbW9vZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGNvbGROb3coaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jb2xkKTtcbiAgICByZXR1cm4gdHlwZW9mIHQgPT09IFwibnVtYmVyXCIgJiYgRGF0ZS5ub3coKSAtIHQgPCA2MDAwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZU1vb2QoXG4gIGg6IGFueSxcbiAgY3R4OiB7IG5pZ2h0OiBib29sZWFuOyBuZWFyRnJpZW5kOiBib29sZWFuOyBvd25lck5lYXI6IGJvb2xlYW4gfSxcbik6IE1vb2Qge1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGNvbnN0IGhwRnJhYyA9IGhwLmN1ciAvIE1hdGgubWF4KDEsIGhwLm1heCk7XG4gIGNvbnN0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gIGNvbnN0IGh1cnQgPSBub3cgLSBTLmdldE51bShoLCBTLksuaHVydEF0LCAwKSA8IDEyMDAwMDtcbiAgY29uc3QgZ3J1ZGdlID0gYWN0aXZlR3J1ZGdlT2YoaCkgPiAwLjE1O1xuICBjb25zdCBjb2xkID0gY29sZE5vdyhoKTtcbiAgY29uc3QgbG92ZWQgPSBub3cgLSBTLmdldE51bShoLCBTLksubG92ZWRBdCwgMCkgPCAxODAwMDA7XG4gIGNvbnN0IHNsZXB0ID0gbm93IC0gUy5nZXROdW0oaCwgUy5LLnNsZXB0QXQsIDApIDwgNjAwMDAwO1xuICBjb25zdCB3YWxrZWQgPSBub3cgLSBTLmdldE51bShoLCBTLksud2Fsa2VkQXQsIDApIDwgMzAwMDAwO1xuXG4gIC8vIFNhZCAvIGFuZ3J5OiBwYWluLCBpbnN1bHQsIGNvbGQsIGh1bmdlciwgdGhpcnN0LCBsb25lbGluZXNzLlxuICBsZXQgc2FkID0gMDtcbiAgaWYgKGh1cnQpIHNhZCArPSAyNTtcbiAgaWYgKGdydWRnZSkgc2FkICs9IDIwO1xuICBpZiAoY29sZCkgc2FkICs9IDE1O1xuICBpZiAoaHBGcmFjIDwgMC4zNSkgc2FkICs9IDIwO1xuICBpZiAodGhpcnN0IDwgMjUpIHNhZCArPSAyMDtcbiAgaWYgKFMuaXNUYW1lZChoKSAmJiAhY3R4Lm93bmVyTmVhciAmJiAhY3R4Lm5lYXJGcmllbmQpIHNhZCArPSAxNTtcbiAgaWYgKGxvdmVkIHx8IHNsZXB0IHx8IHdhbGtlZCkgc2FkID0gTWF0aC5tYXgoMCwgc2FkIC0gNDUpO1xuICBpZiAoc2FkID49IDMwKSByZXR1cm4gXCJzYWRcIjtcblxuICAvLyBUaXJlZDogbmlnaHQgd2l0aG91dCByZXN0LCBsb3cgc3RhbWluYSwgbG93IGhlYWx0aC5cbiAgbGV0IHRpcmVkID0gMDtcbiAgaWYgKGN0eC5uaWdodCAmJiBTLmdldE51bShoLCBTLksucmVzdCwgMCkgPT09IDApIHRpcmVkICs9IDIwO1xuICBpZiAoc3QgPCAyNSkgdGlyZWQgKz0gMjU7XG4gIGlmIChocEZyYWMgPCAwLjUpIHRpcmVkICs9IDEwO1xuICBpZiAoY3R4Lm5pZ2h0KSB0aXJlZCArPSA1O1xuICBpZiAobG92ZWQgfHwgc2xlcHQpIHRpcmVkID0gTWF0aC5tYXgoMCwgdGlyZWQgLSAyNSk7XG4gIGlmICh0aXJlZCA+PSAyNSkgcmV0dXJuIFwidGlyZWRcIjtcblxuICAvLyBJbnNwaXJlZDogd2VsbCBmZWQsIGhlYWx0aHksIGxvdmVkIGFuZCBpbiBnb29kIGNvbXBhbnkgZHVyaW5nIHRoZSBkYXkuXG4gIGlmIChcbiAgICAhY3R4Lm5pZ2h0ICYmXG4gICAgaHBGcmFjID49IDAuOCAmJlxuICAgIHRoaXJzdCA+PSA2MCAmJlxuICAgICFjb2xkICYmXG4gICAgIWh1cnQgJiZcbiAgICBzdCA+PSA0MCAmJlxuICAgIChsb3ZlZCB8fCBjdHgub3duZXJOZWFyIHx8IGN0eC5uZWFyRnJpZW5kKVxuICApIHtcbiAgICByZXR1cm4gXCJpbnNwaXJlZFwiO1xuICB9XG4gIHJldHVybiBcImNhbG1cIjtcbn1cblxuLy8gLS0tLSBMaW1pdGVkIG1lbW9yeSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuY29uc3QgTUVNX01BWCA9IDg7XG5jb25zdCBNRU1fVFRMID0gMyAqIDI0ICogMzYwMCAqIDEwMDA7IC8vIGV2ZW50cyBmYWRlIGFmdGVyIDMgZGF5c1xuY29uc3QgR1JVREdFX01TID0gMTAgKiA2MCAqIDEwMDA7IC8vIGFuIGluc3VsdCBmYWRlcyBpbiBhYm91dCAxMCBtaW51dGVzXG5jb25zdCBQTUVNX01BWCA9IDU7XG5jb25zdCBQTUVNX1RUTCA9IDE0ICogMjQgKiAzNjAwICogMTAwMDtcblxuZXhwb3J0IGNvbnN0IE1FTV9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgZmF2OiBcIlx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOFx1MDQzQihcdTA0MzApIFx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzOFx1MDQzQ1x1MDQ0Qlx1MDQzQyBcdTA0M0JcdTA0MzBcdTA0M0FcdTA0M0VcdTA0M0NcdTA0NDFcdTA0NDJcdTA0MzJcdTA0M0VcdTA0M0NcIixcbiAgc2F2ZWQ6IFwiXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxKFx1MDQzQlx1MDQzMCkgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1IFx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RlwiLFxuICBoaXQ6IFwiXHUwNDQzXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDM4XHUwNDNCKFx1MDQzMClcIixcbiAgbGVmdDogXCJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0M0IoXHUwNDMwKSBcdTA0M0ZcdTA0M0VcdTA0MzQgXHUwNDM0XHUwNDNFXHUwNDM2XHUwNDM0XHUwNDUxXHUwNDNDXCIsXG4gIHRhbWVkOiBcIlx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQihcdTA0MzApXCIsXG4gIHBsYXk6IFwiXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDMwXHUwNDNCKFx1MDQzMClcIixcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgTWVtRXZlbnQge1xuICBrOiBzdHJpbmc7XG4gIHA/OiBzdHJpbmc7XG4gIHQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFBtZW0ge1xuICBmZWQ6IG51bWJlcjtcbiAgc2F2ZWQ6IG51bWJlcjtcbiAgaGl0VDogbnVtYmVyO1xuICBoaXRzOiBudW1iZXI7XG4gIGxlZnRUOiBudW1iZXI7XG4gIHRhbWVkOiBib29sZWFuO1xuICBsYXN0OiBudW1iZXI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtZW1PZihoOiBhbnkpOiBNZW1FdmVudFtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubWVtKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBbXTtcbiAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgIHJldHVybiBhcnJcbiAgICAgIC5maWx0ZXIoKGU6IGFueSkgPT4gZSAmJiB0eXBlb2YgZS5rID09PSBcInN0cmluZ1wiICYmIHR5cGVvZiBlLnQgPT09IFwibnVtYmVyXCIgJiYgbm93IC0gZS50IDwgTUVNX1RUTClcbiAgICAgIC5zbGljZSgtTUVNX01BWCkgYXMgTWVtRXZlbnRbXTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVNZW0oaDogYW55LCBsaXN0OiBNZW1FdmVudFtdKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1lbSwgbGlzdC5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgtTUVNX01BWCkpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZE1lbShoOiBhbnksIGtpbmQ6IHN0cmluZywgcGxheWVySWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gbWVtT2YoaCk7XG4gICAgbGlzdC5wdXNoKHsgazoga2luZCwgcDogcGxheWVySWQsIHQ6IERhdGUubm93KCkgfSk7XG4gICAgc2F2ZU1lbShoLCBsaXN0KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhc01lbShoOiBhbnksIGtpbmQ6IHN0cmluZywgcGxheWVySWQ/OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIG1lbU9mKGgpLnNvbWUoKGUpID0+IGUuayA9PT0ga2luZCAmJiAocGxheWVySWQgPT09IHVuZGVmaW5lZCB8fCBlLnAgPT09IHBsYXllcklkKSk7XG59XG5cbmZ1bmN0aW9uIHBtZW1PZihoOiBhbnkpOiBSZWNvcmQ8c3RyaW5nLCBQbWVtPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnBtZW0pIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIHt9O1xuICAgIGNvbnN0IG9iaiA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIW9iaiB8fCB0eXBlb2Ygb2JqICE9PSBcIm9iamVjdFwiKSByZXR1cm4ge307XG4gICAgcmV0dXJuIG9iaiBhcyBSZWNvcmQ8c3RyaW5nLCBQbWVtPjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHt9O1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVQbWVtKGg6IGFueSwgbWFwOiBSZWNvcmQ8c3RyaW5nLCBQbWVtPik6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gICAgbGV0IGtleXMgPSBPYmplY3Qua2V5cyhtYXApLmZpbHRlcigoaykgPT4gbm93IC0gKG1hcFtrXS5sYXN0ID8/IDApIDwgUE1FTV9UVEwpO1xuICAgIGlmIChrZXlzLmxlbmd0aCA+IFBNRU1fTUFYKSB7XG4gICAgICBrZXlzLnNvcnQoKGEsIGIpID0+IChtYXBbYl0ubGFzdCA/PyAwKSAtIChtYXBbYV0ubGFzdCA/PyAwKSk7XG4gICAgICBrZXlzID0ga2V5cy5zbGljZSgwLCBQTUVNX01BWCk7XG4gICAgfVxuICAgIGNvbnN0IG91dDogUmVjb3JkPHN0cmluZywgUG1lbT4gPSB7fTtcbiAgICBmb3IgKGNvbnN0IGsgb2Yga2V5cykgb3V0W2tdID0gbWFwW2tdO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wbWVtLCBrZXlzLmxlbmd0aCA+IDAgPyBKU09OLnN0cmluZ2lmeShvdXQpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYnVtcFBtZW0oaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nLCBmbjogKGU6IFBtZW0pID0+IHZvaWQpOiB2b2lkIHtcbiAgY29uc3QgbWFwID0gcG1lbU9mKGgpO1xuICBjb25zdCBlOiBQbWVtID0gbWFwW3BsYXllcklkXSA/PyB7IGZlZDogMCwgc2F2ZWQ6IDAsIGhpdFQ6IDAsIGhpdHM6IDAsIGxlZnRUOiAwLCB0YW1lZDogZmFsc2UsIGxhc3Q6IDAgfTtcbiAgZm4oZSk7XG4gIGUubGFzdCA9IERhdGUubm93KCk7XG4gIG1hcFtwbGF5ZXJJZF0gPSBlO1xuICBzYXZlUG1lbShoLCBtYXApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkRmF2b3JpdGUoaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gIHJlY29yZE1lbShoLCBcImZhdlwiLCBwbGF5ZXJJZCk7XG4gIFMuc2V0TnVtKGgsIFMuSy5sb3ZlZEF0LCBEYXRlLm5vdygpKTtcbiAgYnVtcFBtZW0oaCwgcGxheWVySWQsIChlKSA9PiB7XG4gICAgZS5mZWQrKztcbiAgICAvLyBBIGZhdm91cml0ZSB0cmVhdCBjbGVhcnMgdGhlIGdydWRnZSBhdCBvbmNlLlxuICAgIGUuaGl0cyA9IDA7XG4gICAgZS5oaXRUID0gMDtcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRTYXZlZChoOiBhbnksIHBsYXllcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgcmVjb3JkTWVtKGgsIFwic2F2ZWRcIiwgcGxheWVySWQpO1xuICBTLnNldE51bShoLCBTLksubG92ZWRBdCwgRGF0ZS5ub3coKSk7XG4gIGJ1bXBQbWVtKGgsIHBsYXllcklkLCAoZSkgPT4ge1xuICAgIGUuc2F2ZWQrKztcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRIaXQoaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gIHJlY29yZE1lbShoLCBcImhpdFwiLCBwbGF5ZXJJZCk7XG4gIFMuc2V0TnVtKGgsIFMuSy5odXJ0QXQsIERhdGUubm93KCkpO1xuICBidW1wUG1lbShoLCBwbGF5ZXJJZCwgKGUpID0+IHtcbiAgICBlLmhpdHMgPSBNYXRoLm1pbig1LCBlLmhpdHMgKyAxKTtcbiAgICBlLmhpdFQgPSBEYXRlLm5vdygpO1xuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZExlZnQoaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gIHJlY29yZE1lbShoLCBcImxlZnRcIiwgcGxheWVySWQpO1xuICBidW1wUG1lbShoLCBwbGF5ZXJJZCwgKGUpID0+IHtcbiAgICBlLmxlZnRUID0gRGF0ZS5ub3coKTtcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRUYW1lZChoOiBhbnksIHBsYXllcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgcmVjb3JkTWVtKGgsIFwidGFtZWRcIiwgcGxheWVySWQpO1xuICBidW1wUG1lbShoLCBwbGF5ZXJJZCwgKGUpID0+IHtcbiAgICBlLnRhbWVkID0gdHJ1ZTtcbiAgfSk7XG59XG5cbi8vIDAuLjE6IGhvdyBzdHJvbmcgdGhlIGdydWRnZSBhZ2FpbnN0IG9uZSBwbGF5ZXIgaXMgcmlnaHQgbm93LlxuZXhwb3J0IGZ1bmN0aW9uIGdydWRnZU9mKGg6IGFueSwgcGxheWVySWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIGNvbnN0IGUgPSBwbWVtT2YoaClbcGxheWVySWRdO1xuICBpZiAoIWUgfHwgIWUuaGl0VCB8fCBlLmhpdHMgPD0gMCkgcmV0dXJuIDA7XG4gIGNvbnN0IGFnZSA9IERhdGUubm93KCkgLSBlLmhpdFQ7XG4gIGlmIChhZ2UgPiBHUlVER0VfTVMpIHJldHVybiAwO1xuICBjb25zdCBkZWNheSA9IDEgLSBhZ2UgLyBHUlVER0VfTVM7XG4gIHJldHVybiBNYXRoLm1pbigxLCBlLmhpdHMgKiAwLjQpICogZGVjYXk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhY3RpdmVHcnVkZ2VPZihoOiBhbnkpOiBudW1iZXIge1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBsZXQgYmVzdCA9IDA7XG4gIGZvciAoY29uc3QgcGlkIG9mIE9iamVjdC5rZXlzKHBtZW1PZihoKSkpIHtcbiAgICBjb25zdCBlID0gcG1lbU9mKGgpW3BpZF07XG4gICAgaWYgKCFlIHx8ICFlLmhpdFQgfHwgZS5oaXRzIDw9IDApIGNvbnRpbnVlO1xuICAgIGNvbnN0IGFnZSA9IG5vdyAtIGUuaGl0VDtcbiAgICBpZiAoYWdlID4gR1JVREdFX01TKSBjb250aW51ZTtcbiAgICBiZXN0ID0gTWF0aC5tYXgoYmVzdCwgTWF0aC5taW4oMSwgZS5oaXRzICogMC40KSAqICgxIC0gYWdlIC8gR1JVREdFX01TKSk7XG4gIH1cbiAgcmV0dXJuIGJlc3Q7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtZW1TdW1tYXJ5KGg6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG1hcCA9IHBtZW1PZihoKTtcbiAgbGV0IGZlZCA9IDA7XG4gIGxldCBzYXZlZCA9IDA7XG4gIGxldCBoaXRzID0gMDtcbiAgbGV0IGxlZnQgPSAwO1xuICBmb3IgKGNvbnN0IHBpZCBvZiBPYmplY3Qua2V5cyhtYXApKSB7XG4gICAgY29uc3QgZSA9IG1hcFtwaWRdO1xuICAgIGlmICghZSkgY29udGludWU7XG4gICAgZmVkICs9IGUuZmVkID8/IDA7XG4gICAgc2F2ZWQgKz0gZS5zYXZlZCA/PyAwO1xuICAgIGlmIChlLmhpdFQgJiYgbm93IC0gZS5oaXRUIDwgR1JVREdFX01TKSBoaXRzICs9IGUuaGl0cyA/PyAwO1xuICAgIGlmIChlLmxlZnRUICYmIG5vdyAtIGUubGVmdFQgPCAzNjAwMDAwKSBsZWZ0Kys7XG4gIH1cbiAgcmV0dXJuIGBcdTA0M0JcdTA0NEVcdTA0MzFcdTA0MzhcdTA0M0NcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDQxXHUwNDQyXHUwNDMyICR7ZmVkfSwgXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM5ICR7c2F2ZWR9LCBcdTA0M0VcdTA0MzFcdTA0MzhcdTA0MzQgJHtoaXRzfSwgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDQ4XHUwNDM1XHUwNDNEIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0NTFcdTA0M0MgJHtsZWZ0fWA7XG59XG5cbi8vIC0tLS0gUGxhY2VzIChzY291dCBtZW1vcnksIG1heCA1IHBlciBob3JzZSkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IFBMQUNFX01BWCA9IDU7XG5jb25zdCBQTEFDRV9UVEwgPSAzMCAqIDYwICogMTAwMDtcblxuZXhwb3J0IGludGVyZmFjZSBQbGFjZSB7XG4gIGs6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbiAgdDogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGxhY2VzT2YoaDogYW55KTogUGxhY2VbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnBsYWNlcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgICByZXR1cm4gYXJyXG4gICAgICAuZmlsdGVyKChwOiBhbnkpID0+IHAgJiYgdHlwZW9mIHAuayA9PT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgcC54ID09PSBcIm51bWJlclwiICYmIG5vdyAtIHAudCA8IFBMQUNFX1RUTClcbiAgICAgIC5zbGljZSgtUExBQ0VfTUFYKSBhcyBQbGFjZVtdO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZVBsYWNlcyhoOiBhbnksIGxpc3Q6IFBsYWNlW10pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucGxhY2VzLCBsaXN0Lmxlbmd0aCA+IDAgPyBKU09OLnN0cmluZ2lmeShsaXN0LnNsaWNlKC1QTEFDRV9NQVgpKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZW1lbWJlclBsYWNlKGg6IGFueSwga2luZDogc3RyaW5nLCBsb2M6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IHBsYWNlc09mKGgpO1xuICAgIGNvbnN0IG5lYXIgPSBsaXN0LmZpbmQoKHApID0+IHAuayA9PT0ga2luZCAmJiBNYXRoLmh5cG90KHAueCAtIGxvYy54LCBwLnogLSBsb2MueikgPCA2KTtcbiAgICBjb25zdCBlbnRyeTogUGxhY2UgPSB7IGs6IGtpbmQsIHg6IGxvYy54LCB5OiBsb2MueSwgejogbG9jLnosIHQ6IERhdGUubm93KCkgfTtcbiAgICBpZiAobmVhcikge1xuICAgICAgbmVhci54ID0gZW50cnkueDtcbiAgICAgIG5lYXIueSA9IGVudHJ5Lnk7XG4gICAgICBuZWFyLnogPSBlbnRyeS56O1xuICAgICAgbmVhci50ID0gZW50cnkudDtcbiAgICB9IGVsc2Uge1xuICAgICAgbGlzdC5wdXNoKGVudHJ5KTtcbiAgICB9XG4gICAgd2hpbGUgKGxpc3QubGVuZ3RoID4gUExBQ0VfTUFYKSBsaXN0LnNoaWZ0KCk7XG4gICAgc2F2ZVBsYWNlcyhoLCBsaXN0KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG5lYXJlc3RQbGFjZShoOiBhbnksIGtpbmQ6IHN0cmluZywgcmFkaXVzID0gNDgpOiBQbGFjZSB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gIGxldCBiZXN0OiBQbGFjZSB8IHVuZGVmaW5lZDtcbiAgbGV0IGJlc3REID0gcmFkaXVzO1xuICBmb3IgKGNvbnN0IHAgb2YgcGxhY2VzT2YoaCkpIHtcbiAgICBpZiAocC5rICE9PSBraW5kKSBjb250aW51ZTtcbiAgICBjb25zdCBkID0gTWF0aC5oeXBvdChwLnggLSBsb2MueCwgcC56IC0gbG9jLnopO1xuICAgIGlmIChkIDwgYmVzdEQpIHtcbiAgICAgIGJlc3REID0gZDtcbiAgICAgIGJlc3QgPSBwO1xuICAgIH1cbiAgfVxuICByZXR1cm4gYmVzdDtcbn1cblxuLy8gQSBzY291dCBzaGFyZXMgcmVtZW1iZXJlZCBwbGFjZXMgd2l0aCB0aGUgaGVyZCBhcm91bmQgaXQuXG5leHBvcnQgZnVuY3Rpb24gc2hhcmVQbGFjZXMoZnJvbTogYW55LCBkaW06IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBwbGFjZXNPZihmcm9tKTtcbiAgICBpZiAobGlzdC5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBvdGhlcnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogZnJvbS5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgZm9yIChjb25zdCBvIG9mIG90aGVycykge1xuICAgICAgaWYgKG8uaWQgPT09IGZyb20uaWQpIGNvbnRpbnVlO1xuICAgICAgZm9yIChjb25zdCBwIG9mIGxpc3QpIHJlbWVtYmVyUGxhY2UobywgcC5rLCB7IHg6IHAueCwgeTogcC55LCB6OiBwLnogfSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyAtLS0tIExlYXJuZWQgY29tbWFuZHMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgY29uc3QgQ01EX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBmb2xsb3c6IFwiXHUwNDE4XHUwNDM0XHUwNDQyXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRVx1MDQzQ1wiLFxuICBzdGF5OiBcIlx1MDQyMVx1MDQ0Mlx1MDQzRVx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0MzdcdTA0MzRcdTA0MzVcdTA0NDFcdTA0NENcIixcbiAgY2FsbDogXCJcdTA0MUVcdTA0NDJcdTA0M0FcdTA0M0JcdTA0MzhcdTA0M0EgXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0M1wiLFxuICBmbHk6IFwiXHUwNDEyXHUwNDM3XHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBcIixcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21tYW5kc09mKGg6IGFueSk6IHN0cmluZ1tdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuY21kKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBbXTtcbiAgICByZXR1cm4gYXJyLmZpbHRlcigoYzogYW55KSA9PiB0eXBlb2YgYyA9PT0gXCJzdHJpbmdcIiAmJiBDTURfUlVbY10pLnNsaWNlKDAsIDgpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZENvbW1hbmQoaDogYW55LCBpZDogc3RyaW5nKTogdm9pZCB7XG4gIGlmICghQ01EX1JVW2lkXSkgcmV0dXJuO1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBjb21tYW5kc09mKGgpO1xuICAgIGlmIChsaXN0LmluY2x1ZGVzKGlkKSkgcmV0dXJuO1xuICAgIGxpc3QucHVzaChpZCk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmNtZCwgSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgwLCA4KSkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyAtLS0tIE1hcmtldCBwcmljZSBicmVha2Rvd24gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgaW50ZXJmYWNlIFByaWNlTGluZSB7XG4gIHJ1OiBzdHJpbmc7XG4gIHY6IG51bWJlcjtcbiAgbm90ZT86IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQcmljZVJlc3VsdCB7XG4gIHRvdGFsOiBudW1iZXI7XG4gIGxpbmVzOiBQcmljZUxpbmVbXTtcbiAgZ3Jvb21lZDogYm9vbGVhbjtcbn1cblxuY29uc3QgVFJBSVRfUFJJQ0U6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7XG4gIGJyYXZlOiAyLFxuICBmYXN0OiAyLFxuICBmcmllbmRseTogMixcbiAgY2FsbTogMSxcbiAgc2h5OiAwLFxuICBzdHViYm9ybjogLTEsXG59O1xuXG5jb25zdCBNT09EX1BSSUNFOiBSZWNvcmQ8TW9vZCwgbnVtYmVyPiA9IHtcbiAgaW5zcGlyZWQ6IDIsXG4gIGNhbG06IDAsXG4gIHRpcmVkOiAtMSxcbiAgc2FkOiAtMixcbn07XG5cbi8vIHYxLjg6IHRyYW5zcGFyZW50IHByaWNlID0gYnJlZWQgKyB0cmFpbmluZyArIHRydXN0ICsgdHJhaXQgKyBtb29kICtcbi8vIGNvbW1hbmRzICsgZ3JlZW4gYm9udXMgZm9yIGEgd2VsbC1ncm9vbWVkIGhvcnNlLlxuZXhwb3J0IGZ1bmN0aW9uIHByaWNlQnJlYWtkb3duKGg6IGFueSk6IFByaWNlUmVzdWx0IHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgbGluZXM6IFByaWNlTGluZVtdID0gW107XG4gIGNvbnN0IGJhc2UgPSBiciA/IDEwICsgTWF0aC5yb3VuZCgoYnIuaGVhbHRoWzBdICsgYnIuaGVhbHRoWzFdKSAvIDgpIDogODtcbiAgbGluZXMucHVzaCh7IHJ1OiBgXHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwIFx1MDBBQiR7YnIgPyBici5uYW1lLnJ1IDogUy5icmVlZExhYmVsKGgpfVx1MDBCQmAsIHY6IGJhc2UgfSk7XG5cbiAgY29uc3QgbHZsID0gTWF0aC5taW4oNiwgTWF0aC5mbG9vcihTLmdldE51bShoLCBTLksueHAsIDApIC8gMTApKTtcbiAgbGluZXMucHVzaCh7IHJ1OiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMFwiLCB2OiBsdmwgfSk7XG5cbiAgY29uc3QgdHJ1c3QgPSBNYXRoLnJvdW5kKFMuYm9uZE9mKGgpKSAqIDI7XG4gIGxpbmVzLnB1c2goeyBydTogYFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSAke1MuYm9uZFN0YXJzKFMuYm9uZExldmVsKGgpKX1gLCB2OiB0cnVzdCB9KTtcblxuICBjb25zdCB0ciA9IFMudHJhaXRPZihoKTtcbiAgY29uc3QgdHJhaXRWID0gVFJBSVRfUFJJQ0VbdHIuaWRdID8/IDA7XG4gIGxpbmVzLnB1c2goeyBydTogYFx1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogJHt0ci5ydX1gLCB2OiB0cmFpdFYgfSk7XG5cbiAgY29uc3QgbW9vZCA9IG1vb2RPZihoKTtcbiAgY29uc3QgbW9vZFYgPSBNT09EX1BSSUNFW21vb2RdO1xuICBsaW5lcy5wdXNoKHsgcnU6IGBcdTA0MURcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzU6ICR7TU9PRF9ERUZTW21vb2RdLnJ1fWAsIHY6IG1vb2RWIH0pO1xuXG4gIGNvbnN0IGNtZHMgPSBjb21tYW5kc09mKGgpO1xuICBsaW5lcy5wdXNoKHsgcnU6IGBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NEI6ICR7Y21kcy5sZW5ndGggPiAwID8gY21kcy5tYXAoKGMpID0+IENNRF9SVVtjXSkuam9pbihcIiwgXCIpIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIn1gLCB2OiBjbWRzLmxlbmd0aCB9KTtcblxuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGNvbnN0IGdyb29tZWQgPVxuICAgIGhwLmN1ciA+PSBocC5tYXggKiAwLjk1ICYmXG4gICAgIWNvbGROb3coaCkgJiZcbiAgICBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksud2V0KSAhPT0gdHJ1ZSAmJlxuICAgICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSAmJlxuICAgIFMuYm9uZE9mKGgpID49IDMgJiZcbiAgICAobW9vZCA9PT0gXCJpbnNwaXJlZFwiIHx8IG1vb2QgPT09IFwiY2FsbVwiKTtcbiAgbGluZXMucHVzaCh7IHJ1OiBcIlx1MDQyM1x1MDQ0NVx1MDQzRVx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIiwgdjogZ3Jvb21lZCA/IDMgOiAwLCBub3RlOiBncm9vbWVkID8gXCJcdTA0MzdcdTA0MzVcdTA0M0JcdTA0NTFcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMxXHUwNDNFXHUwNDNEXHUwNDQzXHUwNDQxXCIgOiB1bmRlZmluZWQgfSk7XG5cbiAgY29uc3QgdG90YWwgPSBNYXRoLm1heCgzLCBsaW5lcy5yZWR1Y2UoKHMsIGwpID0+IHMgKyBsLnYsIDApKTtcbiAgcmV0dXJuIHsgdG90YWwsIGxpbmVzLCBncm9vbWVkIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwbGF5ZXJOZWFyR2VuZXJpYyhoOiBhbnksIGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gd29ybGQuZ2V0QWxsUGxheWVycygpLnNvbWUoKHApID0+IHAuaWQgPT09IGlkKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgc3lzdGVtLCB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IgfSBmcm9tIFwiLi9kaWFnXCI7XG5pbXBvcnQge1xuICBhZGRDb21tYW5kLFxuICBjb21wdXRlTW9vZCxcbiAgZ3J1ZGdlT2YsXG4gIGhhc01lbSxcbiAgbW9vZE9mLFxuICBuZWFyZXN0UGxhY2UsXG4gIHJlY29yZExlZnQsXG4gIHJlY29yZFRhbWVkLFxuICByZW1lbWJlclBsYWNlLFxuICByb2xlT2YsXG4gIHNldE1vb2QsXG4gIHNoYXJlUGxhY2VzLFxufSBmcm9tIFwiLi9haVwiO1xuXG4vLyB2MS42IGhlcmQgYmVoYXZpb3VyOiBsZWFkZXIsIG1vdGhlciwgZmVhciwgcmVzdC9zbGVlcCwgd2VhdGhlciwgb3duZXJcbi8vIHJlY29nbml0aW9uIGFuZCBzZWxmLWZlZWRpbmcuIEJsb2NrIHNjYW5zIGFyZSBjYWNoZWQgcGVyIGhvcnNlIHNvIHRoZSBzYW1lXG4vLyBhcmVhIGlzIG5vdCBjaGVja2VkIGFnYWluIGFuZCBhZ2Fpbi5cblxudHlwZSBXZWF0aGVyID0gXCJjbGVhclwiIHwgXCJyYWluXCIgfCBcInRodW5kZXJcIjtcblxuY29uc3Qgd2VhdGhlckJ5RGltID0gbmV3IE1hcDxzdHJpbmcsIFdlYXRoZXI+KCk7XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0V2VhdGhlcigpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAod29ybGQuYWZ0ZXJFdmVudHMgYXMgYW55KS53ZWF0aGVyQ2hhbmdlPy5zdWJzY3JpYmUoKGV2OiBhbnkpID0+IHtcbiAgICAgIGNvbnN0IGRpbSA9IGV2Py5kaW1lbnNpb247XG4gICAgICBpZiAoIWRpbSkgcmV0dXJuO1xuICAgICAgY29uc3QgdyA9IFN0cmluZyhldi5uZXdXZWF0aGVyID8/IFwiXCIpLnRvTG93ZXJDYXNlKCk7XG4gICAgICB3ZWF0aGVyQnlEaW0uc2V0KGRpbS5pZCwgdy5pbmNsdWRlcyhcInRodW5kZXJcIikgPyBcInRodW5kZXJcIiA6IHcuaW5jbHVkZXMoXCJyYWluXCIpID8gXCJyYWluXCIgOiBcImNsZWFyXCIpO1xuICAgIH0pO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJpbml0V2VhdGhlclwiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gd2VhdGhlck9mKGRpbTogYW55KTogV2VhdGhlciB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHdlYXRoZXJCeURpbS5nZXQoZGltLmlkKSA/PyBcImNsZWFyXCI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBcImNsZWFyXCI7XG4gIH1cbn1cblxuLy8gLS0tLSB2MS43OiB3aW50ZXIsIHRyZWVzLCBjb2xkLCBuYW1lIGNhbGwgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuY29uc3QgTEVBRl9CTE9DS1MgPSBbXG4gIFwibWluZWNyYWZ0Om9ha19sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6YmlyY2hfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OnNwcnVjZV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6anVuZ2xlX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDphY2FjaWFfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmRhcmtfb2FrX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDptYW5ncm92ZV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6Y2hlcnJ5X2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDphemFsZWFfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmF6YWxlYV9sZWF2ZXNfZmxvd2VyZWRcIixcbl07XG5cbmNvbnN0IFNOT1dfQkxPQ0tTID0gW1xuICBcIm1pbmVjcmFmdDpzbm93X2xheWVyXCIsXG4gIFwibWluZWNyYWZ0OnNub3dcIixcbiAgXCJtaW5lY3JhZnQ6cG93ZGVyX3Nub3dcIixcbiAgXCJtaW5lY3JhZnQ6aWNlXCIsXG4gIFwibWluZWNyYWZ0OnBhY2tlZF9pY2VcIixcbiAgXCJtaW5lY3JhZnQ6Ymx1ZV9pY2VcIixcbiAgXCJtaW5lY3JhZnQ6ZnJvc3RlZF9pY2VcIixcbl07XG5cbmV4cG9ydCBjb25zdCBXQVJNX0JMT0NLUyA9IFtcImhzOnN0YWxsXCIsIFwibWluZWNyYWZ0OmNhbXBmaXJlXCIsIFwibWluZWNyYWZ0OnNvdWxfY2FtcGZpcmVcIl07XG5cbi8vIFdpbnRlciBpcyBkZXRlY3RlZCBieSBuZWFyYnkgc25vdyBhbmQgaWNlIGJsb2NrcyAodGhlIHN0YWJsZSBBUEkgaGFzIG5vIGJpb21lIGNhbGwpLlxuZXhwb3J0IGZ1bmN0aW9uIGlzV2ludGVyQXQoaDogYW55KTogYm9vbGVhbiB7XG4gIHJldHVybiBjYWNoZWRGaW5kKGgsIFwic25vd1wiLCBTTk9XX0JMT0NLUywgMywgLTEsIDEpICE9PSB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNXaW50ZXJzaG9lKGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgPT09IFwiaHM6d2ludGVyX2hvcnNlc2hvZVwiO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQ29sZChoOiBhbnkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmNvbGQpO1xuICAgIHJldHVybiB0eXBlb2YgdCA9PT0gXCJudW1iZXJcIiAmJiBEYXRlLm5vdygpIC0gdCA8IDYwMDAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5vdGlmeU93bmVyKGg6IGFueSwgdGV4dDogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghb3duZXJJZCkgcmV0dXJuO1xuICAgIGNvbnN0IG8gPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgaWYgKCFvIHx8ICFvLmRpbWVuc2lvbiB8fCBvLmRpbWVuc2lvbi5pZCAhPT0gaC5kaW1lbnNpb24uaWQpIHJldHVybjtcbiAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChvLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLngpICoqIDIgKyAoby5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56KSAqKiAyKTtcbiAgICBpZiAoZCA8PSAyMCkgKG8gYXMgYW55KS5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKHRleHQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY2F0Y2hDb2xkKGg6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jb2xkLCBEYXRlLm5vdygpKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2FybSwgMCk7XG4gICAgLy8gdjEuOCBtZW1vcnk6IGFuIG93bmVyIHdobyBsZWZ0IHRoZSBob3JzZSBpbiB0aGUgcmFpbiBpcyByZW1lbWJlcmVkLlxuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAob3duZXJJZCkge1xuICAgICAgbGV0IG93bmVyRmFyID0gdHJ1ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IG8gPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICAgIGlmIChvICYmIG8uZGltZW5zaW9uICYmIG8uZGltZW5zaW9uLmlkID09PSBoLmRpbWVuc2lvbi5pZCkge1xuICAgICAgICAgIG93bmVyRmFyID0gTWF0aC5zcXJ0KChvLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLngpICoqIDIgKyAoby5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56KSAqKiAyKSA+IDE2O1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb3duZXJGYXIgPSB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKG93bmVyRmFyKSByZWNvcmRMZWZ0KGgsIG93bmVySWQpO1xuICAgIH1cbiAgICBub3RpZnlPd25lcihoLCBgXHVEODNFXHVERDI3ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0MzRcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYoXHUwNDMwXHUwNDQxXHUwNDRDKSBcdTA0M0ZcdTA0M0VcdTA0MzQgXHUwNDM0XHUwNDNFXHUwNDM2XHUwNDM0XHUwNDUxXHUwNDNDISBcdTA0MjFcdTA0M0VcdTA0MzNcdTA0NDBcdTA0MzVcdTA0MzkgXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOVx1MDQzQlx1MDQzNSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzRlx1MDQ0M1x1MDQ0N1x1MDQzRVx1MDQzQSBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzIuYCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImNhdGNoQ29sZFwiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY3VyZUNvbGQoaDogYW55LCBob3c6IFwiaGVyYlwiIHwgXCJ3YXJtXCIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuY29sZCwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2FybSwgMCk7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjMsIHo6IGxvYy56IH0pO1xuICAgIGNvbnN0IHdoeSA9IGhvdyA9PT0gXCJoZXJiXCIgPyBcIlx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0QlwiIDogXCJcdTA0NDJcdTA0NTFcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5XHUwNDNCXHUwNDNFXCI7XG4gICAgbm90aWZ5T3duZXIoaCwgYFx1RDgzRFx1REM5QSAke1MuZW50aXR5TmFtZShoKX0gXHUwNDM3XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwISBcdTA0MUZcdTA0M0VcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0JcdTA0M0U6ICR7d2h5fS5gKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiY3VyZUNvbGRcIiwgZSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gZXNjYXBlUmUoczogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIHMucmVwbGFjZSgvWy4qKz9eJHt9KCl8W1xcXVxcXFxdL2csIFwiXFxcXCQmXCIpO1xufVxuXG4vLyBBIGhvcnNlIGFuc3dlcnMgd2hlbiB0aGUgcGxheWVyIGNhbGxzIGl0cyBuYW1lIGluIG5lYXJieSBjaGF0IChvciB3aXRoXG4vLyAvc2NyaXB0ZXZlbnQgaHM6Y2FsbCA8bmFtZT4pLiBXb3JkIGJvdW5kcyBrZWVwIHNob3J0IG5hbWVzIGluc2lkZSBvdGhlclxuLy8gd29yZHMgZnJvbSB0cmlnZ2VyaW5nIHRoZSBjYWxsLlxuZXhwb3J0IGZ1bmN0aW9uIG9uQ2hhdENhbGwocGxheWVyOiBhbnksIG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCB0eXBlb2YgbWVzc2FnZSAhPT0gXCJzdHJpbmdcIikgcmV0dXJuO1xuICBjb25zdCB0ZXh0ID0gbWVzc2FnZS50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgaWYgKHRleHQubGVuZ3RoIDwgMikgcmV0dXJuO1xuICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjQsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGxldCBjYWxsZWQgPSAwO1xuICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgaWYgKGNhbGxlZCA+PSA0KSBicmVhaztcbiAgICB0cnkge1xuICAgICAgaWYgKCFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcmF3ID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IChoLm5hbWVUYWcgfHwgXCJcIik7XG4gICAgICBjb25zdCBuYW1lID0gcmF3LnRyaW0oKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgaWYgKG5hbWUubGVuZ3RoIDwgMikgY29udGludWU7XG4gICAgICBjb25zdCByZSA9IG5ldyBSZWdFeHAoYChefFteYS16XHUwNDMwLVx1MDQ0Rlx1MDQ1MTAtOV0pJHtlc2NhcGVSZShuYW1lKX0oJHxbXmEtelx1MDQzMC1cdTA0NEZcdTA0NTEwLTldKWAsIFwiaVwiKTtcbiAgICAgIGlmICghcmUudGVzdCh0ZXh0KSkgY29udGludWU7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuY2FsbCwgbm93ICsgMTIwMDApO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgICAgYWRkQ29tbWFuZChoLCBcImNhbGxcIik7XG4gICAgICBicmFpbnMuZGVsZXRlKGguaWQpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgY2FsbGVkKys7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDNcdTA0NDFcdTA0M0JcdTA0NEJcdTA0NDhcdTA0MzBcdTA0M0IoXHUwNDMwKSBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzMVx1MDQzNVx1MDQzNlx1MDQzOFx1MDQ0MiFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBpZiAoY2FsbGVkID4gMCkge1xuICAgIHRyeSB7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGluaXRDaGF0Q2FsbCgpOiB2b2lkIHtcbiAgY29uc3QgaGFuZGxlciA9IChldjogYW55KSA9PiB7XG4gICAgY29uc3Qgc2VuZGVyID0gZXY/LnNlbmRlcjtcbiAgICBjb25zdCBtc2cgPSBTdHJpbmcoZXY/Lm1lc3NhZ2UgPz8gXCJcIik7XG4gICAgLy8gYmVmb3JlRXZlbnRzIHJ1biByZWFkLW9ubHksIHNvIHRoZSB3b3JrIGlzIG1vdmVkIHRvIHRoZSBuZXh0IHRpY2suXG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBvbkNoYXRDYWxsKHNlbmRlciwgbXNnKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJjaGF0Q2FsbFwiLCBlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfTtcbiAgdHJ5IHtcbiAgICBjb25zdCBhZnRlciA9ICh3b3JsZCBhcyBhbnkpLmFmdGVyRXZlbnRzPy5jaGF0U2VuZDtcbiAgICBpZiAoYWZ0ZXIgJiYgdHlwZW9mIGFmdGVyLnN1YnNjcmliZSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICBhZnRlci5zdWJzY3JpYmUoaGFuZGxlcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGJlZm9yZSA9ICh3b3JsZCBhcyBhbnkpLmJlZm9yZUV2ZW50cz8uY2hhdFNlbmQ7XG4gICAgaWYgKGJlZm9yZSAmJiB0eXBlb2YgYmVmb3JlLnN1YnNjcmliZSA9PT0gXCJmdW5jdGlvblwiKSBiZWZvcmUuc3Vic2NyaWJlKGhhbmRsZXIpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgLy8gY2hhdCBldmVudHMgYXJlIG5vdCBpbiB0aGUgc3RhYmxlIDIuMCB0eXBlczsgL3NjcmlwdGV2ZW50IGhzOmNhbGwgc3RpbGwgd29ya3NcbiAgICBsb2dFcnJvcihcImluaXRDaGF0Q2FsbFwiLCBlKTtcbiAgfVxufVxuXG5jb25zdCBGT0FMX0ZMWV9UQUcgPSBcImhzX2ZvYWxfZmx5XCI7XG5cbmZ1bmN0aW9uIHN0YXJ0Rm9hbFRha2VvZmYoaDogYW55LCBtb206IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgY29uc3QgbWwgPSBtb20ubG9jYXRpb247XG4gICAgY29uc3QgZHggPSBtbC54IC0gbG9jLng7XG4gICAgY29uc3QgZHogPSBtbC56IC0gbG9jLno7XG4gICAgY29uc3QgbGVuID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KSB8fCAxO1xuICAgIGguYWRkVGFnKEZPQUxfRkxZX1RBRyk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgIGguYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgaC5hcHBseUltcHVsc2UoeyB4OiAoZHggLyBsZW4pICogMC4zNSwgeTogMC41NSwgejogKGR6IC8gbGVuKSAqIDAuMzUgfSk7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDAuOSwgejogbG9jLnogfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIFdpbmdlZCBmb2FscyBsZWFybiB0byBmbHk6IHRoZXkgaG9wIGludG8gdGhlIGFpciB3aGVuIHRoZSBtb3RoZXIgaXMgZmx5aW5nXG4vLyBhd2F5IGFuZCBnbGlkZSBhZnRlciBoZXIsIHRoZW4gbGFuZCByaWdodCBiZWhpbmQgaGVyLlxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tGb2FsRmxpZ2h0KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtGT0FMX0ZMWV9UQUddIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBtb21JZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKCFtb21JZCB8fCAhUy5pc0JhYnkoaCkpIHtcbiAgICAgICAgICBoLnJlbW92ZVRhZyhGT0FMX0ZMWV9UQUcpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGxldCBtb206IGFueTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBtb20gPSB3b3JsZC5nZXRFbnRpdHkobW9tSWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBtb20gPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFtb20gfHwgIW1vbS5kaW1lbnNpb24gfHwgbW9tLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSB7XG4gICAgICAgICAgaC5yZW1vdmVUYWcoRk9BTF9GTFlfVEFHKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBtbCA9IG1vbS5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgZDMgPSBNYXRoLnNxcnQoKG1sLnggLSBsb2MueCkgKiogMiArIChtbC55IC0gbG9jLnkpICoqIDIgKyAobWwueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgICAgaWYgKGQzIDw9IDIuNiB8fCBkMyA+IDI2KSB7XG4gICAgICAgICAgaC5yZW1vdmVUYWcoRk9BTF9GTFlfVEFHKTtcbiAgICAgICAgICBoLmNsZWFyVmVsb2NpdHkoKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICBjb25zdCBkeCA9IG1sLnggLSBsb2MueDtcbiAgICAgICAgY29uc3QgZHogPSBtbC56IC0gbG9jLno7XG4gICAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeikgfHwgMTtcbiAgICAgICAgY29uc3QgbGlmdCA9IG1sLnkgPiBsb2MueSArIDAuNSA/IDAuMiA6IC0wLjE7XG4gICAgICAgIGNvbnN0IGN1ciA9IGguZ2V0VmVsb2NpdHkoKTtcbiAgICAgICAgaC5hcHBseUltcHVsc2Uoe1xuICAgICAgICAgIHg6IE1hdGgubWF4KC0wLjMsIE1hdGgubWluKDAuMywgKGR4IC8gbGVuKSAqIDAuMyAtIGN1ci54KSksXG4gICAgICAgICAgeTogTWF0aC5tYXgoLTAuMywgTWF0aC5taW4oMC4zLCBsaWZ0IC0gY3VyLnkpKSxcbiAgICAgICAgICB6OiBNYXRoLm1heCgtMC4zLCBNYXRoLm1pbigwLjMsIChkeiAvIGxlbikgKiAwLjMgLSBjdXIueikpLFxuICAgICAgICB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuLy8gLS0tLSBDYWNoZWQgYmxvY2sgc2VhcmNoIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuaW50ZXJmYWNlIFNjYW5FbnRyeSB7XG4gIHQ6IG51bWJlcjtcbiAgcTogc3RyaW5nO1xuICByZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkO1xufVxuXG5jb25zdCBzY2FuQ2FjaGUgPSBuZXcgTWFwPHN0cmluZywgU2NhbkVudHJ5PigpO1xuY29uc3QgU0NBTl9UVEwgPSA2MDAwO1xuXG5leHBvcnQgZnVuY3Rpb24gY2FjaGVkRmluZChcbiAgaDogYW55LFxuICBraW5kOiBzdHJpbmcsXG4gIGlkczogc3RyaW5nW10sXG4gIHJhZGl1czogbnVtYmVyLFxuICBkeU1pbiA9IC0yLFxuICBkeU1heCA9IDIsXG4pOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCB7XG4gIGxldCBrZXk6IHN0cmluZztcbiAgbGV0IHE6IHN0cmluZztcbiAgbGV0IGxvYzogYW55O1xuICB0cnkge1xuICAgIGxvYyA9IGgubG9jYXRpb247XG4gICAga2V5ID0gYCR7aC5pZH06JHtraW5kfWA7XG4gICAgcSA9IGAke01hdGguZmxvb3IobG9jLnggLyA0KX0sJHtNYXRoLmZsb29yKGxvYy55IC8gNCl9LCR7TWF0aC5mbG9vcihsb2MueiAvIDQpfWA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgaGl0ID0gc2NhbkNhY2hlLmdldChrZXkpO1xuICBpZiAoaGl0ICYmIGhpdC5xID09PSBxICYmIG5vdyAtIGhpdC50IDwgU0NBTl9UVEwpIHJldHVybiBoaXQucmVzO1xuICBpZiAoc2NhbkNhY2hlLnNpemUgPiA3MDApIHNjYW5DYWNoZS5jbGVhcigpO1xuICBsZXQgYmVzdDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG4gIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICBsZXQgZGltOiBhbnk7XG4gIHRyeSB7XG4gICAgZGltID0gaC5kaW1lbnNpb247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbiAgY29uc3QgYnggPSBNYXRoLmZsb29yKGxvYy54KTtcbiAgY29uc3QgYnkgPSBNYXRoLmZsb29yKGxvYy55KTtcbiAgY29uc3QgYnogPSBNYXRoLmZsb29yKGxvYy56KTtcbiAgZm9yIChsZXQgZHggPSAtcmFkaXVzOyBkeCA8PSByYWRpdXM7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IC1yYWRpdXM7IGR6IDw9IHJhZGl1czsgZHorKykge1xuICAgICAgY29uc3QgZDIgPSBkeCAqIGR4ICsgZHogKiBkejtcbiAgICAgIGlmIChkMiA+PSBiZXN0RCkgY29udGludWU7XG4gICAgICBmb3IgKGxldCBkeSA9IGR5TWluOyBkeSA8PSBkeU1heDsgZHkrKykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0pO1xuICAgICAgICAgIGlmIChiICYmIGlkcy5pbmNsdWRlcyhiLnR5cGVJZCkpIHtcbiAgICAgICAgICAgIGJlc3REID0gZDI7XG4gICAgICAgICAgICBiZXN0ID0geyB4OiBieCArIGR4ICsgMC41LCB5OiBieSArIGR5LCB6OiBieiArIGR6ICsgMC41IH07XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGNodW5rIG5vdCBsb2FkZWRcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBzY2FuQ2FjaGUuc2V0KGtleSwgeyB0OiBub3csIHEsIHJlczogYmVzdCB9KTtcbiAgcmV0dXJuIGJlc3Q7XG59XG5cbi8vIC0tLS0gTW92ZW1lbnQgaGVscGVycyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIHN0ZXBUb3dhcmQoaDogYW55LCB0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSwgc3BlZWQ6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgY29uc3QgZHggPSB0LnggLSBsb2MueDtcbiAgICBjb25zdCBkeiA9IHQueiAtIGxvYy56O1xuICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgIGlmIChkIDwgMC40KSByZXR1cm47XG4gICAgY29uc3QgcyA9IE1hdGgubWluKHNwZWVkLCBkKTtcbiAgICBsZXQgZHkgPSAwO1xuICAgIGlmICh0LnkgPiBsb2MueSArIDEuMSkgZHkgPSAwLjU7XG4gICAgZWxzZSBpZiAodC55IDwgbG9jLnkgLSAxLjEpIGR5ID0gLTAuNTtcbiAgICBoLnRlbGVwb3J0KHsgeDogbG9jLnggKyAoZHggLyBkKSAqIHMsIHk6IGxvYy55ICsgZHksIHo6IGxvYy56ICsgKGR6IC8gZCkgKiBzIH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNOaWdodE5vdygpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gKHdvcmxkIGFzIGFueSkuZ2V0VGltZU9mRGF5ID8gd29ybGQuZ2V0VGltZU9mRGF5KCkgOiAwO1xuICAgIHJldHVybiB0ID4gMTMwMDAgJiYgdCA8IDIzMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhbmljKGg6IGFueSwgZnJvbTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBsZXQgZHggPSBsb2MueCAtIGZyb20ueDtcbiAgICBsZXQgZHogPSBsb2MueiAtIGZyb20uejtcbiAgICBsZXQgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgaWYgKGQgPCAwLjEpIHtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBkeCA9IE1hdGguY29zKGEpO1xuICAgICAgZHogPSBNYXRoLnNpbihhKTtcbiAgICAgIGQgPSAxO1xuICAgIH1cbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IChkeCAvIGQpICogMC41NSwgeTogMC4yMiwgejogKGR6IC8gZCkgKiAwLjU1IH0pO1xuICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNjAsIHsgYW1wbGlmaWVyOiAyLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBoLmFkZFRhZyhcImhzX2ZsZWVcIik7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgIGJyYWlucy5kZWxldGUoaC5pZCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcInBhbmljXCIsIGUpO1xuICB9XG59XG5cbi8vIC0tLS0gT3duZXIgcmVjb2duaXRpb24gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IG93bmVyU2VlbiA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBzdHJhbmdlcldhcm4gPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gc3RyYW5nZXJXYXJuVGljayhob3JzZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgbGFzdCA9IHN0cmFuZ2VyV2Fybi5nZXQoaG9yc2VJZCkgPz8gMDtcbiAgaWYgKG5vdyAtIGxhc3QgPCA0MDAwKSByZXR1cm4gZmFsc2U7XG4gIHN0cmFuZ2VyV2Fybi5zZXQoaG9yc2VJZCwgbm93KTtcbiAgaWYgKHN0cmFuZ2VyV2Fybi5zaXplID4gNDAwKSBzdHJhbmdlcldhcm4uY2xlYXIoKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbi8vIC0tLS0gdjEuODogVXRpbGl0eSBBSSBicmFpbiB3aXRoIGh5c3RlcmVzaXMgYW5kIExPRCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgQnJhaW4ge1xuICBnb2FsOiBzdHJpbmc7XG4gIHVudGlsOiBudW1iZXI7XG4gIG5leHRUaGluazogbnVtYmVyO1xuICB0YXJnZXQ/OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfTtcbiAgc2NvcmU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENhbmQge1xuICBnb2FsOiBzdHJpbmc7XG4gIHNjb3JlOiBudW1iZXI7XG4gIHRhcmdldD86IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9O1xufVxuXG5jb25zdCBicmFpbnMgPSBuZXcgTWFwPHN0cmluZywgQnJhaW4+KCk7XG5jb25zdCBzZW50aW5lbFdhcm5BdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBwdXNoQXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuY29uc3QgcGxheUF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbmNvbnN0IHNjb3V0QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuY29uc3Qgc2NvdXRUdXJuID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuLy8gTE9EIChsZXZlbCBvZiBkZXRhaWwpOiBuZWFyIGhvcnNlcyB0aGluayBldmVyeSAxLTEuNSBzLCBtaWRkbGUgb25lcyBldmVyeVxuLy8gMy01IHMsIGZhciBvbmVzICg+IDY0IGJsb2Nrcykgc2tpcCB0aGUgYnJhaW4gYW5kIGNhdGNoIHVwIG9uIHJldHVybi5cbmNvbnN0IExPRF9ORUFSID0gMzI7XG5jb25zdCBMT0RfTUlEID0gNjQ7XG5jb25zdCBMT0NLX01JTiA9IDUwMDA7XG5jb25zdCBMT0NLX1ZBUiA9IDUwMDA7XG5jb25zdCBIWVNURVJFU0lTID0gMTU7XG5jb25zdCBVUkdFTlQgPSA4NTtcblxuZXhwb3J0IGNvbnN0IEdPQUxfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGlkbGU6IFwiXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCIsXG4gIHdhdGVyOiBcIlx1MDQzOFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0M0EgXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDM1XCIsXG4gIGZvb2Q6IFwiXHUwNDM4XHUwNDQ5XHUwNDM1XHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1wiLFxuICBzYWx0OiBcIlx1MDQzOFx1MDQ0OVx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0VcdTA0M0JcdTA0NENcIixcbiAgc2xlZXA6IFwiXHUwNDQxXHUwNDNGXHUwNDM4XHUwNDQyIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzhcdTA0NDlcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDNFXHUwNDNEXCIsXG4gIGhpZGU6IFwiXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDQ3XHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRVx1MDQ0MiBcdTA0MzNcdTA0NDBcdTA0M0VcdTA0MzdcdTA0NEJcIixcbiAgY2FsbDogXCJcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzhcdTA0NDIgXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0M1wiLFxuICBoZXJkOiBcIlx1MDQzOFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDRFIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQzMFwiLFxuICBmcmllbmQ6IFwiXHUwNDMzXHUwNDQzXHUwNDNCXHUwNDRGXHUwNDM1XHUwNDQyIFx1MDQ0MSBcdTA0MzRcdTA0NDBcdTA0NDNcdTA0MzNcdTA0M0VcdTA0M0NcIixcbiAgcGxheTogXCJcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzVcdTA0NDJcIixcbiAgc2VudGluZWw6IFwiXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM4XHUwNDQyIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcIixcbiAgbGVhZGVyOiBcIlx1MDQzMlx1MDQzNVx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0QgXHUwNDNBIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0MyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDM1XCIsXG4gIG5hbm55OiBcIlx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzdcdTA0MzAgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDRGXHUwNDQyXHUwNDMwXHUwNDNDXHUwNDM4XCIsXG4gIHNjb3V0OiBcIlx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQzNVx1MDQzNFx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzBcIixcbiAgeWllbGQ6IFwiXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQ0M1wiLFxuICBiZWxsOiBcIlx1MDQzOFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0M0EgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzRlx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0JcdTA0NDNcIixcbiAgZmlyZTogXCJcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNFXHUwNDQyIFx1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0RlwiLFxuICBhdm9pZDogXCJcdTA0M0VcdTA0NDJcdTA0NDVcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDNFXHUwNDQyIFx1MDQzRVx1MDQzMVx1MDQzOFx1MDQzNFx1MDQ0N1x1MDQzOFx1MDQzQVx1MDQzMFwiLFxufTtcblxuY29uc3QgVEhSRUFUX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICB6b21iaWU6IFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4XCIsXG4gIGh1c2s6IFwiXHUwNDI1XHUwNDMwXHUwNDQxXHUwNDNBXCIsXG4gIGRyb3duZWQ6IFwiXHUwNDIzXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDM4XHUwNDNBXCIsXG4gIHpvbWJpZV92aWxsYWdlcjogXCJcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDXCIsXG4gIHpvbWJpZV92aWxsYWdlcl92MjogXCJcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDXCIsXG4gIHNrZWxldG9uOiBcIlx1MDQyMVx1MDQzQVx1MDQzNVx1MDQzQlx1MDQzNVx1MDQ0MlwiLFxuICBzdHJheTogXCJcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0VcdTA0NDBcIixcbiAgcGlsbGFnZXI6IFwiXHUwNDIwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDM5XHUwNDNEXHUwNDM4XHUwNDNBXCIsXG4gIHZpbmRpY2F0b3I6IFwiXHUwNDFGXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXCIsXG4gIGV2b2NhdGlvbl9pbGxhZ2VyOiBcIlx1MDQxN1x1MDQzMFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1wiLFxuICBjcmVlcGVyOiBcIlx1MDQxQVx1MDQ0MFx1MDQzOFx1MDQzRlx1MDQzNVx1MDQ0MFwiLFxuICBzcGlkZXI6IFwiXHUwNDFGXHUwNDMwXHUwNDQzXHUwNDNBXCIsXG4gIGNhdmVfc3BpZGVyOiBcIlx1MDQxRlx1MDQzNVx1MDQ0OVx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0ZcdTA0MzBcdTA0NDNcdTA0M0FcIixcbiAgd2l0Y2g6IFwiXHUwNDEyXHUwNDM1XHUwNDM0XHUwNDRDXHUwNDNDXHUwNDMwXCIsXG4gIHdvbGY6IFwiXHUwNDEyXHUwNDNFXHUwNDNCXHUwNDNBXCIsXG59O1xuXG5mdW5jdGlvbiBnb2FsT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgZyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5nb2FsKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIHJldHVybiBnICYmIEdPQUxfUlVbZ10gPyBnIDogXCJpZGxlXCI7XG59XG5cbmZ1bmN0aW9uIHNldEdvYWxQcm9wKGg6IGFueSwgZ29hbDogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5nb2FsKSAhPT0gZ29hbCkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmdvYWwsIGdvYWwpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBkaXN0MihhOiBhbnksIGI6IGFueSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLnNxcnQoKGEueCAtIGIueCkgKiogMiArIChhLnogLSBiLnopICoqIDIpO1xufVxuXG5mdW5jdGlvbiBoYXNoU2lkZShzOiBzdHJpbmcpOiBudW1iZXIge1xuICBsZXQgc3VtID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBzLmxlbmd0aDsgaSsrKSBzdW0gPSAoc3VtICsgcy5jaGFyQ29kZUF0KGkpKSAlIDc7XG4gIHJldHVybiBzdW0gJSAyID09PSAwID8gMSA6IC0xO1xufVxuXG5mdW5jdGlvbiBmaW5kVGhyZWF0KGRpbTogYW55LCBsb2M6IGFueSwgcmFkaXVzOiBudW1iZXIsIHRhbWVkOiBib29sZWFuKTogYW55IHwgdW5kZWZpbmVkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBtb2JzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IHJhZGl1cywgZmFtaWxpZXM6IFtcIm1vbnN0ZXJcIl0gfSk7XG4gICAgbGV0IGJlc3Q6IGFueTtcbiAgICBsZXQgYmVzdEQgPSBJbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgbW9icykge1xuICAgICAgaWYgKCFTLkhPU1RJTEVfVFlQRVMuaGFzKG0udHlwZUlkKSkgY29udGludWU7XG4gICAgICBpZiAobS50eXBlSWQgPT09IFwibWluZWNyYWZ0OndvbGZcIiAmJiB0YW1lZCkgY29udGludWU7XG4gICAgICBjb25zdCBkMiA9IChtLmxvY2F0aW9uLnggLSBsb2MueCkgKiogMiArIChtLmxvY2F0aW9uLnogLSBsb2MueikgKiogMjtcbiAgICAgIGlmIChkMiA8IGJlc3REKSB7XG4gICAgICAgIGJlc3REID0gZDI7XG4gICAgICAgIGJlc3QgPSBtO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBmaXJlT2YoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgaWYgKChoIGFzIGFueSkuaXNPbkZpcmUgPT09IHRydWUpIHJldHVybiB0cnVlO1xuICAgIHJldHVybiBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpvbmZpcmVcIikgIT09IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIGdyb3VuZFkoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCBieCA9IE1hdGguZmxvb3IoeCk7XG4gIGNvbnN0IGJ6ID0gTWF0aC5mbG9vcih6KTtcbiAgY29uc3QgYnkgPSBNYXRoLmZsb29yKHkpO1xuICBmb3IgKGxldCBkeSA9IDU7IGR5ID49IC01OyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCwgeTogYnkgKyBkeSwgejogYnogfSk7XG4gICAgICBpZiAoYiAmJiBiLmlzU29saWQgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OndhdGVyXCIgJiYgIWIudHlwZUlkLmluY2x1ZGVzKFwibGVhdmVzXCIpKSByZXR1cm4gYnkgKyBkeSArIDE7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBjaHVuayBtYXkgbm90IGJlIGxvYWRlZFxuICAgIH1cbiAgfVxuICByZXR1cm4geTtcbn1cblxuZnVuY3Rpb24gZ3JvdW5kUG9pbnQoZGltOiBhbnksIHA6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9KTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICByZXR1cm4geyB4OiBwLngsIHk6IGdyb3VuZFkoZGltLCBwLngsIHAueSwgcC56KSwgejogcC56IH07XG59XG5cbmZ1bmN0aW9uIGNsZWFyUmVzdChoOiBhbnkpOiB2b2lkIHtcbiAgaWYgKE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKSA+IDApIHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgdHJ5IHtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gY2F0Y2hVcChoOiBhbnksIGVsYXBzZWRNczogbnVtYmVyKTogdm9pZCB7XG4gIC8vIEZhciBhd2F5ICg+IDY0IGJsb2NrcykgdGhlIGJyYWluIGRvZXMgbm90IHJ1bjsgb24gcmV0dXJuIHRoaXJzdCBhbmQgcmVzdFxuICAvLyBhcmUgc2V0dGxlZCBieSB0aGUgZWxhcHNlZCB0aW1lLlxuICBjb25zdCBtaW51dGVzID0gTWF0aC5taW4oNjAsIGVsYXBzZWRNcyAvIDYwMDAwKTtcbiAgY29uc3QgdGhpcnN0ID0gTWF0aC5tYXgoMCwgUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKSAtIG1pbnV0ZXMgKiAxLjUpO1xuICBTLnNldE51bShoLCBTLksudGhpcnN0LCB0aGlyc3QpO1xuICBTLnNldE51bShoLCBTLksucmVzdCwgMCk7XG4gIHRyeSB7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdXBkYXRlTW9vZChoOiBhbnksIGRpbTogYW55LCBuaWdodDogYm9vbGVhbik6IHZvaWQge1xuICBTLnNldE51bShoLCBTLksubW9vZFQsIERhdGUubm93KCkpO1xuICBsZXQgbmVhckZyaWVuZCA9IGZhbHNlO1xuICBsZXQgb3duZXJOZWFyID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3Qgb3RoZXJzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgIG5lYXJGcmllbmQgPSBvdGhlcnMuc29tZSgobzogYW55KSA9PiBvLmlkICE9PSBoLmlkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAob3duZXJJZCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgICAgb3duZXJOZWFyID0gISFvICYmIG8uZGltZW5zaW9uPy5pZCA9PT0gZGltLmlkICYmIGRpc3QyKG8ubG9jYXRpb24sIGgubG9jYXRpb24pIDwgMTI7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgLy8gQSB3YWxrIHdpdGggYSBmcmllbmQgY3VyZXMgc2FkbmVzcy5cbiAgaWYgKG5lYXJGcmllbmQgJiYgUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjA1KSB7XG4gICAgY29uc3QgdCA9IFMuZ2V0TnVtKGgsIFMuSy5mcmllbmRULCAwKSArIDMwMDA7XG4gICAgaWYgKHQgPj0gNjAwMCkge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLndhbGtlZEF0LCBEYXRlLm5vdygpKTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5mcmllbmRULCAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmZyaWVuZFQsIHQpO1xuICAgIH1cbiAgfVxuICBzZXRNb29kKGgsIGNvbXB1dGVNb29kKGgsIHsgbmlnaHQsIG5lYXJGcmllbmQsIG93bmVyTmVhciB9KSk7XG59XG5cbmZ1bmN0aW9uIHJlY29nbml6ZU93bmVyKGg6IGFueSwgZGltOiBhbnksIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKCFvd25lcklkKSByZXR1cm47XG4gIGlmICghaGFzTWVtKGgsIFwidGFtZWRcIiwgb3duZXJJZCkpIHJlY29yZFRhbWVkKGgsIG93bmVySWQpO1xuICBsZXQgb3duZXI6IGFueTtcbiAgdHJ5IHtcbiAgICBvd25lciA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgfSBjYXRjaCB7XG4gICAgb3duZXIgPSB1bmRlZmluZWQ7XG4gIH1cbiAgaWYgKCFvd25lciB8fCAhb3duZXIuZGltZW5zaW9uIHx8IG93bmVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSByZXR1cm47XG4gIGNvbnN0IGQgPSBkaXN0Mihvd25lci5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gIGlmIChkIDwgNikge1xuICAgIGNvbnN0IHByZXYgPSBvd25lclNlZW4uZ2V0KGguaWQpO1xuICAgIG93bmVyU2Vlbi5zZXQoaC5pZCwgbm93KTtcbiAgICBpZiAob3duZXJTZWVuLnNpemUgPiA0MDApIG93bmVyU2Vlbi5jbGVhcigpO1xuICAgIGlmIChwcmV2ICE9PSB1bmRlZmluZWQgJiYgbm93IC0gcHJldiA+IDE1MDAwKSB7XG4gICAgICB0cnkge1xuICAgICAgICBvd25lci5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQ0M1x1MDQzN1x1MDQzRFx1MDQzMFx1MDQzQihcdTA0MzApIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RiFgKTtcbiAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBvd25lckVudGl0eU9mKGg6IGFueSwgZGltOiBhbnkpOiBhbnkge1xuICBjb25zdCBpZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGNvbnN0IG8gPSB3b3JsZC5nZXRFbnRpdHkoaWQpO1xuICAgIHJldHVybiBvICYmIG8uZGltZW5zaW9uICYmIG8uZGltZW5zaW9uLmlkID09PSBkaW0uaWQgPyBvIDogdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIGZvcm1hdGlvblRhcmdldChoOiBhbnksIGxlYWRlcjogYW55KTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICAvLyBGb3JtYXRpb246IHRoZSBsZWFkZXIgaXMgaW4gZnJvbnQsIGZvYWxzIGFuZCB0aGUgbmFubnkgc3RheSBpbiB0aGUgY2VudHJlLFxuICAvLyBicmF2ZSBhZHVsdHMgd2FsayBvbiB0aGUgZmxhbmtzLlxuICBjb25zdCBsbCA9IGxlYWRlci5sb2NhdGlvbjtcbiAgbGV0IHJvdCA9IDA7XG4gIHRyeSB7XG4gICAgcm90ID0gKGxlYWRlci5nZXRSb3RhdGlvbigpLnkgKiBNYXRoLlBJKSAvIDE4MDtcbiAgfSBjYXRjaCB7XG4gICAgcm90ID0gMDtcbiAgfVxuICBjb25zdCBmeCA9IC1NYXRoLnNpbihyb3QpO1xuICBjb25zdCBmeiA9IE1hdGguY29zKHJvdCk7XG4gIGNvbnN0IHJ4ID0gLWZ6O1xuICBjb25zdCByeiA9IGZ4O1xuICBjb25zdCBzaWRlID0gaGFzaFNpZGUoaC5pZCk7XG4gIGxldCBiYWNrID0gMS4yO1xuICBsZXQgbGF0ID0gMi40ICogc2lkZTtcbiAgaWYgKFMuaXNCYWJ5KGgpKSB7XG4gICAgYmFjayA9IDIuNjtcbiAgICBsYXQgPSAwLjcgKiBzaWRlO1xuICB9IGVsc2Uge1xuICAgIGNvbnN0IHJvbGUgPSByb2xlT2YoaCk7XG4gICAgaWYgKHJvbGUgPT09IFwibmFubnlcIikge1xuICAgICAgYmFjayA9IDIuMjtcbiAgICAgIGxhdCA9IDEuNCAqIHNpZGU7XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSBcInNlbnRpbmVsXCIpIHtcbiAgICAgIGJhY2sgPSAwLjU7XG4gICAgICBsYXQgPSAzLjIgKiBzaWRlO1xuICAgIH0gZWxzZSBpZiAocm9sZSA9PT0gXCJsZWFkZXJcIikge1xuICAgICAgYmFjayA9IDA7XG4gICAgICBsYXQgPSAwO1xuICAgIH1cbiAgfVxuICByZXR1cm4geyB4OiBsbC54IC0gZnggKiBiYWNrICsgcnggKiBsYXQsIHk6IGxsLnksIHo6IGxsLnogLSBmeiAqIGJhY2sgKyByeiAqIGxhdCB9O1xufVxuXG5mdW5jdGlvbiBmb2Fsc05lYXIoZGltOiBhbnksIGxvYzogYW55LCByYWRpdXM6IG51bWJlcik6IGFueVtdIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IHJhZGl1cywgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pLmZpbHRlcigoZTogYW55KSA9PiBTLmlzQmFieShlKSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5mdW5jdGlvbiBoZXJkQ2VudGVyT2YoaDogYW55LCBkaW06IGFueSwgbGVhZGVyPzogYW55KTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBjb25zdCBiYXNlID0gbGVhZGVyICYmIGxlYWRlci5kaW1lbnNpb24gJiYgbGVhZGVyLmRpbWVuc2lvbi5pZCA9PT0gZGltLmlkID8gbGVhZGVyLmxvY2F0aW9uIDogaC5sb2NhdGlvbjtcbiAgbGV0IHggPSBiYXNlLng7XG4gIGxldCB5ID0gYmFzZS55O1xuICBsZXQgeiA9IGJhc2UuejtcbiAgbGV0IG4gPSAxO1xuICB0cnkge1xuICAgIGNvbnN0IG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDE2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgZm9yIChjb25zdCBvIG9mIG5lYXIpIHtcbiAgICAgIGlmIChvLmlkID09PSBoLmlkIHx8IG8uaGFzVGFnKFwiaHNfbGVhZFwiKSB8fCBTLmlzQmFieShvKSkgY29udGludWU7XG4gICAgICB4ICs9IG8ubG9jYXRpb24ueDtcbiAgICAgIHkgKz0gby5sb2NhdGlvbi55O1xuICAgICAgeiArPSBvLmxvY2F0aW9uLno7XG4gICAgICBuKys7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4geyB4OiB4IC8gbiwgeTogeSAvIG4sIHo6IHogLyBuIH07XG59XG5cbmZ1bmN0aW9uIHNlbnRpbmVsUG9zdChoOiBhbnksIGRpbTogYW55LCBsZWFkZXI6IGFueSk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgaWYgKCFsZWFkZXIgfHwgIWxlYWRlci5kaW1lbnNpb24gfHwgbGVhZGVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSByZXR1cm4gaC5sb2NhdGlvbjtcbiAgY29uc3QgYmFzZSA9IGxlYWRlci5sb2NhdGlvbjtcbiAgY29uc3QgYW5nID0gKChNYXRoLmZsb29yKERhdGUubm93KCkgLyA4MDAwKSAlIDEyKSAqIDMwICogTWF0aC5QSSkgLyAxODA7XG4gIGNvbnN0IHggPSBiYXNlLnggKyBNYXRoLmNvcyhhbmcpICogNC41O1xuICBjb25zdCB6ID0gYmFzZS56ICsgTWF0aC5zaW4oYW5nKSAqIDQuNTtcbiAgcmV0dXJuIHsgeCwgeTogZ3JvdW5kWShkaW0sIHgsIGJhc2UueSwgeiksIHogfTtcbn1cblxuZnVuY3Rpb24gdHVybkhlYWQoaDogYW55LCBub3c6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IHlhdyA9IE1hdGguc2luKG5vdyAvIDE1MDApICogNzA7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBoLnRlbGVwb3J0KHsgeDogbG9jLngsIHk6IGxvYy55LCB6OiBsb2MueiB9LCB7IHJvdGF0aW9uOiB7IHg6IDAsIHk6IHlhdyB9IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBzZW50aW5lbFdhcm4oaDogYW55LCBtb2I6IGFueSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgaWYgKG5vdyAtIChzZW50aW5lbFdhcm5BdC5nZXQoaC5pZCkgPz8gMCkgPCA2MDAwKSByZXR1cm47XG4gIHNlbnRpbmVsV2FybkF0LnNldChoLmlkLCBub3cpO1xuICBpZiAoc2VudGluZWxXYXJuQXQuc2l6ZSA+IDQwMCkgc2VudGluZWxXYXJuQXQuY2xlYXIoKTtcbiAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgY29uc3QgbW9iSWQgPSBTdHJpbmcobW9iPy50eXBlSWQgPz8gXCJcIikucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIik7XG4gIGNvbnN0IG1vYlJ1ID0gVEhSRUFUX1JVW21vYklkXSA/PyBtb2JJZDtcbiAgdHJ5IHtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMi40LCB6OiBsb2MueiB9KTtcbiAgICBoLmRpbWVuc2lvbi5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIiwgbG9jKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgZm9yIChjb25zdCBwbCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICB0cnkge1xuICAgICAgaWYgKHBsLmRpbWVuc2lvbi5pZCAhPT0gaC5kaW1lbnNpb24uaWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKGRpc3QyKHBsLmxvY2F0aW9uLCBsb2MpID4gMjApIGNvbnRpbnVlO1xuICAgICAgcGwub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihgXHVEODNEXHVERDJEIFx1MDQxNFx1MDQzRVx1MDQzN1x1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSAke1MuZW50aXR5TmFtZShoKX0gXHUwNDQ3XHUwNDQzXHUwNDM1XHUwNDQyIFx1MDQzRVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QzogJHttb2JSdX0hYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc2NvdXRXb3JrKGg6IGFueSwgZGltOiBhbnksIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gIGlmIChub3cgLSAoc2NvdXRBdC5nZXQoaC5pZCkgPz8gMCkgPCA3MDAwKSByZXR1cm47XG4gIHNjb3V0QXQuc2V0KGguaWQsIG5vdyk7XG4gIGlmIChzY291dEF0LnNpemUgPiA0MDApIHNjb3V0QXQuY2xlYXIoKTtcbiAgY29uc3QgdHVybiA9IChzY291dFR1cm4uZ2V0KGguaWQpID8/IDApICUgMztcbiAgc2NvdXRUdXJuLnNldChoLmlkLCB0dXJuICsgMSk7XG4gIGlmICh0dXJuID09PSAwKSB7XG4gICAgY29uc3Qgd2F0ZXIgPSBjYWNoZWRGaW5kKGgsIFwid2F0ZXJcIiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiwgXCJoczp3YXRlcl90cm91Z2hcIl0sIDEwKTtcbiAgICBpZiAod2F0ZXIpIHJlbWVtYmVyUGxhY2UoaCwgXCJ3YXRlclwiLCB3YXRlcik7XG4gIH0gZWxzZSBpZiAodHVybiA9PT0gMSkge1xuICAgIGNvbnN0IHZpbGxhZ2UgPSBjYWNoZWRGaW5kKGgsIFwidmlsbGFnZVwiLCBbXCJtaW5lY3JhZnQ6YmVsbFwiLCBcIm1pbmVjcmFmdDpjb21wb3N0ZXJcIl0sIDEwKTtcbiAgICBpZiAodmlsbGFnZSkgcmVtZW1iZXJQbGFjZShoLCBcInZpbGxhZ2VcIiwgdmlsbGFnZSk7XG4gIH0gZWxzZSB7XG4gICAgY29uc3Qgc2hlbHRlciA9IGNhY2hlZEZpbmQoaCwgXCJzaGVsdGVyXCIsIFtcImhzOnN0YWxsXCIsIFwibWluZWNyYWZ0OmNhbXBmaXJlXCIsIFwibWluZWNyYWZ0OnNvdWxfY2FtcGZpcmVcIl0sIDEwKTtcbiAgICBpZiAoc2hlbHRlcikgcmVtZW1iZXJQbGFjZShoLCBcInNoZWx0ZXJcIiwgc2hlbHRlcik7XG4gIH1cbiAgY29uc3QgaG9tZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmIChob21lKSB7XG4gICAgY29uc3QgYSA9IGhvbWUuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgIGlmIChhLmxlbmd0aCA9PT0gMyAmJiBhLmV2ZXJ5KChuKSA9PiAhTnVtYmVyLmlzTmFOKG4pKSkgcmVtZW1iZXJQbGFjZShoLCBcImhvbWVcIiwgeyB4OiBhWzBdLCB5OiBhWzFdLCB6OiBhWzJdIH0pO1xuICB9XG4gIHNoYXJlUGxhY2VzKGgsIGRpbSk7XG59XG5cbmZ1bmN0aW9uIGJyYWluU2V0KGg6IGFueSwgZ29hbDogc3RyaW5nLCBzY29yZTogbnVtYmVyLCB1bnRpbDogbnVtYmVyLCB0YXJnZXQ6IGFueSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgYnJhaW5zLnNldChoLmlkLCB7IGdvYWwsIHNjb3JlLCB1bnRpbCwgbmV4dFRoaW5rOiBub3cgKyAxMDAwLCB0YXJnZXQgfSk7XG4gIHNldEdvYWxQcm9wKGgsIGdvYWwpO1xufVxuXG5mdW5jdGlvbiB0cm91Z2hDb250ZXN0KGg6IGFueSwgZGltOiBhbnksIHRyb3VnaDogYW55LCBub3c6IG51bWJlcik6IHZvaWQge1xuICBsZXQgb3RoZXJzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIG90aGVycyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB0cm91Z2gsIG1heERpc3RhbmNlOiAzLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCByaXZhbHMgPSBvdGhlcnMuZmlsdGVyKChvOiBhbnkpID0+IG8uaWQgIT09IGguaWQgJiYgIW8uaGFzVGFnKFwiaHNfbGVhZFwiKSAmJiAhby5oYXNUYWcoXCJoc19kb3duZWRcIikpO1xuICBpZiAocml2YWxzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICBjb25zdCByYW5rID0gKGU6IGFueSk6IG51bWJlciA9PiB7XG4gICAgaWYgKFMuaXNCYWJ5KGUpKSByZXR1cm4gMTAwO1xuICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihlKTtcbiAgICBpZiAoaHAuY3VyIDwgaHAubWF4ICogMC40KSByZXR1cm4gOTA7XG4gICAgY29uc3QgdHIgPSBTLnRyYWl0T2YoZSkuaWQ7XG4gICAgcmV0dXJuIHRyID09PSBcImJyYXZlXCIgfHwgdHIgPT09IFwic3R1YmJvcm5cIiA/IDMgOiB0ciA9PT0gXCJmYXN0XCIgPyAyIDogdHIgPT09IFwiY2FsbVwiID8gMSA6IDA7XG4gIH07XG4gIGNvbnN0IG15ID0gcmFuayhoKTtcbiAgY29uc3QgdG9wID0gcml2YWxzLnJlZHVjZSgobSwgbykgPT4gTWF0aC5tYXgobSwgcmFuayhvKSksIDApO1xuICBpZiAobXkgPCB0b3ApIHtcbiAgICAvLyBGb2FscyBhbmQgaW5qdXJlZCBoZXJkbWF0ZXMgYWx3YXlzIHdpbjsgYSBib2xkIHJpdmFsIHB1c2hlcyB0aGUgd2Vha2VyIG9uZSBhd2F5LlxuICAgIGlmICh0b3AgPCAyKSByZXR1cm47XG4gICAgUy5zZXROdW0oaCwgUy5LLnlpZWxkLCBub3cgKyA0MDAwKTtcbiAgICB0cnkge1xuICAgICAgaWYgKG5vdyAtIChwdXNoQXQuZ2V0KGguaWQpID8/IDApID4gNDAwMCkge1xuICAgICAgICBwdXNoQXQuc2V0KGguaWQsIG5vdyk7XG4gICAgICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIiwgaC5sb2NhdGlvbik7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChteSA+PSAyICYmIG15IDwgOTApIHtcbiAgICBsZXQgcHVzaGVkID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCBvIG9mIHJpdmFscykge1xuICAgICAgY29uc3QgciA9IHJhbmsobyk7XG4gICAgICBpZiAociA+PSBteSB8fCByID49IDkwKSBjb250aW51ZTtcbiAgICAgIFMuc2V0TnVtKG8sIFMuSy55aWVsZCwgbm93ICsgNDAwMCk7XG4gICAgICBicmFpbnMuZGVsZXRlKG8uaWQpO1xuICAgICAgcHVzaGVkID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHB1c2hlZCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKG5vdyAtIChwdXNoQXQuZ2V0KGguaWQpID8/IDApID4gMzAwMCkge1xuICAgICAgICAgIHB1c2hBdC5zZXQoaC5pZCwgbm93KTtcbiAgICAgICAgICBkaW0ucGxheVNvdW5kKFwibW9iLmhvcnNlLmFuZ3J5XCIsIGgubG9jYXRpb24pO1xuICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjMsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBmb2FsQmVoYXZpb3IoaDogYW55LCBwOiBhbnksIGRpbTogYW55LCB3ZWF0aGVyOiBXZWF0aGVyLCBuaWdodDogYm9vbGVhbik6IHZvaWQge1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAvLyBBIG5hbm55IGtlZXBzIGZvYWxzIHdpdGhpbiA4IGJsb2NrcyBhbmQgY2FsbXMgdGhlbSBpbiB0aHVuZGVyLlxuICBsZXQgbmFubnk6IGFueTtcbiAgY29uc3QgbmFubnlJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsTmFubnkpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKG5hbm55SWQpIHtcbiAgICB0cnkge1xuICAgICAgbmFubnkgPSB3b3JsZC5nZXRFbnRpdHkobmFubnlJZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBuYW5ueSA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaWYgKG5hbm55ICYmIChuYW5ueS5kaW1lbnNpb24/LmlkICE9PSBkaW0uaWQgfHwgcm9sZU9mKG5hbm55KSAhPT0gXCJuYW5ueVwiKSkgbmFubnkgPSB1bmRlZmluZWQ7XG4gIH1cbiAgbGV0IG1vbTogYW55O1xuICBjb25zdCBtb21JZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKG1vbUlkKSB7XG4gICAgdHJ5IHtcbiAgICAgIG1vbSA9IHdvcmxkLmdldEVudGl0eShtb21JZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtb20gPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmIChtb20gJiYgbW9tLmRpbWVuc2lvbj8uaWQgIT09IGRpbS5pZCkgbW9tID0gdW5kZWZpbmVkO1xuICB9XG4gIGNvbnN0IHN0b3JtID0gd2VhdGhlciA9PT0gXCJ0aHVuZGVyXCI7XG4gIGNvbnN0IG1vbUQgPSBtb20gPyBkaXN0Mihtb20ubG9jYXRpb24sIGgubG9jYXRpb24pIDogSW5maW5pdHk7XG4gIGxldCB0YXJnZXQ6IGFueTtcbiAgbGV0IGdvVG9OYW5ueSA9IGZhbHNlO1xuICBpZiAobmFubnkgJiYgKHN0b3JtIHx8ICFtb20gfHwgbW9tRCA+IDEyKSkge1xuICAgIHRhcmdldCA9IG5hbm55LmxvY2F0aW9uO1xuICAgIGdvVG9OYW5ueSA9IHRydWU7XG4gIH0gZWxzZSBpZiAobW9tKSB7XG4gICAgdGFyZ2V0ID0gbW9tLmxvY2F0aW9uO1xuICB9XG4gIHNldEdvYWxQcm9wKGgsIGdvVG9OYW5ueSA/IFwiaGVyZFwiIDogXCJpZGxlXCIpO1xuICBpZiAodGFyZ2V0KSB7XG4gICAgY29uc3QgZCA9IGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbik7XG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAoIWdvVG9OYW5ueSAmJiBiciAmJiBici5wZXJrID09PSBcImdsaWRlXCIgJiYgIWguaGFzVGFnKEZPQUxfRkxZX1RBRykgJiYgbW9tKSB7XG4gICAgICBjb25zdCBtb21GbGllcyA9IG1vbS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWU7XG4gICAgICBpZiAoZCA+IDMgJiYgZCA8IDI0ICYmIChtb21GbGllcyB8fCBNYXRoLnJhbmRvbSgpIDwgMC4yKSkgc3RhcnRGb2FsVGFrZW9mZihoLCBtb20pO1xuICAgICAgZWxzZSBpZiAoZCA+IDMuMiAmJiBkIDwgMjgpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjY1KTtcbiAgICB9IGVsc2UgaWYgKGQgPiAoZ29Ub05hbm55ID8gNC41IDogMy4yKSAmJiBkIDwgMzIpIHtcbiAgICAgIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCBnb1RvTmFubnkgPyAwLjcgOiAwLjY1KTtcbiAgICB9XG4gICAgaWYgKG5pZ2h0ICYmIGQgPCA0KSBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDYwLCB7IGFtcGxpZmllcjogNSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgaWYgKGdvVG9OYW5ueSAmJiBzdG9ybSAmJiBkIDwgOCAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDAuOCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxuICAvLyBBIG5hbm55IGNhbG1zIGEgc2NhcmVkIGZvYWwuXG4gIGlmIChnb1RvTmFubnkgJiYgaC5oYXNUYWcoXCJoc19mbGVlXCIpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZmxlZVwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBTLnNldE51bShoLCBTLksuc2Vlbiwgbm93KTtcbn1cblxuZnVuY3Rpb24gZXhlY3V0ZVNsZWVwKFxuICBoOiBhbnksXG4gIGRpbTogYW55LFxuICB3ZWF0aGVyOiBXZWF0aGVyLFxuICBuaWdodDogYm9vbGVhbixcbiAgdGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCxcbiAgbm93OiBudW1iZXIsXG4pOiB2b2lkIHtcbiAgbGV0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGNvbnN0IHNoZWx0ZXJlZCA9ICEhY2FjaGVkRmluZChoLCBcIndhcm1cIiwgV0FSTV9CTE9DS1MsIDQpIHx8ICEhY2FjaGVkRmluZChoLCBcInRyZWVcIiwgTEVBRl9CTE9DS1MsIDQsIDEsIDgpO1xuICBpZiAocmVzdCA9PT0gMCkge1xuICAgIGlmICh3ZWF0aGVyICE9PSBcImNsZWFyXCIgJiYgIXNoZWx0ZXJlZCAmJiB0YXJnZXQpIHtcbiAgICAgIGlmIChkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMS44KSB7XG4gICAgICAgIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjcpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHdhbnROaWdodCA9IG5pZ2h0O1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCB3YW50TmlnaHQgPyAyIDogMSk7XG4gICAgaWYgKCF3YW50TmlnaHQpIFMuc2V0TnVtKGgsIFMuSy5nb2FsVW50aWwsIG5vdyArIDQ1MDAwKTtcbiAgICByZXN0ID0gd2FudE5pZ2h0ID8gMiA6IDE7XG4gIH1cbiAgY29uc3QgbmFwT3ZlciA9IHJlc3QgPT09IDEgJiYgIW5pZ2h0ICYmIG5vdyA+IFMuZ2V0TnVtKGgsIFMuSy5nb2FsVW50aWwsIDApICYmIFMuZ2V0TnVtKGgsIFMuSy5nb2FsVW50aWwsIDApID4gMDtcbiAgY29uc3Qgd2FrZSA9XG4gICAgKG5pZ2h0ICYmIHJlc3QgPT09IDEpIHx8ICghbmlnaHQgJiYgcmVzdCA9PT0gMikgfHwgbmFwT3ZlciB8fCAod2VhdGhlciAhPT0gXCJjbGVhclwiICYmICFzaGVsdGVyZWQpO1xuICBpZiAod2FrZSkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBpZiAocmVzdCA9PT0gMikgUy5zZXROdW0oaCwgUy5LLnNsZXB0QXQsIG5vdyk7XG4gICAgdHJ5IHtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIHRyeSB7XG4gICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA4MCwgeyBhbXBsaWZpZXI6IHJlc3QgPT09IDIgPyA2IDogMywgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChyZXN0ID09PSAyICYmIE1hdGgucmFuZG9tKCkgPCAwLjA2KSB7XG4gICAgdHJ5IHtcbiAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjMsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBpZGxlQmVoYXZpb3IoaDogYW55LCBkaW06IGFueSwgd2VhdGhlcjogV2VhdGhlciwgbmlnaHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgaWYgKHJlc3QgPiAwKSByZXR1cm47XG4gIGNvbnN0IGlkbGUgPSBTLnNwZWVkSG9yaXpvbnRhbChoKSA8IDAuMDY7XG4gIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgbGV0IG93bmVyQ2xvc2UgPSBmYWxzZTtcbiAgaWYgKG93bmVySWQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgbyA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICAgIGlmIChvICYmIG8uZGltZW5zaW9uICYmIG8uZGltZW5zaW9uLmlkID09PSBkaW0uaWQpIG93bmVyQ2xvc2UgPSBkaXN0MihvLmxvY2F0aW9uLCBoLmxvY2F0aW9uKSA8IDc7XG4gICAgfSBjYXRjaCB7XG4gICAgICBvd25lckNsb3NlID0gZmFsc2U7XG4gICAgfVxuICB9XG4gIGNvbnN0IG1vZGUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoaWRsZSAmJiB3ZWF0aGVyID09PSBcImNsZWFyXCIgJiYgIW93bmVyQ2xvc2UgJiYgbW9kZSAhPT0gXCJmb2xsb3dcIiAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNikge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCBuaWdodCA/IDIgOiAxKTtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKG1vb2RPZihoKSA9PT0gXCJpbnNwaXJlZFwiICYmIE1hdGgucmFuZG9tKCkgPCAwLjA1KSB7XG4gICAgdHJ5IHtcbiAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hcHBseUltcHVsc2UoeyB4OiAwLCB5OiAwLjI1LCB6OiAwIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBiZWhhdmlvck9mKGg6IGFueSwgcDogYW55LCBkaW06IGFueSwgd2VhdGhlcjogV2VhdGhlciwgbmlnaHQ6IGJvb2xlYW4sIGRpc3Q6IG51bWJlcik6IHZvaWQge1xuICBpZiAoaC5oYXNUYWcoXCJoc19kb3duZWRcIikgfHwgaC5oYXNUYWcoXCJoc19sZWFkXCIpKSByZXR1cm47XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IHRhbWVkID0gUy5pc1RhbWVkKGgpO1xuICBjb25zdCByaWRkZW4gPSBTLmlzUmlkZGVuKGgpO1xuICBjb25zdCBiYWJ5ID0gUy5pc0JhYnkoaCk7XG4gIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpLmlkO1xuXG4gIC8vIExPRCBjYXRjaC11cCB3aGVuIHRoZSBob3JzZSB3YXMgb3V0IG9mIHNpbXVsYXRpb24gcmFuZ2UuXG4gIGNvbnN0IHNlZW4gPSBTLmdldE51bShoLCBTLksuc2VlbiwgMCk7XG4gIGlmIChzZWVuID4gMCAmJiBub3cgLSBzZWVuID4gNjAwMDApIGNhdGNoVXAoaCwgbm93IC0gc2Vlbik7XG4gIFMuc2V0TnVtKGgsIFMuSy5zZWVuLCBub3cpO1xuXG4gIGlmIChub3cgLSBTLmdldE51bShoLCBTLksubW9vZFQsIDApID4gMzAwMCkgdXBkYXRlTW9vZChoLCBkaW0sIG5pZ2h0KTtcbiAgaWYgKHRhbWVkICYmICFiYWJ5KSByZWNvZ25pemVPd25lcihoLCBkaW0sIG5vdyk7XG5cbiAgaWYgKHJpZGRlbikgcmV0dXJuO1xuICBpZiAoYmFieSkge1xuICAgIGZvYWxCZWhhdmlvcihoLCBwLCBkaW0sIHdlYXRoZXIsIG5pZ2h0KTtcbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBjYWxsVW50aWwgPSBTLmdldE51bShoLCBTLksuY2FsbCwgMCk7XG4gIGNvbnN0IG93bmVyID0gb3duZXJFbnRpdHlPZihoLCBkaW0pO1xuICBjb25zdCB0aHJlYXQgPSBmaW5kVGhyZWF0KGRpbSwgaC5sb2NhdGlvbiwgOCwgdGFtZWQpO1xuXG4gIC8vIEludGVycnVwdCBsZXZlbDogZmlyZSBpcyBoYW5kbGVkIGF0IG9uY2UuXG4gIGlmIChmaXJlT2YoaCkpIHtcbiAgICBjb25zdCB3YXRlciA9IGNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiXSwgOCk7XG4gICAgaWYgKHdhdGVyKSB7XG4gICAgICBjb25zdCBkID0gZGlzdDIod2F0ZXIsIGgubG9jYXRpb24pO1xuICAgICAgaWYgKGQgPiAxLjYpIHN0ZXBUb3dhcmQoaCwgd2F0ZXIsIDAuOTUpO1xuICAgICAgZWxzZSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgKGggYXMgYW55KS5leHRpbmd1aXNoRmlyZT8uKHRydWUpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBicmFpblNldChoLCBcImZpcmVcIiwgMTAwLCBub3cgKyAxNTAwLCB3YXRlciwgbm93KTtcbiAgICByZXR1cm47XG4gIH1cblxuICBpZiAodGhyZWF0KSB7XG4gICAgY29uc3Qgc3Rvcm0gPSB3ZWF0aGVyID09PSBcInRodW5kZXJcIjtcbiAgICBpZiAoKHRyYWl0ID09PSBcInNoeVwiIHx8ICghdGFtZWQgJiYgc3Rvcm0gJiYgdHJhaXQgIT09IFwiYnJhdmVcIiAmJiB0cmFpdCAhPT0gXCJjYWxtXCIpKSAmJiBNYXRoLnJhbmRvbSgpIDwgMC43NSkge1xuICAgICAgcGFuaWMoaCwgdGhyZWF0LmxvY2F0aW9uKTtcbiAgICAgIGJyYWluU2V0KGgsIFwiaWRsZVwiLCA2MCwgbm93LCB1bmRlZmluZWQsIG5vdyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNsZWFyUmVzdChoKTtcbiAgfVxuXG4gIGlmIChjYWxsVW50aWwgPiAwICYmIChjYWxsVW50aWwgPD0gbm93IHx8ICFvd25lcikpIFMuc2V0TnVtKGgsIFMuSy5jYWxsLCAwKTtcbiAgY29uc3QgY2FsbFRhcmdldCA9IG93bmVyICYmIGNhbGxVbnRpbCA+IG5vdyA/IG93bmVyLmxvY2F0aW9uIDogdW5kZWZpbmVkO1xuXG4gIC8vIEdydWRnZTogYSBob3JzZSBtb3ZlcyBhd2F5IGZyb20gdGhlIHBsYXllciB3aG8gaHVydCBpdCAodW50aWwgdGhlIHRyZWF0XG4gIC8vIG9yIHRpbWUgY2xlYXJzIHRoZSBpbnN1bHQpLlxuICBjb25zdCBnciA9IGdydWRnZU9mKGgsIHAuaWQpO1xuICBsZXQgYXZvaWRUYXJnZXQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkO1xuICBpZiAoZ3IgPiAwLjE1KSB7XG4gICAgY29uc3QgZCA9IGRpc3QyKHAubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgIGlmIChkIDwgNikge1xuICAgICAgY29uc3QgZHggPSBoLmxvY2F0aW9uLnggLSBwLmxvY2F0aW9uLng7XG4gICAgICBjb25zdCBkeiA9IGgubG9jYXRpb24ueiAtIHAubG9jYXRpb24uejtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeikgfHwgMTtcbiAgICAgIGF2b2lkVGFyZ2V0ID0geyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBsZW4pICogNCwgeTogaC5sb2NhdGlvbi55LCB6OiBoLmxvY2F0aW9uLnogKyAoZHogLyBsZW4pICogNCB9O1xuICAgIH1cbiAgfVxuXG4gIGxldCBiID0gYnJhaW5zLmdldChoLmlkKTtcbiAgaWYgKCFiKSB7XG4gICAgYiA9IHsgZ29hbDogXCJpZGxlXCIsIHVudGlsOiAwLCBuZXh0VGhpbms6IDAsIHNjb3JlOiAwIH07XG4gICAgYnJhaW5zLnNldChoLmlkLCBiKTtcbiAgfVxuICBpZiAoYnJhaW5zLnNpemUgPiA5MDApIGJyYWlucy5jbGVhcigpO1xuXG4gIGxldCBsZWFkZXI6IGFueTtcbiAgaWYgKG5vdyA+PSBiLm5leHRUaGluaykge1xuICAgIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gICAgY29uc3QgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gICAgY29uc3QgaHBGcmFjID0gaHAuY3VyIC8gTWF0aC5tYXgoMSwgaHAubWF4KTtcbiAgICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICAgIGNvbnN0IG1vb2QgPSBtb29kT2YoaCk7XG4gICAgY29uc3Qgcm9sZSA9IHRhbWVkID8gcm9sZU9mKGgpIDogXCJcIjtcblxuICAgIGNvbnN0IGxpZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKGxpZCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGVhZGVyID0gd29ybGQuZ2V0RW50aXR5KGxpZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgbGVhZGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKGxlYWRlciAmJiAoIWxlYWRlci5kaW1lbnNpb24gfHwgbGVhZGVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSkgbGVhZGVyID0gdW5kZWZpbmVkO1xuICAgICAgaWYgKGxlYWRlciAmJiAhUy5pc1RhbWVkKGgpICYmICFsZWFkZXIuaGFzVGFnKFwiaHNfaGVyZFwiKSkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGxlYWRlci5hZGRUYWcoXCJoc19oZXJkXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGNhbmRzOiBDYW5kW10gPSBbXTtcblxuICAgIC8vIC0tLSBVcmdlbnQ6IGNhbGwsIGJlbGwsIHlpZWxkLCBncnVkZ2UgLS0tXG4gICAgaWYgKGNhbGxUYXJnZXQgJiYgZGlzdDIoY2FsbFRhcmdldCwgaC5sb2NhdGlvbikgPiAyLjIgJiYgZGlzdDIoY2FsbFRhcmdldCwgaC5sb2NhdGlvbikgPCA0OCkge1xuICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwiY2FsbFwiLCBzY29yZTogOTUsIHRhcmdldDogY2FsbFRhcmdldCB9KTtcbiAgICB9XG4gICAgaWYgKHRhbWVkICYmIFMuZ2V0TnVtKGgsIFMuSy5iZWxsLCAwKSA+IG5vdykge1xuICAgICAgY29uc3QgdCA9IHsgeDogUy5nZXROdW0oaCwgUy5LLmdvYWxYLCAwKSwgeTogUy5nZXROdW0oaCwgUy5LLmdvYWxZLCAwKSwgejogUy5nZXROdW0oaCwgUy5LLmdvYWxaLCAwKSB9O1xuICAgICAgaWYgKGRpc3QyKHQsIGgubG9jYXRpb24pID4gMykgY2FuZHMucHVzaCh7IGdvYWw6IFwiYmVsbFwiLCBzY29yZTogODYsIHRhcmdldDogdCB9KTtcbiAgICAgIGVsc2UgUy5zZXROdW0oaCwgUy5LLmJlbGwsIDApO1xuICAgIH1cbiAgICBpZiAoUy5nZXROdW0oaCwgUy5LLnlpZWxkLCAwKSA+IG5vdykgY2FuZHMucHVzaCh7IGdvYWw6IFwieWllbGRcIiwgc2NvcmU6IDkyIH0pO1xuICAgIGlmIChhdm9pZFRhcmdldCkgY2FuZHMucHVzaCh7IGdvYWw6IFwiYXZvaWRcIiwgc2NvcmU6IDgwICsgZ3IgKiAxMCwgdGFyZ2V0OiBhdm9pZFRhcmdldCB9KTtcblxuICAgIC8vIC0tLSBQaHlzaW9sb2d5OiB3YXRlciwgZm9vZCwgc2FsdCwgc2xlZXAgLS0tXG4gICAgaWYgKHJlc3QgPiAwKSB7XG4gICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJzbGVlcFwiLCBzY29yZTogOTQsIHRhcmdldDogdW5kZWZpbmVkIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcnN0IDwgNDUpIHtcbiAgICAgICAgY29uc3Qgd2F0ZXIgPVxuICAgICAgICAgIGNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgOCkgPz9cbiAgICAgICAgICBuZWFyZXN0UGxhY2UoaCwgXCJ3YXRlclwiKTtcbiAgICAgICAgaWYgKHdhdGVyKSBjYW5kcy5wdXNoKHsgZ29hbDogXCJ3YXRlclwiLCBzY29yZTogTWF0aC5taW4oOTYsIDUwICsgKDUwIC0gdGhpcnN0KSAqIDAuOSksIHRhcmdldDogd2F0ZXIgfSk7XG4gICAgICB9XG4gICAgICBpZiAoaHBGcmFjIDwgMC43NSB8fCBNYXRoLnJhbmRvbSgpIDwgMC4wNSkge1xuICAgICAgICBjb25zdCB0cm91Z2ggPSBjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCA4KTtcbiAgICAgICAgY29uc3QgZ3Jhc3MgPVxuICAgICAgICAgIHRyb3VnaCA/P1xuICAgICAgICAgIGNhY2hlZEZpbmQoaCwgXCJncmFzc1wiLCBbXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIiwgXCJtaW5lY3JhZnQ6Z3Jhc3NcIiwgXCJtaW5lY3JhZnQ6dGFsbF9ncmFzc1wiLCBcIm1pbmVjcmFmdDpmZXJuXCJdLCA2LCAtMSwgMCk7XG4gICAgICAgIGlmIChncmFzcykgY2FuZHMucHVzaCh7IGdvYWw6IFwiZm9vZFwiLCBzY29yZTogTWF0aC5taW4oOTYsIDU1ICsgKDEgLSBocEZyYWMpICogNDApLCB0YXJnZXQ6IGdyYXNzIH0pO1xuICAgICAgfVxuICAgICAgaWYgKHN0IDwgMzAgfHwgbW9vZCA9PT0gXCJ0aXJlZFwiKSB7XG4gICAgICAgIGNvbnN0IHNhbHQgPSBjYWNoZWRGaW5kKGgsIFwic2FsdFwiLCBbXCJoczpzYWx0X2xpY2tcIl0sIDYpO1xuICAgICAgICBpZiAoc2FsdCkgY2FuZHMucHVzaCh7IGdvYWw6IFwic2FsdFwiLCBzY29yZTogNTcsIHRhcmdldDogc2FsdCB9KTtcbiAgICAgIH1cbiAgICAgIGlmIChuaWdodCB8fCBtb29kID09PSBcInRpcmVkXCIgfHwgc3QgPCAyNSkge1xuICAgICAgICBsZXQgc2xlZXBUYXJnZXQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAod2VhdGhlciAhPT0gXCJjbGVhclwiKSB7XG4gICAgICAgICAgc2xlZXBUYXJnZXQgPSBjYWNoZWRGaW5kKGgsIFwid2FybVwiLCBXQVJNX0JMT0NLUywgOCkgPz8gY2FjaGVkRmluZChoLCBcInRyZWVcIiwgTEVBRl9CTE9DS1MsIDgsIDIsIDEwKTtcbiAgICAgICAgfVxuICAgICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJzbGVlcFwiLCBzY29yZTogbmlnaHQgJiYgcmVzdCA9PT0gMCA/IDY0IDogbW9vZCA9PT0gXCJ0aXJlZFwiID8gNjIgOiA2MCwgdGFyZ2V0OiBzbGVlcFRhcmdldCB9KTtcbiAgICAgIH1cbiAgICAgIGlmICh3ZWF0aGVyID09PSBcInRodW5kZXJcIiAmJiB0cmFpdCAhPT0gXCJicmF2ZVwiKSB7XG4gICAgICAgIGNvbnN0IHRyZWUgPSBjYWNoZWRGaW5kKGgsIFwidHJlZVwiLCBMRUFGX0JMT0NLUywgOCwgMywgMTApO1xuICAgICAgICBpZiAodHJlZSAmJiBkaXN0Mih0cmVlLCBoLmxvY2F0aW9uKSA+IDEuOCkgY2FuZHMucHVzaCh7IGdvYWw6IFwiaGlkZVwiLCBzY29yZTogNzAsIHRhcmdldDogdHJlZSB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAtLS0gU29jaWFsOiBoZXJkIGZvcm1hdGlvbiBhbmQgcm9sZXMgLS0tXG4gICAgY29uc3QgbGVhZENtZEFjdGl2ZSA9IGxlYWRlciA/IFMuZ2V0TnVtKGxlYWRlciwgUy5LLmxlYWRDbWQsIDApID4gbm93IDogZmFsc2U7XG4gICAgaWYgKCF0YW1lZCkge1xuICAgICAgaWYgKGxlYWRlciAmJiByZXN0ID09PSAwICYmIHJvbGVPZihsZWFkZXIpICE9PSBcInNlbnRpbmVsXCIpIHtcbiAgICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwiaGVyZFwiLCBzY29yZTogZGlzdDIobGVhZGVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKSA+IDMuNSA/IDQ2IDogMTgsIHRhcmdldDogZm9ybWF0aW9uVGFyZ2V0KGgsIGxlYWRlcikgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChsZWFkZXIgJiYgbGVhZENtZEFjdGl2ZSkge1xuICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwiaGVyZFwiLCBzY29yZTogNzAsIHRhcmdldDogZm9ybWF0aW9uVGFyZ2V0KGgsIGxlYWRlcikgfSk7XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSBcImxlYWRlclwiKSB7XG4gICAgICBpZiAoUy5nZXROdW0oaCwgUy5LLmxlYWRDbWQsIDApID4gbm93KSB7XG4gICAgICAgIGNvbnN0IGdvYWxUYXJnZXQgPVxuICAgICAgICAgIGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDE2KSA/P1xuICAgICAgICAgIGNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgMTYpO1xuICAgICAgICBpZiAoZ29hbFRhcmdldCkgY2FuZHMucHVzaCh7IGdvYWw6IFwibGVhZGVyXCIsIHNjb3JlOiA3OCwgdGFyZ2V0OiBnb2FsVGFyZ2V0IH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwibGVhZGVyXCIsIHNjb3JlOiAyMiwgdGFyZ2V0OiBoZXJkQ2VudGVyT2YoaCwgZGltLCBsZWFkZXIpIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocm9sZSA9PT0gXCJzZW50aW5lbFwiKSB7XG4gICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJzZW50aW5lbFwiLCBzY29yZTogNTAsIHRhcmdldDogc2VudGluZWxQb3N0KGgsIGRpbSwgbGVhZGVyKSB9KTtcbiAgICB9IGVsc2UgaWYgKHJvbGUgPT09IFwibmFubnlcIikge1xuICAgICAgY29uc3QgZm9hbHMgPSBmb2Fsc05lYXIoZGltLCBoLmxvY2F0aW9uLCAxMik7XG4gICAgICBsZXQgc3RyYXk6IGFueTtcbiAgICAgIGZvciAoY29uc3QgZiBvZiBmb2Fscykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGYuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsTmFubnksIGguaWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBkID0gZGlzdDIoZi5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgICAgIGlmIChkID4gNSAmJiAoIXN0cmF5IHx8IGQgPiBkaXN0MihzdHJheS5sb2NhdGlvbiwgaC5sb2NhdGlvbikpKSBzdHJheSA9IGY7XG4gICAgICB9XG4gICAgICBpZiAoZm9hbHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjYW5kcy5wdXNoKHtcbiAgICAgICAgICBnb2FsOiBcIm5hbm55XCIsXG4gICAgICAgICAgc2NvcmU6IHdlYXRoZXIgPT09IFwidGh1bmRlclwiID8gODIgOiBzdHJheSA/IDU4IDogMzAsXG4gICAgICAgICAgdGFyZ2V0OiBzdHJheSA/IHN0cmF5LmxvY2F0aW9uIDogZm9hbHNbMF0ubG9jYXRpb24sXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocm9sZSA9PT0gXCJzY291dFwiKSB7XG4gICAgICBzY291dFdvcmsoaCwgZGltLCBub3cpO1xuICAgICAgY29uc3QgYW5nID0gKChNYXRoLmZsb29yKG5vdyAvIDkwMDApICogMzcgKyAoaC5pZC5jaGFyQ29kZUF0KDApIHx8IDApKSAlIDM2MCkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICBjb25zdCB0YXJnZXQgPSBncm91bmRQb2ludChkaW0sIHtcbiAgICAgICAgeDogaC5sb2NhdGlvbi54ICsgTWF0aC5jb3MoYW5nKSAqIDcsXG4gICAgICAgIHk6IGgubG9jYXRpb24ueSxcbiAgICAgICAgejogaC5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nKSAqIDcsXG4gICAgICB9KTtcbiAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcInNjb3V0XCIsIHNjb3JlOiAyOCwgdGFyZ2V0IH0pO1xuICAgIH1cblxuICAgIC8vIC0tLSBGcmllbmQsIHBsYXksIGlkbGUgLS0tXG4gICAgbGV0IGZyaWVuZDogYW55O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvdGhlcnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEyLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICBsZXQgYmQgPSBJbmZpbml0eTtcbiAgICAgIGZvciAoY29uc3QgbyBvZiBvdGhlcnMpIHtcbiAgICAgICAgaWYgKG8uaWQgPT09IGguaWQgfHwgby5oYXNUYWcoXCJoc19sZWFkXCIpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZCA9IGRpc3QyKG8ubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgICAgICBpZiAoZCA8IGJkKSB7XG4gICAgICAgICAgYmQgPSBkO1xuICAgICAgICAgIGZyaWVuZCA9IG87XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIGZyaWVuZCA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaWYgKGZyaWVuZCkge1xuICAgICAgaWYgKGRpc3QyKGZyaWVuZC5sb2NhdGlvbiwgaC5sb2NhdGlvbikgPiA0LjUpIGNhbmRzLnB1c2goeyBnb2FsOiBcImZyaWVuZFwiLCBzY29yZTogMzYsIHRhcmdldDogZnJpZW5kLmxvY2F0aW9uIH0pO1xuICAgICAgZWxzZSBjYW5kcy5wdXNoKHsgZ29hbDogXCJmcmllbmRcIiwgc2NvcmU6IDIwLCB0YXJnZXQ6IHVuZGVmaW5lZCB9KTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgcmVzdCA9PT0gMCAmJlxuICAgICAgd2VhdGhlciA9PT0gXCJjbGVhclwiICYmXG4gICAgICAhbmlnaHQgJiZcbiAgICAgIChtb29kID09PSBcImluc3BpcmVkXCIgfHwgbW9vZCA9PT0gXCJjYWxtXCIpICYmXG4gICAgICBub3cgLSAocGxheUF0LmdldChoLmlkKSA/PyAwKSA+IDEyMDAwICYmXG4gICAgICBNYXRoLnJhbmRvbSgpIDwgMC4xOFxuICAgICkge1xuICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwicGxheVwiLCBzY29yZTogMzAgfSk7XG4gICAgfVxuICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcImlkbGVcIiwgc2NvcmU6IDEwIH0pO1xuXG4gICAgY2FuZHMuc29ydCgoYSwgYykgPT4gYy5zY29yZSAtIGEuc2NvcmUpO1xuICAgIGxldCBiZXN0OiBDYW5kID0gY2FuZHNbMF0gPz8geyBnb2FsOiBcImlkbGVcIiwgc2NvcmU6IDEwIH07XG5cbiAgICAvLyBIeXN0ZXJlc2lzOiBhIHN0YXJ0ZWQgdGFzayBpcyBrZXB0IGZvciA1LTEwIHNlY29uZHMsIHVubGVzcyBzb21ldGhpbmdcbiAgICAvLyB1cmdlbnQgaGFwcGVucyAoc2NvcmUgPj0gODUpIG9yIHRoZSBuZXcgdGFzayBpcyBtdWNoIG1vcmUgaW1wb3J0YW50LlxuICAgIGlmIChub3cgPCBiLnVudGlsKSB7XG4gICAgICBjb25zdCBjdXIgPSBjYW5kcy5maW5kKChjKSA9PiBjLmdvYWwgPT09IGIuZ29hbCk7XG4gICAgICBpZiAoY3VyICYmIGJlc3Quc2NvcmUgPCBVUkdFTlQgJiYgYmVzdC5zY29yZSA8IGN1ci5zY29yZSArIEhZU1RFUkVTSVMpIGJlc3QgPSBjdXI7XG4gICAgfVxuICAgIGlmIChiZXN0LmdvYWwgIT09IGIuZ29hbCkge1xuICAgICAgYi5nb2FsID0gYmVzdC5nb2FsO1xuICAgICAgYi51bnRpbCA9IG5vdyArIExPQ0tfTUlOICsgTWF0aC5yYW5kb20oKSAqIExPQ0tfVkFSO1xuICAgICAgaWYgKGJlc3QuZ29hbCA9PT0gXCJwbGF5XCIpIHBsYXlBdC5zZXQoaC5pZCwgbm93KTtcbiAgICB9XG4gICAgYi5zY29yZSA9IGJlc3Quc2NvcmU7XG4gICAgYi50YXJnZXQgPSBiZXN0LnRhcmdldDtcbiAgICBzZXRHb2FsUHJvcChoLCBiLmdvYWwpO1xuICAgIGIubmV4dFRoaW5rID0gbm93ICsgKGRpc3QgPD0gTE9EX05FQVIgPyAxMDAwICsgTWF0aC5yYW5kb20oKSAqIDUwMCA6IDMwMDAgKyBNYXRoLnJhbmRvbSgpICogMjAwMCk7XG4gIH1cblxuICAvLyAtLS0gRXhlY3V0ZSB0aGUgY2hvc2VuIGdvYWwgLS0tXG4gIGNvbnN0IHRhcmdldCA9IGIudGFyZ2V0O1xuICBzd2l0Y2ggKGIuZ29hbCkge1xuICAgIGNhc2UgXCJhdm9pZFwiOlxuICAgICAgaWYgKGF2b2lkVGFyZ2V0ICYmIGRpc3QyKGF2b2lkVGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDAuNSkgc3RlcFRvd2FyZChoLCBhdm9pZFRhcmdldCwgMC42NSk7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiY2FsbFwiOlxuICAgICAgaWYgKG93bmVyICYmIGNhbGxVbnRpbCA+IG5vdykge1xuICAgICAgICBpZiAoZGlzdDIob3duZXIubG9jYXRpb24sIGgubG9jYXRpb24pID4gMi4yKSBzdGVwVG93YXJkKGgsIG93bmVyLmxvY2F0aW9uLCAwLjg1KTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJiZWxsXCI6IHtcbiAgICAgIGlmIChTLmdldE51bShoLCBTLksuYmVsbCwgMCkgPD0gbm93KSB7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5iZWxsLCAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjb25zdCB0ID0geyB4OiBTLmdldE51bShoLCBTLksuZ29hbFgsIDApLCB5OiBTLmdldE51bShoLCBTLksuZ29hbFksIDApLCB6OiBTLmdldE51bShoLCBTLksuZ29hbFosIDApIH07XG4gICAgICBpZiAoZGlzdDIodCwgaC5sb2NhdGlvbikgPiAzKSBzdGVwVG93YXJkKGgsIHQsIDAuNzUpO1xuICAgICAgZWxzZSBTLnNldE51bShoLCBTLksuYmVsbCwgMCk7XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgY2FzZSBcInlpZWxkXCI6IHtcbiAgICAgIGlmIChTLmdldE51bShoLCBTLksueWllbGQsIDApIDw9IG5vdykgYnJlYWs7XG4gICAgICBjb25zdCB0cm91Z2ggPSBjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCA4KTtcbiAgICAgIGlmICh0cm91Z2gpIHtcbiAgICAgICAgY29uc3QgZHggPSBoLmxvY2F0aW9uLnggLSB0cm91Z2gueDtcbiAgICAgICAgY29uc3QgZHogPSBoLmxvY2F0aW9uLnogLSB0cm91Z2guejtcbiAgICAgICAgY29uc3QgbGVuID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KSB8fCAxO1xuICAgICAgICBzdGVwVG93YXJkKGgsIHsgeDogdHJvdWdoLnggKyAoZHggLyBsZW4pICogMy4yLCB5OiBoLmxvY2F0aW9uLnksIHo6IHRyb3VnaC56ICsgKGR6IC8gbGVuKSAqIDMuMiB9LCAwLjYpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIGNhc2UgXCJ3YXRlclwiOlxuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBpZiAoZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDIuMikgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNjIpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImZvb2RcIjpcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgaWYgKGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAyLjApIHtcbiAgICAgICAgICBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC41NSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgdHJvdWdoID0gY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgNik7XG4gICAgICAgICAgaWYgKHRyb3VnaCAmJiBkaXN0Mih0cm91Z2gsIGgubG9jYXRpb24pIDwgMykgdHJvdWdoQ29udGVzdChoLCBkaW0sIHRyb3VnaCwgbm93KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcInNhbHRcIjpcbiAgICAgIGlmICh0YXJnZXQgJiYgZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDEuOCkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNTUpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImhpZGVcIjpcbiAgICAgIGlmICh0YXJnZXQgJiYgZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDEuOCkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuOCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiaGVyZFwiOlxuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBjb25zdCBkID0gZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKTtcbiAgICAgICAgaWYgKGQgPiAxLjIpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCBkID4gMTAgPyAwLjg1IDogMC41OCk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwic2xlZXBcIjpcbiAgICAgIGV4ZWN1dGVTbGVlcChoLCBkaW0sIHdlYXRoZXIsIG5pZ2h0LCB0YXJnZXQsIG5vdyk7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwibGVhZGVyXCI6IHtcbiAgICAgIGNvbnN0IGNtZFVudGlsID0gUy5nZXROdW0oaCwgUy5LLmxlYWRDbWQsIDApO1xuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBjb25zdCBkID0gZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKTtcbiAgICAgICAgaWYgKGNtZFVudGlsID4gbm93KSB7XG4gICAgICAgICAgaWYgKGQgPiAyLjIpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjcyKTtcbiAgICAgICAgfSBlbHNlIGlmIChkID4gNikge1xuICAgICAgICAgIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgY2FzZSBcInNlbnRpbmVsXCI6IHtcbiAgICAgIGNvbnN0IHRoID0gZmluZFRocmVhdChkaW0sIGgubG9jYXRpb24sIDE0LCB0cnVlKTtcbiAgICAgIGlmICh0aCkgc2VudGluZWxXYXJuKGgsIHRoLCBub3cpO1xuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBpZiAoZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDEuMikgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNSk7XG4gICAgICAgIGVsc2UgdHVybkhlYWQoaCwgbm93KTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlIFwibmFubnlcIjpcbiAgICAgIGlmICh0YXJnZXQgJiYgZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDMuNSkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNik7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwic2NvdXRcIjpcbiAgICAgIGlmICh0YXJnZXQgJiYgZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDEuNSkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNSk7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiZnJpZW5kXCI6XG4gICAgICBpZiAodGFyZ2V0ICYmIGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiA0LjUpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjUpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcInBsYXlcIjpcbiAgICAgIGlmIChub3cgLSAocGxheUF0LmdldChoLmlkKSA/PyAwKSA+IDE4MDApIHtcbiAgICAgICAgcGxheUF0LnNldChoLmlkLCBub3cpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGEgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICAgICAgaC5hcHBseUltcHVsc2UoeyB4OiBNYXRoLmNvcyhhKSAqIDAuMjUsIHk6IDAuMywgejogTWF0aC5zaW4oYSkgKiAwLjI1IH0pO1xuICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJpZGxlXCI6XG4gICAgZGVmYXVsdDpcbiAgICAgIGlkbGVCZWhhdmlvcihoLCBkaW0sIHdlYXRoZXIsIG5pZ2h0KTtcbiAgICAgIGJyZWFrO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrQmVoYXZpb3IoKTogdm9pZCB7XG4gIGNvbnN0IG5pZ2h0ID0gaXNOaWdodE5vdygpO1xuICBjb25zdCBwbGF5ZXJzID0gd29ybGQuZ2V0QWxsUGxheWVycygpO1xuICBpZiAocGxheWVycy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgY29uc3Qgc2VlbiA9IG5ldyBNYXA8c3RyaW5nLCB7IGg6IGFueTsgZGltOiBhbnk7IHA6IGFueTsgZGlzdDogbnVtYmVyOyB3ZWF0aGVyOiBXZWF0aGVyIH0+KCk7XG4gIGZvciAoY29uc3QgcCBvZiBwbGF5ZXJzKSB7XG4gICAgbGV0IGRpbTogYW55O1xuICAgIHRyeSB7XG4gICAgICBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBjb25zdCB3ZWF0aGVyID0gd2VhdGhlck9mKGRpbSk7XG4gICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgaG9yc2VzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHAubG9jYXRpb24sIG1heERpc3RhbmNlOiBMT0RfTUlELCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgY29uc3QgZCA9IGRpc3QyKGgubG9jYXRpb24sIHAubG9jYXRpb24pO1xuICAgICAgY29uc3QgcHJldiA9IHNlZW4uZ2V0KGguaWQpO1xuICAgICAgaWYgKCFwcmV2IHx8IGQgPCBwcmV2LmRpc3QpIHNlZW4uc2V0KGguaWQsIHsgaCwgZGltLCBwLCBkaXN0OiBkLCB3ZWF0aGVyIH0pO1xuICAgIH1cbiAgfVxuICBmb3IgKGNvbnN0IGl0ZW0gb2Ygc2Vlbi52YWx1ZXMoKSkge1xuICAgIGNvbnN0IHsgaCwgZGltLCBwLCBkaXN0LCB3ZWF0aGVyIH0gPSBpdGVtO1xuICAgIHRyeSB7XG4gICAgICAvLyBSYWluIG1ha2VzIHRoZSBjb2F0IHdldDsgY2xlYXIgd2VhdGhlciBkcmllcyBpdC5cbiAgICAgIGNvbnN0IHdldCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy53ZXQpID09PSB0cnVlO1xuICAgICAgaWYgKHdlYXRoZXIgPT09IFwiY2xlYXJcIiAmJiB3ZXQpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy53ZXQsIGZhbHNlKTtcbiAgICAgIGVsc2UgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhd2V0KSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2V0LCB0cnVlKTtcbiAgICAgIC8vIFdpbnRlcjogc25vdyBhbmQgaWNlIHNsb3cgaG9yc2VzIGRvd24gKHdpbnRlciBob3JzZXNob2VzIGhlbHApLlxuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgIGlmICghaC5oYXNUYWcoXCJoc19sZWFkXCIpKSB7XG4gICAgICAgIGlmICgoIWJyIHx8IGJyLnBlcmsgIT09IFwiZmlyZVwiKSAmJiAhaGFzV2ludGVyc2hvZShoKSAmJiBpc1dpbnRlckF0KGgpKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyBSYWluIGFuZCB0aHVuZGVyIGNhbiBnaXZlIGFuIGFkdWx0IGhvcnNlIGEgY29sZC5cbiAgICAgICAgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhUy5pc0JhYnkoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpICYmICFpc0NvbGQoaCkpIHtcbiAgICAgICAgICBpZiAoKCFiciB8fCBici5wZXJrICE9PSBcImZpcmVcIikgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDA2KSBjYXRjaENvbGQoaCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGJlaGF2aW9yT2YoaCwgcCwgZGltLCB3ZWF0aGVyLCBuaWdodCwgZGlzdCk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgbG9nRXJyb3IoXCJiZWhhdmlvclwiLCBlKTtcbiAgICB9XG4gIH1cbn1cblxuLy8gLS0tLSBIZXJkIGxlYWRlcnNoaXAgdHJhbnNmZXIgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tIZXJkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBjb25zdCBtZW1iZXJzOiBhbnlbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgICBpZiAoUy5pc1RhbWVkKGgpIHx8IFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfbGVhZFwiKSkgY29udGludWU7XG4gICAgICBjb25zdCBsaWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFsaWQpIGNvbnRpbnVlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKCFoLmhhc1RhZyhcImhzX2hlcmRcIikpIGguYWRkVGFnKFwiaHNfaGVyZFwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIG1lbWJlcnMucHVzaChoKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIG1lbWJlcnMpIHtcbiAgICAgIGNvbnN0IGxpZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBsZXQgbGVhZGVyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBsZWFkZXIgPSBsaWQgPyB3b3JsZC5nZXRFbnRpdHkobGlkKSA6IHVuZGVmaW5lZDtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBsZWFkZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBjb25zdCBsZWFkZXJHb25lID0gIWxlYWRlciB8fCAobGVhZGVyLmRpbWVuc2lvbiAmJiBsZWFkZXIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpO1xuICAgICAgbGV0IHdlYWsgPSBsZWFkZXJHb25lO1xuICAgICAgaWYgKGxlYWRlciAmJiAhd2Vhaykge1xuICAgICAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YobGVhZGVyKTtcbiAgICAgICAgY29uc3Qgc3QgPSBTLmdldE51bShsZWFkZXIsIFMuSy5zdGFtaW5hLCAxMDApO1xuICAgICAgICBjb25zdCBkID0gZGlzdDIobGVhZGVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgICAgICAgd2VhayA9XG4gICAgICAgICAgaHAuY3VyIDwgaHAubWF4ICogMC40IHx8XG4gICAgICAgICAgc3QgPCAxNSB8fFxuICAgICAgICAgIFMuaXNUYW1lZChsZWFkZXIpIHx8XG4gICAgICAgICAgUy5pc1JpZGRlbihsZWFkZXIpIHx8XG4gICAgICAgICAgZCA+IDM2O1xuICAgICAgfVxuICAgICAgaWYgKCF3ZWFrKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBlZXJzID0gbWVtYmVycy5maWx0ZXIoXG4gICAgICAgIChtKSA9PiAobS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPT09IGxpZCAmJiAhUy5pc0JhYnkobSksXG4gICAgICApO1xuICAgICAgaWYgKHBlZXJzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuICAgICAgbGV0IGJlc3Q6IGFueTtcbiAgICAgIGxldCBiZXN0U2NvcmUgPSAtMTtcbiAgICAgIGZvciAoY29uc3QgbSBvZiBwZWVycykge1xuICAgICAgICBpZiAobS5oYXNUYWcoXCJoc19kb3duZWRcIikpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YobSk7XG4gICAgICAgIGNvbnN0IGZyYWMgPSBocC5jdXIgLyBNYXRoLm1heCgxLCBocC5tYXgpO1xuICAgICAgICBjb25zdCB0ciA9IFMudHJhaXRPZihtKS5pZDtcbiAgICAgICAgY29uc3Qgc2NvcmUgPSBmcmFjICsgKHRyID09PSBcImJyYXZlXCIgPyAwLjUgOiB0ciA9PT0gXCJmYXN0XCIgPyAwLjIgOiB0ciA9PT0gXCJzaHlcIiA/IC0wLjMgOiAwKTtcbiAgICAgICAgaWYgKHNjb3JlID4gYmVzdFNjb3JlKSB7XG4gICAgICAgICAgYmVzdFNjb3JlID0gc2NvcmU7XG4gICAgICAgICAgYmVzdCA9IG07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICghYmVzdCB8fCBiZXN0LmlkID09PSBsaWQpIGNvbnRpbnVlO1xuICAgICAgZm9yIChjb25zdCBtIG9mIHBlZXJzKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgbS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGJlc3QuaWQpO1xuICAgICAgICAgIG0uYWRkVGFnKFwiaHNfaGVyZFwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGlmICghYmVzdC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpKSBiZXN0Lm5hbWVUYWcgPSBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiO1xuICAgICAgICBiZXN0LmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHtcbiAgICAgICAgICB4OiBiZXN0LmxvY2F0aW9uLngsXG4gICAgICAgICAgeTogYmVzdC5sb2NhdGlvbi55ICsgMS42LFxuICAgICAgICAgIHo6IGJlc3QubG9jYXRpb24ueixcbiAgICAgICAgfSk7XG4gICAgICAgIGJlc3QuZGltZW5zaW9uLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIsIGJlc3QubG9jYXRpb24pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyAtLS0tIFZpbGxhZ2UgYmVsbCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4vLyBBIHZpbGxhZ2UgYmVsbCBjYWxscyB0YW1lZCBob3JzZXM6IHRoZXkgZ2V0IGFsZXJ0IGFuZCBjb21lIGNsb3NlciB0byB0aGVpclxuLy8gaG9tZSB0cm91Z2ggb3IgdGhlIG5lYXJlc3QgaGl0Y2hpbmcgcG9zdC5cbmV4cG9ydCBmdW5jdGlvbiBvbkJlbGxSaW5nKHA6IGFueSwgYjogYW55KTogdm9pZCB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaG9yc2VzID0gYi5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDMyLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gIH0gY2F0Y2gge1xuICAgIGhvcnNlcyA9IFtdO1xuICB9XG4gIGxldCBuID0gMDtcbiAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgIGlmICghUy5pc1RhbWVkKGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpIHx8IGguaGFzVGFnKFwiaHNfbGVhZFwiKSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGxldCB0YXJnZXQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgaG9tZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoaG9tZSkge1xuICAgICAgICBjb25zdCBhID0gaG9tZS5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgIGlmIChhLmxlbmd0aCA9PT0gMyAmJiBhLmV2ZXJ5KCh2KSA9PiAhTnVtYmVyLmlzTmFOKHYpKSkgdGFyZ2V0ID0geyB4OiBhWzBdLCB5OiBhWzFdLCB6OiBhWzJdIH07XG4gICAgICB9XG4gICAgICBpZiAoIXRhcmdldCkge1xuICAgICAgICBjb25zdCBwb3N0ID0gY2FjaGVkRmluZChoLCBcImhpdGNoXCIsIFtcImhzOmhpdGNoaW5nX3Bvc3RcIiwgXCJoczpmZWVkX3Ryb3VnaFwiXSwgMTApO1xuICAgICAgICBpZiAocG9zdCkgdGFyZ2V0ID0gcG9zdDtcbiAgICAgIH1cbiAgICAgIGlmICghdGFyZ2V0KSB0YXJnZXQgPSB7IHg6IGIubG9jYXRpb24ueCArIDAuNSwgeTogYi5sb2NhdGlvbi55ICsgMSwgejogYi5sb2NhdGlvbi56ICsgMC41IH07XG4gICAgICBTLnNldE51bShoLCBTLksuZ29hbFgsIHRhcmdldC54KTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5nb2FsWSwgdGFyZ2V0LnkpO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmdvYWxaLCB0YXJnZXQueik7XG4gICAgICBTLnNldE51bShoLCBTLksuYmVsbCwgbm93ICsgMTUwMDApO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnJlc3QsIDApO1xuICAgICAgYnJhaW5zLmRlbGV0ZShoLmlkKTtcbiAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgbisrO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgaWYgKG4gPiAwKSB7XG4gICAgICBiLmRpbWVuc2lvbi5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiLCBiLmxvY2F0aW9uKTtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihgXHVEODNEXHVERDE0IFx1MDQxQVx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQjogJHtufSBcdTA0M0JcdTA0M0VcdTA0NDguIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNlx1MDQzOFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0MzggXHUwNDM4XHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQzQSBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0NDMgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Rlx1MDQzN1x1MDQzOC5gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKFwiXHVEODNEXHVERDE0IFx1MDQxQVx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQiBcdTA0MzdcdTA0MzJcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NDIsIFx1MDQzRFx1MDQzRSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIuXCIpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IHsgZ29hbE9mIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IHF1ZXN0RXZlbnQsIHRpY2tRdWVzdHMgfSBmcm9tIFwiLi9xdWVzdHNcIjtcbmltcG9ydCB7IHRpY2tTdHJ1Y3R1cmVzIH0gZnJvbSBcIi4vc3RydWN0dXJlc1wiO1xuaW1wb3J0IHsgdGlja0Nyb3BzIH0gZnJvbSBcIi4vd29ybGRcIjtcbmltcG9ydCB7IHN5bmNIb3JzZVZpc3VhbHMgfSBmcm9tIFwiLi9leHRyYXNcIjtcbmltcG9ydCB7IHJlY29yZFJpZGUsIHJlY29yZFRhbWVkQnJlZWQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yLCBzYWZlVGljayB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7XG4gIGNhY2hlZEZpbmQsXG4gIGN1cmVDb2xkLFxuICBoYXNXaW50ZXJzaG9lLFxuICBpbml0Q2hhdENhbGwsXG4gIGluaXRXZWF0aGVyLFxuICBpc0NvbGQsXG4gIGlzV2ludGVyQXQsXG4gIHBhbmljLFxuICB0aWNrQmVoYXZpb3IsXG4gIHRpY2tGb2FsRmxpZ2h0LFxuICB0aWNrSGVyZCxcbiAgd2VhdGhlck9mLFxuICBzdHJhbmdlcldhcm5UaWNrLFxuICBXQVJNX0JMT0NLUyxcbn0gZnJvbSBcIi4vYmVoYXZpb3JcIjtcbmltcG9ydCAqIGFzIEFJIGZyb20gXCIuL2FpXCI7XG5pbXBvcnQgeyB0aWNrRmxpZ2h0IH0gZnJvbSBcIi4vZmxpZ2h0XCI7XG5cbmNvbnN0IEdBSVRfRFJBSU4gPSBbMCwgMC41LCAwLjksIDEuNV07XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gbmVhcmJ5SG9yc2VzKGRpbTogYW55LCBsb2M6IGFueSwgZGlzdDogbnVtYmVyKTogYW55W10ge1xuICB0cnkge1xuICAgIHJldHVybiBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogZGlzdCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gaXNOaWdodCgpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gKHdvcmxkIGFzIGFueSkuZ2V0VGltZU9mRGF5ID8gd29ybGQuZ2V0VGltZU9mRGF5KCkgOiAwO1xuICAgIHJldHVybiB0ID4gMTMwMDAgJiYgdCA8IDIzMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDE0OyBkeSA+PSAtMTQ7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpsYXZhXCIpIHJldHVybiBNYXRoLmZsb29yKHkgKyBkeSkgKyAxO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGFwcGx5SG9yc2VFZmZlY3RzKGg6IGFueSwgZ2FpdDogbnVtYmVyLCBzdGFtaW5hOiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChzdGFtaW5hIDw9IDAgfHwgZ2FpdCA8PSAwKSB7XG4gICAgaWYgKHN0YW1pbmEgPD0gMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgYW1wID0gTWF0aC5taW4oMywgZ2FpdCAtIDEgKyAoc2hvZSAmJiBzaG9lLmFtcCA+PSAyID8gMSA6IDApKTtcbiAgdHJ5IHtcbiAgICBoLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogYW1wLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdHJlYWRQZXJrcyhoOiBhbnksIHJpZGVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKCFicikgcmV0dXJuO1xuICBjb25zdCBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgdHJ5IHtcbiAgICBzd2l0Y2ggKGJyLnBlcmspIHtcbiAgICAgIGNhc2UgXCJoZWFsX3JpZGVyXCI6XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwicmVnZW5lcmF0aW9uXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZ2xpZGVcIjpcbiAgICAgICAgaWYgKHJpZGVyKSB7XG4gICAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgaWYgKFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4yKSByaWRlci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJmaXJlXCI6IHtcbiAgICAgICAgaWYgKHJpZGVyKSByaWRlci5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjIpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIGxvYyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYmVsb3cgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54KSwgeTogTWF0aC5mbG9vcihsb2MueSAtIDAuNSksIHo6IE1hdGguZmxvb3IobG9jLnopIH0pO1xuICAgICAgICAgIGlmIChiZWxvdyAmJiAoYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpsYXZhXCIgfHwgYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpmbG93aW5nX2xhdmFcIikpIHtcbiAgICAgICAgICAgIGNvbnN0IHYgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogbG9jLnggKyB2LnggKiAwLjA1LCB5OiBsb2MueSArIDAuMTIsIHo6IGxvYy56ICsgdi56ICogMC4wNSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcIm5pZ2h0XCI6XG4gICAgICAgIGlmIChpc05pZ2h0KCkpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcInNoaW1tZXJcIjpcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjEpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBhcHBseVNhZGRsZUFuZExhbXAoaDogYW55LCByaWRlcjogYW55LCBicjogYW55KTogdm9pZCB7XG4gIGlmIChiciAmJiBici5teXRoaWNhbCkgcXVlc3RFdmVudChyaWRlciwgXCJteXRoaWNcIik7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgY29uc3Qgc2FkZGxlSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZDtcbiAgICBpZiAoc2FkZGxlSWQgPT09IFwiaHM6c2FkZGxlX3JhY2VcIikge1xuICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9IGVsc2UgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9iYXR0bGVcIikge1xuICAgICAgcmlkZXIuYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZSkge1xuICAgIGNvbnN0IG5pZ2h0ID0gaXNOaWdodCgpO1xuICAgIGlmIChuaWdodCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwibmlnaHRfdmlzaW9uXCIsIDgwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjksIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1JpZGVycygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgIGxldCBnYWl0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMywgTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpKSk7XG4gICAgbGV0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gICAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCkuaWQ7XG4gICAgY29uc3QgbW92aW5nID0gUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjA4O1xuICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgLy8gdjEuOCBtb29kOiBpbnNwaXJlZCBob3JzZXMgYXJlIGEgYml0IGZhc3RlciBhbmQgcmVjb3ZlciBiZXR0ZXI7XG4gICAgLy8gdGlyZWQgYW5kIHNhZCBob3JzZXMgYXJlIHNsb3dlciBhbmQgcmVsdWN0YW50IHRvIHNwZWVkIHVwLlxuICAgIGNvbnN0IG1vb2QgPSBBSS5tb29kT2YoaCk7XG4gICAgaWYgKG1vdmluZyAmJiBnYWl0ID4gMCkge1xuICAgICAgbGV0IGRyYWluID0gR0FJVF9EUkFJTltnYWl0XTtcbiAgICAgIGlmICh0cmFpdCA9PT0gXCJmYXN0XCIpIGRyYWluICo9IDEuMjtcbiAgICAgIGlmICh0cmFpdCA9PT0gXCJjYWxtXCIpIGRyYWluICo9IDAuOTtcbiAgICAgIGlmIChtb29kID09PSBcImluc3BpcmVkXCIpIGRyYWluICo9IDAuOTtcbiAgICAgIGlmIChtb29kID09PSBcInNhZFwiKSBkcmFpbiAqPSAxLjE1O1xuICAgICAgaWYgKGJyICYmIGJyLnBlcmsgPT09IFwidG9sdFwiICYmIGdhaXQgPT09IDEpIGRyYWluICo9IDAuNjtcbiAgICAgIHN0IC09IGRyYWluO1xuICAgIH0gZWxzZSB7XG4gICAgICBsZXQgcmVnZW4gPSAxLjYgKiAoYnIgJiYgYnIucGVyayA9PT0gXCJtb3VudGFpblwiID8gMS4yIDogMSk7XG4gICAgICBpZiAod2VhdGhlck9mKGguZGltZW5zaW9uKSAhPT0gXCJjbGVhclwiKSByZWdlbiAqPSAwLjY1O1xuICAgICAgLy8gQSBzaWNrIGhvcnNlIHJlc3RzIHdvcnNlOiBzdGFtaW5hIGNvbWVzIGJhY2sgc2xvd2VyLlxuICAgICAgaWYgKGlzQ29sZChoKSkgcmVnZW4gKj0gMC41O1xuICAgICAgaWYgKG1vb2QgPT09IFwiaW5zcGlyZWRcIikgcmVnZW4gKj0gMS4xO1xuICAgICAgc3QgKz0gcmVnZW47XG4gICAgfVxuICAgIHN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBzdCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBzdCk7XG4gICAgaWYgKHN0IDw9IDApIGdhaXQgPSAwO1xuICAgIGFwcGx5SG9yc2VFZmZlY3RzKGgsIGdhaXQsIHN0KTtcbiAgICAvLyBXaW50ZXIgc25vdyBhbmQgaWNlIG1ha2UgYSBob3JzZSBzbG93ZXI7IHdpbnRlciBob3JzZXNob2VzIGhlbHAuXG4gICAgaWYgKCFoYXNXaW50ZXJzaG9lKGgpICYmICghYnIgfHwgYnIucGVyayAhPT0gXCJmaXJlXCIpICYmIGlzV2ludGVyQXQoaCkpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKChtb29kID09PSBcInRpcmVkXCIgfHwgbW9vZCA9PT0gXCJzYWRcIikgJiYgKG1vdmluZyB8fCBnYWl0ID4gMCkpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNDAsIHsgYW1wbGlmaWVyOiBtb29kID09PSBcInNhZFwiID8gMSA6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW9vZCA9PT0gXCJpbnNwaXJlZFwiICYmICFtb3ZpbmcgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICB0cmVhZFBlcmtzKGgsIHApO1xuICAgIGFwcGx5U2FkZGxlQW5kTGFtcChoLCBwLCBicik7XG4gICAgLy8gVGFtZWQgaG9yc2VzIG9iZXkgb25seSB0aGVpciBvd25lcjsgYSBzdHJhbmdlciBnZXRzIG5vIHJlYWwgc3BlZWQuXG4gICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmIChTLmlzVGFtZWQoaCkgJiYgb3duZXJJZCAmJiBvd25lcklkICE9PSBwLmlkKSB7XG4gICAgICBpZiAoc3RyYW5nZXJXYXJuVGljayhoLmlkKSkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0N1x1MDQ0M1x1MDQzNlx1MDQzRVx1MDQzM1x1MDQzRTogXHUwNDREXHUwNDQyXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzRcdTA0NDBcdTA0NDNcdTA0MzNcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwLmApO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgaC5yZW1vdmVFZmZlY3QoXCJzcGVlZFwiKTtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAyMCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoUy5pc1RhbWVkKGgpICYmIG93bmVySWQgPT09IHAuaWQgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICByZWNvcmRSaWRlKHAsIGJyKTtcbiAgICByZWNvcmRUYW1lZEJyZWVkKHAsIGJyPy5pZCk7XG4gICAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgICAvLyBBcm1vciBlbmNoYW50bWVudHMgaGVscCB0aGUgcmlkZXIuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IGxpc3QgPSByYXcgPyBKU09OLnBhcnNlKHJhdykgOiBbXTtcbiAgICAgIGlmIChBcnJheS5pc0FycmF5KGxpc3QpKSB7XG4gICAgICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICAgICAgaWYgKGUuaWQgPT09IFwicHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwicHJvamVjdGlsZV9wcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJibGFzdF9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgIHAuYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIE51bWJlcihlLmx2bCkgLSAxKSksIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmaXJlX3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGUuaWQgPT09IFwiZmVhdGhlcl9mYWxsaW5nXCIpIHtcbiAgICAgICAgICAgIHAuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzBFICR7Uy5HQUlUX05BTUVTW2dhaXRdfSAgXHUwMEE3ZiR7Uy5iYXIoc3QsIDEwMCwgOCl9IFx1MDBBNzdcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrTGFzc28oKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbGFzc29lZFwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxpc3QgPSBbXTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgIGNvbnN0IHBpZCA9IGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBjb25zdCBwID0gcGlkID8gd29ybGQuZ2V0QWxsUGxheWVycygpLmZpbmQoKHBsKSA9PiBwbC5pZCA9PT0gcGlkKSA6IHVuZGVmaW5lZDtcbiAgICAgIGlmICghcCkge1xuICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZHggPSBlLmxvY2F0aW9uLnggLSBwLmxvY2F0aW9uLng7XG4gICAgICAgIGNvbnN0IGR6ID0gZS5sb2NhdGlvbi56IC0gcC5sb2NhdGlvbi56O1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgICAgaWYgKGRpc3QgPiAyMikge1xuICAgICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZGlzdCA+IDIuMikge1xuICAgICAgICAgIGUudGVsZXBvcnQoeyB4OiBwLmxvY2F0aW9uLnggKyAoZHggLyBkaXN0KSAqIDEuOCwgeTogcC5sb2NhdGlvbi55LCB6OiBwLmxvY2F0aW9uLnogKyAoZHogLyBkaXN0KSAqIDEuOCB9KTtcbiAgICAgICAgICBlLmNsZWFyVmVsb2NpdHkoKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrRG93bmVkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2Rvd25lZFwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxpc3QgPSBbXTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIGNvbnN0IHVudGlsID0gUy5nZXROdW0oaCwgUy5LLmRvd25lZCwgMCk7XG4gICAgICBpZiAoRGF0ZS5ub3coKSA+IHVudGlsKSB7XG4gICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmluZmVjdGVkKSA9PT0gdHJ1ZSkge1xuICAgICAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICAgICAgY29uc3Qgb3JpZyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgY29uc3QgdHJ1c3QgPSBTLmdldE51bShoLCBTLksudHJ1c3QsIDEpO1xuICAgICAgICAgIGNvbnN0IG5hbWVUYWcgPSBoLm5hbWVUYWc7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IHpoID0gZGltLnNwYXduRW50aXR5KFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLCBsb2MpO1xuICAgICAgICAgICAgaWYgKG9yaWcpIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZywgb3JpZyk7XG4gICAgICAgICAgICB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmluZmVjdGVkLCB0cnVlKTtcbiAgICAgICAgICAgIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIGZhbHNlKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKHpoLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgICAgICAgIGlmIChuYW1lVGFnKSB6aC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgICAgICBkaW0ucGxheVNvdW5kKFwibW9iLnpvbWJpZS5pbmZlY3RcIiwgbG9jKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hcHBseURhbWFnZSgxMDAwKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hcHBseURhbWFnZSgxMDAwKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC41KSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgIGNvbnN0IGxlZnQgPSBNYXRoLmNlaWwoKHVudGlsIC0gRGF0ZS5ub3coKSkgLyAxMDAwKTtcbiAgICAgICAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgICAgICAgIGlmIChwLmRpbWVuc2lvbi5pZCAhPT0gaC5kaW1lbnNpb24uaWQpIGNvbnRpbnVlO1xuICAgICAgICAgIGNvbnN0IGR4ID0gcC5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gcC5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDEwMCkgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTJCNTAgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtsZWZ0fSBcdTA0NDEuIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOCFgKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrWm9tYmllcygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGxldCBtb2JzOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBtb2JzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHAubG9jYXRpb24sIG1heERpc3RhbmNlOiAyNCwgZmFtaWxpZXM6IFtcIm1vbnN0ZXJcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgbGV0IGhhbmRsZWQgPSAwO1xuICAgIGZvciAoY29uc3QgeiBvZiBtb2JzKSB7XG4gICAgICBpZiAoIVMuWk9NQklFX1RZUEVTLmluY2x1ZGVzKHoudHlwZUlkKSkgY29udGludWU7XG4gICAgICBpZiAoaGFuZGxlZCsrID49IDgpIGJyZWFrO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjQ1KSBjb250aW51ZTtcbiAgICAgIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gICAgICB0cnkge1xuICAgICAgICBob3JzZXMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogei5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDksIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChob3JzZXMubGVuZ3RoID09PSAwKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGggPSBob3JzZXNbMF07XG4gICAgICBpZiAoaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIGNvbnRpbnVlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hcHBseURhbWFnZSgyLCB7IGNhdXNlOiBcImVudGl0eUF0dGFja1wiLCBkYW1hZ2luZ0VudGl0eTogeiB9KTtcbiAgICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgICAgaWYgKGJyICYmIGJyLnBlcmsgPT09IFwiZmlyZVwiKSBjb250aW51ZTtcbiAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc2NhbkJsb2NrKGRpbTogYW55LCBsb2M6IGFueSwgaWRzOiBzdHJpbmdbXSwgcmFkaXVzOiBudW1iZXIpOiBib29sZWFuIHtcbiAgZm9yIChsZXQgZHggPSAtcmFkaXVzOyBkeCA8PSByYWRpdXM7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IC1yYWRpdXM7IGR6IDw9IHJhZGl1czsgZHorKykge1xuICAgICAgZm9yIChsZXQgZHkgPSAwOyBkeSA8PSAyOyBkeSsrKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IobG9jLnggKyBkeCksIHk6IE1hdGguZmxvb3IobG9jLnkgKyBkeSksIHo6IE1hdGguZmxvb3IobG9jLnogKyBkeikgfSk7XG4gICAgICAgICAgaWYgKGIgJiYgaWRzLmluY2x1ZGVzKGIudHlwZUlkKSkgcmV0dXJuIHRydWU7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gdGlja0NhcmUoKTogdm9pZCB7XG4gIGNvbnN0IGRvbmUgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGhvcnNlcyA9IG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDM2KTtcbiAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICBpZiAoUy5pc0JhYnkoaCkpIGNvbnRpbnVlO1xuICAgICAgLy8gUHJvY2VzcyBldmVyeSBob3JzZSBvbmNlLCBldmVuIHdoZW4gc2V2ZXJhbCBwbGF5ZXJzIHN0YW5kIG5lYXJieS5cbiAgICAgIGlmIChkb25lLmhhcyhoLmlkKSkgY29udGludWU7XG4gICAgICBkb25lLmFkZChoLmlkKTtcbiAgICAgIFMuYXNzaWduVHJhaXQoaCk7XG4gICAgICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICAgICAgLy8gdjEuNzogY29sZCBpcyBjdXJlZCBieSBhIHdhcm0gc3RhYmxlIChzdGFsbCBvciBjYW1wZmlyZSkgb3IgYnkgaGVyYnMuXG4gICAgICBpZiAoaXNDb2xkKGgpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJ3YXJtXCIsIFdBUk1fQkxPQ0tTLCA0KSkge1xuICAgICAgICAgIGNvbnN0IHcgPSBTLmdldE51bShoLCBTLksud2FybSwgMCkgKyAxO1xuICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy53YXJtLCB3KTtcbiAgICAgICAgICBpZiAodyA+PSAzKSBjdXJlQ29sZChoLCBcIndhcm1cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoUy5nZXROdW0oaCwgUy5LLndhcm0sIDApID4gMCkge1xuICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy53YXJtLCAwKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChTLmdldE51bShoLCBTLksud2FybSwgMCkgIT09IDApIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLndhcm0sIDApO1xuICAgICAgfVxuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgIC8vIEVuY2hhbnRlZCBob3JzZSBhcm1vciBnaXZlcyB0aGUgaG9yc2UgYSBzbWFsbCBibGVzc2luZy5cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJhd0VuY2ggPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICAgIGNvbnN0IGVuY2hMaXN0ID0gcmF3RW5jaCA/IEpTT04ucGFyc2UocmF3RW5jaCkgOiBbXTtcbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoZW5jaExpc3QpKSB7XG4gICAgICAgICAgZm9yIChjb25zdCBlIG9mIGVuY2hMaXN0KSB7XG4gICAgICAgICAgICBpZiAoZS5pZCA9PT0gXCJwcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJwcm9qZWN0aWxlX3Byb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcImJsYXN0X3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgMTIwLCB7IGFtcGxpZmllcjogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgTnVtYmVyKGUubHZsKSAtIDEpKSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGUuaWQgPT09IFwiZmlyZV9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgMTIwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGUuaWQgPT09IFwiZmVhdGhlcl9mYWxsaW5nXCIpIHtcbiAgICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgMTIwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICAvLyBIb21lIHN0YWJsZTogYSBob3JzZSB3aXRoIGEgaG9tZSByZXR1cm5zIHRvIGl0cyBmZWVkIHRyb3VnaC5cbiAgICAgIGNvbnN0IGhvbWUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaG9tZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKGhvbWUgJiYgUy5pc1RhbWVkKGgpICYmICFTLmlzUmlkZGVuKGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkge1xuICAgICAgICBjb25zdCBocCA9IGhvbWUuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgICAgICBpZiAoaHAubGVuZ3RoID09PSAzICYmIGhwLmV2ZXJ5KChuKSA9PiAhTnVtYmVyLmlzTmFOKG4pKSkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gaHBbMF0gKyAwLjUgLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSBocFsyXSArIDAuNSAtIGgubG9jYXRpb24uejtcbiAgICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgICAgICBpZiAoZCA+IDkpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBkKSAqIDEuMiwgeTogaC5sb2NhdGlvbi55LCB6OiBoLmxvY2F0aW9uLnogKyAoZHogLyBkKSAqIDEuMiB9KTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIHRoaXJzdCAoY2FjaGVkIGJsb2NrIHNlYXJjaClcbiAgICAgIGxldCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICAgICAgY29uc3QgbmVhcldhdGVyID0gISFjYWNoZWRGaW5kKGgsIFwid2F0ZXJcIiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiwgXCJoczp3YXRlcl90cm91Z2hcIl0sIDMpO1xuICAgICAgaWYgKG5lYXJXYXRlcikgdGhpcnN0ID0gTWF0aC5taW4oMTAwLCB0aGlyc3QgKyAyNSk7XG4gICAgICBlbHNlIHRoaXJzdCA9IE1hdGgubWF4KDAsIHRoaXJzdCAtIDIpO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgdGhpcnN0KTtcbiAgICAgIGlmICh0aGlyc3QgPCAyMCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIHRyb3VnaHNcbiAgICAgIGlmIChjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCAzKSkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGhwOiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgICAgICAgaWYgKGhwICYmIGhwLmN1cnJlbnRWYWx1ZSA8IGhwLmVmZmVjdGl2ZU1heCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWluKGhwLmVmZmVjdGl2ZU1heCwgaHAuY3VycmVudFZhbHVlICsgMikpO1xuICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgMTApKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChjYWNoZWRGaW5kKGgsIFwic2FsdFwiLCBbXCJoczpzYWx0X2xpY2tcIl0sIDQpKSB7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgOCkpO1xuICAgICAgfVxuICAgICAgLy8gdGV0aGVyIHRvIGhpdGNoaW5nIHBvc3RcbiAgICAgIGNvbnN0IHRldGhlciA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmICh0ZXRoZXIpIHtcbiAgICAgICAgaWYgKFMuaXNSaWRkZW4oaCkpIHtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGV0aGVyLCB1bmRlZmluZWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IHBhcnRzID0gdGV0aGVyLnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgICBpZiAocGFydHMubGVuZ3RoID09PSAzICYmIHBhcnRzLmV2ZXJ5KChuKSA9PiAhTnVtYmVyLmlzTmFOKG4pKSkge1xuICAgICAgICAgICAgY29uc3QgZHggPSBoLmxvY2F0aW9uLnggLSBwYXJ0c1swXTtcbiAgICAgICAgICAgIGNvbnN0IGR6ID0gaC5sb2NhdGlvbi56IC0gcGFydHNbMl07XG4gICAgICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgICAgICAgIGlmIChkID4gNikge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBwYXJ0c1swXSArIChkeCAvIGQpICogMywgeTogcGFydHNbMV0sIHo6IHBhcnRzWzJdICsgKGR6IC8gZCkgKiAzIH0pO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gRm9sbG93IG1vZGUgaXMgaGFuZGxlZCBieSB0aWNrRm9sbG93ICh0YWcgaHNfZm9sbG93KSwgb25jZSBwZXIgaG9yc2UuXG4gICAgICBpZiAoIWJyKSBjb250aW51ZTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0NhcnRzKCk6IHZvaWQge1xuICAvLyBIb3JzZXMgdGhhdCBwdWxsIGEgY2FydCBhcmUgdGFnZ2VkIGhzX3B1bGxpbmcsIHNvIG9uZSBsb29rdXAgcGVyXG4gIC8vIGRpbWVuc2lvbiByZXBsYWNlcyB0aGUgb2xkIHBlci1wbGF5ZXIgcmFkaXVzIHNjYW4gZXZlcnkgMiB0aWNrcy5cbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IHB1bGxpbmc6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIHB1bGxpbmcgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19wdWxsaW5nXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBwdWxsaW5nKSB7XG4gICAgICBjb25zdCBwdWxsSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwdWxsSWQpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19wdWxsaW5nXCIpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGxldCBjYXJ0OiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBjYXJ0ID0gd29ybGQuZ2V0RW50aXR5KHB1bGxJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY2FydCA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmICghY2FydCB8fCBjYXJ0LmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSB7XG4gICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfcHVsbGluZ1wiKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIiwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByb3QgPSBoLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICAgICAgY29uc3QgYnggPSBoLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogMi42O1xuICAgICAgICBjb25zdCBieiA9IGgubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiAyLjY7XG4gICAgICAgIGNhcnQudGVsZXBvcnQoeyB4OiBieCwgeTogaC5sb2NhdGlvbi55LCB6OiBieiB9LCB7IHJvdGF0aW9uOiB7IHg6IDAsIHk6IGguZ2V0Um90YXRpb24oKS55IH0gfSk7XG4gICAgICAgIGlmIChjYXJ0LnR5cGVJZCA9PT0gXCJoczpwbG93XCIgJiYgUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjEpIHtcbiAgICAgICAgICBmb3IgKGxldCBrID0gMTsgayA8PSAyOyBrKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGZ4ID0gaC5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIGs7XG4gICAgICAgICAgICBjb25zdCBmeiA9IGgubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiBrO1xuICAgICAgICAgICAgY29uc3QgYnAgPSB7IHg6IE1hdGguZmxvb3IoZngpLCB5OiBNYXRoLmZsb29yKGgubG9jYXRpb24ueSksIHo6IE1hdGguZmxvb3IoZnopIH07XG4gICAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKGJwKTtcbiAgICAgICAgICAgIGlmIChiICYmIChiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Z3Jhc3NfYmxvY2tcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6ZGlydFwiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpncmFzc19wYXRoXCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRpcnRfd2l0aF9yb290c1wiKSkge1xuICAgICAgICAgICAgICBkaW0uc2V0QmxvY2tUeXBlKGJwLCBcIm1pbmVjcmFmdDpmYXJtbGFuZFwiKTtcbiAgICAgICAgICAgICAgY29uc3QgYWJvdmUgPSBkaW0uZ2V0QmxvY2soeyB4OiBicC54LCB5OiBicC55ICsgMSwgejogYnAueiB9KTtcbiAgICAgICAgICAgICAgaWYgKGFib3ZlICYmIGFib3ZlLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6YWlyXCIpIGRpbS5zZXRCbG9ja1R5cGUoeyB4OiBicC54LCB5OiBicC55ICsgMSwgejogYnAueiB9LCBcIm1pbmVjcmFmdDphaXJcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIHYxLjggbGl2aW5nIG1hcmtldDogdGhlIFdhbmRlcmluZyBUcmFkZXIgcmVhbGx5IGxlYWRzIDItMyBob3JzZXMgb24gYSBsZWFkLlxuZnVuY3Rpb24gdGlja1RyYWRlcnMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCB0cmFkZXJzOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICB0cmFkZXJzID0gZGltLmdldEVudGl0aWVzKHsgdHlwZTogXCJoczp0cmFkZXJcIiB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRyYWRlcnMgPSBbXTtcbiAgICB9XG4gICAgZm9yIChjb25zdCB0ciBvZiB0cmFkZXJzKSB7XG4gICAgICBsZXQgbmVhcjogYW55W10gPSBbXTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogdHIubG9jYXRpb24sIG1heERpc3RhbmNlOiA0OCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG5lYXIgPSBbXTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxvdCA9IG5lYXIuZmlsdGVyKChoOiBhbnkpID0+IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50cmFkZXIpID09PSB0ci5pZCk7XG4gICAgICBpZiAobG90Lmxlbmd0aCA8IDIgJiYgRGF0ZS5ub3coKSAtIFMuZ2V0TnVtKHRyLCBcImhzOmxvdF90XCIsIDApID4gODAwMCkge1xuICAgICAgICBTLnNldE51bSh0ciwgXCJoczpsb3RfdFwiLCBEYXRlLm5vdygpKTtcbiAgICAgICAgY29uc3QgcG9vbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICAgICAgY29uc3QgbmVlZCA9IDIgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAyKSAtIGxvdC5sZW5ndGg7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbmVlZDsgaSsrKSB7XG4gICAgICAgICAgY29uc3QgYnIgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gICAgICAgICAgY29uc3QgaWR4ID0gbG90Lmxlbmd0aCArIGk7XG4gICAgICAgICAgY29uc3QgbG9jID0geyB4OiB0ci5sb2NhdGlvbi54ICsgKGlkeCAtIDEpICogMiArIDEuNSwgeTogdHIubG9jYXRpb24ueSwgejogdHIubG9jYXRpb24ueiArIDIgfTtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgaCA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCBsb2MpO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC50cmlnZ2VyRXZlbnQoXCJoczpzcGF3bl9hZHVsdFwiKTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIFMuYXNzaWduVHJhaXQoaCk7XG4gICAgICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIDEgKyBNYXRoLnJvdW5kKE1hdGgucmFuZG9tKCkgKiAyMCkgLyAxMCk7XG4gICAgICAgICAgICBBSS5zZXRNb29kKGgsIFwiY2FsbVwiKTtcbiAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50cmFkZXIsIHRyLmlkKTtcbiAgICAgICAgICAgIGguYWRkVGFnKFwiaHNfbGVhZFwiKTtcbiAgICAgICAgICAgIGxvdC5wdXNoKGgpO1xuICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGxvZ0Vycm9yKFwidHJhZGVyTG90XCIsIGUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gVGhlIGxvdCBmb2xsb3dzIHRoZSB0cmFkZXIgb24gYSB2aXJ0dWFsIGxlYWQ6IGJlaGluZCBhbmQgdG8gdGhlIHNpZGVzLlxuICAgICAgbGV0IHJvdCA9IDA7XG4gICAgICB0cnkge1xuICAgICAgICByb3QgPSAodHIuZ2V0Um90YXRpb24oKS55ICogTWF0aC5QSSkgLyAxODA7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcm90ID0gMDtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGZ4ID0gLU1hdGguc2luKHJvdCk7XG4gICAgICBjb25zdCBmeiA9IE1hdGguY29zKHJvdCk7XG4gICAgICBjb25zdCByeCA9IC1mejtcbiAgICAgIGNvbnN0IHJ6ID0gZng7XG4gICAgICBsZXQgaSA9IDA7XG4gICAgICBmb3IgKGNvbnN0IGggb2YgbG90KSB7XG4gICAgICAgIGkrKztcbiAgICAgICAgY29uc3Qgc2lkZSA9IGkgJSAyID09PSAwID8gMSA6IC0xO1xuICAgICAgICBjb25zdCBiYWNrID0gMS43ICsgKGkgPiAyID8gMS4zIDogMCk7XG4gICAgICAgIGNvbnN0IHR4ID0gdHIubG9jYXRpb24ueCAtIGZ4ICogYmFjayArIHJ4ICogc2lkZSAqIDEuMzU7XG4gICAgICAgIGNvbnN0IHR6ID0gdHIubG9jYXRpb24ueiAtIGZ6ICogYmFjayArIHJ6ICogc2lkZSAqIDEuMzU7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgZHggPSB0eCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IHR6IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgIGlmIChkID4gMC43KSB7XG4gICAgICAgICAgICBjb25zdCBzID0gTWF0aC5taW4oMC4yNCwgZCk7XG4gICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiBzLCB5OiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogcyB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIC8vIEZyZWUgbG90IGhvcnNlcyB3aG9zZSB0cmFkZXIgaXMgZ29uZS5cbiAgICBsZXQgbGVhZHM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxlYWRzID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbGVhZFwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxlYWRzID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBsZWFkcykge1xuICAgICAgY29uc3QgdGlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRyYWRlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgbGV0IHRyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICB0ciA9IHRpZCA/IHdvcmxkLmdldEVudGl0eSh0aWQpIDogdW5kZWZpbmVkO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHRyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCF0ciB8fCAhdHIuZGltZW5zaW9uIHx8IHRyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19sZWFkXCIpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50cmFkZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRyeVNwYXduSGVyZCgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC4xMikgY29udGludWU7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgZXhpc3RpbmcgPSBuZWFyYnlIb3JzZXMoZGltLCBwLmxvY2F0aW9uLCA0OCkuZmlsdGVyKChoKSA9PiAhUy5pc1RhbWVkKGgpKTtcbiAgICBpZiAoZXhpc3RpbmcubGVuZ3RoID49IDEwKSBjb250aW51ZTtcbiAgICBjb25zdCBwb29sID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuICAgIGNvbnN0IGJyID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldO1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAyMCArIE1hdGgucmFuZG9tKCkgKiAxMjtcbiAgICBjb25zdCB4ID0gcC5sb2NhdGlvbi54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdDtcbiAgICBjb25zdCB6ID0gcC5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdDtcbiAgICBjb25zdCB5ID0gdG9wU29saWQoZGltLCB4LCBwLmxvY2F0aW9uLnkgKyAyLCB6KTtcbiAgICBjb25zdCBjb3VudCA9IDEgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAzKTtcbiAgICBsZXQgbGVhZGVySWQ6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGUgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4OiB4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNSwgeSwgejogeiArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDUgfSk7XG4gICAgICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgICAgIGlmIChpID09PSAwKSB7XG4gICAgICAgICAgbGVhZGVySWQgPSBlLmlkO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBlLm5hbWVUYWcgPSBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGxlYWRlcklkKSB7XG4gICAgICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGxlYWRlcklkKTtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgZS5hZGRUYWcoXCJoc19oZXJkXCIpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwic3Bhd25IZXJkXCIsIGUpO1xuICAgICAgfVxuICAgIH1cbiAgICAvLyBBIGZvYWwgc3RheXMgY2xvc2UgdG8gaXRzIG1vdGhlciBpbiB0aGUgaGVyZC5cbiAgICBpZiAobGVhZGVySWQgJiYgTWF0aC5yYW5kb20oKSA8IDAuNikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZm9hbCA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHgsIHksIHogfSk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZm9hbC50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIGxlYWRlcklkKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGxlYWRlcklkKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBmb2FsLmFkZFRhZyhcImhzX2hlcmRcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwic3Bhd25Gb2FsXCIsIGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25IdXJ0KGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgaCA9IGV2Lmh1cnRFbnRpdHk7XG4gIGlmICghUy5pc0hvcnNlRW50aXR5KGgpKSByZXR1cm47XG4gIFMuYXNzaWduVHJhaXQoaCk7XG4gIGNvbnN0IGRtZyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3QgYXR0YWNrZXIgPSBkbWc/LmRhbWFnaW5nRW50aXR5O1xuICAvLyBTaHkgaG9yc2VzIGJvbHQgYXdheSBmcm9tIHdob2V2ZXIgaHVydCB0aGVtLlxuICBpZiAoYXR0YWNrZXIgJiYgUy50cmFpdE9mKGgpLmlkID09PSBcInNoeVwiICYmICFTLmlzVGFtZWQoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpICYmIE1hdGgucmFuZG9tKCkgPCAwLjcpIHtcbiAgICBwYW5pYyhoLCBhdHRhY2tlci5sb2NhdGlvbik7XG4gIH1cbiAgaWYgKGF0dGFja2VyICYmIGF0dGFja2VyLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHtcbiAgICBBSS5yZWNvcmRIaXQoaCwgYXR0YWNrZXIuaWQpO1xuICB9XG4gIGNvbnN0IGNhdXNlID0gU3RyaW5nKGRtZz8uY2F1c2UgPz8gXCJcIikudG9Mb3dlckNhc2UoKTtcbiAgaWYgKGNhdXNlID09PSBcImZhbGxcIiB8fCBjYXVzZSA9PT0gXCJmYWxsZGFtYWdlXCIgfHwgY2F1c2UgPT09IFwiZmFsbF9kYW1hZ2VcIikge1xuICAgIFMuc2V0TnVtKGgsIFMuSy5mZWxsQXQsIERhdGUubm93KCkpO1xuICB9XG4gIGlmIChhdHRhY2tlciAmJiBhdHRhY2tlci50eXBlSWQgPT09IFwibWluZWNyYWZ0OnBsYXllclwiICYmIFMuaXNUYW1lZChoKSkge1xuICAgIGNvbnN0IGN1ciA9IFMuYm9uZE9mKGgpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5tYXgoMCwgY3VyIC0gMC41KSk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHAgPSBhdHRhY2tlciBhcyBhbnk7XG4gICAgICBpZiAocC5vblNjcmVlbkRpc3BsYXkgJiYgTWF0aC5mbG9vcihjdXIpID4gTWF0aC5mbG9vcihTLmJvbmRPZihoKSkpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzN1x1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QzogJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9YCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uRGllKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGVhZCA9IGV2LmRlYWRFbnRpdHk7XG4gIGlmICghUy5pc0hvcnNlRW50aXR5KGRlYWQpKSByZXR1cm47XG4gIGlmIChkZWFkLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuO1xuICBpZiAoUy5pc0JhYnkoZGVhZCkpIHJldHVybjtcbiAgaWYgKCFTLmlzVGFtZWQoZGVhZCkpIHJldHVybjtcbiAgY29uc3Qgc3JjID0gZXYuZGFtYWdlU291cmNlO1xuICBjb25zdCBraWxsZXIgPSBzcmM/LmRhbWFnaW5nRW50aXR5O1xuICBjb25zdCBieVpvbWJpZSA9ICEha2lsbGVyICYmIFMuWk9NQklFX1RZUEVTLmluY2x1ZGVzKGtpbGxlci50eXBlSWQpO1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IGRlYWQubG9jYXRpb247XG4gICAgY29uc3QgZGltID0gZGVhZC5kaW1lbnNpb247XG4gICAgY29uc3QgcmVwbCA9IGRpbS5zcGF3bkVudGl0eShkZWFkLnR5cGVJZCwgbG9jKTtcbiAgICB0cnkge1xuICAgICAgcmVwbC50cmlnZ2VyRXZlbnQoXCJoczpzcGF3bl90YW1lX2FkdWx0XCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIFMubWFya1RhbWVkKHJlcGwpO1xuICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgY29uc3Qga2V5cyA9IFtTLksudHJ1c3QsIFMuSy50cmFpdCwgUy5LLnBhcmVudHMsIFMuSy5zaG9lLCBTLksuc2hvZUR1cmEsIFMuSy5vcmlnLCBTLksubW9kZV07XG4gICAgZm9yIChjb25zdCBrZXkgb2Yga2V5cykge1xuICAgICAgY29uc3QgdiA9IGRlYWQuZ2V0RHluYW1pY1Byb3BlcnR5KGtleSk7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2IGFzIGFueSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChkZWFkLm5hbWVUYWcpIHJlcGwubmFtZVRhZyA9IGRlYWQubmFtZVRhZztcbiAgICBpZiAoYnlab21iaWUpIHtcbiAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdHJ1ZSk7XG4gICAgICBpZiAoIXJlcGwuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSkge1xuICAgICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZywgZGVhZC50eXBlSWQpO1xuICAgICAgfVxuICAgIH1cbiAgICBTLnNldE51bShyZXBsLCBTLksuZG93bmVkLCBEYXRlLm5vdygpICsgNjAwMDApO1xuICAgIHJlcGwuYWRkVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBocDogYW55ID0gcmVwbC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgICAgaWYgKGhwKSBocC5zZXRDdXJyZW50VmFsdWUoMSk7XG4gICAgICByZXBsLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDIwMCwgeyBhbXBsaWZpZXI6IDEwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMiwgejogbG9jLnogfSk7XG4gICAgZGltLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5kZWF0aFwiLCBsb2MpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrRm9sbG93KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2ZvbGxvd1wiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpIHx8IFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG1vZGUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKG1vZGUgIT09IFwiZm9sbG93XCIgfHwgIVMuaXNUYW1lZChoKSkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2ZvbGxvd1wiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoUy5pc1JpZGRlbihoKSkgY29udGludWU7XG4gICAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIW93bmVySWQpIGNvbnRpbnVlO1xuICAgICAgbGV0IG93bmVyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBvd25lciA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvd25lciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmICghb3duZXIgfHwgb3duZXIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZHggPSBvd25lci5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgY29uc3QgZHogPSBvd25lci5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICBpZiAoZCA+IDUgJiYgZCA8IDQwKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMC43LCB5OiBvd25lci5sb2NhdGlvbi55ID4gaC5sb2NhdGlvbi55ICsgMS4yID8gb3duZXIubG9jYXRpb24ueSA6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAwLjcgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tTaG9lcygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghc2hvZUlkIHx8ICFTLlNIT0VTW3Nob2VJZF0pIGNvbnRpbnVlO1xuICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMTUpIHtcbiAgICAgIGxldCBkdXJhID0gUy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBTLlNIT0VTW3Nob2VJZF0uZHVyYWJpbGl0eSk7XG4gICAgICBkdXJhIC09IDE7XG4gICAgICBpZiAoZHVyYSA8PSAwKSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERDI4IFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzhcdTA0MzdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0QyFcIik7XG4gICAgICAgICAgcC5wbGF5U291bmQoXCJyYW5kb20uYnJlYWtcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIGR1cmEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc3RhcnRTeXN0ZW1zKCk6IHZvaWQge1xuICBpbml0V2VhdGhlcigpO1xuICBpbml0Q2hhdENhbGwoKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrUmlkZXJzXCIsIHRpY2tSaWRlcnMpLCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICBzYWZlVGljayhcInRpY2tMYXNzb1wiLCB0aWNrTGFzc28pO1xuICAgIHNhZmVUaWNrKFwidGlja0Rvd25lZFwiLCB0aWNrRG93bmVkKTtcbiAgICBzYWZlVGljayhcInRpY2tGb2xsb3dcIiwgdGlja0ZvbGxvdyk7XG4gICAgc2FmZVRpY2soXCJ0aWNrU2hvZXNcIiwgdGlja1Nob2VzKTtcbiAgfSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tGbGlnaHRcIiwgdGlja0ZsaWdodCksIDIpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tDYXJ0c1wiLCB0aWNrQ2FydHMpLCAyKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrRm9hbEZsaWdodFwiLCB0aWNrRm9hbEZsaWdodCksIDUpO1xuXG4gIC8vIHYxLjg6IHRoZSBicmFpbiBydW5zIGV2ZXJ5IDEwIHRpY2tzIHdpdGggaXRzIG93biBMT0QgYW5kIGh5c3RlcmVzaXMuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tCZWhhdmlvclwiLCB0aWNrQmVoYXZpb3IpLCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0hlcmRcIiwgdGlja0hlcmQpLCA2MCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1RyYWRlcnNcIiwgdGlja1RyYWRlcnMpLCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1pvbWJpZXNcIiwgdGlja1pvbWJpZXMpLCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICBzYWZlVGljayhcInRpY2tDYXJlXCIsIHRpY2tDYXJlKTtcbiAgICBzYWZlVGljayhcInRyeVNwYXduSGVyZFwiLCB0cnlTcGF3bkhlcmQpO1xuICB9LCAxMDApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tRdWVzdHNcIiwgdGlja1F1ZXN0cyksIDIwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQ3JvcHNcIiwgdGlja0Nyb3BzKSwgMTAwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrU3RydWN0dXJlc1wiLCB0aWNrU3RydWN0dXJlcyksIDIwMCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzaG93Qm9uZENoYW5nZShwOiBhbnksIGg6IGFueSwgb2xkTGV2ZWw6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBsdmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgaWYgKGx2bCAhPT0gb2xkTGV2ZWwpIHtcbiAgICBjb25zdCB0eHQgPSBsdmwgPiBvbGRMZXZlbCA/IGBcdUQ4M0RcdURDOTYgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQzMlx1MDQ0Qlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzRTogJHtTLmJvbmRTdGFycyhsdmwpfWAgOiBgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0M0U6ICR7Uy5ib25kU3RhcnMobHZsKX1gO1xuICAgIHRyeSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIodHh0KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgeyBNWVRISUNBTF9CUkVFRFMgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBCUkVFRFMgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuY29uc3QgU1RSVUNUX0NEID0gXCJoczpzdHJ1Y3RfY2RcIjtcbmNvbnN0IE5PUk1BTCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcblxuZnVuY3Rpb24gcHV0KGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCB0eXBlOiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBkaW0uc2V0QmxvY2tUeXBlKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5KSwgejogTWF0aC5mbG9vcih6KSB9LCB0eXBlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gY2h1bmsgaXMgbm90IGxvYWRlZFxuICB9XG59XG5cbmZ1bmN0aW9uIHRvcFNvbGlkKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgZm9yIChsZXQgZHkgPSAxMDsgZHkgPj0gLTEyOyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkgKyBkeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgaWYgKGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpsZWF2ZXNcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6b2FrX2xlYXZlc1wiKSB7XG4gICAgICAgIHJldHVybiBNYXRoLmZsb29yKHkgKyBkeSkgKyAxO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLmZsb29yKHkpO1xufVxuXG5mdW5jdGlvbiBmaW5kU2l0ZShkaW06IGFueSwgcHg6IG51bWJlciwgcHk6IG51bWJlciwgcHo6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkIHtcbiAgZm9yIChsZXQgYXR0ZW1wdCA9IDA7IGF0dGVtcHQgPCA2OyBhdHRlbXB0KyspIHtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjggKyBNYXRoLnJhbmRvbSgpICogMTQ7XG4gICAgY29uc3QgeCA9IE1hdGguZmxvb3IocHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihweiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHB5ICsgMywgeik7XG4gICAgbGV0IG9rID0gdHJ1ZTtcbiAgICBsZXQgc3VtID0gMDtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgZHggPSAtNDsgZHggPD0gNCAmJiBvazsgZHggKz0gMikge1xuICAgICAgZm9yIChsZXQgZHogPSAtNDsgZHogPD0gNCAmJiBvazsgZHogKz0gMikge1xuICAgICAgICBjb25zdCBneSA9IHRvcFNvbGlkKGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6KTtcbiAgICAgICAgaWYgKE1hdGguYWJzKGd5IC0geSkgPiAxKSBvayA9IGZhbHNlO1xuICAgICAgICBzdW0gKz0gZ3k7XG4gICAgICAgIG4rKztcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCFvayB8fCBuID09PSAwKSBjb250aW51ZTtcbiAgICBjb25zdCBneSA9IE1hdGguZmxvb3Ioc3VtIC8gbik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGdyb3VuZCA9IGRpbS5nZXRCbG9jayh7IHgsIHk6IGd5IC0gMSwgeiB9KTtcbiAgICAgIGlmICghZ3JvdW5kKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHQ6IHN0cmluZyA9IGdyb3VuZC50eXBlSWQ7XG4gICAgICBpZiAodC5pbmNsdWRlcyhcIndhdGVyXCIpIHx8IHQuaW5jbHVkZXMoXCJsYXZhXCIpIHx8IHQuaW5jbHVkZXMoXCJsZWF2ZXNcIikgfHwgdCA9PT0gXCJtaW5lY3JhZnQ6aWNlXCIgfHwgdCA9PT0gXCJtaW5lY3JhZnQ6cGFja2VkX2ljZVwiKSBjb250aW51ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICByZXR1cm4geyB4LCB5OiBneSwgeiB9O1xuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmZ1bmN0aW9uIGNoZXN0KGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBsb290OiBbc3RyaW5nLCBudW1iZXJdW10pOiB2b2lkIHtcbiAgcHV0KGRpbSwgeCwgeSwgeiwgXCJtaW5lY3JhZnQ6Y2hlc3RcIik7XG4gIGxldCBwbGFjZWQgPSBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBibGs6IGFueSA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgY29uc3QgY29tcCA9IGJsaz8uZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKSA/PyBibGs/LmdldENvbXBvbmVudChcImludmVudG9yeVwiKTtcbiAgICBjb25zdCBjb250YWluZXIgPSBjb21wPy5jb250YWluZXI7XG4gICAgaWYgKGNvbnRhaW5lcikge1xuICAgICAgZm9yIChjb25zdCBbaWQsIG5dIG9mIGxvb3QpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb250YWluZXIuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGlkLCBuKSk7XG4gICAgICAgICAgcGxhY2VkID0gdHJ1ZTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmICghcGxhY2VkKSB7XG4gICAgZm9yIChjb25zdCBbaWQsIG5dIG9mIGxvb3QpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGRpbS5zcGF3bkl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgbiksIHsgeDogeCArIDAuNSwgeTogeSArIDEuMiwgejogeiArIDAuNSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc3Bhd24oZGltOiBhbnksIHR5cGVJZDogc3RyaW5nLCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBiYWJ5ID0gZmFsc2UpOiBhbnkge1xuICB0cnkge1xuICAgIGNvbnN0IGUgPSBkaW0uc3Bhd25FbnRpdHkodHlwZUlkLCB7IHg6IHggKyAwLjUsIHksIHo6IHogKyAwLjUgfSk7XG4gICAgaWYgKGJhYnkpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGUudHJpZ2dlckV2ZW50KFwibWluZWNyYWZ0OmVudGl0eV9ib3JuXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgIH1cbiAgICByZXR1cm4gZTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBidWlsZFZpbGxhZ2VTdGFibGUoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDU7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCIpO1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgNSwgZHkgPT09IDMgPyBcIm1pbmVjcmFmdDpvYWtfbG9nXCIgOiBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCIpO1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgNCwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfc2xhYlwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IGR4IG9mIFswLCA0LCA4XSkgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSAzOyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiwgZHkgPT09IDMgPyBcIm1pbmVjcmFmdDpvYWtfbG9nXCIgOiBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gIHB1dChkaW0sIHggKyAxLCB5ICsgMSwgeiArIDQsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyA3LCB5ICsgMSwgeiArIDQsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDQsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA2LCB5ICsgMSwgeiArIDQsIFwiaHM6d2F0ZXJfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgOCwgeSArIDEsIHogKyAyLCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAxLCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIGNoZXN0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNCwgW1xuICAgIFtcImhzOm9hdHNcIiwgOF0sXG4gICAgW1wibWluZWNyYWZ0OnNhZGRsZVwiLCAxXSxcbiAgICBbXCJtaW5lY3JhZnQ6YXBwbGVcIiwgNF0sXG4gICAgW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV0sXG4gICAgW1wibWluZWNyYWZ0OmxlYWRcIiwgMV0sXG4gIF0pO1xuICBzcGF3bihkaW0sIFwiaHM6ZmFycmllclwiLCB4ICsgMywgeSArIDEsIHogKyAyKTtcbn1cblxuZnVuY3Rpb24gYnVpbGRXaWxkUGFkZG9jayhkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDEwOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSAxMDsgZHorKykge1xuICAgICAgY29uc3QgZWRnZSA9IGR4ID09PSAwIHx8IGR6ID09PSAwIHx8IGR4ID09PSAxMCB8fCBkeiA9PT0gMTA7XG4gICAgICBpZiAoIWVkZ2UpIGNvbnRpbnVlO1xuICAgICAgaWYgKGR4ID49IDUgJiYgZHggPD0gNiAmJiBkeiA9PT0gMCkge1xuICAgICAgICBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJoczpwYWRkb2NrX2dhdGVcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjA4KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gICAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgICB9XG4gIH1cbiAgcHV0KGRpbSwgeCArIDIsIHksIHogKyA1LCBcImhzOndhdGVyX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDgsIHksIHogKyA1LCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSwgeiAtIDEsIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgY29uc3QgYnIgPSBOT1JNQUxbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTk9STUFMLmxlbmd0aCldO1xuICBjb25zdCBob3JzZXM6IGFueVtdID0gW107XG4gIGxldCBsZWFkZXJJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIGNvbnN0IGggPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyAyICsgaSAqIDMsIHkgKyAxLCB6ICsgMyArIChpICUgMikgKiAzKTtcbiAgICBpZiAoaCAmJiBpID09PSAwKSB7XG4gICAgICBsZWFkZXJJZCA9IGguaWQ7XG4gICAgICB0cnkge1xuICAgICAgICBoLm5hbWVUYWcgPSBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoaCAmJiBsZWFkZXJJZCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGxlYWRlcklkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgaG9yc2VzLnB1c2goaCk7XG4gIH1cbiAgY29uc3QgZm9hbCA9IHNwYXduKGRpbSwgYGhzOiR7YnIuaWR9YCwgeCArIDUsIHkgKyAxLCB6ICsgNywgdHJ1ZSk7XG4gIGlmIChmb2FsICYmIGxlYWRlcklkKSB7XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIGxlYWRlcklkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBidWlsZEFiYW5kb25lZFJhbmNoKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNjsgZHorKykge1xuICAgICAgaWYgKChkeCArIGR6KSAlIDIgPT09IDApIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBNYXRoLnJhbmRvbSgpIDwgMC4yNSA/IFwibWluZWNyYWZ0OmNvYXJzZV9kaXJ0XCIgOiBcIm1pbmVjcmFmdDpzcHJ1Y2VfcGxhbmtzXCIpO1xuICAgIH1cbiAgfVxuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmIChkeCAhPT0gMCAmJiBkeCAhPT0gOCAmJiBkeiAhPT0gMCAmJiBkeiAhPT0gNikgY29udGludWU7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNDUpIGNvbnRpbnVlO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpzcHJ1Y2VfZmVuY2VcIik7XG4gICAgfVxuICB9XG4gIHB1dChkaW0sIHggKyAxLCB5ICsgMSwgeiArIDUsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyA3LCB5ICsgMSwgeiArIDUsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDUsIFwiaHM6c2FkZGxlX3JhY2tcIik7XG4gIHB1dChkaW0sIHggKyAzLCB5ICsgMSwgeiArIDIsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDUsIHkgKyAxLCB6ICsgMiwgW1xuICAgIFtcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcImhzOmdvbGRfaG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcImhzOmNvbnRyYWN0X2Jvb2tcIiwgMV0sXG4gICAgW1wiaHM6b2F0X3NlZWRzXCIsIDNdLFxuICAgIFtcIm1pbmVjcmFmdDpicmVhZFwiLCAyXSxcbiAgXSk7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDEsIFwibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIpO1xuICBwdXQoZGltLCB4ICsgNiwgeSArIDEsIHogKyA0LCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbn1cblxuZnVuY3Rpb24gYnVpbGROb21hZENhbXAoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgLy8gdHdvIHdvb2wgdGVudHNcbiAgZm9yIChsZXQgZHggPSAxOyBkeCA8PSAzOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIH1cbiAgZm9yIChsZXQgZHggPSAxOyBkeCA8PSAzOyBkeCsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgMSwgXCJtaW5lY3JhZnQ6d2hpdGVfd29vbFwiKTtcbiAgZm9yIChsZXQgZHggPSAxOyBkeCA8PSAzOyBkeCsrKSBmb3IgKGxldCBkeiA9IDE7IGR6IDw9IDQ7IGR6KyspIGlmIChkeCA9PT0gMikgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6LCBcIm1pbmVjcmFmdDpyZWRfd29vbFwiKTtcbiAgZm9yIChsZXQgZHggPSA1OyBkeCA8PSA3OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAyOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OnllbGxvd193b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykgZm9yIChsZXQgZHogPSAyOyBkeiA8PSA1OyBkeisrKSBpZiAoZHggPT09IDYpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b3JhbmdlX3dvb2xcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDMsIFwibWluZWNyYWZ0OmNhbXBmaXJlXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcIm1pbmVjcmFmdDpvYWtfbG9nXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHosIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgcHV0KGRpbSwgeCArIDIsIHkgKyAxLCB6ICsgNiwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgY2hlc3QoZGltLCB4ICsgNiwgeSArIDEsIHogKyAxLCBbXG4gICAgW1wiaHM6b2F0X21hc2hcIiwgMV0sXG4gICAgW1wiaHM6c3VnYXJfY3ViZVwiLCAyXSxcbiAgICBbXCJoczpvYXRzXCIsIDRdLFxuICAgIFtcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDJdLFxuICBdKTtcbiAgc3Bhd24oZGltLCBcImhzOnRyYWRlclwiLCB4ICsgMywgeSArIDEsIHogKyAzKTtcbn1cblxuZnVuY3Rpb24gYnVpbGREYXduU2FuY3R1YXJ5KGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA4OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X2Jsb2NrXCIpO1xuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbMCwgMF0sIFs4LCAwXSwgWzAsIDhdLCBbOCwgOF1dKSB7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSA0OyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDUsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1s0LCAwXSwgWzQsIDhdLCBbMCwgNF0sIFs4LCA0XV0pIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9waWxsYXJcIik7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6LCBcIm1pbmVjcmFmdDpnbG93c3RvbmVcIik7XG4gIH1cbiAgY29uc3QgZmxvd2VyczogW251bWJlciwgbnVtYmVyLCBzdHJpbmddW10gPSBbXG4gICAgWzEsIDEsIFwibWluZWNyYWZ0OnBvcHB5XCJdLCBbNywgMSwgXCJtaW5lY3JhZnQ6ZGFuZGVsaW9uXCJdLCBbMSwgNywgXCJtaW5lY3JhZnQ6Y29ybmZsb3dlclwiXSwgWzcsIDcsIFwibWluZWNyYWZ0OmxpbHlfb2ZfdGhlX3ZhbGxleVwiXSxcbiAgICBbNCwgNCwgXCJtaW5lY3JhZnQ6cGlua190dWxpcFwiXSwgWzIsIDQsIFwibWluZWNyYWZ0OmF6dXJlX2JsdWV0XCJdLCBbNiwgNCwgXCJtaW5lY3JhZnQ6b3hleWVfZGFpc3lcIl0sXG4gIF07XG4gIGZvciAoY29uc3QgW2R4LCBkeiwgZl0gb2YgZmxvd2Vycykge1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgZik7XG4gIH1cbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcInVuaWNvcm5cIiA6IFwicGVnYXN1c1wiKSk7XG4gIGlmIChicikge1xuICAgIGNvbnN0IGUgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA0LCB5ICsgMSwgeiArIDQpO1xuICAgIGlmIChlKSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLm5hbWVUYWcgPSBici5uYW1lLnJ1O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBidWlsZEFzaEFsdGFyKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA4OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6YmxhY2tzdG9uZVwiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cG9saXNoZWRfYmFzYWx0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDQsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c2hyb29tbGlnaHRcIik7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDptYWdtYVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgNF0sIFszLCA0XSwgWzUsIDRdLCBbNCwgM10sIFs0LCA1XV0pIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2lsZGVkX2JsYWNrc3RvbmVcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMiwgeiArIDQsIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICBjb25zdCBiciA9IEJSRUVEUy5maW5kKChiKSA9PiBiLmlkID09PSAoTWF0aC5yYW5kb20oKSA8IDAuNSA/IFwiaW5mZXJuYWxcIiA6IFwicGhhbnRvbV9zdGVlZFwiKSk7XG4gIGlmIChicikge1xuICAgIGNvbnN0IGUgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA0LCB5ICsgMSwgeiArIDIpO1xuICAgIGlmIChlKSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLm5hbWVUYWcgPSBici5uYW1lLnJ1O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBjaGVzdChkaW0sIHggKyAxLCB5ICsgMSwgeiArIDcsIFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDFdLCBbXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCAyXV0pO1xufVxuXG5jb25zdCBCVUlMREVSUzogeyBuYW1lOiBzdHJpbmc7IHdlaWdodDogbnVtYmVyOyBidWlsZDogKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKSA9PiB2b2lkIH1bXSA9IFtcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0NEZcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkVmlsbGFnZVN0YWJsZSB9LFxuICB7IG5hbWU6IFwiXHUwNDE0XHUwNDM4XHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQzRVx1MDQzRFwiLCB3ZWlnaHQ6IDI0LCBidWlsZDogYnVpbGRXaWxkUGFkZG9jayB9LFxuICB7IG5hbWU6IFwiXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQ0N1x1MDQzRVwiLCB3ZWlnaHQ6IDIwLCBidWlsZDogYnVpbGRBYmFuZG9uZWRSYW5jaCB9LFxuICB7IG5hbWU6IFwiXHUwNDFBXHUwNDNFXHUwNDQ3XHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzMFx1MDQzM1x1MDQzNVx1MDQ0MFx1MDQ0Q1wiLCB3ZWlnaHQ6IDE0LCBidWlsZDogYnVpbGROb21hZENhbXAgfSxcbiAgeyBuYW1lOiBcIlx1MDQyMVx1MDQzMlx1MDQ0Rlx1MDQ0Mlx1MDQzOFx1MDQzQlx1MDQzOFx1MDQ0OVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzBcIiwgd2VpZ2h0OiA5LCBidWlsZDogYnVpbGREYXduU2FuY3R1YXJ5IH0sXG4gIHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNGXHUwNDM1XHUwNDNGXHUwNDNCXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkQXNoQWx0YXIgfSxcbl07XG5cbmZ1bmN0aW9uIHBpY2tCdWlsZGVyKCk6ICh0eXBlb2YgQlVJTERFUlMpW251bWJlcl0ge1xuICBjb25zdCB0b3RhbCA9IEJVSUxERVJTLnJlZHVjZSgocywgYikgPT4gcyArIGIud2VpZ2h0LCAwKTtcbiAgbGV0IHIgPSBNYXRoLnJhbmRvbSgpICogdG90YWw7XG4gIGZvciAoY29uc3QgYiBvZiBCVUlMREVSUykge1xuICAgIHIgLT0gYi53ZWlnaHQ7XG4gICAgaWYgKHIgPD0gMCkgcmV0dXJuIGI7XG4gIH1cbiAgcmV0dXJuIEJVSUxERVJTWzBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja1N0cnVjdHVyZXMoKTogdm9pZCB7XG4gIGNvbnN0IHBsYXllcnMgPSB3b3JsZC5nZXRBbGxQbGF5ZXJzKCk7XG4gIGlmIChwbGF5ZXJzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gIC8vIFdhbmRlcmluZyB0cmFkZXIgc2hvd3MgdXAgbm93IGFuZCB0aGVuIG5lYXIgYSBwbGF5ZXIuXG4gIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yNSkge1xuICAgIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgICAgY29uc3QgbmVhciA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogODAsIHR5cGU6IFwiaHM6dHJhZGVyXCIgfSk7XG4gICAgICBpZiAobmVhci5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICAgIGNvbnN0IGRpc3QgPSAyNCArIE1hdGgucmFuZG9tKCkgKiAxMDtcbiAgICAgICAgY29uc3QgeCA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB5ID0gdG9wU29saWQoZGltLCB4LCBwLmxvY2F0aW9uLnkgKyAzLCB6KTtcbiAgICAgICAgc3Bhd24oZGltLCBcImhzOnRyYWRlclwiLCB4LCB5LCB6KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURERjMgXHUwNDFEXHUwNDM1XHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDUxXHUwNDNBXHUwNDQzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzhcdTA0MzkgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0LlwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuXG4gIGxldCBsYXN0ID0gMDtcbiAgdHJ5IHtcbiAgICBsYXN0ID0gKHdvcmxkLmdldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QpIGFzIG51bWJlciB8IHVuZGVmaW5lZCkgPz8gMDtcbiAgfSBjYXRjaCB7XG4gICAgbGFzdCA9IDA7XG4gIH1cbiAgaWYgKERhdGUubm93KCkgLSBsYXN0IDwgMTUwMDAwKSByZXR1cm47XG4gIGlmIChNYXRoLnJhbmRvbSgpID4gMC42KSByZXR1cm47XG5cbiAgY29uc3QgcCA9IHBsYXllcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcGxheWVycy5sZW5ndGgpXTtcbiAgbGV0IGRpbTogYW55O1xuICB0cnkge1xuICAgIGRpbSA9IHAuZGltZW5zaW9uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGRpbS5pZCAhPT0gXCJtaW5lY3JhZnQ6b3ZlcndvcmxkXCIpIHJldHVybjtcbiAgY29uc3Qgc2l0ZSA9IGZpbmRTaXRlKGRpbSwgcC5sb2NhdGlvbi54LCBwLmxvY2F0aW9uLnksIHAubG9jYXRpb24ueik7XG4gIGlmICghc2l0ZSkgcmV0dXJuO1xuICBjb25zdCBidWlsZGVyID0gcGlja0J1aWxkZXIoKTtcbiAgdHJ5IHtcbiAgICBidWlsZGVyLmJ1aWxkKGRpbSwgc2l0ZS54LCBzaXRlLnksIHNpdGUueik7XG4gICAgd29ybGQuc2V0RHluYW1pY1Byb3BlcnR5KFNUUlVDVF9DRCwgRGF0ZS5ub3coKSk7XG4gICAgZm9yIChjb25zdCBwbCBvZiBwbGF5ZXJzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAocGwuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkeCA9IHBsLmxvY2F0aW9uLnggLSBzaXRlLng7XG4gICAgICAgIGNvbnN0IGR6ID0gcGwubG9jYXRpb24ueiAtIHNpdGUuejtcbiAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMTEwICogMTEwKSB7XG4gICAgICAgICAgcGwuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDBBN3JcdTA0MURcdTA0MzVcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzVcdTA0M0FcdTA0M0UgXHUwNDNGXHUwNDNFXHUwNDRGXHUwNDMyXHUwNDM4XHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRTogXHUwMEE3ZSR7YnVpbGRlci5uYW1lfSBcdTAwQTdyKCR7c2l0ZS54fSwgJHtzaXRlLnl9LCAke3NpdGUuen0pLmApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuIiwgImltcG9ydCB7IHdvcmxkLCBJdGVtU3RhY2ssIEJsb2NrUGVybXV0YXRpb24gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGFkZENvbW1hbmQgfSBmcm9tIFwiLi9haVwiO1xuaW1wb3J0IHsgb25CZWxsUmluZyB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5cbmNvbnN0IENST1BTOiBSZWNvcmQ8c3RyaW5nLCB7IHN0YWdlczogbnVtYmVyIH0+ID0ge1xuICBcImhzOm9hdF9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6Y2xvdmVyX3BsYW50XCI6IHsgc3RhZ2VzOiAzIH0sXG4gIFwiaHM6c3dlZXRfY2Fycm90X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbiAgXCJoczpyeWVfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxuICBcImhzOmJhcmxleV9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6c3VuZmxvd2VyX2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbn07XG5cbi8vIENyb3BzIGdyb3cgc3RhZ2UgYnkgc3RhZ2UuIFRoZSBzdGFnZSBpcyBzdG9yZWQgaW4gdGhlIGJsb2NrIHN0YXRlIGhzOmdyb3d0aC5cbi8vIHYxLjY6IHRoZSBhcmVhIGlzIHNjYW5uZWQgaW4gNCBzbGljZXMgKG9uZSBzbGljZSBwZXIgY2FsbCksIHNvIGVhY2ggdGlja1xuLy8gY2hlY2tzIGFib3V0IDR4IGZld2VyIGJsb2NrcyB3aGlsZSB0aGUgd2hvbGUgZmllbGQgc3RpbGwgZ3Jvd3MuXG5sZXQgY3JvcFNsaWNlID0gMDtcbmV4cG9ydCBmdW5jdGlvbiB0aWNrQ3JvcHMoKTogdm9pZCB7XG4gIGNvbnN0IHNsaWNlID0gY3JvcFNsaWNlO1xuICBjcm9wU2xpY2UgPSAoY3JvcFNsaWNlICsgMSkgJSA0O1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgYnggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCk7XG4gICAgY29uc3QgYnkgPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueSk7XG4gICAgY29uc3QgYnogPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueik7XG4gICAgZm9yIChsZXQgZHggPSAtODsgZHggPD0gODsgZHgrKykge1xuICAgICAgaWYgKCgoZHggKyA4KSAmIDMpICE9PSBzbGljZSkgY29udGludWU7XG4gICAgICBmb3IgKGxldCBkeiA9IC04OyBkeiA8PSA4OyBkeisrKSB7XG4gICAgICAgIGZvciAobGV0IGR5ID0gLTE7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSk7XG4gICAgICAgICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgaW5mbyA9IENST1BTW2IudHlwZUlkXTtcbiAgICAgICAgICAgIGlmICghaW5mbykgY29udGludWU7XG4gICAgICAgICAgICBsZXQgc3Q6IGFueTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHN0ID0gYi5wZXJtdXRhdGlvbi5nZXRTdGF0ZShcImhzOmdyb3d0aFwiIGFzIGFueSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodHlwZW9mIHN0ICE9PSBcIm51bWJlclwiIHx8IHN0ID49IGluZm8uc3RhZ2VzIC0gMSkgY29udGludWU7XG4gICAgICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMjIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgbmV4dCA9IHN0ICsgMTtcbiAgICAgICAgICAgIGRpbS5zZXRCbG9ja1Blcm11dGF0aW9uKHsgeDogYnggKyBkeCwgeTogYnkgKyBkeSwgejogYnogKyBkeiB9LCBCbG9ja1Blcm11dGF0aW9uLnJlc29sdmUoYi50eXBlSWQsIHsgXCJoczpncm93dGhcIjogbmV4dCB9IGFzIGFueSkpO1xuICAgICAgICAgICAgaWYgKG5leHQgPT09IGluZm8uc3RhZ2VzIC0gMSAmJiBNYXRoLnJhbmRvbSgpIDwgMC41KSB7XG4gICAgICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogYnggKyBkeCArIDAuNSwgeTogYnkgKyBkeSArIDAuNiwgejogYnogKyBkeiArIDAuNSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyB2MS43OiBncmFzcyBjYW4gZ2l2ZSBzZWVkcyBvZiBhbnkgZmllbGQgY3JvcCAob2F0cywgcnllLCBiYXJsZXksIHN1bmZsb3dlcikuXG5jb25zdCBHUkFTU19EUk9QUzogW3N0cmluZywgbnVtYmVyXVtdID0gW1xuICBbXCJoczpvYXRfc2VlZHNcIiwgMC4xMF0sXG4gIFtcImhzOnJ5ZV9zZWVkc1wiLCAwLjA2XSxcbiAgW1wiaHM6YmFybGV5X3NlZWRzXCIsIDAuMDZdLFxuICBbXCJoczpzdW5mbG93ZXJfc2VlZHNcIiwgMC4wNF0sXG5dO1xuXG5jb25zdCBHUkFTU19CTE9DS1MgPSBuZXcgU2V0KFtcbiAgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIixcbiAgXCJtaW5lY3JhZnQ6Z3Jhc3NcIixcbiAgXCJtaW5lY3JhZnQ6dGFsbF9ncmFzc1wiLFxuICBcIm1pbmVjcmFmdDpmZXJuXCIsXG4gIFwibWluZWNyYWZ0OmxhcmdlX2Zlcm5cIixcbl0pO1xuXG5leHBvcnQgZnVuY3Rpb24gb25CcmVha0Jsb2NrKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYiA9IGV2LmJsb2NrO1xuICBpZiAoIWIpIHJldHVybjtcbiAgaWYgKCFHUkFTU19CTE9DS1MuaGFzKGIudHlwZUlkKSkgcmV0dXJuO1xuICBsZXQgdG90YWwgPSAwO1xuICBmb3IgKGNvbnN0IFssIGNoYW5jZV0gb2YgR1JBU1NfRFJPUFMpIHRvdGFsICs9IGNoYW5jZTtcbiAgdG90YWwgPSBNYXRoLm1pbigxLCB0b3RhbCk7XG4gIGlmIChNYXRoLnJhbmRvbSgpID4gdG90YWwpIHJldHVybjtcbiAgbGV0IHJvbGwgPSBNYXRoLnJhbmRvbSgpICogdG90YWw7XG4gIGxldCBzZWVkID0gR1JBU1NfRFJPUFNbMF1bMF07XG4gIGZvciAoY29uc3QgW2lkLCBjaGFuY2VdIG9mIEdSQVNTX0RST1BTKSB7XG4gICAgaWYgKHJvbGwgPCBjaGFuY2UpIHtcbiAgICAgIHNlZWQgPSBpZDtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICByb2xsIC09IGNoYW5jZTtcbiAgfVxuICB0cnkge1xuICAgIGIuZGltZW5zaW9uLnNwYXduSXRlbShuZXcgSXRlbVN0YWNrKHNlZWQsIDEpLCB7IHg6IGIubG9jYXRpb24ueCArIDAuNSwgeTogYi5sb2NhdGlvbi55ICsgMC4zLCB6OiBiLmxvY2F0aW9uLnogKyAwLjUgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmNvbnN0IEVOQ0hfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIHByb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwXCIsXG4gIGZpcmVfcHJvdGVjdGlvbjogXCJcdTA0MUVcdTA0MzNcdTA0M0RcdTA0MzVcdTA0NDNcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgZmVhdGhlcl9mYWxsaW5nOiBcIlx1MDQxRFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MVx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBwcm9qZWN0aWxlX3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0MzJcIixcbiAgYmxhc3RfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzMlx1MDQzN1x1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzRVx1MDQzMlwiLFxuICB0aG9ybnM6IFwiXHUwNDI4XHUwNDM4XHUwNDNGXHUwNDRCXCIsXG4gIHVuYnJlYWtpbmc6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG59O1xuXG5mdW5jdGlvbiBhcHBseUFudmlsRW5jaGFudChwOiBhbnksIGI6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGludiA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCk7XG4gICAgaWYgKCFoZWxkKSByZXR1cm47XG4gICAgY29uc3QgZW5jaENvbXA6IGFueSA9IGhlbGQuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmVuY2hhbnRhYmxlXCIpO1xuICAgIGNvbnN0IGxpc3Q6IGFueVtdID0gZW5jaENvbXAgJiYgdHlwZW9mIGVuY2hDb21wLmdldEVuY2hhbnRtZW50cyA9PT0gXCJmdW5jdGlvblwiID8gZW5jaENvbXAuZ2V0RW5jaGFudG1lbnRzKCkgOiBbXTtcbiAgICBpZiAobGlzdC5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgaGk6IGFueSA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgICAgcmV0dXJuICEhaGk/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDEpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBpZiAoIWgpIHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MjY5MiBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzIgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDM1XHUwNDM5LlwiKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcGljayA9IGxpc3RbMF07XG4gICAgY29uc3QgaWQgPSBTdHJpbmcocGljaz8udHlwZT8uaWQgPz8gcGljaz8uaWQgPz8gXCJwcm90ZWN0aW9uXCIpO1xuICAgIGNvbnN0IGx2bCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDMsIE51bWJlcihwaWNrPy5sZXZlbCA/PyAxKSkpO1xuICAgIGxldCBjdXI6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChyYXcpIHtcbiAgICAgICAgY29uc3QgYSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoYSkpIGN1ciA9IGE7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdXIgPSBbXTtcbiAgICB9XG4gICAgY29uc3QgZXggPSBjdXIuZmluZCgoZTogYW55KSA9PiBlLmlkID09PSBpZCk7XG4gICAgaWYgKGV4KSB7XG4gICAgICBpZiAoZXgubHZsID49IDMpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI2OTIgXHUwNDIzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDQzXHUwNDNDOiAke0VOQ0hfUlVbaWRdID8/IGlkfSAzIFx1MDQ0M1x1MDQ0MC5gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZXgubHZsID0gTWF0aC5taW4oMywgZXgubHZsICsgMSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmIChjdXIubGVuZ3RoID49IDMpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyNjkyIFx1MDQyMyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IDMgXHUwNDM3XHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY3VyLnB1c2goeyBpZCwgbHZsIH0pO1xuICAgIH1cbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoLCBKU09OLnN0cmluZ2lmeShjdXIpKTtcbiAgICBpZiAoaGVsZC5hbW91bnQgPiAxKSB7XG4gICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgaW52LnNldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCwgaGVsZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGludi5zZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgsIHVuZGVmaW5lZCk7XG4gICAgfVxuICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICBiLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjY5MiBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUwNDQzXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke0VOQ0hfUlVbaWRdID8/IGlkfSAke2V4ID8gZXgubHZsIDogbHZsfSBcdTA0NDNcdTA0NDAuYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkludGVyYWN0QmxvY2soZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwID0gZXYucGxheWVyO1xuICBjb25zdCBiID0gZXYuYmxvY2s7XG4gIGlmICghcCB8fCAhYikgcmV0dXJuO1xuICBpZiAoU3RyaW5nKGIudHlwZUlkKS5pbmNsdWRlcyhcImFudmlsXCIpKSB7XG4gICAgYXBwbHlBbnZpbEVuY2hhbnQocCwgYik7XG4gICAgcmV0dXJuO1xuICB9XG4gIC8vIHYxLjg6IGEgdmlsbGFnZSBiZWxsIGdhdGhlcnMgdGFtZWQgaG9yc2VzIG5lYXIgdGhlaXIgaG9tZSBvciBoaXRjaCBwb3N0LlxuICBpZiAoYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmJlbGxcIikge1xuICAgIHRyeSB7XG4gICAgICBvbkJlbGxSaW5nKHAsIGIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBpZiAoYi50eXBlSWQgPT09IFwiaHM6ZmVlZF90cm91Z2hcIikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEwLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNCYWJ5KGgpKTtcbiAgICAgIGlmIChob3JzZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REZFMCBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzksIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDFcdTA0MzRcdTA0MzVcdTA0M0JcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDQzIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzQy5cIik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGhvbWUgPSBgJHtiLmxvY2F0aW9uLnh9LCR7Yi5sb2NhdGlvbi55ICsgMX0sJHtiLmxvY2F0aW9uLnp9YDtcbiAgICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUsIGhvbWUpO1xuICAgICAgICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpID09PSBcImZvbGxvd1wiIHx8ICFoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkpIFMuc2V0TW9kZShoLCBcInN0YXlcIik7XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfVxuICAgICAgcC5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGRTAgXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0M0VcdTA0M0MgXHUwNDM0XHUwNDNCXHUwNDRGICR7aG9yc2VzLmxlbmd0aH0gXHUwNDNCXHUwNDNFXHUwNDQ4LiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDQxXHUwNDMwXHUwNDNDXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDFcdTA0NEVcdTA0MzRcdTA0MzAuYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChiLnR5cGVJZCAhPT0gXCJoczpoaXRjaGluZ19wb3N0XCIpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiA1LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFTLmlzUmlkZGVuKGgpKTtcbiAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgIGlmICghaCkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRGXHUwNDM3XHUwNDM4LlwiKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgUy5zZXRNb2RlKGgsIFwic3RheVwiKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGV0aGVyLCBgJHtiLmxvY2F0aW9uLnh9LCR7Yi5sb2NhdGlvbi55ICsgMX0sJHtiLmxvY2F0aW9uLnp9YCk7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS4zLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgYWRkQ29tbWFuZChoLCBcInN0YXlcIik7XG4gICAgcC5wbGF5U291bmQoXCJtb2IuaG9yc2UubGVhdGhlclwiKTtcbiAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRGXHUwNDM3XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0MzhcdTA0M0RcdTA0MzUuYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBUyxTQUFBQSxTQUFPLFVBQUFDLGVBQWM7OztBQ0E5QjtBQUFBLEVBQ0UsUUFBVTtBQUFBLElBQ1I7QUFBQSxNQUNFLElBQU07QUFBQSxNQUNOLE1BQVEsRUFBRSxJQUFNLG9EQUFZLElBQU0sVUFBVTtBQUFBLE1BQzVDLFFBQVUsQ0FBQyxJQUFJLEVBQUU7QUFBQSxNQUNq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Q3pCO0FBRUFELFFBQU8sV0FBVyxNQUFNO0FBQ3RCLEVBQUFDLFFBQU07QUFBQSxJQUNKO0FBQUEsRUFDRjtBQUNGLEdBQUcsR0FBRzsiLAogICJuYW1lcyI6IFsid29ybGQiLCAic3lzdGVtIiwgInN5c3RlbSIsICJ3b3JsZCIsICJzeXN0ZW0iLCAiSXRlbVN0YWNrIiwgIkFjdGlvbkZvcm1EYXRhIiwgIk1vZGFsRm9ybURhdGEiLCAid29ybGQiLCAic3lzdGVtIiwgIkFjdGlvbkZvcm1EYXRhIiwgInRvdGFsIiwgIndvcmxkIiwgInEiLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIndvcmxkIiwgInN5c3RlbSIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIkFjdGlvbkZvcm1EYXRhIiwgIkl0ZW1TdGFjayIsICJwdXQiLCAid29ybGQiLCAid29ybGQiLCAid29ybGQiLCAidG90YWwiLCAid29ybGQiLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIiwgIndvcmxkIiwgInN5c3RlbSIsICJ0YXJnZXQiLCAiSXRlbVN0YWNrIiwgIkFjdGlvbkZvcm1EYXRhIiwgInN5c3RlbSIsICJNb2RhbEZvcm1EYXRhIiwgIndvcmxkIiwgIndvcmxkIiwgInN5c3RlbSIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiZ3kiLCAiSXRlbVN0YWNrIiwgInRvdGFsIiwgIndvcmxkIiwgInAiLCAiZGltIiwgIndvcmxkIiwgIkl0ZW1TdGFjayIsICJ3b3JsZCIsICJ0b3RhbCIsICJJdGVtU3RhY2siLCAiRU5DSF9SVSIsICJoIiwgIm1vdW50T2YiLCAid29ybGQiLCAidG9wU29saWQiLCAid29ybGQiLCAiaSIsICJ0b3BTb2xpZCIsICJtb3VudE9mIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIl0KfQo=
