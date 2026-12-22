// src/main.ts
import { world as world12, system as system7 } from "@minecraft/server";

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
  foal: "hs:foal",
  herdLeader: "hs:herd_leader",
  mother: "hs:mother",
  rest: "hs:rest",
  wet: "hs:wet",
  flight: "hs:flight",
  flyBase: "hs:fly_base",
  flySt: "hs:fly_st"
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
import { world as world6, system as system4, ItemStack as ItemStack3 } from "@minecraft/server";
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

// src/flight.ts
import { world as world5 } from "@minecraft/server";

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

// src/flight.ts
var mounts = /* @__PURE__ */ new Map();
var HOVER_MAX = 24;
function mountOf(p) {
  try {
    const r = p.getComponent("minecraft:riding");
    return r && r.entityRidingOn;
  } catch {
    return void 0;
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
function toggleFlight(player, h) {
  if (!h || !isHorseEntity(h)) {
    player.onScreenDisplay.setActionBar("\u{1FABD} \u0412\u043E\u0437\u044C\u043C\u0438 \u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435 \u043F\u043E\u0432\u043E\u0434\u044C\u044F \u0432\u0435\u0440\u0445\u043E\u043C \u043D\u0430 \u043F\u0435\u0433\u0430\u0441\u0435.");
    return false;
  }
  const br = breedOfEntity(h.typeId);
  if (!br || br.perk !== "glide") {
    player.onScreenDisplay.setActionBar("\u{1FABD} \u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435 \u043F\u043E\u0432\u043E\u0434\u044C\u044F \u0441\u043B\u0443\u0448\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0435\u0433\u0430\u0441\u0430.");
    return false;
  }
  if (!isTamed(h) || h.hasTag("hs_downed")) {
    player.onScreenDisplay.setActionBar("\u{1FABD} \u041F\u0435\u0433\u0430\u0441 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D \u0438 \u0437\u0434\u043E\u0440\u043E\u0432.");
    return false;
  }
  if (isFlying(h)) {
    endFlight(h, player, "\u{1FABD} \u041F\u0435\u0433\u0430\u0441 \u043F\u043B\u0430\u0432\u043D\u043E \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0437\u0435\u043C\u043B\u044E.");
    mounts.delete(player.id);
    return true;
  }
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
    mounts.set(player.id, h.id);
    h.applyImpulse({ x: 0, y: 0.75, z: 0 });
    player.addEffect("slow_falling", 240, { amplifier: 0, showParticles: false });
    player.onScreenDisplay.setActionBar("\u{1FABD} \u0412\u0437\u043B\u0451\u0442! \u0421\u043C\u043E\u0442\u0440\u0438, \u043A\u0443\u0434\u0430 \u043B\u0435\u0442\u0435\u0442\u044C, \u0438 \u0436\u043C\u0438 \u0432\u043F\u0435\u0440\u0451\u0434. \u041F\u043E\u0432\u043E\u0434\u044C\u044F \u043E\u043F\u0443\u0441\u043A\u0430\u044E\u0442 \u043D\u0430 \u0437\u0435\u043C\u043B\u044E.");
  } catch (e) {
    logError("flight.takeoff", e);
    endFlight(h, player, "\u{1FABD} \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u0437\u043B\u0435\u0442\u0435\u0442\u044C.");
    return false;
  }
  return true;
}
function tickFlight() {
  for (const p of world5.getAllPlayers()) {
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
          old = world5.getEntity(tracked);
        } catch {
          old = void 0;
        }
        if (old && isFlying(old)) endFlight(old, p, "\u{1FABD} \u041F\u043E\u043B\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D.");
        mounts.delete(p.id);
        continue;
      }
    }
    if (!h || !isHorseEntity(h)) continue;
    let st = Math.max(0, Math.min(100, getNum(h, K.flySt, 100)));
    if (!isFlying(h)) {
      if (st < 100) setNum(h, K.flySt, Math.min(100, st + 0.6));
      continue;
    }
    const br = breedOfEntity(h.typeId);
    if (!br || br.perk !== "glide") {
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
      p.onScreenDisplay.setActionBar(`\u{1FABD} \u041F\u043E\u043B\u0451\u0442  ${bar(st, 100, 8)} ${Math.round(st)}%  \xA77\u0432\u044B\u0441\u043E\u0442\u0430: \xA7f${alt} \u043C${warn}`);
    } catch (e) {
      logError("flight.tick", e);
    }
  }
}
function flightStamina(h) {
  return Math.round(getNum(h, K.flySt, 100));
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
  const flyLine = br && br.perk === "glide" ? `
\u{1FABD} \u0421\u0438\u043B\u044B \u043F\u043E\u043B\u0451\u0442\u0430: \xA7f${flightStamina(h)}% \xA77(\u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435 \u043F\u043E\u0432\u043E\u0434\u044C\u044F \u2014 \u0432\u0437\u043B\u0451\u0442 \u0438 \u043F\u043E\u0441\u0430\u0434\u043A\u0430)` : "";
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
    `\u{1F6CF} \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435: \xA7f${stateRu} \xA77| \u0428\u0435\u0440\u0441\u0442\u044C: \xA7f${wet}`,
    downed ? "\xA7c\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430! \u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C." : ""
  ].filter((l) => l.length > 0).join("\n") + flyLine;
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
          setMode(h, next);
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
    day = world6.getDay();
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
  { label: "\u{1FABD} \u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435 \u043F\u043E\u0432\u043E\u0434\u044C\u044F \u2014 8 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432", cost: 8, item: "hs:sky_reins", count: 1 },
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
import { world as world10, system as system5 } from "@minecraft/server";

// src/structures.ts
import { world as world7, ItemStack as ItemStack4 } from "@minecraft/server";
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
  const players = world7.getAllPlayers();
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
    last = world7.getDynamicProperty(STRUCT_CD) ?? 0;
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
    world7.setDynamicProperty(STRUCT_CD, Date.now());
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
import { world as world8, ItemStack as ItemStack5, BlockPermutation } from "@minecraft/server";
var CROPS = {
  "hs:oat_crop": { stages: 4 },
  "hs:clover_plant": { stages: 3 },
  "hs:sweet_carrot_crop": { stages: 4 }
};
var cropSlice = 0;
function tickCrops() {
  const slice = cropSlice;
  cropSlice = (cropSlice + 1) % 4;
  for (const p of world8.getAllPlayers()) {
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
    p.playSound("mob.horse.leather");
    p.onScreenDisplay.setActionBar(`\u{1F434} ${entityName(h)} \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430 \u043A \u043F\u0435\u0440\u0435\u043A\u043B\u0430\u0434\u0438\u043D\u0435.`);
  } catch {
  }
}

