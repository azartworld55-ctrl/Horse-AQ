// src/main.ts
import { world as world8, system as system5 } from "@minecraft/server";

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
import { system as system4 } from "@minecraft/server";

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
  lastPos: "hs:lastpos"
};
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
  "hs:sugar_cube": { heal: 3, bond: 0.5 }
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
import { system as system2, ItemStack as ItemStack2 } from "@minecraft/server";
import { ActionFormData as ActionFormData2, ModalFormData } from "@minecraft/server-ui";

// src/quests.ts
import { world as world2, system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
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
  }
];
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
  if (q.id === kind) {
    if (kind === "sell_breed") {
      if (data && q.breed === data) {
        q.prog = 1;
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
  saveQuest(player, q);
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
  player.playSound("random.levelup");
  player.onScreenDisplay.setActionBar(`\u{1F3C6} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u0441\u0434\u0430\u043D! \u041D\u0430\u0433\u0440\u0430\u0434\u0430: ${d.emeralds} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0438 \u043F\u043E\u0434\u0430\u0440\u043A\u0438.`);
  return true;
}
function openQuestMenu(player) {
  const q = getQuest(player);
  const form = new ActionFormData().title("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B \u043A\u043E\u043D\u044E\u0448\u043D\u0438");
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
        system.run(() => {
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
    system.run(() => {
      try {
        if (res.selection === 0) acceptRandomQuest(player);
      } catch {
      }
    });
  });
}

// src/ui.ts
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
    c.addItem(new ItemStack2(typeId, count));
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
  const downed = h.hasTag("hs_downed");
  const mode = h.getDynamicProperty(K.mode) ?? "free";
  const modeRu = mode === "follow" ? "\u0418\u0434\u0442\u0438 \u0441\u043B\u0435\u0434\u043E\u043C" : mode === "stay" ? "\u0416\u0434\u0430\u0442\u044C \u0437\u0434\u0435\u0441\u044C" : "\u041F\u0430\u0441\u0442\u0438\u0441\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E";
  const body = [
    `\xA7l\u{1F40E} ${entityName(h)}`,
    `\xA77\u041F\u043E\u0440\u043E\u0434\u0430: \xA7f${breedLabel(h)}${br && br.mythical ? " \u2728" : ""}`,
    `${trait.emoji} \u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440: \xA7f${trait.ru}`,
    `\u2764 \u0414\u043E\u0432\u0435\u0440\u0438\u0435: \xA7f${bondStars(lvl)} \xA77(${bond.toFixed(1)}/5)`,
    `\u{1F46A} \u0420\u043E\u0434\u0438\u0442\u0435\u043B\u0438: \xA7f${parents}`,
    `\u2764 \u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435: \xA7f${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}`,
    `\u26A1 \u0412\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u044C: \xA7f${Math.round(st)}%`,
    `\u{1F4A7} \u0416\u0430\u0436\u0434\u0430: \xA7f${Math.round(thirst)}%`,
    `\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: \xA7f${GAIT_NAMES[gait]} \xA77| \u041A\u043E\u043C\u0430\u043D\u0434\u0430: \xA7f${modeRu}`,
    `\u{1F3C6} \u041F\u0440\u043E\u043A\u0430\u0447\u043A\u0430: \xA7f\u0443\u0440. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10)`,
    `\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430: \xA7f${shoe ? `${shoe.name} (${getNum(h, K.shoeDura, shoe.durability)})` : "\u043D\u0435\u0442"}`,
    downed ? "\xA7c\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430! \u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C." : ""
  ].filter((l) => l.length > 0).join("\n");
  const form = new ActionFormData2().title("\u{1F4CB} \u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043B\u043E\u0448\u0430\u0434\u0438").body(body).button(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[gait]}`).button(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${modeRu}`).button("\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C").button("\u270F \u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C").button("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430\u0442\u044C (\u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u0432 \u0440\u0443\u043A\u0435)").button("\u{1F5D1} \u0421\u043D\u044F\u0442\u044C \u043F\u043E\u0434\u043A\u043E\u0432\u0443").button("\u{1F998} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B (\u0434\u043E\u0432\u0435\u0440\u0438\u0435 4+)").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system2.run(() => {
      try {
        if (sel === 0) {
          const ng = (gait + 1) % 4;
          setNum(h, K.gait, ng);
          player.playSound("random.click");
          player.onScreenDisplay.setActionBar(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[ng]}`);
        } else if (sel === 1) {
          const next = mode === "follow" ? "stay" : mode === "stay" ? "free" : "follow";
          h.setDynamicProperty(K.mode, next);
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
          const mf = new ModalFormData().title("\u270F \u0418\u043C\u044F \u043B\u043E\u0448\u0430\u0434\u0438").textField("\u0418\u043C\u044F", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0412\u0435\u0442\u0435\u0440", { defaultValue: entityName(h) }).submitButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C");
          mf.show(player).then((r) => {
            if (r.canceled) return;
            const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
            if (name.length > 0) {
              system2.run(() => {
                try {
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
            } catch {
            }
          } else {
            player.onScreenDisplay.setActionBar("\u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u043D\u0438\u0436\u0435 4 \u2014 \u043B\u043E\u0448\u0430\u0434\u044C \u043D\u0435 \u0441\u043B\u0443\u0448\u0430\u0435\u0442\u0441\u044F.");
          }
        }
      } catch {
      }
    });
  });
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
  new ActionFormData2().title("\u{1F4DC} \u0421\u0432\u0438\u0442\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439").body(body).button("OK").show(player).catch(() => void 0);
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
  ].map((id, i) => ({ label: `\u{1F95A} \u042F\u0439\u0446\u043E \u043F\u043E\u0440\u043E\u0434\u044B \xAB${BREEDS_RU[id] ?? id}\xBB \u2014 12 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432`, cost: 12, breed: id, count: i % 2 === 0 ? 14 : 12 })),
  { label: "\u{1F33E} \u041E\u0432\u0451\u0441 x4 \u2014 1 \u0438\u0437\u0443\u043C\u0440\u0443\u0434", cost: 1, item: "hs:oats", count: 4 },
  { label: "\u{1F340} \u041A\u043B\u0435\u0432\u0435\u0440 x2 \u2014 1 \u0438\u0437\u0443\u043C\u0440\u0443\u0434", cost: 1, item: "hs:clover", count: 2 },
  { label: "\u{1F955} \u0421\u043B\u0430\u0434\u043A\u0430\u044F \u043C\u043E\u0440\u043A\u043E\u0432\u044C x2 \u2014 2 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 2, item: "hs:sweet_carrot", count: 2 },
  { label: "\u{1F963} \u041E\u0432\u0441\u044F\u043D\u0430\u044F \u043C\u0435\u0448\u0430\u043D\u043A\u0430 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430", cost: 3, item: "hs:oat_mash", count: 1 }
];
function sellPrice(h) {
  const br = breedOfEntity(h.typeId);
  const base = br ? 10 + Math.round((br.health[0] + br.health[1]) / 8) : 8;
  return base + Math.round(bondOf(h)) * 2;
}
function openTraderMenu(player) {
  const form = new ActionFormData2().title("\u{1F9F3} \u0411\u0440\u043E\u0434\u044F\u0447\u0438\u0439 \u041A\u043E\u043D\u043E\u0432\u043E\u0434").body("\xA77\u041F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0438 \u043F\u0440\u043E\u0434\u0430\u0451\u0442 \u044F\u0439\u0446\u0430 \u043F\u043E\u0440\u043E\u0434, \u043A\u043E\u0440\u043C\u0430.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald") + "\n" + questSummary(player));
  for (const o of TRADER_OFFERS) form.button(o.label);
  form.button("\u{1F434} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0443\u044E \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C");
  form.button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system2.run(() => {
      try {
        if (sel < TRADER_OFFERS.length) {
          const o = TRADER_OFFERS[sel];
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
        } else if (sel === TRADER_OFFERS.length) {
          const horses = player.dimension.getEntities({ location: player.location, maxDistance: 8, families: ["horse"] }).filter((h2) => isTamed(h2) && !h2.hasTag("hs_downed"));
          const h = horses[0];
          if (!h) {
            player.onScreenDisplay.setActionBar("\u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438.");
            return;
          }
          const price = sellPrice(h);
          const name = entityName(h);
          const br = breedOfEntity(h.typeId);
          h.remove();
          giveItem(player, "minecraft:emerald", price);
          player.playSound("random.orb");
          player.onScreenDisplay.setActionBar(`\u{1F434} \u041F\u0440\u043E\u0434\u0430\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.`);
          questEvent(player, "sell_breed", br ? br.id : "");
        } else if (sel === TRADER_OFFERS.length + 1) {
          system2.run(() => openQuestMenu(player));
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
  const form = new ActionFormData2().title("\u{1F528} \u041C\u0430\u0441\u0442\u0435\u0440-\u0428\u043E\u0440\u043D\u0438\u043A").body("\xA77\u041F\u0440\u043E\u0434\u0430\u0451\u0442 \u043F\u043E\u0434\u043A\u043E\u0432\u044B, \u0441\u0451\u0434\u043B\u0430, \u0431\u0440\u043E\u043D\u044E \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald") + "\n" + questSummary(player));
  for (const o of FARRIER_OFFERS) form.button(o.label);
  form.button("\u{1F33E} \u0421\u0434\u0430\u0442\u044C 16 \u043E\u0432\u0441\u0430 \u2014 2 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430");
  form.button("\u{1F7EB} \u0421\u0434\u0430\u0442\u044C 8 \u043A\u043E\u0436\u0438 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430");
  form.button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system2.run(() => {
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
          system2.run(() => openQuestMenu(player));
        }
      } catch {
      }
    });
  });
}

// src/systems.ts
import { world as world6, system as system3 } from "@minecraft/server";

// src/structures.ts
import { world as world4, ItemStack as ItemStack3 } from "@minecraft/server";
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
          container.addItem(new ItemStack3(id, n));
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
        dim.spawnItem(new ItemStack3(id, n), { x: x + 0.5, y: y + 1.2, z: z + 0.5 });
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
  for (let i = 0; i < 3; i++) {
    const h = spawn(dim, `hs:${br.id}`, x + 2 + i * 3, y + 1, z + 3 + i % 2 * 3);
    if (h && i === 0) {
      try {
        h.nameTag = "\u0412\u043E\u0436\u0430\u043A";
      } catch {
      }
    }
    horses.push(h);
  }
  spawn(dim, `hs:${br.id}`, x + 5, y + 1, z + 7, true);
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
  const total = BUILDERS.reduce((s, b) => s + b.weight, 0);
  let r = Math.random() * total;
  for (const b of BUILDERS) {
    r -= b.weight;
    if (r <= 0) return b;
  }
  return BUILDERS[0];
}
function tickStructures() {
  const players = world4.getAllPlayers();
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
    last = world4.getDynamicProperty(STRUCT_CD) ?? 0;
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
    world4.setDynamicProperty(STRUCT_CD, Date.now());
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
import { world as world5, ItemStack as ItemStack4, BlockPermutation } from "@minecraft/server";
var CROPS = {
  "hs:oat_crop": { stages: 4 },
  "hs:clover_plant": { stages: 3 },
  "hs:sweet_carrot_crop": { stages: 4 }
};
function tickCrops() {
  for (const p of world5.getAllPlayers()) {
    const dim = p.dimension;
    const bx = Math.floor(p.location.x);
    const by = Math.floor(p.location.y);
    const bz = Math.floor(p.location.z);
    for (let dx = -10; dx <= 10; dx++) {
      for (let dz = -10; dz <= 10; dz++) {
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
var GRASS_DROP = {
  "minecraft:short_grass": 0.1,
  "minecraft:grass": 0.1,
  "minecraft:tall_grass": 0.2,
  "minecraft:fern": 0.1,
  "minecraft:large_fern": 0.2
};
function onBreakBlock(ev) {
  const b = ev.block;
  if (!b) return;
  const chance = GRASS_DROP[b.typeId];
  if (!chance) return;
  if (Math.random() > chance) return;
  try {
    b.dimension.spawnItem(new ItemStack4("hs:oat_seeds", 1), { x: b.location.x + 0.5, y: b.location.y + 0.3, z: b.location.z + 0.5 });
  } catch {
  }
}
function onInteractBlock(ev) {
  const p = ev.player;
  const b = ev.block;
  if (!p || !b || b.typeId !== "hs:hitching_post") return;
  try {
    const horses = b.dimension.getEntities({ location: b.location, maxDistance: 5, families: ["horse"] }).filter((h2) => isTamed(h2) && !isRidden(h2));
    const h = horses[0];
    if (!h) {
      p.onScreenDisplay.setActionBar("\u{1F434} \u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0434\u043B\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u0438.");
      return;
    }
    h.setDynamicProperty(K.mode, "stay");
    h.setDynamicProperty(K.tether, `${b.location.x},${b.location.y + 1},${b.location.z}`);
    h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
    p.playSound("mob.horse.leather");
    p.onScreenDisplay.setActionBar(`\u{1F434} ${entityName(h)} \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430 \u043A \u043F\u0435\u0440\u0435\u043A\u043B\u0430\u0434\u0438\u043D\u0435.`);
  } catch {
  }
}

// src/systems.ts
var GAIT_DRAIN = [0, 0.5, 0.9, 1.5];
function mountOf(p) {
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
    const t = world6.getTimeOfDay ? world6.getTimeOfDay() : 0;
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
  for (const p of world6.getAllPlayers()) {
    const h = mountOf(p);
    if (!h || !isHorseEntity(h)) continue;
    assignTrait(h);
    let gait = Math.max(0, Math.min(3, Math.round(getNum(h, K.gait, 1))));
    let st = getNum(h, K.stamina, 100);
    const trait = traitOf(h).id;
    const moving = speedHorizontal(h) > 0.08;
    const br = breedOfEntity(h.typeId);
    if (moving && gait > 0) {
      let drain = GAIT_DRAIN[gait];
      if (trait === "fast") drain *= 1.2;
      if (trait === "calm") drain *= 0.9;
      if (br && br.perk === "tolt" && gait === 1) drain *= 0.6;
      st -= drain;
    } else {
      st += 1.6 * (br && br.perk === "mountain" ? 1.2 : 1);
    }
    st = Math.max(0, Math.min(100, st));
    setNum(h, K.stamina, st);
    if (st <= 0) gait = 0;
    applyHorseEffects(h, gait, st);
    treadPerks(h, p);
    applySaddleAndLamp(h, p, br);
    try {
      p.onScreenDisplay.setActionBar(`\u{1F40E} ${GAIT_NAMES[gait]}  \xA7f${bar(st, 100, 8)} \xA77\u0412\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u044C`);
    } catch {
    }
  }
}
function tickLasso() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world6.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_lassoed"] });
    } catch {
      list = [];
    }
    for (const e of list) {
      const pid = e.getDynamicProperty(K.lassoBy);
      const p = pid ? world6.getAllPlayers().find((pl) => pl.id === pid) : void 0;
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
    const dim = world6.getDimension(dimName);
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
        for (const p of world6.getAllPlayers()) {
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
  for (const p of world6.getAllPlayers()) {
    const dim = p.dimension;
    for (const zt of ZOMBIE_TYPES) {
      let zombies = [];
      try {
        zombies = dim.getEntities({ location: p.location, maxDistance: 26, type: zt });
      } catch {
        continue;
      }
      for (const z of zombies) {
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
}
function scanBlock(dim, loc, ids, radius) {
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dy = 0; dy <= 2; dy++) {
        try {
          const b = dim.getBlock({ x: Math.floor(loc.x + dx), y: Math.floor(loc.y + dy), z: Math.floor(loc.z + dz) });
          if (b && ids.includes(b.typeId)) return true;
        } catch {
        }
      }
    }
  }
  return false;
}
function tickCare() {
  for (const p of world6.getAllPlayers()) {
    const dim = p.dimension;
    const horses = nearbyHorses(dim, p.location, 36);
    for (const h of horses) {
      if (isBaby(h)) continue;
      assignTrait(h);
      const br = breedOfEntity(h.typeId);
      let thirst = getNum(h, K.thirst, 100);
      const nearWater = scanBlock(dim, h.location, ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 3);
      if (nearWater) thirst = Math.min(100, thirst + 25);
      else thirst = Math.max(0, thirst - 2);
      setNum(h, K.thirst, thirst);
      if (thirst < 20) {
        try {
          h.addEffect("slowness", 80, { amplifier: 0, showParticles: false });
        } catch {
        }
      }
      if (scanBlock(dim, h.location, ["hs:feed_trough"], 3)) {
        try {
          const hp = h.getComponent("minecraft:health");
          if (hp && hp.currentValue < hp.effectiveMax) hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + 2));
          setNum(h, K.stamina, Math.min(100, getNum(h, K.stamina, 100) + 10));
        } catch {
        }
      }
      if (scanBlock(dim, h.location, ["hs:salt_lick"], 4)) {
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
      const mode = h.getDynamicProperty(K.mode);
      if (mode === "follow" && isTamed(h)) {
        const ownerId = h.getDynamicProperty(K.owner);
        const owner = ownerId ? world6.getAllPlayers().find((pl) => pl.id === ownerId) : void 0;
        if (owner && owner.dimension.id === h.dimension.id) {
          const dx = owner.location.x - h.location.x;
          const dz = owner.location.z - h.location.z;
          const d = Math.sqrt(dx * dx + dz * dz);
          if (d > 4 && d < 40) {
            try {
              h.teleport({ x: h.location.x + dx / d * 0.8, y: owner.location.y > h.location.y + 1 ? owner.location.y : h.location.y, z: h.location.z + dz / d * 0.8 });
            } catch {
            }
          }
        }
      }
      if (h.dimension.id === p.dimension.id) {
      }
      void br;
    }
    for (const h of nearbyHorses(dim, p.location, 20)) {
      const pullId = h.getDynamicProperty("hs:pull");
      if (!pullId) continue;
      let carts = [];
      try {
        carts = dim.getEntities({ location: h.location, maxDistance: 8, families: ["hs_utility"] });
      } catch {
        continue;
      }
      const cart = carts.find((c) => c.id === pullId);
      if (!cart) continue;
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
function trySpawnHerd() {
  for (const p of world6.getAllPlayers()) {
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
    for (let i = 0; i < count; i++) {
      try {
        const e = dim.spawnEntity(`hs:${br.id}`, { x: x + (Math.random() - 0.5) * 5, y, z: z + (Math.random() - 0.5) * 5 });
        assignTrait(e);
        if (i === 0) {
          try {
            e.nameTag = "\u0412\u043E\u0436\u0430\u043A";
          } catch {
          }
        }
      } catch {
      }
    }
    if (Math.random() < 0.6) {
      try {
        dim.spawnEntity(`hs:${br.id}`, { x, y, z });
      } catch {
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
  for (const p of world6.getAllPlayers()) {
    for (const h of nearbyHorses(p.dimension, p.location, 40)) {
      if (h.hasTag("hs_downed") || isBaby(h)) continue;
      const mode = h.getDynamicProperty(K.mode);
      if (mode !== "follow" || !isTamed(h)) continue;
      if (mountOf(p) && mountOf(p).id === h.id) continue;
      const ownerId = h.getDynamicProperty(K.owner);
      if (ownerId !== p.id) continue;
      const dx = p.location.x - h.location.x;
      const dz = p.location.z - h.location.z;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > 5 && d < 40) {
        try {
          h.teleport({ x: h.location.x + dx / d * 0.7, y: p.location.y > h.location.y + 1.2 ? p.location.y : h.location.y, z: h.location.z + dz / d * 0.7 });
        } catch {
        }
      }
    }
  }
}
function tickShoes() {
  for (const p of world6.getAllPlayers()) {
    const h = mountOf(p);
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
  system3.runInterval(() => {
    try {
      tickRiders();
    } catch {
    }
  }, 10);
  system3.runInterval(() => {
    try {
      tickLasso();
      tickDowned();
      tickFollow();
      tickShoes();
    } catch {
    }
  }, 10);
  system3.runInterval(() => {
    try {
      tickZombies();
    } catch {
    }
  }, 20);
  system3.runInterval(() => {
    try {
      tickCare();
      trySpawnHerd();
    } catch {
    }
  }, 100);
  system3.runInterval(() => {
    try {
      tickQuests();
    } catch {
    }
  }, 20);
  system3.runInterval(() => {
    try {
      tickCrops();
    } catch {
    }
  }, 100);
  system3.runInterval(() => {
    try {
      tickStructures();
    } catch {
    }
  }, 200);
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
var BREEDING_FOODS = /* @__PURE__ */ new Set(["hs:oat_mash", "minecraft:golden_carrot", "hs:sugar_cube", "hs:sweet_carrot"]);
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
      assignTrait(baby);
      player.playSound("mob.horse.breath");
      player.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.3, z: loc.z });
      player.onScreenDisplay.setActionBar(`\u{1F434} \u0420\u043E\u0434\u0438\u043B\u0441\u044F \u0436\u0435\u0440\u0435\u0431\u0451\u043D\u043E\u043A: ${breedLabel(baby)}!`);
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
  const food = FOODS[id];
  if (!food) return false;
  if (tryBreed(player, h, id)) {
    consumeHeld(player, itemStack);
    return true;
  }
  try {
    const hp = h.getComponent("minecraft:health");
    if (hp && hp.currentValue < hp.effectiveMax) hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + food.heal));
    setNum(h, K.stamina, Math.min(100, getNum(h, K.stamina, 100) + 15));
    setNum(h, K.thirst, Math.min(100, getNum(h, K.thirst, 100) + 6));
    if (isBaby(h)) {
      setNum(h, K.foalFed, getNum(h, K.foalFed, 0) + 1);
    }
    h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
    player.playSound("mob.horse.eat");
    consumeHeld(player, itemStack);
    if (isTamed(h)) {
      const fav = favoriteOf(h);
      const oldLevel = bondLevel(h);
      const gain = fav === id ? food.bond * 2 : food.bond;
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
      if (!player.isSneaking) system4.run(() => openTraderMenu(player));
      return;
    }
    if (target.typeId === "hs:farrier") {
      if (!player.isSneaking) system4.run(() => openFarrierMenu(player));
      return;
    }
    if (!isHorseEntity(target)) return;
    assignTrait(target);
    if (player.isSneaking) {
      system4.run(() => openHorseMenu(player, target));
      return;
    }
    const held = ev.itemStack;
    if (held) {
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
      player.onScreenDisplay.setActionBar(`\u{1F6DE} ${entityName(cart)} \u043F\u0440\u0438\u0446\u0435\u043F\u043B\u0435\u043D\u0430 \u043A \u043B\u043E\u0448\u0430\u0434\u0438.`);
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
      system4.run(() => showScroll(player));
      return;
    }
    if (id === "hs:contract_book") {
      system4.run(() => openQuestMenu(player));
      return;
    }
    if (id === "hs:saddle_lamp") {
      const near = player.dimension.getEntities({ location: player.location, maxDistance: 8, families: ["horse"] }).find((e) => isTamed(e));
      if (near) {
        near.setDynamicProperty(K.lamp, true);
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
  } catch {
  }
}

// src/main.ts
var PREFIX = "hs";
system5.runTimeout(() => {
  world8.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.1 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
}, 40);
startSystems();
world8.afterEvents.itemUse.subscribe((ev) => {
  try {
    onItemUse(ev);
  } catch {
  }
});
world8.afterEvents.playerInteractWithEntity.subscribe((ev) => {
  try {
    onInteractEntity(ev);
  } catch {
  }
});
world8.afterEvents.entityHurt.subscribe((ev) => {
  try {
    onHurt(ev);
  } catch {
  }
});
world8.afterEvents.entityDie.subscribe((ev) => {
  try {
    onDie(ev);
  } catch {
  }
});
world8.afterEvents.playerBreakBlock.subscribe((ev) => {
  try {
    onBreakBlock(ev);
  } catch {
  }
});
world8.afterEvents.playerInteractWithBlock.subscribe((ev) => {
  try {
    onInteractBlock(ev);
  } catch {
  }
});
system5.afterEvents.scriptEventReceive.subscribe(
  (event) => {
    if (event.id === `${PREFIX}:list`) {
      const list = BREEDS.map((b) => `${b.id} (${b.name.ru})${b.mythical ? " \u2728" : ""}`).join(", ");
      world8.sendMessage(`\xA76[${PREFIX}] \xA7r${list}`);
      return;
    }
    if (event.id === `${PREFIX}:breed`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const breed = getBreed(event.message.trim());
      if (!breed) {
        world8.sendMessage(`\xA7c[${PREFIX}] \u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043E\u0440\u043E\u0434\u044B: ${event.message}`);
        return;
      }
      const loc = player.location;
      player.dimension.spawnEntity(`hs:${breed.id}`, { x: loc.x + 2, y: loc.y, z: loc.z });
      world8.sendMessage(`\xA7a[${PREFIX}] \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043F\u043E\u0440\u043E\u0434\u0430: ${breed.name.ru}`);
      return;
    }
    if (event.id === `${PREFIX}:npc`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const npc = event.message.trim() === "farrier" ? "hs:farrier" : "hs:trader";
      const loc = player.location;
      player.dimension.spawnEntity(npc, { x: loc.x + 2, y: loc.y, z: loc.z });
      world8.sendMessage(`\xA7a[${PREFIX}] NPC \u043F\u0440\u0438\u0437\u0432\u0430\u043D: ${npc}`);
      return;
    }
    if (event.id === `${PREFIX}:help`) {
      world8.sendMessage("\xA76[hs] \xA7r/horse \u2014 \u043D\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u0430, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 /scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:struct, hs:help");
    }
    if (event.id === `${PREFIX}:struct`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const loc = player.location;
      try {
        world8.setDynamicProperty("hs:struct_cd", 0);
      } catch {
      }
      world8.sendMessage(`\xA76[hs] \xA7r\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0440\u044F\u0434\u043E\u043C \u0441 (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})...`);
    }
  },
  { namespaces: [PREFIX] }
);
system5.runTimeout(() => {
  world8.sendMessage("\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B.");
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvc3lzdGVtcy50cyIsICIuLi8uLi8uLi9zcmMvc3RydWN0dXJlcy50cyIsICIuLi8uLi8uLi9zcmMvd29ybGQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEJSRUVEUywgTVlUSElDQUxfQlJFRURTLCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb25JdGVtVXNlLCBvbkludGVyYWN0RW50aXR5IH0gZnJvbSBcIi4vaXRlbXNcIjtcbmltcG9ydCB7IHN0YXJ0U3lzdGVtcywgb25EaWUsIG9uSHVydCB9IGZyb20gXCIuL3N5c3RlbXNcIjtcbmltcG9ydCB7IG9uQnJlYWtCbG9jaywgb25JbnRlcmFjdEJsb2NrIH0gZnJvbSBcIi4vd29ybGRcIjtcblxuY29uc3QgUFJFRklYID0gXCJoc1wiO1xuXG5zeXN0ZW0ucnVuVGltZW91dCgoKSA9PiB7XG4gIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDNDXHUwNDNFXHUwNDM0IHYxLjEgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNELiBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQ6ICR7QlJFRURTLmxlbmd0aH0gKFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NTogJHtNWVRISUNBTF9CUkVFRFMubGVuZ3RofSkuYCk7XG59LCA0MCk7XG5cbnN0YXJ0U3lzdGVtcygpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5pdGVtVXNlLnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uSXRlbVVzZShldik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59KTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoRW50aXR5LnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uSW50ZXJhY3RFbnRpdHkoZXYpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLmVudGl0eUh1cnQuc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gIHRyeSB7XG4gICAgb25IdXJ0KGV2KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn0pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlEaWUuc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gIHRyeSB7XG4gICAgb25EaWUoZXYpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckJyZWFrQmxvY2suc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gIHRyeSB7XG4gICAgb25CcmVha0Jsb2NrKGV2KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn0pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5wbGF5ZXJJbnRlcmFjdFdpdGhCbG9jay5zdWJzY3JpYmUoKGV2OiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBvbkludGVyYWN0QmxvY2soZXYpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufSk7XG5cbnN5c3RlbS5hZnRlckV2ZW50cy5zY3JpcHRFdmVudFJlY2VpdmUuc3Vic2NyaWJlKFxuICAoZXZlbnQ6IGFueSkgPT4ge1xuICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpsaXN0YCkge1xuICAgICAgY29uc3QgbGlzdCA9IEJSRUVEUy5tYXAoKGIpID0+IGAke2IuaWR9ICgke2IubmFtZS5ydX0pJHtiLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWApLmpvaW4oXCIsIFwiKTtcbiAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2WyR7UFJFRklYfV0gXHUwMEE3ciR7bGlzdH1gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmJyZWVkYCkge1xuICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgIGNvbnN0IGJyZWVkID0gZ2V0QnJlZWQoZXZlbnQubWVzc2FnZS50cmltKCkpO1xuICAgICAgaWYgKCFicmVlZCkge1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Y1ske1BSRUZJWH1dIFx1MDQxRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCOiAke2V2ZW50Lm1lc3NhZ2V9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7YnJlZWQuaWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdhWyR7UFJFRklYfV0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHticmVlZC5uYW1lLnJ1fWApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06bnBjYCkge1xuICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgIGNvbnN0IG5wYyA9IGV2ZW50Lm1lc3NhZ2UudHJpbSgpID09PSBcImZhcnJpZXJcIiA/IFwiaHM6ZmFycmllclwiIDogXCJoczp0cmFkZXJcIjtcbiAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkobnBjLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBOUEMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEOiAke25wY31gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmhlbHBgKSB7XG4gICAgICB3b3JsZC5zZW5kTWVzc2FnZShcIlx1MDBBNzZbaHNdIFx1MDBBN3IvaG9yc2UgXHUyMDE0IFx1MDQzRFx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzAsIFx1MDQzOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSAvc2NyaXB0ZXZlbnQgaHM6bGlzdCwgaHM6YnJlZWQgPGlkPiwgaHM6bnBjIHRyYWRlcnxmYXJyaWVyLCBoczpzdHJ1Y3QsIGhzOmhlbHBcIik7XG4gICAgfVxuICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpzdHJ1Y3RgKSB7XG4gICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgdHJ5IHtcbiAgICAgICAgKHdvcmxkIGFzIGFueSkuc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6c3RydWN0X2NkXCIsIDApO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbaHNdIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0MzhcdTA0NDFcdTA0M0EgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzggXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQ0MSAoJHtNYXRoLmZsb29yKGxvYy54KX0sICR7TWF0aC5mbG9vcihsb2MueSl9LCAke01hdGguZmxvb3IobG9jLnopfSkuLi5gKTtcbiAgICB9XG4gIH0sXG4gIHsgbmFtZXNwYWNlczogW1BSRUZJWF0gfSxcbik7XG5cbnN5c3RlbS5ydW5UaW1lb3V0KCgpID0+IHtcbiAgd29ybGQuc2VuZE1lc3NhZ2UoXCJcdTAwQTc3W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDM4IFx1MDQzRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MjAxNCBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0M0VcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyLiBcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MCwgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0MiBcdTA0M0NcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzIsIFx1MDQyMFx1MDQzRVx1MDQzMyBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0NTFcdTA0NDIgXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDQ1IFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFx1MDQzRVx1MDQzMi4gXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQzOCBcdTA0MjhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0EgXHUwNDM0XHUwNDMwXHUwNDRFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0Qi5cIik7XG59LCAxMDApO1xuIiwgIntcbiAgXCJicmVlZHNcIjogW1xuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcmFiaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBcmFiaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMiwgMjZdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45XSxcbiAgICAgIFwic2NhbGVcIjogMC45NixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC43LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJhcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwibWFuZXV2ZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMS4yLCBcInZhbFwiOiAwLjk1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJha2hhbF90ZWtlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQ1XHUwNDMwXHUwNDNCXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBa2hhbC1UZWtlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMCwgMjRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wMixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC40NSxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3VnYXJfY3ViZVwiLFxuICAgICAgXCJwZXJrXCI6IFwic2hpbW1lclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDQsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS45IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJmcmllc2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyNFx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiRnJpZXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzMwLCAzNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC41NSwgMC43NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDgsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzQsIDZdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOnN3ZWV0X2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZGFya19yZXNpc3RcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMTIsIFwidmFsXCI6IDAuNDIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInNoaXJlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsIFwiZW5cIjogXCJTaGlyZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDYsIDUyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTEsIDAuMTVdLFxuICAgICAgXCJqdW1wXCI6IFswLjQsIDAuNTJdLFxuICAgICAgXCJzY2FsZVwiOiAxLjI0LFxuICAgICAgXCJzbG90c1wiOiAyNyxcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJicmVhZFwiLFxuICAgICAgXCJwZXJrXCI6IFwicmFtXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDIsIFwic2F0XCI6IDAuOTUsIFwidmFsXCI6IDAuNjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImNseWRlc2RhbGVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NDFcdTA0MzRcdTA0MzVcdTA0MzlcdTA0M0JcIiwgXCJlblwiOiBcIkNseWRlc2RhbGVcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzQwLCA0NF0sXG4gICAgICBcInNwZWVkXCI6IFswLjEzLCAwLjE3XSxcbiAgICAgIFwianVtcFwiOiBbMC40MiwgMC41NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMTgsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAxLjM1LCBcInZhbFwiOiAxLjI1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJtdXN0YW5nXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIFwiZW5cIjogXCJNdXN0YW5nXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNywgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC43NSxcbiAgICAgIFwidGFtZVwiOiBbNSwgOF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6b2F0X3NoZWFmXCIsXG4gICAgICBcInBlcmtcIjogXCJwbGFpbnNcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAwLjY1LCBcInZhbFwiOiAxLjA1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcHBhbG9vc2FcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgXCJlblwiOiBcIkFwcGFsb29zYVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjQsIDI4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjUsIDAuMzFdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuOTVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzIsIDRdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImNhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYWdpbGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjoge1xuICAgICAgICBcImh1ZVwiOiAwLjA4LFxuICAgICAgICBcInNhdFwiOiAwLjIyLFxuICAgICAgICBcInZhbFwiOiAyLjYsXG4gICAgICAgIFwicGF0dGVyblwiOiBcInNwb3RzXCIsXG4gICAgICAgIFwiZGVuc2l0eVwiOiAwLjE2LFxuICAgICAgICBcInNwb3RcIjogeyBcImh1ZVwiOiAwLjA3LCBcInNhdFwiOiAwLjQsIFwidmFsXCI6IDAuMjggfVxuICAgICAgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFuZGFsdXNpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFuZGFsdXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA0LFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfbWFzaFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYnJhdmVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDcsIFwidmFsXCI6IDEuNywgXCJwYXR0ZXJuXCI6IFwiZGFwcGxlXCIsIFwiZGVuc2l0eVwiOiAwLjM0IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpY2VsYW5kaWNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkljZWxhbmRpY1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjRdLFxuICAgICAgXCJqdW1wXCI6IFswLjUsIDAuNjVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjksXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjQsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOmNsb3ZlclwiLFxuICAgICAgXCJwZXJrXCI6IFwidG9sdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuOSwgXCJ2YWxcIjogMS43NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaGFmbGluZ2VyXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsIFwiZW5cIjogXCJIYWZsaW5nZXJcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjE4LCAwLjIyXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMC45MixcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwic3VnYXJcIixcbiAgICAgIFwicGVya1wiOiBcIm1vdW50YWluXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDA1LCBcInNhdFwiOiAxLjYsIFwidmFsXCI6IDEuMzUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInVuaWNvcm5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcIiwgXCJlblwiOiBcIlVuaWNvcm5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCAzOF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC43NSwgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiaGVhbF9yaWRlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjAzLCBcInZhbFwiOiAzLjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBlZ2FzdXNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcIiwgXCJlblwiOiBcIlBlZ2FzdXNcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI4LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC44NSwgMS4wNV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZ2xpZGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wOCwgXCJ2YWxcIjogMi40IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpbmZlcm5hbFwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcIiwgXCJlblwiOiBcIkluZmVybmFsIFN0ZWVkXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszNCwgNDBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAwLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiZmlyZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMywgXCJzYXRcIjogMS40LCBcInZhbFwiOiAwLjU1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJwaGFudG9tX3N0ZWVkXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcImVuXCI6IFwiTW9vbmxpdCBQaGFudG9tXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNiwgMC4zMl0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuOSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwibmlnaHRcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuNiwgXCJzYXRcIjogMC41LCBcInZhbFwiOiAxLjMgfVxuICAgIH1cbiAgXVxufVxuIiwgImltcG9ydCBkYXRhIGZyb20gXCIuL2JyZWVkcy5qc29uXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJlZWQge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiB7IHJ1OiBzdHJpbmc7IGVuOiBzdHJpbmcgfTtcbiAgaGVhbHRoOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzcGVlZDogW251bWJlciwgbnVtYmVyXTtcbiAganVtcDogW251bWJlciwgbnVtYmVyXTtcbiAgc2NhbGU6IG51bWJlcjtcbiAgc2xvdHM6IG51bWJlcjtcbiAgd2F0ZXI6IG51bWJlcjtcbiAgdGFtZTogW251bWJlciwgbnVtYmVyXTtcbiAgZmF2b3JpdGU6IHN0cmluZztcbiAgcGVyazogc3RyaW5nO1xuICBteXRoaWNhbDogYm9vbGVhbjtcbiAgY29hdDogUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG59XG5cbmV4cG9ydCBjb25zdCBOQU1FU1BBQ0UgPSBcImhzXCI7XG5cbmV4cG9ydCBjb25zdCBCUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBkYXRhLmJyZWVkcyBhcyB1bmtub3duIGFzIEJyZWVkW107XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZEVudGl0eUlkKGJyZWVkOiBCcmVlZCk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtOQU1FU1BBQ0V9OiR7YnJlZWQuaWR9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJyZWVkKGlkOiBzdHJpbmcpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRPZkVudGl0eSh0eXBlSWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgaWYgKCF0eXBlSWQuc3RhcnRzV2l0aChgJHtOQU1FU1BBQ0V9OmApKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gZ2V0QnJlZWQodHlwZUlkLnNsaWNlKE5BTUVTUEFDRS5sZW5ndGggKyAxKSk7XG59XG5cbmV4cG9ydCBjb25zdCBNWVRISUNBTF9CUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBCUkVFRFMuZmlsdGVyKChiKSA9PiBiLm15dGhpY2FsKTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuSG9yc2VNZW51LCBvcGVuVHJhZGVyTWVudSwgb3BlbkZhcnJpZXJNZW51LCBzaG93U2Nyb2xsIH0gZnJvbSBcIi4vdWlcIjtcbmltcG9ydCB7IHNob3dCb25kQ2hhbmdlIH0gZnJvbSBcIi4vc3lzdGVtc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RFdmVudCB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuXG5jb25zdCBCUkVFRElOR19GT09EUyA9IG5ldyBTZXQoW1wiaHM6b2F0X21hc2hcIiwgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCBcImhzOnN1Z2FyX2N1YmVcIiwgXCJoczpzd2VldF9jYXJyb3RcIl0pO1xuXG5mdW5jdGlvbiBjb25zdW1lSGVsZChwbGF5ZXI6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICBjb25zdCBjdXIgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICBpZiAoY3VyICYmIGN1ci50eXBlSWQgPT09IGl0ZW1TdGFjay50eXBlSWQpIHtcbiAgICAgIGlmIChjdXIuYW1vdW50ID4gMSkge1xuICAgICAgICBjdXIuYW1vdW50IC09IDE7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgY3VyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGZhdm9yaXRlT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKGJyKSByZXR1cm4gYnIuZmF2b3JpdGU7XG4gIHJldHVybiBTLkJSRUVEX0ZPT0RbaC50eXBlSWRdID8/IFwibWluZWNyYWZ0OmFwcGxlXCI7XG59XG5cbmZ1bmN0aW9uIHRyeUJyZWVkKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGlmICghQlJFRURJTkdfRk9PRFMuaGFzKGl0ZW1JZCkpIHJldHVybiBmYWxzZTtcbiAgaWYgKFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG90aGVyID0gcGxheWVyLmRpbWVuc2lvblxuICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgaWYgKGUuaWQgPT09IGguaWQgfHwgUy5pc0JhYnkoZSkgfHwgIVMuaXNUYW1lZChlKSB8fCBlLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDptdWxlXCIgfHwgZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRvbmtleVwiKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCB0ID0gUy5nZXROdW0oZSwgXCJoczpicmVkX3JlYWR5XCIsIDApO1xuICAgICAgcmV0dXJuIG5vdyAtIHQgPCAyMDAwMCAmJiBub3cgLSB0ID4gMTAwMDtcbiAgICB9KTtcbiAgaWYgKG90aGVyKSB7XG4gICAgLy8gdmFuaWxsYS1zdHlsZSA1MC81MCBicmVlZCBpbmhlcml0YW5jZSB3aXRob3V0IGh5YnJpZHNcbiAgICBjb25zdCBhID0gYnJlZWRPZkVudGl0eShvdGhlci50eXBlSWQpO1xuICAgIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBsZXQgY2hpbGRUeXBlID0gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICBpZiAoYSB8fCBiKSB7XG4gICAgICBjb25zdCBwaWNrID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IGEgPz8gYiA6IGIgPz8gYTtcbiAgICAgIGlmIChwaWNrKSBjaGlsZFR5cGUgPSBgaHM6JHtwaWNrLmlkfWA7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHtcbiAgICAgIHg6IChoLmxvY2F0aW9uLnggKyBvdGhlci5sb2NhdGlvbi54KSAvIDIsXG4gICAgICB5OiBNYXRoLm1heChoLmxvY2F0aW9uLnksIG90aGVyLmxvY2F0aW9uLnkpLFxuICAgICAgejogKGgubG9jYXRpb24ueiArIG90aGVyLmxvY2F0aW9uLnopIC8gMixcbiAgICB9O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiYWJ5ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShjaGlsZFR5cGUsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBiYWJ5LnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzLCBgJHtTLmVudGl0eU5hbWUob3RoZXIpfSAoJHtTLmJyZWVkTGFiZWwob3RoZXIpfSkgKyAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSlgKTtcbiAgICAgIFMuYXNzaWduVHJhaXQoYmFieSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmJyZWF0aFwiKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0E6ICR7Uy5icmVlZExhYmVsKGJhYnkpfSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBvdGhlci5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIHVuZGVmaW5lZCk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIHVuZGVmaW5lZCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIERhdGUubm93KCkpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REM5RSBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzQSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0NDMgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0NDJcdTA0MzBcdTA0M0EgXHUwNDM2XHUwNDM1IFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiKTtcbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBmZWVkSG9yc2UocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgaWQgPSBpdGVtU3RhY2sudHlwZUlkO1xuICBjb25zdCBkb3duZWQgPSBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKTtcbiAgaWYgKGRvd25lZCkge1xuICAgIGlmICghUy5GT09EU1tpZF0gJiYgaWQgIT09IFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiKSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MkI1MCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDM1XHUwNDUxIFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQzOSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDRCXHUwNDNDIFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQyFcIik7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhwOiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgICBpZiAoaHApIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1heCgxLCBocC5lZmZlY3RpdmVNYXggLyAyKSk7XG4gICAgICBoLnJlbW92ZVRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5kb3duZWQsIHVuZGVmaW5lZCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHVuZGVmaW5lZCk7XG4gICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk2ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzAhIFx1MDQxNlx1MDQzOFx1MDQzN1x1MDQzRFx1MDQzOCBcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDNEXHUwNDMwXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDNEXHUwNDQzLmApO1xuICAgICAgcXVlc3RFdmVudChwbGF5ZXIsIFwic2F2ZVwiKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICAvLyBjdXJlIHpvbWJpZSBob3JzZVxuICBpZiAoaC50eXBlSWQgPT09IFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiICYmIChpZCA9PT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIgfHwgaWQgPT09IFwiaHM6b2F0X21hc2hcIikpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgb3JpZyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIm1pbmVjcmFmdDpob3JzZVwiO1xuICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgIGNvbnN0IG5hbWVUYWcgPSBoLm5hbWVUYWc7XG4gICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICBjb25zdCBjdXJlZCA9IGguZGltZW5zaW9uLnNwYXduRW50aXR5KG9yaWcsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBjdXJlZC50cmlnZ2VyRXZlbnQoXCJoczpzcGF3bl90YW1lX2FkdWx0XCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgUy5tYXJrVGFtZWQoY3VyZWQpO1xuICAgICAgY3VyZWQuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICBTLnNldE51bShjdXJlZCwgUy5LLnRydXN0LCB0cnVzdCk7XG4gICAgICBpZiAobmFtZVRhZykgY3VyZWQubmFtZVRhZyA9IG5hbWVUYWc7XG4gICAgICBoLnJlbW92ZSgpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4yLCB6OiBsb2MueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzhcdTA0NDFcdTA0NDZcdTA0MzVcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7Uy5icmVlZExhYmVsKGN1cmVkKX0hYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgY29uc3QgZm9vZCA9IFMuRk9PRFNbaWRdO1xuICBpZiAoIWZvb2QpIHJldHVybiBmYWxzZTtcbiAgLy8gYnJlZWRpbmcgKHRhbWVkIGFkdWx0cylcbiAgaWYgKHRyeUJyZWVkKHBsYXllciwgaCwgaWQpKSB7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyBmb29kLmhlYWwpKTtcbiAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDE1KSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApICsgNikpO1xuICAgIGlmIChTLmlzQmFieShoKSkge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmZvYWxGZWQsIFMuZ2V0TnVtKGgsIFMuSy5mb2FsRmVkLCAwKSArIDEpO1xuICAgIH1cbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmVhdFwiKTtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgaWYgKFMuaXNUYW1lZChoKSkge1xuICAgICAgY29uc3QgZmF2ID0gZmF2b3JpdGVPZihoKTtcbiAgICAgIGNvbnN0IG9sZExldmVsID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICBjb25zdCBnYWluID0gZmF2ID09PSBpZCA/IGZvb2QuYm9uZCAqIDIgOiBmb29kLmJvbmQ7XG4gICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgZ2FpbikpO1xuICAgICAgaWYgKCFoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICBzaG93Qm9uZENoYW5nZShwbGF5ZXIsIGgsIG9sZExldmVsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig0LjksIFMuYm9uZE9mKGgpICsgZm9vZC5ib25kICogKGZhdm9yaXRlT2YoaCkgPT09IGlkID8gMiA6IDEpICogMC42KSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5icmVlZExhYmVsKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQzNTogJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9IChcdTA0NDFcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDRDKWApO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkludGVyYWN0RW50aXR5KGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVyID0gZXYucGxheWVyO1xuICBjb25zdCB0YXJnZXQgPSBldi50YXJnZXQ7XG4gIGlmICghcGxheWVyIHx8ICF0YXJnZXQpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczp0cmFkZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6ZmFycmllclwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5GYXJyaWVyTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFTLmlzSG9yc2VFbnRpdHkodGFyZ2V0KSkgcmV0dXJuO1xuICAgIFMuYXNzaWduVHJhaXQodGFyZ2V0KTtcbiAgICBpZiAocGxheWVyLmlzU25lYWtpbmcpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIHRhcmdldCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBoZWxkID0gZXYuaXRlbVN0YWNrO1xuICAgIGlmIChoZWxkKSB7XG4gICAgICBmZWVkSG9yc2UocGxheWVyLCB0YXJnZXQsIGhlbGQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcmVsZWFzZUxhc3NvKHBsYXllcjogYW55KTogYm9vbGVhbiB7XG4gIGxldCByZWxlYXNlZCA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbGFzc29lZFwiXSB9KTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5KSA9PT0gcGxheWVyLmlkKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHVuZGVmaW5lZCk7XG4gICAgICAgIHJlbGVhc2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChyZWxlYXNlZCkge1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0UuXCIpO1xuICB9XG4gIHJldHVybiByZWxlYXNlZDtcbn1cblxuZnVuY3Rpb24gdXNlTGFzc28ocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgaWYgKHJlbGVhc2VMYXNzbyhwbGF5ZXIpKSByZXR1cm47XG4gIGxldCBoaXRzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhpdHMgPSBwbGF5ZXIuZ2V0RW50aXRpZXNGcm9tVmlld0RpcmVjdGlvbih7IG1heERpc3RhbmNlOiAxNCB9KTtcbiAgfSBjYXRjaCB7XG4gICAgaGl0cyA9IFtdO1xuICB9XG4gIGZvciAoY29uc3QgaGl0IG9mIGhpdHMpIHtcbiAgICBjb25zdCBlID0gaGl0LmVudGl0eTtcbiAgICBpZiAoIWUgfHwgUy5MQVNTT19ERU5ZLmhhcyhlLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgIGlmIChTLkhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCkpIHJldHVybjtcbiAgICBpZiAoIVMuTEFTU09fQUxMT1cuaW5jbHVkZXMoZS50eXBlSWQpKSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgZS5hZGRUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHBsYXllci5pZCk7XG4gICAgICBpZiAoUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoZS50eXBlSWQpKSBxdWVzdEV2ZW50KHBsYXllciwgXCJ6b21iaWVcIik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQxRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzRSEgXHUwNDE4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0VcdTA0NDJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MjZcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNEXHUwNDM1IFx1MDQzRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzNVx1MDQzRFx1MDQzMCAoXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzVcdTA0M0JcdTA0NENcdTA0MzdcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDQyXHUwNDRDKS5cIik7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xufVxuXG5mdW5jdGlvbiBjeWNsZUdhaXQocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBnID0gKE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSArIDEpICUgNDtcbiAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIGcpO1xuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ119YCk7XG59XG5cbmZ1bmN0aW9uIHRyeVJhbShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGhlYXZ5ID0gYnIgJiYgKGJyLnBlcmsgPT09IFwicmFtXCIgfHwgYnIuaWQgPT09IFwiYW5kYWx1c2lhblwiKTtcbiAgaWYgKCFoZWF2eSkgcmV0dXJuO1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gaC5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUgfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCByb3QgPSBoLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgY29uc3QgZnggPSAtTWF0aC5zaW4ocm90KTtcbiAgY29uc3QgZnogPSBNYXRoLmNvcyhyb3QpO1xuICBsZXQgaGl0ID0gZmFsc2U7XG4gIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgaWYgKGUuaWQgPT09IGguaWQgfHwgZS5pZCA9PT0gcGxheWVyLmlkKSBjb250aW51ZTtcbiAgICBpZiAoUy5IT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpIHx8IGUudHlwZUlkID09PSBcImhzOmNhcnRcIiB8fCBlLnR5cGVJZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGUudHlwZUlkID09PSBcImhzOnBsb3dcIikgY29udGludWU7XG4gICAgY29uc3QgZHggPSBlLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgY29uc3QgZG90ID0gZHggKiBmeCArIGR6ICogZno7XG4gICAgaWYgKGRvdCA8IDAuNSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGUuYXBwbHlLbm9ja2JhY2soeyB4OiAoZHggLyBNYXRoLm1heCgxLCBkb3QpKSAqIDEuNiArIGZ4ICogMS4yLCB6OiAoZHogLyBNYXRoLm1heCgxLCBkb3QpKSAqIDEuNiArIGZ6ICogMS4yIH0sIDAuNSk7XG4gICAgICBlLmFwcGx5RGFtYWdlKDYsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiBwbGF5ZXIgfSk7XG4gICAgICBoaXQgPSB0cnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGlmIChoaXQpIHtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmNyaXRpY2FsX2hpdF9lbWl0dGVyXCIsIHsgeDogaC5sb2NhdGlvbi54ICsgZnggKiAxLjUsIHk6IGgubG9jYXRpb24ueSArIDEsIHo6IGgubG9jYXRpb24ueiArIGZ6ICogMS41IH0pO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYXR0YWNrXCIpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHVzZUhvcm4ocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGltID0gcGxheWVyLmRpbWVuc2lvbjtcbiAgbGV0IGJvdW5kOiBhbnkgfCB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgYm91bmQgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOTYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG4gICAgICByZXR1cm4gYnIgJiYgYnIubXl0aGljYWwgJiYgUy5pc1RhbWVkKGUpO1xuICAgIH0pO1xuICB9IGNhdGNoIHtcbiAgICBib3VuZCA9IHVuZGVmaW5lZDtcbiAgfVxuICBpZiAoYm91bmQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgcm90ID0gcGxheWVyLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICAgIGJvdW5kLnRlbGVwb3J0KHsgeDogcGxheWVyLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogMywgeTogcGxheWVyLmxvY2F0aW9uLnksIHo6IHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDMgfSk7XG4gICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBib3VuZC5sb2NhdGlvbik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFpZC5ob3JuXCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCAke1MuZW50aXR5TmFtZShib3VuZCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0MjBcdTA0M0VcdTA0MzNcdTA0M0VcdTA0M0MhYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGJyID0gTVlUSElDQUxfQlJFRURTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE1ZVEhJQ0FMX0JSRUVEUy5sZW5ndGgpXTtcbiAgdHJ5IHtcbiAgICBjb25zdCByb3QgPSBwbGF5ZXIuZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgIGNvbnN0IGxvYyA9IHsgeDogcGxheWVyLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogNCwgeTogcGxheWVyLmxvY2F0aW9uLnksIHo6IHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDQgfTtcbiAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIGxvYyk7XG4gICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICBTLm1hcmtUYW1lZChlKTtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICBTLnNldE51bShlLCBTLksudHJ1c3QsIDMpO1xuICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhaWQuaG9yblwiKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4IFx1MDQyMFx1MDQzRVx1MDQzMyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0I6ICR7YnIubmFtZS5ydX0hYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHVzZUNhcnQocGxheWVyOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IGVudGl0eUlkID0gaXRlbUlkID09PSBcImhzOmNhcnRcIiA/IFwiaHM6Y2FydFwiIDogaXRlbUlkID09PSBcImhzOmNhcnJpYWdlXCIgPyBcImhzOmNhcnJpYWdlXCIgOiBcImhzOnBsb3dcIjtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgY29uc3QgY2FydCA9IHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoZW50aXR5SWQsIHsgeDogbG9jLngsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgbGV0IGhvcnNlID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICBpZiAoIWhvcnNlIHx8ICFTLmlzSG9yc2VFbnRpdHkoaG9yc2UpKSB7XG4gICAgICBob3JzZSA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmluZCgoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkpO1xuICAgIH1cbiAgICBpZiAoaG9yc2UpIHtcbiAgICAgIGhvcnNlLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIiwgY2FydC5pZCk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVERURFICR7Uy5lbnRpdHlOYW1lKGNhcnQpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMC4gXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgfVxuICAgIHBsYXllci5wbGF5U291bmQoXCJibG9jay53b29kLnBsYWNlXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JdGVtVXNlKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVyID0gZXYuc291cmNlO1xuICBjb25zdCBpdGVtU3RhY2sgPSBldi5pdGVtU3RhY2s7XG4gIGlmICghcGxheWVyIHx8ICFpdGVtU3RhY2spIHJldHVybjtcbiAgY29uc3QgaWQgPSBpdGVtU3RhY2sudHlwZUlkO1xuICB0cnkge1xuICAgIGlmIChpZCA9PT0gXCJoczp3aGlwXCIpIHtcbiAgICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICAgIGNvbnN0IGggPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgICAgaWYgKGggJiYgUy5pc0hvcnNlRW50aXR5KGgpKSB7XG4gICAgICAgIGN5Y2xlR2FpdChwbGF5ZXIsIGgpO1xuICAgICAgICB0cnlSYW0ocGxheWVyLCBoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IG5lYXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgIC5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gICAgICAgIGlmIChuZWFyKSBjeWNsZUdhaXQocGxheWVyLCBuZWFyKTtcbiAgICAgICAgZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDIgXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0MSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEUgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmxhc3NvXCIpIHtcbiAgICAgIHVzZUxhc3NvKHBsYXllcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpteXRoaWNfaG9yblwiKSB7XG4gICAgICB1c2VIb3JuKHBsYXllcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpob3JzZV9zY3JvbGxcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBzaG93U2Nyb2xsKHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6Y29udHJhY3RfYm9va1wiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpzYWRkbGVfbGFtcFwiKSB7XG4gICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gICAgICBpZiAobmVhcikge1xuICAgICAgICBuZWFyLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCwgdHJ1ZSk7XG4gICAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDM3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDM1XHUwNDNGXHUwNDNCXHUwNDUxXHUwNDNEIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzU6ICR7Uy5lbnRpdHlOYW1lKG5lYXIpfWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDQTEgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNhcnRcIiB8fCBpZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGlkID09PSBcImhzOnBsb3dcIikge1xuICAgICAgdXNlQ2FydChwbGF5ZXIsIGlkKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCB7IGdldEJyZWVkIH07XG4iLCAiaW1wb3J0IHsgRW50aXR5LCBQbGF5ZXIsIHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIEJyZWVkLCBicmVlZE9mRW50aXR5LCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG5leHBvcnQgY29uc3QgSyA9IHtcbiAgdHJ1c3Q6IFwiaHM6dHJ1c3RcIixcbiAgc3RhbWluYTogXCJoczpzdGFtaW5hXCIsXG4gIHRoaXJzdDogXCJoczp0aGlyc3RcIixcbiAgZ2FpdDogXCJoczpnYWl0XCIsXG4gIGRvd25lZDogXCJoczpkb3duZWRcIixcbiAgaW5mZWN0ZWQ6IFwiaHM6aW5mZWN0ZWRcIixcbiAgb3JpZzogXCJoczpvcmlnXCIsXG4gIHRhbWVkOiBcImhzOnRhbWVkXCIsXG4gIHBhcmVudHM6IFwiaHM6cGFyZW50c1wiLFxuICBtb2RlOiBcImhzOm1vZGVcIixcbiAgb3duZXI6IFwiaHM6b3duZXJcIixcbiAgc2hvZTogXCJoczpzaG9lXCIsXG4gIHNob2VEdXJhOiBcImhzOnNob2VfZHVyYVwiLFxuICBsYW1wOiBcImhzOmxhbXBcIixcbiAgdGV0aGVyOiBcImhzOnRldGhlclwiLFxuICBsYXNzbzogXCJoczpsYXNzb1wiLFxuICBsYXNzb0J5OiBcImhzOmxhc3NvX2J5XCIsXG4gIHRyYWl0OiBcImhzOnRyYWl0XCIsXG4gIGZvYWxGZWQ6IFwiaHM6Zm9hbF9mZWRcIixcbiAgeHA6IFwiaHM6eHBfc3BlZWRcIixcbiAgbmFtZTogXCJoczpuYW1lXCIsXG4gIHB1bGw6IFwiaHM6cHVsbFwiLFxuICB2ZWx0cmFwOiBcImhzOnZlbHRyYXBcIixcbiAgcXVlc3Q6IFwiaHM6cXVlc3RcIixcbiAgbGFzdFF1ZXN0OiBcImhzOmxhc3RxdWVzdFwiLFxuICBsYXN0UG9zOiBcImhzOmxhc3Rwb3NcIixcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBIT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuICAuLi5CUkVFRFMubWFwKChiKSA9PiBgaHM6JHtiLmlkfWApLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBWQU5JTExBX0hPUlNFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6aG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6ZG9ua2V5XCIsXG4gIFwibWluZWNyYWZ0Om11bGVcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsXG5dKTtcblxuZXhwb3J0IGNvbnN0IFpPTUJJRV9UWVBFUyA9IFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG5dO1xuXG5leHBvcnQgY29uc3QgTEFTU09fQUxMT1cgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25cIixcbiAgXCJtaW5lY3JhZnQ6c3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OmNhdmVfc3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6c2xpbWVcIixcbiAgXCJtaW5lY3JhZnQ6bWFnbWFfY3ViZVwiLFxuICBcIm1pbmVjcmFmdDpjb3dcIixcbiAgXCJtaW5lY3JhZnQ6cGlnXCIsXG4gIFwibWluZWNyYWZ0OnNoZWVwXCIsXG4gIFwibWluZWNyYWZ0OmNoaWNrZW5cIixcbiAgXCJtaW5lY3JhZnQ6cmFiYml0XCIsXG4gIFwibWluZWNyYWZ0OnZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OndvbGZcIixcbiAgXCJtaW5lY3JhZnQ6Y2F0XCIsXG4gIFwibWluZWNyYWZ0OnRyYWRlcl9sbGFtYVwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0RFTlkgPSBuZXcgU2V0KFtcbiAgXCJtaW5lY3JhZnQ6d2FyZGVuXCIsXG4gIFwibWluZWNyYWZ0Omlyb25fZ29sZW1cIixcbiAgXCJtaW5lY3JhZnQ6d2l0aGVyXCIsXG4gIFwibWluZWNyYWZ0OmNyZWVwZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZW5kZXJtYW5cIixcbiAgXCJtaW5lY3JhZnQ6ZW5kZXJfZHJhZ29uXCIsXG4gIFwibWluZWNyYWZ0OnBsYXllclwiLFxuICBcIm1pbmVjcmFmdDplbGRlcl9ndWFyZGlhblwiLFxuXSk7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRm9vZERlZiB7XG4gIGhlYWw6IG51bWJlcjtcbiAgYm9uZDogbnVtYmVyO1xuICBzdGFtaW5hPzogbnVtYmVyO1xuICB0aGlyc3Q/OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBGT09EUzogUmVjb3JkPHN0cmluZywgRm9vZERlZj4gPSB7XG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogeyBoZWFsOiAxMiwgYm9uZDogMC41IH0sXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjM1IH0sXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMiB9LFxuICBcIm1pbmVjcmFmdDp3aGVhdFwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMTUgfSxcbiAgXCJtaW5lY3JhZnQ6c3VnYXJcIjogeyBoZWFsOiAxLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6YnJlYWRcIjogeyBoZWFsOiA0LCBib25kOiAwLjI1IH0sXG4gIFwibWluZWNyYWZ0OmhheV9ibG9ja1wiOiB7IGhlYWw6IDIwLCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRzXCI6IHsgaGVhbDogMywgYm9uZDogMC4yNSB9LFxuICBcImhzOmNsb3ZlclwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMyB9LFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiB7IGhlYWw6IDUsIGJvbmQ6IDAuNCB9LFxuICBcImhzOm9hdF9zaGVhZlwiOiB7IGhlYWw6IDgsIGJvbmQ6IDAuNSB9LFxuICBcImhzOm9hdF9tYXNoXCI6IHsgaGVhbDogMTAsIGJvbmQ6IDAuNyB9LFxuICBcImhzOnN1Z2FyX2N1YmVcIjogeyBoZWFsOiAzLCBib25kOiAwLjUgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBCUkVFRF9GT09EOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcIm1pbmVjcmFmdDpob3JzZVwiOiBcIm1pbmVjcmFmdDphcHBsZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIjogXCJtaW5lY3JhZnQ6d2hlYXRcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiOiBcIm1pbmVjcmFmdDpjYXJyb3RcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjogXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIjogXCJtaW5lY3JhZnQ6cm90dGVuX2ZsZXNoXCIsXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFNob2VEZWYge1xuICBuYW1lOiBzdHJpbmc7XG4gIGFtcDogbnVtYmVyO1xuICBkdXJhYmlsaXR5OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBTSE9FUzogUmVjb3JkPHN0cmluZywgU2hvZURlZj4gPSB7XG4gIFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogMjUwIH0sXG4gIFwiaHM6aXJvbl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxNlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDYwMCB9LFxuICBcImhzOmdvbGRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAgfSxcbiAgXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDNDXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMTgwMCB9LFxuICBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDMyMDAgfSxcbiAgXCJoczp3aW50ZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0RcdTA0NEZcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiA1MDAgfSxcbiAgXCJoczpsaWdodF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RlwiLCBhbXA6IDMsIGR1cmFiaWxpdHk6IDE0MCB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFRSQUlUUyA9IFtcbiAgeyBpZDogXCJicmF2ZVwiLCBydTogXCJcdTA0MjFcdTA0M0NcdTA0MzVcdTA0M0JcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNFXHVERDgxXCIgfSxcbiAgeyBpZDogXCJzaHlcIiwgcnU6IFwiXHUwNDFGXHUwNDQzXHUwNDMzXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REMzMFwiIH0sXG4gIHsgaWQ6IFwiY2FsbVwiLCBydTogXCJcdTA0MjFcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzlcdTA0M0RcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNDXHVERjNGXCIgfSxcbiAgeyBpZDogXCJmYXN0XCIsIHJ1OiBcIlx1MDQyMFx1MDQzNVx1MDQzN1x1MDQzMlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdTI2QTFcIiB9LFxuICB7IGlkOiBcInN0dWJib3JuXCIsIHJ1OiBcIlx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdURFQThcIiB9LFxuICB7IGlkOiBcImZyaWVuZGx5XCIsIHJ1OiBcIlx1MDQxNFx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0RcdURDOUJcIiB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdBSVRfTkFNRVMgPSBbXCJcdTA0MjhcdTA0MzBcdTA0MzNcIiwgXCJcdTA0MjBcdTA0NEJcdTA0NDFcdTA0NENcIiwgXCJcdTA0MTNcdTA0MzBcdTA0M0JcdTA0M0VcdTA0M0ZcIiwgXCJcdTA0MUFcdTA0MzBcdTA0NDBcdTA0NENcdTA0MzVcdTA0NDBcIl07XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFpdE9mKGU6IEVudGl0eSk6IHsgaWQ6IHN0cmluZzsgcnU6IHN0cmluZzsgZW1vamk6IHN0cmluZyB9IHtcbiAgY29uc3QgaWQgPSAoZS5nZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcImNhbG1cIjtcbiAgcmV0dXJuIFRSQUlUUy5maW5kKCh0KSA9PiB0LmlkID09PSBpZCkgPz8gVFJBSVRTWzJdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXNzaWduVHJhaXQoZTogRW50aXR5KTogdm9pZCB7XG4gIGlmIChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSAhPT0gdW5kZWZpbmVkKSByZXR1cm47XG4gIGNvbnN0IHQgPSBUUkFJVFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogVFJBSVRTLmxlbmd0aCldO1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQsIHQuaWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBlbnRpdHkgbWF5IG5vdCBhbGxvdyBkeW5hbWljIHByb3BlcnRpZXNcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TnVtKGU6IEVudGl0eSwga2V5OiBzdHJpbmcsIGRlZjogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGUuZ2V0RHluYW1pY1Byb3BlcnR5KGtleSk7XG4gIHJldHVybiB0eXBlb2YgdiA9PT0gXCJudW1iZXJcIiA/IHYgOiBkZWY7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgdmFsdWU6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdmFsdWUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNIb3JzZUVudGl0eShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgcmV0dXJuIEhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0JhYnkoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmlzX2JhYnlcIikgIT09IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1RhbWVkKGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICBpZiAoIWlzSG9yc2VFbnRpdHkoZSkpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBpZiAoZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfdGFtZWRcIikpIHJldHVybiB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZS5nZXREeW5hbWljUHJvcGVydHkoSy50YW1lZCkgPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYXJrVGFtZWQoZTogRW50aXR5KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50YW1lZCwgdHJ1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kT2YoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGdldE51bShlLCBLLnRydXN0LCAwKSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYm9uZExldmVsKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLmZsb29yKGJvbmRPZihlKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kU3RhcnMobGV2ZWw6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbig1LCBsZXZlbCkpO1xuICByZXR1cm4gXCJcdTI2MDVcIi5yZXBlYXQobikgKyBcIlx1MjYwNlwiLnJlcGVhdCg1IC0gbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZExhYmVsKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbiAgaWYgKGIpIHJldHVybiBiLm5hbWUucnU7XG4gIHN3aXRjaCAoZS50eXBlSWQpIHtcbiAgICBjYXNlIFwibWluZWNyYWZ0OmhvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OmRvbmtleVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDFFXHUwNDQxXHUwNDUxXHUwNDNCXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDptdWxlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUNcdTA0NDNcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMtXHUwNDQxXHUwNDNBXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDQyXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIFwiXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCI7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZW50aXR5TmFtZShlOiBFbnRpdHkpOiBzdHJpbmcge1xuICByZXR1cm4gZS5uYW1lVGFnICYmIGUubmFtZVRhZy5sZW5ndGggPiAwID8gZS5uYW1lVGFnIDogYnJlZWRMYWJlbChlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhlYWx0aE9mKGU6IEVudGl0eSk6IHsgY3VyOiBudW1iZXI7IG1heDogbnVtYmVyIH0ge1xuICB0cnkge1xuICAgIGNvbnN0IGhwID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCkgcmV0dXJuIHsgY3VyOiBocC5jdXJyZW50VmFsdWUsIG1heDogaHAuZWZmZWN0aXZlTWF4IH07XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB7IGN1cjogMSwgbWF4OiAxIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYXIodmFsdWU6IG51bWJlciwgbWF4OiBudW1iZXIsIHdpZHRoID0gMTApOiBzdHJpbmcge1xuICBjb25zdCBuID0gTWF0aC5tYXgoMCwgTWF0aC5taW4od2lkdGgsIE1hdGgucm91bmQoKHZhbHVlIC8gTWF0aC5tYXgoMSwgbWF4KSkgKiB3aWR0aCkpKTtcbiAgcmV0dXJuIFwiXHUwMEE3YVwiICsgXCJcdTI1ODhcIi5yZXBlYXQobikgKyBcIlx1MDBBNzdcIiArIFwiXHUyNTkxXCIucmVwZWF0KHdpZHRoIC0gbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvd25lck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gd29ybGQuZ2V0QWxsUGxheWVycygpLmZpbmQoKHApID0+IHAuaWQgPT09IGlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzUmlkZGVuKGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJpZGVycyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyB1bmtub3duIGFzIHsgZ2V0UmlkZXJzPzogKCkgPT4gRW50aXR5W10gfSB8IHVuZGVmaW5lZDtcbiAgICBpZiAocmlkZXJzICYmIHR5cGVvZiByaWRlcnMuZ2V0UmlkZXJzID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiByaWRlcnMuZ2V0UmlkZXJzKCkubGVuZ3RoID4gMDtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmlkZXJPZihlOiBFbnRpdHkpOiBQbGF5ZXIgfCB1bmRlZmluZWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikpIHtcbiAgICAgICAgY29uc3QgcmMgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRlYWJsZVwiKSBhcyB1bmtub3duIGFzIHsgZ2V0UmlkZXJzPzogKCkgPT4gRW50aXR5W10gfSB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKHJjICYmIHR5cGVvZiByYy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICAgIGlmIChyYy5nZXRSaWRlcnMoKS5zb21lKChyKSA9PiByLmlkID09PSBwLmlkKSkgcmV0dXJuIHA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Qm9uZERlZihlOiBFbnRpdHkpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBicmVlZE9mRW50aXR5KGUudHlwZUlkKSA/PyAoZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmhvcnNlXCIgPyBnZXRCcmVlZChcImFyYWJpYW5cIikgOiB1bmRlZmluZWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3BlZWRIb3Jpem9udGFsKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgdiA9IGUuZ2V0VmVsb2NpdHkoKTtcbiAgICByZXR1cm4gTWF0aC5zcXJ0KHYueCAqIHYueCArIHYueiAqIHYueik7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAwO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSwgTW9kYWxGb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RTdW1tYXJ5LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5cbmZ1bmN0aW9uIGNvbnRhaW5lck9mKHA6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudEl0ZW0ocDogYW55LCB0eXBlSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm4gMDtcbiAgbGV0IG4gPSAwO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0ICYmIGl0LnR5cGVJZCA9PT0gdHlwZUlkKSBuICs9IGl0LmFtb3VudDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRha2VJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50OiBudW1iZXIpOiBib29sZWFuIHtcbiAgaWYgKGNvdW50SXRlbShwLCB0eXBlSWQpIDwgY291bnQpIHJldHVybiBmYWxzZTtcbiAgY29uc3QgYyA9IGNvbnRhaW5lck9mKHApO1xuICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgbGV0IGxlZnQgPSBjb3VudDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemUgJiYgbGVmdCA+IDA7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSB0eXBlSWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgfVxuICAgICAgbGVmdCAtPSB0YWtlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiBsZWZ0ID09PSAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2l2ZUl0ZW0ocDogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQgPSAxKTogdm9pZCB7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm47XG4gIHRyeSB7XG4gICAgYy5hZGRJdGVtKG5ldyBJdGVtU3RhY2sodHlwZUlkLCBjb3VudCkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkhvcnNlTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgY29uc3QgYm9uZCA9IFMuYm9uZE9mKGgpO1xuICBjb25zdCBsdmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCk7XG4gIGNvbnN0IGdhaXQgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSk7XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gIGNvbnN0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gIGNvbnN0IGJvb3QgPSBTLmdldE51bShoLCBTLksueHAsIDApO1xuICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBjb25zdCBzaG9lID0gc2hvZUlkID8gUy5TSE9FU1tzaG9lSWRdIDogdW5kZWZpbmVkO1xuICBjb25zdCBwYXJlbnRzID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiXHUyMDE0XCI7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBjb25zdCBtb2RlID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiZnJlZVwiO1xuICBjb25zdCBtb2RlUnUgPSBtb2RlID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBtb2RlID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG5cbiAgY29uc3QgYm9keSA9IFtcbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke1MuZW50aXR5TmFtZShoKX1gLFxuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtTLmJyZWVkTGFiZWwoaCl9JHticiAmJiBici5teXRoaWNhbCA/IFwiIFx1MjcyOFwiIDogXCJcIn1gLFxuICAgIGAke3RyYWl0LmVtb2ppfSBcdTA0MjVcdTA0MzBcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzVcdTA0NDA6IFx1MDBBN2Yke3RyYWl0LnJ1fWAsXG4gICAgYFx1Mjc2NCBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6IFx1MDBBN2Yke1MuYm9uZFN0YXJzKGx2bCl9IFx1MDBBNzcoJHtib25kLnRvRml4ZWQoMSl9LzUpYCxcbiAgICBgXHVEODNEXHVEQzZBIFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzODogXHUwMEE3ZiR7cGFyZW50c31gLFxuICAgIGBcdTI3NjQgXHUwNDE3XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDRDXHUwNDM1OiBcdTAwQTdmJHtNYXRoLmNlaWwoaHAuY3VyKX0vJHtNYXRoLmNlaWwoaHAubWF4KX1gLFxuICAgIGBcdTI2QTEgXHUwNDEyXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDOiBcdTAwQTdmJHtNYXRoLnJvdW5kKHN0KX0lYCxcbiAgICBgXHVEODNEXHVEQ0E3IFx1MDQxNlx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzMDogXHUwMEE3ZiR7TWF0aC5yb3VuZCh0aGlyc3QpfSVgLFxuICAgIGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiBcdTAwQTdmJHtTLkdBSVRfTkFNRVNbZ2FpdF19IFx1MDBBNzd8IFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogXHUwMEE3ZiR7bW9kZVJ1fWAsXG4gICAgYFx1RDgzQ1x1REZDNiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDdcdTA0M0FcdTA0MzA6IFx1MDBBN2ZcdTA0NDNcdTA0NDAuICR7TWF0aC5mbG9vcihib290IC8gMTApICsgMX0gKCR7TWF0aC5mbG9vcihib290ICUgMTApfS8xMClgLFxuICAgIGBcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwOiBcdTAwQTdmJHtzaG9lID8gYCR7c2hvZS5uYW1lfSAoJHtTLmdldE51bShoLCBTLksuc2hvZUR1cmEsIHNob2UuZHVyYWJpbGl0eSl9KWAgOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwifWAsXG4gICAgZG93bmVkID8gXCJcdTAwQTdjXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAhIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMuXCIgOiBcIlwiLFxuICBdXG4gICAgLmZpbHRlcigobCkgPT4gbC5sZW5ndGggPiAwKVxuICAgIC5qb2luKFwiXFxuXCIpO1xuXG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1RENDQiBcdTA0MUZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpXG4gICAgLmJvZHkoYm9keSlcbiAgICAuYnV0dG9uKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tnYWl0XX1gKVxuICAgIC5idXR0b24oYFx1RDgzRVx1RERFRCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6ICR7bW9kZVJ1fWApXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1REM5NiBcdTA0MUZcdTA0M0VcdTA0MzNcdTA0M0JcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDJcdTA0NENcIilcbiAgICAuYnV0dG9uKFwiXHUyNzBGIFx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0Q1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIChcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzNSlcIilcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEREQxIFx1MDQyMVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NDNcIilcbiAgICAuYnV0dG9uKFwiXHVEODNFXHVERDk4IFx1MDQxMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCIChcdTA0MzRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgNCspXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA9PT0gMCkge1xuICAgICAgICAgIGNvbnN0IG5nID0gKGdhaXQgKyAxKSAlIDQ7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIG5nKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tuZ119YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAxKSB7XG4gICAgICAgICAgY29uc3QgbmV4dCA9IG1vZGUgPT09IFwiZm9sbG93XCIgPyBcInN0YXlcIiA6IG1vZGUgPT09IFwic3RheVwiID8gXCJmcmVlXCIgOiBcImZvbGxvd1wiO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlLCBuZXh0KTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgICAgY29uc3QgcnUgPSBuZXh0ID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBuZXh0ID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1RERFRCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6ICR7cnV9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAyKSB7XG4gICAgICAgICAgY29uc3Qgb2xkID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIDAuMTUpKTtcbiAgICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgICAgY29uc3QgbmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBpZiAobmwgIT09IG9sZCkgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6ICR7Uy5ib25kU3RhcnMobmwpfWApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gMykge1xuICAgICAgICAgIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKS50aXRsZShcIlx1MjcwRiBcdTA0MThcdTA0M0NcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpLnRleHRGaWVsZChcIlx1MDQxOFx1MDQzQ1x1MDQ0RlwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBTLmVudGl0eU5hbWUoaCkgfSkuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICAgICAgICAgIG1mLnNob3cocGxheWVyKS50aGVuKChyOiBhbnkpID0+IHtcbiAgICAgICAgICAgIGlmIChyLmNhbmNlbGVkKSByZXR1cm47XG4gICAgICAgICAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgICAgICAgICBpZiAobmFtZS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDQpIHtcbiAgICAgICAgICBjb25zdCBpbnYgPSBjb250YWluZXJPZihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKGhlbGQgJiYgUy5TSE9FU1toZWxkLnR5cGVJZF0pIHtcbiAgICAgICAgICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgICAgICAgICAgaGVsZC5hbW91bnQgLT0gMTtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCBoZWxkKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCBoZWxkLnR5cGVJZCk7XG4gICAgICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIFMuU0hPRVNbaGVsZC50eXBlSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6ICR7Uy5TSE9FU1toZWxkLnR5cGVJZF0ubmFtZX1gKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0MyBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzguXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDUpIHtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQ0MVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA2KSB7XG4gICAgICAgICAgaWYgKFMuYm9uZExldmVsKGgpID49IDQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGguYXBwbHlJbXB1bHNlKHsgeDogMCwgeTogMC40NSwgejogMCB9KTtcbiAgICAgICAgICAgICAgaC5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIik7XG4gICAgICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNiwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgNCBcdTIwMTQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gc2hvd1Njcm9sbChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maWx0ZXIoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgfSBjYXRjaCB7XG4gICAgbGlzdCA9IFtdO1xuICB9XG4gIGNvbnN0IGxpbmVzID0gbGlzdC5zbGljZSgwLCAxNSkubWFwKChoOiBhbnksIGk6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIHJldHVybiBgJHtpICsgMX0uICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTIwMTQgJHtTLmJyZWVkTGFiZWwoaCl9LCBcdTI3NjQke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfSwgJHtoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSA/IFwiXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwXCIgOiBcIlx1MDQzMiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0NEVcIn0sICgke01hdGguZmxvb3IobG9jLngpfSwgJHtNYXRoLmZsb29yKGxvYy55KX0sICR7TWF0aC5mbG9vcihsb2Mueil9KWA7XG4gIH0pO1xuICBjb25zdCBib2R5ID0gbGluZXMubGVuZ3RoID4gMCA/IGxpbmVzLmpvaW4oXCJcXG5cIikgOiBcIlx1MDQxRlx1MDQzRVx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDM4XHUwNDQ1IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCI7XG4gIG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVEQ0RDIFx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIikuYm9keShib2R5KS5idXR0b24oXCJPS1wiKS5zaG93KHBsYXllcikuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuaW50ZXJmYWNlIE9mZmVyIHtcbiAgbGFiZWw6IHN0cmluZztcbiAgY29zdDogbnVtYmVyO1xuICBpdGVtPzogc3RyaW5nO1xuICBjb3VudD86IG51bWJlcjtcbiAgYnJlZWQ/OiBzdHJpbmc7XG59XG5cbmNvbnN0IEJSRUVEU19SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYXJhYmlhbjogXCJcdTA0MTBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgYWtoYWxfdGVrZTogXCJcdTA0MTBcdTA0NDVcdTA0MzBcdTA0M0JcdTA0NDJcdTA0MzVcdTA0M0FcdTA0MzhcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgZnJpZXNpYW46IFwiXHUwNDI0XHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIHNoaXJlOiBcIlx1MDQyOFx1MDQzMFx1MDQzOVx1MDQ0MFwiLFxuICBjbHlkZXNkYWxlOiBcIlx1MDQxQVx1MDQzQlx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzOVx1MDQzQlwiLCBtdXN0YW5nOiBcIlx1MDQxQ1x1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzM1wiLCBhcHBhbG9vc2E6IFwiXHUwNDEwXHUwNDNGXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDMwXCIsIGFuZGFsdXNpYW46IFwiXHUwNDEwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsXG4gIGljZWxhbmRpYzogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgaGFmbGluZ2VyOiBcIlx1MDQyNVx1MDQzMFx1MDQzOVx1MDQ0NFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzM1x1MDQzNVx1MDQ0MFwiLFxufTtcblxuY29uc3QgVFJBREVSX09GRkVSUzogT2ZmZXJbXSA9IFtcbiAgLi4uW1xuICAgIFwiYXJhYmlhblwiLCBcImFraGFsX3Rla2VcIiwgXCJmcmllc2lhblwiLCBcInNoaXJlXCIsIFwiY2x5ZGVzZGFsZVwiLFxuICAgIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbiAgXS5tYXAoKGlkLCBpKSA9PiAoeyBsYWJlbDogYFx1RDgzRVx1REQ1QSBcdTA0MkZcdTA0MzlcdTA0NDZcdTA0M0UgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7QlJFRURTX1JVW2lkXSA/PyBpZH1cdTAwQkIgXHUyMDE0IDEyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMmAsIGNvc3Q6IDEyLCBicmVlZDogaWQsIGNvdW50OiBpICUgMiA9PT0gMCA/IDE0IDogMTIgfSkpLFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REYzRSBcdTA0MUVcdTA0MzJcdTA0NTFcdTA0NDEgeDQgXHUyMDE0IDEgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIsIGNvc3Q6IDEsIGl0ZW06IFwiaHM6b2F0c1wiLCBjb3VudDogNCB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REY0MCBcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDAgeDIgXHUyMDE0IDEgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIsIGNvc3Q6IDEsIGl0ZW06IFwiaHM6Y2xvdmVyXCIsIGNvdW50OiAyIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDU1IFx1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEMgeDIgXHUyMDE0IDIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDIsIGl0ZW06IFwiaHM6c3dlZXRfY2Fycm90XCIsIGNvdW50OiAyIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDYzIFx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzAgXHUyMDE0IDMgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDMsIGl0ZW06IFwiaHM6b2F0X21hc2hcIiwgY291bnQ6IDEgfSxcbl07XG5cbmZ1bmN0aW9uIHNlbGxQcmljZShoOiBhbnkpOiBudW1iZXIge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBiYXNlID0gYnIgPyAxMCArIE1hdGgucm91bmQoKGJyLmhlYWx0aFswXSArIGJyLmhlYWx0aFsxXSkgLyA4KSA6IDg7XG4gIHJldHVybiBiYXNlICsgTWF0aC5yb3VuZChTLmJvbmRPZihoKSkgKiAyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlblRyYWRlck1lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNFXHVEREYzIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcIilcbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NTFcdTA0NDIgXHUwNDRGXHUwNDM5XHUwNDQ2XHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNCwgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwLlxcblx1MDBBNzdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogXHUwMEE3YVwiICsgY291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSArIFwiXFxuXCIgKyBxdWVzdFN1bW1hcnkocGxheWVyKSk7XG4gIGZvciAoY29uc3QgbyBvZiBUUkFERVJfT0ZGRVJTKSBmb3JtLmJ1dHRvbihvLmxhYmVsKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQ0M1x1MDQ0RSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgVFJBREVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gVFJBREVSX09GRkVSU1tzZWxdO1xuICAgICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIG8uY29zdCkpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChvLmJyZWVkKSB7XG4gICAgICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke28uYnJlZWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURENUEgXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHtCUkVFRFNfUlVbby5icmVlZF19YCk7XG4gICAgICAgICAgfSBlbHNlIGlmIChvLml0ZW0pIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgby5pdGVtLCBvLmNvdW50ID8/IDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IFRSQURFUl9PRkZFUlMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKTtcbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgICAgIGlmICghaCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzNlx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHByaWNlID0gc2VsbFByaWNlKGgpO1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gICAgICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgICAgICBoLnJlbW92ZSgpO1xuICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBwcmljZSk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDBBQiR7bmFtZX1cdTAwQkIgXHUwNDM3XHUwNDMwICR7cHJpY2V9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5gKTtcbiAgICAgICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzZWxsX2JyZWVkXCIsIGJyID8gYnIuaWQgOiBcIlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IFRSQURFUl9PRkZFUlMubGVuZ3RoICsgMSkge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuaW50ZXJmYWNlIFNob3BPZmZlciB7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGNvc3Q6IG51bWJlcjtcbiAgaXRlbTogc3RyaW5nO1xuICBjb3VudDogbnVtYmVyO1xufVxuXG5jb25zdCBGQVJSSUVSX09GRkVSUzogU2hvcE9mZmVyW10gPSBbXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDIsIGl0ZW06IFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTZcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiA0LCBpdGVtOiBcImhzOmlyb25faG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDUgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDUsIGl0ZW06IFwiaHM6Z29sZF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDEwXHUwNDNCXHUwNDNDXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogOCwgaXRlbTogXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MURcdTA0MzVcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCAxNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTQsIGl0ZW06IFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0RcdTA0NEZcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOndpbnRlcl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpsaWdodF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDIxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNSwgaXRlbTogXCJoczpzYWRkbGVfcmFjZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REZDNyBcdTA0MTFcdTA0M0VcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOnNhZGRsZV9iYXR0bGVcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpzYWRkbGVfcGFja1wiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REZDNyBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzJcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCAxMCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTAsIGl0ZW06IFwiaHM6c2FkZGxlX3JveWFsXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOmNvcHBlcl9ob3JzZV9hcm1vclwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgMTIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDEyLCBpdGVtOiBcImhzOmVtZXJhbGRfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDE4IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxOCwgaXRlbTogXCJoczpuZXRoZXJpdGVfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdURFQTIgXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAzLCBpdGVtOiBcImhzOndoaXBcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdURFQTIgXHUwNDFCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MjAxNCA0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiA0LCBpdGVtOiBcImhzOmxhc3NvXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVEQ0RDIFx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUyMDE0IDMgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDMsIGl0ZW06IFwiaHM6aG9yc2Vfc2Nyb2xsXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVEQ0ExIFx1MDQyNFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCA0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiA0LCBpdGVtOiBcImhzOnNhZGRsZV9sYW1wXCIsIGNvdW50OiAxIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkZhcnJpZXJNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1REQyOCBcdTA0MUNcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzVcdTA0NDAtXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXCIpXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QiwgXHUwNDQxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwLCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEUgXHUwNDM4IFx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0M1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0Qi5cXG5cdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2FcIiArIGNvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIikgKyBcIlxcblwiICsgcXVlc3RTdW1tYXJ5KHBsYXllcikpO1xuICBmb3IgKGNvbnN0IG8gb2YgRkFSUklFUl9PRkZFUlMpIGZvcm0uYnV0dG9uKG8ubGFiZWwpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzQ1x1REYzRSBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURGRUIgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDggXHUwNDNBXHUwNDNFXHUwNDM2XHUwNDM4IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MjNcdTA0MzlcdTA0NDJcdTA0MzhcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA8IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IG8gPSBGQVJSSUVSX09GRkVSU1tzZWxdO1xuICAgICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIG8uY29zdCkpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgby5pdGVtLCBvLmNvdW50KTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCkge1xuICAgICAgICAgIGlmICh0YWtlSXRlbShwbGF5ZXIsIFwiaHM6b2F0c1wiLCAxNikpIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyKTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIH0gZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAuXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoICsgMSkge1xuICAgICAgICAgIGlmICh0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmxlYXRoZXJcIiwgOCkpIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAzKTtcbiAgICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIH0gZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGggKyAyKSB7XG4gICAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllcikpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuXG5leHBvcnQgeyBzaG93U2Nyb2xsIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuZXhwb3J0IGludGVyZmFjZSBBY3RpdmVRdWVzdCB7XG4gIGlkOiBzdHJpbmc7XG4gIGJyZWVkPzogc3RyaW5nO1xuICBwcm9nOiBudW1iZXI7XG4gIGRvbmU/OiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgUXVlc3REZWYge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogKHE6IEFjdGl2ZVF1ZXN0KSA9PiBzdHJpbmc7XG4gIGRlc2M6IChxOiBBY3RpdmVRdWVzdCkgPT4gc3RyaW5nO1xuICBuZWVkOiBudW1iZXI7XG4gIGVtZXJhbGRzOiBudW1iZXI7XG4gIHJld2FyZDogW3N0cmluZywgbnVtYmVyXVtdO1xufVxuXG5jb25zdCBOT1JNQUxfQlJFRURTID0gW1xuICBcImFyYWJpYW5cIiwgXCJha2hhbF90ZWtlXCIsIFwiZnJpZXNpYW5cIiwgXCJzaGlyZVwiLCBcImNseWRlc2RhbGVcIixcbiAgXCJtdXN0YW5nXCIsIFwiYXBwYWxvb3NhXCIsIFwiYW5kYWx1c2lhblwiLCBcImljZWxhbmRpY1wiLCBcImhhZmxpbmdlclwiLFxuXTtcblxuY29uc3QgUVVFU1RTOiBRdWVzdERlZltdID0gW1xuICB7XG4gICAgaWQ6IFwib2F0c1wiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQzNVx1MDQ0MVx1MDQzOCAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAgKFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ1MVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQxXHUwNDM1XHUwNDNDXHUwNDRGXHUwNDNEIFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCwgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NEIpIFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzVcdTA0NDFcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFLlwiLFxuICAgIG5lZWQ6IDE2LFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOnN1Z2FyX2N1YmVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiem9tYmllXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDM5IFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOCBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0VcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDMyIFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOCwgXHUwNDNBXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDMyXHUwNDQwXHUwNDMwLCBcdTA0NDNcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEYuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJyaWRlXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyA0MDAgXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDMyXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0M0FcdTA0MzBcdTA0NDdcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0NEVcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4OiBcdTA0M0ZcdTA0NDNcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRVx1MDQzQyBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxXHUwNDMwXHUwNDNDLlwiLFxuICAgIG5lZWQ6IDQwMCxcbiAgICBlbWVyYWxkczogNSxcbiAgICByZXdhcmQ6IFtbXCJoczpvYXRfbWFzaFwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJzZWxsX2JyZWVkXCIsXG4gICAgdGl0bGU6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHticmVlZFJ1KHEuYnJlZWQpfVx1MDBCQmAsXG4gICAgZGVzYzogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM1XHUwNDNDXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke2JyZWVkUnUocS5icmVlZCl9XHUwMEJCLmAsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNixcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCAzXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJzYXZlXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDIxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDM4IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzAgXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDM4LlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDUsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJteXRoaWNcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUVcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzBcdTA0MzkgXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwLCBcdTA0M0ZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzAsIFx1MDQzOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1x1MDQzMC5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiAxMCxcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdLCBbXCJoczpteXRoaWNfaG9yblwiLCAxXV0sXG4gIH0sXG5dO1xuXG5mdW5jdGlvbiBicmVlZFJ1KGlkOiBzdHJpbmcgfCB1bmRlZmluZWQpOiBzdHJpbmcge1xuICBpZiAoIWlkKSByZXR1cm4gXCI/XCI7XG4gIGNvbnN0IGIgPSBnZXRCcmVlZChpZCk7XG4gIHJldHVybiBiID8gYi5uYW1lLnJ1IDogaWQ7XG59XG5cbmZ1bmN0aW9uIGRlZk9mKGlkOiBzdHJpbmcpOiBRdWVzdERlZiB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBRVUVTVFMuZmluZCgocSkgPT4gcS5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UXVlc3QocGxheWVyOiBhbnkpOiBBY3RpdmVRdWVzdCB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLnF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghcmF3KSByZXR1cm4gdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGNvbnN0IHEgPSBKU09OLnBhcnNlKHJhdykgYXMgQWN0aXZlUXVlc3Q7XG4gICAgcmV0dXJuIHEgJiYgdHlwZW9mIHEuaWQgPT09IFwic3RyaW5nXCIgPyBxIDogdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVRdWVzdChwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5xdWVzdCwgcSA/IEpTT04uc3RyaW5naWZ5KHEpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcUNvdW50KHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgYyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgaWYgKCFjKSByZXR1cm4gMDtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQgJiYgaXQudHlwZUlkID09PSB0eXBlSWQpIG4gKz0gaXQuYW1vdW50O1xuICAgIH1cbiAgICByZXR1cm4gbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gcVRha2UocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChxQ291bnQocGxheWVyLCB0eXBlSWQpIDwgY291bnQpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBjID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgICBsZXQgbGVmdCA9IGNvdW50O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKCFpdCB8fCBpdC50eXBlSWQgIT09IHR5cGVJZCkgY29udGludWU7XG4gICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgICBsZWZ0IC09IHRha2U7XG4gICAgfVxuICAgIHJldHVybiBsZWZ0ID09PSAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gcUdpdmUocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcj8uYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcHJvZ3Jlc3NPZihwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBudW1iZXIge1xuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIpIHJldHVybiBNYXRoLm1pbigxNiwgcUNvdW50KHBsYXllciwgXCJoczpvYXRzXCIpKTtcbiAgcmV0dXJuIE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEsIHEucHJvZyk7XG59XG5cbmZ1bmN0aW9uIGlzRG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIHEuZG9uZSA9PT0gdHJ1ZSB8fCBwcm9ncmVzc09mKHBsYXllciwgcSkgPj0gKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RFdmVudChwbGF5ZXI6IGFueSwga2luZDogc3RyaW5nLCBkYXRhPzogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHJldHVybjtcbiAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgaWYgKHEuaWQgPT09IGtpbmQpIHtcbiAgICBpZiAoa2luZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHtcbiAgICAgIGlmIChkYXRhICYmIHEuYnJlZWQgPT09IGRhdGEpIHtcbiAgICAgICAgcS5wcm9nID0gMTtcbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kICE9PSBcInJpZGVcIiAmJiAhcS5kb25lKSB7XG4gICAgICBxLnByb2cgPSAxO1xuICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgfVxuICB9XG4gIGlmIChjaGFuZ2VkKSB7XG4gICAgY29uc3QgZG9uZSA9IGlzRG9uZShwbGF5ZXIsIHEpO1xuICAgIGlmIChkb25lKSBxLmRvbmUgPSB0cnVlO1xuICAgIHNhdmVRdWVzdChwbGF5ZXIsIHEpO1xuICAgIGlmIChkb25lKSBub3RpZnlEb25lKHBsYXllciwgcSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gbm90aWZ5RG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcwNSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEOiAke2QgPyBkLnRpdGxlKHEpIDogcS5pZH0uIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcdTA0NDMhYCk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrUXVlc3RzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IG1vdW50ZWQgPSBmYWxzZTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgciA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgICBtb3VudGVkID0gISEociAmJiByLmVudGl0eVJpZGluZ09uKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIG1vdW50ZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgbG9jID0gcC5sb2NhdGlvbjtcbiAgICBsZXQgbGFzdDogbnVtYmVyW10gfCB1bmRlZmluZWQ7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IHAuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UG9zKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAocmF3KSBsYXN0ID0gcmF3LnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxhc3QgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGNvbnN0IHEgPSBnZXRRdWVzdChwKTtcbiAgICBpZiAobW91bnRlZCAmJiBsYXN0ICYmIHEgJiYgcS5pZCA9PT0gXCJyaWRlXCIgJiYgIXEuZG9uZSkge1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgobG9jLnggLSBsYXN0WzBdKSAqKiAyICsgKGxvYy56IC0gbGFzdFsyXSkgKiogMik7XG4gICAgICBpZiAoZCA+IDAuNSAmJiBkIDwgMjUpIHtcbiAgICAgICAgcS5wcm9nID0gTWF0aC5yb3VuZCgocS5wcm9nICsgZCkgKiAxMCkgLyAxMDtcbiAgICAgICAgaWYgKHEucHJvZyA+PSA0MDApIHtcbiAgICAgICAgICBxLmRvbmUgPSB0cnVlO1xuICAgICAgICAgIG5vdGlmeURvbmUocCwgcSk7XG4gICAgICAgIH1cbiAgICAgICAgc2F2ZVF1ZXN0KHAsIHEpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAobW91bnRlZCAmJiBxICYmIHEuaWQgPT09IFwib2F0c1wiICYmICFxLmRvbmUpIHtcbiAgICAgIC8vIG9hdHMgcHJvZ3Jlc3MgaXMgY291bnRlZCBmcm9tIHRoZSBpbnZlbnRvcnkgd2hlbiBuZWVkZWRcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHAuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UG9zLCBgJHtsb2MueH0sJHtsb2MueX0sJHtsb2Muen1gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RTdW1tYXJ5KHBsYXllcjogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkgcmV0dXJuIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3Zlx1MDQzRFx1MDQzNVx1MDQ0MiAoXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzApXCI7XG4gIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgaWYgKCFkKSByZXR1cm4gXCJcIjtcbiAgY29uc3QgcHJvZyA9IHByb2dyZXNzT2YocGxheWVyLCBxKTtcbiAgY29uc3QgbWFyayA9IGlzRG9uZShwbGF5ZXIsIHEpID8gXCJcdTAwQTdhXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzQSBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0NDdcdTA0MzVcIiA6IGBcdTAwQTdlJHtNYXRoLmZsb29yKHByb2cpfS8ke2QubmVlZH1gO1xuICByZXR1cm4gYFx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDI6IFx1MDBBN2Yke2QudGl0bGUocSl9IFx1MDBBNzcoJHttYXJrfVx1MDBBNzcpYDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBsYXN0ID0gXCJcIjtcbiAgdHJ5IHtcbiAgICBsYXN0ID0gKHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlwiO1xuICB9IGNhdGNoIHtcbiAgICBsYXN0ID0gXCJcIjtcbiAgfVxuICBjb25zdCBwb29sID0gUVVFU1RTLmZpbHRlcigocSkgPT4gcS5pZCAhPT0gbGFzdCk7XG4gIGNvbnN0IGQgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gIGNvbnN0IHE6IEFjdGl2ZVF1ZXN0ID0geyBpZDogZC5pZCwgcHJvZzogMCB9O1xuICBpZiAoZC5pZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHEuYnJlZWQgPSBOT1JNQUxfQlJFRURTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE5PUk1BTF9CUkVFRFMubGVuZ3RoKV07XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHEpO1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCwgZC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogJHtkLnRpdGxlKHEpfWApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdHVybkluUXVlc3QocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzAuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gIGlmICghZCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIWlzRG9uZShwbGF5ZXIsIHEpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENEQyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRTogJHtNYXRoLmZsb29yKHByb2dyZXNzT2YocGxheWVyLCBxKSl9LyR7ZC5uZWVkfWApO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIgJiYgIXFUYWtlKHBsYXllciwgXCJoczpvYXRzXCIsIGQubmVlZCkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MDQzMiBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBxR2l2ZShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgZC5lbWVyYWxkcyk7XG4gIGZvciAoY29uc3QgW2lkLCBuXSBvZiBkLnJld2FyZCkgcUdpdmUocGxheWVyLCBpZCwgbik7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNiBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDQxXHUwNDM0XHUwNDMwXHUwNDNEISBcdTA0MURcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6ICR7ZC5lbWVyYWxkc30gXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzguYCk7XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlblF1ZXN0TWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0QiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0MzhcIik7XG4gIGlmIChxKSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIGlmIChkKSB7XG4gICAgICBjb25zdCBkb25lID0gaXNEb25lKHBsYXllciwgcSk7XG4gICAgICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICAgICAgZm9ybVxuICAgICAgICAuYm9keShcbiAgICAgICAgICBgXHUwMEE3bCR7ZC50aXRsZShxKX1cXG5cdTAwQTdyXHUwMEE3NyR7ZC5kZXNjKHEpfVxcblxcblx1MDBBNzdcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzNcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDE6ICR7ZG9uZSA/IFwiXHUwMEE3YVx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRVwiIDogYFx1MDBBN2Uke01hdGguZmxvb3IocHJvZyl9LyR7ZC5uZWVkfWB9XFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogXHUwMEE3YSR7ZC5lbWVyYWxkc30gXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXHUwMEE3N2AgK1xuICAgICAgICAgICAgKGQucmV3YXJkLmxlbmd0aCA+IDAgPyBcIiBcdTA0MzggXCIgKyBkLnJld2FyZC5tYXAoKFtpZCwgbl0pID0+IGAke2lkLnJlcGxhY2UoXCJtaW5lY3JhZnQ6XCIsIFwiXCIpLnJlcGxhY2UoXCJoczpcIiwgXCJcIil9IHgke259YCkuam9pbihcIiwgXCIpIDogXCJcIiksXG4gICAgICAgIClcbiAgICAgICAgLmJ1dHRvbihkb25lID8gXCJcdTI3MDUgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiIDogXCJcdTIzRjMgXHUwNDE1XHUwNDQ5XHUwNDUxIFx1MDQzRFx1MDQzNSBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0VcIilcbiAgICAgICAgLmJ1dHRvbihcIlx1MjFBOSBcdTA0MUVcdTA0NDJcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYgXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzMFwiKVxuICAgICAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgICAgIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGlmIChyZXMuc2VsZWN0aW9uID09PSAwKSB0dXJuSW5RdWVzdChwbGF5ZXIpO1xuICAgICAgICAgICAgZWxzZSBpZiAocmVzLnNlbGVjdGlvbiA9PT0gMSkge1xuICAgICAgICAgICAgICBzYXZlUXVlc3QocGxheWVyLCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDUxXHUwNDNELlwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cbiAgZm9ybVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0MzVcdTA0NDIuIFx1MDQxMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0M0VcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MjAxNCBcdTA0M0RcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1RENEQyBcdTA0MTJcdTA0MzdcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiKVxuICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChyZXMuc2VsZWN0aW9uID09PSAwKSBhY2NlcHRSYW5kb21RdWVzdChwbGF5ZXIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgcXVlc3RFdmVudCwgdGlja1F1ZXN0cyB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgdGlja1N0cnVjdHVyZXMgfSBmcm9tIFwiLi9zdHJ1Y3R1cmVzXCI7XG5pbXBvcnQgeyB0aWNrQ3JvcHMgfSBmcm9tIFwiLi93b3JsZFwiO1xuXG5jb25zdCBHQUlUX0RSQUlOID0gWzAsIDAuNSwgMC45LCAxLjVdO1xuXG5mdW5jdGlvbiBtb3VudE9mKHA6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgciA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKTtcbiAgICByZXR1cm4gciAmJiByLmVudGl0eVJpZGluZ09uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5lYXJieUhvcnNlcyhkaW06IGFueSwgbG9jOiBhbnksIGRpc3Q6IG51bWJlcik6IGFueVtdIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IGRpc3QsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIGlzTmlnaHQoKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9ICh3b3JsZCBhcyBhbnkpLmdldFRpbWVPZkRheSA/IHdvcmxkLmdldFRpbWVPZkRheSgpIDogMDtcbiAgICByZXR1cm4gdCA+IDEzMDAwICYmIHQgPCAyMzAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRvcFNvbGlkKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgZm9yIChsZXQgZHkgPSAxNDsgZHkgPj0gLTE0OyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkgKyBkeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgaWYgKGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGF2YVwiKSByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNodW5rIG1heSBub3QgYmUgbG9hZGVkXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLmZsb29yKHkpO1xufVxuXG5mdW5jdGlvbiBhcHBseUhvcnNlRWZmZWN0cyhoOiBhbnksIGdhaXQ6IG51bWJlciwgc3RhbWluYTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzcGVlZFwiKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoc3RhbWluYSA8PSAwIHx8IGdhaXQgPD0gMCkge1xuICAgIGlmIChzdGFtaW5hIDw9IDApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGFtcCA9IE1hdGgubWluKDMsIGdhaXQgLSAxICsgKHNob2UgJiYgc2hvZS5hbXAgPj0gMiA/IDEgOiAwKSk7XG4gIHRyeSB7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IGFtcCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHRyZWFkUGVya3MoaDogYW55LCByaWRlcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGlmICghYnIpIHJldHVybjtcbiAgY29uc3QgZGltID0gaC5kaW1lbnNpb247XG4gIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gIHRyeSB7XG4gICAgc3dpdGNoIChici5wZXJrKSB7XG4gICAgICBjYXNlIFwiaGVhbF9yaWRlclwiOlxuICAgICAgICBpZiAocmlkZXIpIHJpZGVyLmFkZEVmZmVjdChcInJlZ2VuZXJhdGlvblwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMTUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcImdsaWRlXCI6XG4gICAgICAgIGlmIChyaWRlcikge1xuICAgICAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMikgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZmlyZVwiOiB7XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCBsb2MpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGJlbG93ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCksIHk6IE1hdGguZmxvb3IobG9jLnkgLSAwLjUpLCB6OiBNYXRoLmZsb29yKGxvYy56KSB9KTtcbiAgICAgICAgICBpZiAoYmVsb3cgJiYgKGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bGF2YVwiIHx8IGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Zmxvd2luZ19sYXZhXCIpKSB7XG4gICAgICAgICAgICBjb25zdCB2ID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGxvYy54ICsgdi54ICogMC4wNSwgeTogbG9jLnkgKyAwLjEyLCB6OiBsb2MueiArIHYueiAqIDAuMDUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJuaWdodFwiOlxuICAgICAgICBpZiAoaXNOaWdodCgpKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJzaGltbWVyXCI6XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYXBwbHlTYWRkbGVBbmRMYW1wKGg6IGFueSwgcmlkZXI6IGFueSwgYnI6IGFueSk6IHZvaWQge1xuICBpZiAoYnIgJiYgYnIubXl0aGljYWwpIHF1ZXN0RXZlbnQocmlkZXIsIFwibXl0aGljXCIpO1xuICB0cnkge1xuICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IHNhZGRsZUlkOiBzdHJpbmcgfCB1bmRlZmluZWQgPSBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQ7XG4gICAgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9yYWNlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBlbHNlIGlmIChzYWRkbGVJZCA9PT0gXCJoczpzYWRkbGVfYmF0dGxlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCkgPT09IHRydWUpIHtcbiAgICBjb25zdCBuaWdodCA9IGlzTmlnaHQoKTtcbiAgICBpZiAobmlnaHQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJpZGVyLmFkZEVmZmVjdChcIm5pZ2h0X3Zpc2lvblwiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS45LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tSaWRlcnMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICBsZXQgZ2FpdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSkpO1xuICAgIGxldCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICAgIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpLmlkO1xuICAgIGNvbnN0IG1vdmluZyA9IFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4wODtcbiAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIGlmIChtb3ZpbmcgJiYgZ2FpdCA+IDApIHtcbiAgICAgIGxldCBkcmFpbiA9IEdBSVRfRFJBSU5bZ2FpdF07XG4gICAgICBpZiAodHJhaXQgPT09IFwiZmFzdFwiKSBkcmFpbiAqPSAxLjI7XG4gICAgICBpZiAodHJhaXQgPT09IFwiY2FsbVwiKSBkcmFpbiAqPSAwLjk7XG4gICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJ0b2x0XCIgJiYgZ2FpdCA9PT0gMSkgZHJhaW4gKj0gMC42O1xuICAgICAgc3QgLT0gZHJhaW47XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0ICs9IDEuNiAqIChiciAmJiBici5wZXJrID09PSBcIm1vdW50YWluXCIgPyAxLjIgOiAxKTtcbiAgICB9XG4gICAgc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0KSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIHN0KTtcbiAgICBpZiAoc3QgPD0gMCkgZ2FpdCA9IDA7XG4gICAgYXBwbHlIb3JzZUVmZmVjdHMoaCwgZ2FpdCwgc3QpO1xuICAgIHRyZWFkUGVya3MoaCwgcCk7XG4gICAgYXBwbHlTYWRkbGVBbmRMYW1wKGgsIHAsIGJyKTtcbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMEUgJHtTLkdBSVRfTkFNRVNbZ2FpdF19ICBcdTAwQTdmJHtTLmJhcihzdCwgMTAwLCA4KX0gXHUwMEE3N1x1MDQxMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q2ApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tMYXNzbygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgY29uc3QgcGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IHAgPSBwaWQgPyB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocGwpID0+IHBsLmlkID09PSBwaWQpIDogdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIHAubG9jYXRpb24ueDtcbiAgICAgICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBwLmxvY2F0aW9uLno7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICBpZiAoZGlzdCA+IDIyKSB7XG4gICAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkaXN0ID4gMi4yKSB7XG4gICAgICAgICAgZS50ZWxlcG9ydCh7IHg6IHAubG9jYXRpb24ueCArIChkeCAvIGRpc3QpICogMS44LCB5OiBwLmxvY2F0aW9uLnksIHo6IHAubG9jYXRpb24ueiArIChkeiAvIGRpc3QpICogMS44IH0pO1xuICAgICAgICAgIGUuY2xlYXJWZWxvY2l0eSgpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tEb3duZWQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfZG93bmVkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgY29uc3QgdW50aWwgPSBTLmdldE51bShoLCBTLksuZG93bmVkLCAwKTtcbiAgICAgIGlmIChEYXRlLm5vdygpID4gdW50aWwpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19kb3duZWRcIik7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQpID09PSB0cnVlKSB7XG4gICAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgICBjb25zdCBvcmlnID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgemggPSBkaW0uc3Bhd25FbnRpdHkoXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsIGxvYyk7XG4gICAgICAgICAgICBpZiAob3JpZykgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnLCBvcmlnKTtcbiAgICAgICAgICAgIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgZmFsc2UpO1xuICAgICAgICAgICAgUy5zZXROdW0oemgsIFMuSy50cnVzdCwgdHJ1c3QpO1xuICAgICAgICAgICAgaWYgKG5hbWVUYWcpIHpoLm5hbWVUYWcgPSBuYW1lVGFnO1xuICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgICAgIGRpbS5wbGF5U291bmQoXCJtb2Iuem9tYmllLmluZmVjdFwiLCBsb2MpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgY29uc3QgbGVmdCA9IE1hdGguY2VpbCgodW50aWwgLSBEYXRlLm5vdygpKSAvIDEwMDApO1xuICAgICAgICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgICAgICAgaWYgKHAuZGltZW5zaW9uLmlkICE9PSBoLmRpbWVuc2lvbi5pZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZHggPSBwLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSBwLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMTAwKSBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MkI1MCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke2xlZnR9IFx1MDQ0MS4gXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4IWApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tab21iaWVzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgZm9yIChjb25zdCB6dCBvZiBTLlpPTUJJRV9UWVBFUykge1xuICAgICAgbGV0IHpvbWJpZXM6IGFueVtdID0gW107XG4gICAgICB0cnkge1xuICAgICAgICB6b21iaWVzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHAubG9jYXRpb24sIG1heERpc3RhbmNlOiAyNiwgdHlwZTogenQgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IHogb2Ygem9tYmllcykge1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNDUpIGNvbnRpbnVlO1xuICAgICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB6LmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOSwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGggPSBob3JzZXNbMF07XG4gICAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5hcHBseURhbWFnZSgyLCB7IGNhdXNlOiBcImVudGl0eUF0dGFja1wiLCBkYW1hZ2luZ0VudGl0eTogeiB9KTtcbiAgICAgICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcImZpcmVcIikgY29udGludWU7XG4gICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc2NhbkJsb2NrKGRpbTogYW55LCBsb2M6IGFueSwgaWRzOiBzdHJpbmdbXSwgcmFkaXVzOiBudW1iZXIpOiBib29sZWFuIHtcbiAgZm9yIChsZXQgZHggPSAtcmFkaXVzOyBkeCA8PSByYWRpdXM7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IC1yYWRpdXM7IGR6IDw9IHJhZGl1czsgZHorKykge1xuICAgICAgZm9yIChsZXQgZHkgPSAwOyBkeSA8PSAyOyBkeSsrKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IobG9jLnggKyBkeCksIHk6IE1hdGguZmxvb3IobG9jLnkgKyBkeSksIHo6IE1hdGguZmxvb3IobG9jLnogKyBkeikgfSk7XG4gICAgICAgICAgaWYgKGIgJiYgaWRzLmluY2x1ZGVzKGIudHlwZUlkKSkgcmV0dXJuIHRydWU7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gdGlja0NhcmUoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBob3JzZXMgPSBuZWFyYnlIb3JzZXMoZGltLCBwLmxvY2F0aW9uLCAzNik7XG4gICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgaWYgKFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIFMuYXNzaWduVHJhaXQoaCk7XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgLy8gdGhpcnN0XG4gICAgICBsZXQgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgICAgIGNvbnN0IG5lYXJXYXRlciA9IHNjYW5CbG9jayhkaW0sIGgubG9jYXRpb24sIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCAzKTtcbiAgICAgIGlmIChuZWFyV2F0ZXIpIHRoaXJzdCA9IE1hdGgubWluKDEwMCwgdGhpcnN0ICsgMjUpO1xuICAgICAgZWxzZSB0aGlyc3QgPSBNYXRoLm1heCgwLCB0aGlyc3QgLSAyKTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50aGlyc3QsIHRoaXJzdCk7XG4gICAgICBpZiAodGhpcnN0IDwgMjApIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDgwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyB0cm91Z2hzXG4gICAgICBpZiAoc2NhbkJsb2NrKGRpbSwgaC5sb2NhdGlvbiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDMpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgICAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyAyKSk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyAxMCkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHNjYW5CbG9jayhkaW0sIGgubG9jYXRpb24sIFtcImhzOnNhbHRfbGlja1wiXSwgNCkpIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyA4KSk7XG4gICAgICB9XG4gICAgICAvLyB0ZXRoZXIgdG8gaGl0Y2hpbmcgcG9zdFxuICAgICAgY29uc3QgdGV0aGVyID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHRldGhlcikge1xuICAgICAgICBpZiAoUy5pc1JpZGRlbihoKSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgcGFydHMgPSB0ZXRoZXIuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgICAgICAgIGlmIChwYXJ0cy5sZW5ndGggPT09IDMgJiYgcGFydHMuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgICBjb25zdCBkeCA9IGgubG9jYXRpb24ueCAtIHBhcnRzWzBdO1xuICAgICAgICAgICAgY29uc3QgZHogPSBoLmxvY2F0aW9uLnogLSBwYXJ0c1syXTtcbiAgICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgICAgaWYgKGQgPiA2KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IHBhcnRzWzBdICsgKGR4IC8gZCkgKiAzLCB5OiBwYXJ0c1sxXSwgejogcGFydHNbMl0gKyAoZHogLyBkKSAqIDMgfSk7XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBmb2xsb3cgbW9kZVxuICAgICAgY29uc3QgbW9kZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAobW9kZSA9PT0gXCJmb2xsb3dcIiAmJiBTLmlzVGFtZWQoaCkpIHtcbiAgICAgICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBvd25lciA9IG93bmVySWQgPyB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocGwpID0+IHBsLmlkID09PSBvd25lcklkKSA6IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKG93bmVyICYmIG93bmVyLmRpbWVuc2lvbi5pZCA9PT0gaC5kaW1lbnNpb24uaWQpIHtcbiAgICAgICAgICBjb25zdCBkeCA9IG93bmVyLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSBvd25lci5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgIGlmIChkID4gNCAmJiBkIDwgNDApIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBkKSAqIDAuOCwgeTogb3duZXIubG9jYXRpb24ueSA+IGgubG9jYXRpb24ueSArIDEgPyBvd25lci5sb2NhdGlvbi55IDogaC5sb2NhdGlvbi55LCB6OiBoLmxvY2F0aW9uLnogKyAoZHogLyBkKSAqIDAuOCB9KTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIGZyaWVuZHNoaXAgcGFydGljbGVzXG4gICAgICBpZiAoaC5kaW1lbnNpb24uaWQgPT09IHAuZGltZW5zaW9uLmlkKSB7XG4gICAgICAgIC8vIG5vdGhpbmcgaGVhdnkgaGVyZVxuICAgICAgfVxuICAgICAgdm9pZCBicjtcbiAgICB9XG4gICAgLy8gdGV0aGVyIGNhcnRzXG4gICAgZm9yIChjb25zdCBoIG9mIG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDIwKSkge1xuICAgICAgY29uc3QgcHVsbElkID0gaC5nZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmICghcHVsbElkKSBjb250aW51ZTtcbiAgICAgIGxldCBjYXJ0czogYW55W10gPSBbXTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNhcnRzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaHNfdXRpbGl0eVwiXSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNhcnQgPSBjYXJ0cy5maW5kKChjKSA9PiBjLmlkID09PSBwdWxsSWQpO1xuICAgICAgaWYgKCFjYXJ0KSBjb250aW51ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgICBjb25zdCBieCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAyLjY7XG4gICAgICAgIGNvbnN0IGJ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDIuNjtcbiAgICAgICAgY2FydC50ZWxlcG9ydCh7IHg6IGJ4LCB5OiBoLmxvY2F0aW9uLnksIHo6IGJ6IH0sIHsgcm90YXRpb246IHsgeDogMCwgeTogaC5nZXRSb3RhdGlvbigpLnkgfSB9KTtcbiAgICAgICAgaWYgKGNhcnQudHlwZUlkID09PSBcImhzOnBsb3dcIiAmJiBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMSkge1xuICAgICAgICAgIGZvciAobGV0IGsgPSAxOyBrIDw9IDI7IGsrKykge1xuICAgICAgICAgICAgY29uc3QgZnggPSBoLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGZ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIGs7XG4gICAgICAgICAgICBjb25zdCBicCA9IHsgeDogTWF0aC5mbG9vcihmeCksIHk6IE1hdGguZmxvb3IoaC5sb2NhdGlvbi55KSwgejogTWF0aC5mbG9vcihmeikgfTtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soYnApO1xuICAgICAgICAgICAgaWYgKGIgJiYgKGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpncmFzc19ibG9ja1wiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0XCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX3BhdGhcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6ZGlydF93aXRoX3Jvb3RzXCIpKSB7XG4gICAgICAgICAgICAgIGRpbS5zZXRCbG9ja1R5cGUoYnAsIFwibWluZWNyYWZ0OmZhcm1sYW5kXCIpO1xuICAgICAgICAgICAgICBjb25zdCBhYm92ZSA9IGRpbS5nZXRCbG9jayh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0pO1xuICAgICAgICAgICAgICBpZiAoYWJvdmUgJiYgYWJvdmUudHlwZUlkICE9PSBcIm1pbmVjcmFmdDphaXJcIikgZGltLnNldEJsb2NrVHlwZSh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0sIFwibWluZWNyYWZ0OmFpclwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJ5U3Bhd25IZXJkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjEyKSBjb250aW51ZTtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBleGlzdGluZyA9IG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDQ4KS5maWx0ZXIoKGgpID0+ICFTLmlzVGFtZWQoaCkpO1xuICAgIGlmIChleGlzdGluZy5sZW5ndGggPj0gMTApIGNvbnRpbnVlO1xuICAgIGNvbnN0IHBvb2wgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDIwICsgTWF0aC5yYW5kb20oKSAqIDEyO1xuICAgIGNvbnN0IHggPSBwLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHogPSBwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHAubG9jYXRpb24ueSArIDIsIHopO1xuICAgIGNvbnN0IGNvdW50ID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDMpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHg6IHggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1LCB5LCB6OiB6ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNSB9KTtcbiAgICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICAgICAgaWYgKGkgPT09IDApIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgZS5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeCwgeSwgeiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSHVydChldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGggPSBldi5odXJ0RW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShoKSkgcmV0dXJuO1xuICBTLmFzc2lnblRyYWl0KGgpO1xuICBjb25zdCBkbWcgPSBldi5kYW1hZ2VTb3VyY2U7XG4gIGNvbnN0IGF0dGFja2VyID0gZG1nPy5kYW1hZ2luZ0VudGl0eTtcbiAgaWYgKGF0dGFja2VyICYmIGF0dGFja2VyLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIgJiYgUy5pc1RhbWVkKGgpKSB7XG4gICAgY29uc3QgY3VyID0gUy5ib25kT2YoaCk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1heCgwLCBjdXIgLSAwLjUpKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcCA9IGF0dGFja2VyIGFzIGFueTtcbiAgICAgIGlmIChwLm9uU2NyZWVuRGlzcGxheSAmJiBNYXRoLmZsb29yKGN1cikgPiBNYXRoLmZsb29yKFMuYm9uZE9mKGgpKSkge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NCBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDM3XHUwNDM4XHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDOiAke1MuYm9uZFN0YXJzKFMuYm9uZExldmVsKGgpKX1gKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25EaWUoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBkZWFkID0gZXYuZGVhZEVudGl0eTtcbiAgaWYgKCFTLmlzSG9yc2VFbnRpdHkoZGVhZCkpIHJldHVybjtcbiAgaWYgKGRlYWQuaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm47XG4gIGlmIChTLmlzQmFieShkZWFkKSkgcmV0dXJuO1xuICBpZiAoIVMuaXNUYW1lZChkZWFkKSkgcmV0dXJuO1xuICBjb25zdCBzcmMgPSBldi5kYW1hZ2VTb3VyY2U7XG4gIGNvbnN0IGtpbGxlciA9IHNyYz8uZGFtYWdpbmdFbnRpdHk7XG4gIGNvbnN0IGJ5Wm9tYmllID0gISFraWxsZXIgJiYgUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoa2lsbGVyLnR5cGVJZCk7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gZGVhZC5sb2NhdGlvbjtcbiAgICBjb25zdCBkaW0gPSBkZWFkLmRpbWVuc2lvbjtcbiAgICBjb25zdCByZXBsID0gZGltLnNwYXduRW50aXR5KGRlYWQudHlwZUlkLCBsb2MpO1xuICAgIHRyeSB7XG4gICAgICByZXBsLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgUy5tYXJrVGFtZWQocmVwbCk7XG4gICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICBjb25zdCBrZXlzID0gW1MuSy50cnVzdCwgUy5LLnRyYWl0LCBTLksucGFyZW50cywgUy5LLnNob2UsIFMuSy5zaG9lRHVyYSwgUy5LLm9yaWcsIFMuSy5tb2RlXTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBrZXlzKSB7XG4gICAgICBjb25zdCB2ID0gZGVhZC5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShrZXksIHYgYXMgYW55KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGRlYWQubmFtZVRhZykgcmVwbC5uYW1lVGFnID0gZGVhZC5uYW1lVGFnO1xuICAgIGlmIChieVpvbWJpZSkge1xuICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmluZmVjdGVkLCB0cnVlKTtcbiAgICAgIGlmICghcmVwbC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpKSB7XG4gICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnLCBkZWFkLnR5cGVJZCk7XG4gICAgICB9XG4gICAgfVxuICAgIFMuc2V0TnVtKHJlcGwsIFMuSy5kb3duZWQsIERhdGUubm93KCkgKyA2MDAwMCk7XG4gICAgcmVwbC5hZGRUYWcoXCJoc19kb3duZWRcIik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhwOiBhbnkgPSByZXBsLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgICBpZiAoaHApIGhwLnNldEN1cnJlbnRWYWx1ZSgxKTtcbiAgICAgIHJlcGwuYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgMjAwLCB7IGFtcGxpZmllcjogMTAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4yLCB6OiBsb2MueiB9KTtcbiAgICBkaW0ucGxheVNvdW5kKFwibW9iLmhvcnNlLmRlYXRoXCIsIGxvYyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tGb2xsb3coKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBmb3IgKGNvbnN0IGggb2YgbmVhcmJ5SG9yc2VzKHAuZGltZW5zaW9uLCBwLmxvY2F0aW9uLCA0MCkpIHtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSB8fCBTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChtb2RlICE9PSBcImZvbGxvd1wiIHx8ICFTLmlzVGFtZWQoaCkpIGNvbnRpbnVlO1xuICAgICAgaWYgKG1vdW50T2YocCkgJiYgbW91bnRPZihwKS5pZCA9PT0gaC5pZCkgY29udGludWU7XG4gICAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAob3duZXJJZCAhPT0gcC5pZCkgY29udGludWU7XG4gICAgICBjb25zdCBkeCA9IHAubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgIGNvbnN0IGR6ID0gcC5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICBpZiAoZCA+IDUgJiYgZCA8IDQwKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMC43LCB5OiBwLmxvY2F0aW9uLnkgPiBoLmxvY2F0aW9uLnkgKyAxLjIgPyBwLmxvY2F0aW9uLnkgOiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMC43IH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrU2hvZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXNob2VJZCB8fCAhUy5TSE9FU1tzaG9lSWRdKSBjb250aW51ZTtcbiAgICBpZiAoUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjE1KSB7XG4gICAgICBsZXQgZHVyYSA9IFMuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1tzaG9lSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgZHVyYSAtPSAxO1xuICAgICAgaWYgKGR1cmEgPD0gMCkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2VEdXJhLCB1bmRlZmluZWQpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REQyOCBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDM4XHUwNDM3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDMwXHUwNDQxXHUwNDRDIFx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMhXCIpO1xuICAgICAgICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmJyZWFrXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnNob2VEdXJhLCBkdXJhKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN0YXJ0U3lzdGVtcygpOiB2b2lkIHtcbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja1JpZGVycygpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9LCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja0xhc3NvKCk7XG4gICAgICB0aWNrRG93bmVkKCk7XG4gICAgICB0aWNrRm9sbG93KCk7XG4gICAgICB0aWNrU2hvZXMoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHRpY2tab21iaWVzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDIwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICB0aWNrQ2FyZSgpO1xuICAgICAgdHJ5U3Bhd25IZXJkKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja1F1ZXN0cygpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9LCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja0Nyb3BzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja1N0cnVjdHVyZXMoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSwgMjAwKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNob3dCb25kQ2hhbmdlKHA6IGFueSwgaDogYW55LCBvbGRMZXZlbDogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBpZiAobHZsICE9PSBvbGRMZXZlbCkge1xuICAgIGNvbnN0IHR4dCA9IGx2bCA+IG9sZExldmVsID8gYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YCA6IGBcdUQ4M0RcdURDOTQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzQlx1MDQzRTogJHtTLmJvbmRTdGFycyhsdmwpfWA7XG4gICAgdHJ5IHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcih0eHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUyB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG5jb25zdCBTVFJVQ1RfQ0QgPSBcImhzOnN0cnVjdF9jZFwiO1xuY29uc3QgTk9STUFMID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuXG5mdW5jdGlvbiBwdXQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIHR5cGU6IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGRpbS5zZXRCbG9ja1R5cGUoeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkpLCB6OiBNYXRoLmZsb29yKHopIH0sIHR5cGUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBjaHVuayBpcyBub3QgbG9hZGVkXG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDEwOyBkeSA+PSAtMTI7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmxlYXZlc1wiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpvYWtfbGVhdmVzXCIpIHtcbiAgICAgICAgcmV0dXJuIE1hdGguZmxvb3IoeSArIGR5KSArIDE7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGZpbmRTaXRlKGRpbTogYW55LCBweDogbnVtYmVyLCBweTogbnVtYmVyLCBwejogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQge1xuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgYXR0ZW1wdCA8IDY7IGF0dGVtcHQrKykge1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAyOCArIE1hdGgucmFuZG9tKCkgKiAxNDtcbiAgICBjb25zdCB4ID0gTWF0aC5mbG9vcihweCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKHB6ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcHkgKyAzLCB6KTtcbiAgICBsZXQgb2sgPSB0cnVlO1xuICAgIGxldCBzdW0gPSAwO1xuICAgIGxldCBuID0gMDtcbiAgICBmb3IgKGxldCBkeCA9IC00OyBkeCA8PSA0ICYmIG9rOyBkeCArPSAyKSB7XG4gICAgICBmb3IgKGxldCBkeiA9IC00OyBkeiA8PSA0ICYmIG9rOyBkeiArPSAyKSB7XG4gICAgICAgIGNvbnN0IGd5ID0gdG9wU29saWQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHopO1xuICAgICAgICBpZiAoTWF0aC5hYnMoZ3kgLSB5KSA+IDEpIG9rID0gZmFsc2U7XG4gICAgICAgIHN1bSArPSBneTtcbiAgICAgICAgbisrO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIW9rIHx8IG4gPT09IDApIGNvbnRpbnVlO1xuICAgIGNvbnN0IGd5ID0gTWF0aC5mbG9vcihzdW0gLyBuKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZ3JvdW5kID0gZGltLmdldEJsb2NrKHsgeCwgeTogZ3kgLSAxLCB6IH0pO1xuICAgICAgaWYgKCFncm91bmQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdDogc3RyaW5nID0gZ3JvdW5kLnR5cGVJZDtcbiAgICAgIGlmICh0LmluY2x1ZGVzKFwid2F0ZXJcIikgfHwgdC5pbmNsdWRlcyhcImxhdmFcIikgfHwgdC5pbmNsdWRlcyhcImxlYXZlc1wiKSB8fCB0ID09PSBcIm1pbmVjcmFmdDppY2VcIiB8fCB0ID09PSBcIm1pbmVjcmFmdDpwYWNrZWRfaWNlXCIpIGNvbnRpbnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIHJldHVybiB7IHgsIHk6IGd5LCB6IH07XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gY2hlc3QoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGxvb3Q6IFtzdHJpbmcsIG51bWJlcl1bXSk6IHZvaWQge1xuICBwdXQoZGltLCB4LCB5LCB6LCBcIm1pbmVjcmFmdDpjaGVzdFwiKTtcbiAgbGV0IHBsYWNlZCA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGJsazogYW55ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICBjb25zdCBjb21wID0gYmxrPy5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpID8/IGJsaz8uZ2V0Q29tcG9uZW50KFwiaW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IGNvbXA/LmNvbnRhaW5lcjtcbiAgICBpZiAoY29udGFpbmVyKSB7XG4gICAgICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgbG9vdCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnRhaW5lci5hZGRJdGVtKG5ldyBJdGVtU3RhY2soaWQsIG4pKTtcbiAgICAgICAgICBwbGFjZWQgPSB0cnVlO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKCFwbGFjZWQpIHtcbiAgICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgbG9vdCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZGltLnNwYXduSXRlbShuZXcgSXRlbVN0YWNrKGlkLCBuKSwgeyB4OiB4ICsgMC41LCB5OiB5ICsgMS4yLCB6OiB6ICsgMC41IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzcGF3bihkaW06IGFueSwgdHlwZUlkOiBzdHJpbmcsIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGJhYnkgPSBmYWxzZSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eSh0eXBlSWQsIHsgeDogeCArIDAuNSwgeSwgejogeiArIDAuNSB9KTtcbiAgICBpZiAoYmFieSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgfVxuICAgIHJldHVybiBlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIGJ1aWxkVmlsbGFnZVN0YWJsZShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19wbGFua3NcIik7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyA1LCBkeSA9PT0gMyA/IFwibWluZWNyYWZ0Om9ha19sb2dcIiA6IFwibWluZWNyYWZ0Om9ha19wbGFua3NcIik7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19zbGFiXCIpO1xuICB9XG4gIGZvciAoY29uc3QgZHggb2YgWzAsIDQsIDhdKSBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6LCBkeSA9PT0gMyA/IFwibWluZWNyYWZ0Om9ha19sb2dcIiA6IFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgcHV0KGRpbSwgeCArIDEsIHkgKyAxLCB6ICsgNCwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDcsIHkgKyAxLCB6ICsgNCwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDIsIHkgKyAxLCB6ICsgNCwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJoczp3YXRlcl90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA4LCB5ICsgMSwgeiArIDIsIFwiaHM6c2FkZGxlX3JhY2tcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDEsIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgY2hlc3QoZGltLCB4ICsgNCwgeSArIDEsIHogKyA0LCBbXG4gICAgW1wiaHM6b2F0c1wiLCA4XSxcbiAgICBbXCJtaW5lY3JhZnQ6c2FkZGxlXCIsIDFdLFxuICAgIFtcIm1pbmVjcmFmdDphcHBsZVwiLCA0XSxcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJtaW5lY3JhZnQ6bGVhZFwiLCAxXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczpmYXJyaWVyXCIsIHggKyAzLCB5ICsgMSwgeiArIDIpO1xufVxuXG5mdW5jdGlvbiBidWlsZFdpbGRQYWRkb2NrKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gMTA7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDEwOyBkeisrKSB7XG4gICAgICBjb25zdCBlZGdlID0gZHggPT09IDAgfHwgZHogPT09IDAgfHwgZHggPT09IDEwIHx8IGR6ID09PSAxMDtcbiAgICAgIGlmICghZWRnZSkgY29udGludWU7XG4gICAgICBpZiAoZHggPj0gNSAmJiBkeCA8PSA2ICYmIGR6ID09PSAwKSB7XG4gICAgICAgIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcImhzOnBhZGRvY2tfZ2F0ZVwiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMDgpIGNvbnRpbnVlO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMiwgeSwgeiArIDUsIFwiaHM6d2F0ZXJfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgOCwgeSwgeiArIDUsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5LCB6IC0gMSwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBjb25zdCBiciA9IE5PUk1BTFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBOT1JNQUwubGVuZ3RoKV07XG4gIGNvbnN0IGhvcnNlczogYW55W10gPSBbXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCBoID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgMiArIGkgKiAzLCB5ICsgMSwgeiArIDMgKyAoaSAlIDIpICogMyk7XG4gICAgaWYgKGggJiYgaSA9PT0gMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgaG9yc2VzLnB1c2goaCk7XG4gIH1cbiAgc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNSwgeSArIDEsIHogKyA3LCB0cnVlKTtcbn1cblxuZnVuY3Rpb24gYnVpbGRBYmFuZG9uZWRSYW5jaChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmICgoZHggKyBkeikgJSAyID09PSAwKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgTWF0aC5yYW5kb20oKSA8IDAuMjUgPyBcIm1pbmVjcmFmdDpjb2Fyc2VfZGlydFwiIDogXCJtaW5lY3JhZnQ6c3BydWNlX3BsYW5rc1wiKTtcbiAgICB9XG4gIH1cbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA2OyBkeisrKSB7XG4gICAgICBpZiAoZHggIT09IDAgJiYgZHggIT09IDggJiYgZHogIT09IDAgJiYgZHogIT09IDYpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c3BydWNlX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgMywgeSArIDEsIHogKyAyLCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBjaGVzdChkaW0sIHggKyA1LCB5ICsgMSwgeiArIDIsIFtcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpnb2xkX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpjb250cmFjdF9ib29rXCIsIDFdLFxuICAgIFtcImhzOm9hdF9zZWVkc1wiLCAzXSxcbiAgICBbXCJtaW5lY3JhZnQ6YnJlYWRcIiwgMl0sXG4gIF0pO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyAxLCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkTm9tYWRDYW1wKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIC8vIHR3byB3b29sIHRlbnRzXG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMTsgZHogPD0gNDsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp3aGl0ZV93b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIDEsIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBpZiAoZHggPT09IDIpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6cmVkX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp5ZWxsb3dfd29vbFwiKTtcbiAgfVxuICBmb3IgKGxldCBkeCA9IDU7IGR4IDw9IDc7IGR4KyspIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgaWYgKGR4ID09PSA2KSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0Om9yYW5nZV93b29sXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAzLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNSwgXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6LCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDYsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgMSwgW1xuICAgIFtcImhzOm9hdF9tYXNoXCIsIDFdLFxuICAgIFtcImhzOnN1Z2FyX2N1YmVcIiwgMl0sXG4gICAgW1wiaHM6b2F0c1wiLCA0XSxcbiAgICBbXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMyk7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkRGF3blNhbmN0dWFyeShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9ibG9ja1wiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gNDsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X3BpbGxhclwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA1LCB6ICsgZHosIFwibWluZWNyYWZ0Omdsb3dzdG9uZVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgMF0sIFs0LCA4XSwgWzAsIDRdLCBbOCwgNF1dKSB7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGNvbnN0IGZsb3dlcnM6IFtudW1iZXIsIG51bWJlciwgc3RyaW5nXVtdID0gW1xuICAgIFsxLCAxLCBcIm1pbmVjcmFmdDpwb3BweVwiXSwgWzcsIDEsIFwibWluZWNyYWZ0OmRhbmRlbGlvblwiXSwgWzEsIDcsIFwibWluZWNyYWZ0OmNvcm5mbG93ZXJcIl0sIFs3LCA3LCBcIm1pbmVjcmFmdDpsaWx5X29mX3RoZV92YWxsZXlcIl0sXG4gICAgWzQsIDQsIFwibWluZWNyYWZ0OnBpbmtfdHVsaXBcIl0sIFsyLCA0LCBcIm1pbmVjcmFmdDphenVyZV9ibHVldFwiXSwgWzYsIDQsIFwibWluZWNyYWZ0Om94ZXllX2RhaXN5XCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtkeCwgZHosIGZdIG9mIGZsb3dlcnMpIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIGYpO1xuICB9XG4gIGNvbnN0IGJyID0gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gXCJ1bmljb3JuXCIgOiBcInBlZ2FzdXNcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyA0KTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBc2hBbHRhcihkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OmJsYWNrc3RvbmVcIik7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1swLCAwXSwgWzgsIDBdLCBbMCwgOF0sIFs4LCA4XV0pIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgZHosIFwibWluZWNyYWZ0OnBvbGlzaGVkX2Jhc2FsdFwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6bWFnbWFcIik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzQsIDRdLCBbMywgNF0sIFs1LCA0XSwgWzQsIDNdLCBbNCwgNV1dKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OmdpbGRlZF9ibGFja3N0b25lXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDIsIHogKyA0LCBcIm1pbmVjcmFmdDpzaHJvb21saWdodFwiKTtcbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcImluZmVybmFsXCIgOiBcInBoYW50b21fc3RlZWRcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyAyKTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgY2hlc3QoZGltLCB4ICsgMSwgeSArIDEsIHogKyA3LCBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAxXSwgW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgMl1dKTtcbn1cblxuY29uc3QgQlVJTERFUlM6IHsgbmFtZTogc3RyaW5nOyB3ZWlnaHQ6IG51bWJlcjsgYnVpbGQ6IChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcikgPT4gdm9pZCB9W10gPSBbXG4gIHsgbmFtZTogXCJcdTA0MTRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDRGXCIsIHdlaWdodDogMjQsIGJ1aWxkOiBidWlsZFZpbGxhZ2VTdGFibGUgfSxcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzOFx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0M0RcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkV2lsZFBhZGRvY2sgfSxcbiAgeyBuYW1lOiBcIlx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NDdcdTA0M0VcIiwgd2VpZ2h0OiAyMCwgYnVpbGQ6IGJ1aWxkQWJhbmRvbmVkUmFuY2ggfSxcbiAgeyBuYW1lOiBcIlx1MDQxQVx1MDQzRVx1MDQ0N1x1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzBcdTA0MzNcdTA0MzVcdTA0NDBcdTA0NENcIiwgd2VpZ2h0OiAxNCwgYnVpbGQ6IGJ1aWxkTm9tYWRDYW1wIH0sXG4gIHsgbmFtZTogXCJcdTA0MjFcdTA0MzJcdTA0NEZcdTA0NDJcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkRGF3blNhbmN0dWFyeSB9LFxuICB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzMFwiLCB3ZWlnaHQ6IDksIGJ1aWxkOiBidWlsZEFzaEFsdGFyIH0sXG5dO1xuXG5mdW5jdGlvbiBwaWNrQnVpbGRlcigpOiAodHlwZW9mIEJVSUxERVJTKVtudW1iZXJdIHtcbiAgY29uc3QgdG90YWwgPSBCVUlMREVSUy5yZWR1Y2UoKHMsIGIpID0+IHMgKyBiLndlaWdodCwgMCk7XG4gIGxldCByID0gTWF0aC5yYW5kb20oKSAqIHRvdGFsO1xuICBmb3IgKGNvbnN0IGIgb2YgQlVJTERFUlMpIHtcbiAgICByIC09IGIud2VpZ2h0O1xuICAgIGlmIChyIDw9IDApIHJldHVybiBiO1xuICB9XG4gIHJldHVybiBCVUlMREVSU1swXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tTdHJ1Y3R1cmVzKCk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXJzID0gd29ybGQuZ2V0QWxsUGxheWVycygpO1xuICBpZiAocGxheWVycy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAvLyBXYW5kZXJpbmcgdHJhZGVyIHNob3dzIHVwIG5vdyBhbmQgdGhlbiBuZWFyIGEgcGxheWVyLlxuICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMjUpIHtcbiAgICBjb25zdCBwID0gcGxheWVyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwbGF5ZXJzLmxlbmd0aCldO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICAgIGNvbnN0IG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgwLCB0eXBlOiBcImhzOnRyYWRlclwiIH0pO1xuICAgICAgaWYgKG5lYXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBkaXN0ID0gMjQgKyBNYXRoLnJhbmRvbSgpICogMTA7XG4gICAgICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICAgICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMywgeik7XG4gICAgICAgIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCwgeSwgeik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREYzIFx1MDQxRFx1MDQzNVx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ1MVx1MDQzQVx1MDQ0MyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDM5IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNC5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cblxuICBsZXQgbGFzdCA9IDA7XG4gIHRyeSB7XG4gICAgbGFzdCA9ICh3b3JsZC5nZXREeW5hbWljUHJvcGVydHkoU1RSVUNUX0NEKSBhcyBudW1iZXIgfCB1bmRlZmluZWQpID8/IDA7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSAwO1xuICB9XG4gIGlmIChEYXRlLm5vdygpIC0gbGFzdCA8IDE1MDAwMCkgcmV0dXJuO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNikgcmV0dXJuO1xuXG4gIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChkaW0uaWQgIT09IFwibWluZWNyYWZ0Om92ZXJ3b3JsZFwiKSByZXR1cm47XG4gIGNvbnN0IHNpdGUgPSBmaW5kU2l0ZShkaW0sIHAubG9jYXRpb24ueCwgcC5sb2NhdGlvbi55LCBwLmxvY2F0aW9uLnopO1xuICBpZiAoIXNpdGUpIHJldHVybjtcbiAgY29uc3QgYnVpbGRlciA9IHBpY2tCdWlsZGVyKCk7XG4gIHRyeSB7XG4gICAgYnVpbGRlci5idWlsZChkaW0sIHNpdGUueCwgc2l0ZS55LCBzaXRlLnopO1xuICAgIHdvcmxkLnNldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QsIERhdGUubm93KCkpO1xuICAgIGZvciAoY29uc3QgcGwgb2YgcGxheWVycykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHBsLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZHggPSBwbC5sb2NhdGlvbi54IC0gc2l0ZS54O1xuICAgICAgICBjb25zdCBkeiA9IHBsLmxvY2F0aW9uLnogLSBzaXRlLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDExMCAqIDExMCkge1xuICAgICAgICAgIHBsLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDNBXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2J1aWxkZXIubmFtZX0gXHUwMEE3cigke3NpdGUueH0sICR7c2l0ZS55fSwgJHtzaXRlLnp9KS5gKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrLCBCbG9ja1Blcm11dGF0aW9uIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5cbmNvbnN0IENST1BTOiBSZWNvcmQ8c3RyaW5nLCB7IHN0YWdlczogbnVtYmVyIH0+ID0ge1xuICBcImhzOm9hdF9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6Y2xvdmVyX3BsYW50XCI6IHsgc3RhZ2VzOiAzIH0sXG4gIFwiaHM6c3dlZXRfY2Fycm90X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbn07XG5cbi8vIENyb3BzIGdyb3cgc3RhZ2UgYnkgc3RhZ2UuIFRoZSBzdGFnZSBpcyBzdG9yZWQgaW4gdGhlIGJsb2NrIHN0YXRlIGhzOmdyb3d0aC5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrQ3JvcHMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBieCA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi54KTtcbiAgICBjb25zdCBieSA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi55KTtcbiAgICBjb25zdCBieiA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi56KTtcbiAgICBmb3IgKGxldCBkeCA9IC0xMDsgZHggPD0gMTA7IGR4KyspIHtcbiAgICAgIGZvciAobGV0IGR6ID0gLTEwOyBkeiA8PSAxMDsgZHorKykge1xuICAgICAgICBmb3IgKGxldCBkeSA9IC0xOyBkeSA8PSAyOyBkeSsrKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0pO1xuICAgICAgICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IGluZm8gPSBDUk9QU1tiLnR5cGVJZF07XG4gICAgICAgICAgICBpZiAoIWluZm8pIGNvbnRpbnVlO1xuICAgICAgICAgICAgbGV0IHN0OiBhbnk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBzdCA9IGIucGVybXV0YXRpb24uZ2V0U3RhdGUoXCJoczpncm93dGhcIiBhcyBhbnkpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHR5cGVvZiBzdCAhPT0gXCJudW1iZXJcIiB8fCBzdCA+PSBpbmZvLnN0YWdlcyAtIDEpIGNvbnRpbnVlO1xuICAgICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjIyKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IG5leHQgPSBzdCArIDE7XG4gICAgICAgICAgICBkaW0uc2V0QmxvY2tQZXJtdXRhdGlvbih7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSwgQmxvY2tQZXJtdXRhdGlvbi5yZXNvbHZlKGIudHlwZUlkLCB7IFwiaHM6Z3Jvd3RoXCI6IG5leHQgfSBhcyBhbnkpKTtcbiAgICAgICAgICAgIGlmIChuZXh0ID09PSBpbmZvLnN0YWdlcyAtIDEgJiYgTWF0aC5yYW5kb20oKSA8IDAuNSkge1xuICAgICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGJ4ICsgZHggKyAwLjUsIHk6IGJ5ICsgZHkgKyAwLjYsIHo6IGJ6ICsgZHogKyAwLjUgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuY29uc3QgR1JBU1NfRFJPUDogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIjogMC4xLFxuICBcIm1pbmVjcmFmdDpncmFzc1wiOiAwLjEsXG4gIFwibWluZWNyYWZ0OnRhbGxfZ3Jhc3NcIjogMC4yLFxuICBcIm1pbmVjcmFmdDpmZXJuXCI6IDAuMSxcbiAgXCJtaW5lY3JhZnQ6bGFyZ2VfZmVyblwiOiAwLjIsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gb25CcmVha0Jsb2NrKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYiA9IGV2LmJsb2NrO1xuICBpZiAoIWIpIHJldHVybjtcbiAgY29uc3QgY2hhbmNlID0gR1JBU1NfRFJPUFtiLnR5cGVJZF07XG4gIGlmICghY2hhbmNlKSByZXR1cm47XG4gIGlmIChNYXRoLnJhbmRvbSgpID4gY2hhbmNlKSByZXR1cm47XG4gIHRyeSB7XG4gICAgYi5kaW1lbnNpb24uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2soXCJoczpvYXRfc2VlZHNcIiwgMSksIHsgeDogYi5sb2NhdGlvbi54ICsgMC41LCB5OiBiLmxvY2F0aW9uLnkgKyAwLjMsIHo6IGIubG9jYXRpb24ueiArIDAuNSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSW50ZXJhY3RCbG9jayhldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHAgPSBldi5wbGF5ZXI7XG4gIGNvbnN0IGIgPSBldi5ibG9jaztcbiAgaWYgKCFwIHx8ICFiIHx8IGIudHlwZUlkICE9PSBcImhzOmhpdGNoaW5nX3Bvc3RcIikgcmV0dXJuO1xuICB0cnkge1xuICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkpO1xuICAgIGNvbnN0IGggPSBob3JzZXNbMF07XG4gICAgaWYgKCFoKSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDMzQgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzguXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSwgXCJzdGF5XCIpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gKTtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjMsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzNS5gKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFNBQUFBLFFBQU8sVUFBQUMsZUFBYzs7O0FDQTlCO0FBQUEsRUFDRSxRQUFVO0FBQUEsSUFDUjtBQUFBLE1BQ0UsSUFBTTtBQUFBLE1BQ04sTUFBUSxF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WSxTQUFNLE1BQU0scURBQWtCLEdBQUcsRUFBRTtBQUNyRDtBQUFBLElBQ0Y7QUFDQSxRQUFJLE1BQU0sT0FBTyxHQUFHLE1BQU0sU0FBUztBQUNqQyxNQUFBQSxPQUFNLFlBQVksNk5BQXdIO0FBQUEsSUFDNUk7QUFDQSxRQUFJLE1BQU0sT0FBTyxHQUFHLE1BQU0sV0FBVztBQUNuQyxZQUFNLFNBQVMsTUFBTTtBQUNyQixVQUFJLENBQUMsVUFBVSxPQUFPLFdBQVcsbUJBQW9CO0FBQ3JELFlBQU0sTUFBTSxPQUFPO0FBQ25CLFVBQUk7QUFDRixRQUFDQSxPQUFjLG1CQUFtQixnQkFBZ0IsQ0FBQztBQUFBLE1BQ3JELFFBQVE7QUFBQSxNQUVSO0FBQ0EsTUFBQUEsT0FBTSxZQUFZLGlNQUErQyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQUMsS0FBSyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQUMsS0FBSyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQUMsTUFBTTtBQUFBLElBQ3RJO0FBQUEsRUFDRjtBQUFBLEVBQ0EsRUFBRSxZQUFZLENBQUMsTUFBTSxFQUFFO0FBQ3pCO0FBRUFELFFBQU8sV0FBVyxNQUFNO0FBQ3RCLEVBQUFDLE9BQU0sWUFBWSwyMEJBQTBLO0FBQzlMLEdBQUcsR0FBRzsiLAogICJuYW1lcyI6IFsid29ybGQiLCAic3lzdGVtIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAiSXRlbVN0YWNrIiwgIkFjdGlvbkZvcm1EYXRhIiwgIndvcmxkIiwgIndvcmxkIiwgInEiLCAiSXRlbVN0YWNrIiwgIkFjdGlvbkZvcm1EYXRhIiwgInN5c3RlbSIsICJoIiwgIndvcmxkIiwgInN5c3RlbSIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiZ3kiLCAiSXRlbVN0YWNrIiwgIndvcmxkIiwgInAiLCAiZGltIiwgIndvcmxkIiwgIkl0ZW1TdGFjayIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiaCIsICJ3b3JsZCIsICJ0b3BTb2xpZCIsICJzeXN0ZW0iLCAic3lzdGVtIiwgImJyIiwgInN5c3RlbSIsICJ3b3JsZCJdCn0K
