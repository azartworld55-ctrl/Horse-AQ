// src/main.ts
import { world as world9, system as system7 } from "@minecraft/server";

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
import { system as system6 } from "@minecraft/server";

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
  foal: "hs:foal"
};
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
import { world as world4, system as system4, ItemStack as ItemStack3 } from "@minecraft/server";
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
    const total = ACHIEVEMENTS.filter((a) => a.id !== "legend").every((a) => load(player)[a.id] === true);
    if (total) grant(player, "legend");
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
  "hs:sugar_cube": "\u0421\u0430\u0445\u0430\u0440\u043D\u044B\u0439 \u043A\u0443\u0431\u0438\u043A"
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
  const body = [
    `\xA7l\u{1F40E} ${entityName(h)}`,
    `\xA77\u041A\u043B\u0438\u0447\u043A\u0430: \xA7f${klichka}`,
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
    `\u{1F9E3} \u0412\u0430\u043B\u044C\u0442\u0440\u0430\u043F: \xA7f${veltrapRu} \xA77| \u{1F392} \u0421\u0443\u043C\u043A\u0438: \xA7f${bagsN}/27`,
    `\u2728 \u0417\u0430\u0447\u0430\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u0440\u043E\u043D\u0438: \xA7f${armorEnchText(h)}`,
    downed ? "\xA7c\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430! \u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C." : ""
  ].filter((l) => l.length > 0).join("\n");
  const form = new ActionFormData4().title("\u{1F4CB} \u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043B\u043E\u0448\u0430\u0434\u0438").body(body).button(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[gait]}`).button(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${modeRu}`).button("\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C").button("\u270F \u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C").button("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430\u0442\u044C (\u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u0432 \u0440\u0443\u043A\u0435)").button("\u{1F5D1} \u0421\u043D\u044F\u0442\u044C \u043F\u043E\u0434\u043A\u043E\u0432\u0443").button("\u{1F998} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B (\u0434\u043E\u0432\u0435\u0440\u0438\u0435 4+)").button("\u{1F392} \u0421\u0443\u043C\u043A\u0438 (27)").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system4.run(() => {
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
          const mf = new ModalFormData2().title("\u270F \u0418\u043C\u044F \u043B\u043E\u0448\u0430\u0434\u0438").textField("\u0418\u043C\u044F", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0412\u0435\u0442\u0435\u0440", { defaultValue: entityName(h) }).submitButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C");
          mf.show(player).then((r) => {
            if (r.canceled) return;
            const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
            if (name.length > 0) {
              system4.run(() => {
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
  { name: "\u{1F963} \u041E\u0432\u0441\u044F\u043D\u0430\u044F \u043C\u0435\u0448\u0430\u043D\u043A\u0430", base: 3, item: "hs:oat_mash", count: 1 }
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
function sellPrice(h) {
  const br = breedOfEntity(h.typeId);
  const base = br ? 10 + Math.round((br.health[0] + br.health[1]) / 8) : 8;
  return base + Math.round(bondOf(h)) * 2;
}
function openTraderMenu(player) {
  let day = 0;
  try {
    day = world4.getDay();
  } catch {
    day = 0;
  }
  const offers = TRADER_OFFERS.map((o, i) => ({ ...o, cost: dayPrice(day, i, o.base) }));
  const form = new ActionFormData4().title("\u{1F9F3} \u0411\u0440\u043E\u0434\u044F\u0447\u0438\u0439 \u041A\u043E\u043D\u043E\u0432\u043E\u0434").body(
    "\xA77\u041F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0438 \u043F\u0440\u043E\u0434\u0430\u0451\u0442 \u044F\u0439\u0446\u0430 \u043F\u043E\u0440\u043E\u0434, \u043A\u043E\u0440\u043C\u0430.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald") + `
\xA77\u0426\u0435\u043D\u044B \u0434\u043D\u044F (\u0434\u0435\u043D\u044C ${day}) \u2014 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.
` + questSummary(player)
  );
  for (const o of offers) {
    const arrow = o.cost < o.base ? "\u{1F4C9}" : o.cost > o.base ? "\u{1F4C8}" : "";
    form.button(`${o.name} \u2014 ${o.cost} ${emeraldWord(o.cost)} ${arrow}`.trim());
  }
  form.button("\u{1F434} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0443\u044E \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C");
  form.button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system4.run(() => {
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
        } else if (sel === offers.length) {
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
          grant(player, "trader");
        } else if (sel === offers.length + 1) {
          system4.run(() => openQuestMenu(player));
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
    system4.run(() => {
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
          system4.run(() => openQuestMenu(player));
        }
      } catch {
      }
    });
  });
}

// src/systems.ts
import { world as world7, system as system5 } from "@minecraft/server";

// src/structures.ts
import { world as world5, ItemStack as ItemStack4 } from "@minecraft/server";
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
  const players = world5.getAllPlayers();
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
    last = world5.getDynamicProperty(STRUCT_CD) ?? 0;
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
    world5.setDynamicProperty(STRUCT_CD, Date.now());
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
import { world as world6, ItemStack as ItemStack5, BlockPermutation } from "@minecraft/server";
var CROPS = {
  "hs:oat_crop": { stages: 4 },
  "hs:clover_plant": { stages: 3 },
  "hs:sweet_carrot_crop": { stages: 4 }
};
function tickCrops() {
  for (const p of world6.getAllPlayers()) {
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
    b.dimension.spawnItem(new ItemStack5("hs:oat_seeds", 1), { x: b.location.x + 0.5, y: b.location.y + 0.3, z: b.location.z + 0.5 });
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
        if (h.getDynamicProperty(K.mode) === "follow" || !h.getDynamicProperty(K.mode)) h.setDynamicProperty(K.mode, "stay");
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
    const t = world7.getTimeOfDay ? world7.getTimeOfDay() : 0;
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
  for (const p of world7.getAllPlayers()) {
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
    const dim = world7.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_lassoed"] });
    } catch {
      list = [];
    }
    for (const e of list) {
      const pid = e.getDynamicProperty(K.lassoBy);
      const p = pid ? world7.getAllPlayers().find((pl) => pl.id === pid) : void 0;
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
    const dim = world7.getDimension(dimName);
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
        for (const p of world7.getAllPlayers()) {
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
  for (const p of world7.getAllPlayers()) {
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
  for (const p of world7.getAllPlayers()) {
    const dim = p.dimension;
    const horses = nearbyHorses(dim, p.location, 36);
    for (const h of horses) {
      if (isBaby(h)) continue;
      assignTrait(h);
      syncHorseVisuals(h);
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
        const owner = ownerId ? world7.getAllPlayers().find((pl) => pl.id === ownerId) : void 0;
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
  }
}
function tickCarts() {
  for (const p of world7.getAllPlayers()) {
    const dim = p.dimension;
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
  for (const p of world7.getAllPlayers()) {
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
  for (const p of world7.getAllPlayers()) {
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
  for (const p of world7.getAllPlayers()) {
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
  system5.runInterval(() => {
    try {
      tickRiders();
    } catch {
    }
  }, 10);
  system5.runInterval(() => {
    try {
      tickLasso();
      tickDowned();
      tickFollow();
      tickShoes();
    } catch {
    }
  }, 10);
  system5.runInterval(() => {
    try {
      tickCarts();
    } catch {
    }
  }, 2);
  system5.runInterval(() => {
    try {
      tickZombies();
    } catch {
    }
  }, 20);
  system5.runInterval(() => {
    try {
      tickCare();
      trySpawnHerd();
    } catch {
    }
  }, 100);
  system5.runInterval(() => {
    try {
      tickQuests();
    } catch {
    }
  }, 20);
  system5.runInterval(() => {
    try {
      tickCrops();
    } catch {
    }
  }, 100);
  system5.runInterval(() => {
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
    questEvent(player, "feed");
    if (isTamed(h)) {
      recordTamedBreed(player, breedOfEntity(h.typeId)?.id);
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
      if (!player.isSneaking) system6.run(() => openTraderMenu(player));
      return;
    }
    if (target.typeId === "hs:farrier") {
      if (!player.isSneaking) system6.run(() => openFarrierMenu(player));
      return;
    }
    if (target.typeId === "hs:cart") {
      if (!player.isSneaking) system6.run(() => openCartMenu(player, target));
      return;
    }
    if (!isHorseEntity(target)) return;
    assignTrait(target);
    if (player.isSneaking) {
      system6.run(() => openHorseMenu(player, target));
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
      system6.run(() => showScroll(player));
      return;
    }
    if (id === "hs:contract_book") {
      system6.run(() => openQuestMenu(player));
      return;
    }
    if (id === "hs:name_book") {
      system6.run(() => openNameBookMenu(player));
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
  } catch {
  }
}

// src/main.ts
var PREFIX = "hs";
system7.runTimeout(() => {
  world9.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.5 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
}, 40);
startSystems();
world9.afterEvents.itemUse.subscribe((ev) => {
  try {
    onItemUse(ev);
  } catch {
  }
});
world9.afterEvents.playerInteractWithEntity.subscribe((ev) => {
  try {
    onInteractEntity(ev);
  } catch {
  }
});
world9.afterEvents.entityHurt.subscribe((ev) => {
  try {
    onHurt(ev);
  } catch {
  }
});
world9.afterEvents.entityDie.subscribe((ev) => {
  try {
    onDie(ev);
  } catch {
  }
});
world9.afterEvents.playerBreakBlock.subscribe((ev) => {
  try {
    onBreakBlock(ev);
  } catch {
  }
});
world9.afterEvents.playerInteractWithBlock.subscribe((ev) => {
  try {
    onInteractBlock(ev);
  } catch {
  }
});
system7.afterEvents.scriptEventReceive.subscribe(
  (event) => {
    if (event.id === `${PREFIX}:list`) {
      const list = BREEDS.map((b) => `${b.id} (${b.name.ru})${b.mythical ? " \u2728" : ""}`).join(", ");
      world9.sendMessage(`\xA76[${PREFIX}] \xA7r${list}`);
      return;
    }
    if (event.id === `${PREFIX}:breed`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const breed = getBreed(event.message.trim());
      if (!breed) {
        world9.sendMessage(`\xA7c[${PREFIX}] \u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043E\u0440\u043E\u0434\u044B: ${event.message}`);
        return;
      }
      const loc = player.location;
      player.dimension.spawnEntity(`hs:${breed.id}`, { x: loc.x + 2, y: loc.y, z: loc.z });
      world9.sendMessage(`\xA7a[${PREFIX}] \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043F\u043E\u0440\u043E\u0434\u0430: ${breed.name.ru}`);
      return;
    }
    if (event.id === `${PREFIX}:npc`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const npc = event.message.trim() === "farrier" ? "hs:farrier" : "hs:trader";
      const loc = player.location;
      player.dimension.spawnEntity(npc, { x: loc.x + 2, y: loc.y, z: loc.z });
      world9.sendMessage(`\xA7a[${PREFIX}] NPC \u043F\u0440\u0438\u0437\u0432\u0430\u043D: ${npc}`);
      return;
    }
    if (event.id === `${PREFIX}:help`) {
      world9.sendMessage("\xA76[hs] \xA7r/horse \u2014 \u043D\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u0430, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 /scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:struct, hs:help");
    }
    if (event.id === `${PREFIX}:struct`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const loc = player.location;
      try {
        world9.setDynamicProperty("hs:struct_cd", 0);
      } catch {
      }
      world9.sendMessage(`\xA76[hs] \xA7r\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0440\u044F\u0434\u043E\u043C \u0441 (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})...`);
    }
  },
  { namespaces: [PREFIX] }
);
system7.runTimeout(() => {
  world9.sendMessage("\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B.");
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvYWNoaWV2ZW1lbnRzLnRzIiwgIi4uLy4uLy4uL3NyYy9leHRyYXMudHMiLCAiLi4vLi4vLi4vc3JjL3N5c3RlbXMudHMiLCAiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMudHMiLCAiLi4vLi4vLi4vc3JjL3dvcmxkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IG9uSXRlbVVzZSwgb25JbnRlcmFjdEVudGl0eSB9IGZyb20gXCIuL2l0ZW1zXCI7XG5pbXBvcnQgeyBzdGFydFN5c3RlbXMsIG9uRGllLCBvbkh1cnQgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvbkJyZWFrQmxvY2ssIG9uSW50ZXJhY3RCbG9jayB9IGZyb20gXCIuL3dvcmxkXCI7XG5cbmNvbnN0IFBSRUZJWCA9IFwiaHNcIjtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3NltcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwMEE3clx1MDQzQ1x1MDQzRVx1MDQzNCB2MS41IFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRC4gXHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0OiAke0JSRUVEUy5sZW5ndGh9IChcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0NDU6ICR7TVlUSElDQUxfQlJFRURTLmxlbmd0aH0pLmApO1xufSwgNDApO1xuXG5zdGFydFN5c3RlbXMoKTtcblxud29ybGQuYWZ0ZXJFdmVudHMuaXRlbVVzZS5zdWJzY3JpYmUoKGV2OiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBvbkl0ZW1Vc2UoZXYpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckludGVyYWN0V2l0aEVudGl0eS5zdWJzY3JpYmUoKGV2OiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBvbkludGVyYWN0RW50aXR5KGV2KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn0pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlIdXJ0LnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uSHVydChldik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59KTtcblxud29ybGQuYWZ0ZXJFdmVudHMuZW50aXR5RGllLnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uRGllKGV2KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn0pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5wbGF5ZXJCcmVha0Jsb2NrLnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uQnJlYWtCbG9jayhldik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59KTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoQmxvY2suc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gIHRyeSB7XG4gICAgb25JbnRlcmFjdEJsb2NrKGV2KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn0pO1xuXG5zeXN0ZW0uYWZ0ZXJFdmVudHMuc2NyaXB0RXZlbnRSZWNlaXZlLnN1YnNjcmliZShcbiAgKGV2ZW50OiBhbnkpID0+IHtcbiAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06bGlzdGApIHtcbiAgICAgIGNvbnN0IGxpc3QgPSBCUkVFRFMubWFwKChiKSA9PiBgJHtiLmlkfSAoJHtiLm5hbWUucnV9KSR7Yi5teXRoaWNhbCA/IFwiIFx1MjcyOFwiIDogXCJcIn1gKS5qb2luKFwiLCBcIik7XG4gICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Nlske1BSRUZJWH1dIFx1MDBBN3Ike2xpc3R9YCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpicmVlZGApIHtcbiAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICBjb25zdCBicmVlZCA9IGdldEJyZWVkKGV2ZW50Lm1lc3NhZ2UudHJpbSgpKTtcbiAgICAgIGlmICghYnJlZWQpIHtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2NbJHtQUkVGSVh9XSBcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QjogJHtldmVudC5tZXNzYWdlfWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke2JyZWVkLmlkfWAsIHsgeDogbG9jLnggKyAyLCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3YVske1BSRUZJWH1dIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6ICR7YnJlZWQubmFtZS5ydX1gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9Om5wY2ApIHtcbiAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICBjb25zdCBucGMgPSBldmVudC5tZXNzYWdlLnRyaW0oKSA9PT0gXCJmYXJyaWVyXCIgPyBcImhzOmZhcnJpZXJcIiA6IFwiaHM6dHJhZGVyXCI7XG4gICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KG5wYywgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdhWyR7UFJFRklYfV0gTlBDIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRDogJHtucGN9YCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpoZWxwYCkge1xuICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoXCJcdTAwQTc2W2hzXSBcdTAwQTdyL2hvcnNlIFx1MjAxNCBcdTA0M0RcdTA0MzUgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwLCBcdTA0MzhcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgL3NjcmlwdGV2ZW50IGhzOmxpc3QsIGhzOmJyZWVkIDxpZD4sIGhzOm5wYyB0cmFkZXJ8ZmFycmllciwgaHM6c3RydWN0LCBoczpoZWxwXCIpO1xuICAgIH1cbiAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06c3RydWN0YCkge1xuICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgIHRyeSB7XG4gICAgICAgICh3b3JsZCBhcyBhbnkpLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOnN0cnVjdF9jZFwiLCAwKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W2hzXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDM4XHUwNDQxXHUwNDNBIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM5XHUwNDNBXHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0NDEgKCR7TWF0aC5mbG9vcihsb2MueCl9LCAke01hdGguZmxvb3IobG9jLnkpfSwgJHtNYXRoLmZsb29yKGxvYy56KX0pLi4uYCk7XG4gICAgfVxuICB9LFxuICB7IG5hbWVzcGFjZXM6IFtQUkVGSVhdIH0sXG4pO1xuXG5zeXN0ZW0ucnVuVGltZW91dCgoKSA9PiB7XG4gIHdvcmxkLnNlbmRNZXNzYWdlKFwiXHUwMEE3N1tcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzOCBcdTA0M0RcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTIwMTQgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mi4gXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDAsIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0NDIgXHUwNDNDXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDMyLCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQyIFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0M0VcdTA0MzIuIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0MzggXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBIFx1MDQzNFx1MDQzMFx1MDQ0RVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NEIuXCIpO1xufSwgMTAwKTtcbiIsICJ7XG4gIFwiYnJlZWRzXCI6IFtcbiAgICB7XG4gICAgICBcImlkXCI6IFwiYXJhYmlhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiQXJhYmlhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjIsIDI2XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjgsIDAuMzRdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuOV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTYsXG4gICAgICBcInNsb3RzXCI6IDksXG4gICAgICBcIndhdGVyXCI6IDAuNyxcbiAgICAgIFwidGFtZVwiOiBbMywgNV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiYXBwbGVcIixcbiAgICAgIFwicGVya1wiOiBcIm1hbmV1dmVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDIsIFwic2F0XCI6IDEuMiwgXCJ2YWxcIjogMC45NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiYWtoYWxfdGVrZVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQ0NVx1MDQzMFx1MDQzQlx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiQWtoYWwtVGVrZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjAsIDI0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuOF0sXG4gICAgICBcInNjYWxlXCI6IDEuMDIsXG4gICAgICBcInNsb3RzXCI6IDksXG4gICAgICBcIndhdGVyXCI6IDAuNDUsXG4gICAgICBcInRhbWVcIjogWzQsIDZdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOnN1Z2FyX2N1YmVcIixcbiAgICAgIFwicGVya1wiOiBcInNoaW1tZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjA0LCBcInNhdFwiOiAxLjYsIFwidmFsXCI6IDEuOSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiZnJpZXNpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjRcdTA0NDBcdTA0MzhcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkZyaWVzaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszMCwgMzRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNCwgMC4zMF0sXG4gICAgICBcImp1bXBcIjogWzAuNTUsIDAuNzVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA4LFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFs0LCA2XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpzd2VldF9jYXJyb3RcIixcbiAgICAgIFwicGVya1wiOiBcImRhcmtfcmVzaXN0XCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjEyLCBcInZhbFwiOiAwLjQyIH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJzaGlyZVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyOFx1MDQzMFx1MDQzOVx1MDQ0MFwiLCBcImVuXCI6IFwiU2hpcmVcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzQ2LCA1Ml0sXG4gICAgICBcInNwZWVkXCI6IFswLjExLCAwLjE1XSxcbiAgICAgIFwianVtcFwiOiBbMC40LCAwLjUyXSxcbiAgICAgIFwic2NhbGVcIjogMS4yNCxcbiAgICAgIFwic2xvdHNcIjogMjcsXG4gICAgICBcIndhdGVyXCI6IDAuOCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiYnJlYWRcIixcbiAgICAgIFwicGVya1wiOiBcInJhbVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IC0wLjAyLCBcInNhdFwiOiAwLjk1LCBcInZhbFwiOiAwLjYyIH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJjbHlkZXNkYWxlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFBXHUwNDNCXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDQxXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDNCXCIsIFwiZW5cIjogXCJDbHlkZXNkYWxlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFs0MCwgNDRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xMywgMC4xN10sXG4gICAgICBcImp1bXBcIjogWzAuNDIsIDAuNTVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjE4LFxuICAgICAgXCJzbG90c1wiOiAyNyxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJhcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwicmFtXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMSwgXCJzYXRcIjogMS4zNSwgXCJ2YWxcIjogMS4yNSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwibXVzdGFuZ1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxQ1x1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzM1wiLCBcImVuXCI6IFwiTXVzdGFuZ1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjcsIDAuMzRdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuOF0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTIsXG4gICAgICBcIndhdGVyXCI6IDAuNzUsXG4gICAgICBcInRhbWVcIjogWzUsIDhdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOm9hdF9zaGVhZlwiLFxuICAgICAgXCJwZXJrXCI6IFwicGxhaW5zXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMSwgXCJzYXRcIjogMC42NSwgXCJ2YWxcIjogMS4wNSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiYXBwYWxvb3NhXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDNGXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDMwXCIsIFwiZW5cIjogXCJBcHBhbG9vc2FcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI0LCAyOF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI1LCAwLjMxXSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjk1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsyLCA0XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJjYXJyb3RcIixcbiAgICAgIFwicGVya1wiOiBcImFnaWxlXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHtcbiAgICAgICAgXCJodWVcIjogMC4wOCxcbiAgICAgICAgXCJzYXRcIjogMC4yMixcbiAgICAgICAgXCJ2YWxcIjogMi42LFxuICAgICAgICBcInBhdHRlcm5cIjogXCJzcG90c1wiLFxuICAgICAgICBcImRlbnNpdHlcIjogMC4xNixcbiAgICAgICAgXCJzcG90XCI6IHsgXCJodWVcIjogMC4wNywgXCJzYXRcIjogMC40LCBcInZhbFwiOiAwLjI4IH1cbiAgICAgIH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhbmRhbHVzaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBbmRhbHVzaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzJdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNCwgMC4zMF0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wNCxcbiAgICAgIFwic2xvdHNcIjogMTIsXG4gICAgICBcIndhdGVyXCI6IDAuOCxcbiAgICAgIFwidGFtZVwiOiBbMywgNV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6b2F0X21hc2hcIixcbiAgICAgIFwicGVya1wiOiBcImJyYXZlXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjA3LCBcInZhbFwiOiAxLjcsIFwicGF0dGVyblwiOiBcImRhcHBsZVwiLCBcImRlbnNpdHlcIjogMC4zNCB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaWNlbGFuZGljXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDE4XHUwNDQxXHUwNDNCXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJJY2VsYW5kaWNcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjE4LCAwLjI0XSxcbiAgICAgIFwianVtcFwiOiBbMC41LCAwLjY1XSxcbiAgICAgIFwic2NhbGVcIjogMC45LFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS40LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpjbG92ZXJcIixcbiAgICAgIFwicGVya1wiOiBcInRvbHRcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjA3LCBcInNhdFwiOiAwLjksIFwidmFsXCI6IDEuNzUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImhhZmxpbmdlclwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyNVx1MDQzMFx1MDQzOVx1MDQ0NFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzM1x1MDQzNVx1MDQ0MFwiLCBcImVuXCI6IFwiSGFmbGluZ2VyXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xOCwgMC4yMl0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC43NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTIsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDJdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcInN1Z2FyXCIsXG4gICAgICBcInBlcmtcIjogXCJtb3VudGFpblwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IC0wLjAwNSwgXCJzYXRcIjogMS42LCBcInZhbFwiOiAxLjM1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJ1bmljb3JuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDE1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXCIsIFwiZW5cIjogXCJVbmljb3JuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszNCwgMzhdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuNzUsIDAuOTVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjk1LFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4xLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fYXBwbGVcIixcbiAgICAgIFwicGVya1wiOiBcImhlYWxfcmlkZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wMywgXCJ2YWxcIjogMy4yIH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJwZWdhc3VzXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxXCIsIFwiZW5cIjogXCJQZWdhc3VzXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyOCwgMzJdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuODUsIDEuMDVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9jYXJyb3RcIixcbiAgICAgIFwicGVya1wiOiBcImdsaWRlXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDgsIFwidmFsXCI6IDIuNCB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaW5mZXJuYWxcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MThcdTA0M0RcdTA0NDRcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXCIsIFwiZW5cIjogXCJJbmZlcm5hbCBTdGVlZFwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzQsIDQwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjgsIDAuMzRdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuODVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA1LFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMC4xLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fYXBwbGVcIixcbiAgICAgIFwicGVya1wiOiBcImZpcmVcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDMsIFwic2F0XCI6IDEuNCwgXCJ2YWxcIjogMC41NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwicGhhbnRvbV9zdGVlZFwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxQlx1MDQ0M1x1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0MzBcdTA0M0RcdTA0NDJcdTA0M0VcdTA0M0NcIiwgXCJlblwiOiBcIk1vb25saXQgUGhhbnRvbVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjYsIDAuMzJdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuODVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAwLjksXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9jYXJyb3RcIixcbiAgICAgIFwicGVya1wiOiBcIm5pZ2h0XCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjYsIFwic2F0XCI6IDAuNSwgXCJ2YWxcIjogMS4zIH1cbiAgICB9XG4gIF1cbn1cbiIsICJpbXBvcnQgZGF0YSBmcm9tIFwiLi9icmVlZHMuanNvblwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEJyZWVkIHtcbiAgaWQ6IHN0cmluZztcbiAgbmFtZTogeyBydTogc3RyaW5nOyBlbjogc3RyaW5nIH07XG4gIGhlYWx0aDogW251bWJlciwgbnVtYmVyXTtcbiAgc3BlZWQ6IFtudW1iZXIsIG51bWJlcl07XG4gIGp1bXA6IFtudW1iZXIsIG51bWJlcl07XG4gIHNjYWxlOiBudW1iZXI7XG4gIHNsb3RzOiBudW1iZXI7XG4gIHdhdGVyOiBudW1iZXI7XG4gIHRhbWU6IFtudW1iZXIsIG51bWJlcl07XG4gIGZhdm9yaXRlOiBzdHJpbmc7XG4gIHBlcms6IHN0cmluZztcbiAgbXl0aGljYWw6IGJvb2xlYW47XG4gIGNvYXQ6IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xufVxuXG5leHBvcnQgY29uc3QgTkFNRVNQQUNFID0gXCJoc1wiO1xuXG5leHBvcnQgY29uc3QgQlJFRURTOiByZWFkb25seSBCcmVlZFtdID0gZGF0YS5icmVlZHMgYXMgdW5rbm93biBhcyBCcmVlZFtdO1xuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRFbnRpdHlJZChicmVlZDogQnJlZWQpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7TkFNRVNQQUNFfToke2JyZWVkLmlkfWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCcmVlZChpZDogc3RyaW5nKTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IGlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkT2ZFbnRpdHkodHlwZUlkOiBzdHJpbmcpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIGlmICghdHlwZUlkLnN0YXJ0c1dpdGgoYCR7TkFNRVNQQUNFfTpgKSkgcmV0dXJuIHVuZGVmaW5lZDtcbiAgcmV0dXJuIGdldEJyZWVkKHR5cGVJZC5zbGljZShOQU1FU1BBQ0UubGVuZ3RoICsgMSkpO1xufVxuXG5leHBvcnQgY29uc3QgTVlUSElDQUxfQlJFRURTOiByZWFkb25seSBCcmVlZFtdID0gQlJFRURTLmZpbHRlcigoYikgPT4gYi5teXRoaWNhbCk7XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgTVlUSElDQUxfQlJFRURTLCBicmVlZE9mRW50aXR5LCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgb3BlbkhvcnNlTWVudSwgb3BlblRyYWRlck1lbnUsIG9wZW5GYXJyaWVyTWVudSwgc2hvd1Njcm9sbCB9IGZyb20gXCIuL3VpXCI7XG5pbXBvcnQgeyBzaG93Qm9uZENoYW5nZSB9IGZyb20gXCIuL3N5c3RlbXNcIjtcbmltcG9ydCB7IG9wZW5RdWVzdE1lbnUsIHF1ZXN0RXZlbnQgfSBmcm9tIFwiLi9xdWVzdHNcIjtcbmltcG9ydCB7IG9wZW5OYW1lQm9va01lbnUsIG9wZW5DYXJ0TWVudSwgZXF1aXBWZWx0cmFwLCBzeW5jSG9yc2VWaXN1YWxzIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyBncmFudCwgcmVjb3JkVGFtZWRCcmVlZCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuXG5jb25zdCBCUkVFRElOR19GT09EUyA9IG5ldyBTZXQoW1wiaHM6b2F0X21hc2hcIiwgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCBcImhzOnN1Z2FyX2N1YmVcIiwgXCJoczpzd2VldF9jYXJyb3RcIl0pO1xuXG5mdW5jdGlvbiBjb25zdW1lSGVsZChwbGF5ZXI6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICBjb25zdCBjdXIgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICBpZiAoY3VyICYmIGN1ci50eXBlSWQgPT09IGl0ZW1TdGFjay50eXBlSWQpIHtcbiAgICAgIGlmIChjdXIuYW1vdW50ID4gMSkge1xuICAgICAgICBjdXIuYW1vdW50IC09IDE7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgY3VyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGZhdm9yaXRlT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKGJyKSByZXR1cm4gYnIuZmF2b3JpdGU7XG4gIHJldHVybiBTLkJSRUVEX0ZPT0RbaC50eXBlSWRdID8/IFwibWluZWNyYWZ0OmFwcGxlXCI7XG59XG5cbmZ1bmN0aW9uIHRyeUJyZWVkKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGlmICghQlJFRURJTkdfRk9PRFMuaGFzKGl0ZW1JZCkpIHJldHVybiBmYWxzZTtcbiAgaWYgKFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG90aGVyID0gcGxheWVyLmRpbWVuc2lvblxuICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgaWYgKGUuaWQgPT09IGguaWQgfHwgUy5pc0JhYnkoZSkgfHwgIVMuaXNUYW1lZChlKSB8fCBlLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDptdWxlXCIgfHwgZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRvbmtleVwiKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCB0ID0gUy5nZXROdW0oZSwgXCJoczpicmVkX3JlYWR5XCIsIDApO1xuICAgICAgcmV0dXJuIG5vdyAtIHQgPCAyMDAwMCAmJiBub3cgLSB0ID4gMTAwMDtcbiAgICB9KTtcbiAgaWYgKG90aGVyKSB7XG4gICAgLy8gdmFuaWxsYS1zdHlsZSA1MC81MCBicmVlZCBpbmhlcml0YW5jZSB3aXRob3V0IGh5YnJpZHNcbiAgICBjb25zdCBhID0gYnJlZWRPZkVudGl0eShvdGhlci50eXBlSWQpO1xuICAgIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBsZXQgY2hpbGRUeXBlID0gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICBpZiAoYSB8fCBiKSB7XG4gICAgICBjb25zdCBwaWNrID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IGEgPz8gYiA6IGIgPz8gYTtcbiAgICAgIGlmIChwaWNrKSBjaGlsZFR5cGUgPSBgaHM6JHtwaWNrLmlkfWA7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHtcbiAgICAgIHg6IChoLmxvY2F0aW9uLnggKyBvdGhlci5sb2NhdGlvbi54KSAvIDIsXG4gICAgICB5OiBNYXRoLm1heChoLmxvY2F0aW9uLnksIG90aGVyLmxvY2F0aW9uLnkpLFxuICAgICAgejogKGgubG9jYXRpb24ueiArIG90aGVyLmxvY2F0aW9uLnopIC8gMixcbiAgICB9O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiYWJ5ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShjaGlsZFR5cGUsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBiYWJ5LnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzLCBgJHtTLmVudGl0eU5hbWUob3RoZXIpfSAoJHtTLmJyZWVkTGFiZWwob3RoZXIpfSkgKyAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSlgKTtcbiAgICAgIFMuYXNzaWduVHJhaXQoYmFieSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmJyZWF0aFwiKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0E6ICR7Uy5icmVlZExhYmVsKGJhYnkpfSFgKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJicmVlZGVyXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIG90aGVyLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgRGF0ZS5ub3coKSk7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzlFIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDNBIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MzZcdTA0MzUgXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGZlZWRIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtU3RhY2s6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBpZiAoZG93bmVkKSB7XG4gICAgaWYgKCFTLkZPT0RTW2lkXSAmJiBpZCAhPT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIpIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDIVwiKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWF4KDEsIGhwLmVmZmVjdGl2ZU1heCAvIDIpKTtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmRvd25lZCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdW5kZWZpbmVkKTtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCEgXHUwNDE2XHUwNDM4XHUwNDM3XHUwNDNEXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDMuYCk7XG4gICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzYXZlXCIpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIC8vIGN1cmUgem9tYmllIGhvcnNlXG4gIGlmIChoLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIgJiYgKGlkID09PSBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiB8fCBpZCA9PT0gXCJoczpvYXRfbWFzaFwiKSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvcmlnID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgIGNvbnN0IGN1cmVkID0gaC5kaW1lbnNpb24uc3Bhd25FbnRpdHkob3JpZywgbG9jKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGN1cmVkLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBTLm1hcmtUYW1lZChjdXJlZCk7XG4gICAgICBjdXJlZC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICAgIFMuc2V0TnVtKGN1cmVkLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgIGlmIChuYW1lVGFnKSBjdXJlZC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgIGgucmVtb3ZlKCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzOFx1MDQ0MVx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtTLmJyZWVkTGFiZWwoY3VyZWQpfSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBjb25zdCBmb29kID0gUy5GT09EU1tpZF07XG4gIGlmICghZm9vZCkgcmV0dXJuIGZhbHNlO1xuICAvLyBicmVlZGluZyAodGFtZWQgYWR1bHRzKVxuICBpZiAodHJ5QnJlZWQocGxheWVyLCBoLCBpZCkpIHtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIGZvb2QuaGVhbCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgMTUpKTtcbiAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCkgKyA2KSk7XG4gICAgaWYgKFMuaXNCYWJ5KGgpKSB7XG4gICAgICBTLnNldE51bShoLCBTLksuZm9hbEZlZCwgUy5nZXROdW0oaCwgUy5LLmZvYWxGZWQsIDApICsgMSk7XG4gICAgfVxuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuZWF0XCIpO1xuICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJmZWVkXCIpO1xuICAgIGlmIChTLmlzVGFtZWQoaCkpIHtcbiAgICAgIHJlY29yZFRhbWVkQnJlZWQocGxheWVyLCBicmVlZE9mRW50aXR5KGgudHlwZUlkKT8uaWQpO1xuICAgICAgY29uc3QgZmF2ID0gZmF2b3JpdGVPZihoKTtcbiAgICAgIGNvbnN0IG9sZExldmVsID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICBjb25zdCBnYWluID0gZmF2ID09PSBpZCA/IGZvb2QuYm9uZCAqIDIgOiBmb29kLmJvbmQ7XG4gICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgZ2FpbikpO1xuICAgICAgaWYgKCFoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICBzaG93Qm9uZENoYW5nZShwbGF5ZXIsIGgsIG9sZExldmVsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig0LjksIFMuYm9uZE9mKGgpICsgZm9vZC5ib25kICogKGZhdm9yaXRlT2YoaCkgPT09IGlkID8gMiA6IDEpICogMC42KSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5icmVlZExhYmVsKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQzNTogJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9IChcdTA0NDFcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDRDKWApO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkludGVyYWN0RW50aXR5KGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVyID0gZXYucGxheWVyO1xuICBjb25zdCB0YXJnZXQgPSBldi50YXJnZXQ7XG4gIGlmICghcGxheWVyIHx8ICF0YXJnZXQpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczp0cmFkZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6ZmFycmllclwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5GYXJyaWVyTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6Y2FydFwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5DYXJ0TWVudShwbGF5ZXIsIHRhcmdldCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoIVMuaXNIb3JzZUVudGl0eSh0YXJnZXQpKSByZXR1cm47XG4gICAgUy5hc3NpZ25UcmFpdCh0YXJnZXQpO1xuICAgIGlmIChwbGF5ZXIuaXNTbmVha2luZykge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuSG9yc2VNZW51KHBsYXllciwgdGFyZ2V0KSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGhlbGQgPSBldi5pdGVtU3RhY2s7XG4gICAgaWYgKGhlbGQpIHtcbiAgICAgIGlmIChTdHJpbmcoaGVsZC50eXBlSWQpLnN0YXJ0c1dpdGgoXCJoczp2ZWx0cmFwX1wiKSkge1xuICAgICAgICBlcXVpcFZlbHRyYXAocGxheWVyLCB0YXJnZXQsIGhlbGQudHlwZUlkLCAoKSA9PiBjb25zdW1lSGVsZChwbGF5ZXIsIGhlbGQpKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZmVlZEhvcnNlKHBsYXllciwgdGFyZ2V0LCBoZWxkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHJlbGVhc2VMYXNzbyhwbGF5ZXI6IGFueSk6IGJvb2xlYW4ge1xuICBsZXQgcmVsZWFzZWQgPSBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xhc3NvZWRcIl0gfSk7XG4gICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgIGlmIChlLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSkgPT09IHBsYXllci5pZCkge1xuICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCB1bmRlZmluZWQpO1xuICAgICAgICByZWxlYXNlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAocmVsZWFzZWQpIHtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MUJcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNFLlwiKTtcbiAgfVxuICByZXR1cm4gcmVsZWFzZWQ7XG59XG5cbmZ1bmN0aW9uIHVzZUxhc3NvKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGlmIChyZWxlYXNlTGFzc28ocGxheWVyKSkgcmV0dXJuO1xuICBsZXQgaGl0czogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBoaXRzID0gcGxheWVyLmdldEVudGl0aWVzRnJvbVZpZXdEaXJlY3Rpb24oeyBtYXhEaXN0YW5jZTogMTQgfSk7XG4gIH0gY2F0Y2gge1xuICAgIGhpdHMgPSBbXTtcbiAgfVxuICBmb3IgKGNvbnN0IGhpdCBvZiBoaXRzKSB7XG4gICAgY29uc3QgZSA9IGhpdC5lbnRpdHk7XG4gICAgaWYgKCFlIHx8IFMuTEFTU09fREVOWS5oYXMoZS50eXBlSWQpKSBjb250aW51ZTtcbiAgICBpZiAoUy5IT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpKSByZXR1cm47XG4gICAgaWYgKCFTLkxBU1NPX0FMTE9XLmluY2x1ZGVzKGUudHlwZUlkKSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGUuYWRkVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCBwbGF5ZXIuaWQpO1xuICAgICAgaWYgKFMuWk9NQklFX1RZUEVTLmluY2x1ZGVzKGUudHlwZUlkKSkgcXVlc3RFdmVudChwbGF5ZXIsIFwiem9tYmllXCIpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MUZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0M0RcdTA0M0UhIFx1MDQxOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNFXHUwNDQyXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDLlwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI2XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzRFx1MDQzNSBcdTA0M0RcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzAgKFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDM3XHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQ0QykuXCIpO1xuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbn1cblxuZnVuY3Rpb24gY3ljbGVHYWl0KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZyA9IChNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSkgKyAxKSAlIDQ7XG4gIFMuc2V0TnVtKGgsIFMuSy5nYWl0LCBnKTtcbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW2ddfWApO1xufVxuXG5mdW5jdGlvbiB0cnlSYW0ocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBoZWF2eSA9IGJyICYmIChici5wZXJrID09PSBcInJhbVwiIHx8IGJyLmlkID09PSBcImFuZGFsdXNpYW5cIik7XG4gIGlmICghaGVhdnkpIHJldHVybjtcbiAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgbGlzdCA9IGguZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiA1IH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gIGNvbnN0IGZ4ID0gLU1hdGguc2luKHJvdCk7XG4gIGNvbnN0IGZ6ID0gTWF0aC5jb3Mocm90KTtcbiAgbGV0IGhpdCA9IGZhbHNlO1xuICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgIGlmIChlLmlkID09PSBoLmlkIHx8IGUuaWQgPT09IHBsYXllci5pZCkgY29udGludWU7XG4gICAgaWYgKFMuSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKSB8fCBlLnR5cGVJZCA9PT0gXCJoczpjYXJ0XCIgfHwgZS50eXBlSWQgPT09IFwiaHM6Y2FycmlhZ2VcIiB8fCBlLnR5cGVJZCA9PT0gXCJoczpwbG93XCIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGR4ID0gZS5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgIGNvbnN0IGR6ID0gZS5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgIGNvbnN0IGRvdCA9IGR4ICogZnggKyBkeiAqIGZ6O1xuICAgIGlmIChkb3QgPCAwLjUpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBlLmFwcGx5S25vY2tiYWNrKHsgeDogKGR4IC8gTWF0aC5tYXgoMSwgZG90KSkgKiAxLjYgKyBmeCAqIDEuMiwgejogKGR6IC8gTWF0aC5tYXgoMSwgZG90KSkgKiAxLjYgKyBmeiAqIDEuMiB9LCAwLjUpO1xuICAgICAgZS5hcHBseURhbWFnZSg2LCB7IGNhdXNlOiBcImVudGl0eUF0dGFja1wiLCBkYW1hZ2luZ0VudGl0eTogcGxheWVyIH0pO1xuICAgICAgaGl0ID0gdHJ1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBpZiAoaGl0KSB7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCArIGZ4ICogMS41LCB5OiBoLmxvY2F0aW9uLnkgKyAxLCB6OiBoLmxvY2F0aW9uLnogKyBmeiAqIDEuNSB9KTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmF0dGFja1wiKTtcbiAgfVxufVxuXG5mdW5jdGlvbiB1c2VIb3JuKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRpbSA9IHBsYXllci5kaW1lbnNpb247XG4gIGxldCBib3VuZDogYW55IHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGJvdW5kID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDk2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSkuZmluZCgoZTogYW55KSA9PiB7XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICAgICAgcmV0dXJuIGJyICYmIGJyLm15dGhpY2FsICYmIFMuaXNUYW1lZChlKTtcbiAgICB9KTtcbiAgfSBjYXRjaCB7XG4gICAgYm91bmQgPSB1bmRlZmluZWQ7XG4gIH1cbiAgaWYgKGJvdW5kKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJvdCA9IHBsYXllci5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICBib3VuZC50ZWxlcG9ydCh7IHg6IHBsYXllci5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDMsIHk6IHBsYXllci5sb2NhdGlvbi55LCB6OiBwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiAzIH0pO1xuICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgYm91bmQubG9jYXRpb24pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhaWQuaG9yblwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggJHtTLmVudGl0eU5hbWUoYm91bmQpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDIwXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDNDIWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBiciA9IE1ZVEhJQ0FMX0JSRUVEU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBNWVRISUNBTF9CUkVFRFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgY29uc3Qgcm90ID0gcGxheWVyLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICBjb25zdCBsb2MgPSB7IHg6IHBsYXllci5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDQsIHk6IHBsYXllci5sb2NhdGlvbi55LCB6OiBwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiA0IH07XG4gICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCBsb2MpO1xuICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgUy5tYXJrVGFtZWQoZSk7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgUy5zZXROdW0oZSwgUy5LLnRydXN0LCAzKTtcbiAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYWlkLmhvcm5cIik7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNCOiAke2JyLm5hbWUucnV9IWApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB1c2VDYXJ0KHBsYXllcjogYW55LCBpdGVtSWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBlbnRpdHlJZCA9IGl0ZW1JZCA9PT0gXCJoczpjYXJ0XCIgPyBcImhzOmNhcnRcIiA6IGl0ZW1JZCA9PT0gXCJoczpjYXJyaWFnZVwiID8gXCJoczpjYXJyaWFnZVwiIDogXCJoczpwbG93XCI7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgIGNvbnN0IGNhcnQgPSBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGVudGl0eUlkLCB7IHg6IGxvYy54LCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgY29uc3QgcmlkaW5nID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgIGxldCBob3JzZSA9IHJpZGluZz8uZW50aXR5UmlkaW5nT247XG4gICAgaWYgKCFob3JzZSB8fCAhUy5pc0hvcnNlRW50aXR5KGhvcnNlKSkge1xuICAgICAgaG9yc2UgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbmQoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgICB9XG4gICAgaWYgKGhvcnNlKSB7XG4gICAgICBob3JzZS5zZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIsIGNhcnQuaWQpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REVERSAke1MuZW50aXR5TmFtZShjYXJ0KX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguYCk7XG4gICAgICBncmFudChwbGF5ZXIsIFwiY2FydFwiKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMC4gXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgfVxuICAgIHBsYXllci5wbGF5U291bmQoXCJibG9jay53b29kLnBsYWNlXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JdGVtVXNlKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVyID0gZXYuc291cmNlO1xuICBjb25zdCBpdGVtU3RhY2sgPSBldi5pdGVtU3RhY2s7XG4gIGlmICghcGxheWVyIHx8ICFpdGVtU3RhY2spIHJldHVybjtcbiAgY29uc3QgaWQgPSBpdGVtU3RhY2sudHlwZUlkO1xuICB0cnkge1xuICAgIGlmIChpZCA9PT0gXCJoczp3aGlwXCIpIHtcbiAgICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICAgIGNvbnN0IGggPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgICAgaWYgKGggJiYgUy5pc0hvcnNlRW50aXR5KGgpKSB7XG4gICAgICAgIGN5Y2xlR2FpdChwbGF5ZXIsIGgpO1xuICAgICAgICB0cnlSYW0ocGxheWVyLCBoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IG5lYXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgIC5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gICAgICAgIGlmIChuZWFyKSBjeWNsZUdhaXQocGxheWVyLCBuZWFyKTtcbiAgICAgICAgZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDIgXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0MSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEUgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmxhc3NvXCIpIHtcbiAgICAgIHVzZUxhc3NvKHBsYXllcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpteXRoaWNfaG9yblwiKSB7XG4gICAgICB1c2VIb3JuKHBsYXllcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpob3JzZV9zY3JvbGxcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBzaG93U2Nyb2xsKHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6Y29udHJhY3RfYm9va1wiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpuYW1lX2Jvb2tcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuTmFtZUJvb2tNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6c2FkZGxlX2xhbXBcIikge1xuICAgICAgY29uc3QgbmVhciA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICAgICAgaWYgKG5lYXIpIHtcbiAgICAgICAgbmVhci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhbXAsIHRydWUpO1xuICAgICAgICBzeW5jSG9yc2VWaXN1YWxzKG5lYXIpO1xuICAgICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDQTEgXHUwNDI0XHUwNDNFXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQzRlx1MDQzQlx1MDQ1MVx1MDQzRCBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDM1OiAke1MuZW50aXR5TmFtZShuZWFyKX1gKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0ExIFx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQy5cIik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpjYXJ0XCIgfHwgaWQgPT09IFwiaHM6Y2FycmlhZ2VcIiB8fCBpZCA9PT0gXCJoczpwbG93XCIpIHtcbiAgICAgIHVzZUNhcnQocGxheWVyLCBpZCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgeyBnZXRCcmVlZCB9O1xuIiwgImltcG9ydCB7IEVudGl0eSwgUGxheWVyLCB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBCcmVlZCwgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuZXhwb3J0IGNvbnN0IEsgPSB7XG4gIHRydXN0OiBcImhzOnRydXN0XCIsXG4gIHN0YW1pbmE6IFwiaHM6c3RhbWluYVwiLFxuICB0aGlyc3Q6IFwiaHM6dGhpcnN0XCIsXG4gIGdhaXQ6IFwiaHM6Z2FpdFwiLFxuICBkb3duZWQ6IFwiaHM6ZG93bmVkXCIsXG4gIGluZmVjdGVkOiBcImhzOmluZmVjdGVkXCIsXG4gIG9yaWc6IFwiaHM6b3JpZ1wiLFxuICB0YW1lZDogXCJoczp0YW1lZFwiLFxuICBwYXJlbnRzOiBcImhzOnBhcmVudHNcIixcbiAgbW9kZTogXCJoczptb2RlXCIsXG4gIG93bmVyOiBcImhzOm93bmVyXCIsXG4gIHNob2U6IFwiaHM6c2hvZVwiLFxuICBzaG9lRHVyYTogXCJoczpzaG9lX2R1cmFcIixcbiAgbGFtcDogXCJoczpsYW1wXCIsXG4gIHRldGhlcjogXCJoczp0ZXRoZXJcIixcbiAgbGFzc286IFwiaHM6bGFzc29cIixcbiAgbGFzc29CeTogXCJoczpsYXNzb19ieVwiLFxuICB0cmFpdDogXCJoczp0cmFpdFwiLFxuICBmb2FsRmVkOiBcImhzOmZvYWxfZmVkXCIsXG4gIHhwOiBcImhzOnhwX3NwZWVkXCIsXG4gIG5hbWU6IFwiaHM6bmFtZVwiLFxuICBwdWxsOiBcImhzOnB1bGxcIixcbiAgdmVsdHJhcDogXCJoczp2ZWx0cmFwXCIsXG4gIHF1ZXN0OiBcImhzOnF1ZXN0XCIsXG4gIGxhc3RRdWVzdDogXCJoczpsYXN0cXVlc3RcIixcbiAgbGFzdFBvczogXCJoczpsYXN0cG9zXCIsXG4gIGhvbWU6IFwiaHM6aG9tZVwiLFxuICBhY2g6IFwiaHM6YWNoXCIsXG4gIGJyZWVkczogXCJoczp0YW1lZF9icmVlZHNcIixcbiAgYXJtb3JFbmNoOiBcImhzOmFybW9yX2VuY2hcIixcbiAgYmFnczogXCJoczpiYWdzXCIsXG4gIGZvYWw6IFwiaHM6Zm9hbFwiLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGNvbnN0IFZFTFRSQVBTID0gW1xuICBcIndoaXRlXCIsIFwib3JhbmdlXCIsIFwibWFnZW50YVwiLCBcImxpZ2h0X2JsdWVcIiwgXCJ5ZWxsb3dcIiwgXCJsaW1lXCIsIFwicGlua1wiLCBcImdyYXlcIixcbiAgXCJsaWdodF9ncmF5XCIsIFwiY3lhblwiLCBcInB1cnBsZVwiLCBcImJsdWVcIiwgXCJicm93blwiLCBcImdyZWVuXCIsIFwicmVkXCIsIFwiYmxhY2tcIixcbl0gYXMgY29uc3Q7XG5cbmV4cG9ydCBmdW5jdGlvbiB2ZWx0cmFwSW5kZXgoaXRlbUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBpZiAoIWl0ZW1JZC5zdGFydHNXaXRoKFwiaHM6dmVsdHJhcF9cIikpIHJldHVybiAwO1xuICBjb25zdCBjID0gaXRlbUlkLnNsaWNlKFwiaHM6dmVsdHJhcF9cIi5sZW5ndGgpO1xuICBjb25zdCBpID0gVkVMVFJBUFMuaW5kZXhPZihjIGFzICh0eXBlb2YgVkVMVFJBUFMpW251bWJlcl0pO1xuICByZXR1cm4gaSA8IDAgPyAwIDogaSArIDE7XG59XG5cbmV4cG9ydCBjb25zdCBIT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuICAuLi5CUkVFRFMubWFwKChiKSA9PiBgaHM6JHtiLmlkfWApLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBWQU5JTExBX0hPUlNFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6aG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6ZG9ua2V5XCIsXG4gIFwibWluZWNyYWZ0Om11bGVcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsXG5dKTtcblxuZXhwb3J0IGNvbnN0IFpPTUJJRV9UWVBFUyA9IFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG5dO1xuXG5leHBvcnQgY29uc3QgTEFTU09fQUxMT1cgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25cIixcbiAgXCJtaW5lY3JhZnQ6c3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OmNhdmVfc3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6c2xpbWVcIixcbiAgXCJtaW5lY3JhZnQ6bWFnbWFfY3ViZVwiLFxuICBcIm1pbmVjcmFmdDpjb3dcIixcbiAgXCJtaW5lY3JhZnQ6cGlnXCIsXG4gIFwibWluZWNyYWZ0OnNoZWVwXCIsXG4gIFwibWluZWNyYWZ0OmNoaWNrZW5cIixcbiAgXCJtaW5lY3JhZnQ6cmFiYml0XCIsXG4gIFwibWluZWNyYWZ0OnZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OndvbGZcIixcbiAgXCJtaW5lY3JhZnQ6Y2F0XCIsXG4gIFwibWluZWNyYWZ0OnRyYWRlcl9sbGFtYVwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0RFTlkgPSBuZXcgU2V0KFtcbiAgXCJtaW5lY3JhZnQ6d2FyZGVuXCIsXG4gIFwibWluZWNyYWZ0Omlyb25fZ29sZW1cIixcbiAgXCJtaW5lY3JhZnQ6d2l0aGVyXCIsXG4gIFwibWluZWNyYWZ0OmNyZWVwZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZW5kZXJtYW5cIixcbiAgXCJtaW5lY3JhZnQ6ZW5kZXJfZHJhZ29uXCIsXG4gIFwibWluZWNyYWZ0OnBsYXllclwiLFxuICBcIm1pbmVjcmFmdDplbGRlcl9ndWFyZGlhblwiLFxuXSk7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRm9vZERlZiB7XG4gIGhlYWw6IG51bWJlcjtcbiAgYm9uZDogbnVtYmVyO1xuICBzdGFtaW5hPzogbnVtYmVyO1xuICB0aGlyc3Q/OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBGT09EUzogUmVjb3JkPHN0cmluZywgRm9vZERlZj4gPSB7XG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogeyBoZWFsOiAxMiwgYm9uZDogMC41IH0sXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjM1IH0sXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMiB9LFxuICBcIm1pbmVjcmFmdDp3aGVhdFwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMTUgfSxcbiAgXCJtaW5lY3JhZnQ6c3VnYXJcIjogeyBoZWFsOiAxLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6YnJlYWRcIjogeyBoZWFsOiA0LCBib25kOiAwLjI1IH0sXG4gIFwibWluZWNyYWZ0OmhheV9ibG9ja1wiOiB7IGhlYWw6IDIwLCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRzXCI6IHsgaGVhbDogMywgYm9uZDogMC4yNSB9LFxuICBcImhzOmNsb3ZlclwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMyB9LFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiB7IGhlYWw6IDUsIGJvbmQ6IDAuNCB9LFxuICBcImhzOm9hdF9zaGVhZlwiOiB7IGhlYWw6IDgsIGJvbmQ6IDAuNSB9LFxuICBcImhzOm9hdF9tYXNoXCI6IHsgaGVhbDogMTAsIGJvbmQ6IDAuNyB9LFxuICBcImhzOnN1Z2FyX2N1YmVcIjogeyBoZWFsOiAzLCBib25kOiAwLjUgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBCUkVFRF9GT09EOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcIm1pbmVjcmFmdDpob3JzZVwiOiBcIm1pbmVjcmFmdDphcHBsZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIjogXCJtaW5lY3JhZnQ6d2hlYXRcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiOiBcIm1pbmVjcmFmdDpjYXJyb3RcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjogXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIjogXCJtaW5lY3JhZnQ6cm90dGVuX2ZsZXNoXCIsXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFNob2VEZWYge1xuICBuYW1lOiBzdHJpbmc7XG4gIGFtcDogbnVtYmVyO1xuICBkdXJhYmlsaXR5OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBTSE9FUzogUmVjb3JkPHN0cmluZywgU2hvZURlZj4gPSB7XG4gIFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogMjUwIH0sXG4gIFwiaHM6aXJvbl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxNlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDYwMCB9LFxuICBcImhzOmdvbGRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAgfSxcbiAgXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDNDXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMTgwMCB9LFxuICBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDMyMDAgfSxcbiAgXCJoczp3aW50ZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0RcdTA0NEZcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiA1MDAgfSxcbiAgXCJoczpsaWdodF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RlwiLCBhbXA6IDMsIGR1cmFiaWxpdHk6IDE0MCB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFRSQUlUUyA9IFtcbiAgeyBpZDogXCJicmF2ZVwiLCBydTogXCJcdTA0MjFcdTA0M0NcdTA0MzVcdTA0M0JcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNFXHVERDgxXCIgfSxcbiAgeyBpZDogXCJzaHlcIiwgcnU6IFwiXHUwNDFGXHUwNDQzXHUwNDMzXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REMzMFwiIH0sXG4gIHsgaWQ6IFwiY2FsbVwiLCBydTogXCJcdTA0MjFcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzlcdTA0M0RcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNDXHVERjNGXCIgfSxcbiAgeyBpZDogXCJmYXN0XCIsIHJ1OiBcIlx1MDQyMFx1MDQzNVx1MDQzN1x1MDQzMlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdTI2QTFcIiB9LFxuICB7IGlkOiBcInN0dWJib3JuXCIsIHJ1OiBcIlx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdURFQThcIiB9LFxuICB7IGlkOiBcImZyaWVuZGx5XCIsIHJ1OiBcIlx1MDQxNFx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0RcdURDOUJcIiB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdBSVRfTkFNRVMgPSBbXCJcdTA0MjhcdTA0MzBcdTA0MzNcIiwgXCJcdTA0MjBcdTA0NEJcdTA0NDFcdTA0NENcIiwgXCJcdTA0MTNcdTA0MzBcdTA0M0JcdTA0M0VcdTA0M0ZcIiwgXCJcdTA0MUFcdTA0MzBcdTA0NDBcdTA0NENcdTA0MzVcdTA0NDBcIl07XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFpdE9mKGU6IEVudGl0eSk6IHsgaWQ6IHN0cmluZzsgcnU6IHN0cmluZzsgZW1vamk6IHN0cmluZyB9IHtcbiAgY29uc3QgaWQgPSAoZS5nZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcImNhbG1cIjtcbiAgcmV0dXJuIFRSQUlUUy5maW5kKCh0KSA9PiB0LmlkID09PSBpZCkgPz8gVFJBSVRTWzJdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXNzaWduVHJhaXQoZTogRW50aXR5KTogdm9pZCB7XG4gIGlmIChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSAhPT0gdW5kZWZpbmVkKSByZXR1cm47XG4gIGNvbnN0IHQgPSBUUkFJVFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogVFJBSVRTLmxlbmd0aCldO1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQsIHQuaWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBlbnRpdHkgbWF5IG5vdCBhbGxvdyBkeW5hbWljIHByb3BlcnRpZXNcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TnVtKGU6IEVudGl0eSwga2V5OiBzdHJpbmcsIGRlZjogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGUuZ2V0RHluYW1pY1Byb3BlcnR5KGtleSk7XG4gIHJldHVybiB0eXBlb2YgdiA9PT0gXCJudW1iZXJcIiA/IHYgOiBkZWY7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgdmFsdWU6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdmFsdWUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNIb3JzZUVudGl0eShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgcmV0dXJuIEhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0JhYnkoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmlzX2JhYnlcIikgIT09IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1RhbWVkKGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICBpZiAoIWlzSG9yc2VFbnRpdHkoZSkpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBpZiAoZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfdGFtZWRcIikpIHJldHVybiB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZS5nZXREeW5hbWljUHJvcGVydHkoSy50YW1lZCkgPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYXJrVGFtZWQoZTogRW50aXR5KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50YW1lZCwgdHJ1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kT2YoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGdldE51bShlLCBLLnRydXN0LCAwKSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYm9uZExldmVsKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLmZsb29yKGJvbmRPZihlKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kU3RhcnMobGV2ZWw6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbig1LCBsZXZlbCkpO1xuICByZXR1cm4gXCJcdTI2MDVcIi5yZXBlYXQobikgKyBcIlx1MjYwNlwiLnJlcGVhdCg1IC0gbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZExhYmVsKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbiAgaWYgKGIpIHJldHVybiBiLm5hbWUucnU7XG4gIHN3aXRjaCAoZS50eXBlSWQpIHtcbiAgICBjYXNlIFwibWluZWNyYWZ0OmhvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OmRvbmtleVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDFFXHUwNDQxXHUwNDUxXHUwNDNCXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDptdWxlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUNcdTA0NDNcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMtXHUwNDQxXHUwNDNBXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDQyXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIFwiXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCI7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZW50aXR5TmFtZShlOiBFbnRpdHkpOiBzdHJpbmcge1xuICByZXR1cm4gZS5uYW1lVGFnICYmIGUubmFtZVRhZy5sZW5ndGggPiAwID8gZS5uYW1lVGFnIDogYnJlZWRMYWJlbChlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhlYWx0aE9mKGU6IEVudGl0eSk6IHsgY3VyOiBudW1iZXI7IG1heDogbnVtYmVyIH0ge1xuICB0cnkge1xuICAgIGNvbnN0IGhwID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCkgcmV0dXJuIHsgY3VyOiBocC5jdXJyZW50VmFsdWUsIG1heDogaHAuZWZmZWN0aXZlTWF4IH07XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB7IGN1cjogMSwgbWF4OiAxIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYXIodmFsdWU6IG51bWJlciwgbWF4OiBudW1iZXIsIHdpZHRoID0gMTApOiBzdHJpbmcge1xuICBjb25zdCBuID0gTWF0aC5tYXgoMCwgTWF0aC5taW4od2lkdGgsIE1hdGgucm91bmQoKHZhbHVlIC8gTWF0aC5tYXgoMSwgbWF4KSkgKiB3aWR0aCkpKTtcbiAgcmV0dXJuIFwiXHUwMEE3YVwiICsgXCJcdTI1ODhcIi5yZXBlYXQobikgKyBcIlx1MDBBNzdcIiArIFwiXHUyNTkxXCIucmVwZWF0KHdpZHRoIC0gbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvd25lck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gd29ybGQuZ2V0QWxsUGxheWVycygpLmZpbmQoKHApID0+IHAuaWQgPT09IGlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzUmlkZGVuKGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJpZGVycyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyB1bmtub3duIGFzIHsgZ2V0UmlkZXJzPzogKCkgPT4gRW50aXR5W10gfSB8IHVuZGVmaW5lZDtcbiAgICBpZiAocmlkZXJzICYmIHR5cGVvZiByaWRlcnMuZ2V0UmlkZXJzID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiByaWRlcnMuZ2V0UmlkZXJzKCkubGVuZ3RoID4gMDtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmlkZXJPZihlOiBFbnRpdHkpOiBQbGF5ZXIgfCB1bmRlZmluZWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikpIHtcbiAgICAgICAgY29uc3QgcmMgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRlYWJsZVwiKSBhcyB1bmtub3duIGFzIHsgZ2V0UmlkZXJzPzogKCkgPT4gRW50aXR5W10gfSB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKHJjICYmIHR5cGVvZiByYy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICAgIGlmIChyYy5nZXRSaWRlcnMoKS5zb21lKChyKSA9PiByLmlkID09PSBwLmlkKSkgcmV0dXJuIHA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Qm9uZERlZihlOiBFbnRpdHkpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBicmVlZE9mRW50aXR5KGUudHlwZUlkKSA/PyAoZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmhvcnNlXCIgPyBnZXRCcmVlZChcImFyYWJpYW5cIikgOiB1bmRlZmluZWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3BlZWRIb3Jpem9udGFsKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgdiA9IGUuZ2V0VmVsb2NpdHkoKTtcbiAgICByZXR1cm4gTWF0aC5zcXJ0KHYueCAqIHYueCArIHYueiAqIHYueik7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAwO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSwgTW9kYWxGb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RTdW1tYXJ5LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyBvcGVuQmFnc01lbnUsIGJhZ3NPZiB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgZ3JhbnQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcblxuY29uc3QgRU5DSF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzBcIixcbiAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBmZWF0aGVyX2ZhbGxpbmc6IFwiXHUwNDFEXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQxXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIHByb2plY3RpbGVfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMlwiLFxuICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gIHRob3JuczogXCJcdTA0MjhcdTA0MzhcdTA0M0ZcdTA0NEJcIixcbiAgdW5icmVha2luZzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbn07XG5cbmZ1bmN0aW9uIGFybW9yRW5jaFRleHQoaDogYW55KTogc3RyaW5nIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSB8fCBhcnIubGVuZ3RoID09PSAwKSByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgICByZXR1cm4gYXJyLm1hcCgoZTogYW55KSA9PiBgJHtFTkNIX1JVW2UuaWRdID8/IGUuaWR9ICR7ZS5sdmx9YCkuam9pbihcIiwgXCIpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgfVxufVxuXG5mdW5jdGlvbiBjb250YWluZXJPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY291bnRJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuIDA7XG4gIGxldCBuID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCAmJiBpdC50eXBlSWQgPT09IHR5cGVJZCkgbiArPSBpdC5hbW91bnQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0YWtlSXRlbShwOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChjb3VudEl0ZW0ocCwgdHlwZUlkKSA8IGNvdW50KSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm4gZmFsc2U7XG4gIGxldCBsZWZ0ID0gY291bnQ7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gdHlwZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbGVmdCA9PT0gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuO1xuICB0cnkge1xuICAgIGMuYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5Ib3JzZU1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGNvbnN0IGJvbmQgPSBTLmJvbmRPZihoKTtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpO1xuICBjb25zdCBnYWl0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpO1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICBjb25zdCBib290ID0gUy5nZXROdW0oaCwgUy5LLnhwLCAwKTtcbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgcGFyZW50cyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlx1MjAxNFwiO1xuICBjb25zdCBrbGljaGthID0gKChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnICYmIGgubmFtZVRhZy5sZW5ndGggPiAwID8gaC5uYW1lVGFnIDogXCJcdTIwMTRcIikpO1xuICBjb25zdCB2ZWx0cmFwSWR4ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpO1xuICBjb25zdCB2ZWx0cmFwUnUgPSB2ZWx0cmFwSWR4ID4gMCA/IFMuVkVMVFJBUFNbTWF0aC5taW4oUy5WRUxUUkFQUy5sZW5ndGgsIHZlbHRyYXBJZHgpIC0gMV0gOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCBiYWdzTiA9IGJhZ3NPZihoKS5sZW5ndGg7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBjb25zdCBtb2RlID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiZnJlZVwiO1xuICBjb25zdCBtb2RlUnUgPSBtb2RlID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBtb2RlID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG5cbiAgY29uc3QgYm9keSA9IFtcbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke1MuZW50aXR5TmFtZShoKX1gLFxuICAgIGBcdTAwQTc3XHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwOiBcdTAwQTdmJHtrbGljaGthfWAsXG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke1MuYnJlZWRMYWJlbChoKX0ke2JyICYmIGJyLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWAsXG4gICAgYCR7dHJhaXQuZW1vaml9IFx1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogXHUwMEE3ZiR7dHJhaXQucnV9YCxcbiAgICBgXHUyNzY0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7Uy5ib25kU3RhcnMobHZsKX0gXHUwMEE3Nygke2JvbmQudG9GaXhlZCgxKX0vNSlgLFxuICAgIGBcdUQ4M0RcdURDNkEgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfWAsXG4gICAgYFx1Mjc2NCBcdTA0MTdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NENcdTA0MzU6IFx1MDBBN2Yke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfWAsXG4gICAgYFx1MjZBMSBcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke01hdGgucm91bmQoc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDQTcgXHUwNDE2XHUwNDMwXHUwNDM2XHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtNYXRoLnJvdW5kKHRoaXJzdCl9JWAsXG4gICAgYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6IFx1MDBBN2Yke1MuR0FJVF9OQU1FU1tnYWl0XX0gXHUwMEE3N3wgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHttb2RlUnV9YCxcbiAgICBgXHVEODNDXHVERkM2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMDogXHUwMEE3Zlx1MDQ0M1x1MDQ0MC4gJHtNYXRoLmZsb29yKGJvb3QgLyAxMCkgKyAxfSAoJHtNYXRoLmZsb29yKGJvb3QgJSAxMCl9LzEwKWAsXG4gICAgYFx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6IFx1MDBBN2Yke3Nob2UgPyBgJHtzaG9lLm5hbWV9ICgke1MuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgc2hvZS5kdXJhYmlsaXR5KX0pYCA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCxcbiAgICBgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRjogXHUwMEE3ZiR7dmVsdHJhcFJ1fSBcdTAwQTc3fCBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiBcdTAwQTdmJHtiYWdzTn0vMjdgLFxuICAgIGBcdTI3MjggXHUwNDE3XHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzODogXHUwMEE3ZiR7YXJtb3JFbmNoVGV4dChoKX1gLFxuICAgIGRvd25lZCA/IFwiXHUwMEE3Y1x1MkI1MCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwISBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDM1XHUwNDUxLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDLlwiIDogXCJcIixcbiAgXVxuICAgIC5maWx0ZXIoKGwpID0+IGwubGVuZ3RoID4gMClcbiAgICAuam9pbihcIlxcblwiKTtcblxuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0RcdURDQ0IgXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiKVxuICAgIC5ib2R5KGJvZHkpXG4gICAgLmJ1dHRvbihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ2FpdF19YClcbiAgICAuYnV0dG9uKGBcdUQ4M0VcdURERUQgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiAke21vZGVSdX1gKVxuICAgIC5idXR0b24oXCJcdUQ4M0RcdURDOTYgXHUwNDFGXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDRDXCIpXG4gICAgLmJ1dHRvbihcIlx1MjcwRiBcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzhcdTA0M0NcdTA0MzVcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NENcIilcbiAgICAuYnV0dG9uKFwiXHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyAoXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzUpXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1REREMSBcdTA0MjFcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRVx1REQ5OCBcdTA0MTJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QiAoXHUwNDM0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IDQrKVwiKVxuICAgIC5idXR0b24oXCJcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4ICgyNylcIilcbiAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsID09PSAwKSB7XG4gICAgICAgICAgY29uc3QgbmcgPSAoZ2FpdCArIDEpICUgNDtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuZ2FpdCwgbmcpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW25nXX1gKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDEpIHtcbiAgICAgICAgICBjb25zdCBuZXh0ID0gbW9kZSA9PT0gXCJmb2xsb3dcIiA/IFwic3RheVwiIDogbW9kZSA9PT0gXCJzdGF5XCIgPyBcImZyZWVcIiA6IFwiZm9sbG93XCI7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUsIG5leHQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgICBjb25zdCBydSA9IG5leHQgPT09IFwiZm9sbG93XCIgPyBcIlx1MDQxOFx1MDQzNFx1MDQ0Mlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIiA6IG5leHQgPT09IFwic3RheVwiID8gXCJcdTA0MTZcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDQxXHUwNDRDXCIgOiBcIlx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcIjtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREVEIFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogJHtydX1gKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDIpIHtcbiAgICAgICAgICBjb25zdCBvbGQgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgMC4xNSkpO1xuICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgICAgICBjb25zdCBubCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICAgIGlmIChubCAhPT0gb2xkKSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk2IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogJHtTLmJvbmRTdGFycyhubCl9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAzKSB7XG4gICAgICAgICAgY29uc3QgbWYgPSBuZXcgTW9kYWxGb3JtRGF0YSgpLnRpdGxlKFwiXHUyNzBGIFx1MDQxOFx1MDQzQ1x1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIikudGV4dEZpZWxkKFwiXHUwNDE4XHUwNDNDXHUwNDRGXCIsIFwiXHUwNDFEXHUwNDMwXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQwOiBcdTA0MTJcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcIiwgeyBkZWZhdWx0VmFsdWU6IFMuZW50aXR5TmFtZShoKSB9KS5zdWJtaXRCdXR0b24oXCJcdTA0MjFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDJcdTA0NENcIik7XG4gICAgICAgICAgbWYuc2hvdyhwbGF5ZXIpLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgICAgICAgICAgaWYgKHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgICAgICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcoci5mb3JtVmFsdWVzPy5bMF0gPz8gXCJcIikudHJpbSgpLnNsaWNlKDAsIDMyKTtcbiAgICAgICAgICAgIGlmIChuYW1lLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lLCBuYW1lKTtcbiAgICAgICAgICAgICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gNCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gICAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICAgICAgICBpZiAoaGVsZCAmJiBTLlNIT0VTW2hlbGQudHlwZUlkXSkge1xuICAgICAgICAgICAgaWYgKGhlbGQuYW1vdW50ID4gMSkge1xuICAgICAgICAgICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgICAgICAgICBpbnYuc2V0SXRlbShpZHgsIGhlbGQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UsIGhlbGQudHlwZUlkKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1toZWxkLnR5cGVJZF0uZHVyYWJpbGl0eSk7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMDogJHtTLlNIT0VTW2hlbGQudHlwZUlkXS5uYW1lfWApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOC5cIik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gNSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lRHVyYSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDQxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDYpIHtcbiAgICAgICAgICBpZiAoUy5ib25kTGV2ZWwoaCkgPj0gNCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC5hcHBseUltcHVsc2UoeyB4OiAwLCB5OiAwLjQ1LCB6OiAwIH0pO1xuICAgICAgICAgICAgICBoLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbmdyeVwiKTtcbiAgICAgICAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS42LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgICAgICAgIGdyYW50KHBsYXllciwgXCJyZWFyXCIpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgNCBcdTIwMTQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDcpIHtcbiAgICAgICAgICBvcGVuQmFnc01lbnUocGxheWVyLCBoKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gc2hvd1Njcm9sbChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maWx0ZXIoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgfSBjYXRjaCB7XG4gICAgbGlzdCA9IFtdO1xuICB9XG4gIGNvbnN0IGxpbmVzID0gbGlzdC5zbGljZSgwLCAxNSkubWFwKChoOiBhbnksIGk6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIHJldHVybiBgJHtpICsgMX0uICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTIwMTQgJHtTLmJyZWVkTGFiZWwoaCl9LCBcdTI3NjQke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfSwgJHtoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSA/IFwiXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwXCIgOiBcIlx1MDQzMiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0NEVcIn0sICgke01hdGguZmxvb3IobG9jLngpfSwgJHtNYXRoLmZsb29yKGxvYy55KX0sICR7TWF0aC5mbG9vcihsb2Mueil9KWA7XG4gIH0pO1xuICBjb25zdCBib2R5ID0gbGluZXMubGVuZ3RoID4gMCA/IGxpbmVzLmpvaW4oXCJcXG5cIikgOiBcIlx1MDQxRlx1MDQzRVx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDM4XHUwNDQ1IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCI7XG4gIG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVEQ0RDIFx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIikuYm9keShib2R5KS5idXR0b24oXCJPS1wiKS5zaG93KHBsYXllcikuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuaW50ZXJmYWNlIE9mZmVyIHtcbiAgbmFtZTogc3RyaW5nO1xuICBiYXNlOiBudW1iZXI7XG4gIGl0ZW0/OiBzdHJpbmc7XG4gIGNvdW50PzogbnVtYmVyO1xuICBicmVlZD86IHN0cmluZztcbn1cblxuY29uc3QgQlJFRURTX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBhcmFiaWFuOiBcIlx1MDQxMFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBha2hhbF90ZWtlOiBcIlx1MDQxMFx1MDQ0NVx1MDQzMFx1MDQzQlx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBmcmllc2lhbjogXCJcdTA0MjRcdTA0NDBcdTA0MzhcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgc2hpcmU6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsXG4gIGNseWRlc2RhbGU6IFwiXHUwNDFBXHUwNDNCXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDQxXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDNCXCIsIG11c3Rhbmc6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIGFwcGFsb29zYTogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgYW5kYWx1c2lhbjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIixcbiAgaWNlbGFuZGljOiBcIlx1MDQxOFx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBoYWZsaW5nZXI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsXG59O1xuXG5jb25zdCBUUkFERVJfT0ZGRVJTOiBPZmZlcltdID0gW1xuICAuLi5bXG4gICAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gICAgXCJtdXN0YW5nXCIsIFwiYXBwYWxvb3NhXCIsIFwiYW5kYWx1c2lhblwiLCBcImljZWxhbmRpY1wiLCBcImhhZmxpbmdlclwiLFxuICBdLm1hcCgoaWQpID0+ICh7IG5hbWU6IGBcdUQ4M0VcdURENUEgXHUwNDJGXHUwNDM5XHUwNDQ2XHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke0JSRUVEU19SVVtpZF0gPz8gaWR9XHUwMEJCYCwgYmFzZTogMTIsIGJyZWVkOiBpZCB9KSksXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGM0UgXHUwNDFFXHUwNDMyXHUwNDUxXHUwNDQxIHg0XCIsIGJhc2U6IDEsIGl0ZW06IFwiaHM6b2F0c1wiLCBjb3VudDogNCB9LFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjQwIFx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCB4MlwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOmNsb3ZlclwiLCBjb3VudDogMiB9LFxuICB7IG5hbWU6IFwiXHVEODNFXHVERDU1IFx1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEMgeDJcIiwgYmFzZTogMiwgaXRlbTogXCJoczpzd2VldF9jYXJyb3RcIiwgY291bnQ6IDIgfSxcbiAgeyBuYW1lOiBcIlx1RDgzRVx1REQ2MyBcdTA0MUVcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwXCIsIGJhc2U6IDMsIGl0ZW06IFwiaHM6b2F0X21hc2hcIiwgY291bnQ6IDEgfSxcbl07XG5cbi8vIFRoZSBtYXJrZXQgY2hhbmdlcyBwcmljZXMgZXZlcnkgTWluZWNyYWZ0IGRheSAoMC43NXggLi4gMS4yNXggb2YgdGhlIGJhc2UgcHJpY2UpLlxuZnVuY3Rpb24gZGF5UHJpY2UoZGF5OiBudW1iZXIsIGluZGV4OiBudW1iZXIsIGJhc2U6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IGggPSBNYXRoLmFicyhNYXRoLnNpbihkYXkgKiAxMi45ODk4ICsgaW5kZXggKiA3OC4yMzMpICogNDM3NTguNTQ1MykgJSAxO1xuICBjb25zdCBtdWx0ID0gWzAuNzUsIDAuOCwgMSwgMS4xNSwgMS4yNV1bTWF0aC5mbG9vcihoICogNSldO1xuICByZXR1cm4gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChiYXNlICogbXVsdCkpO1xufVxuXG5mdW5jdGlvbiBlbWVyYWxkV29yZChuOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBtID0gbiAlIDEwMDtcbiAgaWYgKG0gPj0gMTEgJiYgbSA8PSAxNCkgcmV0dXJuIFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCI7XG4gIGNvbnN0IGsgPSBuICUgMTA7XG4gIHJldHVybiBrID09PSAxID8gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcIiA6IGsgPj0gMiAmJiBrIDw9IDQgPyBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiIDogXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIjtcbn1cblxuZnVuY3Rpb24gc2VsbFByaWNlKGg6IGFueSk6IG51bWJlciB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGJhc2UgPSBiciA/IDEwICsgTWF0aC5yb3VuZCgoYnIuaGVhbHRoWzBdICsgYnIuaGVhbHRoWzFdKSAvIDgpIDogODtcbiAgcmV0dXJuIGJhc2UgKyBNYXRoLnJvdW5kKFMuYm9uZE9mKGgpKSAqIDI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVHJhZGVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgZGF5ID0gMDtcbiAgdHJ5IHtcbiAgICBkYXkgPSB3b3JsZC5nZXREYXkoKTtcbiAgfSBjYXRjaCB7XG4gICAgZGF5ID0gMDtcbiAgfVxuICBjb25zdCBvZmZlcnMgPSBUUkFERVJfT0ZGRVJTLm1hcCgobywgaSkgPT4gKHsgLi4ubywgY29zdDogZGF5UHJpY2UoZGF5LCBpLCBvLmJhc2UpIH0pKTtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNFXHVEREYzIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcIilcbiAgICAuYm9keShcbiAgICAgIFwiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0NEZcdTA0MzlcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0LCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICtcbiAgICAgICAgYFxcblx1MDBBNzdcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNEXHUwNDRGIChcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgJHtkYXl9KSBcdTIwMTQgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzNSBcdTA0NDNcdTA0NDJcdTA0NDBcdTA0M0UuYCArIFwiXFxuXCIgKyBxdWVzdFN1bW1hcnkocGxheWVyKSxcbiAgICApO1xuICBmb3IgKGNvbnN0IG8gb2Ygb2ZmZXJzKSB7XG4gICAgY29uc3QgYXJyb3cgPSBvLmNvc3QgPCBvLmJhc2UgPyBcIlx1RDgzRFx1RENDOVwiIDogby5jb3N0ID4gby5iYXNlID8gXCJcdUQ4M0RcdURDQzhcIiA6IFwiXCI7XG4gICAgZm9ybS5idXR0b24oYCR7by5uYW1lfSBcdTIwMTQgJHtvLmNvc3R9ICR7ZW1lcmFsZFdvcmQoby5jb3N0KX0gJHthcnJvd31gLnRyaW0oKSk7XG4gIH1cbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQ0M1x1MDQ0RSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgb2ZmZXJzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IG8gPSBvZmZlcnNbc2VsXTtcbiAgICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBvLmNvc3QpKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoby5icmVlZCkge1xuICAgICAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShgaHM6JHtvLmJyZWVkfWAsIHsgeDogbG9jLnggKyAyLCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDVBIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6ICR7QlJFRURTX1JVW28uYnJlZWRdfWApO1xuICAgICAgICAgIH0gZWxzZSBpZiAoby5pdGVtKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIG8uaXRlbSwgby5jb3VudCA/PyAxKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBvZmZlcnMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKTtcbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgICAgIGlmICghaCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzNlx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHByaWNlID0gc2VsbFByaWNlKGgpO1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gICAgICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgICAgICBoLnJlbW92ZSgpO1xuICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBwcmljZSk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDBBQiR7bmFtZX1cdTAwQkIgXHUwNDM3XHUwNDMwICR7cHJpY2V9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5gKTtcbiAgICAgICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzZWxsX2JyZWVkXCIsIGJyID8gYnIuaWQgOiBcIlwiKTtcbiAgICAgICAgICBncmFudChwbGF5ZXIsIFwidHJhZGVyXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gb2ZmZXJzLmxlbmd0aCArIDEpIHtcbiAgICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmludGVyZmFjZSBTaG9wT2ZmZXIge1xuICBsYWJlbDogc3RyaW5nO1xuICBjb3N0OiBudW1iZXI7XG4gIGl0ZW06IHN0cmluZztcbiAgY291bnQ6IG51bWJlcjtcbn1cblxuY29uc3QgRkFSUklFUl9PRkZFUlM6IFNob3BPZmZlcltdID0gW1xuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAyLCBpdGVtOiBcImhzOmNvcHBlcl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczppcm9uX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA1IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA1LCBpdGVtOiBcImhzOmdvbGRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxMFx1MDQzQlx1MDQzQ1x1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDgsIGl0ZW06IFwiaHM6ZGlhbW9uZF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgMTQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDE0LCBpdGVtOiBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE3XHUwNDM4XHUwNDNDXHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczp3aW50ZXJfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6bGlnaHRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQyMVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDUgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDUsIGl0ZW06IFwiaHM6c2FkZGxlX3JhY2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDExXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpzYWRkbGVfYmF0dGxlXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6c2FkZGxlX3BhY2tcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgMTAgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDEwLCBpdGVtOiBcImhzOnNhZGRsZV9yb3lhbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpjb3BwZXJfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDEyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxMiwgaXRlbTogXCJoczplbWVyYWxkX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCAxOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTgsIGl0ZW06IFwiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMywgaXRlbTogXCJoczp3aGlwXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpsYXNzb1wiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENEQyBcdTA0MjFcdTA0MzJcdTA0MzhcdTA0NDJcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAzLCBpdGVtOiBcImhzOmhvcnNlX3Njcm9sbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpzYWRkbGVfbGFtcFwiLCBjb3VudDogMSB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5GYXJyaWVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0RcdUREMjggXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwLVx1MDQyOFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVwiKVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIsIFx1MDQ0MVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMCwgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICsgXCJcXG5cIiArIHF1ZXN0U3VtbWFyeShwbGF5ZXIpKTtcbiAgZm9yIChjb25zdCBvIG9mIEZBUlJJRVJfT0ZGRVJTKSBmb3JtLmJ1dHRvbihvLmxhYmVsKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0NcdURGM0UgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCBcdTIwMTQgMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVERkVCIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOCBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDIzXHUwNDM5XHUwNDQyXHUwNDM4XCIpO1xuXG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChzZWwgPCBGQVJSSUVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gRkFSUklFUl9PRkZFUlNbc2VsXTtcbiAgICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBvLmNvc3QpKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIG8uaXRlbSwgby5jb3VudCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBpZiAodGFrZUl0ZW0ocGxheWVyLCBcImhzOm9hdHNcIiwgMTYpKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMik7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgICB9IGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwLlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCArIDEpIHtcbiAgICAgICAgICBpZiAodGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDpsZWF0aGVyXCIsIDgpKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMyk7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgICB9IGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgOCBcdTA0M0FcdTA0M0VcdTA0MzZcdTA0MzguXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoICsgMikge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZXhwb3J0IHsgc2hvd1Njcm9sbCB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGdyYW50IH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWN0aXZlUXVlc3Qge1xuICBpZDogc3RyaW5nO1xuICBicmVlZD86IHN0cmluZztcbiAgcHJvZzogbnVtYmVyO1xuICBkb25lPzogYm9vbGVhbjtcbiAgdHI/OiBudW1iZXI7XG4gIHR6PzogbnVtYmVyO1xuICB0MD86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFF1ZXN0RGVmIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IChxOiBBY3RpdmVRdWVzdCkgPT4gc3RyaW5nO1xuICBkZXNjOiAocTogQWN0aXZlUXVlc3QpID0+IHN0cmluZztcbiAgbmVlZDogbnVtYmVyO1xuICBlbWVyYWxkczogbnVtYmVyO1xuICByZXdhcmQ6IFtzdHJpbmcsIG51bWJlcl1bXTtcbn1cblxuY29uc3QgTk9STUFMX0JSRUVEUyA9IFtcbiAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbl07XG5cbmNvbnN0IFFVRVNUUzogUXVlc3REZWZbXSA9IFtcbiAge1xuICAgIGlkOiBcIm9hdHNcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzVcdTA0NDFcdTA0MzggMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0M0VcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIChcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NTFcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MVx1MDQzNVx1MDQzQ1x1MDQ0Rlx1MDQzRCBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAsIFx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDRCKSBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNEXHUwNDM1XHUwNDQxXHUwNDM4IFx1MDQzNVx1MDQzM1x1MDQzRS5cIixcbiAgICBuZWVkOiAxNixcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczpzdWdhcl9jdWJlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInpvbWJpZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQzOSBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzggXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MTFcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzMiBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgsIFx1MDQzQVx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzMlx1MDQ0MFx1MDQzMCwgXHUwNDQzXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGLlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwicmlkZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgNDAwIFx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzMlwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzODogXHUwNDNGXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcdTA0M0MgXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQzMFx1MDQzQy5cIixcbiAgICBuZWVkOiA0MDAsXG4gICAgZW1lcmFsZHM6IDUsXG4gICAgcmV3YXJkOiBbW1wiaHM6b2F0X21hc2hcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwic2VsbF9icmVlZFwiLFxuICAgIHRpdGxlOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7YnJlZWRSdShxLmJyZWVkKX1cdTAwQkJgLFxuICAgIGRlc2M6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzNVx1MDQzQ1x1MDQ0MyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHticmVlZFJ1KHEuYnJlZWQpfVx1MDBCQi5gLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDYsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgM11dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwic2F2ZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzOCBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDMwIFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzOC5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA1LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwibXl0aGljXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMCwgXHUwNDNGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxXHUwNDMwLCBcdTA0MzhcdTA0M0RcdTA0NDRcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzQlx1MDQ0M1x1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDRcdTA0MzBcdTA0M0RcdTA0NDJcdTA0M0VcdTA0M0NcdTA0MzAuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogMTAsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXSwgW1wiaHM6bXl0aGljX2hvcm5cIiwgMV1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiZmVlZDVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MURcdTA0MzBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCA1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0MzJcdTA0M0FcdTA0NDNcdTA0NDFcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEZcdTA0M0NcdTA0Mzg6IFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRSwgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDLCBcdTA0M0VcdTA0MzJcdTA0NTFcdTA0NDEsIFx1MDQzQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCwgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwLlwiLFxuICAgIG5lZWQ6IDUsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6c3VnYXJfY3ViZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJjYXJhdmFuXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRCBcdTA0MzRcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDM4XCIsXG4gICAgZGVzYzogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzggXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDQzXHUwNDRFIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEIFx1MDQzQSBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzUgWCAke01hdGgucm91bmQocS50ciA/PyAwKX0sIFogJHtNYXRoLnJvdW5kKHEudHogPz8gMCl9LmAsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogOCxcbiAgICByZXdhcmQ6IFtbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSwgW1wiaHM6b2F0X21hc2hcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiZm9hbFwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNBXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MTZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzNcdTA0MzUuIFx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0MzUuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNixcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdXSxcbiAgfSxcbl07XG5cbmZ1bmN0aW9uIHNwYXduTG9zdEZvYWwocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBub3JtYWwgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBub3JtYWxbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogbm9ybWFsLmxlbmd0aCldO1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAzMiArIE1hdGgucmFuZG9tKCkgKiAyMDtcbiAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgY29uc3QgeCA9IE1hdGguZmxvb3IobG9jLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihsb2MueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGxldCB5ID0gTWF0aC5mbG9vcihsb2MueSk7XG4gICAgY29uc3QgZGltID0gcGxheWVyLmRpbWVuc2lvbjtcbiAgICBmb3IgKGxldCBkeSA9IDEyOyBkeSA+PSAtMTI7IGR5LS0pIHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4LCB5OiBNYXRoLmZsb29yKGxvYy55KSArIGR5LCB6IH0pO1xuICAgICAgaWYgKGIgJiYgYi5pc1NvbGlkKSB7XG4gICAgICAgIHkgPSBNYXRoLmZsb29yKGxvYy55KSArIGR5ICsgMTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGZvYWwgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4OiB4ICsgMC41LCB5LCB6OiB6ICsgMC41IH0pO1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBmb2FsLmFkZFRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICB0cnkge1xuICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHBsYXllci5pZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwubmFtZVRhZyA9IFwiXHUwNDFGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGNvbnN0IG5zID0geCA+IGxvYy54ID8gKHogPiBsb2MueiA/IFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQVwiIDogXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIpIDogKHogPiBsb2MueiA/IFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiIDogXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XCIpO1xuICAgIHRyeSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQxNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDMyICR7TWF0aC5yb3VuZChkaXN0KX0gXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ1IFx1MDQzRFx1MDQzMCAke25zfSAoWCAke3h9LCBaICR7en0pLmApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBicmVlZFJ1KGlkOiBzdHJpbmcgfCB1bmRlZmluZWQpOiBzdHJpbmcge1xuICBpZiAoIWlkKSByZXR1cm4gXCI/XCI7XG4gIGNvbnN0IGIgPSBnZXRCcmVlZChpZCk7XG4gIHJldHVybiBiID8gYi5uYW1lLnJ1IDogaWQ7XG59XG5cbmZ1bmN0aW9uIGRlZk9mKGlkOiBzdHJpbmcpOiBRdWVzdERlZiB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBRVUVTVFMuZmluZCgocSkgPT4gcS5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UXVlc3QocGxheWVyOiBhbnkpOiBBY3RpdmVRdWVzdCB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLnF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghcmF3KSByZXR1cm4gdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGNvbnN0IHEgPSBKU09OLnBhcnNlKHJhdykgYXMgQWN0aXZlUXVlc3Q7XG4gICAgcmV0dXJuIHEgJiYgdHlwZW9mIHEuaWQgPT09IFwic3RyaW5nXCIgPyBxIDogdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVRdWVzdChwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5xdWVzdCwgcSA/IEpTT04uc3RyaW5naWZ5KHEpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcUNvdW50KHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgYyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgaWYgKCFjKSByZXR1cm4gMDtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQgJiYgaXQudHlwZUlkID09PSB0eXBlSWQpIG4gKz0gaXQuYW1vdW50O1xuICAgIH1cbiAgICByZXR1cm4gbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gcVRha2UocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChxQ291bnQocGxheWVyLCB0eXBlSWQpIDwgY291bnQpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBjID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgICBsZXQgbGVmdCA9IGNvdW50O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKCFpdCB8fCBpdC50eXBlSWQgIT09IHR5cGVJZCkgY29udGludWU7XG4gICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgICBsZWZ0IC09IHRha2U7XG4gICAgfVxuICAgIHJldHVybiBsZWZ0ID09PSAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gcUdpdmUocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcj8uYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcHJvZ3Jlc3NPZihwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBudW1iZXIge1xuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIpIHJldHVybiBNYXRoLm1pbigxNiwgcUNvdW50KHBsYXllciwgXCJoczpvYXRzXCIpKTtcbiAgcmV0dXJuIE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEsIHEucHJvZyk7XG59XG5cbmZ1bmN0aW9uIGlzRG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIHEuZG9uZSA9PT0gdHJ1ZSB8fCBwcm9ncmVzc09mKHBsYXllciwgcSkgPj0gKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RFdmVudChwbGF5ZXI6IGFueSwga2luZDogc3RyaW5nLCBkYXRhPzogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHJldHVybjtcbiAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgY29uc3QgbWF0Y2ggPSBxLmlkID09PSBraW5kIHx8IChxLmlkID09PSBcImZlZWQ1XCIgJiYga2luZCA9PT0gXCJmZWVkXCIpO1xuICBpZiAobWF0Y2gpIHtcbiAgICBpZiAoa2luZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHtcbiAgICAgIGlmIChkYXRhICYmIHEuYnJlZWQgPT09IGRhdGEpIHtcbiAgICAgICAgcS5wcm9nID0gMTtcbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kID09PSBcImZlZWRcIikge1xuICAgICAgaWYgKCFxLmRvbmUpIHtcbiAgICAgICAgcS5wcm9nID0gTWF0aC5taW4oZGVmT2YocS5pZCk/Lm5lZWQgPz8gNSwgcS5wcm9nICsgMSk7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCAhPT0gXCJyaWRlXCIgJiYgIXEuZG9uZSkge1xuICAgICAgcS5wcm9nID0gMTtcbiAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgIH1cbiAgfVxuICBpZiAoY2hhbmdlZCkge1xuICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgcS5kb25lID0gdHJ1ZTtcbiAgICBzYXZlUXVlc3QocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgbm90aWZ5RG9uZShwbGF5ZXIsIHEpO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5vdGlmeURvbmUocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MDUgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyIFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRDogJHtkID8gZC50aXRsZShxKSA6IHEuaWR9LiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDQzIWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja1F1ZXN0cygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGxldCBtb3VudGVkID0gZmFsc2U7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgICAgbW91bnRlZCA9ICEhKHIgJiYgci5lbnRpdHlSaWRpbmdPbik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtb3VudGVkID0gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHAubG9jYXRpb247XG4gICAgbGV0IGxhc3Q6IG51bWJlcltdIHwgdW5kZWZpbmVkO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBwLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFBvcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHJhdykgbGFzdCA9IHJhdy5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsYXN0ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBxID0gZ2V0UXVlc3QocCk7XG4gICAgaWYgKG1vdW50ZWQgJiYgbGFzdCAmJiBxICYmIHEuaWQgPT09IFwicmlkZVwiICYmICFxLmRvbmUpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxvYy54IC0gbGFzdFswXSkgKiogMiArIChsb2MueiAtIGxhc3RbMl0pICoqIDIpO1xuICAgICAgaWYgKGQgPiAwLjUgJiYgZCA8IDI1KSB7XG4gICAgICAgIHEucHJvZyA9IE1hdGgucm91bmQoKHEucHJvZyArIGQpICogMTApIC8gMTA7XG4gICAgICAgIGlmIChxLnByb2cgPj0gNDAwKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICB9XG4gICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG1vdW50ZWQgJiYgcSAmJiBxLmlkID09PSBcIm9hdHNcIiAmJiAhcS5kb25lKSB7XG4gICAgICAvLyBvYXRzIHByb2dyZXNzIGlzIGNvdW50ZWQgZnJvbSB0aGUgaW52ZW50b3J5IHdoZW4gbmVlZGVkXG4gICAgfVxuICAgIGlmIChtb3VudGVkICYmIHEgJiYgcS5pZCA9PT0gXCJjYXJhdmFuXCIgJiYgIXEuZG9uZSAmJiBxLnRyICE9PSB1bmRlZmluZWQgJiYgcS50eiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsb2MueCAtIHEudHIpICoqIDIgKyAobG9jLnogLSBxLnR6KSAqKiAyKTtcbiAgICAgIGlmIChkIDwgOCkge1xuICAgICAgICBsZXQgcHVsbDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGggPSAocC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueSk/LmVudGl0eVJpZGluZ09uO1xuICAgICAgICAgIHB1bGwgPSBoPy5nZXREeW5hbWljUHJvcGVydHkoUy5LLnB1bGwpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBwdWxsID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwdWxsKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMlx1MDQ0QiBcdTA0M0RcdTA0MzAgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDM1ISBcdTA0MURcdTA0M0UgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHEgJiYgcS5pZCA9PT0gXCJmb2FsXCIgJiYgIXEuZG9uZSkge1xuICAgICAgbGV0IGZvYWw6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZvYWwgPSBwLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xvc3RfZm9hbFwiXSwgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDkwIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwpID09PSBwLmlkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBmb2FsID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFmb2FsKSB7XG4gICAgICAgIGlmICghcS50MCB8fCBEYXRlLm5vdygpIC0gcS50MCA+IDMwMDAwKSB7XG4gICAgICAgICAgc3Bhd25Mb3N0Rm9hbChwKTtcbiAgICAgICAgICBxLnQwID0gRGF0ZS5ub3coKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZm9hbC5sb2NhdGlvbi54IC0gbG9jLng7XG4gICAgICAgIGNvbnN0IGR6ID0gZm9hbC5sb2NhdGlvbi56IC0gbG9jLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDM2KSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RQb3MsIGAke2xvYy54fSwke2xvYy55fSwke2xvYy56fWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBxdWVzdFN1bW1hcnkocGxheWVyOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSByZXR1cm4gXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyOiBcdTAwQTdmXHUwNDNEXHUwNDM1XHUwNDQyIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMClcIjtcbiAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICBpZiAoIWQpIHJldHVybiBcIlwiO1xuICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICBjb25zdCBtYXJrID0gaXNEb25lKHBsYXllciwgcSkgPyBcIlx1MDBBN2FcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDNBIFx1MDQ0MVx1MDQzNFx1MDQzMFx1MDQ0N1x1MDQzNVwiIDogYFx1MDBBN2Uke01hdGguZmxvb3IocHJvZyl9LyR7ZC5uZWVkfWA7XG4gIHJldHVybiBgXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3ZiR7ZC50aXRsZShxKX0gXHUwMEE3Nygke21hcmt9XHUwMEE3NylgO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWNjZXB0UmFuZG9tUXVlc3QocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGxhc3QgPSBcIlwiO1xuICB0cnkge1xuICAgIGxhc3QgPSAocGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiXCI7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSBcIlwiO1xuICB9XG4gIGNvbnN0IHBvb2wgPSBRVUVTVFMuZmlsdGVyKChxKSA9PiBxLmlkICE9PSBsYXN0KTtcbiAgY29uc3QgZCA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgY29uc3QgcTogQWN0aXZlUXVlc3QgPSB7IGlkOiBkLmlkLCBwcm9nOiAwIH07XG4gIGlmIChkLmlkID09PSBcInNlbGxfYnJlZWRcIikgcS5icmVlZCA9IE5PUk1BTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTk9STUFMX0JSRUVEUy5sZW5ndGgpXTtcbiAgaWYgKGQuaWQgPT09IFwiY2FyYXZhblwiKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDExMCArIE1hdGgucmFuZG9tKCkgKiA3MDtcbiAgICBxLnRyID0gTWF0aC5yb3VuZChwbGF5ZXIubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIHEudHogPSBNYXRoLnJvdW5kKHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gIH1cbiAgaWYgKGQuaWQgPT09IFwiZm9hbFwiKSBxLnQwID0gRGF0ZS5ub3coKTtcbiAgc2F2ZVF1ZXN0KHBsYXllciwgcSk7XG4gIGlmIChkLmlkID09PSBcImZvYWxcIikgc3Bhd25Mb3N0Rm9hbChwbGF5ZXIpO1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCwgZC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogJHtkLnRpdGxlKHEpfWApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdHVybkluUXVlc3QocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzAuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gIGlmICghZCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIWlzRG9uZShwbGF5ZXIsIHEpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENEQyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRTogJHtNYXRoLmZsb29yKHByb2dyZXNzT2YocGxheWVyLCBxKSl9LyR7ZC5uZWVkfWApO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIgJiYgIXFUYWtlKHBsYXllciwgXCJoczpvYXRzXCIsIGQubmVlZCkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MDQzMiBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBxR2l2ZShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgZC5lbWVyYWxkcyk7XG4gIGZvciAoY29uc3QgW2lkLCBuXSBvZiBkLnJld2FyZCkgcUdpdmUocGxheWVyLCBpZCwgbik7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gIGlmIChxLmlkID09PSBcImZvYWxcIikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBmb2FsID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sb3N0X2ZvYWxcIl0sIGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiB9KVxuICAgICAgICAuZmluZCgoZTogYW55KSA9PiBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCkgPT09IHBsYXllci5pZCk7XG4gICAgICBpZiAoZm9hbCkge1xuICAgICAgICBmb2FsLnJlbW92ZVRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHVuZGVmaW5lZCk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgUy5zZXROdW0oZm9hbCwgUy5LLnRydXN0LCAyKTtcbiAgICAgICAgZm9hbC5uYW1lVGFnID0gXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NTFcdTA0M0RcdTA0NEJcdTA0NDhcIjtcbiAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogZm9hbC5sb2NhdGlvbi54LCB5OiBmb2FsLmxvY2F0aW9uLnkgKyAxLCB6OiBmb2FsLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZ3JhbnQocGxheWVyLCBcImZvYWxfZm91bmRcIik7XG4gIH1cbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5sZXZlbHVwXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM2IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0M0QhIFx1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOC5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuUXVlc3RNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiKTtcbiAgaWYgKHEpIHtcbiAgICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gICAgaWYgKGQpIHtcbiAgICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICAgIGNvbnN0IHByb2cgPSBwcm9ncmVzc09mKHBsYXllciwgcSk7XG4gICAgICBmb3JtXG4gICAgICAgIC5ib2R5KFxuICAgICAgICAgIGBcdTAwQTdsJHtkLnRpdGxlKHEpfVxcblx1MDBBN3JcdTAwQTc3JHtkLmRlc2MocSl9XFxuXFxuXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0MTogJHtkb25lID8gXCJcdTAwQTdhXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFXCIgOiBgXHUwMEE3ZSR7TWF0aC5mbG9vcihwcm9nKX0vJHtkLm5lZWR9YH1cXG5cdTAwQTc3XHUwNDFEXHUwNDMwXHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwOiBcdTAwQTdhJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3YCArXG4gICAgICAgICAgICAoZC5yZXdhcmQubGVuZ3RoID4gMCA/IFwiIFx1MDQzOCBcIiArIGQucmV3YXJkLm1hcCgoW2lkLCBuXSkgPT4gYCR7aWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKX0geCR7bn1gKS5qb2luKFwiLCBcIikgOiBcIlwiKSxcbiAgICAgICAgKVxuICAgICAgICAuYnV0dG9uKGRvbmUgPyBcIlx1MjcwNSBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIgOiBcIlx1MjNGMyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRVwiKVxuICAgICAgICAuYnV0dG9uKFwiXHUyMUE5IFx1MDQxRVx1MDQ0Mlx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQ0Q1x1MDQ0MVx1MDQ0RiBcdTA0M0VcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDMwXCIpXG4gICAgICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICAgICAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICAgICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIHR1cm5JblF1ZXN0KHBsYXllcik7XG4gICAgICAgICAgICBlbHNlIGlmIChyZXMuc2VsZWN0aW9uID09PSAxKSB7XG4gICAgICAgICAgICAgIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0M0VcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NTFcdTA0M0QuXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfVxuICBmb3JtXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUyMDE0IFx1MDQzRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIilcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxMlx1MDQzN1x1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuIiwgImltcG9ydCB7IHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjaERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGRlc2M6IHN0cmluZztcbiAgeHA6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IEFDSElFVkVNRU5UUzogQWNoRGVmW10gPSBbXG4gIHsgaWQ6IFwiZmlyc3RfcmlkZVwiLCB0aXRsZTogXCJcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDM1XHUwNDM3XHUwNDM0XCIsIGRlc2M6IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiLCB4cDogMTUgfSxcbiAgeyBpZDogXCJ0aHVuZGVyXCIsIHRpdGxlOiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzQiBcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0MtXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRGXCIsIGRlc2M6IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzAuXCIsIHhwOiA1MCB9LFxuICB7IGlkOiBcInRhbWVyXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQiBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4IDEwIFx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiLCB4cDogMTUwIH0sXG4gIHsgaWQ6IFwicmVhclwiLCB0aXRsZTogXCJcdTA0MURcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCIFx1MDQzMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzUuXCIsIHhwOiAyMCB9LFxuICB7IGlkOiBcImJyZWVkZXJcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiLCBkZXNjOiBcIlx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzNFx1MDQzMlx1MDQ0M1x1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIsIHhwOiA0MCB9LFxuICB7IGlkOiBcImNhcnRcIiwgdGl0bGU6IFwiXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiLCB4cDogMjUgfSxcbiAgeyBpZDogXCJmb2FsX2ZvdW5kXCIsIHRpdGxlOiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NEZcdTA0NDJcIiwgZGVzYzogXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJ0cmFkZXJcIiwgdGl0bGU6IFwiXHUwNDIyXHUwNDNFXHUwNDQwXHUwNDMzXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQ2XCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzVcdTA0M0NcdTA0NDMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJsZWdlbmRcIiwgdGl0bGU6IFwiXHUwNDFCXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDMwIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Ri5cIiwgeHA6IDEwMCB9LFxuXTtcblxuY29uc3QgTk9STUFMX0JSRUVEX0lEUyA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKS5tYXAoKGIpID0+IGIuaWQpO1xuXG5mdW5jdGlvbiBsb2FkKHBsYXllcjogYW55KTogUmVjb3JkPHN0cmluZywgYm9vbGVhbj4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFjaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4ge307XG4gICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICByZXR1cm4gZGF0YSAmJiB0eXBlb2YgZGF0YSA9PT0gXCJvYmplY3RcIiA/IGRhdGEgOiB7fTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHt9O1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmUocGxheWVyOiBhbnksIGRhdGE6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYWNoLCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNBY2gocGxheWVyOiBhbnksIGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIGxvYWQocGxheWVyKVtpZF0gPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBncmFudChwbGF5ZXI6IGFueSwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCB0eXBlb2YgcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG4gIGNvbnN0IGRlZiA9IEFDSElFVkVNRU5UUy5maW5kKChhKSA9PiBhLmlkID09PSBpZCk7XG4gIGlmICghZGVmKSByZXR1cm47XG4gIGNvbnN0IGRhdGEgPSBsb2FkKHBsYXllcik7XG4gIGlmIChkYXRhW2lkXSkgcmV0dXJuO1xuICBkYXRhW2lkXSA9IHRydWU7XG4gIHNhdmUocGxheWVyLCBkYXRhKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuYWRkRXhwZXJpZW5jZShkZWYueHApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiAke2RlZi50aXRsZX0gKCske2RlZi54cH0gXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDMwKWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGlkICE9PSBcImxlZ2VuZFwiKSB7XG4gICAgY29uc3QgdG90YWwgPSBBQ0hJRVZFTUVOVFMuZmlsdGVyKChhKSA9PiBhLmlkICE9PSBcImxlZ2VuZFwiKS5ldmVyeSgoYSkgPT4gbG9hZChwbGF5ZXIpW2EuaWRdID09PSB0cnVlKTtcbiAgICBpZiAodG90YWwpIGdyYW50KHBsYXllciwgXCJsZWdlbmRcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdGFtZWRCcmVlZHMocGxheWVyOiBhbnkpOiBzdHJpbmdbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYnJlZWRzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkoYXJyKSA/IGFyci5maWx0ZXIoKHgpID0+IHR5cGVvZiB4ID09PSBcInN0cmluZ1wiKSA6IFtdO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFRhbWVkQnJlZWQocGxheWVyOiBhbnksIGJyZWVkSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCAhYnJlZWRJZCkgcmV0dXJuO1xuICBpZiAoIU5PUk1BTF9CUkVFRF9JRFMuaW5jbHVkZXMoYnJlZWRJZCkpIHJldHVybjtcbiAgY29uc3QgbGlzdCA9IHRhbWVkQnJlZWRzKHBsYXllcik7XG4gIGlmIChsaXN0LmluY2x1ZGVzKGJyZWVkSWQpKSByZXR1cm47XG4gIGxpc3QucHVzaChicmVlZElkKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5icmVlZHMsIEpTT04uc3RyaW5naWZ5KGxpc3QpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKE5PUk1BTF9CUkVFRF9JRFMuZXZlcnkoKGlkKSA9PiBsaXN0LmluY2x1ZGVzKGlkKSkpIGdyYW50KHBsYXllciwgXCJ0YW1lclwiKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFJpZGUocGxheWVyOiBhbnksIGJyOiB7IGlkPzogc3RyaW5nOyBteXRoaWNhbD86IGJvb2xlYW4gfSB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBncmFudChwbGF5ZXIsIFwiZmlyc3RfcmlkZVwiKTtcbiAgaWYgKGJyICYmIGJyLm15dGhpY2FsKSBncmFudChwbGF5ZXIsIFwidGh1bmRlclwiKTtcbiAgaWYgKGJyICYmIGJyLmlkKSByZWNvcmRUYW1lZEJyZWVkKHBsYXllciwgYnIuaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGF0YSA9IGxvYWQocGxheWVyKTtcbiAgY29uc3QgbGluZXMgPSBBQ0hJRVZFTUVOVFMubWFwKChhKSA9PiBgJHtkYXRhW2EuaWRdID8gXCJcdTAwQTdhXHUyNzE0XCIgOiBcIlx1MDBBNzdcdTI3MTZcIn0gXHUwMEE3ZiR7YS50aXRsZX0gXHUwMEE3NygrJHthLnhwfSBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0MzApXFxuXHUwMEE3NyAgICR7YS5kZXNjfWApO1xuICBjb25zdCBkb25lID0gQUNISUVWRU1FTlRTLmZpbHRlcigoYSkgPT4gZGF0YVthLmlkXSkubGVuZ3RoO1xuICBjb25zdCBib2R5ID0gYFx1MDBBNzdcdTA0MTJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0U6IFx1MDBBN2Uke2RvbmV9LyR7QUNISUVWRU1FTlRTLmxlbmd0aH1cXG5cXG4ke2xpbmVzLmpvaW4oXCJcXG5cIil9YDtcbiAgbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIpLmJvZHkoYm9keSkuYnV0dG9uKFwiT0tcIikuc2hvdyhwbGF5ZXIpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gIHN5c3RlbS5ydW4oKCkgPT4gdW5kZWZpbmVkKTtcbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhLCBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuQWNoaWV2ZW1lbnRzTWVudSB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuXG5jb25zdCBJVEVNX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCI6IFwiXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDNBXHUwNDM4XCIsXG4gIFwibWluZWNyYWZ0OmNvYmJsZXN0b25lXCI6IFwiXHUwNDExXHUwNDQzXHUwNDNCXHUwNDRCXHUwNDM2XHUwNDNEXHUwNDM4XHUwNDNBXCIsXG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IFwiXHUwNDJGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IFwiXHUwNDI1XHUwNDNCXHUwNDM1XHUwNDMxXCIsXG4gIFwibWluZWNyYWZ0OndoZWF0XCI6IFwiXHUwNDFGXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDMwXCIsXG4gIFwibWluZWNyYWZ0OmhheV9ibG9ja1wiOiBcIlx1MDQyMVx1MDQzRFx1MDQzRVx1MDQzRiBcdTA0NDFcdTA0MzVcdTA0M0RcdTA0MzBcIixcbiAgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiOiBcIlx1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFwiLFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzUgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiBcIlx1MDQxQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcIm1pbmVjcmFmdDpzYWRkbGVcIjogXCJcdTA0MjFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6bGVhdGhlclwiOiBcIlx1MDQxQVx1MDQzRVx1MDQzNlx1MDQzMFwiLFxuICBcImhzOm9hdHNcIjogXCJcdTA0MUVcdTA0MzJcdTA0NTFcdTA0NDFcIixcbiAgXCJoczpvYXRfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwXCIsXG4gIFwiaHM6b2F0X3NoZWFmXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzRlwiLFxuICBcImhzOm9hdF9tYXNoXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICBcImhzOmNsb3ZlclwiOiBcIlx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFwiLFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiBcIlx1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJoczpzdWdhcl9jdWJlXCI6IFwiXHUwNDIxXHUwNDMwXHUwNDQ1XHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQzQVwiLFxufTtcblxuZnVuY3Rpb24gaXRlbVJ1KHR5cGVJZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIElURU1fUlVbdHlwZUlkXSA/PyB0eXBlSWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKTtcbn1cblxuZnVuY3Rpb24gaGVsZENvbnRhaW5lcihwbGF5ZXI6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuLy8gS2VlcHMgdmlzdWFsIHByb3BlcnRpZXMgb2YgdGhlIGhvcnNlIGluIHN5bmMgd2l0aCBpdHMgZ2VhciBmb3IgdGhlIHJlc291cmNlIHBhY2suXG5leHBvcnQgZnVuY3Rpb24gc3luY0hvcnNlVmlzdWFscyhoOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2dCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDE2LCBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy52ZWx0cmFwLCAwKSkpKTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOnZlbHRyYXBcIikgIT09IHZ0KSBoLnNldFByb3BlcnR5KFwiaHM6dmVsdHJhcFwiLCB2dCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgbGFtcCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOmxhbXBcIikgIT09IGxhbXApIGguc2V0UHJvcGVydHkoXCJoczpsYW1wXCIsIGxhbXApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGxldCBiYWdzID0gZmFsc2U7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgYmFncyA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZCA9PT0gXCJoczpzYWRkbGVfcGFja1wiO1xuICAgIGlmIChoLmdldFByb3BlcnR5KFwiaHM6YmFnc1wiKSAhPT0gYmFncykgaC5zZXRQcm9wZXJ0eShcImhzOmJhZ3NcIiwgYmFncyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTmFtZSBib29rIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG5hbWVIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGN1ciA9ICgoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gKGgubmFtZVRhZyB8fCBTLmJyZWVkTGFiZWwoaCkpKS5zbGljZSgwLCAzMik7XG4gIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1MjcwRiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpXG4gICAgLnRleHRGaWVsZChcIlx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMFwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBjdXIgfSlcbiAgICAuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICBtZi5zaG93KHBsYXllcikudGhlbigocjogYW55KSA9PiB7XG4gICAgaWYgKHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgaWYgKG5hbWUubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRDYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzMDogJHtuYW1lfWApO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5OYW1lQm9va01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQ0Q2IFx1MDQxQVx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0MzVcdTA0M0FcIilcbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MTRcdTA0MzBcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMuIFx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMCBcdTA0MzggXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzRFx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIilcbiAgICAuYnV0dG9uKFwiXHUyNzBGIFx1MDQxNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQ1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIHtcbiAgICAgICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBob3JzZXMgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIGhvcnNlcyA9IFtdO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKSA/PyBob3JzZXNbMF07XG4gICAgICAgICAgaWYgKCFoKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENENiBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIG5hbWVIb3JzZShwbGF5ZXIsIGgpO1xuICAgICAgICB9IGVsc2UgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDEpIHtcbiAgICAgICAgICBvcGVuQWNoaWV2ZW1lbnRzTWVudShwbGF5ZXIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbi8vIC0tLS0gVmVsdHJhcCAoYmxhbmtldCkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiBlcXVpcFZlbHRyYXAocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbUlkOiBzdHJpbmcsIGNvbnN1bWU6ICgpID0+IHZvaWQpOiBib29sZWFuIHtcbiAgY29uc3QgaWR4ID0gUy52ZWx0cmFwSW5kZXgoaXRlbUlkKTtcbiAgaWYgKGlkeCA8PSAwKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURERTMgXHUwNDIxXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMuXCIpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy52ZWx0cmFwLCBpZHgpO1xuICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICBjb25zdW1lKCk7XG4gIHRyeSB7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURERTMgXHUwNDEyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNGIFx1MDQzRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0MiBcdTA0M0RcdTA0MzAgJHtTLmVudGl0eU5hbWUoaCl9LmApO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuLy8gLS0tLSBTYWRkbGUgYmFncyAoMjcgc2xvdHMpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuaW50ZXJmYWNlIEJhZ0l0ZW0ge1xuICBpZDogc3RyaW5nO1xuICBuOiBudW1iZXI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWdzT2YoaDogYW55KTogQmFnSXRlbVtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgcmV0dXJuIGFyci5maWx0ZXIoKGUpID0+IGUgJiYgdHlwZW9mIGUuaWQgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIGUubiA9PT0gXCJudW1iZXJcIikuc2xpY2UoMCwgMjcpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZUJhZ3MoaDogYW55LCBsaXN0OiBCYWdJdGVtW10pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncywgbGlzdC5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgwLCAyNykpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5CYWdzTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGxpc3QgPSBiYWdzT2YoaCk7XG4gIGNvbnN0IGhhc1BhY2sgPSAoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpbnY6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgIHJldHVybiBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQgPT09IFwiaHM6c2FkZGxlX3BhY2tcIjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH0pKCk7XG4gIGlmICghaGFzUGFjayAmJiBsaXN0Lmxlbmd0aCA9PT0gMCkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0QyAyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNBLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKGBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiAke1MuZW50aXR5TmFtZShoKX1gKVxuICAgIC5ib2R5KGBcdTAwQTc3XHUwNDIxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzN1x1MDQzMFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzRTogXHUwMEE3ZSR7bGlzdC5sZW5ndGh9LzI3XFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDM3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQ0My5gKTtcbiAgZm9yIChjb25zdCBiIG9mIGxpc3QpIGZvcm0uYnV0dG9uKGBcdTA0MTdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEM6ICR7aXRlbVJ1KGIuaWQpfSB4JHtiLm59YCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjdXIgPSBiYWdzT2YoaCk7XG4gICAgICAgIGlmIChzZWwgPCBsaXN0Lmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGVudHJ5ID0gY3VyW3NlbF07XG4gICAgICAgICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBpZiAoIWludikgcmV0dXJuO1xuICAgICAgICAgIGludi5hZGRJdGVtKG5ldyBJdGVtU3RhY2soZW50cnkuaWQsIGVudHJ5Lm4pKTtcbiAgICAgICAgICBjdXIuc3BsaWNlKHNlbCwgMSk7XG4gICAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IGxpc3QubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaW52ID0gaGVsZENvbnRhaW5lcihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKCFoZWxkKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoaGVsZC5tYXhBbW91bnQgPD0gMSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDEyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDJcdTA0M0VcdTA0MzIgKFx1MDQzRFx1MDQzNSBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIgXHUwNDM4IFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RSkuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBleGlzdGluZyA9IGN1ci5maW5kKChlKSA9PiBlLmlkID09PSBoZWxkLnR5cGVJZCAmJiBlLm4gPCA2NCk7XG4gICAgICAgICAgbGV0IHB1dCA9IGhlbGQuYW1vdW50O1xuICAgICAgICAgIGlmIChleGlzdGluZykge1xuICAgICAgICAgICAgY29uc3Qgc3BhY2UgPSA2NCAtIGV4aXN0aW5nLm47XG4gICAgICAgICAgICBjb25zdCBtb3ZlID0gTWF0aC5taW4oc3BhY2UsIHB1dCk7XG4gICAgICAgICAgICBleGlzdGluZy5uICs9IG1vdmU7XG4gICAgICAgICAgICBwdXQgLT0gbW92ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHB1dCA+IDApIHtcbiAgICAgICAgICAgIGlmIChjdXIubGVuZ3RoID49IDI3KSB7XG4gICAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NEIgKDI3IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMikuXCIpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjdXIucHVzaCh7IGlkOiBoZWxkLnR5cGVJZCwgbjogcHV0IH0pO1xuICAgICAgICAgICAgcHV0ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgICBpbnYuc2V0SXRlbShpZHgsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuLy8gLS0tLSBDYXJnbyBjYXJ0IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5DYXJ0TWVudShwbGF5ZXI6IGFueSwgY2FydDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGNvbXA6IGFueSA9IGNhcnQuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKSA/PyBjYXJ0LmdldENvbXBvbmVudChcImludmVudG9yeVwiKTtcbiAgY29uc3QgYyA9IGNvbXA/LmNvbnRhaW5lcjtcbiAgaWYgKCFjKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDIzIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDQzXHUwNDNBXHUwNDMwLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgdG90YWxzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQpIHRvdGFsc1tpdC50eXBlSWRdID0gKHRvdGFsc1tpdC50eXBlSWRdID8/IDApICsgaXQuYW1vdW50O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGNvbnN0IGlkcyA9IE9iamVjdC5rZXlzKHRvdGFscykuc2xpY2UoMCwgMjApO1xuICBjb25zdCBib2R5VGV4dCA9XG4gICAgYFx1MDBBNzdcdTA0MTNcdTA0NDBcdTA0NDNcdTA0Mzc6IFx1MDBBN2Uke09iamVjdC5rZXlzKHRvdGFscykubGVuZ3RofSBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3LCBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UgXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyOiBcdTAwQTdlJHtjLmVtcHR5U2xvdHNDb3VudCA/PyBcIj9cIn0vNTRcXG5gICtcbiAgICBcIlx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzggXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0NDMuIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzUgXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDQzXHUwNDQyIFx1MDQzNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0QyAyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0MFx1MDQzMC5cIjtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVERURFIFx1MDQxM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzBcIikuYm9keShib2R5VGV4dCk7XG4gIGZvciAoY29uc3QgaWQgb2YgaWRzKSBmb3JtLmJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShpZCl9IHgke3RvdGFsc1tpZF19YCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgaWRzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGlkID0gaWRzW3NlbF07XG4gICAgICAgICAgbGV0IGxlZnQgPSA2NDtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZSAmJiBsZWZ0ID4gMDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgICAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSBpZCkgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgICAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZWZ0IC09IHRha2U7XG4gICAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgICBpZiAoaW52KSBpbnYuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGlkLCB0YWtlKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gaWRzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICAgIGlmICghaGVsZCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGhlbGQubWF4QW1vdW50IDw9IDEpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0NDMgXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3Qgc3RhY2sgPSBuZXcgSXRlbVN0YWNrKGhlbGQudHlwZUlkLCBoZWxkLmFtb3VudCk7XG4gICAgICAgICAgY29uc3QgbGVmdG92ZXIgPSBjLmFkZEl0ZW0oc3RhY2spO1xuICAgICAgICAgIGlmIChsZWZ0b3Zlcikge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzNSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCB7IHN5c3RlbSwgd29ybGQgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgcXVlc3RFdmVudCwgdGlja1F1ZXN0cyB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgdGlja1N0cnVjdHVyZXMgfSBmcm9tIFwiLi9zdHJ1Y3R1cmVzXCI7XG5pbXBvcnQgeyB0aWNrQ3JvcHMgfSBmcm9tIFwiLi93b3JsZFwiO1xuaW1wb3J0IHsgc3luY0hvcnNlVmlzdWFscyB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgcmVjb3JkUmlkZSwgcmVjb3JkVGFtZWRCcmVlZCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuXG5jb25zdCBHQUlUX0RSQUlOID0gWzAsIDAuNSwgMC45LCAxLjVdO1xuXG5mdW5jdGlvbiBtb3VudE9mKHA6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgciA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKTtcbiAgICByZXR1cm4gciAmJiByLmVudGl0eVJpZGluZ09uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5lYXJieUhvcnNlcyhkaW06IGFueSwgbG9jOiBhbnksIGRpc3Q6IG51bWJlcik6IGFueVtdIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IGRpc3QsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIGlzTmlnaHQoKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9ICh3b3JsZCBhcyBhbnkpLmdldFRpbWVPZkRheSA/IHdvcmxkLmdldFRpbWVPZkRheSgpIDogMDtcbiAgICByZXR1cm4gdCA+IDEzMDAwICYmIHQgPCAyMzAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRvcFNvbGlkKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgZm9yIChsZXQgZHkgPSAxNDsgZHkgPj0gLTE0OyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkgKyBkeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgaWYgKGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGF2YVwiKSByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNodW5rIG1heSBub3QgYmUgbG9hZGVkXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLmZsb29yKHkpO1xufVxuXG5mdW5jdGlvbiBhcHBseUhvcnNlRWZmZWN0cyhoOiBhbnksIGdhaXQ6IG51bWJlciwgc3RhbWluYTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzcGVlZFwiKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoc3RhbWluYSA8PSAwIHx8IGdhaXQgPD0gMCkge1xuICAgIGlmIChzdGFtaW5hIDw9IDApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGFtcCA9IE1hdGgubWluKDMsIGdhaXQgLSAxICsgKHNob2UgJiYgc2hvZS5hbXAgPj0gMiA/IDEgOiAwKSk7XG4gIHRyeSB7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IGFtcCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHRyZWFkUGVya3MoaDogYW55LCByaWRlcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGlmICghYnIpIHJldHVybjtcbiAgY29uc3QgZGltID0gaC5kaW1lbnNpb247XG4gIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gIHRyeSB7XG4gICAgc3dpdGNoIChici5wZXJrKSB7XG4gICAgICBjYXNlIFwiaGVhbF9yaWRlclwiOlxuICAgICAgICBpZiAocmlkZXIpIHJpZGVyLmFkZEVmZmVjdChcInJlZ2VuZXJhdGlvblwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMTUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcImdsaWRlXCI6XG4gICAgICAgIGlmIChyaWRlcikge1xuICAgICAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMikgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZmlyZVwiOiB7XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCBsb2MpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGJlbG93ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCksIHk6IE1hdGguZmxvb3IobG9jLnkgLSAwLjUpLCB6OiBNYXRoLmZsb29yKGxvYy56KSB9KTtcbiAgICAgICAgICBpZiAoYmVsb3cgJiYgKGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bGF2YVwiIHx8IGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Zmxvd2luZ19sYXZhXCIpKSB7XG4gICAgICAgICAgICBjb25zdCB2ID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGxvYy54ICsgdi54ICogMC4wNSwgeTogbG9jLnkgKyAwLjEyLCB6OiBsb2MueiArIHYueiAqIDAuMDUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJuaWdodFwiOlxuICAgICAgICBpZiAoaXNOaWdodCgpKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJzaGltbWVyXCI6XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYXBwbHlTYWRkbGVBbmRMYW1wKGg6IGFueSwgcmlkZXI6IGFueSwgYnI6IGFueSk6IHZvaWQge1xuICBpZiAoYnIgJiYgYnIubXl0aGljYWwpIHF1ZXN0RXZlbnQocmlkZXIsIFwibXl0aGljXCIpO1xuICB0cnkge1xuICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IHNhZGRsZUlkOiBzdHJpbmcgfCB1bmRlZmluZWQgPSBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQ7XG4gICAgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9yYWNlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBlbHNlIGlmIChzYWRkbGVJZCA9PT0gXCJoczpzYWRkbGVfYmF0dGxlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCkgPT09IHRydWUpIHtcbiAgICBjb25zdCBuaWdodCA9IGlzTmlnaHQoKTtcbiAgICBpZiAobmlnaHQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJpZGVyLmFkZEVmZmVjdChcIm5pZ2h0X3Zpc2lvblwiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS45LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tSaWRlcnMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICBsZXQgZ2FpdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSkpO1xuICAgIGxldCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICAgIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpLmlkO1xuICAgIGNvbnN0IG1vdmluZyA9IFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4wODtcbiAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIGlmIChtb3ZpbmcgJiYgZ2FpdCA+IDApIHtcbiAgICAgIGxldCBkcmFpbiA9IEdBSVRfRFJBSU5bZ2FpdF07XG4gICAgICBpZiAodHJhaXQgPT09IFwiZmFzdFwiKSBkcmFpbiAqPSAxLjI7XG4gICAgICBpZiAodHJhaXQgPT09IFwiY2FsbVwiKSBkcmFpbiAqPSAwLjk7XG4gICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJ0b2x0XCIgJiYgZ2FpdCA9PT0gMSkgZHJhaW4gKj0gMC42O1xuICAgICAgc3QgLT0gZHJhaW47XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0ICs9IDEuNiAqIChiciAmJiBici5wZXJrID09PSBcIm1vdW50YWluXCIgPyAxLjIgOiAxKTtcbiAgICB9XG4gICAgc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0KSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIHN0KTtcbiAgICBpZiAoc3QgPD0gMCkgZ2FpdCA9IDA7XG4gICAgYXBwbHlIb3JzZUVmZmVjdHMoaCwgZ2FpdCwgc3QpO1xuICAgIHRyZWFkUGVya3MoaCwgcCk7XG4gICAgYXBwbHlTYWRkbGVBbmRMYW1wKGgsIHAsIGJyKTtcbiAgICByZWNvcmRSaWRlKHAsIGJyKTtcbiAgICByZWNvcmRUYW1lZEJyZWVkKHAsIGJyPy5pZCk7XG4gICAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgICAvLyBBcm1vciBlbmNoYW50bWVudHMgaGVscCB0aGUgcmlkZXIuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IGxpc3QgPSByYXcgPyBKU09OLnBhcnNlKHJhdykgOiBbXTtcbiAgICAgIGlmIChBcnJheS5pc0FycmF5KGxpc3QpKSB7XG4gICAgICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICAgICAgaWYgKGUuaWQgPT09IFwicHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwicHJvamVjdGlsZV9wcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJibGFzdF9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgIHAuYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIE51bWJlcihlLmx2bCkgLSAxKSksIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmaXJlX3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGUuaWQgPT09IFwiZmVhdGhlcl9mYWxsaW5nXCIpIHtcbiAgICAgICAgICAgIHAuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzBFICR7Uy5HQUlUX05BTUVTW2dhaXRdfSAgXHUwMEE3ZiR7Uy5iYXIoc3QsIDEwMCwgOCl9IFx1MDBBNzdcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrTGFzc28oKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbGFzc29lZFwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxpc3QgPSBbXTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgIGNvbnN0IHBpZCA9IGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBjb25zdCBwID0gcGlkID8gd29ybGQuZ2V0QWxsUGxheWVycygpLmZpbmQoKHBsKSA9PiBwbC5pZCA9PT0gcGlkKSA6IHVuZGVmaW5lZDtcbiAgICAgIGlmICghcCkge1xuICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZHggPSBlLmxvY2F0aW9uLnggLSBwLmxvY2F0aW9uLng7XG4gICAgICAgIGNvbnN0IGR6ID0gZS5sb2NhdGlvbi56IC0gcC5sb2NhdGlvbi56O1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgICAgaWYgKGRpc3QgPiAyMikge1xuICAgICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZGlzdCA+IDIuMikge1xuICAgICAgICAgIGUudGVsZXBvcnQoeyB4OiBwLmxvY2F0aW9uLnggKyAoZHggLyBkaXN0KSAqIDEuOCwgeTogcC5sb2NhdGlvbi55LCB6OiBwLmxvY2F0aW9uLnogKyAoZHogLyBkaXN0KSAqIDEuOCB9KTtcbiAgICAgICAgICBlLmNsZWFyVmVsb2NpdHkoKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrRG93bmVkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2Rvd25lZFwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGxpc3QgPSBbXTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIGNvbnN0IHVudGlsID0gUy5nZXROdW0oaCwgUy5LLmRvd25lZCwgMCk7XG4gICAgICBpZiAoRGF0ZS5ub3coKSA+IHVudGlsKSB7XG4gICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmluZmVjdGVkKSA9PT0gdHJ1ZSkge1xuICAgICAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICAgICAgY29uc3Qgb3JpZyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgY29uc3QgdHJ1c3QgPSBTLmdldE51bShoLCBTLksudHJ1c3QsIDEpO1xuICAgICAgICAgIGNvbnN0IG5hbWVUYWcgPSBoLm5hbWVUYWc7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IHpoID0gZGltLnNwYXduRW50aXR5KFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLCBsb2MpO1xuICAgICAgICAgICAgaWYgKG9yaWcpIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZywgb3JpZyk7XG4gICAgICAgICAgICB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmluZmVjdGVkLCB0cnVlKTtcbiAgICAgICAgICAgIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIGZhbHNlKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKHpoLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgICAgICAgIGlmIChuYW1lVGFnKSB6aC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgICAgICBkaW0ucGxheVNvdW5kKFwibW9iLnpvbWJpZS5pbmZlY3RcIiwgbG9jKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hcHBseURhbWFnZSgxMDAwKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hcHBseURhbWFnZSgxMDAwKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC41KSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgIGNvbnN0IGxlZnQgPSBNYXRoLmNlaWwoKHVudGlsIC0gRGF0ZS5ub3coKSkgLyAxMDAwKTtcbiAgICAgICAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgICAgICAgIGlmIChwLmRpbWVuc2lvbi5pZCAhPT0gaC5kaW1lbnNpb24uaWQpIGNvbnRpbnVlO1xuICAgICAgICAgIGNvbnN0IGR4ID0gcC5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gcC5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDEwMCkgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTJCNTAgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtsZWZ0fSBcdTA0NDEuIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOCFgKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrWm9tYmllcygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGZvciAoY29uc3QgenQgb2YgUy5aT01CSUVfVFlQRVMpIHtcbiAgICAgIGxldCB6b21iaWVzOiBhbnlbXSA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgem9tYmllcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjYsIHR5cGU6IHp0IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCB6IG9mIHpvbWJpZXMpIHtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjQ1KSBjb250aW51ZTtcbiAgICAgICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBob3JzZXMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogei5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDksIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgICBpZiAoaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIGNvbnRpbnVlO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMiwgeyBjYXVzZTogXCJlbnRpdHlBdHRhY2tcIiwgZGFtYWdpbmdFbnRpdHk6IHogfSk7XG4gICAgICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJmaXJlXCIpIGNvbnRpbnVlO1xuICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmNyaXRpY2FsX2hpdF9lbWl0dGVyXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNjYW5CbG9jayhkaW06IGFueSwgbG9jOiBhbnksIGlkczogc3RyaW5nW10sIHJhZGl1czogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGZvciAobGV0IGR4ID0gLXJhZGl1czsgZHggPD0gcmFkaXVzOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAtcmFkaXVzOyBkeiA8PSByYWRpdXM7IGR6KyspIHtcbiAgICAgIGZvciAobGV0IGR5ID0gMDsgZHkgPD0gMjsgZHkrKykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54ICsgZHgpLCB5OiBNYXRoLmZsb29yKGxvYy55ICsgZHkpLCB6OiBNYXRoLmZsb29yKGxvYy56ICsgZHopIH0pO1xuICAgICAgICAgIGlmIChiICYmIGlkcy5pbmNsdWRlcyhiLnR5cGVJZCkpIHJldHVybiB0cnVlO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIHRpY2tDYXJlKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgaG9yc2VzID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgMzYpO1xuICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgIGlmIChTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgICAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAvLyBFbmNoYW50ZWQgaG9yc2UgYXJtb3IgZ2l2ZXMgdGhlIGhvcnNlIGEgc21hbGwgYmxlc3NpbmcuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByYXdFbmNoID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBlbmNoTGlzdCA9IHJhd0VuY2ggPyBKU09OLnBhcnNlKHJhd0VuY2gpIDogW107XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGVuY2hMaXN0KSkge1xuICAgICAgICAgIGZvciAoY29uc3QgZSBvZiBlbmNoTGlzdCkge1xuICAgICAgICAgICAgaWYgKGUuaWQgPT09IFwicHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwicHJvamVjdGlsZV9wcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJibGFzdF9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDEyMCwgeyBhbXBsaWZpZXI6IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIE51bWJlcihlLmx2bCkgLSAxKSksIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZpcmVfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZlYXRoZXJfZmFsbGluZ1wiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgLy8gSG9tZSBzdGFibGU6IGEgaG9yc2Ugd2l0aCBhIGhvbWUgcmV0dXJucyB0byBpdHMgZmVlZCB0cm91Z2guXG4gICAgICBjb25zdCBob21lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChob21lICYmIFMuaXNUYW1lZChoKSAmJiAhUy5pc1JpZGRlbihoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAgY29uc3QgaHAgPSBob21lLnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgaWYgKGhwLmxlbmd0aCA9PT0gMyAmJiBocC5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHtcbiAgICAgICAgICBjb25zdCBkeCA9IGhwWzBdICsgMC41IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gaHBbMl0gKyAwLjUgLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgaWYgKGQgPiA5KSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiAxLjIsIHk6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAxLjIgfSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyB0aGlyc3RcbiAgICAgIGxldCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICAgICAgY29uc3QgbmVhcldhdGVyID0gc2NhbkJsb2NrKGRpbSwgaC5sb2NhdGlvbiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiwgXCJoczp3YXRlcl90cm91Z2hcIl0sIDMpO1xuICAgICAgaWYgKG5lYXJXYXRlcikgdGhpcnN0ID0gTWF0aC5taW4oMTAwLCB0aGlyc3QgKyAyNSk7XG4gICAgICBlbHNlIHRoaXJzdCA9IE1hdGgubWF4KDAsIHRoaXJzdCAtIDIpO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgdGhpcnN0KTtcbiAgICAgIGlmICh0aGlyc3QgPCAyMCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIHRyb3VnaHNcbiAgICAgIGlmIChzY2FuQmxvY2soZGltLCBoLmxvY2F0aW9uLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgMykpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgICAgICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIDIpKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDEwKSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoc2NhbkJsb2NrKGRpbSwgaC5sb2NhdGlvbiwgW1wiaHM6c2FsdF9saWNrXCJdLCA0KSkge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDgpKTtcbiAgICAgIH1cbiAgICAgIC8vIHRldGhlciB0byBoaXRjaGluZyBwb3N0XG4gICAgICBjb25zdCB0ZXRoZXIgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudGV0aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAodGV0aGVyKSB7XG4gICAgICAgIGlmIChTLmlzUmlkZGVuKGgpKSB7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlciwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBwYXJ0cyA9IHRldGhlci5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCA9PT0gMyAmJiBwYXJ0cy5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHtcbiAgICAgICAgICAgIGNvbnN0IGR4ID0gaC5sb2NhdGlvbi54IC0gcGFydHNbMF07XG4gICAgICAgICAgICBjb25zdCBkeiA9IGgubG9jYXRpb24ueiAtIHBhcnRzWzJdO1xuICAgICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgICBpZiAoZCA+IDYpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogcGFydHNbMF0gKyAoZHggLyBkKSAqIDMsIHk6IHBhcnRzWzFdLCB6OiBwYXJ0c1syXSArIChkeiAvIGQpICogMyB9KTtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIGZvbGxvdyBtb2RlXG4gICAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChtb2RlID09PSBcImZvbGxvd1wiICYmIFMuaXNUYW1lZChoKSkge1xuICAgICAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICAgIGNvbnN0IG93bmVyID0gb3duZXJJZCA/IHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwbCkgPT4gcGwuaWQgPT09IG93bmVySWQpIDogdW5kZWZpbmVkO1xuICAgICAgICBpZiAob3duZXIgJiYgb3duZXIuZGltZW5zaW9uLmlkID09PSBoLmRpbWVuc2lvbi5pZCkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gb3duZXIubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IG93bmVyLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgaWYgKGQgPiA0ICYmIGQgPCA0MCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMC44LCB5OiBvd25lci5sb2NhdGlvbi55ID4gaC5sb2NhdGlvbi55ICsgMSA/IG93bmVyLmxvY2F0aW9uLnkgOiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMC44IH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gZnJpZW5kc2hpcCBwYXJ0aWNsZXNcbiAgICAgIGlmIChoLmRpbWVuc2lvbi5pZCA9PT0gcC5kaW1lbnNpb24uaWQpIHtcbiAgICAgICAgLy8gbm90aGluZyBoZWF2eSBoZXJlXG4gICAgICB9XG4gICAgICB2b2lkIGJyO1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrQ2FydHMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBmb3IgKGNvbnN0IGggb2YgbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgMjApKSB7XG4gICAgICBjb25zdCBwdWxsSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwdWxsSWQpIGNvbnRpbnVlO1xuICAgICAgbGV0IGNhcnRzOiBhbnlbXSA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY2FydHMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJoc191dGlsaXR5XCJdIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgY2FydCA9IGNhcnRzLmZpbmQoKGMpID0+IGMuaWQgPT09IHB1bGxJZCk7XG4gICAgICBpZiAoIWNhcnQpIGNvbnRpbnVlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICAgIGNvbnN0IGJ4ID0gaC5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDIuNjtcbiAgICAgICAgY29uc3QgYnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMi42O1xuICAgICAgICBjYXJ0LnRlbGVwb3J0KHsgeDogYngsIHk6IGgubG9jYXRpb24ueSwgejogYnogfSwgeyByb3RhdGlvbjogeyB4OiAwLCB5OiBoLmdldFJvdGF0aW9uKCkueSB9IH0pO1xuICAgICAgICBpZiAoY2FydC50eXBlSWQgPT09IFwiaHM6cGxvd1wiICYmIFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4xKSB7XG4gICAgICAgICAgZm9yIChsZXQgayA9IDE7IGsgPD0gMjsgaysrKSB7XG4gICAgICAgICAgICBjb25zdCBmeCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiBrO1xuICAgICAgICAgICAgY29uc3QgZnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGJwID0geyB4OiBNYXRoLmZsb29yKGZ4KSwgeTogTWF0aC5mbG9vcihoLmxvY2F0aW9uLnkpLCB6OiBNYXRoLmZsb29yKGZ6KSB9O1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayhicCk7XG4gICAgICAgICAgICBpZiAoYiAmJiAoYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX2Jsb2NrXCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRpcnRcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Z3Jhc3NfcGF0aFwiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0X3dpdGhfcm9vdHNcIikpIHtcbiAgICAgICAgICAgICAgZGltLnNldEJsb2NrVHlwZShicCwgXCJtaW5lY3JhZnQ6ZmFybWxhbmRcIik7XG4gICAgICAgICAgICAgIGNvbnN0IGFib3ZlID0gZGltLmdldEJsb2NrKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSk7XG4gICAgICAgICAgICAgIGlmIChhYm92ZSAmJiBhYm92ZS50eXBlSWQgIT09IFwibWluZWNyYWZ0OmFpclwiKSBkaW0uc2V0QmxvY2tUeXBlKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSwgXCJtaW5lY3JhZnQ6YWlyXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0cnlTcGF3bkhlcmQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMTIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGV4aXN0aW5nID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgNDgpLmZpbHRlcigoaCkgPT4gIVMuaXNUYW1lZChoKSk7XG4gICAgaWYgKGV4aXN0aW5nLmxlbmd0aCA+PSAxMCkgY29udGludWU7XG4gICAgY29uc3QgcG9vbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICBjb25zdCBiciA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjAgKyBNYXRoLnJhbmRvbSgpICogMTI7XG4gICAgY29uc3QgeCA9IHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeiA9IHAubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMiwgeik7XG4gICAgY29uc3QgY291bnQgPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMyk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeDogeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDUsIHksIHo6IHogKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1IH0pO1xuICAgICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgICAgICBpZiAoaSA9PT0gMCkge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBlLm5hbWVUYWcgPSBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC42KSB7XG4gICAgICB0cnkge1xuICAgICAgICBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4LCB5LCB6IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25IdXJ0KGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgaCA9IGV2Lmh1cnRFbnRpdHk7XG4gIGlmICghUy5pc0hvcnNlRW50aXR5KGgpKSByZXR1cm47XG4gIFMuYXNzaWduVHJhaXQoaCk7XG4gIGNvbnN0IGRtZyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3QgYXR0YWNrZXIgPSBkbWc/LmRhbWFnaW5nRW50aXR5O1xuICBpZiAoYXR0YWNrZXIgJiYgYXR0YWNrZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIiAmJiBTLmlzVGFtZWQoaCkpIHtcbiAgICBjb25zdCBjdXIgPSBTLmJvbmRPZihoKTtcbiAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWF4KDAsIGN1ciAtIDAuNSkpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwID0gYXR0YWNrZXIgYXMgYW55O1xuICAgICAgaWYgKHAub25TY3JlZW5EaXNwbGF5ICYmIE1hdGguZmxvb3IoY3VyKSA+IE1hdGguZmxvb3IoUy5ib25kT2YoaCkpKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzdcdTA0MzhcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEM6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfWApO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkRpZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRlYWQgPSBldi5kZWFkRW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShkZWFkKSkgcmV0dXJuO1xuICBpZiAoZGVhZC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgaWYgKFMuaXNCYWJ5KGRlYWQpKSByZXR1cm47XG4gIGlmICghUy5pc1RhbWVkKGRlYWQpKSByZXR1cm47XG4gIGNvbnN0IHNyYyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3Qga2lsbGVyID0gc3JjPy5kYW1hZ2luZ0VudGl0eTtcbiAgY29uc3QgYnlab21iaWUgPSAhIWtpbGxlciAmJiBTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhraWxsZXIudHlwZUlkKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBkZWFkLmxvY2F0aW9uO1xuICAgIGNvbnN0IGRpbSA9IGRlYWQuZGltZW5zaW9uO1xuICAgIGNvbnN0IHJlcGwgPSBkaW0uc3Bhd25FbnRpdHkoZGVhZC50eXBlSWQsIGxvYyk7XG4gICAgdHJ5IHtcbiAgICAgIHJlcGwudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fdGFtZV9hZHVsdFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBTLm1hcmtUYW1lZChyZXBsKTtcbiAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGNvbnN0IGtleXMgPSBbUy5LLnRydXN0LCBTLksudHJhaXQsIFMuSy5wYXJlbnRzLCBTLksuc2hvZSwgUy5LLnNob2VEdXJhLCBTLksub3JpZywgUy5LLm1vZGVdO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IHYgPSBkZWFkLmdldER5bmFtaWNQcm9wZXJ0eShrZXkpO1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdiBhcyBhbnkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZGVhZC5uYW1lVGFnKSByZXBsLm5hbWVUYWcgPSBkZWFkLm5hbWVUYWc7XG4gICAgaWYgKGJ5Wm9tYmllKSB7XG4gICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgaWYgKCFyZXBsLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykpIHtcbiAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIGRlYWQudHlwZUlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgUy5zZXROdW0ocmVwbCwgUy5LLmRvd25lZCwgRGF0ZS5ub3coKSArIDYwMDAwKTtcbiAgICByZXBsLmFkZFRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IHJlcGwuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKDEpO1xuICAgICAgcmVwbC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAyMDAsIHsgYW1wbGlmaWVyOiAxMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuZGVhdGhcIiwgbG9jKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0ZvbGxvdygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGZvciAoY29uc3QgaCBvZiBuZWFyYnlIb3JzZXMocC5kaW1lbnNpb24sIHAubG9jYXRpb24sIDQwKSkge1xuICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpIHx8IFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG1vZGUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKG1vZGUgIT09IFwiZm9sbG93XCIgfHwgIVMuaXNUYW1lZChoKSkgY29udGludWU7XG4gICAgICBpZiAobW91bnRPZihwKSAmJiBtb3VudE9mKHApLmlkID09PSBoLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChvd25lcklkICE9PSBwLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gcC5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgY29uc3QgZHogPSBwLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgIGlmIChkID4gNSAmJiBkIDwgNDApIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiAwLjcsIHk6IHAubG9jYXRpb24ueSA+IGgubG9jYXRpb24ueSArIDEuMiA/IHAubG9jYXRpb24ueSA6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAwLjcgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tTaG9lcygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghc2hvZUlkIHx8ICFTLlNIT0VTW3Nob2VJZF0pIGNvbnRpbnVlO1xuICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMTUpIHtcbiAgICAgIGxldCBkdXJhID0gUy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBTLlNIT0VTW3Nob2VJZF0uZHVyYWJpbGl0eSk7XG4gICAgICBkdXJhIC09IDE7XG4gICAgICBpZiAoZHVyYSA8PSAwKSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERDI4IFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzhcdTA0MzdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0QyFcIik7XG4gICAgICAgICAgcC5wbGF5U291bmQoXCJyYW5kb20uYnJlYWtcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIGR1cmEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc3RhcnRTeXN0ZW1zKCk6IHZvaWQge1xuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICB0aWNrUmlkZXJzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICB0aWNrTGFzc28oKTtcbiAgICAgIHRpY2tEb3duZWQoKTtcbiAgICAgIHRpY2tGb2xsb3coKTtcbiAgICAgIHRpY2tTaG9lcygpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9LCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja0NhcnRzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDIpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHRpY2tab21iaWVzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDIwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICB0aWNrQ2FyZSgpO1xuICAgICAgdHJ5U3Bhd25IZXJkKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja1F1ZXN0cygpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9LCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja0Nyb3BzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja1N0cnVjdHVyZXMoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSwgMjAwKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNob3dCb25kQ2hhbmdlKHA6IGFueSwgaDogYW55LCBvbGRMZXZlbDogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBpZiAobHZsICE9PSBvbGRMZXZlbCkge1xuICAgIGNvbnN0IHR4dCA9IGx2bCA+IG9sZExldmVsID8gYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YCA6IGBcdUQ4M0RcdURDOTQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzQlx1MDQzRTogJHtTLmJvbmRTdGFycyhsdmwpfWA7XG4gICAgdHJ5IHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcih0eHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUyB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG5jb25zdCBTVFJVQ1RfQ0QgPSBcImhzOnN0cnVjdF9jZFwiO1xuY29uc3QgTk9STUFMID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuXG5mdW5jdGlvbiBwdXQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIHR5cGU6IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGRpbS5zZXRCbG9ja1R5cGUoeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkpLCB6OiBNYXRoLmZsb29yKHopIH0sIHR5cGUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBjaHVuayBpcyBub3QgbG9hZGVkXG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDEwOyBkeSA+PSAtMTI7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmxlYXZlc1wiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpvYWtfbGVhdmVzXCIpIHtcbiAgICAgICAgcmV0dXJuIE1hdGguZmxvb3IoeSArIGR5KSArIDE7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGZpbmRTaXRlKGRpbTogYW55LCBweDogbnVtYmVyLCBweTogbnVtYmVyLCBwejogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQge1xuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgYXR0ZW1wdCA8IDY7IGF0dGVtcHQrKykge1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAyOCArIE1hdGgucmFuZG9tKCkgKiAxNDtcbiAgICBjb25zdCB4ID0gTWF0aC5mbG9vcihweCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKHB6ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcHkgKyAzLCB6KTtcbiAgICBsZXQgb2sgPSB0cnVlO1xuICAgIGxldCBzdW0gPSAwO1xuICAgIGxldCBuID0gMDtcbiAgICBmb3IgKGxldCBkeCA9IC00OyBkeCA8PSA0ICYmIG9rOyBkeCArPSAyKSB7XG4gICAgICBmb3IgKGxldCBkeiA9IC00OyBkeiA8PSA0ICYmIG9rOyBkeiArPSAyKSB7XG4gICAgICAgIGNvbnN0IGd5ID0gdG9wU29saWQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHopO1xuICAgICAgICBpZiAoTWF0aC5hYnMoZ3kgLSB5KSA+IDEpIG9rID0gZmFsc2U7XG4gICAgICAgIHN1bSArPSBneTtcbiAgICAgICAgbisrO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIW9rIHx8IG4gPT09IDApIGNvbnRpbnVlO1xuICAgIGNvbnN0IGd5ID0gTWF0aC5mbG9vcihzdW0gLyBuKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZ3JvdW5kID0gZGltLmdldEJsb2NrKHsgeCwgeTogZ3kgLSAxLCB6IH0pO1xuICAgICAgaWYgKCFncm91bmQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdDogc3RyaW5nID0gZ3JvdW5kLnR5cGVJZDtcbiAgICAgIGlmICh0LmluY2x1ZGVzKFwid2F0ZXJcIikgfHwgdC5pbmNsdWRlcyhcImxhdmFcIikgfHwgdC5pbmNsdWRlcyhcImxlYXZlc1wiKSB8fCB0ID09PSBcIm1pbmVjcmFmdDppY2VcIiB8fCB0ID09PSBcIm1pbmVjcmFmdDpwYWNrZWRfaWNlXCIpIGNvbnRpbnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIHJldHVybiB7IHgsIHk6IGd5LCB6IH07XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gY2hlc3QoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGxvb3Q6IFtzdHJpbmcsIG51bWJlcl1bXSk6IHZvaWQge1xuICBwdXQoZGltLCB4LCB5LCB6LCBcIm1pbmVjcmFmdDpjaGVzdFwiKTtcbiAgbGV0IHBsYWNlZCA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGJsazogYW55ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICBjb25zdCBjb21wID0gYmxrPy5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpID8/IGJsaz8uZ2V0Q29tcG9uZW50KFwiaW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IGNvbXA/LmNvbnRhaW5lcjtcbiAgICBpZiAoY29udGFpbmVyKSB7XG4gICAgICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgbG9vdCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnRhaW5lci5hZGRJdGVtKG5ldyBJdGVtU3RhY2soaWQsIG4pKTtcbiAgICAgICAgICBwbGFjZWQgPSB0cnVlO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKCFwbGFjZWQpIHtcbiAgICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgbG9vdCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZGltLnNwYXduSXRlbShuZXcgSXRlbVN0YWNrKGlkLCBuKSwgeyB4OiB4ICsgMC41LCB5OiB5ICsgMS4yLCB6OiB6ICsgMC41IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzcGF3bihkaW06IGFueSwgdHlwZUlkOiBzdHJpbmcsIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGJhYnkgPSBmYWxzZSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eSh0eXBlSWQsIHsgeDogeCArIDAuNSwgeSwgejogeiArIDAuNSB9KTtcbiAgICBpZiAoYmFieSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgfVxuICAgIHJldHVybiBlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIGJ1aWxkVmlsbGFnZVN0YWJsZShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19wbGFua3NcIik7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyA1LCBkeSA9PT0gMyA/IFwibWluZWNyYWZ0Om9ha19sb2dcIiA6IFwibWluZWNyYWZ0Om9ha19wbGFua3NcIik7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19zbGFiXCIpO1xuICB9XG4gIGZvciAoY29uc3QgZHggb2YgWzAsIDQsIDhdKSBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6LCBkeSA9PT0gMyA/IFwibWluZWNyYWZ0Om9ha19sb2dcIiA6IFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgcHV0KGRpbSwgeCArIDEsIHkgKyAxLCB6ICsgNCwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDcsIHkgKyAxLCB6ICsgNCwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDIsIHkgKyAxLCB6ICsgNCwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJoczp3YXRlcl90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA4LCB5ICsgMSwgeiArIDIsIFwiaHM6c2FkZGxlX3JhY2tcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDEsIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgY2hlc3QoZGltLCB4ICsgNCwgeSArIDEsIHogKyA0LCBbXG4gICAgW1wiaHM6b2F0c1wiLCA4XSxcbiAgICBbXCJtaW5lY3JhZnQ6c2FkZGxlXCIsIDFdLFxuICAgIFtcIm1pbmVjcmFmdDphcHBsZVwiLCA0XSxcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJtaW5lY3JhZnQ6bGVhZFwiLCAxXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczpmYXJyaWVyXCIsIHggKyAzLCB5ICsgMSwgeiArIDIpO1xufVxuXG5mdW5jdGlvbiBidWlsZFdpbGRQYWRkb2NrKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gMTA7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDEwOyBkeisrKSB7XG4gICAgICBjb25zdCBlZGdlID0gZHggPT09IDAgfHwgZHogPT09IDAgfHwgZHggPT09IDEwIHx8IGR6ID09PSAxMDtcbiAgICAgIGlmICghZWRnZSkgY29udGludWU7XG4gICAgICBpZiAoZHggPj0gNSAmJiBkeCA8PSA2ICYmIGR6ID09PSAwKSB7XG4gICAgICAgIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcImhzOnBhZGRvY2tfZ2F0ZVwiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMDgpIGNvbnRpbnVlO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMiwgeSwgeiArIDUsIFwiaHM6d2F0ZXJfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgOCwgeSwgeiArIDUsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5LCB6IC0gMSwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBjb25zdCBiciA9IE5PUk1BTFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBOT1JNQUwubGVuZ3RoKV07XG4gIGNvbnN0IGhvcnNlczogYW55W10gPSBbXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCBoID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgMiArIGkgKiAzLCB5ICsgMSwgeiArIDMgKyAoaSAlIDIpICogMyk7XG4gICAgaWYgKGggJiYgaSA9PT0gMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgaG9yc2VzLnB1c2goaCk7XG4gIH1cbiAgc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNSwgeSArIDEsIHogKyA3LCB0cnVlKTtcbn1cblxuZnVuY3Rpb24gYnVpbGRBYmFuZG9uZWRSYW5jaChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmICgoZHggKyBkeikgJSAyID09PSAwKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgTWF0aC5yYW5kb20oKSA8IDAuMjUgPyBcIm1pbmVjcmFmdDpjb2Fyc2VfZGlydFwiIDogXCJtaW5lY3JhZnQ6c3BydWNlX3BsYW5rc1wiKTtcbiAgICB9XG4gIH1cbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA2OyBkeisrKSB7XG4gICAgICBpZiAoZHggIT09IDAgJiYgZHggIT09IDggJiYgZHogIT09IDAgJiYgZHogIT09IDYpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c3BydWNlX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgMywgeSArIDEsIHogKyAyLCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBjaGVzdChkaW0sIHggKyA1LCB5ICsgMSwgeiArIDIsIFtcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpnb2xkX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpjb250cmFjdF9ib29rXCIsIDFdLFxuICAgIFtcImhzOm9hdF9zZWVkc1wiLCAzXSxcbiAgICBbXCJtaW5lY3JhZnQ6YnJlYWRcIiwgMl0sXG4gIF0pO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyAxLCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkTm9tYWRDYW1wKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIC8vIHR3byB3b29sIHRlbnRzXG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMTsgZHogPD0gNDsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp3aGl0ZV93b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIDEsIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBpZiAoZHggPT09IDIpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6cmVkX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp5ZWxsb3dfd29vbFwiKTtcbiAgfVxuICBmb3IgKGxldCBkeCA9IDU7IGR4IDw9IDc7IGR4KyspIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgaWYgKGR4ID09PSA2KSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0Om9yYW5nZV93b29sXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAzLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNSwgXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6LCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDYsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgMSwgW1xuICAgIFtcImhzOm9hdF9tYXNoXCIsIDFdLFxuICAgIFtcImhzOnN1Z2FyX2N1YmVcIiwgMl0sXG4gICAgW1wiaHM6b2F0c1wiLCA0XSxcbiAgICBbXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMyk7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkRGF3blNhbmN0dWFyeShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9ibG9ja1wiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gNDsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X3BpbGxhclwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA1LCB6ICsgZHosIFwibWluZWNyYWZ0Omdsb3dzdG9uZVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgMF0sIFs0LCA4XSwgWzAsIDRdLCBbOCwgNF1dKSB7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGNvbnN0IGZsb3dlcnM6IFtudW1iZXIsIG51bWJlciwgc3RyaW5nXVtdID0gW1xuICAgIFsxLCAxLCBcIm1pbmVjcmFmdDpwb3BweVwiXSwgWzcsIDEsIFwibWluZWNyYWZ0OmRhbmRlbGlvblwiXSwgWzEsIDcsIFwibWluZWNyYWZ0OmNvcm5mbG93ZXJcIl0sIFs3LCA3LCBcIm1pbmVjcmFmdDpsaWx5X29mX3RoZV92YWxsZXlcIl0sXG4gICAgWzQsIDQsIFwibWluZWNyYWZ0OnBpbmtfdHVsaXBcIl0sIFsyLCA0LCBcIm1pbmVjcmFmdDphenVyZV9ibHVldFwiXSwgWzYsIDQsIFwibWluZWNyYWZ0Om94ZXllX2RhaXN5XCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtkeCwgZHosIGZdIG9mIGZsb3dlcnMpIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIGYpO1xuICB9XG4gIGNvbnN0IGJyID0gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gXCJ1bmljb3JuXCIgOiBcInBlZ2FzdXNcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyA0KTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBc2hBbHRhcihkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OmJsYWNrc3RvbmVcIik7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1swLCAwXSwgWzgsIDBdLCBbMCwgOF0sIFs4LCA4XV0pIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgZHosIFwibWluZWNyYWZ0OnBvbGlzaGVkX2Jhc2FsdFwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6bWFnbWFcIik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzQsIDRdLCBbMywgNF0sIFs1LCA0XSwgWzQsIDNdLCBbNCwgNV1dKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OmdpbGRlZF9ibGFja3N0b25lXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDIsIHogKyA0LCBcIm1pbmVjcmFmdDpzaHJvb21saWdodFwiKTtcbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcImluZmVybmFsXCIgOiBcInBoYW50b21fc3RlZWRcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyAyKTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgY2hlc3QoZGltLCB4ICsgMSwgeSArIDEsIHogKyA3LCBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAxXSwgW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgMl1dKTtcbn1cblxuY29uc3QgQlVJTERFUlM6IHsgbmFtZTogc3RyaW5nOyB3ZWlnaHQ6IG51bWJlcjsgYnVpbGQ6IChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcikgPT4gdm9pZCB9W10gPSBbXG4gIHsgbmFtZTogXCJcdTA0MTRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDRGXCIsIHdlaWdodDogMjQsIGJ1aWxkOiBidWlsZFZpbGxhZ2VTdGFibGUgfSxcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzOFx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0M0RcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkV2lsZFBhZGRvY2sgfSxcbiAgeyBuYW1lOiBcIlx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NDdcdTA0M0VcIiwgd2VpZ2h0OiAyMCwgYnVpbGQ6IGJ1aWxkQWJhbmRvbmVkUmFuY2ggfSxcbiAgeyBuYW1lOiBcIlx1MDQxQVx1MDQzRVx1MDQ0N1x1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzBcdTA0MzNcdTA0MzVcdTA0NDBcdTA0NENcIiwgd2VpZ2h0OiAxNCwgYnVpbGQ6IGJ1aWxkTm9tYWRDYW1wIH0sXG4gIHsgbmFtZTogXCJcdTA0MjFcdTA0MzJcdTA0NEZcdTA0NDJcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkRGF3blNhbmN0dWFyeSB9LFxuICB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzMFwiLCB3ZWlnaHQ6IDksIGJ1aWxkOiBidWlsZEFzaEFsdGFyIH0sXG5dO1xuXG5mdW5jdGlvbiBwaWNrQnVpbGRlcigpOiAodHlwZW9mIEJVSUxERVJTKVtudW1iZXJdIHtcbiAgY29uc3QgdG90YWwgPSBCVUlMREVSUy5yZWR1Y2UoKHMsIGIpID0+IHMgKyBiLndlaWdodCwgMCk7XG4gIGxldCByID0gTWF0aC5yYW5kb20oKSAqIHRvdGFsO1xuICBmb3IgKGNvbnN0IGIgb2YgQlVJTERFUlMpIHtcbiAgICByIC09IGIud2VpZ2h0O1xuICAgIGlmIChyIDw9IDApIHJldHVybiBiO1xuICB9XG4gIHJldHVybiBCVUlMREVSU1swXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tTdHJ1Y3R1cmVzKCk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXJzID0gd29ybGQuZ2V0QWxsUGxheWVycygpO1xuICBpZiAocGxheWVycy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAvLyBXYW5kZXJpbmcgdHJhZGVyIHNob3dzIHVwIG5vdyBhbmQgdGhlbiBuZWFyIGEgcGxheWVyLlxuICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMjUpIHtcbiAgICBjb25zdCBwID0gcGxheWVyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwbGF5ZXJzLmxlbmd0aCldO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICAgIGNvbnN0IG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgwLCB0eXBlOiBcImhzOnRyYWRlclwiIH0pO1xuICAgICAgaWYgKG5lYXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBkaXN0ID0gMjQgKyBNYXRoLnJhbmRvbSgpICogMTA7XG4gICAgICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICAgICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMywgeik7XG4gICAgICAgIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCwgeSwgeik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREYzIFx1MDQxRFx1MDQzNVx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ1MVx1MDQzQVx1MDQ0MyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDM5IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNC5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cblxuICBsZXQgbGFzdCA9IDA7XG4gIHRyeSB7XG4gICAgbGFzdCA9ICh3b3JsZC5nZXREeW5hbWljUHJvcGVydHkoU1RSVUNUX0NEKSBhcyBudW1iZXIgfCB1bmRlZmluZWQpID8/IDA7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSAwO1xuICB9XG4gIGlmIChEYXRlLm5vdygpIC0gbGFzdCA8IDE1MDAwMCkgcmV0dXJuO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNikgcmV0dXJuO1xuXG4gIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChkaW0uaWQgIT09IFwibWluZWNyYWZ0Om92ZXJ3b3JsZFwiKSByZXR1cm47XG4gIGNvbnN0IHNpdGUgPSBmaW5kU2l0ZShkaW0sIHAubG9jYXRpb24ueCwgcC5sb2NhdGlvbi55LCBwLmxvY2F0aW9uLnopO1xuICBpZiAoIXNpdGUpIHJldHVybjtcbiAgY29uc3QgYnVpbGRlciA9IHBpY2tCdWlsZGVyKCk7XG4gIHRyeSB7XG4gICAgYnVpbGRlci5idWlsZChkaW0sIHNpdGUueCwgc2l0ZS55LCBzaXRlLnopO1xuICAgIHdvcmxkLnNldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QsIERhdGUubm93KCkpO1xuICAgIGZvciAoY29uc3QgcGwgb2YgcGxheWVycykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHBsLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZHggPSBwbC5sb2NhdGlvbi54IC0gc2l0ZS54O1xuICAgICAgICBjb25zdCBkeiA9IHBsLmxvY2F0aW9uLnogLSBzaXRlLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDExMCAqIDExMCkge1xuICAgICAgICAgIHBsLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDNBXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2J1aWxkZXIubmFtZX0gXHUwMEE3cigke3NpdGUueH0sICR7c2l0ZS55fSwgJHtzaXRlLnp9KS5gKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrLCBCbG9ja1Blcm11dGF0aW9uIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5cbmNvbnN0IENST1BTOiBSZWNvcmQ8c3RyaW5nLCB7IHN0YWdlczogbnVtYmVyIH0+ID0ge1xuICBcImhzOm9hdF9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6Y2xvdmVyX3BsYW50XCI6IHsgc3RhZ2VzOiAzIH0sXG4gIFwiaHM6c3dlZXRfY2Fycm90X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbn07XG5cbi8vIENyb3BzIGdyb3cgc3RhZ2UgYnkgc3RhZ2UuIFRoZSBzdGFnZSBpcyBzdG9yZWQgaW4gdGhlIGJsb2NrIHN0YXRlIGhzOmdyb3d0aC5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrQ3JvcHMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBieCA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi54KTtcbiAgICBjb25zdCBieSA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi55KTtcbiAgICBjb25zdCBieiA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi56KTtcbiAgICBmb3IgKGxldCBkeCA9IC0xMDsgZHggPD0gMTA7IGR4KyspIHtcbiAgICAgIGZvciAobGV0IGR6ID0gLTEwOyBkeiA8PSAxMDsgZHorKykge1xuICAgICAgICBmb3IgKGxldCBkeSA9IC0xOyBkeSA8PSAyOyBkeSsrKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0pO1xuICAgICAgICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IGluZm8gPSBDUk9QU1tiLnR5cGVJZF07XG4gICAgICAgICAgICBpZiAoIWluZm8pIGNvbnRpbnVlO1xuICAgICAgICAgICAgbGV0IHN0OiBhbnk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBzdCA9IGIucGVybXV0YXRpb24uZ2V0U3RhdGUoXCJoczpncm93dGhcIiBhcyBhbnkpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHR5cGVvZiBzdCAhPT0gXCJudW1iZXJcIiB8fCBzdCA+PSBpbmZvLnN0YWdlcyAtIDEpIGNvbnRpbnVlO1xuICAgICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjIyKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IG5leHQgPSBzdCArIDE7XG4gICAgICAgICAgICBkaW0uc2V0QmxvY2tQZXJtdXRhdGlvbih7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSwgQmxvY2tQZXJtdXRhdGlvbi5yZXNvbHZlKGIudHlwZUlkLCB7IFwiaHM6Z3Jvd3RoXCI6IG5leHQgfSBhcyBhbnkpKTtcbiAgICAgICAgICAgIGlmIChuZXh0ID09PSBpbmZvLnN0YWdlcyAtIDEgJiYgTWF0aC5yYW5kb20oKSA8IDAuNSkge1xuICAgICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGJ4ICsgZHggKyAwLjUsIHk6IGJ5ICsgZHkgKyAwLjYsIHo6IGJ6ICsgZHogKyAwLjUgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuY29uc3QgR1JBU1NfRFJPUDogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIjogMC4xLFxuICBcIm1pbmVjcmFmdDpncmFzc1wiOiAwLjEsXG4gIFwibWluZWNyYWZ0OnRhbGxfZ3Jhc3NcIjogMC4yLFxuICBcIm1pbmVjcmFmdDpmZXJuXCI6IDAuMSxcbiAgXCJtaW5lY3JhZnQ6bGFyZ2VfZmVyblwiOiAwLjIsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gb25CcmVha0Jsb2NrKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYiA9IGV2LmJsb2NrO1xuICBpZiAoIWIpIHJldHVybjtcbiAgY29uc3QgY2hhbmNlID0gR1JBU1NfRFJPUFtiLnR5cGVJZF07XG4gIGlmICghY2hhbmNlKSByZXR1cm47XG4gIGlmIChNYXRoLnJhbmRvbSgpID4gY2hhbmNlKSByZXR1cm47XG4gIHRyeSB7XG4gICAgYi5kaW1lbnNpb24uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2soXCJoczpvYXRfc2VlZHNcIiwgMSksIHsgeDogYi5sb2NhdGlvbi54ICsgMC41LCB5OiBiLmxvY2F0aW9uLnkgKyAwLjMsIHo6IGIubG9jYXRpb24ueiArIDAuNSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuY29uc3QgRU5DSF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzBcIixcbiAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBmZWF0aGVyX2ZhbGxpbmc6IFwiXHUwNDFEXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQxXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIHByb2plY3RpbGVfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMlwiLFxuICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gIHRob3JuczogXCJcdTA0MjhcdTA0MzhcdTA0M0ZcdTA0NEJcIixcbiAgdW5icmVha2luZzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbn07XG5cbmZ1bmN0aW9uIGFwcGx5QW52aWxFbmNoYW50KHA6IGFueSwgYjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52ID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShwLnNlbGVjdGVkU2xvdEluZGV4KTtcbiAgICBpZiAoIWhlbGQpIHJldHVybjtcbiAgICBjb25zdCBlbmNoQ29tcDogYW55ID0gaGVsZC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6ZW5jaGFudGFibGVcIik7XG4gICAgY29uc3QgbGlzdDogYW55W10gPSBlbmNoQ29tcCAmJiB0eXBlb2YgZW5jaENvbXAuZ2V0RW5jaGFudG1lbnRzID09PSBcImZ1bmN0aW9uXCIgPyBlbmNoQ29tcC5nZXRFbmNoYW50bWVudHMoKSA6IFtdO1xuICAgIGlmIChsaXN0Lmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkpO1xuICAgIGNvbnN0IGggPSBob3JzZXMuZmluZCgoZTogYW55KSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBoaTogYW55ID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgICAgICByZXR1cm4gISFoaT8uY29udGFpbmVyPy5nZXRJdGVtPy4oMSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH0pO1xuICAgIGlmICghaCkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyNjkyIFx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzMiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0MzVcdTA0MzkuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBwaWNrID0gbGlzdFswXTtcbiAgICBjb25zdCBpZCA9IFN0cmluZyhwaWNrPy50eXBlPy5pZCA/PyBwaWNrPy5pZCA/PyBcInByb3RlY3Rpb25cIik7XG4gICAgY29uc3QgbHZsID0gTWF0aC5tYXgoMSwgTWF0aC5taW4oMywgTnVtYmVyKHBpY2s/LmxldmVsID8/IDEpKSk7XG4gICAgbGV0IGN1cjogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHJhdykge1xuICAgICAgICBjb25zdCBhID0gSlNPTi5wYXJzZShyYXcpO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShhKSkgY3VyID0gYTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIGN1ciA9IFtdO1xuICAgIH1cbiAgICBjb25zdCBleCA9IGN1ci5maW5kKChlOiBhbnkpID0+IGUuaWQgPT09IGlkKTtcbiAgICBpZiAoZXgpIHtcbiAgICAgIGlmIChleC5sdmwgPj0gMykge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjY5MiBcdTA0MjMgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM4IFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0NDNcdTA0M0M6ICR7RU5DSF9SVVtpZF0gPz8gaWR9IDMgXHUwNDQzXHUwNDQwLmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBleC5sdmwgPSBNYXRoLm1pbigzLCBleC5sdmwgKyAxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKGN1ci5sZW5ndGggPj0gMykge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTI2OTIgXHUwNDIzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgMyBcdTA0MzdcdTA0MzBcdTA0NDdcdTA0MzBcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjdXIucHVzaCh7IGlkLCBsdmwgfSk7XG4gICAgfVxuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gsIEpTT04uc3RyaW5naWZ5KGN1cikpO1xuICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgIGhlbGQuYW1vdW50IC09IDE7XG4gICAgICBpbnYuc2V0SXRlbShwLnNlbGVjdGVkU2xvdEluZGV4LCBoZWxkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaW52LnNldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCwgdW5kZWZpbmVkKTtcbiAgICB9XG4gICAgcC5wbGF5U291bmQoXCJyYW5kb20uYW52aWxfdXNlXCIpO1xuICAgIGIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNjkyIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTA0NDNcdTA0NDFcdTA0MzhcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7RU5DSF9SVVtpZF0gPz8gaWR9ICR7ZXggPyBleC5sdmwgOiBsdmx9IFx1MDQ0M1x1MDQ0MC5gKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSW50ZXJhY3RCbG9jayhldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHAgPSBldi5wbGF5ZXI7XG4gIGNvbnN0IGIgPSBldi5ibG9jaztcbiAgaWYgKCFwIHx8ICFiKSByZXR1cm47XG4gIGlmIChTdHJpbmcoYi50eXBlSWQpLmluY2x1ZGVzKFwiYW52aWxcIikpIHtcbiAgICBhcHBseUFudmlsRW5jaGFudChwLCBiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGIudHlwZUlkID09PSBcImhzOmZlZWRfdHJvdWdoXCIpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaG9yc2VzID0gYi5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFTLmlzQmFieShoKSk7XG4gICAgICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGRTAgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQ0MyBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBob21lID0gYCR7Yi5sb2NhdGlvbi54fSwke2IubG9jYXRpb24ueSArIDF9LCR7Yi5sb2NhdGlvbi56fWA7XG4gICAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lLCBob21lKTtcbiAgICAgICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSA9PT0gXCJmb2xsb3dcIiB8fCAhaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSwgXCJzdGF5XCIpO1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH1cbiAgICAgIHAucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkUwIFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzMCBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDNFXHUwNDNDIFx1MDQzNFx1MDQzQlx1MDQ0RiAke2hvcnNlcy5sZW5ndGh9IFx1MDQzQlx1MDQzRVx1MDQ0OC4gXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MVx1MDQzMFx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxXHUwNDRFXHUwNDM0XHUwNDMwLmApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBpZiAoYi50eXBlSWQgIT09IFwiaHM6aGl0Y2hpbmdfcG9zdFwiKSByZXR1cm47XG4gIHRyeSB7XG4gICAgY29uc3QgaG9yc2VzID0gYi5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNSwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhUy5pc1JpZGRlbihoKSk7XG4gICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICBpZiAoIWgpIHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REMzNCBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQ0Rlx1MDQzN1x1MDQzOC5cIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlLCBcInN0YXlcIik7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlciwgYCR7Yi5sb2NhdGlvbi54fSwke2IubG9jYXRpb24ueSArIDF9LCR7Yi5sb2NhdGlvbi56fWApO1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuMywgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIHAucGxheVNvdW5kKFwibW9iLmhvcnNlLmxlYXRoZXJcIik7XG4gICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQ0Rlx1MDQzN1x1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0EgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDNEXHUwNDM1LmApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsU0FBQUEsUUFBTyxVQUFBQyxlQUFjOzs7QUNBOUI7QUFBQSxFQUNFLFFBQVU7QUFBQSxJQUNSO0FBQUEsTUFDRSxJQUFNO0FBQUEsTUFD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RyxJQUFJLEdBQUcsR0FBRyxJQUFJLEVBQUUsQ0FBQztBQUN0RSxNQUFBQSxPQUFNLFlBQVksU0FBTSxNQUFNLHFEQUFrQixHQUFHLEVBQUU7QUFDckQ7QUFBQSxJQUNGO0FBQ0EsUUFBSSxNQUFNLE9BQU8sR0FBRyxNQUFNLFNBQVM7QUFDakMsTUFBQUEsT0FBTSxZQUFZLDZOQUF3SDtBQUFBLElBQzVJO0FBQ0EsUUFBSSxNQUFNLE9BQU8sR0FBRyxNQUFNLFdBQVc7QUFDbkMsWUFBTSxTQUFTLE1BQU07QUFDckIsVUFBSSxDQUFDLFVBQVUsT0FBTyxXQUFXLG1CQUFvQjtBQUNyRCxZQUFNLE1BQU0sT0FBTztBQUNuQixVQUFJO0FBQ0YsUUFBQ0EsT0FBYyxtQkFBbUIsZ0JBQWdCLENBQUM7QUFBQSxNQUNyRCxRQUFRO0FBQUEsTUFFUjtBQUNBLE1BQUFBLE9BQU0sWUFBWSxpTUFBK0MsS0FBSyxNQUFNLElBQUksQ0FBQyxDQUFDLEtBQUssS0FBSyxNQUFNLElBQUksQ0FBQyxDQUFDLEtBQUssS0FBSyxNQUFNLElBQUksQ0FBQyxDQUFDLE1BQU07QUFBQSxJQUN0STtBQUFBLEVBQ0Y7QUFBQSxFQUNBLEVBQUUsWUFBWSxDQUFDLE1BQU0sRUFBRTtBQUN6QjtBQUVBRCxRQUFPLFdBQVcsTUFBTTtBQUN0QixFQUFBQyxPQUFNLFlBQVksMjBCQUEwSztBQUM5TCxHQUFHLEdBQUc7IiwKICAibmFtZXMiOiBbIndvcmxkIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAid29ybGQiLCAic3lzdGVtIiwgIkl0ZW1TdGFjayIsICJBY3Rpb25Gb3JtRGF0YSIsICJNb2RhbEZvcm1EYXRhIiwgIndvcmxkIiwgInN5c3RlbSIsICJBY3Rpb25Gb3JtRGF0YSIsICJ3b3JsZCIsICJxIiwgIkFjdGlvbkZvcm1EYXRhIiwgInN5c3RlbSIsICJ3b3JsZCIsICJzeXN0ZW0iLCAiSXRlbVN0YWNrIiwgIkFjdGlvbkZvcm1EYXRhIiwgInN5c3RlbSIsICJBY3Rpb25Gb3JtRGF0YSIsICJJdGVtU3RhY2siLCAicHV0IiwgIkl0ZW1TdGFjayIsICJBY3Rpb25Gb3JtRGF0YSIsICJzeXN0ZW0iLCAiTW9kYWxGb3JtRGF0YSIsICJ3b3JsZCIsICJoIiwgIndvcmxkIiwgInN5c3RlbSIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiZ3kiLCAiSXRlbVN0YWNrIiwgIndvcmxkIiwgInAiLCAiZGltIiwgIndvcmxkIiwgIkl0ZW1TdGFjayIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiRU5DSF9SVSIsICJoIiwgIndvcmxkIiwgInRvcFNvbGlkIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIl0KfQo=