// src/behavior.ts
import { world as world9 } from "@minecraft/server";
var weatherByDim = /* @__PURE__ */ new Map();
function initWeather() {
  try {
    world9.afterEvents.weatherChange?.subscribe((ev) => {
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
    const t = world9.getTimeOfDay ? world9.getTimeOfDay() : 0;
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
function behaviorOf(h, p, dim, weather, night) {
  if (h.hasTag("hs_downed")) return;
  const tamed = isTamed(h);
  const ridden = isRidden(h);
  const rest = Math.round(getNum(h, K.rest, 0));
  const baby = isBaby(h);
  if (baby) {
    const momId = h.getDynamicProperty(K.mother);
    if (momId && !ridden) {
      let mom;
      try {
        mom = world9.getEntity(momId);
      } catch {
        mom = void 0;
      }
      if (mom && mom.dimension && mom.dimension.id === dim.id) {
        const loc = h.location;
        const ml = mom.location;
        const d = Math.sqrt((ml.x - loc.x) ** 2 + (ml.z - loc.z) ** 2);
        if (d > 3.2 && d < 28) stepToward(h, ml, 0.65);
        if (night && d < 4) h.addEffect("slowness", 60, { amplifier: 5, showParticles: false });
      }
    }
    return;
  }
  let threat;
  if (!ridden) {
    try {
      const mobs = dim.getEntities({ location: h.location, maxDistance: 8, families: ["monster"] });
      let bestD = Infinity;
      for (const m of mobs) {
        if (!HOSTILE_TYPES.has(m.typeId)) continue;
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
    }
  }
  const trait = traitOf(h).id;
  if (threat) {
    const pug = trait === "shy";
    const storm = weather === "thunder" && trait !== "brave" && trait !== "calm";
    if ((pug || !tamed && storm) && Math.random() < 0.75) {
      panic(h, threat.location);
      return;
    }
    if (rest > 0) {
      h.setDynamicProperty(K.rest, 0);
      try {
        h.removeEffect("slowness");
      } catch {
      }
    }
  }
  if (tamed) {
    const ownerId = h.getDynamicProperty(K.owner);
    const loc = h.location;
    if (ownerId) {
      let owner;
      try {
        owner = world9.getEntity(ownerId);
      } catch {
        owner = void 0;
      }
      if (owner && owner.dimension && owner.dimension.id === dim.id) {
        const d = Math.sqrt((owner.location.x - loc.x) ** 2 + (owner.location.z - loc.z) ** 2);
        if (d < 6) {
          const now = Date.now();
          const prev = ownerSeen.get(h.id);
          ownerSeen.set(h.id, now);
          if (ownerSeen.size > 400) ownerSeen.clear();
          if (prev !== void 0 && now - prev > 15e3) {
            try {
              owner.onScreenDisplay?.setActionBar?.(`\u{1F434} ${entityName(h)} \u0443\u0437\u043D\u0430\u043B(\u0430) \u0442\u0435\u0431\u044F!`);
              dim.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.4, z: loc.z });
            } catch {
            }
          }
        }
      }
    }
  }
  if (ridden) return;
  if (!tamed && rest === 0) {
    const leaderId = h.getDynamicProperty(K.herdLeader);
    if (leaderId) {
      let leader;
      try {
        leader = world9.getEntity(leaderId);
      } catch {
        leader = void 0;
      }
      if (leader && leader.dimension && leader.dimension.id === dim.id) {
        const loc = h.location;
        const ll = leader.location;
        const d = Math.sqrt((ll.x - loc.x) ** 2 + (ll.z - loc.z) ** 2);
        if (d > 4 && d < 26) stepToward(h, ll, 0.55);
      }
    }
  }
  if (rest === 0) {
    const idle = speedHorizontal(h) < 0.06;
    const ownerClose = tamed && !!h.getDynamicProperty(K.owner) && (() => {
      try {
        const o = world9.getEntity(h.getDynamicProperty(K.owner));
        if (!o || !o.dimension || o.dimension.id !== dim.id) return false;
        return Math.sqrt((o.location.x - h.location.x) ** 2 + (o.location.z - h.location.z) ** 2) < 7;
      } catch {
        return false;
      }
    })();
    const mode = h.getDynamicProperty(K.mode);
    if (idle && !threat && mode !== "follow" && !ownerClose && weather === "clear") {
      if (night && Math.random() < 0.35) {
        h.setDynamicProperty(K.rest, 2);
      } else if (!night && Math.random() < 0.06) {
        h.setDynamicProperty(K.rest, 1);
      }
    }
  } else {
    const wake = night && rest === 1 || !night && rest === 2 || weather !== "clear";
    if (wake) {
      h.setDynamicProperty(K.rest, 0);
      try {
        h.removeEffect("slowness");
      } catch {
      }
    } else {
      try {
        h.addEffect("slowness", 80, { amplifier: rest === 2 ? 6 : 3, showParticles: false });
      } catch {
      }
      return;
    }
  }
  if (rest > 0) return;
  const thirst = getNum(h, K.thirst, 100);
  if (thirst < 45) {
    const water = cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 8);
    if (water) {
      const loc = h.location;
      const d = Math.sqrt((water.x - loc.x) ** 2 + (water.z - loc.z) ** 2);
      if (d > 2.2) stepToward(h, water, 0.6);
    }
  } else {
    const hp = healthOf(h);
    const hungry = hp.cur < hp.max * 0.75 || Math.random() < 0.05;
    if (hungry) {
      const trough = cachedFind(h, "trough", ["hs:feed_trough"], 8);
      const target = trough ?? cachedFind(h, "grass", ["minecraft:short_grass", "minecraft:grass", "minecraft:tall_grass", "minecraft:fern"], 6, -1, 0);
      if (target) {
        const loc = h.location;
        const d = Math.sqrt((target.x - loc.x) ** 2 + (target.z - loc.z) ** 2);
        if (d > 1.8) stepToward(h, target, 0.55);
      }
    }
  }
}
function tickBehavior() {
  const night = isNightNow();
  const players = world9.getAllPlayers();
  const seen = /* @__PURE__ */ new Set();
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
      horses = dim.getEntities({ location: p.location, maxDistance: 32, families: ["horse"] });
    } catch {
      continue;
    }
    for (const h of horses) {
      if (seen.has(h.id)) continue;
      seen.add(h.id);
      try {
        const wet = h.getDynamicProperty(K.wet) === true;
        if (weather === "clear" && wet) h.setDynamicProperty(K.wet, false);
        else if (weather !== "clear" && !wet) h.setDynamicProperty(K.wet, true);
        behaviorOf(h, p, dim, weather, night);
      } catch (e) {
        logError("behavior", e);
      }
    }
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
    const t = world10.getTimeOfDay ? world10.getTimeOfDay() : 0;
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
  for (const p of world10.getAllPlayers()) {
    const h = mountOf2(p);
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
      let regen = 1.6 * (br && br.perk === "mountain" ? 1.2 : 1);
      if (weatherOf(h.dimension) !== "clear") regen *= 0.65;
      st += regen;
    }
    st = Math.max(0, Math.min(100, st));
    setNum(h, K.stamina, st);
    if (st <= 0) gait = 0;
    applyHorseEffects(h, gait, st);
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
    const dim = world10.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_lassoed"] });
    } catch {
      list = [];
    }
    for (const e of list) {
      const pid = e.getDynamicProperty(K.lassoBy);
      const p = pid ? world10.getAllPlayers().find((pl) => pl.id === pid) : void 0;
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
    const dim = world10.getDimension(dimName);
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
        for (const p of world10.getAllPlayers()) {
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
  for (const p of world10.getAllPlayers()) {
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
  for (const p of world10.getAllPlayers()) {
    const dim = p.dimension;
    const horses = nearbyHorses(dim, p.location, 36);
    for (const h of horses) {
      if (isBaby(h)) continue;
      if (done.has(h.id)) continue;
      done.add(h.id);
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
    const dim = world10.getDimension(dimName);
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
        cart = world10.getEntity(pullId);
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
function trySpawnHerd() {
  for (const p of world10.getAllPlayers()) {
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
    const dim = world10.getDimension(dimName);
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
        owner = world10.getEntity(ownerId);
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
  for (const p of world10.getAllPlayers()) {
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
  system5.runInterval(() => safeTick("tickRiders", tickRiders), 10);
  system5.runInterval(() => {
    safeTick("tickLasso", tickLasso);
    safeTick("tickDowned", tickDowned);
    safeTick("tickFollow", tickFollow);
    safeTick("tickShoes", tickShoes);
  }, 10);
  system5.runInterval(() => safeTick("tickFlight", tickFlight), 2);
  system5.runInterval(() => safeTick("tickCarts", tickCarts), 2);
  system5.runInterval(() => safeTick("tickBehavior", tickBehavior), 40);
  system5.runInterval(() => safeTick("tickZombies", tickZombies), 20);
  system5.runInterval(() => {
    safeTick("tickCare", tickCare);
    safeTick("trySpawnHerd", trySpawnHerd);
  }, 100);
  system5.runInterval(() => safeTick("tickQuests", tickQuests), 20);
  system5.runInterval(() => safeTick("tickCrops", tickCrops), 100);
  system5.runInterval(() => safeTick("tickStructures", tickStructures), 200);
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
    if (id === "hs:sky_reins") {
      const riding = player.getComponent("minecraft:riding");
      const h = riding?.entityRidingOn;
      if (h && isHorseEntity(h)) toggleFlight(player, h);
      else player.onScreenDisplay.setActionBar("\u{1FABD} \u0412\u043E\u0437\u044C\u043C\u0438 \u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435 \u043F\u043E\u0432\u043E\u0434\u044C\u044F \u0432\u0435\u0440\u0445\u043E\u043C \u043D\u0430 \u043F\u0435\u0433\u0430\u0441\u0435.");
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
system7.runTimeout(() => {
  world12.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.6 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
}, 40);
startSystems();
world12.afterEvents.itemUse.subscribe(safeHandler("itemUse", (ev) => onItemUse(ev)));
world12.afterEvents.playerInteractWithEntity.subscribe(
  safeHandler("playerInteractWithEntity", (ev) => onInteractEntity(ev))
);
world12.afterEvents.entityHurt.subscribe(safeHandler("entityHurt", (ev) => onHurt(ev)));
world12.afterEvents.entityDie.subscribe(safeHandler("entityDie", (ev) => onDie(ev)));
world12.afterEvents.playerBreakBlock.subscribe(safeHandler("playerBreakBlock", (ev) => onBreakBlock(ev)));
world12.afterEvents.playerInteractWithBlock.subscribe(
  safeHandler("playerInteractWithBlock", (ev) => onInteractBlock(ev))
);
system7.afterEvents.scriptEventReceive.subscribe(
  (event) => {
    try {
      if (event.id === `${PREFIX}:list`) {
        const list = BREEDS.map((b) => `${b.id} (${b.name.ru})${b.mythical ? " \u2728" : ""}`).join(", ");
        world12.sendMessage(`\xA76[${PREFIX}] \xA7r${list}`);
        return;
      }
      if (event.id === `${PREFIX}:breed`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const breed = getBreed(event.message.trim());
        if (!breed) {
          world12.sendMessage(`\xA7c[${PREFIX}] \u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043E\u0440\u043E\u0434\u044B: ${event.message}`);
          return;
        }
        const loc = player.location;
        player.dimension.spawnEntity(`hs:${breed.id}`, { x: loc.x + 2, y: loc.y, z: loc.z });
        world12.sendMessage(`\xA7a[${PREFIX}] \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043F\u043E\u0440\u043E\u0434\u0430: ${breed.name.ru}`);
        return;
      }
      if (event.id === `${PREFIX}:npc`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const npc = event.message.trim() === "farrier" ? "hs:farrier" : "hs:trader";
        const loc = player.location;
        player.dimension.spawnEntity(npc, { x: loc.x + 2, y: loc.y, z: loc.z });
        world12.sendMessage(`\xA7a[${PREFIX}] NPC \u043F\u0440\u0438\u0437\u0432\u0430\u043D: ${npc}`);
        return;
      }
      if (event.id === `${PREFIX}:diag`) {
        const player = event.sourceEntity;
        if (player && player.typeId === "minecraft:player") sendDiag(player);
        else world12.sendMessage(`\xA76[hs:diag] \xA7r\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u043E\u0448\u0438\u0431\u043A\u0438 \u043F\u0438\u0448\u0443\u0442\u0441\u044F \u0432 \u0436\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E (content log).`);
        return;
      }
      if (event.id === `${PREFIX}:help`) {
        world12.sendMessage(
          "\xA76[hs] \xA7r/scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:struct, hs:diag, hs:help"
        );
      }
      if (event.id === `${PREFIX}:struct`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const loc = player.location;
        try {
          world12.setDynamicProperty("hs:struct_cd", 0);
        } catch (e) {
          logError("struct", e);
        }
        world12.sendMessage(`\xA76[hs] \xA7r\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0440\u044F\u0434\u043E\u043C \u0441 (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})...`);
      }
    } catch (e) {
      logError("scriptEvent", e);
    }
  },
  { namespaces: [PREFIX] }
);
system7.runTimeout(() => {
  world12.sendMessage(
    "\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B. \u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435 \u043F\u043E\u0432\u043E\u0434\u044C\u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442 \u043F\u0435\u0433\u0430\u0441\u0430 \u0432 \u043D\u0435\u0431\u043E."
  );
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvYWNoaWV2ZW1lbnRzLnRzIiwgIi4uLy4uLy4uL3NyYy9leHRyYXMudHMiLCAiLi4vLi4vLi4vc3JjL2ZsaWdodC50cyIsICIuLi8uLi8uLi9zcmMvZGlhZy50cyIsICIuLi8uLi8uLi9zcmMvc3lzdGVtcy50cyIsICIuLi8uLi8uLi9zcmMvc3RydWN0dXJlcy50cyIsICIuLi8uLi8uLi9zcmMvd29ybGQudHMiLCAiLi4vLi4vLi4vc3JjL2JlaGF2aW9yLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IG9uSXRlbVVzZSwgb25JbnRlcmFjdEVudGl0eSB9IGZyb20gXCIuL2l0ZW1zXCI7XG5pbXBvcnQgeyBzdGFydFN5c3RlbXMsIG9uRGllLCBvbkh1cnQgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvbkJyZWFrQmxvY2ssIG9uSW50ZXJhY3RCbG9jayB9IGZyb20gXCIuL3dvcmxkXCI7XG5pbXBvcnQgeyBsb2dFcnJvciwgc2FmZUhhbmRsZXIsIHNlbmREaWFnIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG5jb25zdCBQUkVGSVggPSBcImhzXCI7XG5cbnN5c3RlbS5ydW5UaW1lb3V0KCgpID0+IHtcbiAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDBBN3JcdTA0M0NcdTA0M0VcdTA0MzQgdjEuNiBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzZcdTA0MzVcdTA0M0QuIFx1MDQxRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNDogJHtCUkVFRFMubGVuZ3RofSAoXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDQ1OiAke01ZVEhJQ0FMX0JSRUVEUy5sZW5ndGh9KS5gKTtcbn0sIDQwKTtcblxuc3RhcnRTeXN0ZW1zKCk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLml0ZW1Vc2Uuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiaXRlbVVzZVwiLCAoZXY6IGFueSkgPT4gb25JdGVtVXNlKGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5wbGF5ZXJJbnRlcmFjdFdpdGhFbnRpdHkuc3Vic2NyaWJlKFxuICBzYWZlSGFuZGxlcihcInBsYXllckludGVyYWN0V2l0aEVudGl0eVwiLCAoZXY6IGFueSkgPT4gb25JbnRlcmFjdEVudGl0eShldikpLFxuKTtcblxud29ybGQuYWZ0ZXJFdmVudHMuZW50aXR5SHVydC5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJlbnRpdHlIdXJ0XCIsIChldjogYW55KSA9PiBvbkh1cnQoZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLmVudGl0eURpZS5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJlbnRpdHlEaWVcIiwgKGV2OiBhbnkpID0+IG9uRGllKGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5wbGF5ZXJCcmVha0Jsb2NrLnN1YnNjcmliZShzYWZlSGFuZGxlcihcInBsYXllckJyZWFrQmxvY2tcIiwgKGV2OiBhbnkpID0+IG9uQnJlYWtCbG9jayhldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoQmxvY2suc3Vic2NyaWJlKFxuICBzYWZlSGFuZGxlcihcInBsYXllckludGVyYWN0V2l0aEJsb2NrXCIsIChldjogYW55KSA9PiBvbkludGVyYWN0QmxvY2soZXYpKSxcbik7XG5cbnN5c3RlbS5hZnRlckV2ZW50cy5zY3JpcHRFdmVudFJlY2VpdmUuc3Vic2NyaWJlKFxuICAoZXZlbnQ6IGFueSkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06bGlzdGApIHtcbiAgICAgICAgY29uc3QgbGlzdCA9IEJSRUVEUy5tYXAoKGIpID0+IGAke2IuaWR9ICgke2IubmFtZS5ydX0pJHtiLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWApLmpvaW4oXCIsIFwiKTtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbJHtQUkVGSVh9XSBcdTAwQTdyJHtsaXN0fWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06YnJlZWRgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgICAgY29uc3QgYnJlZWQgPSBnZXRCcmVlZChldmVudC5tZXNzYWdlLnRyaW0oKSk7XG4gICAgICAgIGlmICghYnJlZWQpIHtcbiAgICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Y1ske1BSRUZJWH1dIFx1MDQxRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCOiAke2V2ZW50Lm1lc3NhZ2V9YCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShgaHM6JHticmVlZC5pZH1gLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3YVske1BSRUZJWH1dIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6ICR7YnJlZWQubmFtZS5ydX1gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9Om5wY2ApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBjb25zdCBucGMgPSBldmVudC5tZXNzYWdlLnRyaW0oKSA9PT0gXCJmYXJyaWVyXCIgPyBcImhzOmZhcnJpZXJcIiA6IFwiaHM6dHJhZGVyXCI7XG4gICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShucGMsIHsgeDogbG9jLnggKyAyLCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdhWyR7UFJFRklYfV0gTlBDIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRDogJHtucGN9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpkaWFnYCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmIChwbGF5ZXIgJiYgcGxheWVyLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHNlbmREaWFnKHBsYXllcik7XG4gICAgICAgIGVsc2Ugd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbaHM6ZGlhZ10gXHUwMEE3clx1MDQxRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0M0VcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDM4XHUwNDQ4XHUwNDQzXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0MzZcdTA0NDNcdTA0NDBcdTA0M0RcdTA0MzBcdTA0M0IgXHUwNDQxXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDQwXHUwNDM2XHUwNDM4XHUwNDNDXHUwNDNFXHUwNDMzXHUwNDNFIChjb250ZW50IGxvZykuYCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpoZWxwYCkge1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShcbiAgICAgICAgICBcIlx1MDBBNzZbaHNdIFx1MDBBN3Ivc2NyaXB0ZXZlbnQgaHM6bGlzdCwgaHM6YnJlZWQgPGlkPiwgaHM6bnBjIHRyYWRlcnxmYXJyaWVyLCBoczpzdHJ1Y3QsIGhzOmRpYWcsIGhzOmhlbHBcIixcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpzdHJ1Y3RgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICh3b3JsZCBhcyBhbnkpLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOnN0cnVjdF9jZFwiLCAwKTtcbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgIGxvZ0Vycm9yKFwic3RydWN0XCIsIGUpO1xuICAgICAgICB9XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W2hzXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDM4XHUwNDQxXHUwNDNBIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM5XHUwNDNBXHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0NDEgKCR7TWF0aC5mbG9vcihsb2MueCl9LCAke01hdGguZmxvb3IobG9jLnkpfSwgJHtNYXRoLmZsb29yKGxvYy56KX0pLi4uYCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgbG9nRXJyb3IoXCJzY3JpcHRFdmVudFwiLCBlKTtcbiAgICB9XG4gIH0sXG4gIHsgbmFtZXNwYWNlczogW1BSRUZJWF0gfSxcbik7XG5cbnN5c3RlbS5ydW5UaW1lb3V0KCgpID0+IHtcbiAgd29ybGQuc2VuZE1lc3NhZ2UoXG4gICAgXCJcdTAwQTc3W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDM4IFx1MDQzRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MjAxNCBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0M0VcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyLiBcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MCwgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0MiBcdTA0M0NcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzIsIFx1MDQyMFx1MDQzRVx1MDQzMyBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0NTFcdTA0NDIgXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDQ1IFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFx1MDQzRVx1MDQzMi4gXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQzOCBcdTA0MjhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0EgXHUwNDM0XHUwNDMwXHUwNDRFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0Qi4gXHUwNDFEXHUwNDM1XHUwNDMxXHUwNDM1XHUwNDQxXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0Q1x1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0MzhcdTA0M0NcdTA0MzBcdTA0NEVcdTA0NDIgXHUwNDNGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxXHUwNDMwIFx1MDQzMiBcdTA0M0RcdTA0MzVcdTA0MzFcdTA0M0UuXCIsXG4gICk7XG59LCAxMDApO1xuIiwgIntcbiAgXCJicmVlZHNcIjogW1xuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcmFiaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBcmFiaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMiwgMjZdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45XSxcbiAgICAgIFwic2NhbGVcIjogMC45NixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC43LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJhcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwibWFuZXV2ZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMS4yLCBcInZhbFwiOiAwLjk1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJha2hhbF90ZWtlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQ1XHUwNDMwXHUwNDNCXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBa2hhbC1UZWtlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMCwgMjRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wMixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC40NSxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3VnYXJfY3ViZVwiLFxuICAgICAgXCJwZXJrXCI6IFwic2hpbW1lclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDQsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS45IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJmcmllc2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyNFx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiRnJpZXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzMwLCAzNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC41NSwgMC43NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDgsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzQsIDZdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOnN3ZWV0X2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZGFya19yZXNpc3RcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMTIsIFwidmFsXCI6IDAuNDIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInNoaXJlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsIFwiZW5cIjogXCJTaGlyZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDYsIDUyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTEsIDAuMTVdLFxuICAgICAgXCJqdW1wXCI6IFswLjQsIDAuNTJdLFxuICAgICAgXCJzY2FsZVwiOiAxLjI0LFxuICAgICAgXCJzbG90c1wiOiAyNyxcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJicmVhZFwiLFxuICAgICAgXCJwZXJrXCI6IFwicmFtXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDIsIFwic2F0XCI6IDAuOTUsIFwidmFsXCI6IDAuNjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImNseWRlc2RhbGVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NDFcdTA0MzRcdTA0MzVcdTA0MzlcdTA0M0JcIiwgXCJlblwiOiBcIkNseWRlc2RhbGVcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzQwLCA0NF0sXG4gICAgICBcInNwZWVkXCI6IFswLjEzLCAwLjE3XSxcbiAgICAgIFwianVtcFwiOiBbMC40MiwgMC41NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMTgsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAxLjM1LCBcInZhbFwiOiAxLjI1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJtdXN0YW5nXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIFwiZW5cIjogXCJNdXN0YW5nXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNywgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC43NSxcbiAgICAgIFwidGFtZVwiOiBbNSwgOF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6b2F0X3NoZWFmXCIsXG4gICAgICBcInBlcmtcIjogXCJwbGFpbnNcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAwLjY1LCBcInZhbFwiOiAxLjA1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcHBhbG9vc2FcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgXCJlblwiOiBcIkFwcGFsb29zYVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjQsIDI4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjUsIDAuMzFdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuOTVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzIsIDRdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImNhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYWdpbGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjoge1xuICAgICAgICBcImh1ZVwiOiAwLjA4LFxuICAgICAgICBcInNhdFwiOiAwLjIyLFxuICAgICAgICBcInZhbFwiOiAyLjYsXG4gICAgICAgIFwicGF0dGVyblwiOiBcInNwb3RzXCIsXG4gICAgICAgIFwiZGVuc2l0eVwiOiAwLjE2LFxuICAgICAgICBcInNwb3RcIjogeyBcImh1ZVwiOiAwLjA3LCBcInNhdFwiOiAwLjQsIFwidmFsXCI6IDAuMjggfVxuICAgICAgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFuZGFsdXNpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFuZGFsdXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA0LFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfbWFzaFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYnJhdmVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDcsIFwidmFsXCI6IDEuNywgXCJwYXR0ZXJuXCI6IFwiZGFwcGxlXCIsIFwiZGVuc2l0eVwiOiAwLjM0IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpY2VsYW5kaWNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkljZWxhbmRpY1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjRdLFxuICAgICAgXCJqdW1wXCI6IFswLjUsIDAuNjVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjksXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjQsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOmNsb3ZlclwiLFxuICAgICAgXCJwZXJrXCI6IFwidG9sdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuOSwgXCJ2YWxcIjogMS43NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaGFmbGluZ2VyXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsIFwiZW5cIjogXCJIYWZsaW5nZXJcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjE4LCAwLjIyXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMC45MixcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwic3VnYXJcIixcbiAgICAgIFwicGVya1wiOiBcIm1vdW50YWluXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDA1LCBcInNhdFwiOiAxLjYsIFwidmFsXCI6IDEuMzUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInVuaWNvcm5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcIiwgXCJlblwiOiBcIlVuaWNvcm5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCAzOF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC43NSwgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiaGVhbF9yaWRlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjAzLCBcInZhbFwiOiAzLjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBlZ2FzdXNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcIiwgXCJlblwiOiBcIlBlZ2FzdXNcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI4LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC44NSwgMS4wNV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZ2xpZGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wOCwgXCJ2YWxcIjogMi40IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpbmZlcm5hbFwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcIiwgXCJlblwiOiBcIkluZmVybmFsIFN0ZWVkXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszNCwgNDBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAwLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiZmlyZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMywgXCJzYXRcIjogMS40LCBcInZhbFwiOiAwLjU1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJwaGFudG9tX3N0ZWVkXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcImVuXCI6IFwiTW9vbmxpdCBQaGFudG9tXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNiwgMC4zMl0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuOSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwibmlnaHRcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuNiwgXCJzYXRcIjogMC41LCBcInZhbFwiOiAxLjMgfVxuICAgIH1cbiAgXVxufVxuIiwgImltcG9ydCBkYXRhIGZyb20gXCIuL2JyZWVkcy5qc29uXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJlZWQge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiB7IHJ1OiBzdHJpbmc7IGVuOiBzdHJpbmcgfTtcbiAgaGVhbHRoOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzcGVlZDogW251bWJlciwgbnVtYmVyXTtcbiAganVtcDogW251bWJlciwgbnVtYmVyXTtcbiAgc2NhbGU6IG51bWJlcjtcbiAgc2xvdHM6IG51bWJlcjtcbiAgd2F0ZXI6IG51bWJlcjtcbiAgdGFtZTogW251bWJlciwgbnVtYmVyXTtcbiAgZmF2b3JpdGU6IHN0cmluZztcbiAgcGVyazogc3RyaW5nO1xuICBteXRoaWNhbDogYm9vbGVhbjtcbiAgY29hdDogUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG59XG5cbmV4cG9ydCBjb25zdCBOQU1FU1BBQ0UgPSBcImhzXCI7XG5cbmV4cG9ydCBjb25zdCBCUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBkYXRhLmJyZWVkcyBhcyB1bmtub3duIGFzIEJyZWVkW107XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZEVudGl0eUlkKGJyZWVkOiBCcmVlZCk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtOQU1FU1BBQ0V9OiR7YnJlZWQuaWR9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJyZWVkKGlkOiBzdHJpbmcpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRPZkVudGl0eSh0eXBlSWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgaWYgKCF0eXBlSWQuc3RhcnRzV2l0aChgJHtOQU1FU1BBQ0V9OmApKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gZ2V0QnJlZWQodHlwZUlkLnNsaWNlKE5BTUVTUEFDRS5sZW5ndGggKyAxKSk7XG59XG5cbmV4cG9ydCBjb25zdCBNWVRISUNBTF9CUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBCUkVFRFMuZmlsdGVyKChiKSA9PiBiLm15dGhpY2FsKTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuSG9yc2VNZW51LCBvcGVuVHJhZGVyTWVudSwgb3BlbkZhcnJpZXJNZW51LCBzaG93U2Nyb2xsIH0gZnJvbSBcIi4vdWlcIjtcbmltcG9ydCB7IHNob3dCb25kQ2hhbmdlIH0gZnJvbSBcIi4vc3lzdGVtc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RFdmVudCB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgb3Blbk5hbWVCb29rTWVudSwgb3BlbkNhcnRNZW51LCBlcXVpcFZlbHRyYXAsIHN5bmNIb3JzZVZpc3VhbHMgfSBmcm9tIFwiLi9leHRyYXNcIjtcbmltcG9ydCB7IGdyYW50LCByZWNvcmRUYW1lZEJyZWVkIH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5pbXBvcnQgeyB0b2dnbGVGbGlnaHQgfSBmcm9tIFwiLi9mbGlnaHRcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG5jb25zdCBCUkVFRElOR19GT09EUyA9IG5ldyBTZXQoW1wiaHM6b2F0X21hc2hcIiwgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCBcImhzOnN1Z2FyX2N1YmVcIiwgXCJoczpzd2VldF9jYXJyb3RcIl0pO1xuXG5mdW5jdGlvbiBjb25zdW1lSGVsZChwbGF5ZXI6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICBjb25zdCBjdXIgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICBpZiAoY3VyICYmIGN1ci50eXBlSWQgPT09IGl0ZW1TdGFjay50eXBlSWQpIHtcbiAgICAgIGlmIChjdXIuYW1vdW50ID4gMSkge1xuICAgICAgICBjdXIuYW1vdW50IC09IDE7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgY3VyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGZhdm9yaXRlT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKGJyKSByZXR1cm4gYnIuZmF2b3JpdGU7XG4gIHJldHVybiBTLkJSRUVEX0ZPT0RbaC50eXBlSWRdID8/IFwibWluZWNyYWZ0OmFwcGxlXCI7XG59XG5cbmZ1bmN0aW9uIHRyeUJyZWVkKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGlmICghQlJFRURJTkdfRk9PRFMuaGFzKGl0ZW1JZCkpIHJldHVybiBmYWxzZTtcbiAgaWYgKFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG90aGVyID0gcGxheWVyLmRpbWVuc2lvblxuICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgaWYgKGUuaWQgPT09IGguaWQgfHwgUy5pc0JhYnkoZSkgfHwgIVMuaXNUYW1lZChlKSB8fCBlLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDptdWxlXCIgfHwgZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRvbmtleVwiKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCB0ID0gUy5nZXROdW0oZSwgXCJoczpicmVkX3JlYWR5XCIsIDApO1xuICAgICAgcmV0dXJuIG5vdyAtIHQgPCAyMDAwMCAmJiBub3cgLSB0ID4gMTAwMDtcbiAgICB9KTtcbiAgaWYgKG90aGVyKSB7XG4gICAgLy8gdmFuaWxsYS1zdHlsZSA1MC81MCBicmVlZCBpbmhlcml0YW5jZSB3aXRob3V0IGh5YnJpZHNcbiAgICBjb25zdCBhID0gYnJlZWRPZkVudGl0eShvdGhlci50eXBlSWQpO1xuICAgIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBsZXQgY2hpbGRUeXBlID0gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICBpZiAoYSB8fCBiKSB7XG4gICAgICBjb25zdCBwaWNrID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IGEgPz8gYiA6IGIgPz8gYTtcbiAgICAgIGlmIChwaWNrKSBjaGlsZFR5cGUgPSBgaHM6JHtwaWNrLmlkfWA7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHtcbiAgICAgIHg6IChoLmxvY2F0aW9uLnggKyBvdGhlci5sb2NhdGlvbi54KSAvIDIsXG4gICAgICB5OiBNYXRoLm1heChoLmxvY2F0aW9uLnksIG90aGVyLmxvY2F0aW9uLnkpLFxuICAgICAgejogKGgubG9jYXRpb24ueiArIG90aGVyLmxvY2F0aW9uLnopIC8gMixcbiAgICB9O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiYWJ5ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShjaGlsZFR5cGUsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBiYWJ5LnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzLCBgJHtTLmVudGl0eU5hbWUob3RoZXIpfSAoJHtTLmJyZWVkTGFiZWwob3RoZXIpfSkgKyAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSlgKTtcbiAgICAgIC8vIEZvYWxzIGZvbGxvdyB0aGVpciBtb3RoZXIgKHRoZSBob3JzZSB0aGF0IHdhcyBmZWQgZmlyc3QgLyBzZWNvbmQpLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYmFieS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgb3RoZXIuaWQpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNldE1vdGhlclwiLCBlKTtcbiAgICAgIH1cbiAgICAgIFMuYXNzaWduVHJhaXQoYmFieSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmJyZWF0aFwiKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0E6ICR7Uy5icmVlZExhYmVsKGJhYnkpfSFgKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJicmVlZGVyXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIG90aGVyLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgRGF0ZS5ub3coKSk7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzlFIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDNBIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MzZcdTA0MzUgXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGZlZWRIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtU3RhY2s6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBpZiAoZG93bmVkKSB7XG4gICAgaWYgKCFTLkZPT0RTW2lkXSAmJiBpZCAhPT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIpIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDIVwiKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWF4KDEsIGhwLmVmZmVjdGl2ZU1heCAvIDIpKTtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmRvd25lZCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdW5kZWZpbmVkKTtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCEgXHUwNDE2XHUwNDM4XHUwNDM3XHUwNDNEXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDMuYCk7XG4gICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzYXZlXCIpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIC8vIGN1cmUgem9tYmllIGhvcnNlXG4gIGlmIChoLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIgJiYgKGlkID09PSBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiB8fCBpZCA9PT0gXCJoczpvYXRfbWFzaFwiKSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvcmlnID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgIGNvbnN0IGN1cmVkID0gaC5kaW1lbnNpb24uc3Bhd25FbnRpdHkob3JpZywgbG9jKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGN1cmVkLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBTLm1hcmtUYW1lZChjdXJlZCk7XG4gICAgICBjdXJlZC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICAgIFMuc2V0TnVtKGN1cmVkLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgIGlmIChuYW1lVGFnKSBjdXJlZC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgIGgucmVtb3ZlKCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzOFx1MDQ0MVx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtTLmJyZWVkTGFiZWwoY3VyZWQpfSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBjb25zdCBmb29kID0gUy5GT09EU1tpZF07XG4gIGlmICghZm9vZCkgcmV0dXJuIGZhbHNlO1xuICAvLyBicmVlZGluZyAodGFtZWQgYWR1bHRzKVxuICBpZiAodHJ5QnJlZWQocGxheWVyLCBoLCBpZCkpIHtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIGZvb2QuaGVhbCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgMTUpKTtcbiAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCkgKyA2KSk7XG4gICAgaWYgKFMuaXNCYWJ5KGgpKSB7XG4gICAgICBTLnNldE51bShoLCBTLksuZm9hbEZlZCwgUy5nZXROdW0oaCwgUy5LLmZvYWxGZWQsIDApICsgMSk7XG4gICAgfVxuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuZWF0XCIpO1xuICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJmZWVkXCIpO1xuICAgIGlmIChTLmlzVGFtZWQoaCkpIHtcbiAgICAgIHJlY29yZFRhbWVkQnJlZWQocGxheWVyLCBicmVlZE9mRW50aXR5KGgudHlwZUlkKT8uaWQpO1xuICAgICAgY29uc3QgZmF2ID0gZmF2b3JpdGVPZihoKTtcbiAgICAgIGNvbnN0IG9sZExldmVsID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICBjb25zdCBnYWluID0gZmF2ID09PSBpZCA/IGZvb2QuYm9uZCAqIDIgOiBmb29kLmJvbmQ7XG4gICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgZ2FpbikpO1xuICAgICAgaWYgKCFoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICBzaG93Qm9uZENoYW5nZShwbGF5ZXIsIGgsIG9sZExldmVsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig0LjksIFMuYm9uZE9mKGgpICsgZm9vZC5ib25kICogKGZhdm9yaXRlT2YoaCkgPT09IGlkID8gMiA6IDEpICogMC42KSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5icmVlZExhYmVsKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQzNTogJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9IChcdTA0NDFcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDRDKWApO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkludGVyYWN0RW50aXR5KGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVyID0gZXYucGxheWVyO1xuICBjb25zdCB0YXJnZXQgPSBldi50YXJnZXQ7XG4gIGlmICghcGxheWVyIHx8ICF0YXJnZXQpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczp0cmFkZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6ZmFycmllclwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5GYXJyaWVyTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6Y2FydFwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5DYXJ0TWVudShwbGF5ZXIsIHRhcmdldCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoIVMuaXNIb3JzZUVudGl0eSh0YXJnZXQpKSByZXR1cm47XG4gICAgUy5hc3NpZ25UcmFpdCh0YXJnZXQpO1xuICAgIGlmIChwbGF5ZXIuaXNTbmVha2luZykge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuSG9yc2VNZW51KHBsYXllciwgdGFyZ2V0KSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGhlbGQgPSBldi5pdGVtU3RhY2s7XG4gICAgaWYgKGhlbGQpIHtcbiAgICAgIGlmIChTdHJpbmcoaGVsZC50eXBlSWQpLnN0YXJ0c1dpdGgoXCJoczp2ZWx0cmFwX1wiKSkge1xuICAgICAgICBlcXVpcFZlbHRyYXAocGxheWVyLCB0YXJnZXQsIGhlbGQudHlwZUlkLCAoKSA9PiBjb25zdW1lSGVsZChwbGF5ZXIsIGhlbGQpKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZmVlZEhvcnNlKHBsYXllciwgdGFyZ2V0LCBoZWxkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHJlbGVhc2VMYXNzbyhwbGF5ZXI6IGFueSk6IGJvb2xlYW4ge1xuICBsZXQgcmVsZWFzZWQgPSBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xhc3NvZWRcIl0gfSk7XG4gICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgIGlmIChlLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSkgPT09IHBsYXllci5pZCkge1xuICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCB1bmRlZmluZWQpO1xuICAgICAgICByZWxlYXNlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAocmVsZWFzZWQpIHtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MUJcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNFLlwiKTtcbiAgfVxuICByZXR1cm4gcmVsZWFzZWQ7XG59XG5cbmZ1bmN0aW9uIHVzZUxhc3NvKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGlmIChyZWxlYXNlTGFzc28ocGxheWVyKSkgcmV0dXJuO1xuICBsZXQgaGl0czogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBoaXRzID0gcGxheWVyLmdldEVudGl0aWVzRnJvbVZpZXdEaXJlY3Rpb24oeyBtYXhEaXN0YW5jZTogMTQgfSk7XG4gIH0gY2F0Y2gge1xuICAgIGhpdHMgPSBbXTtcbiAgfVxuICBmb3IgKGNvbnN0IGhpdCBvZiBoaXRzKSB7XG4gICAgY29uc3QgZSA9IGhpdC5lbnRpdHk7XG4gICAgaWYgKCFlIHx8IFMuTEFTU09fREVOWS5oYXMoZS50eXBlSWQpKSBjb250aW51ZTtcbiAgICBpZiAoUy5IT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpKSByZXR1cm47XG4gICAgaWYgKCFTLkxBU1NPX0FMTE9XLmluY2x1ZGVzKGUudHlwZUlkKSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGUuYWRkVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCBwbGF5ZXIuaWQpO1xuICAgICAgaWYgKFMuWk9NQklFX1RZUEVTLmluY2x1ZGVzKGUudHlwZUlkKSkgcXVlc3RFdmVudChwbGF5ZXIsIFwiem9tYmllXCIpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MUZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0M0RcdTA0M0UhIFx1MDQxOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNFXHUwNDQyXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDLlwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI2XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzRFx1MDQzNSBcdTA0M0RcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzAgKFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDM3XHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQ0QykuXCIpO1xuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbn1cblxuZnVuY3Rpb24gY3ljbGVHYWl0KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZyA9IChNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSkgKyAxKSAlIDQ7XG4gIFMuc2V0TnVtKGgsIFMuSy5nYWl0LCBnKTtcbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW2ddfWApO1xufVxuXG5mdW5jdGlvbiB0cnlSYW0ocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBoZWF2eSA9IGJyICYmIChici5wZXJrID09PSBcInJhbVwiIHx8IGJyLmlkID09PSBcImFuZGFsdXNpYW5cIik7XG4gIGlmICghaGVhdnkpIHJldHVybjtcbiAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgbGlzdCA9IGguZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiA1IH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gIGNvbnN0IGZ4ID0gLU1hdGguc2luKHJvdCk7XG4gIGNvbnN0IGZ6ID0gTWF0aC5jb3Mocm90KTtcbiAgbGV0IGhpdCA9IGZhbHNlO1xuICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgIGlmIChlLmlkID09PSBoLmlkIHx8IGUuaWQgPT09IHBsYXllci5pZCkgY29udGludWU7XG4gICAgaWYgKFMuSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKSB8fCBlLnR5cGVJZCA9PT0gXCJoczpjYXJ0XCIgfHwgZS50eXBlSWQgPT09IFwiaHM6Y2FycmlhZ2VcIiB8fCBlLnR5cGVJZCA9PT0gXCJoczpwbG93XCIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGR4ID0gZS5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgIGNvbnN0IGR6ID0gZS5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgIGNvbnN0IGRvdCA9IGR4ICogZnggKyBkeiAqIGZ6O1xuICAgIGlmIChkb3QgPCAwLjUpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBlLmFwcGx5S25vY2tiYWNrKHsgeDogKGR4IC8gTWF0aC5tYXgoMSwgZG90KSkgKiAxLjYgKyBmeCAqIDEuMiwgejogKGR6IC8gTWF0aC5tYXgoMSwgZG90KSkgKiAxLjYgKyBmeiAqIDEuMiB9LCAwLjUpO1xuICAgICAgZS5hcHBseURhbWFnZSg2LCB7IGNhdXNlOiBcImVudGl0eUF0dGFja1wiLCBkYW1hZ2luZ0VudGl0eTogcGxheWVyIH0pO1xuICAgICAgaGl0ID0gdHJ1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBpZiAoaGl0KSB7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCArIGZ4ICogMS41LCB5OiBoLmxvY2F0aW9uLnkgKyAxLCB6OiBoLmxvY2F0aW9uLnogKyBmeiAqIDEuNSB9KTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmF0dGFja1wiKTtcbiAgfVxufVxuXG5mdW5jdGlvbiB1c2VIb3JuKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRpbSA9IHBsYXllci5kaW1lbnNpb247XG4gIGxldCBib3VuZDogYW55IHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGJvdW5kID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDk2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSkuZmluZCgoZTogYW55KSA9PiB7XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICAgICAgcmV0dXJuIGJyICYmIGJyLm15dGhpY2FsICYmIFMuaXNUYW1lZChlKTtcbiAgICB9KTtcbiAgfSBjYXRjaCB7XG4gICAgYm91bmQgPSB1bmRlZmluZWQ7XG4gIH1cbiAgaWYgKGJvdW5kKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJvdCA9IHBsYXllci5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICBib3VuZC50ZWxlcG9ydCh7IHg6IHBsYXllci5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDMsIHk6IHBsYXllci5sb2NhdGlvbi55LCB6OiBwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiAzIH0pO1xuICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgYm91bmQubG9jYXRpb24pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhaWQuaG9yblwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggJHtTLmVudGl0eU5hbWUoYm91bmQpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDIwXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDNDIWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBiciA9IE1ZVEhJQ0FMX0JSRUVEU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBNWVRISUNBTF9CUkVFRFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgY29uc3Qgcm90ID0gcGxheWVyLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICBjb25zdCBsb2MgPSB7IHg6IHBsYXllci5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDQsIHk6IHBsYXllci5sb2NhdGlvbi55LCB6OiBwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiA0IH07XG4gICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCBsb2MpO1xuICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgUy5tYXJrVGFtZWQoZSk7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgUy5zZXROdW0oZSwgUy5LLnRydXN0LCAzKTtcbiAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYWlkLmhvcm5cIik7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNCOiAke2JyLm5hbWUucnV9IWApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB1c2VDYXJ0KHBsYXllcjogYW55LCBpdGVtSWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBlbnRpdHlJZCA9IGl0ZW1JZCA9PT0gXCJoczpjYXJ0XCIgPyBcImhzOmNhcnRcIiA6IGl0ZW1JZCA9PT0gXCJoczpjYXJyaWFnZVwiID8gXCJoczpjYXJyaWFnZVwiIDogXCJoczpwbG93XCI7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgIGNvbnN0IGNhcnQgPSBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGVudGl0eUlkLCB7IHg6IGxvYy54LCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgY29uc3QgcmlkaW5nID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgIGxldCBob3JzZSA9IHJpZGluZz8uZW50aXR5UmlkaW5nT247XG4gICAgaWYgKCFob3JzZSB8fCAhUy5pc0hvcnNlRW50aXR5KGhvcnNlKSkge1xuICAgICAgaG9yc2UgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbmQoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgICB9XG4gICAgaWYgKGhvcnNlKSB7XG4gICAgICBob3JzZS5zZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIsIGNhcnQuaWQpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaG9yc2UuYWRkVGFnKFwiaHNfcHVsbGluZ1wiKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJjYXJ0VGFnXCIsIGUpO1xuICAgICAgfVxuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REVERSAke1MuZW50aXR5TmFtZShjYXJ0KX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguYCk7XG4gICAgICBncmFudChwbGF5ZXIsIFwiY2FydFwiKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMC4gXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgfVxuICAgIHBsYXllci5wbGF5U291bmQoXCJibG9jay53b29kLnBsYWNlXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JdGVtVXNlKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVyID0gZXYuc291cmNlO1xuICBjb25zdCBpdGVtU3RhY2sgPSBldi5pdGVtU3RhY2s7XG4gIGlmICghcGxheWVyIHx8ICFpdGVtU3RhY2spIHJldHVybjtcbiAgY29uc3QgaWQgPSBpdGVtU3RhY2sudHlwZUlkO1xuICB0cnkge1xuICAgIGlmIChpZCA9PT0gXCJoczp3aGlwXCIpIHtcbiAgICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICAgIGNvbnN0IGggPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgICAgaWYgKGggJiYgUy5pc0hvcnNlRW50aXR5KGgpKSB7XG4gICAgICAgIGN5Y2xlR2FpdChwbGF5ZXIsIGgpO1xuICAgICAgICB0cnlSYW0ocGxheWVyLCBoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IG5lYXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgIC5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gICAgICAgIGlmIChuZWFyKSBjeWNsZUdhaXQocGxheWVyLCBuZWFyKTtcbiAgICAgICAgZWxzZSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDIgXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0MSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEUgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmxhc3NvXCIpIHtcbiAgICAgIHVzZUxhc3NvKHBsYXllcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpteXRoaWNfaG9yblwiKSB7XG4gICAgICB1c2VIb3JuKHBsYXllcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpob3JzZV9zY3JvbGxcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBzaG93U2Nyb2xsKHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6Y29udHJhY3RfYm9va1wiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpuYW1lX2Jvb2tcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuTmFtZUJvb2tNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6c2t5X3JlaW5zXCIpIHtcbiAgICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICAgIGNvbnN0IGggPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgICAgaWYgKGggJiYgUy5pc0hvcnNlRW50aXR5KGgpKSB0b2dnbGVGbGlnaHQocGxheWVyLCBoKTtcbiAgICAgIGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQkQgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQxRFx1MDQzNVx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NENcdTA0NEYgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzUuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6c2FkZGxlX2xhbXBcIikge1xuICAgICAgY29uc3QgbmVhciA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICAgICAgaWYgKG5lYXIpIHtcbiAgICAgICAgbmVhci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhbXAsIHRydWUpO1xuICAgICAgICBzeW5jSG9yc2VWaXN1YWxzKG5lYXIpO1xuICAgICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDQTEgXHUwNDI0XHUwNDNFXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQzRlx1MDQzQlx1MDQ1MVx1MDQzRCBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDM1OiAke1MuZW50aXR5TmFtZShuZWFyKX1gKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0ExIFx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQy5cIik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpjYXJ0XCIgfHwgaWQgPT09IFwiaHM6Y2FycmlhZ2VcIiB8fCBpZCA9PT0gXCJoczpwbG93XCIpIHtcbiAgICAgIHVzZUNhcnQocGxheWVyLCBpZCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJpdGVtVXNlXCIsIGUpO1xuICB9XG59XG5cbmV4cG9ydCB7IGdldEJyZWVkIH07XG4iLCAiaW1wb3J0IHsgRW50aXR5LCBQbGF5ZXIsIHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIEJyZWVkLCBicmVlZE9mRW50aXR5LCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG5leHBvcnQgY29uc3QgSyA9IHtcbiAgdHJ1c3Q6IFwiaHM6dHJ1c3RcIixcbiAgc3RhbWluYTogXCJoczpzdGFtaW5hXCIsXG4gIHRoaXJzdDogXCJoczp0aGlyc3RcIixcbiAgZ2FpdDogXCJoczpnYWl0XCIsXG4gIGRvd25lZDogXCJoczpkb3duZWRcIixcbiAgaW5mZWN0ZWQ6IFwiaHM6aW5mZWN0ZWRcIixcbiAgb3JpZzogXCJoczpvcmlnXCIsXG4gIHRhbWVkOiBcImhzOnRhbWVkXCIsXG4gIHBhcmVudHM6IFwiaHM6cGFyZW50c1wiLFxuICBtb2RlOiBcImhzOm1vZGVcIixcbiAgb3duZXI6IFwiaHM6b3duZXJcIixcbiAgc2hvZTogXCJoczpzaG9lXCIsXG4gIHNob2VEdXJhOiBcImhzOnNob2VfZHVyYVwiLFxuICBsYW1wOiBcImhzOmxhbXBcIixcbiAgdGV0aGVyOiBcImhzOnRldGhlclwiLFxuICBsYXNzbzogXCJoczpsYXNzb1wiLFxuICBsYXNzb0J5OiBcImhzOmxhc3NvX2J5XCIsXG4gIHRyYWl0OiBcImhzOnRyYWl0XCIsXG4gIGZvYWxGZWQ6IFwiaHM6Zm9hbF9mZWRcIixcbiAgeHA6IFwiaHM6eHBfc3BlZWRcIixcbiAgbmFtZTogXCJoczpuYW1lXCIsXG4gIHB1bGw6IFwiaHM6cHVsbFwiLFxuICB2ZWx0cmFwOiBcImhzOnZlbHRyYXBcIixcbiAgcXVlc3Q6IFwiaHM6cXVlc3RcIixcbiAgbGFzdFF1ZXN0OiBcImhzOmxhc3RxdWVzdFwiLFxuICBsYXN0UG9zOiBcImhzOmxhc3Rwb3NcIixcbiAgaG9tZTogXCJoczpob21lXCIsXG4gIGFjaDogXCJoczphY2hcIixcbiAgYnJlZWRzOiBcImhzOnRhbWVkX2JyZWVkc1wiLFxuICBhcm1vckVuY2g6IFwiaHM6YXJtb3JfZW5jaFwiLFxuICBiYWdzOiBcImhzOmJhZ3NcIixcbiAgZm9hbDogXCJoczpmb2FsXCIsXG4gIGhlcmRMZWFkZXI6IFwiaHM6aGVyZF9sZWFkZXJcIixcbiAgbW90aGVyOiBcImhzOm1vdGhlclwiLFxuICByZXN0OiBcImhzOnJlc3RcIixcbiAgd2V0OiBcImhzOndldFwiLFxuICBmbGlnaHQ6IFwiaHM6ZmxpZ2h0XCIsXG4gIGZseUJhc2U6IFwiaHM6Zmx5X2Jhc2VcIixcbiAgZmx5U3Q6IFwiaHM6Zmx5X3N0XCIsXG59IGFzIGNvbnN0O1xuXG4vLyBTZXRzIHRoZSBob3JzZSBjb21tYW5kIG1vZGUgYW5kIGtlZXBzIHRoZSBoc19mb2xsb3cgdGFnIGluIHN5bmMgZm9yIGZhc3QgbG9va3Vwcy5cbmV4cG9ydCBmdW5jdGlvbiBzZXRNb2RlKGU6IEVudGl0eSwgbW9kZTogXCJmcmVlXCIgfCBcInN0YXlcIiB8IFwiZm9sbG93XCIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLm1vZGUsIG1vZGUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGlmIChtb2RlID09PSBcImZvbGxvd1wiKSBlLmFkZFRhZyhcImhzX2ZvbGxvd1wiKTtcbiAgICBlbHNlIGUucmVtb3ZlVGFnKFwiaHNfZm9sbG93XCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgVkVMVFJBUFMgPSBbXG4gIFwid2hpdGVcIiwgXCJvcmFuZ2VcIiwgXCJtYWdlbnRhXCIsIFwibGlnaHRfYmx1ZVwiLCBcInllbGxvd1wiLCBcImxpbWVcIiwgXCJwaW5rXCIsIFwiZ3JheVwiLFxuICBcImxpZ2h0X2dyYXlcIiwgXCJjeWFuXCIsIFwicHVycGxlXCIsIFwiYmx1ZVwiLCBcImJyb3duXCIsIFwiZ3JlZW5cIiwgXCJyZWRcIiwgXCJibGFja1wiLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IGZ1bmN0aW9uIHZlbHRyYXBJbmRleChpdGVtSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIGlmICghaXRlbUlkLnN0YXJ0c1dpdGgoXCJoczp2ZWx0cmFwX1wiKSkgcmV0dXJuIDA7XG4gIGNvbnN0IGMgPSBpdGVtSWQuc2xpY2UoXCJoczp2ZWx0cmFwX1wiLmxlbmd0aCk7XG4gIGNvbnN0IGkgPSBWRUxUUkFQUy5pbmRleE9mKGMgYXMgKHR5cGVvZiBWRUxUUkFQUylbbnVtYmVyXSk7XG4gIHJldHVybiBpIDwgMCA/IDAgOiBpICsgMTtcbn1cblxuZXhwb3J0IGNvbnN0IEhPUlNFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6aG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6ZG9ua2V5XCIsXG4gIFwibWluZWNyYWZ0Om11bGVcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsXG4gIC4uLkJSRUVEUy5tYXAoKGIpID0+IGBoczoke2IuaWR9YCksXG5dKTtcblxuZXhwb3J0IGNvbnN0IFZBTklMTEFfSE9SU0VfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDpob3JzZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIixcbl0pO1xuXG5leHBvcnQgY29uc3QgWk9NQklFX1RZUEVTID0gW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJfdjJcIixcbl07XG5cbmV4cG9ydCBjb25zdCBMQVNTT19BTExPVyA9IFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvblwiLFxuICBcIm1pbmVjcmFmdDpzcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y2F2ZV9zcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6cGlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6dmluZGljYXRvclwiLFxuICBcIm1pbmVjcmFmdDp3aXRjaFwiLFxuICBcIm1pbmVjcmFmdDpzbGltZVwiLFxuICBcIm1pbmVjcmFmdDptYWdtYV9jdWJlXCIsXG4gIFwibWluZWNyYWZ0OmNvd1wiLFxuICBcIm1pbmVjcmFmdDpwaWdcIixcbiAgXCJtaW5lY3JhZnQ6c2hlZXBcIixcbiAgXCJtaW5lY3JhZnQ6Y2hpY2tlblwiLFxuICBcIm1pbmVjcmFmdDpyYWJiaXRcIixcbiAgXCJtaW5lY3JhZnQ6dmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6d29sZlwiLFxuICBcIm1pbmVjcmFmdDpjYXRcIixcbiAgXCJtaW5lY3JhZnQ6dHJhZGVyX2xsYW1hXCIsXG5dO1xuXG5leHBvcnQgY29uc3QgSE9TVElMRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlcl92MlwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvblwiLFxuICBcIm1pbmVjcmFmdDpzdHJheVwiLFxuICBcIm1pbmVjcmFmdDpwaWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp2aW5kaWNhdG9yXCIsXG4gIFwibWluZWNyYWZ0OmV2b2NhdGlvbl9pbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OmNyZWVwZXJcIixcbiAgXCJtaW5lY3JhZnQ6c3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OmNhdmVfc3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OndpdGNoXCIsXG4gIFwibWluZWNyYWZ0OndvbGZcIixcbl0pO1xuXG5leHBvcnQgY29uc3QgTEFTU09fREVOWSA9IG5ldyBTZXQoW1xuICBcIm1pbmVjcmFmdDp3YXJkZW5cIixcbiAgXCJtaW5lY3JhZnQ6aXJvbl9nb2xlbVwiLFxuICBcIm1pbmVjcmFmdDp3aXRoZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y3JlZXBlclwiLFxuICBcIm1pbmVjcmFmdDplbmRlcm1hblwiLFxuICBcIm1pbmVjcmFmdDplbmRlcl9kcmFnb25cIixcbiAgXCJtaW5lY3JhZnQ6cGxheWVyXCIsXG4gIFwibWluZWNyYWZ0OmVsZGVyX2d1YXJkaWFuXCIsXG5dKTtcblxuZXhwb3J0IGludGVyZmFjZSBGb29kRGVmIHtcbiAgaGVhbDogbnVtYmVyO1xuICBib25kOiBudW1iZXI7XG4gIHN0YW1pbmE/OiBudW1iZXI7XG4gIHRoaXJzdD86IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IEZPT0RTOiBSZWNvcmQ8c3RyaW5nLCBGb29kRGVmPiA9IHtcbiAgXCJtaW5lY3JhZnQ6YXBwbGVcIjogeyBoZWFsOiA0LCBib25kOiAwLjI1IH0sXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiOiB7IGhlYWw6IDEyLCBib25kOiAwLjUgfSxcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiOiB7IGhlYWw6IDUsIGJvbmQ6IDAuMzUgfSxcbiAgXCJtaW5lY3JhZnQ6Y2Fycm90XCI6IHsgaGVhbDogMywgYm9uZDogMC4yIH0sXG4gIFwibWluZWNyYWZ0OndoZWF0XCI6IHsgaGVhbDogMiwgYm9uZDogMC4xNSB9LFxuICBcIm1pbmVjcmFmdDpzdWdhclwiOiB7IGhlYWw6IDEsIGJvbmQ6IDAuMiB9LFxuICBcIm1pbmVjcmFmdDpicmVhZFwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMjUgfSxcbiAgXCJtaW5lY3JhZnQ6aGF5X2Jsb2NrXCI6IHsgaGVhbDogMjAsIGJvbmQ6IDAuNCB9LFxuICBcImhzOm9hdHNcIjogeyBoZWFsOiAzLCBib25kOiAwLjI1IH0sXG4gIFwiaHM6Y2xvdmVyXCI6IHsgaGVhbDogNCwgYm9uZDogMC4zIH0sXG4gIFwiaHM6c3dlZXRfY2Fycm90XCI6IHsgaGVhbDogNSwgYm9uZDogMC40IH0sXG4gIFwiaHM6b2F0X3NoZWFmXCI6IHsgaGVhbDogOCwgYm9uZDogMC41IH0sXG4gIFwiaHM6b2F0X21hc2hcIjogeyBoZWFsOiAxMCwgYm9uZDogMC43IH0sXG4gIFwiaHM6c3VnYXJfY3ViZVwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuNSB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEJSRUVEX0ZPT0Q6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0OmhvcnNlXCI6IFwibWluZWNyYWZ0OmFwcGxlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiOiBcIm1pbmVjcmFmdDp3aGVhdFwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCI6IFwibWluZWNyYWZ0OmNhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiOiBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOiBcIm1pbmVjcmFmdDpyb3R0ZW5fZmxlc2hcIixcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hvZURlZiB7XG4gIG5hbWU6IHN0cmluZztcbiAgYW1wOiBudW1iZXI7XG4gIGR1cmFiaWxpdHk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNIT0VTOiBSZWNvcmQ8c3RyaW5nLCBTaG9lRGVmPiA9IHtcbiAgXCJoczpjb3BwZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiAyNTAgfSxcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogNjAwIH0sXG4gIFwiaHM6Z29sZF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDE4MCB9LFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0M0NcdTA0MzBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAwIH0sXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMzIwMCB9LFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDUwMCB9LFxuICBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGFtcDogMywgZHVyYWJpbGl0eTogMTQwIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFJBSVRTID0gW1xuICB7IGlkOiBcImJyYXZlXCIsIHJ1OiBcIlx1MDQyMVx1MDQzQ1x1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdUREODFcIiB9LFxuICB7IGlkOiBcInNoeVwiLCBydTogXCJcdTA0MUZcdTA0NDNcdTA0MzNcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVEQzMwXCIgfSxcbiAgeyBpZDogXCJjYWxtXCIsIHJ1OiBcIlx1MDQyMVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0NcdURGM0ZcIiB9LFxuICB7IGlkOiBcImZhc3RcIiwgcnU6IFwiXHUwNDIwXHUwNDM1XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1MjZBMVwiIH0sXG4gIHsgaWQ6IFwic3R1YmJvcm5cIiwgcnU6IFwiXHUwNDIzXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRVx1REVBOFwiIH0sXG4gIHsgaWQ6IFwiZnJpZW5kbHlcIiwgcnU6IFwiXHUwNDE0XHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REM5QlwiIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgR0FJVF9OQU1FUyA9IFtcIlx1MDQyOFx1MDQzMFx1MDQzM1wiLCBcIlx1MDQyMFx1MDQ0Qlx1MDQ0MVx1MDQ0Q1wiLCBcIlx1MDQxM1x1MDQzMFx1MDQzQlx1MDQzRVx1MDQzRlwiLCBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQ0Q1x1MDQzNVx1MDQ0MFwiXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHRyYWl0T2YoZTogRW50aXR5KTogeyBpZDogc3RyaW5nOyBydTogc3RyaW5nOyBlbW9qaTogc3RyaW5nIH0ge1xuICBjb25zdCBpZCA9IChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiY2FsbVwiO1xuICByZXR1cm4gVFJBSVRTLmZpbmQoKHQpID0+IHQuaWQgPT09IGlkKSA/PyBUUkFJVFNbMl07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc3NpZ25UcmFpdChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQpICE9PSB1bmRlZmluZWQpIHJldHVybjtcbiAgY29uc3QgdCA9IFRSQUlUU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBUUkFJVFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCwgdC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGVudGl0eSBtYXkgbm90IGFsbG93IGR5bmFtaWMgcHJvcGVydGllc1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgZGVmOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCB2ID0gZS5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgcmV0dXJuIHR5cGVvZiB2ID09PSBcIm51bWJlclwiID8gdiA6IGRlZjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldE51bShlOiBFbnRpdHksIGtleTogc3RyaW5nLCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0hvcnNlRW50aXR5KGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICByZXR1cm4gSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQmFieShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfYmFieVwiKSAhPT0gdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVGFtZWQoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIGlmICghaXNIb3JzZUVudGl0eShlKSkgcmV0dXJuIGZhbHNlO1xuICB0cnkge1xuICAgIGlmIChlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppc190YW1lZFwiKSkgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiBlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkKSA9PT0gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1hcmtUYW1lZChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkLCB0cnVlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRPZihlOiBFbnRpdHkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5taW4oNSwgZ2V0TnVtKGUsIEsudHJ1c3QsIDApKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kTGV2ZWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguZmxvb3IoYm9uZE9mKGUpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRTdGFycyhsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGxldmVsKSk7XG4gIHJldHVybiBcIlx1MjYwNVwiLnJlcGVhdChuKSArIFwiXHUyNjA2XCIucmVwZWF0KDUgLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkTGFiZWwoZTogRW50aXR5KTogc3RyaW5nIHtcbiAgY29uc3QgYiA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICBpZiAoYikgcmV0dXJuIGIubmFtZS5ydTtcbiAgc3dpdGNoIChlLnR5cGVJZCkge1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6aG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6ZG9ua2V5XCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUVcdTA0NDFcdTA0NTFcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0Om11bGVcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQ1x1MDQ0M1x1MDQzQlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy1cdTA0NDFcdTA0M0FcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDJcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWREZWYoZTogRW50aXR5KTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlbnRpdHlOYW1lKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIHJldHVybiBlLm5hbWVUYWcgJiYgZS5uYW1lVGFnLmxlbmd0aCA+IDAgPyBlLm5hbWVUYWcgOiBicmVlZExhYmVsKGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGVhbHRoT2YoZTogRW50aXR5KTogeyBjdXI6IG51bWJlcjsgbWF4OiBudW1iZXIgfSB7XG4gIHRyeSB7XG4gICAgY29uc3QgaHAgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgaWYgKGhwKSByZXR1cm4geyBjdXI6IGhwLmN1cnJlbnRWYWx1ZSwgbWF4OiBocC5lZmZlY3RpdmVNYXggfTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHsgY3VyOiAxLCBtYXg6IDEgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhcih2YWx1ZTogbnVtYmVyLCBtYXg6IG51bWJlciwgd2lkdGggPSAxMCk6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbih3aWR0aCwgTWF0aC5yb3VuZCgodmFsdWUgLyBNYXRoLm1heCgxLCBtYXgpKSAqIHdpZHRoKSkpO1xuICByZXR1cm4gXCJcdTAwQTdhXCIgKyBcIlx1MjU4OFwiLnJlcGVhdChuKSArIFwiXHUwMEE3N1wiICsgXCJcdTI1OTFcIi5yZXBlYXQod2lkdGggLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG93bmVyT2YoZTogRW50aXR5KTogUGxheWVyIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShLLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNSaWRkZW4oZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmlkZXJzID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgIGlmIChyaWRlcnMgJiYgdHlwZW9mIHJpZGVycy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHJpZGVycy5nZXRSaWRlcnMoKS5sZW5ndGggPiAwO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByaWRlck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICB0cnkge1xuICAgICAgaWYgKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSkge1xuICAgICAgICBjb25zdCByYyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGVhYmxlXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAocmMgJiYgdHlwZW9mIHJjLmdldFJpZGVycyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgaWYgKHJjLmdldFJpZGVycygpLnNvbWUoKHIpID0+IHIuaWQgPT09IHAuaWQpKSByZXR1cm4gcDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCb25kRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpID8/IChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6aG9yc2VcIiA/IGdldEJyZWVkKFwiYXJhYmlhblwiKSA6IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGVlZEhvcml6b250YWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gZS5nZXRWZWxvY2l0eSgpO1xuICAgIHJldHVybiBNYXRoLnNxcnQodi54ICogdi54ICsgdi56ICogdi56KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhLCBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBvcGVuUXVlc3RNZW51LCBxdWVzdFN1bW1hcnksIHF1ZXN0RXZlbnQgfSBmcm9tIFwiLi9xdWVzdHNcIjtcbmltcG9ydCB7IG9wZW5CYWdzTWVudSwgYmFnc09mIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyBncmFudCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgZmxpZ2h0U3RhbWluYSB9IGZyb20gXCIuL2ZsaWdodFwiO1xuXG5jb25zdCBFTkNIX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBwcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMFwiLFxuICBmaXJlX3Byb3RlY3Rpb246IFwiXHUwNDFFXHUwNDMzXHUwNDNEXHUwNDM1XHUwNDQzXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIGZlYXRoZXJfZmFsbGluZzogXCJcdTA0MURcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDFcdTA0M0VcdTA0M0NcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgcHJvamVjdGlsZV9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDQxXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDMyXCIsXG4gIGJsYXN0X3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0MzJcIixcbiAgdGhvcm5zOiBcIlx1MDQyOFx1MDQzOFx1MDQzRlx1MDQ0QlwiLFxuICB1bmJyZWFraW5nOiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxufTtcblxuZnVuY3Rpb24gYXJtb3JFbmNoVGV4dChoOiBhbnkpOiBzdHJpbmcge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFwiXHUwNDNEXHUwNDM1XHUwNDQyXCI7XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpIHx8IGFyci5sZW5ndGggPT09IDApIHJldHVybiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICAgIHJldHVybiBhcnIubWFwKChlOiBhbnkpID0+IGAke0VOQ0hfUlVbZS5pZF0gPz8gZS5pZH0gJHtlLmx2bH1gKS5qb2luKFwiLCBcIik7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICB9XG59XG5cbmZ1bmN0aW9uIGNvbnRhaW5lck9mKHA6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudEl0ZW0ocDogYW55LCB0eXBlSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm4gMDtcbiAgbGV0IG4gPSAwO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0ICYmIGl0LnR5cGVJZCA9PT0gdHlwZUlkKSBuICs9IGl0LmFtb3VudDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRha2VJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50OiBudW1iZXIpOiBib29sZWFuIHtcbiAgaWYgKGNvdW50SXRlbShwLCB0eXBlSWQpIDwgY291bnQpIHJldHVybiBmYWxzZTtcbiAgY29uc3QgYyA9IGNvbnRhaW5lck9mKHApO1xuICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgbGV0IGxlZnQgPSBjb3VudDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemUgJiYgbGVmdCA+IDA7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSB0eXBlSWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgfVxuICAgICAgbGVmdCAtPSB0YWtlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiBsZWZ0ID09PSAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2l2ZUl0ZW0ocDogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQgPSAxKTogdm9pZCB7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm47XG4gIHRyeSB7XG4gICAgYy5hZGRJdGVtKG5ldyBJdGVtU3RhY2sodHlwZUlkLCBjb3VudCkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkhvcnNlTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgY29uc3QgYm9uZCA9IFMuYm9uZE9mKGgpO1xuICBjb25zdCBsdmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCk7XG4gIGNvbnN0IGdhaXQgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSk7XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gIGNvbnN0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gIGNvbnN0IGJvb3QgPSBTLmdldE51bShoLCBTLksueHAsIDApO1xuICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBjb25zdCBzaG9lID0gc2hvZUlkID8gUy5TSE9FU1tzaG9lSWRdIDogdW5kZWZpbmVkO1xuICBjb25zdCBwYXJlbnRzID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiXHUyMDE0XCI7XG4gIGNvbnN0IGtsaWNoa2EgPSAoKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IChoLm5hbWVUYWcgJiYgaC5uYW1lVGFnLmxlbmd0aCA+IDAgPyBoLm5hbWVUYWcgOiBcIlx1MjAxNFwiKSk7XG4gIGNvbnN0IHZlbHRyYXBJZHggPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy52ZWx0cmFwLCAwKSk7XG4gIGNvbnN0IHZlbHRyYXBSdSA9IHZlbHRyYXBJZHggPiAwID8gUy5WRUxUUkFQU1tNYXRoLm1pbihTLlZFTFRSQVBTLmxlbmd0aCwgdmVsdHJhcElkeCkgLSAxXSA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCI7XG4gIGNvbnN0IGJhZ3NOID0gYmFnc09mKGgpLmxlbmd0aDtcbiAgY29uc3QgZG93bmVkID0gaC5oYXNUYWcoXCJoc19kb3duZWRcIik7XG4gIGNvbnN0IG1vZGUgPSAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gXCJmcmVlXCI7XG4gIGNvbnN0IG1vZGVSdSA9IG1vZGUgPT09IFwiZm9sbG93XCIgPyBcIlx1MDQxOFx1MDQzNFx1MDQ0Mlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIiA6IG1vZGUgPT09IFwic3RheVwiID8gXCJcdTA0MTZcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDQxXHUwNDRDXCIgOiBcIlx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcIjtcbiAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgY29uc3QgZmx5aW5nID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWU7XG4gIGNvbnN0IHN0YXRlUnUgPSBmbHlpbmcgPyBcIlx1RDgzRVx1REVCRCBcdTA0MTIgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyXHUwNDM1XCIgOiByZXN0ID09PSAyID8gXCJcdUQ4M0RcdURDQTQgXHUwNDIxXHUwNDNGXHUwNDM4XHUwNDQyXCIgOiByZXN0ID09PSAxID8gXCJcdUQ4M0RcdURFMzQgXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCIgOiBcIlx1MDQxMVx1MDQzRVx1MDQzNFx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCB3ZXQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksud2V0KSA9PT0gdHJ1ZSA/IFwiXHUwNDNDXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDRGXCIgOiBcIlx1MDQ0MVx1MDQ0M1x1MDQ0NVx1MDQzMFx1MDQ0RlwiO1xuICBjb25zdCBmbHlMaW5lID0gYnIgJiYgYnIucGVyayA9PT0gXCJnbGlkZVwiID8gYFxcblx1RDgzRVx1REVCRCBcdTA0MjFcdTA0MzhcdTA0M0JcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyXHUwNDMwOiBcdTAwQTdmJHtmbGlnaHRTdGFtaW5hKGgpfSUgXHUwMEE3NyhcdTA0MURcdTA0MzVcdTA0MzFcdTA0MzVcdTA0NDFcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDRDXHUwNDRGIFx1MjAxNCBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMClgIDogXCJcIjtcblxuICBjb25zdCBib2R5ID0gW1xuICAgIGBcdTAwQTdsXHVEODNEXHVEQzBFICR7Uy5lbnRpdHlOYW1lKGgpfWAsXG4gICAgYFx1MDBBNzdcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzA6IFx1MDBBN2Yke2tsaWNoa2F9YCxcbiAgICBgXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogXHUwMEE3ZiR7Uy5icmVlZExhYmVsKGgpfSR7YnIgJiYgYnIubXl0aGljYWwgPyBcIiBcdTI3MjhcIiA6IFwiXCJ9YCxcbiAgICBgJHt0cmFpdC5lbW9qaX0gXHUwNDI1XHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM1XHUwNDQwOiBcdTAwQTdmJHt0cmFpdC5ydX1gLFxuICAgIGBcdTI3NjQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHtTLmJvbmRTdGFycyhsdmwpfSBcdTAwQTc3KCR7Ym9uZC50b0ZpeGVkKDEpfS81KWAsXG4gICAgYFx1RDgzRFx1REM2QSBcdTA0MjBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0Mzg6IFx1MDBBN2Yke3BhcmVudHN9YCxcbiAgICBgXHUyNzY0IFx1MDQxN1x1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQ0Q1x1MDQzNTogXHUwMEE3ZiR7TWF0aC5jZWlsKGhwLmN1cil9LyR7TWF0aC5jZWlsKGhwLm1heCl9YCxcbiAgICBgXHUyNkExIFx1MDQxMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QzogXHUwMEE3ZiR7TWF0aC5yb3VuZChzdCl9JWAsXG4gICAgYFx1RDgzRFx1RENBNyBcdTA0MTZcdTA0MzBcdTA0MzZcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke01hdGgucm91bmQodGhpcnN0KX0lYCxcbiAgICBgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogXHUwMEE3ZiR7Uy5HQUlUX05BTUVTW2dhaXRdfSBcdTAwQTc3fCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke21vZGVSdX1gLFxuICAgIGBcdUQ4M0NcdURGQzYgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDNBXHUwNDMwOiBcdTAwQTdmXHUwNDQzXHUwNDQwLiAke01hdGguZmxvb3IoYm9vdCAvIDEwKSArIDF9ICgke01hdGguZmxvb3IoYm9vdCAlIDEwKX0vMTApYCxcbiAgICBgXHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMDogXHUwMEE3ZiR7c2hvZSA/IGAke3Nob2UubmFtZX0gKCR7Uy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBzaG9lLmR1cmFiaWxpdHkpfSlgIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIn1gLFxuICAgIGBcdUQ4M0VcdURERTMgXHUwNDEyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNGOiBcdTAwQTdmJHt2ZWx0cmFwUnV9IFx1MDBBNzd8IFx1RDgzQ1x1REY5MiBcdTA0MjFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0Mzg6IFx1MDBBN2Yke2JhZ3NOfS8yN2AsXG4gICAgYFx1MjcyOCBcdTA0MTdcdTA0MzBcdTA0NDdcdTA0MzBcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM4OiBcdTAwQTdmJHthcm1vckVuY2hUZXh0KGgpfWAsXG4gICAgYFx1RDgzRFx1REVDRiBcdTA0MjFcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0M0RcdTA0MzhcdTA0MzU6IFx1MDBBN2Yke3N0YXRlUnV9IFx1MDBBNzd8IFx1MDQyOFx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQ0QzogXHUwMEE3ZiR7d2V0fWAsXG4gICAgZG93bmVkID8gXCJcdTAwQTdjXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAhIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMuXCIgOiBcIlwiLFxuICBdXG4gICAgLmZpbHRlcigobCkgPT4gbC5sZW5ndGggPiAwKVxuICAgIC5qb2luKFwiXFxuXCIpICsgZmx5TGluZTtcblxuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0RcdURDQ0IgXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiKVxuICAgIC5ib2R5KGJvZHkpXG4gICAgLmJ1dHRvbihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ2FpdF19YClcbiAgICAuYnV0dG9uKGBcdUQ4M0VcdURERUQgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiAke21vZGVSdX1gKVxuICAgIC5idXR0b24oXCJcdUQ4M0RcdURDOTYgXHUwNDFGXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDRDXCIpXG4gICAgLmJ1dHRvbihcIlx1MjcwRiBcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzhcdTA0M0NcdTA0MzVcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NENcIilcbiAgICAuYnV0dG9uKFwiXHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyAoXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzUpXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1REREMSBcdTA0MjFcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRVx1REQ5OCBcdTA0MTJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QiAoXHUwNDM0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IDQrKVwiKVxuICAgIC5idXR0b24oXCJcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4ICgyNylcIilcbiAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsID09PSAwKSB7XG4gICAgICAgICAgY29uc3QgbmcgPSAoZ2FpdCArIDEpICUgNDtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuZ2FpdCwgbmcpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW25nXX1gKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDEpIHtcbiAgICAgICAgICBjb25zdCBuZXh0ID0gbW9kZSA9PT0gXCJmb2xsb3dcIiA/IFwic3RheVwiIDogbW9kZSA9PT0gXCJzdGF5XCIgPyBcImZyZWVcIiA6IFwiZm9sbG93XCI7XG4gICAgICAgICAgUy5zZXRNb2RlKGgsIG5leHQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgICBjb25zdCBydSA9IG5leHQgPT09IFwiZm9sbG93XCIgPyBcIlx1MDQxOFx1MDQzNFx1MDQ0Mlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIiA6IG5leHQgPT09IFwic3RheVwiID8gXCJcdTA0MTZcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDQxXHUwNDRDXCIgOiBcIlx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcIjtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREVEIFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogJHtydX1gKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDIpIHtcbiAgICAgICAgICBjb25zdCBvbGQgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgMC4xNSkpO1xuICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgICAgICBjb25zdCBubCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICAgIGlmIChubCAhPT0gb2xkKSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk2IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogJHtTLmJvbmRTdGFycyhubCl9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAzKSB7XG4gICAgICAgICAgY29uc3QgbWYgPSBuZXcgTW9kYWxGb3JtRGF0YSgpLnRpdGxlKFwiXHUyNzBGIFx1MDQxOFx1MDQzQ1x1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIikudGV4dEZpZWxkKFwiXHUwNDE4XHUwNDNDXHUwNDRGXCIsIFwiXHUwNDFEXHUwNDMwXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQwOiBcdTA0MTJcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcIiwgeyBkZWZhdWx0VmFsdWU6IFMuZW50aXR5TmFtZShoKSB9KS5zdWJtaXRCdXR0b24oXCJcdTA0MjFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDJcdTA0NENcIik7XG4gICAgICAgICAgbWYuc2hvdyhwbGF5ZXIpLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgICAgICAgICAgaWYgKHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgICAgICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcoci5mb3JtVmFsdWVzPy5bMF0gPz8gXCJcIikudHJpbSgpLnNsaWNlKDAsIDMyKTtcbiAgICAgICAgICAgIGlmIChuYW1lLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lLCBuYW1lKTtcbiAgICAgICAgICAgICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gNCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gICAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICAgICAgICBpZiAoaGVsZCAmJiBTLlNIT0VTW2hlbGQudHlwZUlkXSkge1xuICAgICAgICAgICAgaWYgKGhlbGQuYW1vdW50ID4gMSkge1xuICAgICAgICAgICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgICAgICAgICBpbnYuc2V0SXRlbShpZHgsIGhlbGQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UsIGhlbGQudHlwZUlkKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1toZWxkLnR5cGVJZF0uZHVyYWJpbGl0eSk7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMDogJHtTLlNIT0VTW2hlbGQudHlwZUlkXS5uYW1lfWApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOC5cIik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gNSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lRHVyYSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDQxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDYpIHtcbiAgICAgICAgICBpZiAoUy5ib25kTGV2ZWwoaCkgPj0gNCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC5hcHBseUltcHVsc2UoeyB4OiAwLCB5OiAwLjQ1LCB6OiAwIH0pO1xuICAgICAgICAgICAgICBoLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbmdyeVwiKTtcbiAgICAgICAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS42LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgICAgICAgIGdyYW50KHBsYXllciwgXCJyZWFyXCIpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgNCBcdTIwMTQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDcpIHtcbiAgICAgICAgICBvcGVuQmFnc01lbnUocGxheWVyLCBoKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gc2hvd1Njcm9sbChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maWx0ZXIoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgfSBjYXRjaCB7XG4gICAgbGlzdCA9IFtdO1xuICB9XG4gIGNvbnN0IGxpbmVzID0gbGlzdC5zbGljZSgwLCAxNSkubWFwKChoOiBhbnksIGk6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIHJldHVybiBgJHtpICsgMX0uICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTIwMTQgJHtTLmJyZWVkTGFiZWwoaCl9LCBcdTI3NjQke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfSwgJHtoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSA/IFwiXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwXCIgOiBcIlx1MDQzMiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0NEVcIn0sICgke01hdGguZmxvb3IobG9jLngpfSwgJHtNYXRoLmZsb29yKGxvYy55KX0sICR7TWF0aC5mbG9vcihsb2Mueil9KWA7XG4gIH0pO1xuICBjb25zdCBib2R5ID0gbGluZXMubGVuZ3RoID4gMCA/IGxpbmVzLmpvaW4oXCJcXG5cIikgOiBcIlx1MDQxRlx1MDQzRVx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDM4XHUwNDQ1IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCI7XG4gIG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVEQ0RDIFx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIikuYm9keShib2R5KS5idXR0b24oXCJPS1wiKS5zaG93KHBsYXllcikuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuaW50ZXJmYWNlIE9mZmVyIHtcbiAgbmFtZTogc3RyaW5nO1xuICBiYXNlOiBudW1iZXI7XG4gIGl0ZW0/OiBzdHJpbmc7XG4gIGNvdW50PzogbnVtYmVyO1xuICBicmVlZD86IHN0cmluZztcbn1cblxuY29uc3QgQlJFRURTX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBhcmFiaWFuOiBcIlx1MDQxMFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBha2hhbF90ZWtlOiBcIlx1MDQxMFx1MDQ0NVx1MDQzMFx1MDQzQlx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBmcmllc2lhbjogXCJcdTA0MjRcdTA0NDBcdTA0MzhcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgc2hpcmU6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsXG4gIGNseWRlc2RhbGU6IFwiXHUwNDFBXHUwNDNCXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDQxXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDNCXCIsIG11c3Rhbmc6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIGFwcGFsb29zYTogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgYW5kYWx1c2lhbjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIixcbiAgaWNlbGFuZGljOiBcIlx1MDQxOFx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBoYWZsaW5nZXI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsXG59O1xuXG5jb25zdCBUUkFERVJfT0ZGRVJTOiBPZmZlcltdID0gW1xuICAuLi5bXG4gICAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gICAgXCJtdXN0YW5nXCIsIFwiYXBwYWxvb3NhXCIsIFwiYW5kYWx1c2lhblwiLCBcImljZWxhbmRpY1wiLCBcImhhZmxpbmdlclwiLFxuICBdLm1hcCgoaWQpID0+ICh7IG5hbWU6IGBcdUQ4M0VcdURENUEgXHUwNDJGXHUwNDM5XHUwNDQ2XHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke0JSRUVEU19SVVtpZF0gPz8gaWR9XHUwMEJCYCwgYmFzZTogMTIsIGJyZWVkOiBpZCB9KSksXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGM0UgXHUwNDFFXHUwNDMyXHUwNDUxXHUwNDQxIHg0XCIsIGJhc2U6IDEsIGl0ZW06IFwiaHM6b2F0c1wiLCBjb3VudDogNCB9LFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjQwIFx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCB4MlwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOmNsb3ZlclwiLCBjb3VudDogMiB9LFxuICB7IG5hbWU6IFwiXHVEODNFXHVERDU1IFx1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEMgeDJcIiwgYmFzZTogMiwgaXRlbTogXCJoczpzd2VldF9jYXJyb3RcIiwgY291bnQ6IDIgfSxcbiAgeyBuYW1lOiBcIlx1RDgzRVx1REQ2MyBcdTA0MUVcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwXCIsIGJhc2U6IDMsIGl0ZW06IFwiaHM6b2F0X21hc2hcIiwgY291bnQ6IDEgfSxcbl07XG5cbi8vIFRoZSBtYXJrZXQgY2hhbmdlcyBwcmljZXMgZXZlcnkgTWluZWNyYWZ0IGRheSAoMC43NXggLi4gMS4yNXggb2YgdGhlIGJhc2UgcHJpY2UpLlxuZnVuY3Rpb24gZGF5UHJpY2UoZGF5OiBudW1iZXIsIGluZGV4OiBudW1iZXIsIGJhc2U6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IGggPSBNYXRoLmFicyhNYXRoLnNpbihkYXkgKiAxMi45ODk4ICsgaW5kZXggKiA3OC4yMzMpICogNDM3NTguNTQ1MykgJSAxO1xuICBjb25zdCBtdWx0ID0gWzAuNzUsIDAuOCwgMSwgMS4xNSwgMS4yNV1bTWF0aC5mbG9vcihoICogNSldO1xuICByZXR1cm4gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChiYXNlICogbXVsdCkpO1xufVxuXG5mdW5jdGlvbiBlbWVyYWxkV29yZChuOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBtID0gbiAlIDEwMDtcbiAgaWYgKG0gPj0gMTEgJiYgbSA8PSAxNCkgcmV0dXJuIFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCI7XG4gIGNvbnN0IGsgPSBuICUgMTA7XG4gIHJldHVybiBrID09PSAxID8gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcIiA6IGsgPj0gMiAmJiBrIDw9IDQgPyBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiIDogXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIjtcbn1cblxuZnVuY3Rpb24gc2VsbFByaWNlKGg6IGFueSk6IG51bWJlciB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGJhc2UgPSBiciA/IDEwICsgTWF0aC5yb3VuZCgoYnIuaGVhbHRoWzBdICsgYnIuaGVhbHRoWzFdKSAvIDgpIDogODtcbiAgcmV0dXJuIGJhc2UgKyBNYXRoLnJvdW5kKFMuYm9uZE9mKGgpKSAqIDI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVHJhZGVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgZGF5ID0gMDtcbiAgdHJ5IHtcbiAgICBkYXkgPSB3b3JsZC5nZXREYXkoKTtcbiAgfSBjYXRjaCB7XG4gICAgZGF5ID0gMDtcbiAgfVxuICBjb25zdCBvZmZlcnMgPSBUUkFERVJfT0ZGRVJTLm1hcCgobywgaSkgPT4gKHsgLi4ubywgY29zdDogZGF5UHJpY2UoZGF5LCBpLCBvLmJhc2UpIH0pKTtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNFXHVEREYzIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcIilcbiAgICAuYm9keShcbiAgICAgIFwiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0NEZcdTA0MzlcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0LCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICtcbiAgICAgICAgYFxcblx1MDBBNzdcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNEXHUwNDRGIChcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgJHtkYXl9KSBcdTIwMTQgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzNSBcdTA0NDNcdTA0NDJcdTA0NDBcdTA0M0UuYCArIFwiXFxuXCIgKyBxdWVzdFN1bW1hcnkocGxheWVyKSxcbiAgICApO1xuICBmb3IgKGNvbnN0IG8gb2Ygb2ZmZXJzKSB7XG4gICAgY29uc3QgYXJyb3cgPSBvLmNvc3QgPCBvLmJhc2UgPyBcIlx1RDgzRFx1RENDOVwiIDogby5jb3N0ID4gby5iYXNlID8gXCJcdUQ4M0RcdURDQzhcIiA6IFwiXCI7XG4gICAgZm9ybS5idXR0b24oYCR7by5uYW1lfSBcdTIwMTQgJHtvLmNvc3R9ICR7ZW1lcmFsZFdvcmQoby5jb3N0KX0gJHthcnJvd31gLnRyaW0oKSk7XG4gIH1cbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQ0M1x1MDQ0RSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgb2ZmZXJzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IG8gPSBvZmZlcnNbc2VsXTtcbiAgICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBvLmNvc3QpKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoby5icmVlZCkge1xuICAgICAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShgaHM6JHtvLmJyZWVkfWAsIHsgeDogbG9jLnggKyAyLCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDVBIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6ICR7QlJFRURTX1JVW28uYnJlZWRdfWApO1xuICAgICAgICAgIH0gZWxzZSBpZiAoby5pdGVtKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIG8uaXRlbSwgby5jb3VudCA/PyAxKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBvZmZlcnMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKTtcbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgICAgIGlmICghaCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzNlx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHByaWNlID0gc2VsbFByaWNlKGgpO1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gICAgICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgICAgICBoLnJlbW92ZSgpO1xuICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBwcmljZSk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDBBQiR7bmFtZX1cdTAwQkIgXHUwNDM3XHUwNDMwICR7cHJpY2V9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5gKTtcbiAgICAgICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzZWxsX2JyZWVkXCIsIGJyID8gYnIuaWQgOiBcIlwiKTtcbiAgICAgICAgICBncmFudChwbGF5ZXIsIFwidHJhZGVyXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gb2ZmZXJzLmxlbmd0aCArIDEpIHtcbiAgICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmludGVyZmFjZSBTaG9wT2ZmZXIge1xuICBsYWJlbDogc3RyaW5nO1xuICBjb3N0OiBudW1iZXI7XG4gIGl0ZW06IHN0cmluZztcbiAgY291bnQ6IG51bWJlcjtcbn1cblxuY29uc3QgRkFSUklFUl9PRkZFUlM6IFNob3BPZmZlcltdID0gW1xuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAyLCBpdGVtOiBcImhzOmNvcHBlcl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczppcm9uX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA1IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA1LCBpdGVtOiBcImhzOmdvbGRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxMFx1MDQzQlx1MDQzQ1x1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDgsIGl0ZW06IFwiaHM6ZGlhbW9uZF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgMTQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDE0LCBpdGVtOiBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE3XHUwNDM4XHUwNDNDXHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczp3aW50ZXJfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6bGlnaHRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQyMVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDUgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDUsIGl0ZW06IFwiaHM6c2FkZGxlX3JhY2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDExXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpzYWRkbGVfYmF0dGxlXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6c2FkZGxlX3BhY2tcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgMTAgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDEwLCBpdGVtOiBcImhzOnNhZGRsZV9yb3lhbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpjb3BwZXJfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDEyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxMiwgaXRlbTogXCJoczplbWVyYWxkX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCAxOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTgsIGl0ZW06IFwiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNVx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NENcdTA0NEYgXHUyMDE0IDggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDgsIGl0ZW06IFwiaHM6c2t5X3JlaW5zXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMywgaXRlbTogXCJoczp3aGlwXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpsYXNzb1wiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENEQyBcdTA0MjFcdTA0MzJcdTA0MzhcdTA0NDJcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAzLCBpdGVtOiBcImhzOmhvcnNlX3Njcm9sbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpzYWRkbGVfbGFtcFwiLCBjb3VudDogMSB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5GYXJyaWVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0RcdUREMjggXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwLVx1MDQyOFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVwiKVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIsIFx1MDQ0MVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMCwgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICsgXCJcXG5cIiArIHF1ZXN0U3VtbWFyeShwbGF5ZXIpKTtcbiAgZm9yIChjb25zdCBvIG9mIEZBUlJJRVJfT0ZGRVJTKSBmb3JtLmJ1dHRvbihvLmxhYmVsKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0NcdURGM0UgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCBcdTIwMTQgMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVERkVCIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOCBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDIzXHUwNDM5XHUwNDQyXHUwNDM4XCIpO1xuXG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChzZWwgPCBGQVJSSUVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gRkFSUklFUl9PRkZFUlNbc2VsXTtcbiAgICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBvLmNvc3QpKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIG8uaXRlbSwgby5jb3VudCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBpZiAodGFrZUl0ZW0ocGxheWVyLCBcImhzOm9hdHNcIiwgMTYpKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMik7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgICB9IGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwLlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCArIDEpIHtcbiAgICAgICAgICBpZiAodGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDpsZWF0aGVyXCIsIDgpKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMyk7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgICB9IGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgOCBcdTA0M0FcdTA0M0VcdTA0MzZcdTA0MzguXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoICsgMikge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZXhwb3J0IHsgc2hvd1Njcm9sbCB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGdyYW50IH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWN0aXZlUXVlc3Qge1xuICBpZDogc3RyaW5nO1xuICBicmVlZD86IHN0cmluZztcbiAgcHJvZzogbnVtYmVyO1xuICBkb25lPzogYm9vbGVhbjtcbiAgdHI/OiBudW1iZXI7XG4gIHR6PzogbnVtYmVyO1xuICB0MD86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFF1ZXN0RGVmIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IChxOiBBY3RpdmVRdWVzdCkgPT4gc3RyaW5nO1xuICBkZXNjOiAocTogQWN0aXZlUXVlc3QpID0+IHN0cmluZztcbiAgbmVlZDogbnVtYmVyO1xuICBlbWVyYWxkczogbnVtYmVyO1xuICByZXdhcmQ6IFtzdHJpbmcsIG51bWJlcl1bXTtcbn1cblxuY29uc3QgTk9STUFMX0JSRUVEUyA9IFtcbiAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbl07XG5cbmNvbnN0IFFVRVNUUzogUXVlc3REZWZbXSA9IFtcbiAge1xuICAgIGlkOiBcIm9hdHNcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzVcdTA0NDFcdTA0MzggMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0M0VcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIChcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NTFcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MVx1MDQzNVx1MDQzQ1x1MDQ0Rlx1MDQzRCBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAsIFx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDRCKSBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNEXHUwNDM1XHUwNDQxXHUwNDM4IFx1MDQzNVx1MDQzM1x1MDQzRS5cIixcbiAgICBuZWVkOiAxNixcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczpzdWdhcl9jdWJlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInpvbWJpZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQzOSBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzggXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MTFcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzMiBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgsIFx1MDQzQVx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzMlx1MDQ0MFx1MDQzMCwgXHUwNDQzXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGLlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwicmlkZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgNDAwIFx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzMlwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzODogXHUwNDNGXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcdTA0M0MgXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQzMFx1MDQzQy5cIixcbiAgICBuZWVkOiA0MDAsXG4gICAgZW1lcmFsZHM6IDUsXG4gICAgcmV3YXJkOiBbW1wiaHM6b2F0X21hc2hcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwic2VsbF9icmVlZFwiLFxuICAgIHRpdGxlOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7YnJlZWRSdShxLmJyZWVkKX1cdTAwQkJgLFxuICAgIGRlc2M6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzNVx1MDQzQ1x1MDQ0MyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHticmVlZFJ1KHEuYnJlZWQpfVx1MDBCQi5gLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDYsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgM11dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwic2F2ZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzOCBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDMwIFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzOC5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA1LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwibXl0aGljXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMCwgXHUwNDNGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxXHUwNDMwLCBcdTA0MzhcdTA0M0RcdTA0NDRcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzQlx1MDQ0M1x1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDRcdTA0MzBcdTA0M0RcdTA0NDJcdTA0M0VcdTA0M0NcdTA0MzAuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogMTAsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXSwgW1wiaHM6bXl0aGljX2hvcm5cIiwgMV1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiZmVlZDVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MURcdTA0MzBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCA1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0MzJcdTA0M0FcdTA0NDNcdTA0NDFcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEZcdTA0M0NcdTA0Mzg6IFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRSwgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDLCBcdTA0M0VcdTA0MzJcdTA0NTFcdTA0NDEsIFx1MDQzQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCwgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwLlwiLFxuICAgIG5lZWQ6IDUsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6c3VnYXJfY3ViZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJjYXJhdmFuXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRCBcdTA0MzRcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDM4XCIsXG4gICAgZGVzYzogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzggXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDQzXHUwNDRFIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEIFx1MDQzQSBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzUgWCAke01hdGgucm91bmQocS50ciA/PyAwKX0sIFogJHtNYXRoLnJvdW5kKHEudHogPz8gMCl9LmAsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogOCxcbiAgICByZXdhcmQ6IFtbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSwgW1wiaHM6b2F0X21hc2hcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiZm9hbFwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNBXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MTZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzNcdTA0MzUuIFx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0MzUuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNixcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdXSxcbiAgfSxcbl07XG5cbmZ1bmN0aW9uIHNwYXduTG9zdEZvYWwocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBub3JtYWwgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBub3JtYWxbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogbm9ybWFsLmxlbmd0aCldO1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAzMiArIE1hdGgucmFuZG9tKCkgKiAyMDtcbiAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgY29uc3QgeCA9IE1hdGguZmxvb3IobG9jLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihsb2MueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGxldCB5ID0gTWF0aC5mbG9vcihsb2MueSk7XG4gICAgY29uc3QgZGltID0gcGxheWVyLmRpbWVuc2lvbjtcbiAgICBmb3IgKGxldCBkeSA9IDEyOyBkeSA+PSAtMTI7IGR5LS0pIHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4LCB5OiBNYXRoLmZsb29yKGxvYy55KSArIGR5LCB6IH0pO1xuICAgICAgaWYgKGIgJiYgYi5pc1NvbGlkKSB7XG4gICAgICAgIHkgPSBNYXRoLmZsb29yKGxvYy55KSArIGR5ICsgMTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGZvYWwgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4OiB4ICsgMC41LCB5LCB6OiB6ICsgMC41IH0pO1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBmb2FsLmFkZFRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICB0cnkge1xuICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHBsYXllci5pZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwubmFtZVRhZyA9IFwiXHUwNDFGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGNvbnN0IG5zID0geCA+IGxvYy54ID8gKHogPiBsb2MueiA/IFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQVwiIDogXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIpIDogKHogPiBsb2MueiA/IFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiIDogXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XCIpO1xuICAgIHRyeSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQxNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDMyICR7TWF0aC5yb3VuZChkaXN0KX0gXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ1IFx1MDQzRFx1MDQzMCAke25zfSAoWCAke3h9LCBaICR7en0pLmApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBicmVlZFJ1KGlkOiBzdHJpbmcgfCB1bmRlZmluZWQpOiBzdHJpbmcge1xuICBpZiAoIWlkKSByZXR1cm4gXCI/XCI7XG4gIGNvbnN0IGIgPSBnZXRCcmVlZChpZCk7XG4gIHJldHVybiBiID8gYi5uYW1lLnJ1IDogaWQ7XG59XG5cbmZ1bmN0aW9uIGRlZk9mKGlkOiBzdHJpbmcpOiBRdWVzdERlZiB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBRVUVTVFMuZmluZCgocSkgPT4gcS5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UXVlc3QocGxheWVyOiBhbnkpOiBBY3RpdmVRdWVzdCB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLnF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghcmF3KSByZXR1cm4gdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGNvbnN0IHEgPSBKU09OLnBhcnNlKHJhdykgYXMgQWN0aXZlUXVlc3Q7XG4gICAgcmV0dXJuIHEgJiYgdHlwZW9mIHEuaWQgPT09IFwic3RyaW5nXCIgPyBxIDogdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVRdWVzdChwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5xdWVzdCwgcSA/IEpTT04uc3RyaW5naWZ5KHEpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcUNvdW50KHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgYyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgaWYgKCFjKSByZXR1cm4gMDtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQgJiYgaXQudHlwZUlkID09PSB0eXBlSWQpIG4gKz0gaXQuYW1vdW50O1xuICAgIH1cbiAgICByZXR1cm4gbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gcVRha2UocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChxQ291bnQocGxheWVyLCB0eXBlSWQpIDwgY291bnQpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBjID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgICBsZXQgbGVmdCA9IGNvdW50O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKCFpdCB8fCBpdC50eXBlSWQgIT09IHR5cGVJZCkgY29udGludWU7XG4gICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgICBsZWZ0IC09IHRha2U7XG4gICAgfVxuICAgIHJldHVybiBsZWZ0ID09PSAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gcUdpdmUocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcj8uYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcHJvZ3Jlc3NPZihwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBudW1iZXIge1xuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIpIHJldHVybiBNYXRoLm1pbigxNiwgcUNvdW50KHBsYXllciwgXCJoczpvYXRzXCIpKTtcbiAgcmV0dXJuIE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEsIHEucHJvZyk7XG59XG5cbmZ1bmN0aW9uIGlzRG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIHEuZG9uZSA9PT0gdHJ1ZSB8fCBwcm9ncmVzc09mKHBsYXllciwgcSkgPj0gKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RFdmVudChwbGF5ZXI6IGFueSwga2luZDogc3RyaW5nLCBkYXRhPzogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHJldHVybjtcbiAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgY29uc3QgbWF0Y2ggPSBxLmlkID09PSBraW5kIHx8IChxLmlkID09PSBcImZlZWQ1XCIgJiYga2luZCA9PT0gXCJmZWVkXCIpO1xuICBpZiAobWF0Y2gpIHtcbiAgICBpZiAoa2luZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHtcbiAgICAgIGlmIChkYXRhICYmIHEuYnJlZWQgPT09IGRhdGEpIHtcbiAgICAgICAgcS5wcm9nID0gMTtcbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kID09PSBcImZlZWRcIikge1xuICAgICAgaWYgKCFxLmRvbmUpIHtcbiAgICAgICAgcS5wcm9nID0gTWF0aC5taW4oZGVmT2YocS5pZCk/Lm5lZWQgPz8gNSwgcS5wcm9nICsgMSk7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCAhPT0gXCJyaWRlXCIgJiYgIXEuZG9uZSkge1xuICAgICAgcS5wcm9nID0gMTtcbiAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgIH1cbiAgfVxuICBpZiAoY2hhbmdlZCkge1xuICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgcS5kb25lID0gdHJ1ZTtcbiAgICBzYXZlUXVlc3QocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgbm90aWZ5RG9uZShwbGF5ZXIsIHEpO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5vdGlmeURvbmUocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MDUgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyIFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRDogJHtkID8gZC50aXRsZShxKSA6IHEuaWR9LiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDQzIWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja1F1ZXN0cygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGxldCBtb3VudGVkID0gZmFsc2U7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgICAgbW91bnRlZCA9ICEhKHIgJiYgci5lbnRpdHlSaWRpbmdPbik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtb3VudGVkID0gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHAubG9jYXRpb247XG4gICAgbGV0IGxhc3Q6IG51bWJlcltdIHwgdW5kZWZpbmVkO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBwLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFBvcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHJhdykgbGFzdCA9IHJhdy5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsYXN0ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBxID0gZ2V0UXVlc3QocCk7XG4gICAgaWYgKG1vdW50ZWQgJiYgbGFzdCAmJiBxICYmIHEuaWQgPT09IFwicmlkZVwiICYmICFxLmRvbmUpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxvYy54IC0gbGFzdFswXSkgKiogMiArIChsb2MueiAtIGxhc3RbMl0pICoqIDIpO1xuICAgICAgaWYgKGQgPiAwLjUgJiYgZCA8IDI1KSB7XG4gICAgICAgIHEucHJvZyA9IE1hdGgucm91bmQoKHEucHJvZyArIGQpICogMTApIC8gMTA7XG4gICAgICAgIGlmIChxLnByb2cgPj0gNDAwKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICB9XG4gICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG1vdW50ZWQgJiYgcSAmJiBxLmlkID09PSBcIm9hdHNcIiAmJiAhcS5kb25lKSB7XG4gICAgICAvLyBvYXRzIHByb2dyZXNzIGlzIGNvdW50ZWQgZnJvbSB0aGUgaW52ZW50b3J5IHdoZW4gbmVlZGVkXG4gICAgfVxuICAgIGlmIChtb3VudGVkICYmIHEgJiYgcS5pZCA9PT0gXCJjYXJhdmFuXCIgJiYgIXEuZG9uZSAmJiBxLnRyICE9PSB1bmRlZmluZWQgJiYgcS50eiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsb2MueCAtIHEudHIpICoqIDIgKyAobG9jLnogLSBxLnR6KSAqKiAyKTtcbiAgICAgIGlmIChkIDwgOCkge1xuICAgICAgICBsZXQgcHVsbDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGggPSAocC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueSk/LmVudGl0eVJpZGluZ09uO1xuICAgICAgICAgIHB1bGwgPSBoPy5nZXREeW5hbWljUHJvcGVydHkoUy5LLnB1bGwpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBwdWxsID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwdWxsKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMlx1MDQ0QiBcdTA0M0RcdTA0MzAgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDM1ISBcdTA0MURcdTA0M0UgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHEgJiYgcS5pZCA9PT0gXCJmb2FsXCIgJiYgIXEuZG9uZSkge1xuICAgICAgbGV0IGZvYWw6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZvYWwgPSBwLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xvc3RfZm9hbFwiXSwgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDkwIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwpID09PSBwLmlkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBmb2FsID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFmb2FsKSB7XG4gICAgICAgIGlmICghcS50MCB8fCBEYXRlLm5vdygpIC0gcS50MCA+IDMwMDAwKSB7XG4gICAgICAgICAgc3Bhd25Mb3N0Rm9hbChwKTtcbiAgICAgICAgICBxLnQwID0gRGF0ZS5ub3coKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZm9hbC5sb2NhdGlvbi54IC0gbG9jLng7XG4gICAgICAgIGNvbnN0IGR6ID0gZm9hbC5sb2NhdGlvbi56IC0gbG9jLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDM2KSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RQb3MsIGAke2xvYy54fSwke2xvYy55fSwke2xvYy56fWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBxdWVzdFN1bW1hcnkocGxheWVyOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSByZXR1cm4gXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyOiBcdTAwQTdmXHUwNDNEXHUwNDM1XHUwNDQyIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMClcIjtcbiAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICBpZiAoIWQpIHJldHVybiBcIlwiO1xuICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICBjb25zdCBtYXJrID0gaXNEb25lKHBsYXllciwgcSkgPyBcIlx1MDBBN2FcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDNBIFx1MDQ0MVx1MDQzNFx1MDQzMFx1MDQ0N1x1MDQzNVwiIDogYFx1MDBBN2Uke01hdGguZmxvb3IocHJvZyl9LyR7ZC5uZWVkfWA7XG4gIHJldHVybiBgXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3ZiR7ZC50aXRsZShxKX0gXHUwMEE3Nygke21hcmt9XHUwMEE3NylgO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWNjZXB0UmFuZG9tUXVlc3QocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGxhc3QgPSBcIlwiO1xuICB0cnkge1xuICAgIGxhc3QgPSAocGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiXCI7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSBcIlwiO1xuICB9XG4gIGNvbnN0IHBvb2wgPSBRVUVTVFMuZmlsdGVyKChxKSA9PiBxLmlkICE9PSBsYXN0KTtcbiAgY29uc3QgZCA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgY29uc3QgcTogQWN0aXZlUXVlc3QgPSB7IGlkOiBkLmlkLCBwcm9nOiAwIH07XG4gIGlmIChkLmlkID09PSBcInNlbGxfYnJlZWRcIikgcS5icmVlZCA9IE5PUk1BTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTk9STUFMX0JSRUVEUy5sZW5ndGgpXTtcbiAgaWYgKGQuaWQgPT09IFwiY2FyYXZhblwiKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDExMCArIE1hdGgucmFuZG9tKCkgKiA3MDtcbiAgICBxLnRyID0gTWF0aC5yb3VuZChwbGF5ZXIubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIHEudHogPSBNYXRoLnJvdW5kKHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gIH1cbiAgaWYgKGQuaWQgPT09IFwiZm9hbFwiKSBxLnQwID0gRGF0ZS5ub3coKTtcbiAgc2F2ZVF1ZXN0KHBsYXllciwgcSk7XG4gIGlmIChkLmlkID09PSBcImZvYWxcIikgc3Bhd25Mb3N0Rm9hbChwbGF5ZXIpO1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCwgZC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogJHtkLnRpdGxlKHEpfWApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdHVybkluUXVlc3QocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzAuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gIGlmICghZCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIWlzRG9uZShwbGF5ZXIsIHEpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENEQyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRTogJHtNYXRoLmZsb29yKHByb2dyZXNzT2YocGxheWVyLCBxKSl9LyR7ZC5uZWVkfWApO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIgJiYgIXFUYWtlKHBsYXllciwgXCJoczpvYXRzXCIsIGQubmVlZCkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MDQzMiBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBxR2l2ZShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgZC5lbWVyYWxkcyk7XG4gIGZvciAoY29uc3QgW2lkLCBuXSBvZiBkLnJld2FyZCkgcUdpdmUocGxheWVyLCBpZCwgbik7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gIGlmIChxLmlkID09PSBcImZvYWxcIikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBmb2FsID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sb3N0X2ZvYWxcIl0sIGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiB9KVxuICAgICAgICAuZmluZCgoZTogYW55KSA9PiBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCkgPT09IHBsYXllci5pZCk7XG4gICAgICBpZiAoZm9hbCkge1xuICAgICAgICBmb2FsLnJlbW92ZVRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHVuZGVmaW5lZCk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgUy5zZXROdW0oZm9hbCwgUy5LLnRydXN0LCAyKTtcbiAgICAgICAgZm9hbC5uYW1lVGFnID0gXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NTFcdTA0M0RcdTA0NEJcdTA0NDhcIjtcbiAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogZm9hbC5sb2NhdGlvbi54LCB5OiBmb2FsLmxvY2F0aW9uLnkgKyAxLCB6OiBmb2FsLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZ3JhbnQocGxheWVyLCBcImZvYWxfZm91bmRcIik7XG4gIH1cbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5sZXZlbHVwXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM2IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0M0QhIFx1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOC5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuUXVlc3RNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiKTtcbiAgaWYgKHEpIHtcbiAgICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gICAgaWYgKGQpIHtcbiAgICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICAgIGNvbnN0IHByb2cgPSBwcm9ncmVzc09mKHBsYXllciwgcSk7XG4gICAgICBmb3JtXG4gICAgICAgIC5ib2R5KFxuICAgICAgICAgIGBcdTAwQTdsJHtkLnRpdGxlKHEpfVxcblx1MDBBN3JcdTAwQTc3JHtkLmRlc2MocSl9XFxuXFxuXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0MTogJHtkb25lID8gXCJcdTAwQTdhXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFXCIgOiBgXHUwMEE3ZSR7TWF0aC5mbG9vcihwcm9nKX0vJHtkLm5lZWR9YH1cXG5cdTAwQTc3XHUwNDFEXHUwNDMwXHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwOiBcdTAwQTdhJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3YCArXG4gICAgICAgICAgICAoZC5yZXdhcmQubGVuZ3RoID4gMCA/IFwiIFx1MDQzOCBcIiArIGQucmV3YXJkLm1hcCgoW2lkLCBuXSkgPT4gYCR7aWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKX0geCR7bn1gKS5qb2luKFwiLCBcIikgOiBcIlwiKSxcbiAgICAgICAgKVxuICAgICAgICAuYnV0dG9uKGRvbmUgPyBcIlx1MjcwNSBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIgOiBcIlx1MjNGMyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRVwiKVxuICAgICAgICAuYnV0dG9uKFwiXHUyMUE5IFx1MDQxRVx1MDQ0Mlx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQ0Q1x1MDQ0MVx1MDQ0RiBcdTA0M0VcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDMwXCIpXG4gICAgICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICAgICAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICAgICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIHR1cm5JblF1ZXN0KHBsYXllcik7XG4gICAgICAgICAgICBlbHNlIGlmIChyZXMuc2VsZWN0aW9uID09PSAxKSB7XG4gICAgICAgICAgICAgIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0M0VcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NTFcdTA0M0QuXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfVxuICBmb3JtXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUyMDE0IFx1MDQzRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIilcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxMlx1MDQzN1x1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuIiwgImltcG9ydCB7IHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjaERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGRlc2M6IHN0cmluZztcbiAgeHA6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IEFDSElFVkVNRU5UUzogQWNoRGVmW10gPSBbXG4gIHsgaWQ6IFwiZmlyc3RfcmlkZVwiLCB0aXRsZTogXCJcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDM1XHUwNDM3XHUwNDM0XCIsIGRlc2M6IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiLCB4cDogMTUgfSxcbiAgeyBpZDogXCJ0aHVuZGVyXCIsIHRpdGxlOiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzQiBcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0MtXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRGXCIsIGRlc2M6IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzAuXCIsIHhwOiA1MCB9LFxuICB7IGlkOiBcInRhbWVyXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQiBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4IDEwIFx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiLCB4cDogMTUwIH0sXG4gIHsgaWQ6IFwicmVhclwiLCB0aXRsZTogXCJcdTA0MURcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCIFx1MDQzMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzUuXCIsIHhwOiAyMCB9LFxuICB7IGlkOiBcImJyZWVkZXJcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiLCBkZXNjOiBcIlx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzNFx1MDQzMlx1MDQ0M1x1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIsIHhwOiA0MCB9LFxuICB7IGlkOiBcImNhcnRcIiwgdGl0bGU6IFwiXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiLCB4cDogMjUgfSxcbiAgeyBpZDogXCJmb2FsX2ZvdW5kXCIsIHRpdGxlOiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NEZcdTA0NDJcIiwgZGVzYzogXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJ0cmFkZXJcIiwgdGl0bGU6IFwiXHUwNDIyXHUwNDNFXHUwNDQwXHUwNDMzXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQ2XCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzVcdTA0M0NcdTA0NDMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJsZWdlbmRcIiwgdGl0bGU6IFwiXHUwNDFCXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDMwIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Ri5cIiwgeHA6IDEwMCB9LFxuXTtcblxuY29uc3QgTk9STUFMX0JSRUVEX0lEUyA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKS5tYXAoKGIpID0+IGIuaWQpO1xuXG5mdW5jdGlvbiBsb2FkKHBsYXllcjogYW55KTogUmVjb3JkPHN0cmluZywgYm9vbGVhbj4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFjaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4ge307XG4gICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICByZXR1cm4gZGF0YSAmJiB0eXBlb2YgZGF0YSA9PT0gXCJvYmplY3RcIiA/IGRhdGEgOiB7fTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHt9O1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmUocGxheWVyOiBhbnksIGRhdGE6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYWNoLCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNBY2gocGxheWVyOiBhbnksIGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIGxvYWQocGxheWVyKVtpZF0gPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBncmFudChwbGF5ZXI6IGFueSwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCB0eXBlb2YgcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG4gIGNvbnN0IGRlZiA9IEFDSElFVkVNRU5UUy5maW5kKChhKSA9PiBhLmlkID09PSBpZCk7XG4gIGlmICghZGVmKSByZXR1cm47XG4gIGNvbnN0IGRhdGEgPSBsb2FkKHBsYXllcik7XG4gIGlmIChkYXRhW2lkXSkgcmV0dXJuO1xuICBkYXRhW2lkXSA9IHRydWU7XG4gIHNhdmUocGxheWVyLCBkYXRhKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuYWRkRXhwZXJpZW5jZShkZWYueHApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiAke2RlZi50aXRsZX0gKCske2RlZi54cH0gXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDMwKWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGlkICE9PSBcImxlZ2VuZFwiKSB7XG4gICAgY29uc3QgdG90YWwgPSBBQ0hJRVZFTUVOVFMuZmlsdGVyKChhKSA9PiBhLmlkICE9PSBcImxlZ2VuZFwiKS5ldmVyeSgoYSkgPT4gbG9hZChwbGF5ZXIpW2EuaWRdID09PSB0cnVlKTtcbiAgICBpZiAodG90YWwpIGdyYW50KHBsYXllciwgXCJsZWdlbmRcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdGFtZWRCcmVlZHMocGxheWVyOiBhbnkpOiBzdHJpbmdbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYnJlZWRzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkoYXJyKSA/IGFyci5maWx0ZXIoKHgpID0+IHR5cGVvZiB4ID09PSBcInN0cmluZ1wiKSA6IFtdO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFRhbWVkQnJlZWQocGxheWVyOiBhbnksIGJyZWVkSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCAhYnJlZWRJZCkgcmV0dXJuO1xuICBpZiAoIU5PUk1BTF9CUkVFRF9JRFMuaW5jbHVkZXMoYnJlZWRJZCkpIHJldHVybjtcbiAgY29uc3QgbGlzdCA9IHRhbWVkQnJlZWRzKHBsYXllcik7XG4gIGlmIChsaXN0LmluY2x1ZGVzKGJyZWVkSWQpKSByZXR1cm47XG4gIGxpc3QucHVzaChicmVlZElkKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5icmVlZHMsIEpTT04uc3RyaW5naWZ5KGxpc3QpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKE5PUk1BTF9CUkVFRF9JRFMuZXZlcnkoKGlkKSA9PiBsaXN0LmluY2x1ZGVzKGlkKSkpIGdyYW50KHBsYXllciwgXCJ0YW1lclwiKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFJpZGUocGxheWVyOiBhbnksIGJyOiB7IGlkPzogc3RyaW5nOyBteXRoaWNhbD86IGJvb2xlYW4gfSB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBncmFudChwbGF5ZXIsIFwiZmlyc3RfcmlkZVwiKTtcbiAgaWYgKGJyICYmIGJyLm15dGhpY2FsKSBncmFudChwbGF5ZXIsIFwidGh1bmRlclwiKTtcbiAgaWYgKGJyICYmIGJyLmlkKSByZWNvcmRUYW1lZEJyZWVkKHBsYXllciwgYnIuaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGF0YSA9IGxvYWQocGxheWVyKTtcbiAgY29uc3QgbGluZXMgPSBBQ0hJRVZFTUVOVFMubWFwKChhKSA9PiBgJHtkYXRhW2EuaWRdID8gXCJcdTAwQTdhXHUyNzE0XCIgOiBcIlx1MDBBNzdcdTI3MTZcIn0gXHUwMEE3ZiR7YS50aXRsZX0gXHUwMEE3NygrJHthLnhwfSBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0MzApXFxuXHUwMEE3NyAgICR7YS5kZXNjfWApO1xuICBjb25zdCBkb25lID0gQUNISUVWRU1FTlRTLmZpbHRlcigoYSkgPT4gZGF0YVthLmlkXSkubGVuZ3RoO1xuICBjb25zdCBib2R5ID0gYFx1MDBBNzdcdTA0MTJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0U6IFx1MDBBN2Uke2RvbmV9LyR7QUNISUVWRU1FTlRTLmxlbmd0aH1cXG5cXG4ke2xpbmVzLmpvaW4oXCJcXG5cIil9YDtcbiAgbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIpLmJvZHkoYm9keSkuYnV0dG9uKFwiT0tcIikuc2hvdyhwbGF5ZXIpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gIHN5c3RlbS5ydW4oKCkgPT4gdW5kZWZpbmVkKTtcbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhLCBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuQWNoaWV2ZW1lbnRzTWVudSB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuXG5jb25zdCBJVEVNX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCI6IFwiXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDNBXHUwNDM4XCIsXG4gIFwibWluZWNyYWZ0OmNvYmJsZXN0b25lXCI6IFwiXHUwNDExXHUwNDQzXHUwNDNCXHUwNDRCXHUwNDM2XHUwNDNEXHUwNDM4XHUwNDNBXCIsXG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IFwiXHUwNDJGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IFwiXHUwNDI1XHUwNDNCXHUwNDM1XHUwNDMxXCIsXG4gIFwibWluZWNyYWZ0OndoZWF0XCI6IFwiXHUwNDFGXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDMwXCIsXG4gIFwibWluZWNyYWZ0OmhheV9ibG9ja1wiOiBcIlx1MDQyMVx1MDQzRFx1MDQzRVx1MDQzRiBcdTA0NDFcdTA0MzVcdTA0M0RcdTA0MzBcIixcbiAgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiOiBcIlx1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFwiLFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzUgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiBcIlx1MDQxQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcIm1pbmVjcmFmdDpzYWRkbGVcIjogXCJcdTA0MjFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6bGVhdGhlclwiOiBcIlx1MDQxQVx1MDQzRVx1MDQzNlx1MDQzMFwiLFxuICBcImhzOm9hdHNcIjogXCJcdTA0MUVcdTA0MzJcdTA0NTFcdTA0NDFcIixcbiAgXCJoczpvYXRfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwXCIsXG4gIFwiaHM6b2F0X3NoZWFmXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzRlwiLFxuICBcImhzOm9hdF9tYXNoXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICBcImhzOmNsb3ZlclwiOiBcIlx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFwiLFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiBcIlx1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJoczpzdWdhcl9jdWJlXCI6IFwiXHUwNDIxXHUwNDMwXHUwNDQ1XHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQzQVwiLFxufTtcblxuZnVuY3Rpb24gaXRlbVJ1KHR5cGVJZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIElURU1fUlVbdHlwZUlkXSA/PyB0eXBlSWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKTtcbn1cblxuZnVuY3Rpb24gaGVsZENvbnRhaW5lcihwbGF5ZXI6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuLy8gS2VlcHMgdmlzdWFsIHByb3BlcnRpZXMgb2YgdGhlIGhvcnNlIGluIHN5bmMgd2l0aCBpdHMgZ2VhciBmb3IgdGhlIHJlc291cmNlIHBhY2suXG5leHBvcnQgZnVuY3Rpb24gc3luY0hvcnNlVmlzdWFscyhoOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2dCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDE2LCBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy52ZWx0cmFwLCAwKSkpKTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOnZlbHRyYXBcIikgIT09IHZ0KSBoLnNldFByb3BlcnR5KFwiaHM6dmVsdHJhcFwiLCB2dCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgbGFtcCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOmxhbXBcIikgIT09IGxhbXApIGguc2V0UHJvcGVydHkoXCJoczpsYW1wXCIsIGxhbXApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGxldCBiYWdzID0gZmFsc2U7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgYmFncyA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZCA9PT0gXCJoczpzYWRkbGVfcGFja1wiO1xuICAgIGlmIChoLmdldFByb3BlcnR5KFwiaHM6YmFnc1wiKSAhPT0gYmFncykgaC5zZXRQcm9wZXJ0eShcImhzOmJhZ3NcIiwgYmFncyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTmFtZSBib29rIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG5hbWVIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGN1ciA9ICgoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gKGgubmFtZVRhZyB8fCBTLmJyZWVkTGFiZWwoaCkpKS5zbGljZSgwLCAzMik7XG4gIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1MjcwRiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpXG4gICAgLnRleHRGaWVsZChcIlx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMFwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBjdXIgfSlcbiAgICAuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICBtZi5zaG93KHBsYXllcikudGhlbigocjogYW55KSA9PiB7XG4gICAgaWYgKHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgaWYgKG5hbWUubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRDYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzMDogJHtuYW1lfWApO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5OYW1lQm9va01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQ0Q2IFx1MDQxQVx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0MzVcdTA0M0FcIilcbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MTRcdTA0MzBcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMuIFx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMCBcdTA0MzggXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzRFx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIilcbiAgICAuYnV0dG9uKFwiXHUyNzBGIFx1MDQxNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQ1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIHtcbiAgICAgICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBob3JzZXMgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIGhvcnNlcyA9IFtdO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKSA/PyBob3JzZXNbMF07XG4gICAgICAgICAgaWYgKCFoKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENENiBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIG5hbWVIb3JzZShwbGF5ZXIsIGgpO1xuICAgICAgICB9IGVsc2UgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDEpIHtcbiAgICAgICAgICBvcGVuQWNoaWV2ZW1lbnRzTWVudShwbGF5ZXIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbi8vIC0tLS0gVmVsdHJhcCAoYmxhbmtldCkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiBlcXVpcFZlbHRyYXAocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbUlkOiBzdHJpbmcsIGNvbnN1bWU6ICgpID0+IHZvaWQpOiBib29sZWFuIHtcbiAgY29uc3QgaWR4ID0gUy52ZWx0cmFwSW5kZXgoaXRlbUlkKTtcbiAgaWYgKGlkeCA8PSAwKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURERTMgXHUwNDIxXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMuXCIpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy52ZWx0cmFwLCBpZHgpO1xuICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICBjb25zdW1lKCk7XG4gIHRyeSB7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURERTMgXHUwNDEyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNGIFx1MDQzRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0MiBcdTA0M0RcdTA0MzAgJHtTLmVudGl0eU5hbWUoaCl9LmApO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuLy8gLS0tLSBTYWRkbGUgYmFncyAoMjcgc2xvdHMpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuaW50ZXJmYWNlIEJhZ0l0ZW0ge1xuICBpZDogc3RyaW5nO1xuICBuOiBudW1iZXI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWdzT2YoaDogYW55KTogQmFnSXRlbVtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgcmV0dXJuIGFyci5maWx0ZXIoKGUpID0+IGUgJiYgdHlwZW9mIGUuaWQgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIGUubiA9PT0gXCJudW1iZXJcIikuc2xpY2UoMCwgMjcpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZUJhZ3MoaDogYW55LCBsaXN0OiBCYWdJdGVtW10pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncywgbGlzdC5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgwLCAyNykpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5CYWdzTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGxpc3QgPSBiYWdzT2YoaCk7XG4gIGNvbnN0IGhhc1BhY2sgPSAoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpbnY6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgIHJldHVybiBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQgPT09IFwiaHM6c2FkZGxlX3BhY2tcIjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH0pKCk7XG4gIGlmICghaGFzUGFjayAmJiBsaXN0Lmxlbmd0aCA9PT0gMCkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0QyAyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNBLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKGBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiAke1MuZW50aXR5TmFtZShoKX1gKVxuICAgIC5ib2R5KGBcdTAwQTc3XHUwNDIxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzN1x1MDQzMFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzRTogXHUwMEE3ZSR7bGlzdC5sZW5ndGh9LzI3XFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDM3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQ0My5gKTtcbiAgZm9yIChjb25zdCBiIG9mIGxpc3QpIGZvcm0uYnV0dG9uKGBcdTA0MTdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEM6ICR7aXRlbVJ1KGIuaWQpfSB4JHtiLm59YCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjdXIgPSBiYWdzT2YoaCk7XG4gICAgICAgIGlmIChzZWwgPCBsaXN0Lmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGVudHJ5ID0gY3VyW3NlbF07XG4gICAgICAgICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBpZiAoIWludikgcmV0dXJuO1xuICAgICAgICAgIGludi5hZGRJdGVtKG5ldyBJdGVtU3RhY2soZW50cnkuaWQsIGVudHJ5Lm4pKTtcbiAgICAgICAgICBjdXIuc3BsaWNlKHNlbCwgMSk7XG4gICAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IGxpc3QubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaW52ID0gaGVsZENvbnRhaW5lcihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKCFoZWxkKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoaGVsZC5tYXhBbW91bnQgPD0gMSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDEyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDJcdTA0M0VcdTA0MzIgKFx1MDQzRFx1MDQzNSBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIgXHUwNDM4IFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RSkuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBleGlzdGluZyA9IGN1ci5maW5kKChlKSA9PiBlLmlkID09PSBoZWxkLnR5cGVJZCAmJiBlLm4gPCA2NCk7XG4gICAgICAgICAgbGV0IHB1dCA9IGhlbGQuYW1vdW50O1xuICAgICAgICAgIGlmIChleGlzdGluZykge1xuICAgICAgICAgICAgY29uc3Qgc3BhY2UgPSA2NCAtIGV4aXN0aW5nLm47XG4gICAgICAgICAgICBjb25zdCBtb3ZlID0gTWF0aC5taW4oc3BhY2UsIHB1dCk7XG4gICAgICAgICAgICBleGlzdGluZy5uICs9IG1vdmU7XG4gICAgICAgICAgICBwdXQgLT0gbW92ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHB1dCA+IDApIHtcbiAgICAgICAgICAgIGlmIChjdXIubGVuZ3RoID49IDI3KSB7XG4gICAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NEIgKDI3IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMikuXCIpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjdXIucHVzaCh7IGlkOiBoZWxkLnR5cGVJZCwgbjogcHV0IH0pO1xuICAgICAgICAgICAgcHV0ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgICBpbnYuc2V0SXRlbShpZHgsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuLy8gLS0tLSBDYXJnbyBjYXJ0IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5DYXJ0TWVudShwbGF5ZXI6IGFueSwgY2FydDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGNvbXA6IGFueSA9IGNhcnQuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKSA/PyBjYXJ0LmdldENvbXBvbmVudChcImludmVudG9yeVwiKTtcbiAgY29uc3QgYyA9IGNvbXA/LmNvbnRhaW5lcjtcbiAgaWYgKCFjKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDIzIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDQzXHUwNDNBXHUwNDMwLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgdG90YWxzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQpIHRvdGFsc1tpdC50eXBlSWRdID0gKHRvdGFsc1tpdC50eXBlSWRdID8/IDApICsgaXQuYW1vdW50O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGNvbnN0IGlkcyA9IE9iamVjdC5rZXlzKHRvdGFscykuc2xpY2UoMCwgMjApO1xuICBjb25zdCBib2R5VGV4dCA9XG4gICAgYFx1MDBBNzdcdTA0MTNcdTA0NDBcdTA0NDNcdTA0Mzc6IFx1MDBBN2Uke09iamVjdC5rZXlzKHRvdGFscykubGVuZ3RofSBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3LCBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UgXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyOiBcdTAwQTdlJHtjLmVtcHR5U2xvdHNDb3VudCA/PyBcIj9cIn0vNTRcXG5gICtcbiAgICBcIlx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzggXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0NDMuIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzUgXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDQzXHUwNDQyIFx1MDQzNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0QyAyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0MFx1MDQzMC5cIjtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVERURFIFx1MDQxM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzBcIikuYm9keShib2R5VGV4dCk7XG4gIGZvciAoY29uc3QgaWQgb2YgaWRzKSBmb3JtLmJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShpZCl9IHgke3RvdGFsc1tpZF19YCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgaWRzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGlkID0gaWRzW3NlbF07XG4gICAgICAgICAgbGV0IGxlZnQgPSA2NDtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZSAmJiBsZWZ0ID4gMDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgICAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSBpZCkgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgICAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZWZ0IC09IHRha2U7XG4gICAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgICBpZiAoaW52KSBpbnYuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGlkLCB0YWtlKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gaWRzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICAgIGlmICghaGVsZCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGhlbGQubWF4QW1vdW50IDw9IDEpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0NDMgXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3Qgc3RhY2sgPSBuZXcgSXRlbVN0YWNrKGhlbGQudHlwZUlkLCBoZWxkLmFtb3VudCk7XG4gICAgICAgICAgY29uc3QgbGVmdG92ZXIgPSBjLmFkZEl0ZW0oc3RhY2spO1xuICAgICAgICAgIGlmIChsZWZ0b3Zlcikge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzNSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCB7IHN5c3RlbSwgd29ybGQgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IgfSBmcm9tIFwiLi9kaWFnXCI7XG5cbi8vIHYxLjYgcGVnYXN1cyBmbGlnaHQ6IHRha2VvZmYgd2l0aCB0aGUgU2t5IFJlaW5zLCBzdGVlcmluZyB3aXRoIGxvb2sgYW5kXG4vLyBtb3ZlbWVudCBpbnB1dCwgYWlyIHN0YW1pbmEsIGhlaWdodCBsaW1pdCBhbmQgYSBzYWZlIGZvcmNlZCBkZXNjZW50LlxuXG5jb25zdCBtb3VudHMgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuY29uc3QgSE9WRVJfTUFYID0gMjQ7XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzRmx5aW5nKGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0KSA9PT0gdHJ1ZTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIGVuZEZsaWdodChoOiBhbnksIHBsYXllcj86IGFueSwgbXNnPzogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmx5QmFzZSwgdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiZmxpZ2h0LmVuZFwiLCBlKTtcbiAgfVxuICBpZiAocGxheWVyKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIGlmIChtc2cpIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKG1zZyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvZ2dsZUZsaWdodChwbGF5ZXI6IGFueSwgaDogYW55KTogYm9vbGVhbiB7XG4gIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQkQgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQxRFx1MDQzNVx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NENcdTA0NEYgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBpZiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZ2xpZGVcIikge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNVx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NENcdTA0NEYgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0M0ZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzAuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAoIVMuaXNUYW1lZChoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0MzRcdTA0M0VcdTA0M0JcdTA0MzZcdTA0MzVcdTA0M0QgXHUwNDMxXHUwNDRCXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRCBcdTA0MzggXHUwNDM3XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMyLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgaWYgKGlzRmx5aW5nKGgpKSB7XG4gICAgZW5kRmxpZ2h0KGgsIHBsYXllciwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxIFx1MDQzRlx1MDQzQlx1MDQzMFx1MDQzMlx1MDQzRFx1MDQzRSBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQ0RS5cIik7XG4gICAgbW91bnRzLmRlbGV0ZShwbGF5ZXIuaWQpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLmZseVN0LCAxMDApO1xuICBpZiAoc3QgPCAxNSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxQ1x1MDQzMFx1MDQzQlx1MDQzRSBcdTA0NDFcdTA0MzhcdTA0M0IgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQsIHRydWUpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCBNYXRoLmZsb29yKGgubG9jYXRpb24ueSkpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIG1vdW50cy5zZXQocGxheWVyLmlkLCBoLmlkKTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNzUsIHo6IDAgfSk7XG4gICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAyNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MTJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIhIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCwgXHUwNDNBXHUwNDQzXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QywgXHUwNDM4IFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0NTFcdTA0MzQuIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0Q1x1MDQ0RiBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEVcdTA0NDIgXHUwNDNEXHUwNDMwIFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQ0RS5cIik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImZsaWdodC50YWtlb2ZmXCIsIGUpO1xuICAgIGVuZEZsaWdodChoLCBwbGF5ZXIsIFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrRmxpZ2h0KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IGg6IGFueTtcbiAgICB0cnkge1xuICAgICAgaCA9IG1vdW50T2YocCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBoID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCB0cmFja2VkID0gbW91bnRzLmdldChwLmlkKTtcbiAgICBpZiAodHJhY2tlZCkge1xuICAgICAgaWYgKCFoIHx8IGguaWQgIT09IHRyYWNrZWQgfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICAvLyBSaWRlciBsYW5kZWQgb3IgZGlzbW91bnRlZCBtaWQtYWlyOiBzdG9wIHRoZSBmbGlnaHQgbW9kZS5cbiAgICAgICAgbGV0IG9sZDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG9sZCA9IHdvcmxkLmdldEVudGl0eSh0cmFja2VkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgb2xkID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvbGQgJiYgaXNGbHlpbmcob2xkKSkgZW5kRmxpZ2h0KG9sZCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0OFx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG5cbiAgICBsZXQgc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5mbHlTdCwgMTAwKSkpO1xuICAgIGlmICghaXNGbHlpbmcoaCkpIHtcbiAgICAgIC8vIFN0YW1pbmEgcmVjb3ZlcnMgd2hpbGUgcmlkaW5nIG9uIHRoZSBncm91bmQuXG4gICAgICBpZiAoc3QgPCAxMDApIFMuc2V0TnVtKGgsIFMuSy5mbHlTdCwgTWF0aC5taW4oMTAwLCBzdCArIDAuNikpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZ2xpZGVcIikge1xuICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0M0FcdTA0NDBcdTA0MzBcdTA0NDlcdTA0NTFcdTA0M0QuXCIpO1xuICAgICAgbW91bnRzLmRlbGV0ZShwLmlkKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgYmFzZSA9IFMuZ2V0TnVtKGgsIFMuSy5mbHlCYXNlLCBNYXRoLmZsb29yKGxvYy55KSk7XG4gICAgICBjb25zdCBtYXhZID0gTWF0aC5taW4oYmFzZSArIEhPVkVSX01BWCwgMzAwKTtcblxuICAgICAgbGV0IGZ3ZCA9IDA7XG4gICAgICBsZXQgc3RyYWZlID0gMDtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IG12ID0gKHAgYXMgYW55KS5pbnB1dEluZm8/LmdldE1vdmVtZW50VmVjdG9yPy4oKTtcbiAgICAgICAgaWYgKG12KSB7XG4gICAgICAgICAgZndkID0gTWF0aC5tYXgoLTEsIE1hdGgubWluKDEsIE51bWJlcihtdi55KSB8fCAwKSk7XG4gICAgICAgICAgc3RyYWZlID0gTWF0aC5tYXgoLTEsIE1hdGgubWluKDEsIE51bWJlcihtdi54KSB8fCAwKSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpbnB1dCBtYXkgYmUgdW5hdmFpbGFibGUgb24gc29tZSBob3N0c1xuICAgICAgfVxuICAgICAgY29uc3QgZGlyID0gcC5nZXRWaWV3RGlyZWN0aW9uKCk7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLnNxcnQoZGlyLnggKiBkaXIueCArIGRpci56ICogZGlyLnopIHx8IDE7XG4gICAgICBjb25zdCBmeCA9IGRpci54IC8gbGVuO1xuICAgICAgY29uc3QgZnogPSBkaXIueiAvIGxlbjtcbiAgICAgIGNvbnN0IHJ4ID0gLWZ6O1xuICAgICAgY29uc3QgcnogPSBmeDtcblxuICAgICAgY29uc3Qgc3BlZWQgPSAwLjY7XG4gICAgICBsZXQgdnggPSBmeCAqIGZ3ZCAqIHNwZWVkICsgcnggKiBzdHJhZmUgKiBzcGVlZCAqIDAuNztcbiAgICAgIGxldCB2eiA9IGZ6ICogZndkICogc3BlZWQgKyByeiAqIHN0cmFmZSAqIHNwZWVkICogMC43O1xuICAgICAgbGV0IGNsaW1iID0gZndkICE9PSAwID8gZGlyLnkgKiBNYXRoLmFicyhmd2QpICogMC40NSA6IGRpci55ICogMC4xMjtcbiAgICAgIGlmIChzdCA8PSAwKSB7XG4gICAgICAgIC8vIE5vIHN0YW1pbmE6IHNsb3cgZm9yY2VkIGRlc2NlbnQsIHN0ZWVyaW5nIGlzIHdlYWsuXG4gICAgICAgIHZ4ID0gZnggKiBmd2QgKiAwLjE4O1xuICAgICAgICB2eiA9IGZ6ICogZndkICogMC4xODtcbiAgICAgICAgY2xpbWIgPSAtMC40O1xuICAgICAgfVxuICAgICAgaWYgKGxvYy55ID49IG1heFkpIGNsaW1iID0gTWF0aC5taW4oY2xpbWIsIC0wLjEpO1xuICAgICAgaWYgKGxvYy55IDw9IGJhc2UgLSA0MCAmJiBjbGltYiA8IDApIGNsaW1iID0gMDtcblxuICAgICAgY29uc3QgY3VyID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgaC5hcHBseUltcHVsc2Uoe1xuICAgICAgICB4OiBNYXRoLm1heCgtMC44LCBNYXRoLm1pbigwLjgsIHZ4IC0gY3VyLngpKSxcbiAgICAgICAgeTogTWF0aC5tYXgoLTAuNiwgTWF0aC5taW4oMC42LCBjbGltYiAtIGN1ci55KSksXG4gICAgICAgIHo6IE1hdGgubWF4KC0wLjgsIE1hdGgubWluKDAuOCwgdnogLSBjdXIueikpLFxuICAgICAgfSk7XG4gICAgICBwLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuXG4gICAgICBpZiAoc3QgPiAwKSB7XG4gICAgICAgIHN0ID0gTWF0aC5tYXgoMCwgc3QgLSAwLjI1KTtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLmZseVN0LCBzdCk7XG4gICAgICB9XG5cbiAgICAgIGxldCBvbkdyb3VuZCA9IGZhbHNlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgb25Hcm91bmQgPSAoaCBhcyBhbnkpLmlzT25Hcm91bmQgPT09IHRydWU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmIChvbkdyb3VuZCAmJiBzdCA8PSAwKSB7XG4gICAgICAgIGVuZEZsaWdodChoLCBwLCBcIlx1RDgzRVx1REVCRCBcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDEgXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCIFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYuIFx1MDQxRVx1MDQ0Mlx1MDQzNFx1MDQzRVx1MDQ0NVx1MDQzRFx1MDQzOCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDJcdTA0NEMuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChvbkdyb3VuZCAmJiBNYXRoLmFicyhjbGltYikgPCAwLjA1ICYmIGJhc2UgLSBsb2MueSA+IDEgJiYgZndkID09PSAwKSB7XG4gICAgICAgIGVuZEZsaWdodChoLCBwLCBcIlx1RDgzRVx1REVCRCBcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDM1XHUwNDNDXHUwNDNCXHUwNDM4XHUwNDNCXHUwNDQxXHUwNDRGLlwiKTtcbiAgICAgICAgbW91bnRzLmRlbGV0ZShwLmlkKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGFsdCA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQobG9jLnkgLSBiYXNlKSk7XG4gICAgICBjb25zdCB3YXJuID0gc3QgPD0gMCA/IFwiIFx1MDBBN2NcdTI2QTAgXHUwNDIzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCIFx1MjAxNCBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEZcIiA6IGxvYy55ID49IG1heFkgPyBcIiBcdTAwQTdlXHUyMUU3IFx1MDQxRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzNVx1MDQzQiBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0NDJcdTA0NEJcIiA6IFwiXCI7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1REVCRCBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDIgICR7Uy5iYXIoc3QsIDEwMCwgOCl9ICR7TWF0aC5yb3VuZChzdCl9JSAgXHUwMEE3N1x1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQzMDogXHUwMEE3ZiR7YWx0fSBcdTA0M0Mke3dhcm59YCk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgbG9nRXJyb3IoXCJmbGlnaHQudGlja1wiLCBlKTtcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZsaWdodFN0YW1pbmEoaDogYW55KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmZseVN0LCAxMDApKTtcbn1cbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuXG4vLyBEaWFnbm9zdGljczogZXZlcnkgY2F1Z2h0IGVycm9yIGlzIGNvdW50ZWQgYW5kIHdyaXR0ZW4gdG8gdGhlIGNvbnRlbnQgbG9nLlxuLy8gVGhlIGxhc3QgZXJyb3JzIGNhbiBiZSBzaG93biB0byBhIHBsYXllciB3aXRoIC9zY3JpcHRldmVudCBoczpkaWFnLlxuXG5jb25zdCBNQVhfUkVDRU5UID0gNDA7XG5jb25zdCByZWNlbnQ6IHN0cmluZ1tdID0gW107XG5jb25zdCBjb3VudHMgPSBuZXcgTWFwPHN0cmluZywgeyBuOiBudW1iZXI7IGxhc3Q6IG51bWJlciB9PigpO1xubGV0IHRvdGFsID0gMDtcblxuZXhwb3J0IGZ1bmN0aW9uIGxvZ0Vycm9yKGNvbnRleHQ6IHN0cmluZywgZXJyOiB1bmtub3duKTogdm9pZCB7XG4gIHRvdGFsKys7XG4gIGxldCBtc2c6IHN0cmluZztcbiAgaWYgKGVyciBpbnN0YW5jZW9mIEVycm9yKSBtc2cgPSBgJHtlcnIubmFtZX06ICR7ZXJyLm1lc3NhZ2V9YDtcbiAgZWxzZSB7XG4gICAgdHJ5IHtcbiAgICAgIG1zZyA9IHR5cGVvZiBlcnIgPT09IFwic3RyaW5nXCIgPyBlcnIgOiBKU09OLnN0cmluZ2lmeShlcnIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbXNnID0gU3RyaW5nKGVycik7XG4gICAgfVxuICB9XG4gIGlmICghbXNnKSBtc2cgPSBcInVua25vd24gZXJyb3JcIjtcbiAgY29uc3Qga2V5ID0gYCR7Y29udGV4dH18JHttc2d9YDtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgcmVjID0gY291bnRzLmdldChrZXkpID8/IHsgbjogMCwgbGFzdDogMCB9O1xuICByZWMubisrO1xuICBjb3VudHMuc2V0KGtleSwgcmVjKTtcbiAgLy8gTG9nIHRoZSBmaXJzdCAzIGhpdHMgYW5kIHRoZW4gYXQgbW9zdCBvbmUgZXZlcnkgMzAgc2Vjb25kcyBwZXIgdW5pcXVlIGVycm9yLlxuICBpZiAocmVjLm4gPD0gMyB8fCBub3cgLSByZWMubGFzdCA+IDMwMDAwKSB7XG4gICAgcmVjLmxhc3QgPSBub3c7XG4gICAgY29uc3QgbGluZSA9IGBbJHtuZXcgRGF0ZShub3cpLnRvSVNPU3RyaW5nKCl9XSAke2NvbnRleHR9OiAke21zZ31gO1xuICAgIHJlY2VudC5wdXNoKGxpbmUpO1xuICAgIGlmIChyZWNlbnQubGVuZ3RoID4gTUFYX1JFQ0VOVCkgcmVjZW50LnNoaWZ0KCk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGMgPSAoZ2xvYmFsVGhpcyBhcyBhbnkpLmNvbnNvbGU7XG4gICAgICBpZiAoYyAmJiB0eXBlb2YgYy53YXJuID09PSBcImZ1bmN0aW9uXCIpIGMud2FybihgW2hzOmRpYWddICR7bGluZX1gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNvbnNvbGUgaXMgbm90IGF2YWlsYWJsZSBvbiBzb21lIGhvc3RzXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlcnJvclRvdGFsKCk6IG51bWJlciB7XG4gIHJldHVybiB0b3RhbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY2VudEVycm9ycyhsaW1pdCA9IDEwKTogc3RyaW5nW10ge1xuICByZXR1cm4gcmVjZW50LnNsaWNlKC1saW1pdCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZW5kRGlhZyhwbGF5ZXI6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxpbmVzID0gcmVjZW50RXJyb3JzKDEwKTtcbiAgICBpZiAobGluZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICBwbGF5ZXIuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbaHM6ZGlhZ10gXHUwMEE3clx1MDQxRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzRVx1MDQzQSBcdTA0M0RcdTA0MzVcdTA0NDIuIFx1MDQxMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzRSBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDVcdTA0MzJcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0U6ICR7dG90YWx9LmApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBwbGF5ZXIuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbaHM6ZGlhZ10gXHUwMEE3clx1MDQxRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0M0VcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggKFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzRSBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDVcdTA0MzJcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0U6ICR7dG90YWx9KTpcXG5cdTAwQTc3JHtsaW5lcy5qb2luKFwiXFxuXHUwMEE3N1wiKX1gKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwic2VuZERpYWdcIiwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhZmVIYW5kbGVyPEU+KGNvbnRleHQ6IHN0cmluZywgaGFuZGxlcjogKGV2OiBFKSA9PiB2b2lkKTogKGV2OiBFKSA9PiB2b2lkIHtcbiAgcmV0dXJuIChldjogRSkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBoYW5kbGVyKGV2KTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihjb250ZXh0LCBlKTtcbiAgICB9XG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYWZlVGljayhjb250ZXh0OiBzdHJpbmcsIGZuOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZm4oKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKGNvbnRleHQsIGUpO1xuICB9XG59XG5cbmV4cG9ydCB7IHdvcmxkIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IHF1ZXN0RXZlbnQsIHRpY2tRdWVzdHMgfSBmcm9tIFwiLi9xdWVzdHNcIjtcbmltcG9ydCB7IHRpY2tTdHJ1Y3R1cmVzIH0gZnJvbSBcIi4vc3RydWN0dXJlc1wiO1xuaW1wb3J0IHsgdGlja0Nyb3BzIH0gZnJvbSBcIi4vd29ybGRcIjtcbmltcG9ydCB7IHN5bmNIb3JzZVZpc3VhbHMgfSBmcm9tIFwiLi9leHRyYXNcIjtcbmltcG9ydCB7IHJlY29yZFJpZGUsIHJlY29yZFRhbWVkQnJlZWQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yLCBzYWZlVGljayB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7IGNhY2hlZEZpbmQsIGluaXRXZWF0aGVyLCBwYW5pYywgdGlja0JlaGF2aW9yLCB3ZWF0aGVyT2YsIHN0cmFuZ2VyV2FyblRpY2sgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuaW1wb3J0IHsgdGlja0ZsaWdodCB9IGZyb20gXCIuL2ZsaWdodFwiO1xuXG5jb25zdCBHQUlUX0RSQUlOID0gWzAsIDAuNSwgMC45LCAxLjVdO1xuXG5mdW5jdGlvbiBtb3VudE9mKHA6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgciA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKTtcbiAgICByZXR1cm4gciAmJiByLmVudGl0eVJpZGluZ09uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5lYXJieUhvcnNlcyhkaW06IGFueSwgbG9jOiBhbnksIGRpc3Q6IG51bWJlcik6IGFueVtdIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IGRpc3QsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIGlzTmlnaHQoKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9ICh3b3JsZCBhcyBhbnkpLmdldFRpbWVPZkRheSA/IHdvcmxkLmdldFRpbWVPZkRheSgpIDogMDtcbiAgICByZXR1cm4gdCA+IDEzMDAwICYmIHQgPCAyMzAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRvcFNvbGlkKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgZm9yIChsZXQgZHkgPSAxNDsgZHkgPj0gLTE0OyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkgKyBkeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgaWYgKGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGF2YVwiKSByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNodW5rIG1heSBub3QgYmUgbG9hZGVkXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLmZsb29yKHkpO1xufVxuXG5mdW5jdGlvbiBhcHBseUhvcnNlRWZmZWN0cyhoOiBhbnksIGdhaXQ6IG51bWJlciwgc3RhbWluYTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzcGVlZFwiKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoc3RhbWluYSA8PSAwIHx8IGdhaXQgPD0gMCkge1xuICAgIGlmIChzdGFtaW5hIDw9IDApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGFtcCA9IE1hdGgubWluKDMsIGdhaXQgLSAxICsgKHNob2UgJiYgc2hvZS5hbXAgPj0gMiA/IDEgOiAwKSk7XG4gIHRyeSB7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IGFtcCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHRyZWFkUGVya3MoaDogYW55LCByaWRlcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGlmICghYnIpIHJldHVybjtcbiAgY29uc3QgZGltID0gaC5kaW1lbnNpb247XG4gIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gIHRyeSB7XG4gICAgc3dpdGNoIChici5wZXJrKSB7XG4gICAgICBjYXNlIFwiaGVhbF9yaWRlclwiOlxuICAgICAgICBpZiAocmlkZXIpIHJpZGVyLmFkZEVmZmVjdChcInJlZ2VuZXJhdGlvblwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMTUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcImdsaWRlXCI6XG4gICAgICAgIGlmIChyaWRlcikge1xuICAgICAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMikgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZmlyZVwiOiB7XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCBsb2MpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGJlbG93ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCksIHk6IE1hdGguZmxvb3IobG9jLnkgLSAwLjUpLCB6OiBNYXRoLmZsb29yKGxvYy56KSB9KTtcbiAgICAgICAgICBpZiAoYmVsb3cgJiYgKGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bGF2YVwiIHx8IGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Zmxvd2luZ19sYXZhXCIpKSB7XG4gICAgICAgICAgICBjb25zdCB2ID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGxvYy54ICsgdi54ICogMC4wNSwgeTogbG9jLnkgKyAwLjEyLCB6OiBsb2MueiArIHYueiAqIDAuMDUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJuaWdodFwiOlxuICAgICAgICBpZiAoaXNOaWdodCgpKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJzaGltbWVyXCI6XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYXBwbHlTYWRkbGVBbmRMYW1wKGg6IGFueSwgcmlkZXI6IGFueSwgYnI6IGFueSk6IHZvaWQge1xuICBpZiAoYnIgJiYgYnIubXl0aGljYWwpIHF1ZXN0RXZlbnQocmlkZXIsIFwibXl0aGljXCIpO1xuICB0cnkge1xuICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IHNhZGRsZUlkOiBzdHJpbmcgfCB1bmRlZmluZWQgPSBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQ7XG4gICAgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9yYWNlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBlbHNlIGlmIChzYWRkbGVJZCA9PT0gXCJoczpzYWRkbGVfYmF0dGxlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCkgPT09IHRydWUpIHtcbiAgICBjb25zdCBuaWdodCA9IGlzTmlnaHQoKTtcbiAgICBpZiAobmlnaHQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJpZGVyLmFkZEVmZmVjdChcIm5pZ2h0X3Zpc2lvblwiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS45LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tSaWRlcnMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICBsZXQgZ2FpdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSkpO1xuICAgIGxldCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICAgIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpLmlkO1xuICAgIGNvbnN0IG1vdmluZyA9IFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4wODtcbiAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIGlmIChtb3ZpbmcgJiYgZ2FpdCA+IDApIHtcbiAgICAgIGxldCBkcmFpbiA9IEdBSVRfRFJBSU5bZ2FpdF07XG4gICAgICBpZiAodHJhaXQgPT09IFwiZmFzdFwiKSBkcmFpbiAqPSAxLjI7XG4gICAgICBpZiAodHJhaXQgPT09IFwiY2FsbVwiKSBkcmFpbiAqPSAwLjk7XG4gICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJ0b2x0XCIgJiYgZ2FpdCA9PT0gMSkgZHJhaW4gKj0gMC42O1xuICAgICAgc3QgLT0gZHJhaW47XG4gICAgfSBlbHNlIHtcbiAgICAgIGxldCByZWdlbiA9IDEuNiAqIChiciAmJiBici5wZXJrID09PSBcIm1vdW50YWluXCIgPyAxLjIgOiAxKTtcbiAgICAgIGlmICh3ZWF0aGVyT2YoaC5kaW1lbnNpb24pICE9PSBcImNsZWFyXCIpIHJlZ2VuICo9IDAuNjU7XG4gICAgICBzdCArPSByZWdlbjtcbiAgICB9XG4gICAgc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0KSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIHN0KTtcbiAgICBpZiAoc3QgPD0gMCkgZ2FpdCA9IDA7XG4gICAgYXBwbHlIb3JzZUVmZmVjdHMoaCwgZ2FpdCwgc3QpO1xuICAgIHRyZWFkUGVya3MoaCwgcCk7XG4gICAgYXBwbHlTYWRkbGVBbmRMYW1wKGgsIHAsIGJyKTtcbiAgICAvLyBUYW1lZCBob3JzZXMgb2JleSBvbmx5IHRoZWlyIG93bmVyOyBhIHN0cmFuZ2VyIGdldHMgbm8gcmVhbCBzcGVlZC5cbiAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKFMuaXNUYW1lZChoKSAmJiBvd25lcklkICYmIG93bmVySWQgIT09IHAuaWQpIHtcbiAgICAgIGlmIChzdHJhbmdlcldhcm5UaWNrKGguaWQpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQ3XHUwNDQzXHUwNDM2XHUwNDNFXHUwNDMzXHUwNDNFOiBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzNFx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzhcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAuYCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDIwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChTLmlzVGFtZWQoaCkgJiYgb3duZXJJZCA9PT0gcC5pZCAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHJlY29yZFJpZGUocCwgYnIpO1xuICAgIHJlY29yZFRhbWVkQnJlZWQocCwgYnI/LmlkKTtcbiAgICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICAgIC8vIEFybW9yIGVuY2hhbnRtZW50cyBoZWxwIHRoZSByaWRlci5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgbGlzdCA9IHJhdyA/IEpTT04ucGFyc2UocmF3KSA6IFtdO1xuICAgICAgaWYgKEFycmF5LmlzQXJyYXkobGlzdCkpIHtcbiAgICAgICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgICAgICBpZiAoZS5pZCA9PT0gXCJwcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJwcm9qZWN0aWxlX3Byb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcImJsYXN0X3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDQwLCB7IGFtcGxpZmllcjogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgTnVtYmVyKGUubHZsKSAtIDEpKSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZpcmVfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmZWF0aGVyX2ZhbGxpbmdcIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMEUgJHtTLkdBSVRfTkFNRVNbZ2FpdF19ICBcdTAwQTdmJHtTLmJhcihzdCwgMTAwLCA4KX0gXHUwMEE3N1x1MDQxMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q2ApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tMYXNzbygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgY29uc3QgcGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IHAgPSBwaWQgPyB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocGwpID0+IHBsLmlkID09PSBwaWQpIDogdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIHAubG9jYXRpb24ueDtcbiAgICAgICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBwLmxvY2F0aW9uLno7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICBpZiAoZGlzdCA+IDIyKSB7XG4gICAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkaXN0ID4gMi4yKSB7XG4gICAgICAgICAgZS50ZWxlcG9ydCh7IHg6IHAubG9jYXRpb24ueCArIChkeCAvIGRpc3QpICogMS44LCB5OiBwLmxvY2F0aW9uLnksIHo6IHAubG9jYXRpb24ueiArIChkeiAvIGRpc3QpICogMS44IH0pO1xuICAgICAgICAgIGUuY2xlYXJWZWxvY2l0eSgpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tEb3duZWQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfZG93bmVkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgY29uc3QgdW50aWwgPSBTLmdldE51bShoLCBTLksuZG93bmVkLCAwKTtcbiAgICAgIGlmIChEYXRlLm5vdygpID4gdW50aWwpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19kb3duZWRcIik7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQpID09PSB0cnVlKSB7XG4gICAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgICBjb25zdCBvcmlnID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgemggPSBkaW0uc3Bhd25FbnRpdHkoXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsIGxvYyk7XG4gICAgICAgICAgICBpZiAob3JpZykgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnLCBvcmlnKTtcbiAgICAgICAgICAgIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgZmFsc2UpO1xuICAgICAgICAgICAgUy5zZXROdW0oemgsIFMuSy50cnVzdCwgdHJ1c3QpO1xuICAgICAgICAgICAgaWYgKG5hbWVUYWcpIHpoLm5hbWVUYWcgPSBuYW1lVGFnO1xuICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgICAgIGRpbS5wbGF5U291bmQoXCJtb2Iuem9tYmllLmluZmVjdFwiLCBsb2MpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgY29uc3QgbGVmdCA9IE1hdGguY2VpbCgodW50aWwgLSBEYXRlLm5vdygpKSAvIDEwMDApO1xuICAgICAgICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgICAgICAgaWYgKHAuZGltZW5zaW9uLmlkICE9PSBoLmRpbWVuc2lvbi5pZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZHggPSBwLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSBwLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMTAwKSBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MkI1MCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke2xlZnR9IFx1MDQ0MS4gXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4IWApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tab21iaWVzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgbGV0IG1vYnM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIG1vYnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wibW9uc3RlclwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBsZXQgaGFuZGxlZCA9IDA7XG4gICAgZm9yIChjb25zdCB6IG9mIG1vYnMpIHtcbiAgICAgIGlmICghUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoei50eXBlSWQpKSBjb250aW51ZTtcbiAgICAgIGlmIChoYW5kbGVkKysgPj0gOCkgYnJlYWs7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNDUpIGNvbnRpbnVlO1xuICAgICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB6LmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOSwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFwcGx5RGFtYWdlKDIsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiB6IH0pO1xuICAgICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJmaXJlXCIpIGNvbnRpbnVlO1xuICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzY2FuQmxvY2soZGltOiBhbnksIGxvYzogYW55LCBpZHM6IHN0cmluZ1tdLCByYWRpdXM6IG51bWJlcik6IGJvb2xlYW4ge1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBmb3IgKGxldCBkeSA9IDA7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCArIGR4KSwgeTogTWF0aC5mbG9vcihsb2MueSArIGR5KSwgejogTWF0aC5mbG9vcihsb2MueiArIGR6KSB9KTtcbiAgICAgICAgICBpZiAoYiAmJiBpZHMuaW5jbHVkZXMoYi50eXBlSWQpKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiB0aWNrQ2FyZSgpOiB2b2lkIHtcbiAgY29uc3QgZG9uZSA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgaG9yc2VzID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgMzYpO1xuICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgIGlmIChTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICAvLyBQcm9jZXNzIGV2ZXJ5IGhvcnNlIG9uY2UsIGV2ZW4gd2hlbiBzZXZlcmFsIHBsYXllcnMgc3RhbmQgbmVhcmJ5LlxuICAgICAgaWYgKGRvbmUuaGFzKGguaWQpKSBjb250aW51ZTtcbiAgICAgIGRvbmUuYWRkKGguaWQpO1xuICAgICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICAgIHN5bmNIb3JzZVZpc3VhbHMoaCk7XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgLy8gRW5jaGFudGVkIGhvcnNlIGFybW9yIGdpdmVzIHRoZSBob3JzZSBhIHNtYWxsIGJsZXNzaW5nLlxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmF3RW5jaCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgY29uc3QgZW5jaExpc3QgPSByYXdFbmNoID8gSlNPTi5wYXJzZShyYXdFbmNoKSA6IFtdO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShlbmNoTGlzdCkpIHtcbiAgICAgICAgICBmb3IgKGNvbnN0IGUgb2YgZW5jaExpc3QpIHtcbiAgICAgICAgICAgIGlmIChlLmlkID09PSBcInByb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcInByb2plY3RpbGVfcHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwiYmxhc3RfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCAxMjAsIHsgYW1wbGlmaWVyOiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBOdW1iZXIoZS5sdmwpIC0gMSkpLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmaXJlX3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmZWF0aGVyX2ZhbGxpbmdcIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIC8vIEhvbWUgc3RhYmxlOiBhIGhvcnNlIHdpdGggYSBob21lIHJldHVybnMgdG8gaXRzIGZlZWQgdHJvdWdoLlxuICAgICAgY29uc3QgaG9tZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoaG9tZSAmJiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICAgIGNvbnN0IGhwID0gaG9tZS5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgIGlmIChocC5sZW5ndGggPT09IDMgJiYgaHAuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgY29uc3QgZHggPSBocFswXSArIDAuNSAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IGhwWzJdICsgMC41IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgIGlmIChkID4gOSkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMS4yLCB5OiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMS4yIH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gdGhpcnN0IChjYWNoZWQgYmxvY2sgc2VhcmNoKVxuICAgICAgbGV0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gICAgICBjb25zdCBuZWFyV2F0ZXIgPSAhIWNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgMyk7XG4gICAgICBpZiAobmVhcldhdGVyKSB0aGlyc3QgPSBNYXRoLm1pbigxMDAsIHRoaXJzdCArIDI1KTtcbiAgICAgIGVsc2UgdGhpcnN0ID0gTWF0aC5tYXgoMCwgdGhpcnN0IC0gMik7XG4gICAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCB0aGlyc3QpO1xuICAgICAgaWYgKHRoaXJzdCA8IDIwKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gdHJvdWdoc1xuICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDMpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgICAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyAyKSk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyAxMCkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJzYWx0XCIsIFtcImhzOnNhbHRfbGlja1wiXSwgNCkpIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyA4KSk7XG4gICAgICB9XG4gICAgICAvLyB0ZXRoZXIgdG8gaGl0Y2hpbmcgcG9zdFxuICAgICAgY29uc3QgdGV0aGVyID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHRldGhlcikge1xuICAgICAgICBpZiAoUy5pc1JpZGRlbihoKSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgcGFydHMgPSB0ZXRoZXIuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgICAgICAgIGlmIChwYXJ0cy5sZW5ndGggPT09IDMgJiYgcGFydHMuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgICBjb25zdCBkeCA9IGgubG9jYXRpb24ueCAtIHBhcnRzWzBdO1xuICAgICAgICAgICAgY29uc3QgZHogPSBoLmxvY2F0aW9uLnogLSBwYXJ0c1syXTtcbiAgICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgICAgaWYgKGQgPiA2KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IHBhcnRzWzBdICsgKGR4IC8gZCkgKiAzLCB5OiBwYXJ0c1sxXSwgejogcGFydHNbMl0gKyAoZHogLyBkKSAqIDMgfSk7XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBGb2xsb3cgbW9kZSBpcyBoYW5kbGVkIGJ5IHRpY2tGb2xsb3cgKHRhZyBoc19mb2xsb3cpLCBvbmNlIHBlciBob3JzZS5cbiAgICAgIGlmICghYnIpIGNvbnRpbnVlO1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrQ2FydHMoKTogdm9pZCB7XG4gIC8vIEhvcnNlcyB0aGF0IHB1bGwgYSBjYXJ0IGFyZSB0YWdnZWQgaHNfcHVsbGluZywgc28gb25lIGxvb2t1cCBwZXJcbiAgLy8gZGltZW5zaW9uIHJlcGxhY2VzIHRoZSBvbGQgcGVyLXBsYXllciByYWRpdXMgc2NhbiBldmVyeSAyIHRpY2tzLlxuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgcHVsbGluZzogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgcHVsbGluZyA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX3B1bGxpbmdcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIHB1bGxpbmcpIHtcbiAgICAgIGNvbnN0IHB1bGxJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIXB1bGxJZCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgbGV0IGNhcnQ6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNhcnQgPSB3b3JsZC5nZXRFbnRpdHkocHVsbElkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBjYXJ0ID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFjYXJ0IHx8IGNhcnQuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19wdWxsaW5nXCIpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiLCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgICBjb25zdCBieCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAyLjY7XG4gICAgICAgIGNvbnN0IGJ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDIuNjtcbiAgICAgICAgY2FydC50ZWxlcG9ydCh7IHg6IGJ4LCB5OiBoLmxvY2F0aW9uLnksIHo6IGJ6IH0sIHsgcm90YXRpb246IHsgeDogMCwgeTogaC5nZXRSb3RhdGlvbigpLnkgfSB9KTtcbiAgICAgICAgaWYgKGNhcnQudHlwZUlkID09PSBcImhzOnBsb3dcIiAmJiBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMSkge1xuICAgICAgICAgIGZvciAobGV0IGsgPSAxOyBrIDw9IDI7IGsrKykge1xuICAgICAgICAgICAgY29uc3QgZnggPSBoLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGZ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIGs7XG4gICAgICAgICAgICBjb25zdCBicCA9IHsgeDogTWF0aC5mbG9vcihmeCksIHk6IE1hdGguZmxvb3IoaC5sb2NhdGlvbi55KSwgejogTWF0aC5mbG9vcihmeikgfTtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soYnApO1xuICAgICAgICAgICAgaWYgKGIgJiYgKGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpncmFzc19ibG9ja1wiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0XCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX3BhdGhcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6ZGlydF93aXRoX3Jvb3RzXCIpKSB7XG4gICAgICAgICAgICAgIGRpbS5zZXRCbG9ja1R5cGUoYnAsIFwibWluZWNyYWZ0OmZhcm1sYW5kXCIpO1xuICAgICAgICAgICAgICBjb25zdCBhYm92ZSA9IGRpbS5nZXRCbG9jayh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0pO1xuICAgICAgICAgICAgICBpZiAoYWJvdmUgJiYgYWJvdmUudHlwZUlkICE9PSBcIm1pbmVjcmFmdDphaXJcIikgZGltLnNldEJsb2NrVHlwZSh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0sIFwibWluZWNyYWZ0OmFpclwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJ5U3Bhd25IZXJkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjEyKSBjb250aW51ZTtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBleGlzdGluZyA9IG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDQ4KS5maWx0ZXIoKGgpID0+ICFTLmlzVGFtZWQoaCkpO1xuICAgIGlmIChleGlzdGluZy5sZW5ndGggPj0gMTApIGNvbnRpbnVlO1xuICAgIGNvbnN0IHBvb2wgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDIwICsgTWF0aC5yYW5kb20oKSAqIDEyO1xuICAgIGNvbnN0IHggPSBwLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHogPSBwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHAubG9jYXRpb24ueSArIDIsIHopO1xuICAgIGNvbnN0IGNvdW50ID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDMpO1xuICAgIGxldCBsZWFkZXJJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHg6IHggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1LCB5LCB6OiB6ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNSB9KTtcbiAgICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICAgICAgaWYgKGkgPT09IDApIHtcbiAgICAgICAgICBsZWFkZXJJZCA9IGUuaWQ7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGUubmFtZVRhZyA9IFwiXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXCI7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAobGVhZGVySWQpIHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgbGVhZGVySWQpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwic3Bhd25IZXJkXCIsIGUpO1xuICAgICAgfVxuICAgIH1cbiAgICAvLyBBIGZvYWwgc3RheXMgY2xvc2UgdG8gaXRzIG1vdGhlciBpbiB0aGUgaGVyZC5cbiAgICBpZiAobGVhZGVySWQgJiYgTWF0aC5yYW5kb20oKSA8IDAuNikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZm9hbCA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHgsIHksIHogfSk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZm9hbC50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIGxlYWRlcklkKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGxlYWRlcklkKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzcGF3bkZvYWxcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkh1cnQoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBoID0gZXYuaHVydEVudGl0eTtcbiAgaWYgKCFTLmlzSG9yc2VFbnRpdHkoaCkpIHJldHVybjtcbiAgUy5hc3NpZ25UcmFpdChoKTtcbiAgY29uc3QgZG1nID0gZXYuZGFtYWdlU291cmNlO1xuICBjb25zdCBhdHRhY2tlciA9IGRtZz8uZGFtYWdpbmdFbnRpdHk7XG4gIC8vIFNoeSBob3JzZXMgYm9sdCBhd2F5IGZyb20gd2hvZXZlciBodXJ0IHRoZW0uXG4gIGlmIChhdHRhY2tlciAmJiBTLnRyYWl0T2YoaCkuaWQgPT09IFwic2h5XCIgJiYgIVMuaXNUYW1lZChoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikgJiYgTWF0aC5yYW5kb20oKSA8IDAuNykge1xuICAgIHBhbmljKGgsIGF0dGFja2VyLmxvY2F0aW9uKTtcbiAgfVxuICBpZiAoYXR0YWNrZXIgJiYgYXR0YWNrZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIiAmJiBTLmlzVGFtZWQoaCkpIHtcbiAgICBjb25zdCBjdXIgPSBTLmJvbmRPZihoKTtcbiAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWF4KDAsIGN1ciAtIDAuNSkpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwID0gYXR0YWNrZXIgYXMgYW55O1xuICAgICAgaWYgKHAub25TY3JlZW5EaXNwbGF5ICYmIE1hdGguZmxvb3IoY3VyKSA+IE1hdGguZmxvb3IoUy5ib25kT2YoaCkpKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzdcdTA0MzhcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEM6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfWApO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkRpZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRlYWQgPSBldi5kZWFkRW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShkZWFkKSkgcmV0dXJuO1xuICBpZiAoZGVhZC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgaWYgKFMuaXNCYWJ5KGRlYWQpKSByZXR1cm47XG4gIGlmICghUy5pc1RhbWVkKGRlYWQpKSByZXR1cm47XG4gIGNvbnN0IHNyYyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3Qga2lsbGVyID0gc3JjPy5kYW1hZ2luZ0VudGl0eTtcbiAgY29uc3QgYnlab21iaWUgPSAhIWtpbGxlciAmJiBTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhraWxsZXIudHlwZUlkKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBkZWFkLmxvY2F0aW9uO1xuICAgIGNvbnN0IGRpbSA9IGRlYWQuZGltZW5zaW9uO1xuICAgIGNvbnN0IHJlcGwgPSBkaW0uc3Bhd25FbnRpdHkoZGVhZC50eXBlSWQsIGxvYyk7XG4gICAgdHJ5IHtcbiAgICAgIHJlcGwudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fdGFtZV9hZHVsdFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBTLm1hcmtUYW1lZChyZXBsKTtcbiAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGNvbnN0IGtleXMgPSBbUy5LLnRydXN0LCBTLksudHJhaXQsIFMuSy5wYXJlbnRzLCBTLksuc2hvZSwgUy5LLnNob2VEdXJhLCBTLksub3JpZywgUy5LLm1vZGVdO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IHYgPSBkZWFkLmdldER5bmFtaWNQcm9wZXJ0eShrZXkpO1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdiBhcyBhbnkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZGVhZC5uYW1lVGFnKSByZXBsLm5hbWVUYWcgPSBkZWFkLm5hbWVUYWc7XG4gICAgaWYgKGJ5Wm9tYmllKSB7XG4gICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgaWYgKCFyZXBsLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykpIHtcbiAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIGRlYWQudHlwZUlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgUy5zZXROdW0ocmVwbCwgUy5LLmRvd25lZCwgRGF0ZS5ub3coKSArIDYwMDAwKTtcbiAgICByZXBsLmFkZFRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IHJlcGwuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKDEpO1xuICAgICAgcmVwbC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAyMDAsIHsgYW1wbGlmaWVyOiAxMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuZGVhdGhcIiwgbG9jKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0ZvbGxvdygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19mb2xsb3dcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSB8fCBTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChtb2RlICE9PSBcImZvbGxvd1wiIHx8ICFTLmlzVGFtZWQoaCkpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKFMuaXNSaWRkZW4oaCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFvd25lcklkKSBjb250aW51ZTtcbiAgICAgIGxldCBvd25lcjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgb3duZXIgPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb3duZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIW93bmVyIHx8IG93bmVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gb3duZXIubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgIGNvbnN0IGR6ID0gb3duZXIubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgaWYgKGQgPiA1ICYmIGQgPCA0MCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBkKSAqIDAuNywgeTogb3duZXIubG9jYXRpb24ueSA+IGgubG9jYXRpb24ueSArIDEuMiA/IG93bmVyLmxvY2F0aW9uLnkgOiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMC43IH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrU2hvZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXNob2VJZCB8fCAhUy5TSE9FU1tzaG9lSWRdKSBjb250aW51ZTtcbiAgICBpZiAoUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjE1KSB7XG4gICAgICBsZXQgZHVyYSA9IFMuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1tzaG9lSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgZHVyYSAtPSAxO1xuICAgICAgaWYgKGR1cmEgPD0gMCkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2VEdXJhLCB1bmRlZmluZWQpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REQyOCBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDM4XHUwNDM3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDMwXHUwNDQxXHUwNDRDIFx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMhXCIpO1xuICAgICAgICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmJyZWFrXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnNob2VEdXJhLCBkdXJhKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN0YXJ0U3lzdGVtcygpOiB2b2lkIHtcbiAgaW5pdFdlYXRoZXIoKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrUmlkZXJzXCIsIHRpY2tSaWRlcnMpLCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICBzYWZlVGljayhcInRpY2tMYXNzb1wiLCB0aWNrTGFzc28pO1xuICAgIHNhZmVUaWNrKFwidGlja0Rvd25lZFwiLCB0aWNrRG93bmVkKTtcbiAgICBzYWZlVGljayhcInRpY2tGb2xsb3dcIiwgdGlja0ZvbGxvdyk7XG4gICAgc2FmZVRpY2soXCJ0aWNrU2hvZXNcIiwgdGlja1Nob2VzKTtcbiAgfSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tGbGlnaHRcIiwgdGlja0ZsaWdodCksIDIpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tDYXJ0c1wiLCB0aWNrQ2FydHMpLCAyKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQmVoYXZpb3JcIiwgdGlja0JlaGF2aW9yKSwgNDApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tab21iaWVzXCIsIHRpY2tab21iaWVzKSwgMjApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgc2FmZVRpY2soXCJ0aWNrQ2FyZVwiLCB0aWNrQ2FyZSk7XG4gICAgc2FmZVRpY2soXCJ0cnlTcGF3bkhlcmRcIiwgdHJ5U3Bhd25IZXJkKTtcbiAgfSwgMTAwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrUXVlc3RzXCIsIHRpY2tRdWVzdHMpLCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0Nyb3BzXCIsIHRpY2tDcm9wcyksIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1N0cnVjdHVyZXNcIiwgdGlja1N0cnVjdHVyZXMpLCAyMDApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2hvd0JvbmRDaGFuZ2UocDogYW55LCBoOiBhbnksIG9sZExldmVsOiBudW1iZXIpOiB2b2lkIHtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGlmIChsdmwgIT09IG9sZExldmVsKSB7XG4gICAgY29uc3QgdHh0ID0gbHZsID4gb2xkTGV2ZWwgPyBgXHVEODNEXHVEQzk2IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0MzJcdTA0NEJcdTA0NDBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0M0U6ICR7Uy5ib25kU3RhcnMobHZsKX1gIDogYFx1RDgzRFx1REM5NCBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YDtcbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKHR4dCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IHsgTVlUSElDQUxfQlJFRURTIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgQlJFRURTIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5cbmNvbnN0IFNUUlVDVF9DRCA9IFwiaHM6c3RydWN0X2NkXCI7XG5jb25zdCBOT1JNQUwgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG5cbmZ1bmN0aW9uIHB1dChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgdHlwZTogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZGltLnNldEJsb2NrVHlwZSh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSksIHo6IE1hdGguZmxvb3IoeikgfSwgdHlwZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGNodW5rIGlzIG5vdCBsb2FkZWRcbiAgfVxufVxuXG5mdW5jdGlvbiB0b3BTb2xpZChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IG51bWJlciB7XG4gIGZvciAobGV0IGR5ID0gMTA7IGR5ID49IC0xMjsgZHktLSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5ICsgZHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgIGlmIChiLmlzU29saWQgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OndhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGVhdmVzXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0Om9ha19sZWF2ZXNcIikge1xuICAgICAgICByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gTWF0aC5mbG9vcih5KTtcbn1cblxuZnVuY3Rpb24gZmluZFNpdGUoZGltOiBhbnksIHB4OiBudW1iZXIsIHB5OiBudW1iZXIsIHB6OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCB7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyBhdHRlbXB0IDwgNjsgYXR0ZW1wdCsrKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDI4ICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHB4ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeiA9IE1hdGguZmxvb3IocHogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB5ID0gdG9wU29saWQoZGltLCB4LCBweSArIDMsIHopO1xuICAgIGxldCBvayA9IHRydWU7XG4gICAgbGV0IHN1bSA9IDA7XG4gICAgbGV0IG4gPSAwO1xuICAgIGZvciAobGV0IGR4ID0gLTQ7IGR4IDw9IDQgJiYgb2s7IGR4ICs9IDIpIHtcbiAgICAgIGZvciAobGV0IGR6ID0gLTQ7IGR6IDw9IDQgJiYgb2s7IGR6ICs9IDIpIHtcbiAgICAgICAgY29uc3QgZ3kgPSB0b3BTb2xpZChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeik7XG4gICAgICAgIGlmIChNYXRoLmFicyhneSAtIHkpID4gMSkgb2sgPSBmYWxzZTtcbiAgICAgICAgc3VtICs9IGd5O1xuICAgICAgICBuKys7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghb2sgfHwgbiA9PT0gMCkgY29udGludWU7XG4gICAgY29uc3QgZ3kgPSBNYXRoLmZsb29yKHN1bSAvIG4pO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBncm91bmQgPSBkaW0uZ2V0QmxvY2soeyB4LCB5OiBneSAtIDEsIHogfSk7XG4gICAgICBpZiAoIWdyb3VuZCkgY29udGludWU7XG4gICAgICBjb25zdCB0OiBzdHJpbmcgPSBncm91bmQudHlwZUlkO1xuICAgICAgaWYgKHQuaW5jbHVkZXMoXCJ3YXRlclwiKSB8fCB0LmluY2x1ZGVzKFwibGF2YVwiKSB8fCB0LmluY2x1ZGVzKFwibGVhdmVzXCIpIHx8IHQgPT09IFwibWluZWNyYWZ0OmljZVwiIHx8IHQgPT09IFwibWluZWNyYWZ0OnBhY2tlZF9pY2VcIikgY29udGludWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgcmV0dXJuIHsgeCwgeTogZ3ksIHogfTtcbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBjaGVzdChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgbG9vdDogW3N0cmluZywgbnVtYmVyXVtdKTogdm9pZCB7XG4gIHB1dChkaW0sIHgsIHksIHosIFwibWluZWNyYWZ0OmNoZXN0XCIpO1xuICBsZXQgcGxhY2VkID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgYmxrOiBhbnkgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgIGNvbnN0IGNvbXAgPSBibGs/LmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIikgPz8gYmxrPy5nZXRDb21wb25lbnQoXCJpbnZlbnRvcnlcIik7XG4gICAgY29uc3QgY29udGFpbmVyID0gY29tcD8uY29udGFpbmVyO1xuICAgIGlmIChjb250YWluZXIpIHtcbiAgICAgIGZvciAoY29uc3QgW2lkLCBuXSBvZiBsb290KSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29udGFpbmVyLmFkZEl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgbikpO1xuICAgICAgICAgIHBsYWNlZCA9IHRydWU7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoIXBsYWNlZCkge1xuICAgIGZvciAoY29uc3QgW2lkLCBuXSBvZiBsb290KSB7XG4gICAgICB0cnkge1xuICAgICAgICBkaW0uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2soaWQsIG4pLCB7IHg6IHggKyAwLjUsIHk6IHkgKyAxLjIsIHo6IHogKyAwLjUgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNwYXduKGRpbTogYW55LCB0eXBlSWQ6IHN0cmluZywgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgYmFieSA9IGZhbHNlKTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KHR5cGVJZCwgeyB4OiB4ICsgMC41LCB5LCB6OiB6ICsgMC41IH0pO1xuICAgIGlmIChiYWJ5KSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICB9XG4gICAgcmV0dXJuIGU7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRWaWxsYWdlU3RhYmxlKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiKTtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSAzOyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiArIDUsIGR5ID09PSAzID8gXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiIDogXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiKTtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDU7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSArIDQsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX3NsYWJcIik7XG4gIH1cbiAgZm9yIChjb25zdCBkeCBvZiBbMCwgNCwgOF0pIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHosIGR5ID09PSAzID8gXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiIDogXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA0LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA0LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyA0LCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgNiwgeSArIDEsIHogKyA0LCBcImhzOndhdGVyX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDgsIHkgKyAxLCB6ICsgMiwgXCJoczpzYWRkbGVfcmFja1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgMSwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBjaGVzdChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDQsIFtcbiAgICBbXCJoczpvYXRzXCIsIDhdLFxuICAgIFtcIm1pbmVjcmFmdDpzYWRkbGVcIiwgMV0sXG4gICAgW1wibWluZWNyYWZ0OmFwcGxlXCIsIDRdLFxuICAgIFtcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcIm1pbmVjcmFmdDpsZWFkXCIsIDFdLFxuICBdKTtcbiAgc3Bhd24oZGltLCBcImhzOmZhcnJpZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkV2lsZFBhZGRvY2soZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSAxMDsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gMTA7IGR6KyspIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSBkeCA9PT0gMCB8fCBkeiA9PT0gMCB8fCBkeCA9PT0gMTAgfHwgZHogPT09IDEwO1xuICAgICAgaWYgKCFlZGdlKSBjb250aW51ZTtcbiAgICAgIGlmIChkeCA+PSA1ICYmIGR4IDw9IDYgJiYgZHogPT09IDApIHtcbiAgICAgICAgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwiaHM6cGFkZG9ja19nYXRlXCIpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4wOCkgY29udGludWU7XG4gICAgICBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gICAgfVxuICB9XG4gIHB1dChkaW0sIHggKyAyLCB5LCB6ICsgNSwgXCJoczp3YXRlcl90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA4LCB5LCB6ICsgNSwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHksIHogLSAxLCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIGNvbnN0IGJyID0gTk9STUFMW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE5PUk1BTC5sZW5ndGgpXTtcbiAgY29uc3QgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICBsZXQgbGVhZGVySWQ6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCBoID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgMiArIGkgKiAzLCB5ICsgMSwgeiArIDMgKyAoaSAlIDIpICogMyk7XG4gICAgaWYgKGggJiYgaSA9PT0gMCkge1xuICAgICAgbGVhZGVySWQgPSBoLmlkO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGggJiYgbGVhZGVySWQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBsZWFkZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGhvcnNlcy5wdXNoKGgpO1xuICB9XG4gIGNvbnN0IGZvYWwgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA1LCB5ICsgMSwgeiArIDcsIHRydWUpO1xuICBpZiAoZm9hbCAmJiBsZWFkZXJJZCkge1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyLCBsZWFkZXJJZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBYmFuZG9uZWRSYW5jaChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmICgoZHggKyBkeikgJSAyID09PSAwKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgTWF0aC5yYW5kb20oKSA8IDAuMjUgPyBcIm1pbmVjcmFmdDpjb2Fyc2VfZGlydFwiIDogXCJtaW5lY3JhZnQ6c3BydWNlX3BsYW5rc1wiKTtcbiAgICB9XG4gIH1cbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA2OyBkeisrKSB7XG4gICAgICBpZiAoZHggIT09IDAgJiYgZHggIT09IDggJiYgZHogIT09IDAgJiYgZHogIT09IDYpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c3BydWNlX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgMywgeSArIDEsIHogKyAyLCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBjaGVzdChkaW0sIHggKyA1LCB5ICsgMSwgeiArIDIsIFtcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpnb2xkX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpjb250cmFjdF9ib29rXCIsIDFdLFxuICAgIFtcImhzOm9hdF9zZWVkc1wiLCAzXSxcbiAgICBbXCJtaW5lY3JhZnQ6YnJlYWRcIiwgMl0sXG4gIF0pO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyAxLCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkTm9tYWRDYW1wKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIC8vIHR3byB3b29sIHRlbnRzXG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMTsgZHogPD0gNDsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp3aGl0ZV93b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIDEsIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBpZiAoZHggPT09IDIpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6cmVkX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp5ZWxsb3dfd29vbFwiKTtcbiAgfVxuICBmb3IgKGxldCBkeCA9IDU7IGR4IDw9IDc7IGR4KyspIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgaWYgKGR4ID09PSA2KSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0Om9yYW5nZV93b29sXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAzLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNSwgXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6LCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDYsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgMSwgW1xuICAgIFtcImhzOm9hdF9tYXNoXCIsIDFdLFxuICAgIFtcImhzOnN1Z2FyX2N1YmVcIiwgMl0sXG4gICAgW1wiaHM6b2F0c1wiLCA0XSxcbiAgICBbXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMyk7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkRGF3blNhbmN0dWFyeShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9ibG9ja1wiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gNDsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X3BpbGxhclwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA1LCB6ICsgZHosIFwibWluZWNyYWZ0Omdsb3dzdG9uZVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgMF0sIFs0LCA4XSwgWzAsIDRdLCBbOCwgNF1dKSB7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGNvbnN0IGZsb3dlcnM6IFtudW1iZXIsIG51bWJlciwgc3RyaW5nXVtdID0gW1xuICAgIFsxLCAxLCBcIm1pbmVjcmFmdDpwb3BweVwiXSwgWzcsIDEsIFwibWluZWNyYWZ0OmRhbmRlbGlvblwiXSwgWzEsIDcsIFwibWluZWNyYWZ0OmNvcm5mbG93ZXJcIl0sIFs3LCA3LCBcIm1pbmVjcmFmdDpsaWx5X29mX3RoZV92YWxsZXlcIl0sXG4gICAgWzQsIDQsIFwibWluZWNyYWZ0OnBpbmtfdHVsaXBcIl0sIFsyLCA0LCBcIm1pbmVjcmFmdDphenVyZV9ibHVldFwiXSwgWzYsIDQsIFwibWluZWNyYWZ0Om94ZXllX2RhaXN5XCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtkeCwgZHosIGZdIG9mIGZsb3dlcnMpIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIGYpO1xuICB9XG4gIGNvbnN0IGJyID0gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gXCJ1bmljb3JuXCIgOiBcInBlZ2FzdXNcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyA0KTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBc2hBbHRhcihkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OmJsYWNrc3RvbmVcIik7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1swLCAwXSwgWzgsIDBdLCBbMCwgOF0sIFs4LCA4XV0pIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgZHosIFwibWluZWNyYWZ0OnBvbGlzaGVkX2Jhc2FsdFwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6bWFnbWFcIik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzQsIDRdLCBbMywgNF0sIFs1LCA0XSwgWzQsIDNdLCBbNCwgNV1dKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OmdpbGRlZF9ibGFja3N0b25lXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDIsIHogKyA0LCBcIm1pbmVjcmFmdDpzaHJvb21saWdodFwiKTtcbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcImluZmVybmFsXCIgOiBcInBoYW50b21fc3RlZWRcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyAyKTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgY2hlc3QoZGltLCB4ICsgMSwgeSArIDEsIHogKyA3LCBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAxXSwgW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgMl1dKTtcbn1cblxuY29uc3QgQlVJTERFUlM6IHsgbmFtZTogc3RyaW5nOyB3ZWlnaHQ6IG51bWJlcjsgYnVpbGQ6IChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcikgPT4gdm9pZCB9W10gPSBbXG4gIHsgbmFtZTogXCJcdTA0MTRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDRGXCIsIHdlaWdodDogMjQsIGJ1aWxkOiBidWlsZFZpbGxhZ2VTdGFibGUgfSxcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzOFx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0M0RcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkV2lsZFBhZGRvY2sgfSxcbiAgeyBuYW1lOiBcIlx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NDdcdTA0M0VcIiwgd2VpZ2h0OiAyMCwgYnVpbGQ6IGJ1aWxkQWJhbmRvbmVkUmFuY2ggfSxcbiAgeyBuYW1lOiBcIlx1MDQxQVx1MDQzRVx1MDQ0N1x1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzBcdTA0MzNcdTA0MzVcdTA0NDBcdTA0NENcIiwgd2VpZ2h0OiAxNCwgYnVpbGQ6IGJ1aWxkTm9tYWRDYW1wIH0sXG4gIHsgbmFtZTogXCJcdTA0MjFcdTA0MzJcdTA0NEZcdTA0NDJcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkRGF3blNhbmN0dWFyeSB9LFxuICB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzMFwiLCB3ZWlnaHQ6IDksIGJ1aWxkOiBidWlsZEFzaEFsdGFyIH0sXG5dO1xuXG5mdW5jdGlvbiBwaWNrQnVpbGRlcigpOiAodHlwZW9mIEJVSUxERVJTKVtudW1iZXJdIHtcbiAgY29uc3QgdG90YWwgPSBCVUlMREVSUy5yZWR1Y2UoKHMsIGIpID0+IHMgKyBiLndlaWdodCwgMCk7XG4gIGxldCByID0gTWF0aC5yYW5kb20oKSAqIHRvdGFsO1xuICBmb3IgKGNvbnN0IGIgb2YgQlVJTERFUlMpIHtcbiAgICByIC09IGIud2VpZ2h0O1xuICAgIGlmIChyIDw9IDApIHJldHVybiBiO1xuICB9XG4gIHJldHVybiBCVUlMREVSU1swXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tTdHJ1Y3R1cmVzKCk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXJzID0gd29ybGQuZ2V0QWxsUGxheWVycygpO1xuICBpZiAocGxheWVycy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAvLyBXYW5kZXJpbmcgdHJhZGVyIHNob3dzIHVwIG5vdyBhbmQgdGhlbiBuZWFyIGEgcGxheWVyLlxuICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMjUpIHtcbiAgICBjb25zdCBwID0gcGxheWVyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwbGF5ZXJzLmxlbmd0aCldO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICAgIGNvbnN0IG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgwLCB0eXBlOiBcImhzOnRyYWRlclwiIH0pO1xuICAgICAgaWYgKG5lYXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBkaXN0ID0gMjQgKyBNYXRoLnJhbmRvbSgpICogMTA7XG4gICAgICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICAgICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMywgeik7XG4gICAgICAgIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCwgeSwgeik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREYzIFx1MDQxRFx1MDQzNVx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ1MVx1MDQzQVx1MDQ0MyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDM5IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNC5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cblxuICBsZXQgbGFzdCA9IDA7XG4gIHRyeSB7XG4gICAgbGFzdCA9ICh3b3JsZC5nZXREeW5hbWljUHJvcGVydHkoU1RSVUNUX0NEKSBhcyBudW1iZXIgfCB1bmRlZmluZWQpID8/IDA7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSAwO1xuICB9XG4gIGlmIChEYXRlLm5vdygpIC0gbGFzdCA8IDE1MDAwMCkgcmV0dXJuO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNikgcmV0dXJuO1xuXG4gIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChkaW0uaWQgIT09IFwibWluZWNyYWZ0Om92ZXJ3b3JsZFwiKSByZXR1cm47XG4gIGNvbnN0IHNpdGUgPSBmaW5kU2l0ZShkaW0sIHAubG9jYXRpb24ueCwgcC5sb2NhdGlvbi55LCBwLmxvY2F0aW9uLnopO1xuICBpZiAoIXNpdGUpIHJldHVybjtcbiAgY29uc3QgYnVpbGRlciA9IHBpY2tCdWlsZGVyKCk7XG4gIHRyeSB7XG4gICAgYnVpbGRlci5idWlsZChkaW0sIHNpdGUueCwgc2l0ZS55LCBzaXRlLnopO1xuICAgIHdvcmxkLnNldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QsIERhdGUubm93KCkpO1xuICAgIGZvciAoY29uc3QgcGwgb2YgcGxheWVycykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHBsLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZHggPSBwbC5sb2NhdGlvbi54IC0gc2l0ZS54O1xuICAgICAgICBjb25zdCBkeiA9IHBsLmxvY2F0aW9uLnogLSBzaXRlLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDExMCAqIDExMCkge1xuICAgICAgICAgIHBsLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDNBXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2J1aWxkZXIubmFtZX0gXHUwMEE3cigke3NpdGUueH0sICR7c2l0ZS55fSwgJHtzaXRlLnp9KS5gKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrLCBCbG9ja1Blcm11dGF0aW9uIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5cbmNvbnN0IENST1BTOiBSZWNvcmQ8c3RyaW5nLCB7IHN0YWdlczogbnVtYmVyIH0+ID0ge1xuICBcImhzOm9hdF9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6Y2xvdmVyX3BsYW50XCI6IHsgc3RhZ2VzOiAzIH0sXG4gIFwiaHM6c3dlZXRfY2Fycm90X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbn07XG5cbi8vIENyb3BzIGdyb3cgc3RhZ2UgYnkgc3RhZ2UuIFRoZSBzdGFnZSBpcyBzdG9yZWQgaW4gdGhlIGJsb2NrIHN0YXRlIGhzOmdyb3d0aC5cbi8vIHYxLjY6IHRoZSBhcmVhIGlzIHNjYW5uZWQgaW4gNCBzbGljZXMgKG9uZSBzbGljZSBwZXIgY2FsbCksIHNvIGVhY2ggdGlja1xuLy8gY2hlY2tzIGFib3V0IDR4IGZld2VyIGJsb2NrcyB3aGlsZSB0aGUgd2hvbGUgZmllbGQgc3RpbGwgZ3Jvd3MuXG5sZXQgY3JvcFNsaWNlID0gMDtcbmV4cG9ydCBmdW5jdGlvbiB0aWNrQ3JvcHMoKTogdm9pZCB7XG4gIGNvbnN0IHNsaWNlID0gY3JvcFNsaWNlO1xuICBjcm9wU2xpY2UgPSAoY3JvcFNsaWNlICsgMSkgJSA0O1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgYnggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCk7XG4gICAgY29uc3QgYnkgPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueSk7XG4gICAgY29uc3QgYnogPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueik7XG4gICAgZm9yIChsZXQgZHggPSAtODsgZHggPD0gODsgZHgrKykge1xuICAgICAgaWYgKCgoZHggKyA4KSAmIDMpICE9PSBzbGljZSkgY29udGludWU7XG4gICAgICBmb3IgKGxldCBkeiA9IC04OyBkeiA8PSA4OyBkeisrKSB7XG4gICAgICAgIGZvciAobGV0IGR5ID0gLTE7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSk7XG4gICAgICAgICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgaW5mbyA9IENST1BTW2IudHlwZUlkXTtcbiAgICAgICAgICAgIGlmICghaW5mbykgY29udGludWU7XG4gICAgICAgICAgICBsZXQgc3Q6IGFueTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHN0ID0gYi5wZXJtdXRhdGlvbi5nZXRTdGF0ZShcImhzOmdyb3d0aFwiIGFzIGFueSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodHlwZW9mIHN0ICE9PSBcIm51bWJlclwiIHx8IHN0ID49IGluZm8uc3RhZ2VzIC0gMSkgY29udGludWU7XG4gICAgICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMjIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgbmV4dCA9IHN0ICsgMTtcbiAgICAgICAgICAgIGRpbS5zZXRCbG9ja1Blcm11dGF0aW9uKHsgeDogYnggKyBkeCwgeTogYnkgKyBkeSwgejogYnogKyBkeiB9LCBCbG9ja1Blcm11dGF0aW9uLnJlc29sdmUoYi50eXBlSWQsIHsgXCJoczpncm93dGhcIjogbmV4dCB9IGFzIGFueSkpO1xuICAgICAgICAgICAgaWYgKG5leHQgPT09IGluZm8uc3RhZ2VzIC0gMSAmJiBNYXRoLnJhbmRvbSgpIDwgMC41KSB7XG4gICAgICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogYnggKyBkeCArIDAuNSwgeTogYnkgKyBkeSArIDAuNiwgejogYnogKyBkeiArIDAuNSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5jb25zdCBHUkFTU19EUk9QOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge1xuICBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiOiAwLjEsXG4gIFwibWluZWNyYWZ0OmdyYXNzXCI6IDAuMSxcbiAgXCJtaW5lY3JhZnQ6dGFsbF9ncmFzc1wiOiAwLjIsXG4gIFwibWluZWNyYWZ0OmZlcm5cIjogMC4xLFxuICBcIm1pbmVjcmFmdDpsYXJnZV9mZXJuXCI6IDAuMixcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkJyZWFrQmxvY2soZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBiID0gZXYuYmxvY2s7XG4gIGlmICghYikgcmV0dXJuO1xuICBjb25zdCBjaGFuY2UgPSBHUkFTU19EUk9QW2IudHlwZUlkXTtcbiAgaWYgKCFjaGFuY2UpIHJldHVybjtcbiAgaWYgKE1hdGgucmFuZG9tKCkgPiBjaGFuY2UpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBiLmRpbWVuc2lvbi5zcGF3bkl0ZW0obmV3IEl0ZW1TdGFjayhcImhzOm9hdF9zZWVkc1wiLCAxKSwgeyB4OiBiLmxvY2F0aW9uLnggKyAwLjUsIHk6IGIubG9jYXRpb24ueSArIDAuMywgejogYi5sb2NhdGlvbi56ICsgMC41IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5jb25zdCBFTkNIX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBwcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMFwiLFxuICBmaXJlX3Byb3RlY3Rpb246IFwiXHUwNDFFXHUwNDMzXHUwNDNEXHUwNDM1XHUwNDQzXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIGZlYXRoZXJfZmFsbGluZzogXCJcdTA0MURcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDFcdTA0M0VcdTA0M0NcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgcHJvamVjdGlsZV9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDQxXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDMyXCIsXG4gIGJsYXN0X3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0MzJcIixcbiAgdGhvcm5zOiBcIlx1MDQyOFx1MDQzOFx1MDQzRlx1MDQ0QlwiLFxuICB1bmJyZWFraW5nOiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxufTtcblxuZnVuY3Rpb24gYXBwbHlBbnZpbEVuY2hhbnQocDogYW55LCBiOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgpO1xuICAgIGlmICghaGVsZCkgcmV0dXJuO1xuICAgIGNvbnN0IGVuY2hDb21wOiBhbnkgPSBoZWxkLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDplbmNoYW50YWJsZVwiKTtcbiAgICBjb25zdCBsaXN0OiBhbnlbXSA9IGVuY2hDb21wICYmIHR5cGVvZiBlbmNoQ29tcC5nZXRFbmNoYW50bWVudHMgPT09IFwiZnVuY3Rpb25cIiA/IGVuY2hDb21wLmdldEVuY2hhbnRtZW50cygpIDogW107XG4gICAgaWYgKGxpc3QubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgaG9yc2VzID0gYi5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSk7XG4gICAgY29uc3QgaCA9IGhvcnNlcy5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGhpOiBhbnkgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgICAgIHJldHVybiAhIWhpPy5jb250YWluZXI/LmdldEl0ZW0/LigxKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG4gICAgaWYgKCFoKSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTI2OTIgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDMyIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzNSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDQxIFx1MDQzRFx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzNVx1MDQzOS5cIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHBpY2sgPSBsaXN0WzBdO1xuICAgIGNvbnN0IGlkID0gU3RyaW5nKHBpY2s/LnR5cGU/LmlkID8/IHBpY2s/LmlkID8/IFwicHJvdGVjdGlvblwiKTtcbiAgICBjb25zdCBsdmwgPSBNYXRoLm1heCgxLCBNYXRoLm1pbigzLCBOdW1iZXIocGljaz8ubGV2ZWwgPz8gMSkpKTtcbiAgICBsZXQgY3VyOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAocmF3KSB7XG4gICAgICAgIGNvbnN0IGEgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGEpKSBjdXIgPSBhO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgY3VyID0gW107XG4gICAgfVxuICAgIGNvbnN0IGV4ID0gY3VyLmZpbmQoKGU6IGFueSkgPT4gZS5pZCA9PT0gaWQpO1xuICAgIGlmIChleCkge1xuICAgICAgaWYgKGV4Lmx2bCA+PSAzKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNjkyIFx1MDQyMyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQ0M1x1MDQzQzogJHtFTkNIX1JVW2lkXSA/PyBpZH0gMyBcdTA0NDNcdTA0NDAuYCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGV4Lmx2bCA9IE1hdGgubWluKDMsIGV4Lmx2bCArIDEpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAoY3VyLmxlbmd0aCA+PSAzKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MjY5MiBcdTA0MjMgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM4IFx1MDQ0M1x1MDQzNlx1MDQzNSAzIFx1MDQzN1x1MDQzMFx1MDQ0N1x1MDQzMFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Ri5cIik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGN1ci5wdXNoKHsgaWQsIGx2bCB9KTtcbiAgICB9XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCwgSlNPTi5zdHJpbmdpZnkoY3VyKSk7XG4gICAgaWYgKGhlbGQuYW1vdW50ID4gMSkge1xuICAgICAgaGVsZC5hbW91bnQgLT0gMTtcbiAgICAgIGludi5zZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgsIGhlbGQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpbnYuc2V0SXRlbShwLnNlbGVjdGVkU2xvdEluZGV4LCB1bmRlZmluZWQpO1xuICAgIH1cbiAgICBwLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgYi5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI2OTIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MDQ0M1x1MDQ0MVx1MDQzOFx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtFTkNIX1JVW2lkXSA/PyBpZH0gJHtleCA/IGV4Lmx2bCA6IGx2bH0gXHUwNDQzXHUwNDQwLmApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JbnRlcmFjdEJsb2NrKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcCA9IGV2LnBsYXllcjtcbiAgY29uc3QgYiA9IGV2LmJsb2NrO1xuICBpZiAoIXAgfHwgIWIpIHJldHVybjtcbiAgaWYgKFN0cmluZyhiLnR5cGVJZCkuaW5jbHVkZXMoXCJhbnZpbFwiKSkge1xuICAgIGFwcGx5QW52aWxFbmNoYW50KHAsIGIpO1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoYi50eXBlSWQgPT09IFwiaHM6ZmVlZF90cm91Z2hcIikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEwLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNCYWJ5KGgpKTtcbiAgICAgIGlmIChob3JzZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REZFMCBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzksIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDFcdTA0MzRcdTA0MzVcdTA0M0JcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDQzIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzQy5cIik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGhvbWUgPSBgJHtiLmxvY2F0aW9uLnh9LCR7Yi5sb2NhdGlvbi55ICsgMX0sJHtiLmxvY2F0aW9uLnp9YDtcbiAgICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUsIGhvbWUpO1xuICAgICAgICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpID09PSBcImZvbGxvd1wiIHx8ICFoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkpIFMuc2V0TW9kZShoLCBcInN0YXlcIik7XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfVxuICAgICAgcC5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGRTAgXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0M0VcdTA0M0MgXHUwNDM0XHUwNDNCXHUwNDRGICR7aG9yc2VzLmxlbmd0aH0gXHUwNDNCXHUwNDNFXHUwNDQ4LiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDQxXHUwNDMwXHUwNDNDXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDFcdTA0NEVcdTA0MzRcdTA0MzAuYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChiLnR5cGVJZCAhPT0gXCJoczpoaXRjaGluZ19wb3N0XCIpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiA1LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFTLmlzUmlkZGVuKGgpKTtcbiAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgIGlmICghaCkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRGXHUwNDM3XHUwNDM4LlwiKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgUy5zZXRNb2RlKGgsIFwic3RheVwiKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGV0aGVyLCBgJHtiLmxvY2F0aW9uLnh9LCR7Yi5sb2NhdGlvbi55ICsgMX0sJHtiLmxvY2F0aW9uLnp9YCk7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS4zLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcC5wbGF5U291bmQoXCJtb2IuaG9yc2UubGVhdGhlclwiKTtcbiAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRGXHUwNDM3XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0MzhcdTA0M0RcdTA0MzUuYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG4iLCAiaW1wb3J0IHsgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG4vLyB2MS42IGhlcmQgYmVoYXZpb3VyOiBsZWFkZXIsIG1vdGhlciwgZmVhciwgcmVzdC9zbGVlcCwgd2VhdGhlciwgb3duZXJcbi8vIHJlY29nbml0aW9uIGFuZCBzZWxmLWZlZWRpbmcuIEJsb2NrIHNjYW5zIGFyZSBjYWNoZWQgcGVyIGhvcnNlIHNvIHRoZSBzYW1lXG4vLyBhcmVhIGlzIG5vdCBjaGVja2VkIGFnYWluIGFuZCBhZ2Fpbi5cblxudHlwZSBXZWF0aGVyID0gXCJjbGVhclwiIHwgXCJyYWluXCIgfCBcInRodW5kZXJcIjtcblxuY29uc3Qgd2VhdGhlckJ5RGltID0gbmV3IE1hcDxzdHJpbmcsIFdlYXRoZXI+KCk7XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0V2VhdGhlcigpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAod29ybGQuYWZ0ZXJFdmVudHMgYXMgYW55KS53ZWF0aGVyQ2hhbmdlPy5zdWJzY3JpYmUoKGV2OiBhbnkpID0+IHtcbiAgICAgIGNvbnN0IGRpbSA9IGV2Py5kaW1lbnNpb247XG4gICAgICBpZiAoIWRpbSkgcmV0dXJuO1xuICAgICAgY29uc3QgdyA9IFN0cmluZyhldi5uZXdXZWF0aGVyID8/IFwiXCIpLnRvTG93ZXJDYXNlKCk7XG4gICAgICB3ZWF0aGVyQnlEaW0uc2V0KGRpbS5pZCwgdy5pbmNsdWRlcyhcInRodW5kZXJcIikgPyBcInRodW5kZXJcIiA6IHcuaW5jbHVkZXMoXCJyYWluXCIpID8gXCJyYWluXCIgOiBcImNsZWFyXCIpO1xuICAgIH0pO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJpbml0V2VhdGhlclwiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gd2VhdGhlck9mKGRpbTogYW55KTogV2VhdGhlciB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHdlYXRoZXJCeURpbS5nZXQoZGltLmlkKSA/PyBcImNsZWFyXCI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBcImNsZWFyXCI7XG4gIH1cbn1cblxuLy8gLS0tLSBDYWNoZWQgYmxvY2sgc2VhcmNoIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuaW50ZXJmYWNlIFNjYW5FbnRyeSB7XG4gIHQ6IG51bWJlcjtcbiAgcTogc3RyaW5nO1xuICByZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkO1xufVxuXG5jb25zdCBzY2FuQ2FjaGUgPSBuZXcgTWFwPHN0cmluZywgU2NhbkVudHJ5PigpO1xuY29uc3QgU0NBTl9UVEwgPSA2MDAwO1xuXG5leHBvcnQgZnVuY3Rpb24gY2FjaGVkRmluZChcbiAgaDogYW55LFxuICBraW5kOiBzdHJpbmcsXG4gIGlkczogc3RyaW5nW10sXG4gIHJhZGl1czogbnVtYmVyLFxuICBkeU1pbiA9IC0yLFxuICBkeU1heCA9IDIsXG4pOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCB7XG4gIGxldCBrZXk6IHN0cmluZztcbiAgbGV0IHE6IHN0cmluZztcbiAgbGV0IGxvYzogYW55O1xuICB0cnkge1xuICAgIGxvYyA9IGgubG9jYXRpb247XG4gICAga2V5ID0gYCR7aC5pZH06JHtraW5kfWA7XG4gICAgcSA9IGAke01hdGguZmxvb3IobG9jLnggLyA0KX0sJHtNYXRoLmZsb29yKGxvYy55IC8gNCl9LCR7TWF0aC5mbG9vcihsb2MueiAvIDQpfWA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgaGl0ID0gc2NhbkNhY2hlLmdldChrZXkpO1xuICBpZiAoaGl0ICYmIGhpdC5xID09PSBxICYmIG5vdyAtIGhpdC50IDwgU0NBTl9UVEwpIHJldHVybiBoaXQucmVzO1xuICBpZiAoc2NhbkNhY2hlLnNpemUgPiA3MDApIHNjYW5DYWNoZS5jbGVhcigpO1xuICBsZXQgYmVzdDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG4gIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICBsZXQgZGltOiBhbnk7XG4gIHRyeSB7XG4gICAgZGltID0gaC5kaW1lbnNpb247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbiAgY29uc3QgYnggPSBNYXRoLmZsb29yKGxvYy54KTtcbiAgY29uc3QgYnkgPSBNYXRoLmZsb29yKGxvYy55KTtcbiAgY29uc3QgYnogPSBNYXRoLmZsb29yKGxvYy56KTtcbiAgZm9yIChsZXQgZHggPSAtcmFkaXVzOyBkeCA8PSByYWRpdXM7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IC1yYWRpdXM7IGR6IDw9IHJhZGl1czsgZHorKykge1xuICAgICAgY29uc3QgZDIgPSBkeCAqIGR4ICsgZHogKiBkejtcbiAgICAgIGlmIChkMiA+PSBiZXN0RCkgY29udGludWU7XG4gICAgICBmb3IgKGxldCBkeSA9IGR5TWluOyBkeSA8PSBkeU1heDsgZHkrKykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0pO1xuICAgICAgICAgIGlmIChiICYmIGlkcy5pbmNsdWRlcyhiLnR5cGVJZCkpIHtcbiAgICAgICAgICAgIGJlc3REID0gZDI7XG4gICAgICAgICAgICBiZXN0ID0geyB4OiBieCArIGR4ICsgMC41LCB5OiBieSArIGR5LCB6OiBieiArIGR6ICsgMC41IH07XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGNodW5rIG5vdCBsb2FkZWRcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBzY2FuQ2FjaGUuc2V0KGtleSwgeyB0OiBub3csIHEsIHJlczogYmVzdCB9KTtcbiAgcmV0dXJuIGJlc3Q7XG59XG5cbi8vIC0tLS0gTW92ZW1lbnQgaGVscGVycyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIHN0ZXBUb3dhcmQoaDogYW55LCB0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSwgc3BlZWQ6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgY29uc3QgZHggPSB0LnggLSBsb2MueDtcbiAgICBjb25zdCBkeiA9IHQueiAtIGxvYy56O1xuICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgIGlmIChkIDwgMC40KSByZXR1cm47XG4gICAgY29uc3QgcyA9IE1hdGgubWluKHNwZWVkLCBkKTtcbiAgICBsZXQgZHkgPSAwO1xuICAgIGlmICh0LnkgPiBsb2MueSArIDEuMSkgZHkgPSAwLjU7XG4gICAgZWxzZSBpZiAodC55IDwgbG9jLnkgLSAxLjEpIGR5ID0gLTAuNTtcbiAgICBoLnRlbGVwb3J0KHsgeDogbG9jLnggKyAoZHggLyBkKSAqIHMsIHk6IGxvYy55ICsgZHksIHo6IGxvYy56ICsgKGR6IC8gZCkgKiBzIH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNOaWdodE5vdygpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gKHdvcmxkIGFzIGFueSkuZ2V0VGltZU9mRGF5ID8gd29ybGQuZ2V0VGltZU9mRGF5KCkgOiAwO1xuICAgIHJldHVybiB0ID4gMTMwMDAgJiYgdCA8IDIzMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhbmljKGg6IGFueSwgZnJvbTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBsZXQgZHggPSBsb2MueCAtIGZyb20ueDtcbiAgICBsZXQgZHogPSBsb2MueiAtIGZyb20uejtcbiAgICBsZXQgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgaWYgKGQgPCAwLjEpIHtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBkeCA9IE1hdGguY29zKGEpO1xuICAgICAgZHogPSBNYXRoLnNpbihhKTtcbiAgICAgIGQgPSAxO1xuICAgIH1cbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IChkeCAvIGQpICogMC41NSwgeTogMC4yMiwgejogKGR6IC8gZCkgKiAwLjU1IH0pO1xuICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNjAsIHsgYW1wbGlmaWVyOiAyLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBoLmFkZFRhZyhcImhzX2ZsZWVcIik7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJwYW5pY1wiLCBlKTtcbiAgfVxufVxuXG4vLyAtLS0tIE93bmVyIHJlY29nbml0aW9uIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5jb25zdCBvd25lclNlZW4gPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuY29uc3Qgc3RyYW5nZXJXYXJuID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIHN0cmFuZ2VyV2FyblRpY2soaG9yc2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IGxhc3QgPSBzdHJhbmdlcldhcm4uZ2V0KGhvcnNlSWQpID8/IDA7XG4gIGlmIChub3cgLSBsYXN0IDwgNDAwMCkgcmV0dXJuIGZhbHNlO1xuICBzdHJhbmdlcldhcm4uc2V0KGhvcnNlSWQsIG5vdyk7XG4gIGlmIChzdHJhbmdlcldhcm4uc2l6ZSA+IDQwMCkgc3RyYW5nZXJXYXJuLmNsZWFyKCk7XG4gIHJldHVybiB0cnVlO1xufVxuXG4vLyAtLS0tIE1haW4gYmVoYXZpb3VyIHRpY2sgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5mdW5jdGlvbiBiZWhhdmlvck9mKGg6IGFueSwgcDogYW55LCBkaW06IGFueSwgd2VhdGhlcjogV2VhdGhlciwgbmlnaHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm47XG4gIGNvbnN0IHRhbWVkID0gUy5pc1RhbWVkKGgpO1xuICBjb25zdCByaWRkZW4gPSBTLmlzUmlkZGVuKGgpO1xuICBjb25zdCByZXN0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksucmVzdCwgMCkpO1xuICBjb25zdCBiYWJ5ID0gUy5pc0JhYnkoaCk7XG5cbiAgLy8gRm9hbCBmb2xsb3dzIGl0cyBtb3RoZXIuXG4gIGlmIChiYWJ5KSB7XG4gICAgY29uc3QgbW9tSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKG1vbUlkICYmICFyaWRkZW4pIHtcbiAgICAgIGxldCBtb206IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG1vbSA9IHdvcmxkLmdldEVudGl0eShtb21JZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgbW9tID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKG1vbSAmJiBtb20uZGltZW5zaW9uICYmIG1vbS5kaW1lbnNpb24uaWQgPT09IGRpbS5pZCkge1xuICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBtbCA9IG1vbS5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgobWwueCAtIGxvYy54KSAqKiAyICsgKG1sLnogLSBsb2MueikgKiogMik7XG4gICAgICAgIGlmIChkID4gMy4yICYmIGQgPCAyOCkgc3RlcFRvd2FyZChoLCBtbCwgMC42NSk7XG4gICAgICAgIGlmIChuaWdodCAmJiBkIDwgNCkgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA2MCwgeyBhbXBsaWZpZXI6IDUsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cblxuICAvLyBUaHJlYXQgc2NhbjogaG9zdGlsZSBtb2JzIG5lYXIgdGhlIGhvcnNlLlxuICBsZXQgdGhyZWF0OiBhbnk7XG4gIGlmICghcmlkZGVuKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG1vYnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJtb25zdGVyXCJdIH0pO1xuICAgICAgbGV0IGJlc3REID0gSW5maW5pdHk7XG4gICAgICBmb3IgKGNvbnN0IG0gb2YgbW9icykge1xuICAgICAgICBpZiAoIVMuSE9TVElMRV9UWVBFUy5oYXMobS50eXBlSWQpKSBjb250aW51ZTtcbiAgICAgICAgaWYgKG0udHlwZUlkID09PSBcIm1pbmVjcmFmdDp3b2xmXCIgJiYgdGFtZWQpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkeCA9IG0ubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgY29uc3QgZHogPSBtLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgIGNvbnN0IGQyID0gZHggKiBkeCArIGR6ICogZHo7XG4gICAgICAgIGlmIChkMiA8IGJlc3REKSB7XG4gICAgICAgICAgYmVzdEQgPSBkMjtcbiAgICAgICAgICB0aHJlYXQgPSBtO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBjaHVuayBtYXkgbm90IGJlIGxvYWRlZFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpLmlkO1xuICBpZiAodGhyZWF0KSB7XG4gICAgY29uc3QgcHVnID0gdHJhaXQgPT09IFwic2h5XCI7XG4gICAgY29uc3Qgc3Rvcm0gPSB3ZWF0aGVyID09PSBcInRodW5kZXJcIiAmJiB0cmFpdCAhPT0gXCJicmF2ZVwiICYmIHRyYWl0ICE9PSBcImNhbG1cIjtcbiAgICBpZiAoKHB1ZyB8fCAoIXRhbWVkICYmIHN0b3JtKSkgJiYgTWF0aC5yYW5kb20oKSA8IDAuNzUpIHtcbiAgICAgIHBhbmljKGgsIHRocmVhdC5sb2NhdGlvbik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChyZXN0ID4gMCkge1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBUYW1lZCBob3JzZXMgcmVjb2duaXNlIHRoZSBvd25lciB3aGVuIHRoZSBvd25lciBjb21lcyBjbG9zZSBhZ2Fpbi5cbiAgaWYgKHRhbWVkKSB7XG4gICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgaWYgKG93bmVySWQpIHtcbiAgICAgIGxldCBvd25lcjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgb3duZXIgPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb3duZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAob3duZXIgJiYgb3duZXIuZGltZW5zaW9uICYmIG93bmVyLmRpbWVuc2lvbi5pZCA9PT0gZGltLmlkKSB7XG4gICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKG93bmVyLmxvY2F0aW9uLnggLSBsb2MueCkgKiogMiArIChvd25lci5sb2NhdGlvbi56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZCA8IDYpIHtcbiAgICAgICAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgICAgICAgIGNvbnN0IHByZXYgPSBvd25lclNlZW4uZ2V0KGguaWQpO1xuICAgICAgICAgIG93bmVyU2Vlbi5zZXQoaC5pZCwgbm93KTtcbiAgICAgICAgICBpZiAob3duZXJTZWVuLnNpemUgPiA0MDApIG93bmVyU2Vlbi5jbGVhcigpO1xuICAgICAgICAgIGlmIChwcmV2ICE9PSB1bmRlZmluZWQgJiYgbm93IC0gcHJldiA+IDE1MDAwKSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBvd25lci5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQ0M1x1MDQzN1x1MDQzRFx1MDQzMFx1MDQzQihcdTA0MzApIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RiFgKTtcbiAgICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjQsIHo6IGxvYy56IH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGlmIChyaWRkZW4pIHJldHVybjtcblxuICAvLyBVbnRhbWVkIGhlcmQgbWVtYmVycyBmb2xsb3cgdGhlIGxlYWRlci5cbiAgaWYgKCF0YW1lZCAmJiByZXN0ID09PSAwKSB7XG4gICAgY29uc3QgbGVhZGVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmIChsZWFkZXJJZCkge1xuICAgICAgbGV0IGxlYWRlcjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGVhZGVyID0gd29ybGQuZ2V0RW50aXR5KGxlYWRlcklkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBsZWFkZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAobGVhZGVyICYmIGxlYWRlci5kaW1lbnNpb24gJiYgbGVhZGVyLmRpbWVuc2lvbi5pZCA9PT0gZGltLmlkKSB7XG4gICAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICAgIGNvbnN0IGxsID0gbGVhZGVyLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsbC54IC0gbG9jLngpICoqIDIgKyAobGwueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgICAgaWYgKGQgPiA0ICYmIGQgPCAyNikgc3RlcFRvd2FyZChoLCBsbCwgMC41NSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gUmVzdCBieSBkYXkgYW5kIHNsZWVwIGF0IG5pZ2h0LlxuICBpZiAocmVzdCA9PT0gMCkge1xuICAgIGNvbnN0IGlkbGUgPSBTLnNwZWVkSG9yaXpvbnRhbChoKSA8IDAuMDY7XG4gICAgY29uc3Qgb3duZXJDbG9zZSA9IHRhbWVkICYmICEhKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSAmJiAoKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbyA9IHdvcmxkLmdldEVudGl0eShoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyk7XG4gICAgICAgIGlmICghbyB8fCAhby5kaW1lbnNpb24gfHwgby5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICByZXR1cm4gTWF0aC5zcXJ0KChvLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLngpICoqIDIgKyAoby5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56KSAqKiAyKSA8IDc7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgY29uc3QgbW9kZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKGlkbGUgJiYgIXRocmVhdCAmJiBtb2RlICE9PSBcImZvbGxvd1wiICYmICFvd25lckNsb3NlICYmIHdlYXRoZXIgPT09IFwiY2xlYXJcIikge1xuICAgICAgaWYgKG5pZ2h0ICYmIE1hdGgucmFuZG9tKCkgPCAwLjM1KSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAyKTtcbiAgICAgIH0gZWxzZSBpZiAoIW5pZ2h0ICYmIE1hdGgucmFuZG9tKCkgPCAwLjA2KSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgY29uc3Qgd2FrZSA9IChuaWdodCAmJiByZXN0ID09PSAxKSB8fCAoIW5pZ2h0ICYmIHJlc3QgPT09IDIpIHx8IHdlYXRoZXIgIT09IFwiY2xlYXJcIjtcbiAgICBpZiAod2FrZSkge1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA4MCwgeyBhbXBsaWZpZXI6IHJlc3QgPT09IDIgPyA2IDogMywgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9XG4gIGlmIChyZXN0ID4gMCkgcmV0dXJuO1xuXG4gIC8vIFNlZWsgd2F0ZXIgd2hlbiB0aGlyc3R5LlxuICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICBpZiAodGhpcnN0IDwgNDUpIHtcbiAgICBjb25zdCB3YXRlciA9IGNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgOCk7XG4gICAgaWYgKHdhdGVyKSB7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgod2F0ZXIueCAtIGxvYy54KSAqKiAyICsgKHdhdGVyLnogLSBsb2MueikgKiogMik7XG4gICAgICBpZiAoZCA+IDIuMikgc3RlcFRvd2FyZChoLCB3YXRlciwgMC42KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgLy8gU2VlayBmb29kIHdoZW4gaHVydCBvciBodW5ncnkuXG4gICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICAgIGNvbnN0IGh1bmdyeSA9IGhwLmN1ciA8IGhwLm1heCAqIDAuNzUgfHwgTWF0aC5yYW5kb20oKSA8IDAuMDU7XG4gICAgaWYgKGh1bmdyeSkge1xuICAgICAgY29uc3QgdHJvdWdoID0gY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgOCk7XG4gICAgICBjb25zdCB0YXJnZXQgPVxuICAgICAgICB0cm91Z2ggPz8gY2FjaGVkRmluZChoLCBcImdyYXNzXCIsIFtcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiLCBcIm1pbmVjcmFmdDpncmFzc1wiLCBcIm1pbmVjcmFmdDp0YWxsX2dyYXNzXCIsIFwibWluZWNyYWZ0OmZlcm5cIl0sIDYsIC0xLCAwKTtcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgodGFyZ2V0LnggLSBsb2MueCkgKiogMiArICh0YXJnZXQueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgICAgaWYgKGQgPiAxLjgpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjU1KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tCZWhhdmlvcigpOiB2b2lkIHtcbiAgY29uc3QgbmlnaHQgPSBpc05pZ2h0Tm93KCk7XG4gIGNvbnN0IHBsYXllcnMgPSB3b3JsZC5nZXRBbGxQbGF5ZXJzKCk7XG4gIGNvbnN0IHNlZW4gPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgZm9yIChjb25zdCBwIG9mIHBsYXllcnMpIHtcbiAgICBsZXQgZGltOiBhbnk7XG4gICAgdHJ5IHtcbiAgICAgIGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGNvbnN0IHdlYXRoZXIgPSB3ZWF0aGVyT2YoZGltKTtcbiAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBob3JzZXMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDMyLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgaWYgKHNlZW4uaGFzKGguaWQpKSBjb250aW51ZTtcbiAgICAgIHNlZW4uYWRkKGguaWQpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gUmFpbiBtYWtlcyB0aGUgY29hdCB3ZXQ7IGNsZWFyIHdlYXRoZXIgZHJpZXMgaXQuXG4gICAgICAgIGNvbnN0IHdldCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy53ZXQpID09PSB0cnVlO1xuICAgICAgICBpZiAod2VhdGhlciA9PT0gXCJjbGVhclwiICYmIHdldCkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndldCwgZmFsc2UpO1xuICAgICAgICBlbHNlIGlmICh3ZWF0aGVyICE9PSBcImNsZWFyXCIgJiYgIXdldCkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndldCwgdHJ1ZSk7XG4gICAgICAgIGJlaGF2aW9yT2YoaCwgcCwgZGltLCB3ZWF0aGVyLCBuaWdodCk7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwiYmVoYXZpb3JcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBUyxTQUFBQSxTQUFPLFVBQUFDLGVBQWM7OztBQ0E5QjtBQUFBLEVBQ0UsUUFBVTtBQUFBLElBQ1I7QUFBQSxNQUNFLElBQU07QUFBQSxNQUNOLE1BQVEsRUFBRSxJQUFNLG9EQUFZLElBQU0sVUFBVTtBQUFBLE1BQzVDLFFBQVUsQ0FBQyxJQUFJLEVBQUU7QUFBQSxNQUNqQixPQUFTLENBQUMsTUFBTSxJQUFJO0FBQUEsTUFDcEIsTUFBUSxDQUFDLEtBQUssR0FBRztBQUFBLE1BQ2pCLE9BQVM7QUFBQSxNQUNULE9BQVM7QUFBQSxNQUNULE9BQVM7QUFBQSxNQUNULE1BQVEsQ0FBQyxHQUFHLENBQUM7QUFBQSxNQUNiLFVBQVk7QUFBQSxNQUNaLE1BQVE7QUFBQSxNQUNSLFVBQVk7QUFBQSxNQUNaLE1BQVEsRUFBRSxLQUFPLE9BQU8sS0FBTyxLQUFLLEtBQU8sS0FBSztBQUFBLElBQ2xEO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBTTtBQUFBLE1BQ04sTUFBUSxFQUFFLElBQU0sa0ZBQWlCLElBQU0sYUFBYTtBQUFBLE1BQ3BELFFBQVUsQ0FBQyxJQUFJLEVBQUU7QUFBQSxNQUNqQixPQUFTLENBQUMsS0FBTSxJQUFJO0FBQUEsTUFDcEIsTUFBUSxDQUFDLEtBQUssR0FBRztBQUFBLE1BQ2pCLE9BQVM7QUFBQSxNQUNULE9BQVM7QUFBQSxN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TUFDRjtBQUNBLFVBQUksTUFBTSxPQUFPLEdBQUcsTUFBTSxTQUFTO0FBQ2pDLGNBQU0sU0FBUyxNQUFNO0FBQ3JCLFlBQUksVUFBVSxPQUFPLFdBQVcsbUJBQW9CLFVBQVMsTUFBTTtBQUFBLFlBQzlELENBQUFBLFFBQU0sWUFBWSwwUkFBNEU7QUFDbkc7QUFBQSxNQUNGO0FBQ0EsVUFBSSxNQUFNLE9BQU8sR0FBRyxNQUFNLFNBQVM7QUFDakMsUUFBQUEsUUFBTTtBQUFBLFVBQ0o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksTUFBTSxPQUFPLEdBQUcsTUFBTSxXQUFXO0FBQ25DLGNBQU0sU0FBUyxNQUFNO0FBQ3JCLFlBQUksQ0FBQyxVQUFVLE9BQU8sV0FBVyxtQkFBb0I7QUFDckQsY0FBTSxNQUFNLE9BQU87QUFDbkIsWUFBSTtBQUNGLFVBQUNBLFFBQWMsbUJBQW1CLGdCQUFnQixDQUFDO0FBQUEsUUFDckQsU0FBUyxHQUFHO0FBQ1YsbUJBQVMsVUFBVSxDQUFDO0FBQUEsUUFDdEI7QUFDQSxRQUFBQSxRQUFNLFlBQVksaU1BQStDLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQyxLQUFLLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQyxLQUFLLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQyxNQUFNO0FBQUEsTUFDdEk7QUFBQSxJQUNGLFNBQVMsR0FBRztBQUNWLGVBQVMsZUFBZSxDQUFDO0FBQUEsSUFDM0I7QUFBQSxFQUNGO0FBQUEsRUFDQSxFQUFFLFlBQVksQ0FBQyxNQUFNLEVBQUU7QUFDekI7QUFFQUQsUUFBTyxXQUFXLE1BQU07QUFDdEIsRUFBQUMsUUFBTTtBQUFBLElBQ0o7QUFBQSxFQUNGO0FBQ0YsR0FBRyxHQUFHOyIsCiAgIm5hbWVzIjogWyJ3b3JsZCIsICJzeXN0ZW0iLCAic3lzdGVtIiwgIndvcmxkIiwgInN5c3RlbSIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAiTW9kYWxGb3JtRGF0YSIsICJ3b3JsZCIsICJzeXN0ZW0iLCAiQWN0aW9uRm9ybURhdGEiLCAidG90YWwiLCAid29ybGQiLCAicSIsICJBY3Rpb25Gb3JtRGF0YSIsICJzeXN0ZW0iLCAid29ybGQiLCAic3lzdGVtIiwgIkl0ZW1TdGFjayIsICJBY3Rpb25Gb3JtRGF0YSIsICJzeXN0ZW0iLCAiQWN0aW9uRm9ybURhdGEiLCAiSXRlbVN0YWNrIiwgInB1dCIsICJ3b3JsZCIsICJ3b3JsZCIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIk1vZGFsRm9ybURhdGEiLCAid29ybGQiLCAiaCIsICJ3b3JsZCIsICJzeXN0ZW0iLCAid29ybGQiLCAiSXRlbVN0YWNrIiwgImd5IiwgIkl0ZW1TdGFjayIsICJ0b3RhbCIsICJ3b3JsZCIsICJwIiwgImRpbSIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAid29ybGQiLCAiSXRlbVN0YWNrIiwgIkVOQ0hfUlUiLCAiaCIsICJ3b3JsZCIsICJ3b3JsZCIsICJtb3VudE9mIiwgIndvcmxkIiwgInRvcFNvbGlkIiwgIndvcmxkIiwgInRvcFNvbGlkIiwgIm1vdW50T2YiLCAic3lzdGVtIiwgInN5c3RlbSIsICJiciIsICJzeXN0ZW0iLCAid29ybGQiXQp9Cg==
