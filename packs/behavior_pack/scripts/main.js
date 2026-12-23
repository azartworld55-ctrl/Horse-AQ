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
\u{1FABD} \u0421\u0438\u043B\u044B \u043F\u043E\u043B\u0451\u0442\u0430: \xA7f${flightStamina(h)}% \xA77(\u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432\u0432\u0435\u0440\u0445 \u0432\u0435\u0440\u0445\u043E\u043C \u2014 \u0432\u0437\u043B\u0451\u0442, \u0432\u043D\u0438\u0437 \u2014 \u043F\u043E\u0441\u0430\u0434\u043A\u0430)` : "";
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
  world12.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.6.5 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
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
    "\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B. \u041F\u0435\u0433\u0430\u0441 \u0432\u0437\u043B\u0435\u0442\u0430\u0435\u0442 \u0441\u0430\u043C: \u0441\u044F\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432\u0432\u0435\u0440\u0445 (\u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u0440\u044B\u0436\u043E\u043A \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435)."
  );
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvYWNoaWV2ZW1lbnRzLnRzIiwgIi4uLy4uLy4uL3NyYy9leHRyYXMudHMiLCAiLi4vLi4vLi4vc3JjL2ZsaWdodC50cyIsICIuLi8uLi8uLi9zcmMvZGlhZy50cyIsICIuLi8uLi8uLi9zcmMvc3lzdGVtcy50cyIsICIuLi8uLi8uLi9zcmMvc3RydWN0dXJlcy50cyIsICIuLi8uLi8uLi9zcmMvd29ybGQudHMiLCAiLi4vLi4vLi4vc3JjL2JlaGF2aW9yLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IG9uSXRlbVVzZSwgb25JbnRlcmFjdEVudGl0eSB9IGZyb20gXCIuL2l0ZW1zXCI7XG5pbXBvcnQgeyBzdGFydFN5c3RlbXMsIG9uRGllLCBvbkh1cnQgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvbkJyZWFrQmxvY2ssIG9uSW50ZXJhY3RCbG9jayB9IGZyb20gXCIuL3dvcmxkXCI7XG5pbXBvcnQgeyBsb2dFcnJvciwgc2FmZUhhbmRsZXIsIHNlbmREaWFnIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG5jb25zdCBQUkVGSVggPSBcImhzXCI7XG5cbnN5c3RlbS5ydW5UaW1lb3V0KCgpID0+IHtcbiAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDBBN3JcdTA0M0NcdTA0M0VcdTA0MzQgdjEuNi41IFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRC4gXHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0OiAke0JSRUVEUy5sZW5ndGh9IChcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0NDU6ICR7TVlUSElDQUxfQlJFRURTLmxlbmd0aH0pLmApO1xufSwgNDApO1xuXG5zdGFydFN5c3RlbXMoKTtcblxud29ybGQuYWZ0ZXJFdmVudHMuaXRlbVVzZS5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJpdGVtVXNlXCIsIChldjogYW55KSA9PiBvbkl0ZW1Vc2UoZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckludGVyYWN0V2l0aEVudGl0eS5zdWJzY3JpYmUoXG4gIHNhZmVIYW5kbGVyKFwicGxheWVySW50ZXJhY3RXaXRoRW50aXR5XCIsIChldjogYW55KSA9PiBvbkludGVyYWN0RW50aXR5KGV2KSksXG4pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlIdXJ0LnN1YnNjcmliZShzYWZlSGFuZGxlcihcImVudGl0eUh1cnRcIiwgKGV2OiBhbnkpID0+IG9uSHVydChldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMuZW50aXR5RGllLnN1YnNjcmliZShzYWZlSGFuZGxlcihcImVudGl0eURpZVwiLCAoZXY6IGFueSkgPT4gb25EaWUoZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckJyZWFrQmxvY2suc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwicGxheWVyQnJlYWtCbG9ja1wiLCAoZXY6IGFueSkgPT4gb25CcmVha0Jsb2NrKGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5wbGF5ZXJJbnRlcmFjdFdpdGhCbG9jay5zdWJzY3JpYmUoXG4gIHNhZmVIYW5kbGVyKFwicGxheWVySW50ZXJhY3RXaXRoQmxvY2tcIiwgKGV2OiBhbnkpID0+IG9uSW50ZXJhY3RCbG9jayhldikpLFxuKTtcblxuc3lzdGVtLmFmdGVyRXZlbnRzLnNjcmlwdEV2ZW50UmVjZWl2ZS5zdWJzY3JpYmUoXG4gIChldmVudDogYW55KSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpsaXN0YCkge1xuICAgICAgICBjb25zdCBsaXN0ID0gQlJFRURTLm1hcCgoYikgPT4gYCR7Yi5pZH0gKCR7Yi5uYW1lLnJ1fSkke2IubXl0aGljYWwgPyBcIiBcdTI3MjhcIiA6IFwiXCJ9YCkuam9pbihcIiwgXCIpO1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Nlske1BSRUZJWH1dIFx1MDBBN3Ike2xpc3R9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpicmVlZGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBjb25zdCBicmVlZCA9IGdldEJyZWVkKGV2ZW50Lm1lc3NhZ2UudHJpbSgpKTtcbiAgICAgICAgaWYgKCFicmVlZCkge1xuICAgICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdjWyR7UFJFRklYfV0gXHUwNDFEXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEI6ICR7ZXZlbnQubWVzc2FnZX1gKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke2JyZWVkLmlkfWAsIHsgeDogbG9jLnggKyAyLCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdhWyR7UFJFRklYfV0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHticmVlZC5uYW1lLnJ1fWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06bnBjYCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IG5wYyA9IGV2ZW50Lm1lc3NhZ2UudHJpbSgpID09PSBcImZhcnJpZXJcIiA/IFwiaHM6ZmFycmllclwiIDogXCJoczp0cmFkZXJcIjtcbiAgICAgICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KG5wYywgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBOUEMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEOiAke25wY31gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmRpYWdgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKHBsYXllciAmJiBwbGF5ZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgc2VuZERpYWcocGxheWVyKTtcbiAgICAgICAgZWxzZSB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3NltoczpkaWFnXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0MzhcdTA0NDhcdTA0NDNcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzNlx1MDQ0M1x1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQiBcdTA0NDFcdTA0M0VcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzhcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0UgKGNvbnRlbnQgbG9nKS5gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmhlbHBgKSB7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKFxuICAgICAgICAgIFwiXHUwMEE3Nltoc10gXHUwMEE3ci9zY3JpcHRldmVudCBoczpsaXN0LCBoczpicmVlZCA8aWQ+LCBoczpucGMgdHJhZGVyfGZhcnJpZXIsIGhzOnN0cnVjdCwgaHM6ZGlhZywgaHM6aGVscFwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OnN0cnVjdGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgKHdvcmxkIGFzIGFueSkuc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6c3RydWN0X2NkXCIsIDApO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgbG9nRXJyb3IoXCJzdHJ1Y3RcIiwgZSk7XG4gICAgICAgIH1cbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbaHNdIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0MzhcdTA0NDFcdTA0M0EgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzggXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQ0MSAoJHtNYXRoLmZsb29yKGxvYy54KX0sICR7TWF0aC5mbG9vcihsb2MueSl9LCAke01hdGguZmxvb3IobG9jLnopfSkuLi5gKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcInNjcmlwdEV2ZW50XCIsIGUpO1xuICAgIH1cbiAgfSxcbiAgeyBuYW1lc3BhY2VzOiBbUFJFRklYXSB9LFxuKTtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShcbiAgICBcIlx1MDBBNzdbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzggXHUwNDNEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUyMDE0IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDIuIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcdTA0MzVcdTA0NDIgXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwLCBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQyIFx1MDQzQ1x1MDQzRVx1MDQzMVx1MDQzRVx1MDQzMiwgXHUwNDIwXHUwNDNFXHUwNDMzIFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ1MVx1MDQ0MiBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0NDUgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDNFXHUwNDMyLiBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzQgXHUwNDM4IFx1MDQyOFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQSBcdTA0MzRcdTA0MzBcdTA0NEVcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCLiBcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDEgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzMFx1MDQzQzogXHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSAoXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0VcdTA0M0EgXHUwNDMyIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzNFx1MDQ0M1x1MDQ0NVx1MDQzNSkuXCIsXG4gICk7XG59LCAxMDApO1xuIiwgIntcbiAgXCJicmVlZHNcIjogW1xuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcmFiaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBcmFiaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMiwgMjZdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45XSxcbiAgICAgIFwic2NhbGVcIjogMC45NixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC43LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJhcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwibWFuZXV2ZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMS4yLCBcInZhbFwiOiAwLjk1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJha2hhbF90ZWtlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQ1XHUwNDMwXHUwNDNCXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBa2hhbC1UZWtlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMCwgMjRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wMixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC40NSxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3VnYXJfY3ViZVwiLFxuICAgICAgXCJwZXJrXCI6IFwic2hpbW1lclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDQsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS45IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJmcmllc2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyNFx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiRnJpZXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzMwLCAzNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC41NSwgMC43NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDgsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzQsIDZdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOnN3ZWV0X2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZGFya19yZXNpc3RcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMTIsIFwidmFsXCI6IDAuNDIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInNoaXJlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsIFwiZW5cIjogXCJTaGlyZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDYsIDUyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTEsIDAuMTVdLFxuICAgICAgXCJqdW1wXCI6IFswLjQsIDAuNTJdLFxuICAgICAgXCJzY2FsZVwiOiAxLjI0LFxuICAgICAgXCJzbG90c1wiOiAyNyxcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJicmVhZFwiLFxuICAgICAgXCJwZXJrXCI6IFwicmFtXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDIsIFwic2F0XCI6IDAuOTUsIFwidmFsXCI6IDAuNjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImNseWRlc2RhbGVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NDFcdTA0MzRcdTA0MzVcdTA0MzlcdTA0M0JcIiwgXCJlblwiOiBcIkNseWRlc2RhbGVcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzQwLCA0NF0sXG4gICAgICBcInNwZWVkXCI6IFswLjEzLCAwLjE3XSxcbiAgICAgIFwianVtcFwiOiBbMC40MiwgMC41NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMTgsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAxLjM1LCBcInZhbFwiOiAxLjI1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJtdXN0YW5nXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIFwiZW5cIjogXCJNdXN0YW5nXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNywgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC43NSxcbiAgICAgIFwidGFtZVwiOiBbNSwgOF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6b2F0X3NoZWFmXCIsXG4gICAgICBcInBlcmtcIjogXCJwbGFpbnNcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAwLjY1LCBcInZhbFwiOiAxLjA1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcHBhbG9vc2FcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgXCJlblwiOiBcIkFwcGFsb29zYVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjQsIDI4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjUsIDAuMzFdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuOTVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzIsIDRdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImNhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYWdpbGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjoge1xuICAgICAgICBcImh1ZVwiOiAwLjA4LFxuICAgICAgICBcInNhdFwiOiAwLjIyLFxuICAgICAgICBcInZhbFwiOiAyLjYsXG4gICAgICAgIFwicGF0dGVyblwiOiBcInNwb3RzXCIsXG4gICAgICAgIFwiZGVuc2l0eVwiOiAwLjE2LFxuICAgICAgICBcInNwb3RcIjogeyBcImh1ZVwiOiAwLjA3LCBcInNhdFwiOiAwLjQsIFwidmFsXCI6IDAuMjggfVxuICAgICAgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFuZGFsdXNpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFuZGFsdXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA0LFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfbWFzaFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYnJhdmVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDcsIFwidmFsXCI6IDEuNywgXCJwYXR0ZXJuXCI6IFwiZGFwcGxlXCIsIFwiZGVuc2l0eVwiOiAwLjM0IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpY2VsYW5kaWNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkljZWxhbmRpY1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjRdLFxuICAgICAgXCJqdW1wXCI6IFswLjUsIDAuNjVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjksXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjQsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOmNsb3ZlclwiLFxuICAgICAgXCJwZXJrXCI6IFwidG9sdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuOSwgXCJ2YWxcIjogMS43NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaGFmbGluZ2VyXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsIFwiZW5cIjogXCJIYWZsaW5nZXJcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjE4LCAwLjIyXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMC45MixcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwic3VnYXJcIixcbiAgICAgIFwicGVya1wiOiBcIm1vdW50YWluXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDA1LCBcInNhdFwiOiAxLjYsIFwidmFsXCI6IDEuMzUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInVuaWNvcm5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcIiwgXCJlblwiOiBcIlVuaWNvcm5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCAzOF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC43NSwgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiaGVhbF9yaWRlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjAzLCBcInZhbFwiOiAzLjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBlZ2FzdXNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcIiwgXCJlblwiOiBcIlBlZ2FzdXNcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI4LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC44NSwgMS4wNV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZ2xpZGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wOCwgXCJ2YWxcIjogMi40IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpbmZlcm5hbFwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcIiwgXCJlblwiOiBcIkluZmVybmFsIFN0ZWVkXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszNCwgNDBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAwLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiZmlyZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMywgXCJzYXRcIjogMS40LCBcInZhbFwiOiAwLjU1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJwaGFudG9tX3N0ZWVkXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcImVuXCI6IFwiTW9vbmxpdCBQaGFudG9tXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNiwgMC4zMl0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuOSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwibmlnaHRcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuNiwgXCJzYXRcIjogMC41LCBcInZhbFwiOiAxLjMgfVxuICAgIH1cbiAgXVxufVxuIiwgImltcG9ydCBkYXRhIGZyb20gXCIuL2JyZWVkcy5qc29uXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJlZWQge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiB7IHJ1OiBzdHJpbmc7IGVuOiBzdHJpbmcgfTtcbiAgaGVhbHRoOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzcGVlZDogW251bWJlciwgbnVtYmVyXTtcbiAganVtcDogW251bWJlciwgbnVtYmVyXTtcbiAgc2NhbGU6IG51bWJlcjtcbiAgc2xvdHM6IG51bWJlcjtcbiAgd2F0ZXI6IG51bWJlcjtcbiAgdGFtZTogW251bWJlciwgbnVtYmVyXTtcbiAgZmF2b3JpdGU6IHN0cmluZztcbiAgcGVyazogc3RyaW5nO1xuICBteXRoaWNhbDogYm9vbGVhbjtcbiAgY29hdDogUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG59XG5cbmV4cG9ydCBjb25zdCBOQU1FU1BBQ0UgPSBcImhzXCI7XG5cbmV4cG9ydCBjb25zdCBCUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBkYXRhLmJyZWVkcyBhcyB1bmtub3duIGFzIEJyZWVkW107XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZEVudGl0eUlkKGJyZWVkOiBCcmVlZCk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtOQU1FU1BBQ0V9OiR7YnJlZWQuaWR9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJyZWVkKGlkOiBzdHJpbmcpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRPZkVudGl0eSh0eXBlSWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgaWYgKCF0eXBlSWQuc3RhcnRzV2l0aChgJHtOQU1FU1BBQ0V9OmApKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gZ2V0QnJlZWQodHlwZUlkLnNsaWNlKE5BTUVTUEFDRS5sZW5ndGggKyAxKSk7XG59XG5cbmV4cG9ydCBjb25zdCBNWVRISUNBTF9CUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBCUkVFRFMuZmlsdGVyKChiKSA9PiBiLm15dGhpY2FsKTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuSG9yc2VNZW51LCBvcGVuVHJhZGVyTWVudSwgb3BlbkZhcnJpZXJNZW51LCBzaG93U2Nyb2xsIH0gZnJvbSBcIi4vdWlcIjtcbmltcG9ydCB7IHNob3dCb25kQ2hhbmdlIH0gZnJvbSBcIi4vc3lzdGVtc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RFdmVudCB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgb3Blbk5hbWVCb29rTWVudSwgb3BlbkNhcnRNZW51LCBlcXVpcFZlbHRyYXAsIHN5bmNIb3JzZVZpc3VhbHMgfSBmcm9tIFwiLi9leHRyYXNcIjtcbmltcG9ydCB7IGdyYW50LCByZWNvcmRUYW1lZEJyZWVkIH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciB9IGZyb20gXCIuL2RpYWdcIjtcblxuY29uc3QgQlJFRURJTkdfRk9PRFMgPSBuZXcgU2V0KFtcImhzOm9hdF9tYXNoXCIsIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgXCJoczpzdWdhcl9jdWJlXCIsIFwiaHM6c3dlZXRfY2Fycm90XCJdKTtcblxuZnVuY3Rpb24gY29uc3VtZUhlbGQocGxheWVyOiBhbnksIGl0ZW1TdGFjazogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52ID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgY29uc3QgY3VyID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgaWYgKGN1ciAmJiBjdXIudHlwZUlkID09PSBpdGVtU3RhY2sudHlwZUlkKSB7XG4gICAgICBpZiAoY3VyLmFtb3VudCA+IDEpIHtcbiAgICAgICAgY3VyLmFtb3VudCAtPSAxO1xuICAgICAgICBpbnYuc2V0SXRlbShpZHgsIGN1cik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpbnYuc2V0SXRlbShpZHgsIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBmYXZvcml0ZU9mKGg6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGlmIChicikgcmV0dXJuIGJyLmZhdm9yaXRlO1xuICByZXR1cm4gUy5CUkVFRF9GT09EW2gudHlwZUlkXSA/PyBcIm1pbmVjcmFmdDphcHBsZVwiO1xufVxuXG5mdW5jdGlvbiB0cnlCcmVlZChwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICBpZiAoIUJSRUVESU5HX0ZPT0RTLmhhcyhpdGVtSWQpKSByZXR1cm4gZmFsc2U7XG4gIGlmIChTLmlzQmFieShoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIVMuaXNUYW1lZChoKSkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBvdGhlciA9IHBsYXllci5kaW1lbnNpb25cbiAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgIC5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIGlmIChlLmlkID09PSBoLmlkIHx8IFMuaXNCYWJ5KGUpIHx8ICFTLmlzVGFtZWQoZSkgfHwgZS5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybiBmYWxzZTtcbiAgICAgIGlmIChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bXVsZVwiIHx8IGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkb25rZXlcIikgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgdCA9IFMuZ2V0TnVtKGUsIFwiaHM6YnJlZF9yZWFkeVwiLCAwKTtcbiAgICAgIHJldHVybiBub3cgLSB0IDwgMjAwMDAgJiYgbm93IC0gdCA+IDEwMDA7XG4gICAgfSk7XG4gIGlmIChvdGhlcikge1xuICAgIC8vIHZhbmlsbGEtc3R5bGUgNTAvNTAgYnJlZWQgaW5oZXJpdGFuY2Ugd2l0aG91dCBoeWJyaWRzXG4gICAgY29uc3QgYSA9IGJyZWVkT2ZFbnRpdHkob3RoZXIudHlwZUlkKTtcbiAgICBjb25zdCBiID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgbGV0IGNoaWxkVHlwZSA9IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgaWYgKGEgfHwgYikge1xuICAgICAgY29uc3QgcGljayA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyBhID8/IGIgOiBiID8/IGE7XG4gICAgICBpZiAocGljaykgY2hpbGRUeXBlID0gYGhzOiR7cGljay5pZH1gO1xuICAgIH1cbiAgICBjb25zdCBsb2MgPSB7XG4gICAgICB4OiAoaC5sb2NhdGlvbi54ICsgb3RoZXIubG9jYXRpb24ueCkgLyAyLFxuICAgICAgeTogTWF0aC5tYXgoaC5sb2NhdGlvbi55LCBvdGhlci5sb2NhdGlvbi55KSxcbiAgICAgIHo6IChoLmxvY2F0aW9uLnogKyBvdGhlci5sb2NhdGlvbi56KSAvIDIsXG4gICAgfTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYmFieSA9IHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoY2hpbGRUeXBlLCBsb2MpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgYmFieS50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBiYWJ5LnNldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cywgYCR7Uy5lbnRpdHlOYW1lKG90aGVyKX0gKCR7Uy5icmVlZExhYmVsKG90aGVyKX0pICsgJHtTLmVudGl0eU5hbWUoaCl9ICgke1MuYnJlZWRMYWJlbChoKX0pYCk7XG4gICAgICAvLyBGb2FscyBmb2xsb3cgdGhlaXIgbW90aGVyICh0aGUgaG9yc2UgdGhhdCB3YXMgZmVkIGZpcnN0IC8gc2Vjb25kKS5cbiAgICAgIHRyeSB7XG4gICAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIG90aGVyLmlkKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzZXRNb3RoZXJcIiwgZSk7XG4gICAgICB9XG4gICAgICBTLmFzc2lnblRyYWl0KGJhYnkpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5icmVhdGhcIik7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjMsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MjBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBOiAke1MuYnJlZWRMYWJlbChiYWJ5KX0hYCk7XG4gICAgICBncmFudChwbGF5ZXIsIFwiYnJlZWRlclwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBvdGhlci5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIHVuZGVmaW5lZCk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIHVuZGVmaW5lZCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpicmVkX3JlYWR5XCIsIERhdGUubm93KCkpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REM5RSBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzQSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0NDMgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0NDJcdTA0MzBcdTA0M0EgXHUwNDM2XHUwNDM1IFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiKTtcbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBmZWVkSG9yc2UocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgaWQgPSBpdGVtU3RhY2sudHlwZUlkO1xuICBjb25zdCBkb3duZWQgPSBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKTtcbiAgaWYgKGRvd25lZCkge1xuICAgIGlmICghUy5GT09EU1tpZF0gJiYgaWQgIT09IFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiKSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MkI1MCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDM1XHUwNDUxIFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQzOSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDRCXHUwNDNDIFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQyFcIik7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhwOiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgICBpZiAoaHApIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1heCgxLCBocC5lZmZlY3RpdmVNYXggLyAyKSk7XG4gICAgICBoLnJlbW92ZVRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5kb3duZWQsIHVuZGVmaW5lZCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHVuZGVmaW5lZCk7XG4gICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk2ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzAhIFx1MDQxNlx1MDQzOFx1MDQzN1x1MDQzRFx1MDQzOCBcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDNEXHUwNDMwXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDNEXHUwNDQzLmApO1xuICAgICAgcXVlc3RFdmVudChwbGF5ZXIsIFwic2F2ZVwiKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICAvLyBjdXJlIHpvbWJpZSBob3JzZVxuICBpZiAoaC50eXBlSWQgPT09IFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiICYmIChpZCA9PT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIgfHwgaWQgPT09IFwiaHM6b2F0X21hc2hcIikpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgb3JpZyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIm1pbmVjcmFmdDpob3JzZVwiO1xuICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgIGNvbnN0IG5hbWVUYWcgPSBoLm5hbWVUYWc7XG4gICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICBjb25zdCBjdXJlZCA9IGguZGltZW5zaW9uLnNwYXduRW50aXR5KG9yaWcsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBjdXJlZC50cmlnZ2VyRXZlbnQoXCJoczpzcGF3bl90YW1lX2FkdWx0XCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgUy5tYXJrVGFtZWQoY3VyZWQpO1xuICAgICAgY3VyZWQuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICBTLnNldE51bShjdXJlZCwgUy5LLnRydXN0LCB0cnVzdCk7XG4gICAgICBpZiAobmFtZVRhZykgY3VyZWQubmFtZVRhZyA9IG5hbWVUYWc7XG4gICAgICBoLnJlbW92ZSgpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4yLCB6OiBsb2MueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzhcdTA0NDFcdTA0NDZcdTA0MzVcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7Uy5icmVlZExhYmVsKGN1cmVkKX0hYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgY29uc3QgZm9vZCA9IFMuRk9PRFNbaWRdO1xuICBpZiAoIWZvb2QpIHJldHVybiBmYWxzZTtcbiAgLy8gYnJlZWRpbmcgKHRhbWVkIGFkdWx0cylcbiAgaWYgKHRyeUJyZWVkKHBsYXllciwgaCwgaWQpKSB7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyBmb29kLmhlYWwpKTtcbiAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDE1KSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApICsgNikpO1xuICAgIGlmIChTLmlzQmFieShoKSkge1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmZvYWxGZWQsIFMuZ2V0TnVtKGgsIFMuSy5mb2FsRmVkLCAwKSArIDEpO1xuICAgIH1cbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmVhdFwiKTtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgcXVlc3RFdmVudChwbGF5ZXIsIFwiZmVlZFwiKTtcbiAgICBpZiAoUy5pc1RhbWVkKGgpKSB7XG4gICAgICByZWNvcmRUYW1lZEJyZWVkKHBsYXllciwgYnJlZWRPZkVudGl0eShoLnR5cGVJZCk/LmlkKTtcbiAgICAgIGNvbnN0IGZhdiA9IGZhdm9yaXRlT2YoaCk7XG4gICAgICBjb25zdCBvbGRMZXZlbCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGZhdiA9PT0gaWQgPyBmb29kLmJvbmQgKiAyIDogZm9vZC5ib25kO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIGdhaW4pKTtcbiAgICAgIGlmICghaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgICAgc2hvd0JvbmRDaGFuZ2UocGxheWVyLCBoLCBvbGRMZXZlbCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5taW4oNC45LCBTLmJvbmRPZihoKSArIGZvb2QuYm9uZCAqIChmYXZvcml0ZU9mKGgpID09PSBpZCA/IDIgOiAxKSAqIDAuNikpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuYnJlZWRMYWJlbChoKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQSBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0MzU6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfSAoXHUwNDQxXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQ0QylgKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JbnRlcmFjdEVudGl0eShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnBsYXllcjtcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0O1xuICBpZiAoIXBsYXllciB8fCAhdGFyZ2V0KSByZXR1cm47XG4gIHRyeSB7XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6dHJhZGVyXCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmZhcnJpZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmNhcnRcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuQ2FydE1lbnUocGxheWVyLCB0YXJnZXQpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFTLmlzSG9yc2VFbnRpdHkodGFyZ2V0KSkgcmV0dXJuO1xuICAgIFMuYXNzaWduVHJhaXQodGFyZ2V0KTtcbiAgICBpZiAocGxheWVyLmlzU25lYWtpbmcpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIHRhcmdldCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBoZWxkID0gZXYuaXRlbVN0YWNrO1xuICAgIGlmIChoZWxkKSB7XG4gICAgICBpZiAoU3RyaW5nKGhlbGQudHlwZUlkKS5zdGFydHNXaXRoKFwiaHM6dmVsdHJhcF9cIikpIHtcbiAgICAgICAgZXF1aXBWZWx0cmFwKHBsYXllciwgdGFyZ2V0LCBoZWxkLnR5cGVJZCwgKCkgPT4gY29uc3VtZUhlbGQocGxheWVyLCBoZWxkKSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGZlZWRIb3JzZShwbGF5ZXIsIHRhcmdldCwgaGVsZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiByZWxlYXNlTGFzc28ocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgbGV0IHJlbGVhc2VkID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICBpZiAoZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpID09PSBwbGF5ZXIuaWQpIHtcbiAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgcmVsZWFzZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKHJlbGVhc2VkKSB7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDFCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRS5cIik7XG4gIH1cbiAgcmV0dXJuIHJlbGVhc2VkO1xufVxuXG5mdW5jdGlvbiB1c2VMYXNzbyhwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBpZiAocmVsZWFzZUxhc3NvKHBsYXllcikpIHJldHVybjtcbiAgbGV0IGhpdHM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaGl0cyA9IHBsYXllci5nZXRFbnRpdGllc0Zyb21WaWV3RGlyZWN0aW9uKHsgbWF4RGlzdGFuY2U6IDE0IH0pO1xuICB9IGNhdGNoIHtcbiAgICBoaXRzID0gW107XG4gIH1cbiAgZm9yIChjb25zdCBoaXQgb2YgaGl0cykge1xuICAgIGNvbnN0IGUgPSBoaXQuZW50aXR5O1xuICAgIGlmICghZSB8fCBTLkxBU1NPX0RFTlkuaGFzKGUudHlwZUlkKSkgY29udGludWU7XG4gICAgaWYgKFMuSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKSkgcmV0dXJuO1xuICAgIGlmICghUy5MQVNTT19BTExPVy5pbmNsdWRlcyhlLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBlLmFkZFRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgcGxheWVyLmlkKTtcbiAgICAgIGlmIChTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhlLnR5cGVJZCkpIHF1ZXN0RXZlbnQocGxheWVyLCBcInpvbWJpZVwiKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDFGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDNEXHUwNDNFISBcdTA0MThcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQyNlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM1XHUwNDNEXHUwNDMwIChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM1XHUwNDUxIFx1MDQzRFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0NDJcdTA0NEMpLlwiKTtcbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG59XG5cbmZ1bmN0aW9uIGN5Y2xlR2FpdChwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGcgPSAoTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpICsgMSkgJSA0O1xuICBTLnNldE51bShoLCBTLksuZ2FpdCwgZyk7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tnXX1gKTtcbn1cblxuZnVuY3Rpb24gdHJ5UmFtKHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgaGVhdnkgPSBiciAmJiAoYnIucGVyayA9PT0gXCJyYW1cIiB8fCBici5pZCA9PT0gXCJhbmRhbHVzaWFuXCIpO1xuICBpZiAoIWhlYXZ5KSByZXR1cm47XG4gIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGxpc3QgPSBoLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICBjb25zdCBmeCA9IC1NYXRoLnNpbihyb3QpO1xuICBjb25zdCBmeiA9IE1hdGguY29zKHJvdCk7XG4gIGxldCBoaXQgPSBmYWxzZTtcbiAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICBpZiAoZS5pZCA9PT0gaC5pZCB8fCBlLmlkID09PSBwbGF5ZXIuaWQpIGNvbnRpbnVlO1xuICAgIGlmIChTLkhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCkgfHwgZS50eXBlSWQgPT09IFwiaHM6Y2FydFwiIHx8IGUudHlwZUlkID09PSBcImhzOmNhcnJpYWdlXCIgfHwgZS50eXBlSWQgPT09IFwiaHM6cGxvd1wiKSBjb250aW51ZTtcbiAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICBjb25zdCBkeiA9IGUubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICBjb25zdCBkb3QgPSBkeCAqIGZ4ICsgZHogKiBmejtcbiAgICBpZiAoZG90IDwgMC41KSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgZS5hcHBseUtub2NrYmFjayh7IHg6IChkeCAvIE1hdGgubWF4KDEsIGRvdCkpICogMS42ICsgZnggKiAxLjIsIHo6IChkeiAvIE1hdGgubWF4KDEsIGRvdCkpICogMS42ICsgZnogKiAxLjIgfSwgMC41KTtcbiAgICAgIGUuYXBwbHlEYW1hZ2UoNiwgeyBjYXVzZTogXCJlbnRpdHlBdHRhY2tcIiwgZGFtYWdpbmdFbnRpdHk6IHBsYXllciB9KTtcbiAgICAgIGhpdCA9IHRydWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgaWYgKGhpdCkge1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLnggKyBmeCAqIDEuNSwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56ICsgZnogKiAxLjUgfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hdHRhY2tcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdXNlSG9ybihwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBkaW0gPSBwbGF5ZXIuZGltZW5zaW9uO1xuICBsZXQgYm91bmQ6IGFueSB8IHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBib3VuZCA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA5NiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbiAgICAgIHJldHVybiBiciAmJiBici5teXRoaWNhbCAmJiBTLmlzVGFtZWQoZSk7XG4gICAgfSk7XG4gIH0gY2F0Y2gge1xuICAgIGJvdW5kID0gdW5kZWZpbmVkO1xuICB9XG4gIGlmIChib3VuZCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByb3QgPSBwbGF5ZXIuZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgYm91bmQudGVsZXBvcnQoeyB4OiBwbGF5ZXIubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAzLCB5OiBwbGF5ZXIubG9jYXRpb24ueSwgejogcGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMyB9KTtcbiAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGJvdW5kLmxvY2F0aW9uKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYWlkLmhvcm5cIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4ICR7Uy5lbnRpdHlOYW1lKGJvdW5kKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQyMFx1MDQzRVx1MDQzM1x1MDQzRVx1MDQzQyFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgYnIgPSBNWVRISUNBTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTVlUSElDQUxfQlJFRURTLmxlbmd0aCldO1xuICB0cnkge1xuICAgIGNvbnN0IHJvdCA9IHBsYXllci5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgY29uc3QgbG9jID0geyB4OiBwbGF5ZXIubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiA0LCB5OiBwbGF5ZXIubG9jYXRpb24ueSwgejogcGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogNCB9O1xuICAgIGNvbnN0IGUgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgbG9jKTtcbiAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgIFMubWFya1RhbWVkKGUpO1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgIFMuc2V0TnVtKGUsIFMuSy50cnVzdCwgMyk7XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFpZC5ob3JuXCIpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggXHUwNDIwXHUwNDNFXHUwNDMzIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzQjogJHtici5uYW1lLnJ1fSFgKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdXNlQ2FydChwbGF5ZXI6IGFueSwgaXRlbUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgZW50aXR5SWQgPSBpdGVtSWQgPT09IFwiaHM6Y2FydFwiID8gXCJoczpjYXJ0XCIgOiBpdGVtSWQgPT09IFwiaHM6Y2FycmlhZ2VcIiA/IFwiaHM6Y2FycmlhZ2VcIiA6IFwiaHM6cGxvd1wiO1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICBjb25zdCBjYXJ0ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShlbnRpdHlJZCwgeyB4OiBsb2MueCwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICBsZXQgaG9yc2UgPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgIGlmICghaG9yc2UgfHwgIVMuaXNIb3JzZUVudGl0eShob3JzZSkpIHtcbiAgICAgIGhvcnNlID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maW5kKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSk7XG4gICAgfVxuICAgIGlmIChob3JzZSkge1xuICAgICAgaG9yc2Uuc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiLCBjYXJ0LmlkKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGhvcnNlLmFkZFRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwiY2FydFRhZ1wiLCBlKTtcbiAgICAgIH1cbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURFREUgJHtTLmVudGl0eU5hbWUoY2FydCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LmApO1xuICAgICAgZ3JhbnQocGxheWVyLCBcImNhcnRcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAuIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RSBcdTA0MzggXHUwNDM4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH1cbiAgICBwbGF5ZXIucGxheVNvdW5kKFwiYmxvY2sud29vZC5wbGFjZVwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSXRlbVVzZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnNvdXJjZTtcbiAgY29uc3QgaXRlbVN0YWNrID0gZXYuaXRlbVN0YWNrO1xuICBpZiAoIXBsYXllciB8fCAhaXRlbVN0YWNrKSByZXR1cm47XG4gIGNvbnN0IGlkID0gaXRlbVN0YWNrLnR5cGVJZDtcbiAgdHJ5IHtcbiAgICBpZiAoaWQgPT09IFwiaHM6d2hpcFwiKSB7XG4gICAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgICBjb25zdCBoID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICAgIGlmIChoICYmIFMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICBjeWNsZUdhaXQocGxheWVyLCBoKTtcbiAgICAgICAgdHJ5UmFtKHBsYXllciwgaCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgICAuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICAgICAgICBpZiAobmVhcikgY3ljbGVHYWl0KHBsYXllciwgbmVhcik7XG4gICAgICAgIGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQy5cIik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpsYXNzb1wiKSB7XG4gICAgICB1c2VMYXNzbyhwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bXl0aGljX2hvcm5cIikge1xuICAgICAgdXNlSG9ybihwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6aG9yc2Vfc2Nyb2xsXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gc2hvd1Njcm9sbChwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNvbnRyYWN0X2Jvb2tcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bmFtZV9ib29rXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3Blbk5hbWVCb29rTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOnNhZGRsZV9sYW1wXCIpIHtcbiAgICAgIGNvbnN0IG5lYXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgICAgIGlmIChuZWFyKSB7XG4gICAgICAgIG5lYXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wLCB0cnVlKTtcbiAgICAgICAgc3luY0hvcnNlVmlzdWFscyhuZWFyKTtcbiAgICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0ExIFx1MDQyNFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0NTFcdTA0M0QgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzNTogJHtTLmVudGl0eU5hbWUobmVhcil9YCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENBMSBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6Y2FydFwiIHx8IGlkID09PSBcImhzOmNhcnJpYWdlXCIgfHwgaWQgPT09IFwiaHM6cGxvd1wiKSB7XG4gICAgICB1c2VDYXJ0KHBsYXllciwgaWQpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiaXRlbVVzZVwiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgeyBnZXRCcmVlZCB9O1xuIiwgImltcG9ydCB7IEVudGl0eSwgUGxheWVyLCB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBCcmVlZCwgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuZXhwb3J0IGNvbnN0IEsgPSB7XG4gIHRydXN0OiBcImhzOnRydXN0XCIsXG4gIHN0YW1pbmE6IFwiaHM6c3RhbWluYVwiLFxuICB0aGlyc3Q6IFwiaHM6dGhpcnN0XCIsXG4gIGdhaXQ6IFwiaHM6Z2FpdFwiLFxuICBkb3duZWQ6IFwiaHM6ZG93bmVkXCIsXG4gIGluZmVjdGVkOiBcImhzOmluZmVjdGVkXCIsXG4gIG9yaWc6IFwiaHM6b3JpZ1wiLFxuICB0YW1lZDogXCJoczp0YW1lZFwiLFxuICBwYXJlbnRzOiBcImhzOnBhcmVudHNcIixcbiAgbW9kZTogXCJoczptb2RlXCIsXG4gIG93bmVyOiBcImhzOm93bmVyXCIsXG4gIHNob2U6IFwiaHM6c2hvZVwiLFxuICBzaG9lRHVyYTogXCJoczpzaG9lX2R1cmFcIixcbiAgbGFtcDogXCJoczpsYW1wXCIsXG4gIHRldGhlcjogXCJoczp0ZXRoZXJcIixcbiAgbGFzc286IFwiaHM6bGFzc29cIixcbiAgbGFzc29CeTogXCJoczpsYXNzb19ieVwiLFxuICB0cmFpdDogXCJoczp0cmFpdFwiLFxuICBmb2FsRmVkOiBcImhzOmZvYWxfZmVkXCIsXG4gIHhwOiBcImhzOnhwX3NwZWVkXCIsXG4gIG5hbWU6IFwiaHM6bmFtZVwiLFxuICBwdWxsOiBcImhzOnB1bGxcIixcbiAgdmVsdHJhcDogXCJoczp2ZWx0cmFwXCIsXG4gIHF1ZXN0OiBcImhzOnF1ZXN0XCIsXG4gIGxhc3RRdWVzdDogXCJoczpsYXN0cXVlc3RcIixcbiAgbGFzdFBvczogXCJoczpsYXN0cG9zXCIsXG4gIGhvbWU6IFwiaHM6aG9tZVwiLFxuICBhY2g6IFwiaHM6YWNoXCIsXG4gIGJyZWVkczogXCJoczp0YW1lZF9icmVlZHNcIixcbiAgYXJtb3JFbmNoOiBcImhzOmFybW9yX2VuY2hcIixcbiAgYmFnczogXCJoczpiYWdzXCIsXG4gIGZvYWw6IFwiaHM6Zm9hbFwiLFxuICBoZXJkTGVhZGVyOiBcImhzOmhlcmRfbGVhZGVyXCIsXG4gIG1vdGhlcjogXCJoczptb3RoZXJcIixcbiAgcmVzdDogXCJoczpyZXN0XCIsXG4gIHdldDogXCJoczp3ZXRcIixcbiAgZmxpZ2h0OiBcImhzOmZsaWdodFwiLFxuICBmbHlCYXNlOiBcImhzOmZseV9iYXNlXCIsXG4gIGZseVN0OiBcImhzOmZseV9zdFwiLFxufSBhcyBjb25zdDtcblxuLy8gU2V0cyB0aGUgaG9yc2UgY29tbWFuZCBtb2RlIGFuZCBrZWVwcyB0aGUgaHNfZm9sbG93IHRhZyBpbiBzeW5jIGZvciBmYXN0IGxvb2t1cHMuXG5leHBvcnQgZnVuY3Rpb24gc2V0TW9kZShlOiBFbnRpdHksIG1vZGU6IFwiZnJlZVwiIHwgXCJzdGF5XCIgfCBcImZvbGxvd1wiKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy5tb2RlLCBtb2RlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgdHJ5IHtcbiAgICBpZiAobW9kZSA9PT0gXCJmb2xsb3dcIikgZS5hZGRUYWcoXCJoc19mb2xsb3dcIik7XG4gICAgZWxzZSBlLnJlbW92ZVRhZyhcImhzX2ZvbGxvd1wiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IFZFTFRSQVBTID0gW1xuICBcIndoaXRlXCIsIFwib3JhbmdlXCIsIFwibWFnZW50YVwiLCBcImxpZ2h0X2JsdWVcIiwgXCJ5ZWxsb3dcIiwgXCJsaW1lXCIsIFwicGlua1wiLCBcImdyYXlcIixcbiAgXCJsaWdodF9ncmF5XCIsIFwiY3lhblwiLCBcInB1cnBsZVwiLCBcImJsdWVcIiwgXCJicm93blwiLCBcImdyZWVuXCIsIFwicmVkXCIsIFwiYmxhY2tcIixcbl0gYXMgY29uc3Q7XG5cbmV4cG9ydCBmdW5jdGlvbiB2ZWx0cmFwSW5kZXgoaXRlbUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBpZiAoIWl0ZW1JZC5zdGFydHNXaXRoKFwiaHM6dmVsdHJhcF9cIikpIHJldHVybiAwO1xuICBjb25zdCBjID0gaXRlbUlkLnNsaWNlKFwiaHM6dmVsdHJhcF9cIi5sZW5ndGgpO1xuICBjb25zdCBpID0gVkVMVFJBUFMuaW5kZXhPZihjIGFzICh0eXBlb2YgVkVMVFJBUFMpW251bWJlcl0pO1xuICByZXR1cm4gaSA8IDAgPyAwIDogaSArIDE7XG59XG5cbmV4cG9ydCBjb25zdCBIT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuICAuLi5CUkVFRFMubWFwKChiKSA9PiBgaHM6JHtiLmlkfWApLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBWQU5JTExBX0hPUlNFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6aG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6ZG9ua2V5XCIsXG4gIFwibWluZWNyYWZ0Om11bGVcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsXG5dKTtcblxuZXhwb3J0IGNvbnN0IFpPTUJJRV9UWVBFUyA9IFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG5dO1xuXG5leHBvcnQgY29uc3QgTEFTU09fQUxMT1cgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25cIixcbiAgXCJtaW5lY3JhZnQ6c3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OmNhdmVfc3BpZGVyXCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6c2xpbWVcIixcbiAgXCJtaW5lY3JhZnQ6bWFnbWFfY3ViZVwiLFxuICBcIm1pbmVjcmFmdDpjb3dcIixcbiAgXCJtaW5lY3JhZnQ6cGlnXCIsXG4gIFwibWluZWNyYWZ0OnNoZWVwXCIsXG4gIFwibWluZWNyYWZ0OmNoaWNrZW5cIixcbiAgXCJtaW5lY3JhZnQ6cmFiYml0XCIsXG4gIFwibWluZWNyYWZ0OnZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OndvbGZcIixcbiAgXCJtaW5lY3JhZnQ6Y2F0XCIsXG4gIFwibWluZWNyYWZ0OnRyYWRlcl9sbGFtYVwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IEhPU1RJTEVfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJfdjJcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25cIixcbiAgXCJtaW5lY3JhZnQ6c3RyYXlcIixcbiAgXCJtaW5lY3JhZnQ6cGlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6dmluZGljYXRvclwiLFxuICBcIm1pbmVjcmFmdDpldm9jYXRpb25faWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDpjcmVlcGVyXCIsXG4gIFwibWluZWNyYWZ0OnNwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpjYXZlX3NwaWRlclwiLFxuICBcIm1pbmVjcmFmdDp3aXRjaFwiLFxuICBcIm1pbmVjcmFmdDp3b2xmXCIsXG5dKTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0RFTlkgPSBuZXcgU2V0KFtcbiAgXCJtaW5lY3JhZnQ6d2FyZGVuXCIsXG4gIFwibWluZWNyYWZ0Omlyb25fZ29sZW1cIixcbiAgXCJtaW5lY3JhZnQ6d2l0aGVyXCIsXG4gIFwibWluZWNyYWZ0OmNyZWVwZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZW5kZXJtYW5cIixcbiAgXCJtaW5lY3JhZnQ6ZW5kZXJfZHJhZ29uXCIsXG4gIFwibWluZWNyYWZ0OnBsYXllclwiLFxuICBcIm1pbmVjcmFmdDplbGRlcl9ndWFyZGlhblwiLFxuXSk7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRm9vZERlZiB7XG4gIGhlYWw6IG51bWJlcjtcbiAgYm9uZDogbnVtYmVyO1xuICBzdGFtaW5hPzogbnVtYmVyO1xuICB0aGlyc3Q/OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBGT09EUzogUmVjb3JkPHN0cmluZywgRm9vZERlZj4gPSB7XG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogeyBoZWFsOiAxMiwgYm9uZDogMC41IH0sXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjM1IH0sXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMiB9LFxuICBcIm1pbmVjcmFmdDp3aGVhdFwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMTUgfSxcbiAgXCJtaW5lY3JhZnQ6c3VnYXJcIjogeyBoZWFsOiAxLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6YnJlYWRcIjogeyBoZWFsOiA0LCBib25kOiAwLjI1IH0sXG4gIFwibWluZWNyYWZ0OmhheV9ibG9ja1wiOiB7IGhlYWw6IDIwLCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRzXCI6IHsgaGVhbDogMywgYm9uZDogMC4yNSB9LFxuICBcImhzOmNsb3ZlclwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMyB9LFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiB7IGhlYWw6IDUsIGJvbmQ6IDAuNCB9LFxuICBcImhzOm9hdF9zaGVhZlwiOiB7IGhlYWw6IDgsIGJvbmQ6IDAuNSB9LFxuICBcImhzOm9hdF9tYXNoXCI6IHsgaGVhbDogMTAsIGJvbmQ6IDAuNyB9LFxuICBcImhzOnN1Z2FyX2N1YmVcIjogeyBoZWFsOiAzLCBib25kOiAwLjUgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBCUkVFRF9GT09EOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcIm1pbmVjcmFmdDpob3JzZVwiOiBcIm1pbmVjcmFmdDphcHBsZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIjogXCJtaW5lY3JhZnQ6d2hlYXRcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiOiBcIm1pbmVjcmFmdDpjYXJyb3RcIixcbiAgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjogXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIjogXCJtaW5lY3JhZnQ6cm90dGVuX2ZsZXNoXCIsXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFNob2VEZWYge1xuICBuYW1lOiBzdHJpbmc7XG4gIGFtcDogbnVtYmVyO1xuICBkdXJhYmlsaXR5OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBTSE9FUzogUmVjb3JkPHN0cmluZywgU2hvZURlZj4gPSB7XG4gIFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogMjUwIH0sXG4gIFwiaHM6aXJvbl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxNlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDYwMCB9LFxuICBcImhzOmdvbGRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAgfSxcbiAgXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDNDXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMTgwMCB9LFxuICBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDMyMDAgfSxcbiAgXCJoczp3aW50ZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0RcdTA0NEZcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiA1MDAgfSxcbiAgXCJoczpsaWdodF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RlwiLCBhbXA6IDMsIGR1cmFiaWxpdHk6IDE0MCB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFRSQUlUUyA9IFtcbiAgeyBpZDogXCJicmF2ZVwiLCBydTogXCJcdTA0MjFcdTA0M0NcdTA0MzVcdTA0M0JcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNFXHVERDgxXCIgfSxcbiAgeyBpZDogXCJzaHlcIiwgcnU6IFwiXHUwNDFGXHUwNDQzXHUwNDMzXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REMzMFwiIH0sXG4gIHsgaWQ6IFwiY2FsbVwiLCBydTogXCJcdTA0MjFcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzlcdTA0M0RcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNDXHVERjNGXCIgfSxcbiAgeyBpZDogXCJmYXN0XCIsIHJ1OiBcIlx1MDQyMFx1MDQzNVx1MDQzN1x1MDQzMlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdTI2QTFcIiB9LFxuICB7IGlkOiBcInN0dWJib3JuXCIsIHJ1OiBcIlx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdURFQThcIiB9LFxuICB7IGlkOiBcImZyaWVuZGx5XCIsIHJ1OiBcIlx1MDQxNFx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0RcdURDOUJcIiB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdBSVRfTkFNRVMgPSBbXCJcdTA0MjhcdTA0MzBcdTA0MzNcIiwgXCJcdTA0MjBcdTA0NEJcdTA0NDFcdTA0NENcIiwgXCJcdTA0MTNcdTA0MzBcdTA0M0JcdTA0M0VcdTA0M0ZcIiwgXCJcdTA0MUFcdTA0MzBcdTA0NDBcdTA0NENcdTA0MzVcdTA0NDBcIl07XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFpdE9mKGU6IEVudGl0eSk6IHsgaWQ6IHN0cmluZzsgcnU6IHN0cmluZzsgZW1vamk6IHN0cmluZyB9IHtcbiAgY29uc3QgaWQgPSAoZS5nZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcImNhbG1cIjtcbiAgcmV0dXJuIFRSQUlUUy5maW5kKCh0KSA9PiB0LmlkID09PSBpZCkgPz8gVFJBSVRTWzJdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXNzaWduVHJhaXQoZTogRW50aXR5KTogdm9pZCB7XG4gIGlmIChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSAhPT0gdW5kZWZpbmVkKSByZXR1cm47XG4gIGNvbnN0IHQgPSBUUkFJVFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogVFJBSVRTLmxlbmd0aCldO1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQsIHQuaWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBlbnRpdHkgbWF5IG5vdCBhbGxvdyBkeW5hbWljIHByb3BlcnRpZXNcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TnVtKGU6IEVudGl0eSwga2V5OiBzdHJpbmcsIGRlZjogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGUuZ2V0RHluYW1pY1Byb3BlcnR5KGtleSk7XG4gIHJldHVybiB0eXBlb2YgdiA9PT0gXCJudW1iZXJcIiA/IHYgOiBkZWY7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgdmFsdWU6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdmFsdWUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNIb3JzZUVudGl0eShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgcmV0dXJuIEhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0JhYnkoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmlzX2JhYnlcIikgIT09IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1RhbWVkKGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICBpZiAoIWlzSG9yc2VFbnRpdHkoZSkpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBpZiAoZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfdGFtZWRcIikpIHJldHVybiB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZS5nZXREeW5hbWljUHJvcGVydHkoSy50YW1lZCkgPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYXJrVGFtZWQoZTogRW50aXR5KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50YW1lZCwgdHJ1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kT2YoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGdldE51bShlLCBLLnRydXN0LCAwKSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYm9uZExldmVsKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLmZsb29yKGJvbmRPZihlKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kU3RhcnMobGV2ZWw6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbig1LCBsZXZlbCkpO1xuICByZXR1cm4gXCJcdTI2MDVcIi5yZXBlYXQobikgKyBcIlx1MjYwNlwiLnJlcGVhdCg1IC0gbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZExhYmVsKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbiAgaWYgKGIpIHJldHVybiBiLm5hbWUucnU7XG4gIHN3aXRjaCAoZS50eXBlSWQpIHtcbiAgICBjYXNlIFwibWluZWNyYWZ0OmhvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OmRvbmtleVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDFFXHUwNDQxXHUwNDUxXHUwNDNCXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDptdWxlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUNcdTA0NDNcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMtXHUwNDQxXHUwNDNBXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDQyXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIFwiXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCI7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZW50aXR5TmFtZShlOiBFbnRpdHkpOiBzdHJpbmcge1xuICByZXR1cm4gZS5uYW1lVGFnICYmIGUubmFtZVRhZy5sZW5ndGggPiAwID8gZS5uYW1lVGFnIDogYnJlZWRMYWJlbChlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhlYWx0aE9mKGU6IEVudGl0eSk6IHsgY3VyOiBudW1iZXI7IG1heDogbnVtYmVyIH0ge1xuICB0cnkge1xuICAgIGNvbnN0IGhwID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCkgcmV0dXJuIHsgY3VyOiBocC5jdXJyZW50VmFsdWUsIG1heDogaHAuZWZmZWN0aXZlTWF4IH07XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB7IGN1cjogMSwgbWF4OiAxIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYXIodmFsdWU6IG51bWJlciwgbWF4OiBudW1iZXIsIHdpZHRoID0gMTApOiBzdHJpbmcge1xuICBjb25zdCBuID0gTWF0aC5tYXgoMCwgTWF0aC5taW4od2lkdGgsIE1hdGgucm91bmQoKHZhbHVlIC8gTWF0aC5tYXgoMSwgbWF4KSkgKiB3aWR0aCkpKTtcbiAgcmV0dXJuIFwiXHUwMEE3YVwiICsgXCJcdTI1ODhcIi5yZXBlYXQobikgKyBcIlx1MDBBNzdcIiArIFwiXHUyNTkxXCIucmVwZWF0KHdpZHRoIC0gbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvd25lck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gd29ybGQuZ2V0QWxsUGxheWVycygpLmZpbmQoKHApID0+IHAuaWQgPT09IGlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzUmlkZGVuKGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJpZGVycyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyB1bmtub3duIGFzIHsgZ2V0UmlkZXJzPzogKCkgPT4gRW50aXR5W10gfSB8IHVuZGVmaW5lZDtcbiAgICBpZiAocmlkZXJzICYmIHR5cGVvZiByaWRlcnMuZ2V0UmlkZXJzID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiByaWRlcnMuZ2V0UmlkZXJzKCkubGVuZ3RoID4gMDtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmlkZXJPZihlOiBFbnRpdHkpOiBQbGF5ZXIgfCB1bmRlZmluZWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikpIHtcbiAgICAgICAgY29uc3QgcmMgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRlYWJsZVwiKSBhcyB1bmtub3duIGFzIHsgZ2V0UmlkZXJzPzogKCkgPT4gRW50aXR5W10gfSB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKHJjICYmIHR5cGVvZiByYy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICAgIGlmIChyYy5nZXRSaWRlcnMoKS5zb21lKChyKSA9PiByLmlkID09PSBwLmlkKSkgcmV0dXJuIHA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Qm9uZERlZihlOiBFbnRpdHkpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBicmVlZE9mRW50aXR5KGUudHlwZUlkKSA/PyAoZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmhvcnNlXCIgPyBnZXRCcmVlZChcImFyYWJpYW5cIikgOiB1bmRlZmluZWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3BlZWRIb3Jpem9udGFsKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgdiA9IGUuZ2V0VmVsb2NpdHkoKTtcbiAgICByZXR1cm4gTWF0aC5zcXJ0KHYueCAqIHYueCArIHYueiAqIHYueik7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAwO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSwgTW9kYWxGb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RTdW1tYXJ5LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyBvcGVuQmFnc01lbnUsIGJhZ3NPZiB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgZ3JhbnQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7IGZsaWdodFN0YW1pbmEgfSBmcm9tIFwiLi9mbGlnaHRcIjtcblxuY29uc3QgRU5DSF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzBcIixcbiAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBmZWF0aGVyX2ZhbGxpbmc6IFwiXHUwNDFEXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQxXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIHByb2plY3RpbGVfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMlwiLFxuICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gIHRob3JuczogXCJcdTA0MjhcdTA0MzhcdTA0M0ZcdTA0NEJcIixcbiAgdW5icmVha2luZzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbn07XG5cbmZ1bmN0aW9uIGFybW9yRW5jaFRleHQoaDogYW55KTogc3RyaW5nIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSB8fCBhcnIubGVuZ3RoID09PSAwKSByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgICByZXR1cm4gYXJyLm1hcCgoZTogYW55KSA9PiBgJHtFTkNIX1JVW2UuaWRdID8/IGUuaWR9ICR7ZS5sdmx9YCkuam9pbihcIiwgXCIpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgfVxufVxuXG5mdW5jdGlvbiBjb250YWluZXJPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY291bnRJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuIDA7XG4gIGxldCBuID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCAmJiBpdC50eXBlSWQgPT09IHR5cGVJZCkgbiArPSBpdC5hbW91bnQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0YWtlSXRlbShwOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChjb3VudEl0ZW0ocCwgdHlwZUlkKSA8IGNvdW50KSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm4gZmFsc2U7XG4gIGxldCBsZWZ0ID0gY291bnQ7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gdHlwZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbGVmdCA9PT0gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuO1xuICB0cnkge1xuICAgIGMuYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5Ib3JzZU1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGNvbnN0IGJvbmQgPSBTLmJvbmRPZihoKTtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpO1xuICBjb25zdCBnYWl0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpO1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICBjb25zdCBib290ID0gUy5nZXROdW0oaCwgUy5LLnhwLCAwKTtcbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgcGFyZW50cyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlx1MjAxNFwiO1xuICBjb25zdCBrbGljaGthID0gKChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnICYmIGgubmFtZVRhZy5sZW5ndGggPiAwID8gaC5uYW1lVGFnIDogXCJcdTIwMTRcIikpO1xuICBjb25zdCB2ZWx0cmFwSWR4ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpO1xuICBjb25zdCB2ZWx0cmFwUnUgPSB2ZWx0cmFwSWR4ID4gMCA/IFMuVkVMVFJBUFNbTWF0aC5taW4oUy5WRUxUUkFQUy5sZW5ndGgsIHZlbHRyYXBJZHgpIC0gMV0gOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCBiYWdzTiA9IGJhZ3NPZihoKS5sZW5ndGg7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBjb25zdCBtb2RlID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiZnJlZVwiO1xuICBjb25zdCBtb2RlUnUgPSBtb2RlID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBtb2RlID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGNvbnN0IGZseWluZyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICBjb25zdCBzdGF0ZVJ1ID0gZmx5aW5nID8gXCJcdUQ4M0VcdURFQkQgXHUwNDEyIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzNVwiIDogcmVzdCA9PT0gMiA/IFwiXHVEODNEXHVEQ0E0IFx1MDQyMVx1MDQzRlx1MDQzOFx1MDQ0MlwiIDogcmVzdCA9PT0gMSA/IFwiXHVEODNEXHVERTM0IFx1MDQxRVx1MDQ0Mlx1MDQzNFx1MDQ0Qlx1MDQ0NVx1MDQzMFx1MDQzNVx1MDQ0MlwiIDogXCJcdTA0MTFcdTA0M0VcdTA0MzRcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzVcdTA0NDJcIjtcbiAgY29uc3Qgd2V0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgPT09IHRydWUgPyBcIlx1MDQzQ1x1MDQzRVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0RlwiIDogXCJcdTA0NDFcdTA0NDNcdTA0NDVcdTA0MzBcdTA0NEZcIjtcbiAgY29uc3QgZmx5TGluZSA9IGJyICYmIGJyLnBlcmsgPT09IFwiZ2xpZGVcIiA/IGBcXG5cdUQ4M0VcdURFQkQgXHUwNDIxXHUwNDM4XHUwNDNCXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwMEE3ZiR7ZmxpZ2h0U3RhbWluYShoKX0lIFx1MDBBNzcoXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiwgXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDM3IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzApYCA6IFwiXCI7XG5cbiAgY29uc3QgYm9keSA9IFtcbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke1MuZW50aXR5TmFtZShoKX1gLFxuICAgIGBcdTAwQTc3XHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwOiBcdTAwQTdmJHtrbGljaGthfWAsXG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke1MuYnJlZWRMYWJlbChoKX0ke2JyICYmIGJyLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWAsXG4gICAgYCR7dHJhaXQuZW1vaml9IFx1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogXHUwMEE3ZiR7dHJhaXQucnV9YCxcbiAgICBgXHUyNzY0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7Uy5ib25kU3RhcnMobHZsKX0gXHUwMEE3Nygke2JvbmQudG9GaXhlZCgxKX0vNSlgLFxuICAgIGBcdUQ4M0RcdURDNkEgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfWAsXG4gICAgYFx1Mjc2NCBcdTA0MTdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NENcdTA0MzU6IFx1MDBBN2Yke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfWAsXG4gICAgYFx1MjZBMSBcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke01hdGgucm91bmQoc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDQTcgXHUwNDE2XHUwNDMwXHUwNDM2XHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtNYXRoLnJvdW5kKHRoaXJzdCl9JWAsXG4gICAgYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6IFx1MDBBN2Yke1MuR0FJVF9OQU1FU1tnYWl0XX0gXHUwMEE3N3wgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHttb2RlUnV9YCxcbiAgICBgXHVEODNDXHVERkM2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMDogXHUwMEE3Zlx1MDQ0M1x1MDQ0MC4gJHtNYXRoLmZsb29yKGJvb3QgLyAxMCkgKyAxfSAoJHtNYXRoLmZsb29yKGJvb3QgJSAxMCl9LzEwKWAsXG4gICAgYFx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6IFx1MDBBN2Yke3Nob2UgPyBgJHtzaG9lLm5hbWV9ICgke1MuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgc2hvZS5kdXJhYmlsaXR5KX0pYCA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCxcbiAgICBgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRjogXHUwMEE3ZiR7dmVsdHJhcFJ1fSBcdTAwQTc3fCBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiBcdTAwQTdmJHtiYWdzTn0vMjdgLFxuICAgIGBcdTI3MjggXHUwNDE3XHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzODogXHUwMEE3ZiR7YXJtb3JFbmNoVGV4dChoKX1gLFxuICAgIGBcdUQ4M0RcdURFQ0YgXHUwNDIxXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHtzdGF0ZVJ1fSBcdTAwQTc3fCBcdTA0MjhcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke3dldH1gLFxuICAgIGRvd25lZCA/IFwiXHUwMEE3Y1x1MkI1MCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwISBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDM1XHUwNDUxLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDLlwiIDogXCJcIixcbiAgXVxuICAgIC5maWx0ZXIoKGwpID0+IGwubGVuZ3RoID4gMClcbiAgICAuam9pbihcIlxcblwiKSArIGZseUxpbmU7XG5cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQ0NCIFx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIilcbiAgICAuYm9keShib2R5KVxuICAgIC5idXR0b24oYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW2dhaXRdfWApXG4gICAgLmJ1dHRvbihgXHVEODNFXHVEREVEIFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogJHttb2RlUnV9YClcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEQzk2IFx1MDQxRlx1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiKVxuICAgIC5idXR0b24oXCJcdTI3MEYgXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMgKFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM1KVwiKVxuICAgIC5idXR0b24oXCJcdUQ4M0RcdURERDEgXHUwNDIxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0M1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0VcdUREOTggXHUwNDEyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEIgKFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSA0KylcIilcbiAgICAuYnV0dG9uKFwiXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCAoMjcpXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA9PT0gMCkge1xuICAgICAgICAgIGNvbnN0IG5nID0gKGdhaXQgKyAxKSAlIDQ7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIG5nKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tuZ119YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAxKSB7XG4gICAgICAgICAgY29uc3QgbmV4dCA9IG1vZGUgPT09IFwiZm9sbG93XCIgPyBcInN0YXlcIiA6IG1vZGUgPT09IFwic3RheVwiID8gXCJmcmVlXCIgOiBcImZvbGxvd1wiO1xuICAgICAgICAgIFMuc2V0TW9kZShoLCBuZXh0KTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgICAgY29uc3QgcnUgPSBuZXh0ID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBuZXh0ID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1RERFRCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6ICR7cnV9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAyKSB7XG4gICAgICAgICAgY29uc3Qgb2xkID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIDAuMTUpKTtcbiAgICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgICAgY29uc3QgbmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBpZiAobmwgIT09IG9sZCkgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6ICR7Uy5ib25kU3RhcnMobmwpfWApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gMykge1xuICAgICAgICAgIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKS50aXRsZShcIlx1MjcwRiBcdTA0MThcdTA0M0NcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpLnRleHRGaWVsZChcIlx1MDQxOFx1MDQzQ1x1MDQ0RlwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBTLmVudGl0eU5hbWUoaCkgfSkuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICAgICAgICAgIG1mLnNob3cocGxheWVyKS50aGVuKChyOiBhbnkpID0+IHtcbiAgICAgICAgICAgIGlmIChyLmNhbmNlbGVkKSByZXR1cm47XG4gICAgICAgICAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgICAgICAgICBpZiAobmFtZS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgICAgICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDQpIHtcbiAgICAgICAgICBjb25zdCBpbnYgPSBjb250YWluZXJPZihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKGhlbGQgJiYgUy5TSE9FU1toZWxkLnR5cGVJZF0pIHtcbiAgICAgICAgICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgICAgICAgICAgaGVsZC5hbW91bnQgLT0gMTtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCBoZWxkKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCBoZWxkLnR5cGVJZCk7XG4gICAgICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIFMuU0hPRVNbaGVsZC50eXBlSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6ICR7Uy5TSE9FU1toZWxkLnR5cGVJZF0ubmFtZX1gKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0MyBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzguXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDUpIHtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQ0MVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA2KSB7XG4gICAgICAgICAgaWYgKFMuYm9uZExldmVsKGgpID49IDQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGguYXBwbHlJbXB1bHNlKHsgeDogMCwgeTogMC40NSwgejogMCB9KTtcbiAgICAgICAgICAgICAgaC5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIik7XG4gICAgICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNiwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgICAgICBncmFudChwbGF5ZXIsIFwicmVhclwiKTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IDQgXHUyMDE0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLlwiKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA3KSB7XG4gICAgICAgICAgb3BlbkJhZ3NNZW51KHBsYXllciwgaCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHNob3dTY3JvbGwocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgbGlzdCA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBmYW1pbGllczogW1wiaG9yc2VcIl0gfSkuZmlsdGVyKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gIH0gY2F0Y2gge1xuICAgIGxpc3QgPSBbXTtcbiAgfVxuICBjb25zdCBsaW5lcyA9IGxpc3Quc2xpY2UoMCwgMTUpLm1hcCgoaDogYW55LCBpOiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICByZXR1cm4gYCR7aSArIDF9LiAke1MuZW50aXR5TmFtZShoKX0gXHUyMDE0ICR7Uy5icmVlZExhYmVsKGgpfSwgXHUyNzY0JHtNYXRoLmNlaWwoaHAuY3VyKX0vJHtNYXRoLmNlaWwoaHAubWF4KX0sICR7aC5oYXNUYWcoXCJoc19kb3duZWRcIikgPyBcIlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMFwiIDogXCJcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDRFXCJ9LCAoJHtNYXRoLmZsb29yKGxvYy54KX0sICR7TWF0aC5mbG9vcihsb2MueSl9LCAke01hdGguZmxvb3IobG9jLnopfSlgO1xuICB9KTtcbiAgY29uc3QgYm9keSA9IGxpbmVzLmxlbmd0aCA+IDAgPyBsaW5lcy5qb2luKFwiXFxuXCIpIDogXCJcdTA0MUZcdTA0M0VcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzdcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMlx1MDQzRVx1MDQzOFx1MDQ0NSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiO1xuICBuZXcgQWN0aW9uRm9ybURhdGEoKS50aXRsZShcIlx1RDgzRFx1RENEQyBcdTA0MjFcdTA0MzJcdTA0MzhcdTA0NDJcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5XCIpLmJvZHkoYm9keSkuYnV0dG9uKFwiT0tcIikuc2hvdyhwbGF5ZXIpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmludGVyZmFjZSBPZmZlciB7XG4gIG5hbWU6IHN0cmluZztcbiAgYmFzZTogbnVtYmVyO1xuICBpdGVtPzogc3RyaW5nO1xuICBjb3VudD86IG51bWJlcjtcbiAgYnJlZWQ/OiBzdHJpbmc7XG59XG5cbmNvbnN0IEJSRUVEU19SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYXJhYmlhbjogXCJcdTA0MTBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgYWtoYWxfdGVrZTogXCJcdTA0MTBcdTA0NDVcdTA0MzBcdTA0M0JcdTA0NDJcdTA0MzVcdTA0M0FcdTA0MzhcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgZnJpZXNpYW46IFwiXHUwNDI0XHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIHNoaXJlOiBcIlx1MDQyOFx1MDQzMFx1MDQzOVx1MDQ0MFwiLFxuICBjbHlkZXNkYWxlOiBcIlx1MDQxQVx1MDQzQlx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzOVx1MDQzQlwiLCBtdXN0YW5nOiBcIlx1MDQxQ1x1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzM1wiLCBhcHBhbG9vc2E6IFwiXHUwNDEwXHUwNDNGXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDMwXCIsIGFuZGFsdXNpYW46IFwiXHUwNDEwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsXG4gIGljZWxhbmRpYzogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgaGFmbGluZ2VyOiBcIlx1MDQyNVx1MDQzMFx1MDQzOVx1MDQ0NFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzM1x1MDQzNVx1MDQ0MFwiLFxufTtcblxuY29uc3QgVFJBREVSX09GRkVSUzogT2ZmZXJbXSA9IFtcbiAgLi4uW1xuICAgIFwiYXJhYmlhblwiLCBcImFraGFsX3Rla2VcIiwgXCJmcmllc2lhblwiLCBcInNoaXJlXCIsIFwiY2x5ZGVzZGFsZVwiLFxuICAgIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbiAgXS5tYXAoKGlkKSA9PiAoeyBuYW1lOiBgXHVEODNFXHVERDVBIFx1MDQyRlx1MDQzOVx1MDQ0Nlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHtCUkVFRFNfUlVbaWRdID8/IGlkfVx1MDBCQmAsIGJhc2U6IDEyLCBicmVlZDogaWQgfSkpLFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjNFIFx1MDQxRVx1MDQzMlx1MDQ1MVx1MDQ0MSB4NFwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOm9hdHNcIiwgY291bnQ6IDQgfSxcbiAgeyBuYW1lOiBcIlx1RDgzQ1x1REY0MCBcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDAgeDJcIiwgYmFzZTogMSwgaXRlbTogXCJoczpjbG92ZXJcIiwgY291bnQ6IDIgfSxcbiAgeyBuYW1lOiBcIlx1RDgzRVx1REQ1NSBcdTA0MjFcdTA0M0JcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDIHgyXCIsIGJhc2U6IDIsIGl0ZW06IFwiaHM6c3dlZXRfY2Fycm90XCIsIGNvdW50OiAyIH0sXG4gIHsgbmFtZTogXCJcdUQ4M0VcdURENjMgXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLCBiYXNlOiAzLCBpdGVtOiBcImhzOm9hdF9tYXNoXCIsIGNvdW50OiAxIH0sXG5dO1xuXG4vLyBUaGUgbWFya2V0IGNoYW5nZXMgcHJpY2VzIGV2ZXJ5IE1pbmVjcmFmdCBkYXkgKDAuNzV4IC4uIDEuMjV4IG9mIHRoZSBiYXNlIHByaWNlKS5cbmZ1bmN0aW9uIGRheVByaWNlKGRheTogbnVtYmVyLCBpbmRleDogbnVtYmVyLCBiYXNlOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCBoID0gTWF0aC5hYnMoTWF0aC5zaW4oZGF5ICogMTIuOTg5OCArIGluZGV4ICogNzguMjMzKSAqIDQzNzU4LjU0NTMpICUgMTtcbiAgY29uc3QgbXVsdCA9IFswLjc1LCAwLjgsIDEsIDEuMTUsIDEuMjVdW01hdGguZmxvb3IoaCAqIDUpXTtcbiAgcmV0dXJuIE1hdGgubWF4KDEsIE1hdGgucm91bmQoYmFzZSAqIG11bHQpKTtcbn1cblxuZnVuY3Rpb24gZW1lcmFsZFdvcmQobjogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbSA9IG4gJSAxMDA7XG4gIGlmIChtID49IDExICYmIG0gPD0gMTQpIHJldHVybiBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiO1xuICBjb25zdCBrID0gbiAlIDEwO1xuICByZXR1cm4gayA9PT0gMSA/IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIgOiBrID49IDIgJiYgayA8PSA0ID8gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiA6IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCI7XG59XG5cbmZ1bmN0aW9uIHNlbGxQcmljZShoOiBhbnkpOiBudW1iZXIge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBiYXNlID0gYnIgPyAxMCArIE1hdGgucm91bmQoKGJyLmhlYWx0aFswXSArIGJyLmhlYWx0aFsxXSkgLyA4KSA6IDg7XG4gIHJldHVybiBiYXNlICsgTWF0aC5yb3VuZChTLmJvbmRPZihoKSkgKiAyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlblRyYWRlck1lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGRheSA9IDA7XG4gIHRyeSB7XG4gICAgZGF5ID0gd29ybGQuZ2V0RGF5KCk7XG4gIH0gY2F0Y2gge1xuICAgIGRheSA9IDA7XG4gIH1cbiAgY29uc3Qgb2ZmZXJzID0gVFJBREVSX09GRkVSUy5tYXAoKG8sIGkpID0+ICh7IC4uLm8sIGNvc3Q6IGRheVByaWNlKGRheSwgaSwgby5iYXNlKSB9KSk7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRVx1RERGMyBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzhcdTA0MzkgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XCIpXG4gICAgLmJvZHkoXG4gICAgICBcIlx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NTFcdTA0NDIgXHUwNDRGXHUwNDM5XHUwNDQ2XHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNCwgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwLlxcblx1MDBBNzdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogXHUwMEE3YVwiICsgY291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSArXG4gICAgICAgIGBcXG5cdTAwQTc3XHUwNDI2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzNFx1MDQzRFx1MDQ0RiAoXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDRDICR7ZGF5fSkgXHUyMDE0IFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzUgXHUwNDQzXHUwNDQyXHUwNDQwXHUwNDNFLmAgKyBcIlxcblwiICsgcXVlc3RTdW1tYXJ5KHBsYXllciksXG4gICAgKTtcbiAgZm9yIChjb25zdCBvIG9mIG9mZmVycykge1xuICAgIGNvbnN0IGFycm93ID0gby5jb3N0IDwgby5iYXNlID8gXCJcdUQ4M0RcdURDQzlcIiA6IG8uY29zdCA+IG8uYmFzZSA/IFwiXHVEODNEXHVEQ0M4XCIgOiBcIlwiO1xuICAgIGZvcm0uYnV0dG9uKGAke28ubmFtZX0gXHUyMDE0ICR7by5jb3N0fSAke2VtZXJhbGRXb3JkKG8uY29zdCl9ICR7YXJyb3d9YC50cmltKCkpO1xuICB9XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQzM0IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0MzBcdTA0MzlcdTA0NDhcdTA0NDNcdTA0NEUgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MjNcdTA0MzlcdTA0NDJcdTA0MzhcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA8IG9mZmVycy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gb2ZmZXJzW3NlbF07XG4gICAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgby5jb3N0KSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKG8uYnJlZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7by5icmVlZH1gLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1REQ1QSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiAke0JSRUVEU19SVVtvLmJyZWVkXX1gKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKG8uaXRlbSkge1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBvLml0ZW0sIG8uY291bnQgPz8gMSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gb2ZmZXJzLmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSk7XG4gICAgICAgICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICAgICAgICBpZiAoIWgpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzZcdTA0MzguXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBwcmljZSA9IHNlbGxQcmljZShoKTtcbiAgICAgICAgICBjb25zdCBuYW1lID0gUy5lbnRpdHlOYW1lKGgpO1xuICAgICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgICAgaC5yZW1vdmUoKTtcbiAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgcHJpY2UpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTAwQUIke25hbWV9XHUwMEJCIFx1MDQzN1x1MDQzMCAke3ByaWNlfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuYCk7XG4gICAgICAgICAgcXVlc3RFdmVudChwbGF5ZXIsIFwic2VsbF9icmVlZFwiLCBiciA/IGJyLmlkIDogXCJcIik7XG4gICAgICAgICAgZ3JhbnQocGxheWVyLCBcInRyYWRlclwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IG9mZmVycy5sZW5ndGggKyAxKSB7XG4gICAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllcikpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuXG5pbnRlcmZhY2UgU2hvcE9mZmVyIHtcbiAgbGFiZWw6IHN0cmluZztcbiAgY29zdDogbnVtYmVyO1xuICBpdGVtOiBzdHJpbmc7XG4gIGNvdW50OiBudW1iZXI7XG59XG5cbmNvbnN0IEZBUlJJRVJfT0ZGRVJTOiBTaG9wT2ZmZXJbXSA9IFtcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMiwgaXRlbTogXCJoczpjb3BwZXJfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxNlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDQsIGl0ZW06IFwiaHM6aXJvbl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNSwgaXRlbTogXCJoczpnb2xkX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTBcdTA0M0JcdTA0M0NcdTA0MzBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA4IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA4LCBpdGVtOiBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDE0IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxNCwgaXRlbTogXCJoczpuZXRoZXJpdGVfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6d2ludGVyX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MUJcdTA0NTFcdTA0MzNcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REZDNyBcdTA0MjFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCA1IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA1LCBpdGVtOiBcImhzOnNhZGRsZV9yYWNlXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQxMVx1MDQzRVx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6c2FkZGxlX2JhdHRsZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzQ1x1REZDNyBcdTA0MTJcdTA0NENcdTA0NEVcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFIFx1MjAxNCA2IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA2LCBpdGVtOiBcImhzOnNhZGRsZV9wYWNrXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDEwIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxMCwgaXRlbTogXCJoczpzYWRkbGVfcm95YWxcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6Y29wcGVyX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCAxMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTIsIGl0ZW06IFwiaHM6ZW1lcmFsZF9ob3JzZV9hcm1vclwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MURcdTA0MzVcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgMTggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDE4LCBpdGVtOiBcImhzOm5ldGhlcml0ZV9ob3JzZV9hcm1vclwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REVBMiBcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDIgXHUyMDE0IDMgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDMsIGl0ZW06IFwiaHM6d2hpcFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REVBMiBcdTA0MUJcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUyMDE0IDQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDQsIGl0ZW06IFwiaHM6bGFzc29cIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURDREMgXHUwNDIxXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMywgaXRlbTogXCJoczpob3JzZV9zY3JvbGxcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURDQTEgXHUwNDI0XHUwNDNFXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIsIGNvc3Q6IDQsIGl0ZW06IFwiaHM6c2FkZGxlX2xhbXBcIiwgY291bnQ6IDEgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuRmFycmllck1lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVERDI4IFx1MDQxQ1x1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQ0MC1cdTA0MjhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcIilcbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NTFcdTA0NDIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRCLCBcdTA0NDFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzAsIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RSBcdTA0MzggXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCLlxcblx1MDBBNzdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogXHUwMEE3YVwiICsgY291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSArIFwiXFxuXCIgKyBxdWVzdFN1bW1hcnkocGxheWVyKSk7XG4gIGZvciAoY29uc3QgbyBvZiBGQVJSSUVSX09GRkVSUykgZm9ybS5idXR0b24oby5sYWJlbCk7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNDXHVERjNFIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAgXHUyMDE0IDIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1REZFQiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgOCBcdTA0M0FcdTA0M0VcdTA0MzZcdTA0MzggXHUyMDE0IDMgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgRkFSUklFUl9PRkZFUlMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgbyA9IEZBUlJJRVJfT0ZGRVJTW3NlbF07XG4gICAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgby5jb3N0KSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBvLml0ZW0sIG8uY291bnQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoKSB7XG4gICAgICAgICAgaWYgKHRha2VJdGVtKHBsYXllciwgXCJoczpvYXRzXCIsIDE2KSkge1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDIpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgfSBlbHNlIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGggKyAxKSB7XG4gICAgICAgICAgaWYgKHRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6bGVhdGhlclwiLCA4KSkge1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDMpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgfSBlbHNlIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDggXHUwNDNBXHUwNDNFXHUwNDM2XHUwNDM4LlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCArIDIpIHtcbiAgICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmV4cG9ydCB7IHNob3dTY3JvbGwgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBCUkVFRFMsIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBncmFudCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjdGl2ZVF1ZXN0IHtcbiAgaWQ6IHN0cmluZztcbiAgYnJlZWQ/OiBzdHJpbmc7XG4gIHByb2c6IG51bWJlcjtcbiAgZG9uZT86IGJvb2xlYW47XG4gIHRyPzogbnVtYmVyO1xuICB0ej86IG51bWJlcjtcbiAgdDA/OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBRdWVzdERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiAocTogQWN0aXZlUXVlc3QpID0+IHN0cmluZztcbiAgZGVzYzogKHE6IEFjdGl2ZVF1ZXN0KSA9PiBzdHJpbmc7XG4gIG5lZWQ6IG51bWJlcjtcbiAgZW1lcmFsZHM6IG51bWJlcjtcbiAgcmV3YXJkOiBbc3RyaW5nLCBudW1iZXJdW107XG59XG5cbmNvbnN0IE5PUk1BTF9CUkVFRFMgPSBbXG4gIFwiYXJhYmlhblwiLCBcImFraGFsX3Rla2VcIiwgXCJmcmllc2lhblwiLCBcInNoaXJlXCIsIFwiY2x5ZGVzZGFsZVwiLFxuICBcIm11c3RhbmdcIiwgXCJhcHBhbG9vc2FcIiwgXCJhbmRhbHVzaWFuXCIsIFwiaWNlbGFuZGljXCIsIFwiaGFmbGluZ2VyXCIsXG5dO1xuXG5jb25zdCBRVUVTVFM6IFF1ZXN0RGVmW10gPSBbXG4gIHtcbiAgICBpZDogXCJvYXRzXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDNEXHUwNDM1XHUwNDQxXHUwNDM4IDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDNFXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4IDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCAoXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDUxXHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDFcdTA0MzVcdTA0M0NcdTA0NEZcdTA0M0QgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwLCBcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0QikgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQzNVx1MDQ0MVx1MDQzOCBcdTA0MzVcdTA0MzNcdTA0M0UuXCIsXG4gICAgbmVlZDogMTYsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6c3VnYXJfY3ViZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJ6b21iaWVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0MzkgXHUwNDM3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4IFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRVwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDExXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0MzIgXHUwNDM3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LCBcdTA0M0FcdTA0MzBcdTA0MzRcdTA0MzBcdTA0MzJcdTA0NDBcdTA0MzAsIFx1MDQ0M1x1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Ri5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInJpZGVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzVcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIDQwMCBcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzJcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzOCBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0Mzg6IFx1MDQzRlx1MDQ0M1x1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0MzQgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXHUwNDNDIFx1MDQ0MVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDFcdTA0MzBcdTA0M0MuXCIsXG4gICAgbmVlZDogNDAwLFxuICAgIGVtZXJhbGRzOiA1LFxuICAgIHJld2FyZDogW1tcImhzOm9hdF9tYXNoXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInNlbGxfYnJlZWRcIixcbiAgICB0aXRsZTogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke2JyZWVkUnUocS5icmVlZCl9XHUwMEJCYCxcbiAgICBkZXNjOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzVcdTA0M0NcdTA0NDMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7YnJlZWRSdShxLmJyZWVkKX1cdTAwQkIuYCxcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA2LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsIDNdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInNhdmVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MjFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzggXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDM1XHUwNDUxIFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0M0VcdTA0MzNcdTA0MzguXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNSxcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcIm15dGhpY1wiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzOSBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0MzVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcdTA0MzAsIFx1MDQzRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MVx1MDQzMCwgXHUwNDM4XHUwNDNEXHUwNDQ0XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0JcdTA0NDNcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ0XHUwNDMwXHUwNDNEXHUwNDQyXHUwNDNFXHUwNDNDXHUwNDMwLlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDEwLFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl0sIFtcImhzOm15dGhpY19ob3JuXCIsIDFdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcImZlZWQ1XCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5XCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDMyXHUwNDNBXHUwNDQzXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRGXHUwNDNDXHUwNDM4OiBcdTA0NEZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0UsIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QywgXHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQxLCBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDAsIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMC5cIixcbiAgICBuZWVkOiA1LFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOnN1Z2FyX2N1YmVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiY2FyYXZhblwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzBcdTA0M0QgXHUwNDM0XHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzOFwiLFxuICAgIGRlc2M6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4IFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQ0M1x1MDQ0RSBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0NDMgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRCBcdTA0M0EgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDM1IFggJHtNYXRoLnJvdW5kKHEudHIgPz8gMCl9LCBaICR7TWF0aC5yb3VuZChxLnR6ID8/IDApfS5gLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDgsXG4gICAgcmV3YXJkOiBbW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV0sIFtcImhzOm9hdF9tYXNoXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcImZvYWxcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDE2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBIFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDMzXHUwNDM1LiBcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0VcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM2XHUwNDM1LlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDYsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXV0sXG4gIH0sXG5dO1xuXG5mdW5jdGlvbiBzcGF3bkxvc3RGb2FsKHBsYXllcjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3Qgbm9ybWFsID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuICAgIGNvbnN0IGJyID0gbm9ybWFsW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIG5vcm1hbC5sZW5ndGgpXTtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMzIgKyBNYXRoLnJhbmRvbSgpICogMjA7XG4gICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKGxvYy54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeiA9IE1hdGguZmxvb3IobG9jLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICBsZXQgeSA9IE1hdGguZmxvb3IobG9jLnkpO1xuICAgIGNvbnN0IGRpbSA9IHBsYXllci5kaW1lbnNpb247XG4gICAgZm9yIChsZXQgZHkgPSAxMjsgZHkgPj0gLTEyOyBkeS0tKSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeCwgeTogTWF0aC5mbG9vcihsb2MueSkgKyBkeSwgeiB9KTtcbiAgICAgIGlmIChiICYmIGIuaXNTb2xpZCkge1xuICAgICAgICB5ID0gTWF0aC5mbG9vcihsb2MueSkgKyBkeSArIDE7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBmb2FsID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeDogeCArIDAuNSwgeSwgejogeiArIDAuNSB9KTtcbiAgICB0cnkge1xuICAgICAgZm9hbC50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZm9hbC5hZGRUYWcoXCJoc19sb3N0X2ZvYWxcIik7XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsLCBwbGF5ZXIuaWQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBmb2FsLm5hbWVUYWcgPSBcIlx1MDQxRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0FcIjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBjb25zdCBucyA9IHggPiBsb2MueCA/ICh6ID4gbG9jLnogPyBcIlx1MDQ0RVx1MDQzM1x1MDQzRS1cdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0FcIiA6IFwiXHUwNDQxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNFLVx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQVwiKSA6ICh6ID4gbG9jLnogPyBcIlx1MDQ0RVx1MDQzM1x1MDQzRS1cdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIiA6IFwiXHUwNDQxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNFLVx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiKTtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MTZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzMiAke01hdGgucm91bmQoZGlzdCl9IFx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0NSBcdTA0M0RcdTA0MzAgJHtuc30gKFggJHt4fSwgWiAke3p9KS5gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYnJlZWRSdShpZDogc3RyaW5nIHwgdW5kZWZpbmVkKTogc3RyaW5nIHtcbiAgaWYgKCFpZCkgcmV0dXJuIFwiP1wiO1xuICBjb25zdCBiID0gZ2V0QnJlZWQoaWQpO1xuICByZXR1cm4gYiA/IGIubmFtZS5ydSA6IGlkO1xufVxuXG5mdW5jdGlvbiBkZWZPZihpZDogc3RyaW5nKTogUXVlc3REZWYgfCB1bmRlZmluZWQge1xuICByZXR1cm4gUVVFU1RTLmZpbmQoKHEpID0+IHEuaWQgPT09IGlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFF1ZXN0KHBsYXllcjogYW55KTogQWN0aXZlUXVlc3QgfCB1bmRlZmluZWQge1xuICBjb25zdCByYXcgPSBwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5xdWVzdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIXJhdykgcmV0dXJuIHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBjb25zdCBxID0gSlNPTi5wYXJzZShyYXcpIGFzIEFjdGl2ZVF1ZXN0O1xuICAgIHJldHVybiBxICYmIHR5cGVvZiBxLmlkID09PSBcInN0cmluZ1wiID8gcSA6IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlUXVlc3QocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0IHwgdW5kZWZpbmVkKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksucXVlc3QsIHEgPyBKU09OLnN0cmluZ2lmeShxKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHFDb3VudChwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICB0cnkge1xuICAgIGNvbnN0IGMgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGlmICghYykgcmV0dXJuIDA7XG4gICAgbGV0IG4gPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0ICYmIGl0LnR5cGVJZCA9PT0gdHlwZUlkKSBuICs9IGl0LmFtb3VudDtcbiAgICB9XG4gICAgcmV0dXJuIG47XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAwO1xuICB9XG59XG5cbmZ1bmN0aW9uIHFUYWtlKHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICBpZiAocUNvdW50KHBsYXllciwgdHlwZUlkKSA8IGNvdW50KSByZXR1cm4gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgYyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgaWYgKCFjKSByZXR1cm4gZmFsc2U7XG4gICAgbGV0IGxlZnQgPSBjb3VudDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZSAmJiBsZWZ0ID4gMDsgaSsrKSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSB0eXBlSWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgfVxuICAgICAgbGVmdCAtPSB0YWtlO1xuICAgIH1cbiAgICByZXR1cm4gbGVmdCA9PT0gMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHFHaXZlKHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQ6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI/LmFkZEl0ZW0obmV3IEl0ZW1TdGFjayh0eXBlSWQsIGNvdW50KSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHByb2dyZXNzT2YocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogbnVtYmVyIHtcbiAgaWYgKHEuaWQgPT09IFwib2F0c1wiKSByZXR1cm4gTWF0aC5taW4oMTYsIHFDb3VudChwbGF5ZXIsIFwiaHM6b2F0c1wiKSk7XG4gIHJldHVybiBNYXRoLm1pbihkZWZPZihxLmlkKT8ubmVlZCA/PyAxLCBxLnByb2cpO1xufVxuXG5mdW5jdGlvbiBpc0RvbmUocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogYm9vbGVhbiB7XG4gIHJldHVybiBxLmRvbmUgPT09IHRydWUgfHwgcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpID49IChkZWZPZihxLmlkKT8ubmVlZCA/PyAxKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHF1ZXN0RXZlbnQocGxheWVyOiBhbnksIGtpbmQ6IHN0cmluZywgZGF0YT86IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSByZXR1cm47XG4gIGxldCBjaGFuZ2VkID0gZmFsc2U7XG4gIGNvbnN0IG1hdGNoID0gcS5pZCA9PT0ga2luZCB8fCAocS5pZCA9PT0gXCJmZWVkNVwiICYmIGtpbmQgPT09IFwiZmVlZFwiKTtcbiAgaWYgKG1hdGNoKSB7XG4gICAgaWYgKGtpbmQgPT09IFwic2VsbF9icmVlZFwiKSB7XG4gICAgICBpZiAoZGF0YSAmJiBxLmJyZWVkID09PSBkYXRhKSB7XG4gICAgICAgIHEucHJvZyA9IDE7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gXCJmZWVkXCIpIHtcbiAgICAgIGlmICghcS5kb25lKSB7XG4gICAgICAgIHEucHJvZyA9IE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDUsIHEucHJvZyArIDEpO1xuICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgIT09IFwicmlkZVwiICYmICFxLmRvbmUpIHtcbiAgICAgIHEucHJvZyA9IDE7XG4gICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICB9XG4gIH1cbiAgaWYgKGNoYW5nZWQpIHtcbiAgICBjb25zdCBkb25lID0gaXNEb25lKHBsYXllciwgcSk7XG4gICAgaWYgKGRvbmUpIHEuZG9uZSA9IHRydWU7XG4gICAgc2F2ZVF1ZXN0KHBsYXllciwgcSk7XG4gICAgaWYgKGRvbmUpIG5vdGlmeURvbmUocGxheWVyLCBxKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBub3RpZnlEb25lKHBsYXllcjogYW55LCBxOiBBY3RpdmVRdWVzdCk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzA1IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0Q6ICR7ZCA/IGQudGl0bGUocSkgOiBxLmlkfS4gXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzNVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQ0MyFgKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tRdWVzdHMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBsZXQgbW91bnRlZCA9IGZhbHNlO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICAgIG1vdW50ZWQgPSAhIShyICYmIHIuZW50aXR5UmlkaW5nT24pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbW91bnRlZCA9IGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBsb2MgPSBwLmxvY2F0aW9uO1xuICAgIGxldCBsYXN0OiBudW1iZXJbXSB8IHVuZGVmaW5lZDtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gcC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RQb3MpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChyYXcpIGxhc3QgPSByYXcuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGFzdCA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgY29uc3QgcSA9IGdldFF1ZXN0KHApO1xuICAgIGlmIChtb3VudGVkICYmIGxhc3QgJiYgcSAmJiBxLmlkID09PSBcInJpZGVcIiAmJiAhcS5kb25lKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsb2MueCAtIGxhc3RbMF0pICoqIDIgKyAobG9jLnogLSBsYXN0WzJdKSAqKiAyKTtcbiAgICAgIGlmIChkID4gMC41ICYmIGQgPCAyNSkge1xuICAgICAgICBxLnByb2cgPSBNYXRoLnJvdW5kKChxLnByb2cgKyBkKSAqIDEwKSAvIDEwO1xuICAgICAgICBpZiAocS5wcm9nID49IDQwMCkge1xuICAgICAgICAgIHEuZG9uZSA9IHRydWU7XG4gICAgICAgICAgbm90aWZ5RG9uZShwLCBxKTtcbiAgICAgICAgfVxuICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChtb3VudGVkICYmIHEgJiYgcS5pZCA9PT0gXCJvYXRzXCIgJiYgIXEuZG9uZSkge1xuICAgICAgLy8gb2F0cyBwcm9ncmVzcyBpcyBjb3VudGVkIGZyb20gdGhlIGludmVudG9yeSB3aGVuIG5lZWRlZFxuICAgIH1cbiAgICBpZiAobW91bnRlZCAmJiBxICYmIHEuaWQgPT09IFwiY2FyYXZhblwiICYmICFxLmRvbmUgJiYgcS50ciAhPT0gdW5kZWZpbmVkICYmIHEudHogIT09IHVuZGVmaW5lZCkge1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgobG9jLnggLSBxLnRyKSAqKiAyICsgKGxvYy56IC0gcS50eikgKiogMik7XG4gICAgICBpZiAoZCA8IDgpIHtcbiAgICAgICAgbGV0IHB1bGw6IGFueTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBoID0gKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnkpPy5lbnRpdHlSaWRpbmdPbjtcbiAgICAgICAgICBwdWxsID0gaD8uZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wdWxsKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgcHVsbCA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAocHVsbCkge1xuICAgICAgICAgIHEuZG9uZSA9IHRydWU7XG4gICAgICAgICAgbm90aWZ5RG9uZShwLCBxKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MjJcdTA0NEIgXHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzNSEgXHUwNDFEXHUwNDNFIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChxICYmIHEuaWQgPT09IFwiZm9hbFwiICYmICFxLmRvbmUpIHtcbiAgICAgIGxldCBmb2FsOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBmb2FsID0gcC5kaW1lbnNpb25cbiAgICAgICAgICAuZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sb3N0X2ZvYWxcIl0sIGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiA5MCB9KVxuICAgICAgICAgIC5maW5kKChlOiBhbnkpID0+IGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsKSA9PT0gcC5pZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgZm9hbCA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmICghZm9hbCkge1xuICAgICAgICBpZiAoIXEudDAgfHwgRGF0ZS5ub3coKSAtIHEudDAgPiAzMDAwMCkge1xuICAgICAgICAgIHNwYXduTG9zdEZvYWwocCk7XG4gICAgICAgICAgcS50MCA9IERhdGUubm93KCk7XG4gICAgICAgICAgc2F2ZVF1ZXN0KHAsIHEpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkeCA9IGZvYWwubG9jYXRpb24ueCAtIGxvYy54O1xuICAgICAgICBjb25zdCBkeiA9IGZvYWwubG9jYXRpb24ueiAtIGxvYy56O1xuICAgICAgICBpZiAoZHggKiBkeCArIGR6ICogZHogPCAzNikge1xuICAgICAgICAgIHEuZG9uZSA9IHRydWU7XG4gICAgICAgICAgbm90aWZ5RG9uZShwLCBxKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHAuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UG9zLCBgJHtsb2MueH0sJHtsb2MueX0sJHtsb2Muen1gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RTdW1tYXJ5KHBsYXllcjogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkgcmV0dXJuIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3Zlx1MDQzRFx1MDQzNVx1MDQ0MiAoXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzApXCI7XG4gIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgaWYgKCFkKSByZXR1cm4gXCJcIjtcbiAgY29uc3QgcHJvZyA9IHByb2dyZXNzT2YocGxheWVyLCBxKTtcbiAgY29uc3QgbWFyayA9IGlzRG9uZShwbGF5ZXIsIHEpID8gXCJcdTAwQTdhXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzQSBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0NDdcdTA0MzVcIiA6IGBcdTAwQTdlJHtNYXRoLmZsb29yKHByb2cpfS8ke2QubmVlZH1gO1xuICByZXR1cm4gYFx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDI6IFx1MDBBN2Yke2QudGl0bGUocSl9IFx1MDBBNzcoJHttYXJrfVx1MDBBNzcpYDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBsYXN0ID0gXCJcIjtcbiAgdHJ5IHtcbiAgICBsYXN0ID0gKHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlwiO1xuICB9IGNhdGNoIHtcbiAgICBsYXN0ID0gXCJcIjtcbiAgfVxuICBjb25zdCBwb29sID0gUVVFU1RTLmZpbHRlcigocSkgPT4gcS5pZCAhPT0gbGFzdCk7XG4gIGNvbnN0IGQgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gIGNvbnN0IHE6IEFjdGl2ZVF1ZXN0ID0geyBpZDogZC5pZCwgcHJvZzogMCB9O1xuICBpZiAoZC5pZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHEuYnJlZWQgPSBOT1JNQUxfQlJFRURTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE5PUk1BTF9CUkVFRFMubGVuZ3RoKV07XG4gIGlmIChkLmlkID09PSBcImNhcmF2YW5cIikge1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAxMTAgKyBNYXRoLnJhbmRvbSgpICogNzA7XG4gICAgcS50ciA9IE1hdGgucm91bmQocGxheWVyLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBxLnR6ID0gTWF0aC5yb3VuZChwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICB9XG4gIGlmIChkLmlkID09PSBcImZvYWxcIikgcS50MCA9IERhdGUubm93KCk7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHEpO1xuICBpZiAoZC5pZCA9PT0gXCJmb2FsXCIpIHNwYXduTG9zdEZvYWwocGxheWVyKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UXVlc3QsIGQuaWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0RDIFx1MDQxRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDI6ICR7ZC50aXRsZShxKX1gKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHR1cm5JblF1ZXN0KHBsYXllcjogYW55KTogYm9vbGVhbiB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MjMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDMwLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICBpZiAoIWQpIHJldHVybiBmYWxzZTtcbiAgaWYgKCFpc0RvbmUocGxheWVyLCBxKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDE1XHUwNDQ5XHUwNDUxIFx1MDQzRFx1MDQzNSBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0U6ICR7TWF0aC5mbG9vcihwcm9ncmVzc09mKHBsYXllciwgcSkpfS8ke2QubmVlZH1gKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgaWYgKHEuaWQgPT09IFwib2F0c1wiICYmICFxVGFrZShwbGF5ZXIsIFwiaHM6b2F0c1wiLCBkLm5lZWQpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCBcdTA0MzIgXHUwNDM4XHUwNDNEXHUwNDMyXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM1LlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcUdpdmUocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIGQuZW1lcmFsZHMpO1xuICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgZC5yZXdhcmQpIHFHaXZlKHBsYXllciwgaWQsIG4pO1xuICBzYXZlUXVlc3QocGxheWVyLCB1bmRlZmluZWQpO1xuICBpZiAocS5pZCA9PT0gXCJmb2FsXCIpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZm9hbCA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbG9zdF9mb2FsXCJdLCBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTIgfSlcbiAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwpID09PSBwbGF5ZXIuaWQpO1xuICAgICAgaWYgKGZvYWwpIHtcbiAgICAgICAgZm9hbC5yZW1vdmVUYWcoXCJoc19sb3N0X2ZvYWxcIik7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsLCB1bmRlZmluZWQpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgIFMuc2V0TnVtKGZvYWwsIFMuSy50cnVzdCwgMik7XG4gICAgICAgIGZvYWwubmFtZVRhZyA9IFwiXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDUxXHUwNDNEXHUwNDRCXHUwNDQ4XCI7XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGZvYWwubG9jYXRpb24ueCwgeTogZm9hbC5sb2NhdGlvbi55ICsgMSwgejogZm9hbC5sb2NhdGlvbi56IH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGdyYW50KHBsYXllciwgXCJmb2FsX2ZvdW5kXCIpO1xuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNiBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDQxXHUwNDM0XHUwNDMwXHUwNDNEISBcdTA0MURcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6ICR7ZC5lbWVyYWxkc30gXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzguYCk7XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlblF1ZXN0TWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0QiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0MzhcIik7XG4gIGlmIChxKSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIGlmIChkKSB7XG4gICAgICBjb25zdCBkb25lID0gaXNEb25lKHBsYXllciwgcSk7XG4gICAgICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICAgICAgZm9ybVxuICAgICAgICAuYm9keShcbiAgICAgICAgICBgXHUwMEE3bCR7ZC50aXRsZShxKX1cXG5cdTAwQTdyXHUwMEE3NyR7ZC5kZXNjKHEpfVxcblxcblx1MDBBNzdcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzNcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDE6ICR7ZG9uZSA/IFwiXHUwMEE3YVx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRVwiIDogYFx1MDBBN2Uke01hdGguZmxvb3IocHJvZyl9LyR7ZC5uZWVkfWB9XFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogXHUwMEE3YSR7ZC5lbWVyYWxkc30gXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXHUwMEE3N2AgK1xuICAgICAgICAgICAgKGQucmV3YXJkLmxlbmd0aCA+IDAgPyBcIiBcdTA0MzggXCIgKyBkLnJld2FyZC5tYXAoKFtpZCwgbl0pID0+IGAke2lkLnJlcGxhY2UoXCJtaW5lY3JhZnQ6XCIsIFwiXCIpLnJlcGxhY2UoXCJoczpcIiwgXCJcIil9IHgke259YCkuam9pbihcIiwgXCIpIDogXCJcIiksXG4gICAgICAgIClcbiAgICAgICAgLmJ1dHRvbihkb25lID8gXCJcdTI3MDUgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiIDogXCJcdTIzRjMgXHUwNDE1XHUwNDQ5XHUwNDUxIFx1MDQzRFx1MDQzNSBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0VcIilcbiAgICAgICAgLmJ1dHRvbihcIlx1MjFBOSBcdTA0MUVcdTA0NDJcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYgXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzMFwiKVxuICAgICAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgICAgIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGlmIChyZXMuc2VsZWN0aW9uID09PSAwKSB0dXJuSW5RdWVzdChwbGF5ZXIpO1xuICAgICAgICAgICAgZWxzZSBpZiAocmVzLnNlbGVjdGlvbiA9PT0gMSkge1xuICAgICAgICAgICAgICBzYXZlUXVlc3QocGxheWVyLCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDUxXHUwNDNELlwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cbiAgZm9ybVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0MzVcdTA0NDIuIFx1MDQxMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0M0VcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MjAxNCBcdTA0M0RcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRFx1RENEQyBcdTA0MTJcdTA0MzdcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiKVxuICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChyZXMuc2VsZWN0aW9uID09PSAwKSBhY2NlcHRSYW5kb21RdWVzdChwbGF5ZXIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cbiIsICJpbXBvcnQgeyBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgeyBCUkVFRFMgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcblxuZXhwb3J0IGludGVyZmFjZSBBY2hEZWYge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBkZXNjOiBzdHJpbmc7XG4gIHhwOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBBQ0hJRVZFTUVOVFM6IEFjaERlZltdID0gW1xuICB7IGlkOiBcImZpcnN0X3JpZGVcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzN1x1MDQzMFx1MDQzNVx1MDQzN1x1MDQzNFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy5cIiwgeHA6IDE1IH0sXG4gIHsgaWQ6IFwidGh1bmRlclwiLCB0aXRsZTogXCJcdTA0MUVcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzBcdTA0M0IgXHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNDLVx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RlwiLCBkZXNjOiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzOSBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDMwLlwiLCB4cDogNTAgfSxcbiAgeyBpZDogXCJ0YW1lclwiLCB0aXRsZTogXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzhcdTA0M0IgXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QlwiLCBkZXNjOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOCAxMCBcdTA0M0VcdTA0MzFcdTA0NEJcdTA0NDdcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIiwgeHA6IDE1MCB9LFxuICB7IGlkOiBcInJlYXJcIiwgdGl0bGU6IFwiXHUwNDFEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QlwiLCBkZXNjOiBcIlx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzQ1x1MDQzOCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1LlwiLCB4cDogMjAgfSxcbiAgeyBpZDogXCJicmVlZGVyXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0FcIiwgZGVzYzogXCJcdTA0MUZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0NDdcdTA0MzggXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNBXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzRcdTA0MzJcdTA0NDNcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiLCB4cDogNDAgfSxcbiAgeyBpZDogXCJjYXJ0XCIsIHRpdGxlOiBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRFwiLCBkZXNjOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0FcdTA0NDMgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIiwgeHA6IDI1IH0sXG4gIHsgaWQ6IFwiZm9hbF9mb3VuZFwiLCB0aXRsZTogXCJcdTA0MjFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDRGXHUwNDQyXCIsIGRlc2M6IFwiXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0My5cIiwgeHA6IDMwIH0sXG4gIHsgaWQ6IFwidHJhZGVyXCIsIHRpdGxlOiBcIlx1MDQyMlx1MDQzRVx1MDQ0MFx1MDQzM1x1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0NlwiLCBkZXNjOiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM1XHUwNDNDXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0My5cIiwgeHA6IDMwIH0sXG4gIHsgaWQ6IFwibGVnZW5kXCIsIHRpdGxlOiBcIlx1MDQxQlx1MDQzNVx1MDQzM1x1MDQzNVx1MDQzRFx1MDQzNFx1MDQzMCBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0MzhcIiwgZGVzYzogXCJcdTA0MjFcdTA0M0VcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYuXCIsIHhwOiAxMDAgfSxcbl07XG5cbmNvbnN0IE5PUk1BTF9CUkVFRF9JRFMgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCkubWFwKChiKSA9PiBiLmlkKTtcblxuZnVuY3Rpb24gbG9hZChwbGF5ZXI6IGFueSk6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIHt9O1xuICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgcmV0dXJuIGRhdGEgJiYgdHlwZW9mIGRhdGEgPT09IFwib2JqZWN0XCIgPyBkYXRhIDoge307XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7fTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlKHBsYXllcjogYW55LCBkYXRhOiBSZWNvcmQ8c3RyaW5nLCBib29sZWFuPik6IHZvaWQge1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmFjaCwgSlNPTi5zdHJpbmdpZnkoZGF0YSkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGFzQWNoKHBsYXllcjogYW55LCBpZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiBsb2FkKHBsYXllcilbaWRdID09PSB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ3JhbnQocGxheWVyOiBhbnksIGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFwbGF5ZXIgfHwgdHlwZW9mIHBsYXllci5nZXREeW5hbWljUHJvcGVydHkgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuICBjb25zdCBkZWYgPSBBQ0hJRVZFTUVOVFMuZmluZCgoYSkgPT4gYS5pZCA9PT0gaWQpO1xuICBpZiAoIWRlZikgcmV0dXJuO1xuICBjb25zdCBkYXRhID0gbG9hZChwbGF5ZXIpO1xuICBpZiAoZGF0YVtpZF0pIHJldHVybjtcbiAgZGF0YVtpZF0gPSB0cnVlO1xuICBzYXZlKHBsYXllciwgZGF0YSk7XG4gIHRyeSB7XG4gICAgcGxheWVyLmFkZEV4cGVyaWVuY2UoZGVmLnhwKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgdHJ5IHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM2IFx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogJHtkZWYudGl0bGV9ICgrJHtkZWYueHB9IFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzMClgKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmxldmVsdXBcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChpZCAhPT0gXCJsZWdlbmRcIikge1xuICAgIGNvbnN0IHRvdGFsID0gQUNISUVWRU1FTlRTLmZpbHRlcigoYSkgPT4gYS5pZCAhPT0gXCJsZWdlbmRcIikuZXZlcnkoKGEpID0+IGxvYWQocGxheWVyKVthLmlkXSA9PT0gdHJ1ZSk7XG4gICAgaWYgKHRvdGFsKSBncmFudChwbGF5ZXIsIFwibGVnZW5kXCIpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRhbWVkQnJlZWRzKHBsYXllcjogYW55KTogc3RyaW5nW10ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmJyZWVkcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIHJldHVybiBBcnJheS5pc0FycmF5KGFycikgPyBhcnIuZmlsdGVyKCh4KSA9PiB0eXBlb2YgeCA9PT0gXCJzdHJpbmdcIikgOiBbXTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRUYW1lZEJyZWVkKHBsYXllcjogYW55LCBicmVlZElkOiBzdHJpbmcgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgaWYgKCFwbGF5ZXIgfHwgIWJyZWVkSWQpIHJldHVybjtcbiAgaWYgKCFOT1JNQUxfQlJFRURfSURTLmluY2x1ZGVzKGJyZWVkSWQpKSByZXR1cm47XG4gIGNvbnN0IGxpc3QgPSB0YW1lZEJyZWVkcyhwbGF5ZXIpO1xuICBpZiAobGlzdC5pbmNsdWRlcyhicmVlZElkKSkgcmV0dXJuO1xuICBsaXN0LnB1c2goYnJlZWRJZCk7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYnJlZWRzLCBKU09OLnN0cmluZ2lmeShsaXN0KSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChOT1JNQUxfQlJFRURfSURTLmV2ZXJ5KChpZCkgPT4gbGlzdC5pbmNsdWRlcyhpZCkpKSBncmFudChwbGF5ZXIsIFwidGFtZXJcIik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRSaWRlKHBsYXllcjogYW55LCBicjogeyBpZD86IHN0cmluZzsgbXl0aGljYWw/OiBib29sZWFuIH0gfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgZ3JhbnQocGxheWVyLCBcImZpcnN0X3JpZGVcIik7XG4gIGlmIChiciAmJiBici5teXRoaWNhbCkgZ3JhbnQocGxheWVyLCBcInRodW5kZXJcIik7XG4gIGlmIChiciAmJiBici5pZCkgcmVjb3JkVGFtZWRCcmVlZChwbGF5ZXIsIGJyLmlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5BY2hpZXZlbWVudHNNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRhdGEgPSBsb2FkKHBsYXllcik7XG4gIGNvbnN0IGxpbmVzID0gQUNISUVWRU1FTlRTLm1hcCgoYSkgPT4gYCR7ZGF0YVthLmlkXSA/IFwiXHUwMEE3YVx1MjcxNFwiIDogXCJcdTAwQTc3XHUyNzE2XCJ9IFx1MDBBN2Yke2EudGl0bGV9IFx1MDBBNzcoKyR7YS54cH0gXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDMwKVxcblx1MDBBNzcgICAke2EuZGVzY31gKTtcbiAgY29uc3QgZG9uZSA9IEFDSElFVkVNRU5UUy5maWx0ZXIoKGEpID0+IGRhdGFbYS5pZF0pLmxlbmd0aDtcbiAgY29uc3QgYm9keSA9IGBcdTAwQTc3XHUwNDEyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFOiBcdTAwQTdlJHtkb25lfS8ke0FDSElFVkVNRU5UUy5sZW5ndGh9XFxuXFxuJHtsaW5lcy5qb2luKFwiXFxuXCIpfWA7XG4gIG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKFwiXHVEODNDXHVERkM2IFx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RlwiKS5ib2R5KGJvZHkpLmJ1dHRvbihcIk9LXCIpLnNob3cocGxheWVyKS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xuICBzeXN0ZW0ucnVuKCgpID0+IHVuZGVmaW5lZCk7XG59XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSwgTW9kYWxGb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgb3BlbkFjaGlldmVtZW50c01lbnUgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcblxuY29uc3QgSVRFTV9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiOiBcIlx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzOFwiLFxuICBcIm1pbmVjcmFmdDpjb2JibGVzdG9uZVwiOiBcIlx1MDQxMVx1MDQ0M1x1MDQzQlx1MDQ0Qlx1MDQzNlx1MDQzRFx1MDQzOFx1MDQzQVwiLFxuICBcIm1pbmVjcmFmdDphcHBsZVwiOiBcIlx1MDQyRlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVwiLFxuICBcIm1pbmVjcmFmdDpicmVhZFwiOiBcIlx1MDQyNVx1MDQzQlx1MDQzNVx1MDQzMVwiLFxuICBcIm1pbmVjcmFmdDp3aGVhdFwiOiBcIlx1MDQxRlx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQzMFwiLFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogXCJcdTA0MjFcdTA0M0RcdTA0M0VcdTA0M0YgXHUwNDQxXHUwNDM1XHUwNDNEXHUwNDMwXCIsXG4gIFwibWluZWNyYWZ0OmVtZXJhbGRcIjogXCJcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcIixcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IFwiXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM1IFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVwiLFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IFwiXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogXCJcdTA0MUNcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJtaW5lY3JhZnQ6c2FkZGxlXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmxlYXRoZXJcIjogXCJcdTA0MUFcdTA0M0VcdTA0MzZcdTA0MzBcIixcbiAgXCJoczpvYXRzXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDUxXHUwNDQxXCIsXG4gIFwiaHM6b2F0X3NlZWRzXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMFwiLFxuICBcImhzOm9hdF9zaGVhZlwiOiBcIlx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0M0ZcIixcbiAgXCJoczpvYXRfbWFzaFwiOiBcIlx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzBcIixcbiAgXCJoczpjbG92ZXJcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcIixcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogXCJcdTA0MjFcdTA0M0JcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwiaHM6c3VnYXJfY3ViZVwiOiBcIlx1MDQyMVx1MDQzMFx1MDQ0NVx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0NDNcdTA0MzFcdTA0MzhcdTA0M0FcIixcbn07XG5cbmZ1bmN0aW9uIGl0ZW1SdSh0eXBlSWQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBJVEVNX1JVW3R5cGVJZF0gPz8gdHlwZUlkLnJlcGxhY2UoXCJtaW5lY3JhZnQ6XCIsIFwiXCIpLnJlcGxhY2UoXCJoczpcIiwgXCJcIik7XG59XG5cbmZ1bmN0aW9uIGhlbGRDb250YWluZXIocGxheWVyOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbi8vIEtlZXBzIHZpc3VhbCBwcm9wZXJ0aWVzIG9mIHRoZSBob3JzZSBpbiBzeW5jIHdpdGggaXRzIGdlYXIgZm9yIHRoZSByZXNvdXJjZSBwYWNrLlxuZXhwb3J0IGZ1bmN0aW9uIHN5bmNIb3JzZVZpc3VhbHMoaDogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgdnQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxNiwgTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpKSk7XG4gICAgaWYgKGguZ2V0UHJvcGVydHkoXCJoczp2ZWx0cmFwXCIpICE9PSB2dCkgaC5zZXRQcm9wZXJ0eShcImhzOnZlbHRyYXBcIiwgdnQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IGxhbXAgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCkgPT09IHRydWU7XG4gICAgaWYgKGguZ2V0UHJvcGVydHkoXCJoczpsYW1wXCIpICE9PSBsYW1wKSBoLnNldFByb3BlcnR5KFwiaHM6bGFtcFwiLCBsYW1wKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgdHJ5IHtcbiAgICBsZXQgYmFncyA9IGZhbHNlO1xuICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgIGJhZ3MgPSBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQgPT09IFwiaHM6c2FkZGxlX3BhY2tcIjtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOmJhZ3NcIikgIT09IGJhZ3MpIGguc2V0UHJvcGVydHkoXCJoczpiYWdzXCIsIGJhZ3MpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyAtLS0tIE5hbWUgYm9vayAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5mdW5jdGlvbiBuYW1lSG9yc2UocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBjdXIgPSAoKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IChoLm5hbWVUYWcgfHwgUy5icmVlZExhYmVsKGgpKSkuc2xpY2UoMCwgMzIpO1xuICBjb25zdCBtZiA9IG5ldyBNb2RhbEZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdTI3MEYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiKVxuICAgIC50ZXh0RmllbGQoXCJcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzBcIiwgXCJcdTA0MURcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDA6IFx1MDQxMlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0MFwiLCB7IGRlZmF1bHRWYWx1ZTogY3VyIH0pXG4gICAgLnN1Ym1pdEJ1dHRvbihcIlx1MDQyMVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgbWYuc2hvdyhwbGF5ZXIpLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgIGlmIChyLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3QgbmFtZSA9IFN0cmluZyhyLmZvcm1WYWx1ZXM/LlswXSA/PyBcIlwiKS50cmltKCkuc2xpY2UoMCwgMzIpO1xuICAgIGlmIChuYW1lLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUsIG5hbWUpO1xuICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0Q2IFx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMCBcdTA0NDFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzVcdTA0M0RcdTA0MzA6ICR7bmFtZX1gKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuTmFtZUJvb2tNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1RENENiBcdTA0MUFcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDNBXCIpXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDE0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0M0RcdTA0NEIgXHUwNDMyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIpXG4gICAgLmJ1dHRvbihcIlx1MjcwRiBcdTA0MTRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0NcIilcbiAgICAuYnV0dG9uKFwiXHVEODNDXHVERkM2IFx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RlwiKVxuICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChyZXMuc2VsZWN0aW9uID09PSAwKSB7XG4gICAgICAgICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICBob3JzZXMgPSBbXTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgaCA9IGhvcnNlcy5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSkgPz8gaG9yc2VzWzBdO1xuICAgICAgICAgIGlmICghaCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDRDYgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBuYW1lSG9yc2UocGxheWVyLCBoKTtcbiAgICAgICAgfSBlbHNlIGlmIChyZXMuc2VsZWN0aW9uID09PSAxKSB7XG4gICAgICAgICAgb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG4vLyAtLS0tIFZlbHRyYXAgKGJsYW5rZXQpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgZnVuY3Rpb24gZXF1aXBWZWx0cmFwKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nLCBjb25zdW1lOiAoKSA9PiB2b2lkKTogYm9vbGVhbiB7XG4gIGNvbnN0IGlkeCA9IFMudmVsdHJhcEluZGV4KGl0ZW1JZCk7XG4gIGlmIChpZHggPD0gMCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIVMuaXNUYW1lZChoKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREUzIFx1MDQyMVx1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzMFx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzggXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudmVsdHJhcCwgaWR4KTtcbiAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgY29uc3VtZSgpO1xuICB0cnkge1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UubGVhdGhlclwiKTtcbiAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRiBcdTA0M0RcdTA0MzBcdTA0MzRcdTA0MzVcdTA0NDIgXHUwNDNEXHUwNDMwICR7Uy5lbnRpdHlOYW1lKGgpfS5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbi8vIC0tLS0gU2FkZGxlIGJhZ3MgKDI3IHNsb3RzKSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmludGVyZmFjZSBCYWdJdGVtIHtcbiAgaWQ6IHN0cmluZztcbiAgbjogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFnc09mKGg6IGFueSk6IEJhZ0l0ZW1bXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmJhZ3MpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSkgcmV0dXJuIFtdO1xuICAgIHJldHVybiBhcnIuZmlsdGVyKChlKSA9PiBlICYmIHR5cGVvZiBlLmlkID09PSBcInN0cmluZ1wiICYmIHR5cGVvZiBlLm4gPT09IFwibnVtYmVyXCIpLnNsaWNlKDAsIDI3KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVCYWdzKGg6IGFueSwgbGlzdDogQmFnSXRlbVtdKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmJhZ3MsIGxpc3QubGVuZ3RoID4gMCA/IEpTT04uc3RyaW5naWZ5KGxpc3Quc2xpY2UoMCwgMjcpKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQmFnc01lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBsaXN0ID0gYmFnc09mKGgpO1xuICBjb25zdCBoYXNQYWNrID0gKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgICByZXR1cm4gaW52Py5jb250YWluZXI/LmdldEl0ZW0/LigwKT8udHlwZUlkID09PSBcImhzOnNhZGRsZV9wYWNrXCI7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9KSgpO1xuICBpZiAoIWhhc1BhY2sgJiYgbGlzdC5sZW5ndGggPT09IDApIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MURcdTA0MzBcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NEMgMjcgXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQS5cIik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShgXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzODogJHtTLmVudGl0eU5hbWUoaCl9YClcbiAgICAuYm9keShgXHUwMEE3N1x1MDQyMVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0MzdcdTA0MzBcdTA0M0RcdTA0NEZcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2xpc3QubGVuZ3RofS8yN1xcblx1MDBBNzdcdTA0MURcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0NDMuYCk7XG4gIGZvciAoY29uc3QgYiBvZiBsaXN0KSBmb3JtLmJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShiLmlkKX0geCR7Yi5ufWApO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENFNSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzhcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY3VyID0gYmFnc09mKGgpO1xuICAgICAgICBpZiAoc2VsIDwgbGlzdC5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBlbnRyeSA9IGN1cltzZWxdO1xuICAgICAgICAgIGlmICghZW50cnkpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgaWYgKCFpbnYpIHJldHVybjtcbiAgICAgICAgICBpbnYuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGVudHJ5LmlkLCBlbnRyeS5uKSk7XG4gICAgICAgICAgY3VyLnNwbGljZShzZWwsIDEpO1xuICAgICAgICAgIHNhdmVCYWdzKGgsIGN1cik7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBsaXN0Lmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICAgIGlmICghaGVsZCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGhlbGQubWF4QW1vdW50IDw9IDEpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxMiBcdTA0NDFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyIChcdTA0M0RcdTA0MzUgXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEUpLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgZXhpc3RpbmcgPSBjdXIuZmluZCgoZSkgPT4gZS5pZCA9PT0gaGVsZC50eXBlSWQgJiYgZS5uIDwgNjQpO1xuICAgICAgICAgIGxldCBwdXQgPSBoZWxkLmFtb3VudDtcbiAgICAgICAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgICAgICAgIGNvbnN0IHNwYWNlID0gNjQgLSBleGlzdGluZy5uO1xuICAgICAgICAgICAgY29uc3QgbW92ZSA9IE1hdGgubWluKHNwYWNlLCBwdXQpO1xuICAgICAgICAgICAgZXhpc3RpbmcubiArPSBtb3ZlO1xuICAgICAgICAgICAgcHV0IC09IG1vdmU7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChwdXQgPiAwKSB7XG4gICAgICAgICAgICBpZiAoY3VyLmxlbmd0aCA+PSAyNykge1xuICAgICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MjFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDRCICgyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIpLlwiKTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY3VyLnB1c2goeyBpZDogaGVsZC50eXBlSWQsIG46IHB1dCB9KTtcbiAgICAgICAgICAgIHB1dCA9IDA7XG4gICAgICAgICAgfVxuICAgICAgICAgIHNhdmVCYWdzKGgsIGN1cik7XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbi8vIC0tLS0gQ2FyZ28gY2FydCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQ2FydE1lbnUocGxheWVyOiBhbnksIGNhcnQ6IGFueSk6IHZvaWQge1xuICBjb25zdCBjb21wOiBhbnkgPSBjYXJ0LmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIikgPz8gY2FydC5nZXRDb21wb25lbnQoXCJpbnZlbnRvcnlcIik7XG4gIGNvbnN0IGMgPSBjb21wPy5jb250YWluZXI7XG4gIGlmICghYykge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzggXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQ0M1x1MDQzQVx1MDQzMC5cIik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHRvdGFsczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9O1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0KSB0b3RhbHNbaXQudHlwZUlkXSA9ICh0b3RhbHNbaXQudHlwZUlkXSA/PyAwKSArIGl0LmFtb3VudDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBjb25zdCBpZHMgPSBPYmplY3Qua2V5cyh0b3RhbHMpLnNsaWNlKDAsIDIwKTtcbiAgY29uc3QgYm9keVRleHQgPVxuICAgIGBcdTAwQTc3XHUwNDEzXHUwNDQwXHUwNDQzXHUwNDM3OiBcdTAwQTdlJHtPYmplY3Qua2V5cyh0b3RhbHMpLmxlbmd0aH0gXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDMyXHUwMEE3NywgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFIFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMjogXHUwMEE3ZSR7Yy5lbXB0eVNsb3RzQ291bnQgPz8gXCI/XCJ9LzU0XFxuYCArXG4gICAgXCJcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM4IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDQzLiBcdTA0MTIgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM1IFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQ0M1x1MDQ0MiBcdTA0MzVcdTA0NDVcdTA0MzBcdTA0NDJcdTA0NEMgMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDBcdTA0MzAuXCI7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKS50aXRsZShcIlx1RDgzRFx1REVERSBcdTA0MTNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwXCIpLmJvZHkoYm9keVRleHQpO1xuICBmb3IgKGNvbnN0IGlkIG9mIGlkcykgZm9ybS5idXR0b24oYFx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QzogJHtpdGVtUnUoaWQpfSB4JHt0b3RhbHNbaWRdfWApO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENFNSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzhcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA8IGlkcy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBpZCA9IGlkc1tzZWxdO1xuICAgICAgICAgIGxldCBsZWZ0ID0gNjQ7XG4gICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemUgJiYgbGVmdCA+IDA7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICAgICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gaWQpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICAgICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGVmdCAtPSB0YWtlO1xuICAgICAgICAgICAgY29uc3QgaW52ID0gaGVsZENvbnRhaW5lcihwbGF5ZXIpO1xuICAgICAgICAgICAgaWYgKGludikgaW52LmFkZEl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgdGFrZSkpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IGlkcy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICAgICAgICBpZiAoIWhlbGQpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQ0My5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChoZWxkLm1heEFtb3VudCA8PSAxKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MTIgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDQzIFx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHN0YWNrID0gbmV3IEl0ZW1TdGFjayhoZWxkLnR5cGVJZCwgaGVsZC5hbW91bnQpO1xuICAgICAgICAgIGNvbnN0IGxlZnRvdmVyID0gYy5hZGRJdGVtKHN0YWNrKTtcbiAgICAgICAgICBpZiAobGVmdG92ZXIpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzUgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG5leHBvcnQgeyBzeXN0ZW0sIHdvcmxkIH07XG4iLCAiaW1wb3J0IHsgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG4vLyB2MS42LjUgcGVnYXN1cyBmbGlnaHQgd2l0aG91dCBhbiBpdGVtOiBsb29rIHVwIChvciBkb3VibGUtdGFwIGp1bXAgd2hpbGVcbi8vIGFpcmJvcm5lKSB0byB0YWtlIG9mZjsgbG9vayBkb3duIG9yIHByZXNzIHNuZWFrIHRvIGxhbmQuIFN0ZWVyaW5nIHVzZXMgbG9va1xuLy8gYW5kIG1vdmVtZW50IGlucHV0LCB3aXRoIGFpciBzdGFtaW5hLCBoZWlnaHQgbGltaXQgYW5kIGEgc2FmZSBmb3JjZWQgZGVzY2VudC5cblxuY29uc3QgbW91bnRzID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbmNvbnN0IGp1bXBIZWxkID0gbmV3IE1hcDxzdHJpbmcsIGJvb2xlYW4+KCk7XG5jb25zdCBIT1ZFUl9NQVggPSAyNDtcblxuZnVuY3Rpb24gbW91bnRPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIik7XG4gICAgcmV0dXJuIHIgJiYgci5lbnRpdHlSaWRpbmdPbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBidXR0b25QcmVzc2VkKHA6IGFueSwgYnV0dG9uOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbmZvID0gKHAgYXMgYW55KS5pbnB1dEluZm87XG4gICAgaWYgKCFpbmZvIHx8IHR5cGVvZiBpbmZvLmdldEJ1dHRvblN0YXRlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gU3RyaW5nKGluZm8uZ2V0QnV0dG9uU3RhdGUoYnV0dG9uKSkudG9Mb3dlckNhc2UoKSA9PT0gXCJwcmVzc2VkXCI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNGbHlpbmcoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gZW5kRmxpZ2h0KGg6IGFueSwgcGxheWVyPzogYW55LCBtc2c/OiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0LCB1bmRlZmluZWQpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCB1bmRlZmluZWQpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJmbGlnaHQuZW5kXCIsIGUpO1xuICB9XG4gIGlmIChwbGF5ZXIpIHtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgaWYgKG1zZykgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIobXNnKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzdGFydEZsaWdodChwbGF5ZXI6IGFueSwgaDogYW55KTogYm9vbGVhbiB7XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLmZseVN0LCAxMDApO1xuICBpZiAoc3QgPCAxNSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxQ1x1MDQzMFx1MDQzQlx1MDQzRSBcdTA0NDFcdTA0MzhcdTA0M0IgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQsIHRydWUpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCBNYXRoLmZsb29yKGgubG9jYXRpb24ueSkpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIG1vdW50cy5zZXQocGxheWVyLmlkLCBoLmlkKTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNzUsIHo6IDAgfSk7XG4gICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAyNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MTJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIhIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCwgXHUwNDNBXHUwNDQzXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QywgXHUwNDM4IFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0NTFcdTA0MzQuIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImZsaWdodC50YWtlb2ZmXCIsIGUpO1xuICAgIGVuZEZsaWdodChoLCBwbGF5ZXIsIFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrRmxpZ2h0KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IGg6IGFueTtcbiAgICB0cnkge1xuICAgICAgaCA9IG1vdW50T2YocCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBoID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCB0cmFja2VkID0gbW91bnRzLmdldChwLmlkKTtcbiAgICBpZiAodHJhY2tlZCkge1xuICAgICAgaWYgKCFoIHx8IGguaWQgIT09IHRyYWNrZWQgfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICAvLyBSaWRlciBsYW5kZWQgb3IgZGlzbW91bnRlZCBtaWQtYWlyOiBzdG9wIHRoZSBmbGlnaHQgbW9kZS5cbiAgICAgICAgbGV0IG9sZDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG9sZCA9IHdvcmxkLmdldEVudGl0eSh0cmFja2VkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgb2xkID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvbGQgJiYgaXNGbHlpbmcob2xkKSkgZW5kRmxpZ2h0KG9sZCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0OFx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgbGV0IHN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpKTtcbiAgICBpZiAoIWlzRmx5aW5nKGgpKSB7XG4gICAgICAvLyBTdGFtaW5hIHJlY292ZXJzIHdoaWxlIHJpZGluZyBvbiB0aGUgZ3JvdW5kLlxuICAgICAgaWYgKHN0IDwgMTAwKSBTLnNldE51bShoLCBTLksuZmx5U3QsIE1hdGgubWluKDEwMCwgc3QgKyAwLjYpKTtcbiAgICAgIC8vIEl0ZW1sZXNzIHRha2VvZmY6IGxvb2sgdXAsIG9yIGRvdWJsZS10YXAganVtcCBpbiB0aGUgYWlyLlxuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgIGlmICghYnIgfHwgYnIucGVyayAhPT0gXCJnbGlkZVwiIHx8ICFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGxldCBqdW1wID0gYnV0dG9uUHJlc3NlZChwLCBcIkp1bXBcIik7XG4gICAgICBjb25zdCBwcmV2SnVtcCA9IGp1bXBIZWxkLmdldChwLmlkKSA9PT0gdHJ1ZTtcbiAgICAgIGp1bXBIZWxkLnNldChwLmlkLCBqdW1wKTtcbiAgICAgIGlmICghanVtcCB8fCBwcmV2SnVtcCkgY29udGludWU7XG4gICAgICBsZXQgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uR3JvdW5kID0gKGggYXMgYW55KS5pc09uR3JvdW5kID09PSB0cnVlO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBsZXQgbG9va1VwID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBsb29rVXAgPSBwLmdldFZpZXdEaXJlY3Rpb24oKS55ID4gMC41O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxvb2tVcCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKGxvb2tVcCB8fCAhb25Hcm91bmQpIHN0YXJ0RmxpZ2h0KHAsIGgpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZ2xpZGVcIiB8fCAhUy5pc1RhbWVkKGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBiYXNlID0gUy5nZXROdW0oaCwgUy5LLmZseUJhc2UsIE1hdGguZmxvb3IobG9jLnkpKTtcbiAgICAgIGNvbnN0IG1heFkgPSBNYXRoLm1pbihiYXNlICsgSE9WRVJfTUFYLCAzMDApO1xuXG4gICAgICBsZXQgZndkID0gMDtcbiAgICAgIGxldCBzdHJhZmUgPSAwO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbXYgPSAocCBhcyBhbnkpLmlucHV0SW5mbz8uZ2V0TW92ZW1lbnRWZWN0b3I/LigpO1xuICAgICAgICBpZiAobXYpIHtcbiAgICAgICAgICBmd2QgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LnkpIHx8IDApKTtcbiAgICAgICAgICBzdHJhZmUgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LngpIHx8IDApKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlucHV0IG1heSBiZSB1bmF2YWlsYWJsZSBvbiBzb21lIGhvc3RzXG4gICAgICB9XG4gICAgICBjb25zdCBkaXIgPSBwLmdldFZpZXdEaXJlY3Rpb24oKTtcbiAgICAgIC8vIExhbmQgd2hlbiB0aGUgcmlkZXIgbG9va3MgZG93biBvciBwcmVzc2VzIHNuZWFrLlxuICAgICAgaWYgKGRpci55IDwgLTAuNiB8fCBidXR0b25QcmVzc2VkKHAsIFwiU25lYWtcIikpIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkaXIueCAqIGRpci54ICsgZGlyLnogKiBkaXIueikgfHwgMTtcbiAgICAgIGNvbnN0IGZ4ID0gZGlyLnggLyBsZW47XG4gICAgICBjb25zdCBmeiA9IGRpci56IC8gbGVuO1xuICAgICAgY29uc3QgcnggPSAtZno7XG4gICAgICBjb25zdCByeiA9IGZ4O1xuXG4gICAgICBjb25zdCBzcGVlZCA9IDAuNjtcbiAgICAgIGxldCB2eCA9IGZ4ICogZndkICogc3BlZWQgKyByeCAqIHN0cmFmZSAqIHNwZWVkICogMC43O1xuICAgICAgbGV0IHZ6ID0gZnogKiBmd2QgKiBzcGVlZCArIHJ6ICogc3RyYWZlICogc3BlZWQgKiAwLjc7XG4gICAgICBsZXQgY2xpbWIgPSBmd2QgIT09IDAgPyBkaXIueSAqIE1hdGguYWJzKGZ3ZCkgKiAwLjQ1IDogZGlyLnkgKiAwLjEyO1xuICAgICAgaWYgKHN0IDw9IDApIHtcbiAgICAgICAgLy8gTm8gc3RhbWluYTogc2xvdyBmb3JjZWQgZGVzY2VudCwgc3RlZXJpbmcgaXMgd2Vhay5cbiAgICAgICAgdnggPSBmeCAqIGZ3ZCAqIDAuMTg7XG4gICAgICAgIHZ6ID0gZnogKiBmd2QgKiAwLjE4O1xuICAgICAgICBjbGltYiA9IC0wLjQ7XG4gICAgICB9XG4gICAgICBpZiAobG9jLnkgPj0gbWF4WSkgY2xpbWIgPSBNYXRoLm1pbihjbGltYiwgLTAuMSk7XG4gICAgICBpZiAobG9jLnkgPD0gYmFzZSAtIDQwICYmIGNsaW1iIDwgMCkgY2xpbWIgPSAwO1xuXG4gICAgICBjb25zdCBjdXIgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICBoLmFwcGx5SW1wdWxzZSh7XG4gICAgICAgIHg6IE1hdGgubWF4KC0wLjgsIE1hdGgubWluKDAuOCwgdnggLSBjdXIueCkpLFxuICAgICAgICB5OiBNYXRoLm1heCgtMC42LCBNYXRoLm1pbigwLjYsIGNsaW1iIC0gY3VyLnkpKSxcbiAgICAgICAgejogTWF0aC5tYXgoLTAuOCwgTWF0aC5taW4oMC44LCB2eiAtIGN1ci56KSksXG4gICAgICB9KTtcbiAgICAgIHAuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG5cbiAgICAgIGlmIChzdCA+IDApIHtcbiAgICAgICAgc3QgPSBNYXRoLm1heCgwLCBzdCAtIDAuMjUpO1xuICAgICAgICBTLnNldE51bShoLCBTLksuZmx5U3QsIHN0KTtcbiAgICAgIH1cblxuICAgICAgbGV0IG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBvbkdyb3VuZCA9IChoIGFzIGFueSkuaXNPbkdyb3VuZCA9PT0gdHJ1ZTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvbkdyb3VuZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIHN0IDw9IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0Ri4gXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIE1hdGguYWJzKGNsaW1iKSA8IDAuMDUgJiYgYmFzZSAtIGxvYy55ID4gMSAmJiBmd2QgPT09IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChsb2MueSAtIGJhc2UpKTtcbiAgICAgIGNvbnN0IHdhcm4gPSBzdCA8PSAwID8gXCIgXHUwMEE3Y1x1MjZBMCBcdTA0MjNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUyMDE0IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RlwiIDogbG9jLnkgPj0gbWF4WSA/IFwiIFx1MDBBN2VcdTIxRTcgXHUwNDFGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDM1XHUwNDNCIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQ0QlwiIDogXCJcIjtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0MiAgJHtTLmJhcihzdCwgMTAwLCA4KX0gJHtNYXRoLnJvdW5kKHN0KX0lICBcdTAwQTc3XHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDMwOiBcdTAwQTdmJHthbHR9IFx1MDQzQyR7d2Fybn0gXHUwMEE3N1x1MjAxNCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgPSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBgKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcImZsaWdodC50aWNrXCIsIGUpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZmxpZ2h0U3RhbWluYShoOiBhbnkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpO1xufVxuIiwgImltcG9ydCB7IHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5cbi8vIERpYWdub3N0aWNzOiBldmVyeSBjYXVnaHQgZXJyb3IgaXMgY291bnRlZCBhbmQgd3JpdHRlbiB0byB0aGUgY29udGVudCBsb2cuXG4vLyBUaGUgbGFzdCBlcnJvcnMgY2FuIGJlIHNob3duIHRvIGEgcGxheWVyIHdpdGggL3NjcmlwdGV2ZW50IGhzOmRpYWcuXG5cbmNvbnN0IE1BWF9SRUNFTlQgPSA0MDtcbmNvbnN0IHJlY2VudDogc3RyaW5nW10gPSBbXTtcbmNvbnN0IGNvdW50cyA9IG5ldyBNYXA8c3RyaW5nLCB7IG46IG51bWJlcjsgbGFzdDogbnVtYmVyIH0+KCk7XG5sZXQgdG90YWwgPSAwO1xuXG5leHBvcnQgZnVuY3Rpb24gbG9nRXJyb3IoY29udGV4dDogc3RyaW5nLCBlcnI6IHVua25vd24pOiB2b2lkIHtcbiAgdG90YWwrKztcbiAgbGV0IG1zZzogc3RyaW5nO1xuICBpZiAoZXJyIGluc3RhbmNlb2YgRXJyb3IpIG1zZyA9IGAke2Vyci5uYW1lfTogJHtlcnIubWVzc2FnZX1gO1xuICBlbHNlIHtcbiAgICB0cnkge1xuICAgICAgbXNnID0gdHlwZW9mIGVyciA9PT0gXCJzdHJpbmdcIiA/IGVyciA6IEpTT04uc3RyaW5naWZ5KGVycik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtc2cgPSBTdHJpbmcoZXJyKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFtc2cpIG1zZyA9IFwidW5rbm93biBlcnJvclwiO1xuICBjb25zdCBrZXkgPSBgJHtjb250ZXh0fXwke21zZ31gO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCByZWMgPSBjb3VudHMuZ2V0KGtleSkgPz8geyBuOiAwLCBsYXN0OiAwIH07XG4gIHJlYy5uKys7XG4gIGNvdW50cy5zZXQoa2V5LCByZWMpO1xuICAvLyBMb2cgdGhlIGZpcnN0IDMgaGl0cyBhbmQgdGhlbiBhdCBtb3N0IG9uZSBldmVyeSAzMCBzZWNvbmRzIHBlciB1bmlxdWUgZXJyb3IuXG4gIGlmIChyZWMubiA8PSAzIHx8IG5vdyAtIHJlYy5sYXN0ID4gMzAwMDApIHtcbiAgICByZWMubGFzdCA9IG5vdztcbiAgICBjb25zdCBsaW5lID0gYFske25ldyBEYXRlKG5vdykudG9JU09TdHJpbmcoKX1dICR7Y29udGV4dH06ICR7bXNnfWA7XG4gICAgcmVjZW50LnB1c2gobGluZSk7XG4gICAgaWYgKHJlY2VudC5sZW5ndGggPiBNQVhfUkVDRU5UKSByZWNlbnQuc2hpZnQoKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYyA9IChnbG9iYWxUaGlzIGFzIGFueSkuY29uc29sZTtcbiAgICAgIGlmIChjICYmIHR5cGVvZiBjLndhcm4gPT09IFwiZnVuY3Rpb25cIikgYy53YXJuKGBbaHM6ZGlhZ10gJHtsaW5lfWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY29uc29sZSBpcyBub3QgYXZhaWxhYmxlIG9uIHNvbWUgaG9zdHNcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVycm9yVG90YWwoKTogbnVtYmVyIHtcbiAgcmV0dXJuIHRvdGFsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjZW50RXJyb3JzKGxpbWl0ID0gMTApOiBzdHJpbmdbXSB7XG4gIHJldHVybiByZWNlbnQuc2xpY2UoLWxpbWl0KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlbmREaWFnKHBsYXllcjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGluZXMgPSByZWNlbnRFcnJvcnMoMTApO1xuICAgIGlmIChsaW5lcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3YVtoczpkaWFnXSBcdTAwQTdyXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNFXHUwNDNBIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0uYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3NltoczpkaWFnXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCAoXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0pOlxcblx1MDBBNzcke2xpbmVzLmpvaW4oXCJcXG5cdTAwQTc3XCIpfWApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJzZW5kRGlhZ1wiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FmZUhhbmRsZXI8RT4oY29udGV4dDogc3RyaW5nLCBoYW5kbGVyOiAoZXY6IEUpID0+IHZvaWQpOiAoZXY6IEUpID0+IHZvaWQge1xuICByZXR1cm4gKGV2OiBFKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGhhbmRsZXIoZXYpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKGNvbnRleHQsIGUpO1xuICAgIH1cbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhZmVUaWNrKGNvbnRleHQ6IHN0cmluZywgZm46ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBmbigpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoY29udGV4dCwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IHsgd29ybGQgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgcXVlc3RFdmVudCwgdGlja1F1ZXN0cyB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgdGlja1N0cnVjdHVyZXMgfSBmcm9tIFwiLi9zdHJ1Y3R1cmVzXCI7XG5pbXBvcnQgeyB0aWNrQ3JvcHMgfSBmcm9tIFwiLi93b3JsZFwiO1xuaW1wb3J0IHsgc3luY0hvcnNlVmlzdWFscyB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgcmVjb3JkUmlkZSwgcmVjb3JkVGFtZWRCcmVlZCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IsIHNhZmVUaWNrIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHsgY2FjaGVkRmluZCwgaW5pdFdlYXRoZXIsIHBhbmljLCB0aWNrQmVoYXZpb3IsIHdlYXRoZXJPZiwgc3RyYW5nZXJXYXJuVGljayB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5pbXBvcnQgeyB0aWNrRmxpZ2h0IH0gZnJvbSBcIi4vZmxpZ2h0XCI7XG5cbmNvbnN0IEdBSVRfRFJBSU4gPSBbMCwgMC41LCAwLjksIDEuNV07XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gbmVhcmJ5SG9yc2VzKGRpbTogYW55LCBsb2M6IGFueSwgZGlzdDogbnVtYmVyKTogYW55W10ge1xuICB0cnkge1xuICAgIHJldHVybiBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogZGlzdCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gaXNOaWdodCgpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gKHdvcmxkIGFzIGFueSkuZ2V0VGltZU9mRGF5ID8gd29ybGQuZ2V0VGltZU9mRGF5KCkgOiAwO1xuICAgIHJldHVybiB0ID4gMTMwMDAgJiYgdCA8IDIzMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDE0OyBkeSA+PSAtMTQ7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpsYXZhXCIpIHJldHVybiBNYXRoLmZsb29yKHkgKyBkeSkgKyAxO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGFwcGx5SG9yc2VFZmZlY3RzKGg6IGFueSwgZ2FpdDogbnVtYmVyLCBzdGFtaW5hOiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChzdGFtaW5hIDw9IDAgfHwgZ2FpdCA8PSAwKSB7XG4gICAgaWYgKHN0YW1pbmEgPD0gMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgYW1wID0gTWF0aC5taW4oMywgZ2FpdCAtIDEgKyAoc2hvZSAmJiBzaG9lLmFtcCA+PSAyID8gMSA6IDApKTtcbiAgdHJ5IHtcbiAgICBoLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogYW1wLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdHJlYWRQZXJrcyhoOiBhbnksIHJpZGVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKCFicikgcmV0dXJuO1xuICBjb25zdCBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgdHJ5IHtcbiAgICBzd2l0Y2ggKGJyLnBlcmspIHtcbiAgICAgIGNhc2UgXCJoZWFsX3JpZGVyXCI6XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwicmVnZW5lcmF0aW9uXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZ2xpZGVcIjpcbiAgICAgICAgaWYgKHJpZGVyKSB7XG4gICAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgaWYgKFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4yKSByaWRlci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJmaXJlXCI6IHtcbiAgICAgICAgaWYgKHJpZGVyKSByaWRlci5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjIpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIGxvYyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYmVsb3cgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54KSwgeTogTWF0aC5mbG9vcihsb2MueSAtIDAuNSksIHo6IE1hdGguZmxvb3IobG9jLnopIH0pO1xuICAgICAgICAgIGlmIChiZWxvdyAmJiAoYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpsYXZhXCIgfHwgYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpmbG93aW5nX2xhdmFcIikpIHtcbiAgICAgICAgICAgIGNvbnN0IHYgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogbG9jLnggKyB2LnggKiAwLjA1LCB5OiBsb2MueSArIDAuMTIsIHo6IGxvYy56ICsgdi56ICogMC4wNSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcIm5pZ2h0XCI6XG4gICAgICAgIGlmIChpc05pZ2h0KCkpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcInNoaW1tZXJcIjpcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjEpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBhcHBseVNhZGRsZUFuZExhbXAoaDogYW55LCByaWRlcjogYW55LCBicjogYW55KTogdm9pZCB7XG4gIGlmIChiciAmJiBici5teXRoaWNhbCkgcXVlc3RFdmVudChyaWRlciwgXCJteXRoaWNcIik7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgY29uc3Qgc2FkZGxlSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZDtcbiAgICBpZiAoc2FkZGxlSWQgPT09IFwiaHM6c2FkZGxlX3JhY2VcIikge1xuICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9IGVsc2UgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9iYXR0bGVcIikge1xuICAgICAgcmlkZXIuYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZSkge1xuICAgIGNvbnN0IG5pZ2h0ID0gaXNOaWdodCgpO1xuICAgIGlmIChuaWdodCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwibmlnaHRfdmlzaW9uXCIsIDgwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjksIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1JpZGVycygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgIGxldCBnYWl0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMywgTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpKSk7XG4gICAgbGV0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gICAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCkuaWQ7XG4gICAgY29uc3QgbW92aW5nID0gUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjA4O1xuICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgaWYgKG1vdmluZyAmJiBnYWl0ID4gMCkge1xuICAgICAgbGV0IGRyYWluID0gR0FJVF9EUkFJTltnYWl0XTtcbiAgICAgIGlmICh0cmFpdCA9PT0gXCJmYXN0XCIpIGRyYWluICo9IDEuMjtcbiAgICAgIGlmICh0cmFpdCA9PT0gXCJjYWxtXCIpIGRyYWluICo9IDAuOTtcbiAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcInRvbHRcIiAmJiBnYWl0ID09PSAxKSBkcmFpbiAqPSAwLjY7XG4gICAgICBzdCAtPSBkcmFpbjtcbiAgICB9IGVsc2Uge1xuICAgICAgbGV0IHJlZ2VuID0gMS42ICogKGJyICYmIGJyLnBlcmsgPT09IFwibW91bnRhaW5cIiA/IDEuMiA6IDEpO1xuICAgICAgaWYgKHdlYXRoZXJPZihoLmRpbWVuc2lvbikgIT09IFwiY2xlYXJcIikgcmVnZW4gKj0gMC42NTtcbiAgICAgIHN0ICs9IHJlZ2VuO1xuICAgIH1cbiAgICBzdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgc3QpKTtcbiAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgc3QpO1xuICAgIGlmIChzdCA8PSAwKSBnYWl0ID0gMDtcbiAgICBhcHBseUhvcnNlRWZmZWN0cyhoLCBnYWl0LCBzdCk7XG4gICAgdHJlYWRQZXJrcyhoLCBwKTtcbiAgICBhcHBseVNhZGRsZUFuZExhbXAoaCwgcCwgYnIpO1xuICAgIC8vIFRhbWVkIGhvcnNlcyBvYmV5IG9ubHkgdGhlaXIgb3duZXI7IGEgc3RyYW5nZXIgZ2V0cyBubyByZWFsIHNwZWVkLlxuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoUy5pc1RhbWVkKGgpICYmIG93bmVySWQgJiYgb3duZXJJZCAhPT0gcC5pZCkge1xuICAgICAgaWYgKHN0cmFuZ2VyV2FyblRpY2soaC5pZCkpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNEXHUwNDM1IFx1MDQ0MVx1MDQzQlx1MDQ0M1x1MDQ0OFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDdcdTA0NDNcdTA0MzZcdTA0M0VcdTA0MzNcdTA0M0U6IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDM0XHUwNDQwXHUwNDQzXHUwNDMzXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMC5gKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGgucmVtb3ZlRWZmZWN0KFwic3BlZWRcIik7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgMjAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKFMuaXNUYW1lZChoKSAmJiBvd25lcklkID09PSBwLmlkICYmIE1hdGgucmFuZG9tKCkgPCAwLjA0KSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgcmVjb3JkUmlkZShwLCBicik7XG4gICAgcmVjb3JkVGFtZWRCcmVlZChwLCBicj8uaWQpO1xuICAgIHN5bmNIb3JzZVZpc3VhbHMoaCk7XG4gICAgLy8gQXJtb3IgZW5jaGFudG1lbnRzIGhlbHAgdGhlIHJpZGVyLlxuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBjb25zdCBsaXN0ID0gcmF3ID8gSlNPTi5wYXJzZShyYXcpIDogW107XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShsaXN0KSkge1xuICAgICAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgICAgIGlmIChlLmlkID09PSBcInByb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcInByb2plY3RpbGVfcHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwiYmxhc3RfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBOdW1iZXIoZS5sdmwpIC0gMSkpLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGUuaWQgPT09IFwiZmlyZV9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgIHAuYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZlYXRoZXJfZmFsbGluZ1wiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMwRSAke1MuR0FJVF9OQU1FU1tnYWl0XX0gIFx1MDBBN2Yke1MuYmFyKHN0LCAxMDAsIDgpfSBcdTAwQTc3XHUwNDEyXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0xhc3NvKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xhc3NvZWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsaXN0ID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICBjb25zdCBwaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgcCA9IHBpZCA/IHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwbCkgPT4gcGwuaWQgPT09IHBpZCkgOiB1bmRlZmluZWQ7XG4gICAgICBpZiAoIXApIHtcbiAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZS5sb2NhdGlvbi54IC0gcC5sb2NhdGlvbi54O1xuICAgICAgICBjb25zdCBkeiA9IGUubG9jYXRpb24ueiAtIHAubG9jYXRpb24uejtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgIGlmIChkaXN0ID4gMjIpIHtcbiAgICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRpc3QgPiAyLjIpIHtcbiAgICAgICAgICBlLnRlbGVwb3J0KHsgeDogcC5sb2NhdGlvbi54ICsgKGR4IC8gZGlzdCkgKiAxLjgsIHk6IHAubG9jYXRpb24ueSwgejogcC5sb2NhdGlvbi56ICsgKGR6IC8gZGlzdCkgKiAxLjggfSk7XG4gICAgICAgICAgZS5jbGVhclZlbG9jaXR5KCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0Rvd25lZCgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19kb3duZWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsaXN0ID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgICBjb25zdCB1bnRpbCA9IFMuZ2V0TnVtKGgsIFMuSy5kb3duZWQsIDApO1xuICAgICAgaWYgKERhdGUubm93KCkgPiB1bnRpbCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICAgICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCkgPT09IHRydWUpIHtcbiAgICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICAgIGNvbnN0IG9yaWcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgICAgICBjb25zdCBuYW1lVGFnID0gaC5uYW1lVGFnO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCB6aCA9IGRpbS5zcGF3bkVudGl0eShcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIiwgbG9jKTtcbiAgICAgICAgICAgIGlmIChvcmlnKSB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIG9yaWcpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdHJ1ZSk7XG4gICAgICAgICAgICB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCBmYWxzZSk7XG4gICAgICAgICAgICBTLnNldE51bSh6aCwgUy5LLnRydXN0LCB0cnVzdCk7XG4gICAgICAgICAgICBpZiAobmFtZVRhZykgemgubmFtZVRhZyA9IG5hbWVUYWc7XG4gICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICAgICAgZGltLnBsYXlTb3VuZChcIm1vYi56b21iaWUuaW5mZWN0XCIsIGxvYyk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMTAwMCk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMTAwMCk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICBjb25zdCBsZWZ0ID0gTWF0aC5jZWlsKCh1bnRpbCAtIERhdGUubm93KCkpIC8gMTAwMCk7XG4gICAgICAgIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICAgICAgICBpZiAocC5kaW1lbnNpb24uaWQgIT09IGguZGltZW5zaW9uLmlkKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBkeCA9IHAubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IHAubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgICAgICBpZiAoZHggKiBkeCArIGR6ICogZHogPCAxMDApIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyQjUwICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7bGVmdH0gXHUwNDQxLiBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzgsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzghYCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1pvbWJpZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBsZXQgbW9iczogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbW9icyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjQsIGZhbWlsaWVzOiBbXCJtb25zdGVyXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGxldCBoYW5kbGVkID0gMDtcbiAgICBmb3IgKGNvbnN0IHogb2YgbW9icykge1xuICAgICAgaWYgKCFTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyh6LnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgICAgaWYgKGhhbmRsZWQrKyA+PSA4KSBicmVhaztcbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC40NSkgY29udGludWU7XG4gICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaG9yc2VzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHoubG9jYXRpb24sIG1heERpc3RhbmNlOiA5LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkgY29udGludWU7XG4gICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYXBwbHlEYW1hZ2UoMiwgeyBjYXVzZTogXCJlbnRpdHlBdHRhY2tcIiwgZGFtYWdpbmdFbnRpdHk6IHogfSk7XG4gICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcImZpcmVcIikgY29udGludWU7XG4gICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmNyaXRpY2FsX2hpdF9lbWl0dGVyXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNjYW5CbG9jayhkaW06IGFueSwgbG9jOiBhbnksIGlkczogc3RyaW5nW10sIHJhZGl1czogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGZvciAobGV0IGR4ID0gLXJhZGl1czsgZHggPD0gcmFkaXVzOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAtcmFkaXVzOyBkeiA8PSByYWRpdXM7IGR6KyspIHtcbiAgICAgIGZvciAobGV0IGR5ID0gMDsgZHkgPD0gMjsgZHkrKykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54ICsgZHgpLCB5OiBNYXRoLmZsb29yKGxvYy55ICsgZHkpLCB6OiBNYXRoLmZsb29yKGxvYy56ICsgZHopIH0pO1xuICAgICAgICAgIGlmIChiICYmIGlkcy5pbmNsdWRlcyhiLnR5cGVJZCkpIHJldHVybiB0cnVlO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIHRpY2tDYXJlKCk6IHZvaWQge1xuICBjb25zdCBkb25lID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBob3JzZXMgPSBuZWFyYnlIb3JzZXMoZGltLCBwLmxvY2F0aW9uLCAzNik7XG4gICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgaWYgKFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIC8vIFByb2Nlc3MgZXZlcnkgaG9yc2Ugb25jZSwgZXZlbiB3aGVuIHNldmVyYWwgcGxheWVycyBzdGFuZCBuZWFyYnkuXG4gICAgICBpZiAoZG9uZS5oYXMoaC5pZCkpIGNvbnRpbnVlO1xuICAgICAgZG9uZS5hZGQoaC5pZCk7XG4gICAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgICAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAvLyBFbmNoYW50ZWQgaG9yc2UgYXJtb3IgZ2l2ZXMgdGhlIGhvcnNlIGEgc21hbGwgYmxlc3NpbmcuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByYXdFbmNoID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBlbmNoTGlzdCA9IHJhd0VuY2ggPyBKU09OLnBhcnNlKHJhd0VuY2gpIDogW107XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGVuY2hMaXN0KSkge1xuICAgICAgICAgIGZvciAoY29uc3QgZSBvZiBlbmNoTGlzdCkge1xuICAgICAgICAgICAgaWYgKGUuaWQgPT09IFwicHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwicHJvamVjdGlsZV9wcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJibGFzdF9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDEyMCwgeyBhbXBsaWZpZXI6IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIE51bWJlcihlLmx2bCkgLSAxKSksIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZpcmVfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZlYXRoZXJfZmFsbGluZ1wiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgLy8gSG9tZSBzdGFibGU6IGEgaG9yc2Ugd2l0aCBhIGhvbWUgcmV0dXJucyB0byBpdHMgZmVlZCB0cm91Z2guXG4gICAgICBjb25zdCBob21lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChob21lICYmIFMuaXNUYW1lZChoKSAmJiAhUy5pc1JpZGRlbihoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAgY29uc3QgaHAgPSBob21lLnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgaWYgKGhwLmxlbmd0aCA9PT0gMyAmJiBocC5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHtcbiAgICAgICAgICBjb25zdCBkeCA9IGhwWzBdICsgMC41IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gaHBbMl0gKyAwLjUgLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgaWYgKGQgPiA5KSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiAxLjIsIHk6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAxLjIgfSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyB0aGlyc3QgKGNhY2hlZCBibG9jayBzZWFyY2gpXG4gICAgICBsZXQgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgICAgIGNvbnN0IG5lYXJXYXRlciA9ICEhY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCAzKTtcbiAgICAgIGlmIChuZWFyV2F0ZXIpIHRoaXJzdCA9IE1hdGgubWluKDEwMCwgdGhpcnN0ICsgMjUpO1xuICAgICAgZWxzZSB0aGlyc3QgPSBNYXRoLm1heCgwLCB0aGlyc3QgLSAyKTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50aGlyc3QsIHRoaXJzdCk7XG4gICAgICBpZiAodGhpcnN0IDwgMjApIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDgwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyB0cm91Z2hzXG4gICAgICBpZiAoY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgMykpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgICAgICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIDIpKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDEwKSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoY2FjaGVkRmluZChoLCBcInNhbHRcIiwgW1wiaHM6c2FsdF9saWNrXCJdLCA0KSkge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDgpKTtcbiAgICAgIH1cbiAgICAgIC8vIHRldGhlciB0byBoaXRjaGluZyBwb3N0XG4gICAgICBjb25zdCB0ZXRoZXIgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudGV0aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAodGV0aGVyKSB7XG4gICAgICAgIGlmIChTLmlzUmlkZGVuKGgpKSB7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlciwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBwYXJ0cyA9IHRldGhlci5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCA9PT0gMyAmJiBwYXJ0cy5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHtcbiAgICAgICAgICAgIGNvbnN0IGR4ID0gaC5sb2NhdGlvbi54IC0gcGFydHNbMF07XG4gICAgICAgICAgICBjb25zdCBkeiA9IGgubG9jYXRpb24ueiAtIHBhcnRzWzJdO1xuICAgICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgICBpZiAoZCA+IDYpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogcGFydHNbMF0gKyAoZHggLyBkKSAqIDMsIHk6IHBhcnRzWzFdLCB6OiBwYXJ0c1syXSArIChkeiAvIGQpICogMyB9KTtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIEZvbGxvdyBtb2RlIGlzIGhhbmRsZWQgYnkgdGlja0ZvbGxvdyAodGFnIGhzX2ZvbGxvdyksIG9uY2UgcGVyIGhvcnNlLlxuICAgICAgaWYgKCFicikgY29udGludWU7XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tDYXJ0cygpOiB2b2lkIHtcbiAgLy8gSG9yc2VzIHRoYXQgcHVsbCBhIGNhcnQgYXJlIHRhZ2dlZCBoc19wdWxsaW5nLCBzbyBvbmUgbG9va3VwIHBlclxuICAvLyBkaW1lbnNpb24gcmVwbGFjZXMgdGhlIG9sZCBwZXItcGxheWVyIHJhZGl1cyBzY2FuIGV2ZXJ5IDIgdGlja3MuXG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBwdWxsaW5nOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBwdWxsaW5nID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfcHVsbGluZ1wiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgcHVsbGluZykge1xuICAgICAgY29uc3QgcHVsbElkID0gaC5nZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmICghcHVsbElkKSB7XG4gICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfcHVsbGluZ1wiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBsZXQgY2FydDogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgY2FydCA9IHdvcmxkLmdldEVudGl0eShwdWxsSWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNhcnQgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIWNhcnQgfHwgY2FydC5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICAgIGNvbnN0IGJ4ID0gaC5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDIuNjtcbiAgICAgICAgY29uc3QgYnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMi42O1xuICAgICAgICBjYXJ0LnRlbGVwb3J0KHsgeDogYngsIHk6IGgubG9jYXRpb24ueSwgejogYnogfSwgeyByb3RhdGlvbjogeyB4OiAwLCB5OiBoLmdldFJvdGF0aW9uKCkueSB9IH0pO1xuICAgICAgICBpZiAoY2FydC50eXBlSWQgPT09IFwiaHM6cGxvd1wiICYmIFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4xKSB7XG4gICAgICAgICAgZm9yIChsZXQgayA9IDE7IGsgPD0gMjsgaysrKSB7XG4gICAgICAgICAgICBjb25zdCBmeCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiBrO1xuICAgICAgICAgICAgY29uc3QgZnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGJwID0geyB4OiBNYXRoLmZsb29yKGZ4KSwgeTogTWF0aC5mbG9vcihoLmxvY2F0aW9uLnkpLCB6OiBNYXRoLmZsb29yKGZ6KSB9O1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayhicCk7XG4gICAgICAgICAgICBpZiAoYiAmJiAoYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX2Jsb2NrXCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRpcnRcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Z3Jhc3NfcGF0aFwiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0X3dpdGhfcm9vdHNcIikpIHtcbiAgICAgICAgICAgICAgZGltLnNldEJsb2NrVHlwZShicCwgXCJtaW5lY3JhZnQ6ZmFybWxhbmRcIik7XG4gICAgICAgICAgICAgIGNvbnN0IGFib3ZlID0gZGltLmdldEJsb2NrKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSk7XG4gICAgICAgICAgICAgIGlmIChhYm92ZSAmJiBhYm92ZS50eXBlSWQgIT09IFwibWluZWNyYWZ0OmFpclwiKSBkaW0uc2V0QmxvY2tUeXBlKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSwgXCJtaW5lY3JhZnQ6YWlyXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0cnlTcGF3bkhlcmQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMTIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGV4aXN0aW5nID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgNDgpLmZpbHRlcigoaCkgPT4gIVMuaXNUYW1lZChoKSk7XG4gICAgaWYgKGV4aXN0aW5nLmxlbmd0aCA+PSAxMCkgY29udGludWU7XG4gICAgY29uc3QgcG9vbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICBjb25zdCBiciA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjAgKyBNYXRoLnJhbmRvbSgpICogMTI7XG4gICAgY29uc3QgeCA9IHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeiA9IHAubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMiwgeik7XG4gICAgY29uc3QgY291bnQgPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMyk7XG4gICAgbGV0IGxlYWRlcklkOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeDogeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDUsIHksIHo6IHogKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1IH0pO1xuICAgICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgICAgICBpZiAoaSA9PT0gMCkge1xuICAgICAgICAgIGxlYWRlcklkID0gZS5pZDtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgZS5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChsZWFkZXJJZCkge1xuICAgICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBsZWFkZXJJZCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzcGF3bkhlcmRcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuICAgIC8vIEEgZm9hbCBzdGF5cyBjbG9zZSB0byBpdHMgbW90aGVyIGluIHRoZSBoZXJkLlxuICAgIGlmIChsZWFkZXJJZCAmJiBNYXRoLnJhbmRvbSgpIDwgMC42KSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBmb2FsID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeCwgeSwgeiB9KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBmb2FsLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgbGVhZGVySWQpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgbGVhZGVySWQpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNwYXduRm9hbFwiLCBlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSHVydChldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGggPSBldi5odXJ0RW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShoKSkgcmV0dXJuO1xuICBTLmFzc2lnblRyYWl0KGgpO1xuICBjb25zdCBkbWcgPSBldi5kYW1hZ2VTb3VyY2U7XG4gIGNvbnN0IGF0dGFja2VyID0gZG1nPy5kYW1hZ2luZ0VudGl0eTtcbiAgLy8gU2h5IGhvcnNlcyBib2x0IGF3YXkgZnJvbSB3aG9ldmVyIGh1cnQgdGhlbS5cbiAgaWYgKGF0dGFja2VyICYmIFMudHJhaXRPZihoKS5pZCA9PT0gXCJzaHlcIiAmJiAhUy5pc1RhbWVkKGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSAmJiBNYXRoLnJhbmRvbSgpIDwgMC43KSB7XG4gICAgcGFuaWMoaCwgYXR0YWNrZXIubG9jYXRpb24pO1xuICB9XG4gIGlmIChhdHRhY2tlciAmJiBhdHRhY2tlci50eXBlSWQgPT09IFwibWluZWNyYWZ0OnBsYXllclwiICYmIFMuaXNUYW1lZChoKSkge1xuICAgIGNvbnN0IGN1ciA9IFMuYm9uZE9mKGgpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5tYXgoMCwgY3VyIC0gMC41KSk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHAgPSBhdHRhY2tlciBhcyBhbnk7XG4gICAgICBpZiAocC5vblNjcmVlbkRpc3BsYXkgJiYgTWF0aC5mbG9vcihjdXIpID4gTWF0aC5mbG9vcihTLmJvbmRPZihoKSkpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzN1x1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QzogJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9YCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uRGllKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGVhZCA9IGV2LmRlYWRFbnRpdHk7XG4gIGlmICghUy5pc0hvcnNlRW50aXR5KGRlYWQpKSByZXR1cm47XG4gIGlmIChkZWFkLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuO1xuICBpZiAoUy5pc0JhYnkoZGVhZCkpIHJldHVybjtcbiAgaWYgKCFTLmlzVGFtZWQoZGVhZCkpIHJldHVybjtcbiAgY29uc3Qgc3JjID0gZXYuZGFtYWdlU291cmNlO1xuICBjb25zdCBraWxsZXIgPSBzcmM/LmRhbWFnaW5nRW50aXR5O1xuICBjb25zdCBieVpvbWJpZSA9ICEha2lsbGVyICYmIFMuWk9NQklFX1RZUEVTLmluY2x1ZGVzKGtpbGxlci50eXBlSWQpO1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IGRlYWQubG9jYXRpb247XG4gICAgY29uc3QgZGltID0gZGVhZC5kaW1lbnNpb247XG4gICAgY29uc3QgcmVwbCA9IGRpbS5zcGF3bkVudGl0eShkZWFkLnR5cGVJZCwgbG9jKTtcbiAgICB0cnkge1xuICAgICAgcmVwbC50cmlnZ2VyRXZlbnQoXCJoczpzcGF3bl90YW1lX2FkdWx0XCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIFMubWFya1RhbWVkKHJlcGwpO1xuICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgY29uc3Qga2V5cyA9IFtTLksudHJ1c3QsIFMuSy50cmFpdCwgUy5LLnBhcmVudHMsIFMuSy5zaG9lLCBTLksuc2hvZUR1cmEsIFMuSy5vcmlnLCBTLksubW9kZV07XG4gICAgZm9yIChjb25zdCBrZXkgb2Yga2V5cykge1xuICAgICAgY29uc3QgdiA9IGRlYWQuZ2V0RHluYW1pY1Byb3BlcnR5KGtleSk7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2IGFzIGFueSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChkZWFkLm5hbWVUYWcpIHJlcGwubmFtZVRhZyA9IGRlYWQubmFtZVRhZztcbiAgICBpZiAoYnlab21iaWUpIHtcbiAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdHJ1ZSk7XG4gICAgICBpZiAoIXJlcGwuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSkge1xuICAgICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZywgZGVhZC50eXBlSWQpO1xuICAgICAgfVxuICAgIH1cbiAgICBTLnNldE51bShyZXBsLCBTLksuZG93bmVkLCBEYXRlLm5vdygpICsgNjAwMDApO1xuICAgIHJlcGwuYWRkVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBocDogYW55ID0gcmVwbC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgICAgaWYgKGhwKSBocC5zZXRDdXJyZW50VmFsdWUoMSk7XG4gICAgICByZXBsLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDIwMCwgeyBhbXBsaWZpZXI6IDEwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMiwgejogbG9jLnogfSk7XG4gICAgZGltLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5kZWF0aFwiLCBsb2MpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrRm9sbG93KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2ZvbGxvd1wiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpIHx8IFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG1vZGUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKG1vZGUgIT09IFwiZm9sbG93XCIgfHwgIVMuaXNUYW1lZChoKSkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2ZvbGxvd1wiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoUy5pc1JpZGRlbihoKSkgY29udGludWU7XG4gICAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIW93bmVySWQpIGNvbnRpbnVlO1xuICAgICAgbGV0IG93bmVyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBvd25lciA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvd25lciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmICghb3duZXIgfHwgb3duZXIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZHggPSBvd25lci5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgY29uc3QgZHogPSBvd25lci5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICBpZiAoZCA+IDUgJiYgZCA8IDQwKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMC43LCB5OiBvd25lci5sb2NhdGlvbi55ID4gaC5sb2NhdGlvbi55ICsgMS4yID8gb3duZXIubG9jYXRpb24ueSA6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAwLjcgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tTaG9lcygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghc2hvZUlkIHx8ICFTLlNIT0VTW3Nob2VJZF0pIGNvbnRpbnVlO1xuICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMTUpIHtcbiAgICAgIGxldCBkdXJhID0gUy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBTLlNIT0VTW3Nob2VJZF0uZHVyYWJpbGl0eSk7XG4gICAgICBkdXJhIC09IDE7XG4gICAgICBpZiAoZHVyYSA8PSAwKSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERDI4IFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzhcdTA0MzdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0QyFcIik7XG4gICAgICAgICAgcC5wbGF5U291bmQoXCJyYW5kb20uYnJlYWtcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIGR1cmEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc3RhcnRTeXN0ZW1zKCk6IHZvaWQge1xuICBpbml0V2VhdGhlcigpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tSaWRlcnNcIiwgdGlja1JpZGVycyksIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHNhZmVUaWNrKFwidGlja0xhc3NvXCIsIHRpY2tMYXNzbyk7XG4gICAgc2FmZVRpY2soXCJ0aWNrRG93bmVkXCIsIHRpY2tEb3duZWQpO1xuICAgIHNhZmVUaWNrKFwidGlja0ZvbGxvd1wiLCB0aWNrRm9sbG93KTtcbiAgICBzYWZlVGljayhcInRpY2tTaG9lc1wiLCB0aWNrU2hvZXMpO1xuICB9LCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0ZsaWdodFwiLCB0aWNrRmxpZ2h0KSwgMik7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0NhcnRzXCIsIHRpY2tDYXJ0cyksIDIpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tCZWhhdmlvclwiLCB0aWNrQmVoYXZpb3IpLCA0MCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1pvbWJpZXNcIiwgdGlja1pvbWJpZXMpLCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICBzYWZlVGljayhcInRpY2tDYXJlXCIsIHRpY2tDYXJlKTtcbiAgICBzYWZlVGljayhcInRyeVNwYXduSGVyZFwiLCB0cnlTcGF3bkhlcmQpO1xuICB9LCAxMDApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tRdWVzdHNcIiwgdGlja1F1ZXN0cyksIDIwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQ3JvcHNcIiwgdGlja0Nyb3BzKSwgMTAwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrU3RydWN0dXJlc1wiLCB0aWNrU3RydWN0dXJlcyksIDIwMCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzaG93Qm9uZENoYW5nZShwOiBhbnksIGg6IGFueSwgb2xkTGV2ZWw6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBsdmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgaWYgKGx2bCAhPT0gb2xkTGV2ZWwpIHtcbiAgICBjb25zdCB0eHQgPSBsdmwgPiBvbGRMZXZlbCA/IGBcdUQ4M0RcdURDOTYgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQzMlx1MDQ0Qlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzRTogJHtTLmJvbmRTdGFycyhsdmwpfWAgOiBgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0M0U6ICR7Uy5ib25kU3RhcnMobHZsKX1gO1xuICAgIHRyeSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIodHh0KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgeyBNWVRISUNBTF9CUkVFRFMgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBCUkVFRFMgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuY29uc3QgU1RSVUNUX0NEID0gXCJoczpzdHJ1Y3RfY2RcIjtcbmNvbnN0IE5PUk1BTCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcblxuZnVuY3Rpb24gcHV0KGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCB0eXBlOiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBkaW0uc2V0QmxvY2tUeXBlKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5KSwgejogTWF0aC5mbG9vcih6KSB9LCB0eXBlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gY2h1bmsgaXMgbm90IGxvYWRlZFxuICB9XG59XG5cbmZ1bmN0aW9uIHRvcFNvbGlkKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgZm9yIChsZXQgZHkgPSAxMDsgZHkgPj0gLTEyOyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkgKyBkeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgaWYgKGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpsZWF2ZXNcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6b2FrX2xlYXZlc1wiKSB7XG4gICAgICAgIHJldHVybiBNYXRoLmZsb29yKHkgKyBkeSkgKyAxO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLmZsb29yKHkpO1xufVxuXG5mdW5jdGlvbiBmaW5kU2l0ZShkaW06IGFueSwgcHg6IG51bWJlciwgcHk6IG51bWJlciwgcHo6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkIHtcbiAgZm9yIChsZXQgYXR0ZW1wdCA9IDA7IGF0dGVtcHQgPCA2OyBhdHRlbXB0KyspIHtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjggKyBNYXRoLnJhbmRvbSgpICogMTQ7XG4gICAgY29uc3QgeCA9IE1hdGguZmxvb3IocHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihweiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHB5ICsgMywgeik7XG4gICAgbGV0IG9rID0gdHJ1ZTtcbiAgICBsZXQgc3VtID0gMDtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgZHggPSAtNDsgZHggPD0gNCAmJiBvazsgZHggKz0gMikge1xuICAgICAgZm9yIChsZXQgZHogPSAtNDsgZHogPD0gNCAmJiBvazsgZHogKz0gMikge1xuICAgICAgICBjb25zdCBneSA9IHRvcFNvbGlkKGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6KTtcbiAgICAgICAgaWYgKE1hdGguYWJzKGd5IC0geSkgPiAxKSBvayA9IGZhbHNlO1xuICAgICAgICBzdW0gKz0gZ3k7XG4gICAgICAgIG4rKztcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCFvayB8fCBuID09PSAwKSBjb250aW51ZTtcbiAgICBjb25zdCBneSA9IE1hdGguZmxvb3Ioc3VtIC8gbik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGdyb3VuZCA9IGRpbS5nZXRCbG9jayh7IHgsIHk6IGd5IC0gMSwgeiB9KTtcbiAgICAgIGlmICghZ3JvdW5kKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHQ6IHN0cmluZyA9IGdyb3VuZC50eXBlSWQ7XG4gICAgICBpZiAodC5pbmNsdWRlcyhcIndhdGVyXCIpIHx8IHQuaW5jbHVkZXMoXCJsYXZhXCIpIHx8IHQuaW5jbHVkZXMoXCJsZWF2ZXNcIikgfHwgdCA9PT0gXCJtaW5lY3JhZnQ6aWNlXCIgfHwgdCA9PT0gXCJtaW5lY3JhZnQ6cGFja2VkX2ljZVwiKSBjb250aW51ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICByZXR1cm4geyB4LCB5OiBneSwgeiB9O1xuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmZ1bmN0aW9uIGNoZXN0KGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBsb290OiBbc3RyaW5nLCBudW1iZXJdW10pOiB2b2lkIHtcbiAgcHV0KGRpbSwgeCwgeSwgeiwgXCJtaW5lY3JhZnQ6Y2hlc3RcIik7XG4gIGxldCBwbGFjZWQgPSBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBibGs6IGFueSA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgY29uc3QgY29tcCA9IGJsaz8uZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKSA/PyBibGs/LmdldENvbXBvbmVudChcImludmVudG9yeVwiKTtcbiAgICBjb25zdCBjb250YWluZXIgPSBjb21wPy5jb250YWluZXI7XG4gICAgaWYgKGNvbnRhaW5lcikge1xuICAgICAgZm9yIChjb25zdCBbaWQsIG5dIG9mIGxvb3QpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb250YWluZXIuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGlkLCBuKSk7XG4gICAgICAgICAgcGxhY2VkID0gdHJ1ZTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmICghcGxhY2VkKSB7XG4gICAgZm9yIChjb25zdCBbaWQsIG5dIG9mIGxvb3QpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGRpbS5zcGF3bkl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgbiksIHsgeDogeCArIDAuNSwgeTogeSArIDEuMiwgejogeiArIDAuNSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc3Bhd24oZGltOiBhbnksIHR5cGVJZDogc3RyaW5nLCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBiYWJ5ID0gZmFsc2UpOiBhbnkge1xuICB0cnkge1xuICAgIGNvbnN0IGUgPSBkaW0uc3Bhd25FbnRpdHkodHlwZUlkLCB7IHg6IHggKyAwLjUsIHksIHo6IHogKyAwLjUgfSk7XG4gICAgaWYgKGJhYnkpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGUudHJpZ2dlckV2ZW50KFwibWluZWNyYWZ0OmVudGl0eV9ib3JuXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgIH1cbiAgICByZXR1cm4gZTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBidWlsZFZpbGxhZ2VTdGFibGUoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDU7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCIpO1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgNSwgZHkgPT09IDMgPyBcIm1pbmVjcmFmdDpvYWtfbG9nXCIgOiBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCIpO1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgNCwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfc2xhYlwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IGR4IG9mIFswLCA0LCA4XSkgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSAzOyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiwgZHkgPT09IDMgPyBcIm1pbmVjcmFmdDpvYWtfbG9nXCIgOiBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gIHB1dChkaW0sIHggKyAxLCB5ICsgMSwgeiArIDQsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyA3LCB5ICsgMSwgeiArIDQsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDQsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA2LCB5ICsgMSwgeiArIDQsIFwiaHM6d2F0ZXJfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgOCwgeSArIDEsIHogKyAyLCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAxLCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIGNoZXN0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNCwgW1xuICAgIFtcImhzOm9hdHNcIiwgOF0sXG4gICAgW1wibWluZWNyYWZ0OnNhZGRsZVwiLCAxXSxcbiAgICBbXCJtaW5lY3JhZnQ6YXBwbGVcIiwgNF0sXG4gICAgW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV0sXG4gICAgW1wibWluZWNyYWZ0OmxlYWRcIiwgMV0sXG4gIF0pO1xuICBzcGF3bihkaW0sIFwiaHM6ZmFycmllclwiLCB4ICsgMywgeSArIDEsIHogKyAyKTtcbn1cblxuZnVuY3Rpb24gYnVpbGRXaWxkUGFkZG9jayhkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDEwOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSAxMDsgZHorKykge1xuICAgICAgY29uc3QgZWRnZSA9IGR4ID09PSAwIHx8IGR6ID09PSAwIHx8IGR4ID09PSAxMCB8fCBkeiA9PT0gMTA7XG4gICAgICBpZiAoIWVkZ2UpIGNvbnRpbnVlO1xuICAgICAgaWYgKGR4ID49IDUgJiYgZHggPD0gNiAmJiBkeiA9PT0gMCkge1xuICAgICAgICBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJoczpwYWRkb2NrX2dhdGVcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjA4KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gICAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgICB9XG4gIH1cbiAgcHV0KGRpbSwgeCArIDIsIHksIHogKyA1LCBcImhzOndhdGVyX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDgsIHksIHogKyA1LCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSwgeiAtIDEsIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgY29uc3QgYnIgPSBOT1JNQUxbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTk9STUFMLmxlbmd0aCldO1xuICBjb25zdCBob3JzZXM6IGFueVtdID0gW107XG4gIGxldCBsZWFkZXJJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIGNvbnN0IGggPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyAyICsgaSAqIDMsIHkgKyAxLCB6ICsgMyArIChpICUgMikgKiAzKTtcbiAgICBpZiAoaCAmJiBpID09PSAwKSB7XG4gICAgICBsZWFkZXJJZCA9IGguaWQ7XG4gICAgICB0cnkge1xuICAgICAgICBoLm5hbWVUYWcgPSBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoaCAmJiBsZWFkZXJJZCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGxlYWRlcklkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgaG9yc2VzLnB1c2goaCk7XG4gIH1cbiAgY29uc3QgZm9hbCA9IHNwYXduKGRpbSwgYGhzOiR7YnIuaWR9YCwgeCArIDUsIHkgKyAxLCB6ICsgNywgdHJ1ZSk7XG4gIGlmIChmb2FsICYmIGxlYWRlcklkKSB7XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIGxlYWRlcklkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBidWlsZEFiYW5kb25lZFJhbmNoKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNjsgZHorKykge1xuICAgICAgaWYgKChkeCArIGR6KSAlIDIgPT09IDApIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBNYXRoLnJhbmRvbSgpIDwgMC4yNSA/IFwibWluZWNyYWZ0OmNvYXJzZV9kaXJ0XCIgOiBcIm1pbmVjcmFmdDpzcHJ1Y2VfcGxhbmtzXCIpO1xuICAgIH1cbiAgfVxuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmIChkeCAhPT0gMCAmJiBkeCAhPT0gOCAmJiBkeiAhPT0gMCAmJiBkeiAhPT0gNikgY29udGludWU7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNDUpIGNvbnRpbnVlO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpzcHJ1Y2VfZmVuY2VcIik7XG4gICAgfVxuICB9XG4gIHB1dChkaW0sIHggKyAxLCB5ICsgMSwgeiArIDUsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyA3LCB5ICsgMSwgeiArIDUsIFwiaHM6c3RhbGxcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDUsIFwiaHM6c2FkZGxlX3JhY2tcIik7XG4gIHB1dChkaW0sIHggKyAzLCB5ICsgMSwgeiArIDIsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDUsIHkgKyAxLCB6ICsgMiwgW1xuICAgIFtcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcImhzOmdvbGRfaG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcImhzOmNvbnRyYWN0X2Jvb2tcIiwgMV0sXG4gICAgW1wiaHM6b2F0X3NlZWRzXCIsIDNdLFxuICAgIFtcIm1pbmVjcmFmdDpicmVhZFwiLCAyXSxcbiAgXSk7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDEsIFwibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIpO1xuICBwdXQoZGltLCB4ICsgNiwgeSArIDEsIHogKyA0LCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbn1cblxuZnVuY3Rpb24gYnVpbGROb21hZENhbXAoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgLy8gdHdvIHdvb2wgdGVudHNcbiAgZm9yIChsZXQgZHggPSAxOyBkeCA8PSAzOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIH1cbiAgZm9yIChsZXQgZHggPSAxOyBkeCA8PSAzOyBkeCsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgMSwgXCJtaW5lY3JhZnQ6d2hpdGVfd29vbFwiKTtcbiAgZm9yIChsZXQgZHggPSAxOyBkeCA8PSAzOyBkeCsrKSBmb3IgKGxldCBkeiA9IDE7IGR6IDw9IDQ7IGR6KyspIGlmIChkeCA9PT0gMikgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6LCBcIm1pbmVjcmFmdDpyZWRfd29vbFwiKTtcbiAgZm9yIChsZXQgZHggPSA1OyBkeCA8PSA3OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAyOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OnllbGxvd193b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykgZm9yIChsZXQgZHogPSAyOyBkeiA8PSA1OyBkeisrKSBpZiAoZHggPT09IDYpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b3JhbmdlX3dvb2xcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDMsIFwibWluZWNyYWZ0OmNhbXBmaXJlXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcIm1pbmVjcmFmdDpvYWtfbG9nXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHosIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgcHV0KGRpbSwgeCArIDIsIHkgKyAxLCB6ICsgNiwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgY2hlc3QoZGltLCB4ICsgNiwgeSArIDEsIHogKyAxLCBbXG4gICAgW1wiaHM6b2F0X21hc2hcIiwgMV0sXG4gICAgW1wiaHM6c3VnYXJfY3ViZVwiLCAyXSxcbiAgICBbXCJoczpvYXRzXCIsIDRdLFxuICAgIFtcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDJdLFxuICBdKTtcbiAgc3Bhd24oZGltLCBcImhzOnRyYWRlclwiLCB4ICsgMywgeSArIDEsIHogKyAzKTtcbn1cblxuZnVuY3Rpb24gYnVpbGREYXduU2FuY3R1YXJ5KGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA4OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X2Jsb2NrXCIpO1xuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbMCwgMF0sIFs4LCAwXSwgWzAsIDhdLCBbOCwgOF1dKSB7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSA0OyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDUsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1s0LCAwXSwgWzQsIDhdLCBbMCwgNF0sIFs4LCA0XV0pIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9waWxsYXJcIik7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6LCBcIm1pbmVjcmFmdDpnbG93c3RvbmVcIik7XG4gIH1cbiAgY29uc3QgZmxvd2VyczogW251bWJlciwgbnVtYmVyLCBzdHJpbmddW10gPSBbXG4gICAgWzEsIDEsIFwibWluZWNyYWZ0OnBvcHB5XCJdLCBbNywgMSwgXCJtaW5lY3JhZnQ6ZGFuZGVsaW9uXCJdLCBbMSwgNywgXCJtaW5lY3JhZnQ6Y29ybmZsb3dlclwiXSwgWzcsIDcsIFwibWluZWNyYWZ0OmxpbHlfb2ZfdGhlX3ZhbGxleVwiXSxcbiAgICBbNCwgNCwgXCJtaW5lY3JhZnQ6cGlua190dWxpcFwiXSwgWzIsIDQsIFwibWluZWNyYWZ0OmF6dXJlX2JsdWV0XCJdLCBbNiwgNCwgXCJtaW5lY3JhZnQ6b3hleWVfZGFpc3lcIl0sXG4gIF07XG4gIGZvciAoY29uc3QgW2R4LCBkeiwgZl0gb2YgZmxvd2Vycykge1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgZik7XG4gIH1cbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcInVuaWNvcm5cIiA6IFwicGVnYXN1c1wiKSk7XG4gIGlmIChicikge1xuICAgIGNvbnN0IGUgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA0LCB5ICsgMSwgeiArIDQpO1xuICAgIGlmIChlKSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLm5hbWVUYWcgPSBici5uYW1lLnJ1O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBidWlsZEFzaEFsdGFyKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA4OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6YmxhY2tzdG9uZVwiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cG9saXNoZWRfYmFzYWx0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDQsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c2hyb29tbGlnaHRcIik7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDptYWdtYVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgNF0sIFszLCA0XSwgWzUsIDRdLCBbNCwgM10sIFs0LCA1XV0pIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2lsZGVkX2JsYWNrc3RvbmVcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMiwgeiArIDQsIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICBjb25zdCBiciA9IEJSRUVEUy5maW5kKChiKSA9PiBiLmlkID09PSAoTWF0aC5yYW5kb20oKSA8IDAuNSA/IFwiaW5mZXJuYWxcIiA6IFwicGhhbnRvbV9zdGVlZFwiKSk7XG4gIGlmIChicikge1xuICAgIGNvbnN0IGUgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA0LCB5ICsgMSwgeiArIDIpO1xuICAgIGlmIChlKSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLm5hbWVUYWcgPSBici5uYW1lLnJ1O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBjaGVzdChkaW0sIHggKyAxLCB5ICsgMSwgeiArIDcsIFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDFdLCBbXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCAyXV0pO1xufVxuXG5jb25zdCBCVUlMREVSUzogeyBuYW1lOiBzdHJpbmc7IHdlaWdodDogbnVtYmVyOyBidWlsZDogKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKSA9PiB2b2lkIH1bXSA9IFtcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0NEZcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkVmlsbGFnZVN0YWJsZSB9LFxuICB7IG5hbWU6IFwiXHUwNDE0XHUwNDM4XHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQzRVx1MDQzRFwiLCB3ZWlnaHQ6IDI0LCBidWlsZDogYnVpbGRXaWxkUGFkZG9jayB9LFxuICB7IG5hbWU6IFwiXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQ0N1x1MDQzRVwiLCB3ZWlnaHQ6IDIwLCBidWlsZDogYnVpbGRBYmFuZG9uZWRSYW5jaCB9LFxuICB7IG5hbWU6IFwiXHUwNDFBXHUwNDNFXHUwNDQ3XHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzMFx1MDQzM1x1MDQzNVx1MDQ0MFx1MDQ0Q1wiLCB3ZWlnaHQ6IDE0LCBidWlsZDogYnVpbGROb21hZENhbXAgfSxcbiAgeyBuYW1lOiBcIlx1MDQyMVx1MDQzMlx1MDQ0Rlx1MDQ0Mlx1MDQzOFx1MDQzQlx1MDQzOFx1MDQ0OVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzBcIiwgd2VpZ2h0OiA5LCBidWlsZDogYnVpbGREYXduU2FuY3R1YXJ5IH0sXG4gIHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNGXHUwNDM1XHUwNDNGXHUwNDNCXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkQXNoQWx0YXIgfSxcbl07XG5cbmZ1bmN0aW9uIHBpY2tCdWlsZGVyKCk6ICh0eXBlb2YgQlVJTERFUlMpW251bWJlcl0ge1xuICBjb25zdCB0b3RhbCA9IEJVSUxERVJTLnJlZHVjZSgocywgYikgPT4gcyArIGIud2VpZ2h0LCAwKTtcbiAgbGV0IHIgPSBNYXRoLnJhbmRvbSgpICogdG90YWw7XG4gIGZvciAoY29uc3QgYiBvZiBCVUlMREVSUykge1xuICAgIHIgLT0gYi53ZWlnaHQ7XG4gICAgaWYgKHIgPD0gMCkgcmV0dXJuIGI7XG4gIH1cbiAgcmV0dXJuIEJVSUxERVJTWzBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja1N0cnVjdHVyZXMoKTogdm9pZCB7XG4gIGNvbnN0IHBsYXllcnMgPSB3b3JsZC5nZXRBbGxQbGF5ZXJzKCk7XG4gIGlmIChwbGF5ZXJzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gIC8vIFdhbmRlcmluZyB0cmFkZXIgc2hvd3MgdXAgbm93IGFuZCB0aGVuIG5lYXIgYSBwbGF5ZXIuXG4gIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yNSkge1xuICAgIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgICAgY29uc3QgbmVhciA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogODAsIHR5cGU6IFwiaHM6dHJhZGVyXCIgfSk7XG4gICAgICBpZiAobmVhci5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICAgIGNvbnN0IGRpc3QgPSAyNCArIE1hdGgucmFuZG9tKCkgKiAxMDtcbiAgICAgICAgY29uc3QgeCA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB5ID0gdG9wU29saWQoZGltLCB4LCBwLmxvY2F0aW9uLnkgKyAzLCB6KTtcbiAgICAgICAgc3Bhd24oZGltLCBcImhzOnRyYWRlclwiLCB4LCB5LCB6KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURERjMgXHUwNDFEXHUwNDM1XHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDUxXHUwNDNBXHUwNDQzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzhcdTA0MzkgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0LlwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuXG4gIGxldCBsYXN0ID0gMDtcbiAgdHJ5IHtcbiAgICBsYXN0ID0gKHdvcmxkLmdldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QpIGFzIG51bWJlciB8IHVuZGVmaW5lZCkgPz8gMDtcbiAgfSBjYXRjaCB7XG4gICAgbGFzdCA9IDA7XG4gIH1cbiAgaWYgKERhdGUubm93KCkgLSBsYXN0IDwgMTUwMDAwKSByZXR1cm47XG4gIGlmIChNYXRoLnJhbmRvbSgpID4gMC42KSByZXR1cm47XG5cbiAgY29uc3QgcCA9IHBsYXllcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcGxheWVycy5sZW5ndGgpXTtcbiAgbGV0IGRpbTogYW55O1xuICB0cnkge1xuICAgIGRpbSA9IHAuZGltZW5zaW9uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGRpbS5pZCAhPT0gXCJtaW5lY3JhZnQ6b3ZlcndvcmxkXCIpIHJldHVybjtcbiAgY29uc3Qgc2l0ZSA9IGZpbmRTaXRlKGRpbSwgcC5sb2NhdGlvbi54LCBwLmxvY2F0aW9uLnksIHAubG9jYXRpb24ueik7XG4gIGlmICghc2l0ZSkgcmV0dXJuO1xuICBjb25zdCBidWlsZGVyID0gcGlja0J1aWxkZXIoKTtcbiAgdHJ5IHtcbiAgICBidWlsZGVyLmJ1aWxkKGRpbSwgc2l0ZS54LCBzaXRlLnksIHNpdGUueik7XG4gICAgd29ybGQuc2V0RHluYW1pY1Byb3BlcnR5KFNUUlVDVF9DRCwgRGF0ZS5ub3coKSk7XG4gICAgZm9yIChjb25zdCBwbCBvZiBwbGF5ZXJzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAocGwuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkeCA9IHBsLmxvY2F0aW9uLnggLSBzaXRlLng7XG4gICAgICAgIGNvbnN0IGR6ID0gcGwubG9jYXRpb24ueiAtIHNpdGUuejtcbiAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMTEwICogMTEwKSB7XG4gICAgICAgICAgcGwuc2VuZE1lc3NhZ2UoYFx1MDBBNzZbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDBBN3JcdTA0MURcdTA0MzVcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzVcdTA0M0FcdTA0M0UgXHUwNDNGXHUwNDNFXHUwNDRGXHUwNDMyXHUwNDM4XHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRTogXHUwMEE3ZSR7YnVpbGRlci5uYW1lfSBcdTAwQTdyKCR7c2l0ZS54fSwgJHtzaXRlLnl9LCAke3NpdGUuen0pLmApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuIiwgImltcG9ydCB7IHdvcmxkLCBJdGVtU3RhY2ssIEJsb2NrUGVybXV0YXRpb24gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcblxuY29uc3QgQ1JPUFM6IFJlY29yZDxzdHJpbmcsIHsgc3RhZ2VzOiBudW1iZXIgfT4gPSB7XG4gIFwiaHM6b2F0X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbiAgXCJoczpjbG92ZXJfcGxhbnRcIjogeyBzdGFnZXM6IDMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxufTtcblxuLy8gQ3JvcHMgZ3JvdyBzdGFnZSBieSBzdGFnZS4gVGhlIHN0YWdlIGlzIHN0b3JlZCBpbiB0aGUgYmxvY2sgc3RhdGUgaHM6Z3Jvd3RoLlxuLy8gdjEuNjogdGhlIGFyZWEgaXMgc2Nhbm5lZCBpbiA0IHNsaWNlcyAob25lIHNsaWNlIHBlciBjYWxsKSwgc28gZWFjaCB0aWNrXG4vLyBjaGVja3MgYWJvdXQgNHggZmV3ZXIgYmxvY2tzIHdoaWxlIHRoZSB3aG9sZSBmaWVsZCBzdGlsbCBncm93cy5cbmxldCBjcm9wU2xpY2UgPSAwO1xuZXhwb3J0IGZ1bmN0aW9uIHRpY2tDcm9wcygpOiB2b2lkIHtcbiAgY29uc3Qgc2xpY2UgPSBjcm9wU2xpY2U7XG4gIGNyb3BTbGljZSA9IChjcm9wU2xpY2UgKyAxKSAlIDQ7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBieCA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi54KTtcbiAgICBjb25zdCBieSA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi55KTtcbiAgICBjb25zdCBieiA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi56KTtcbiAgICBmb3IgKGxldCBkeCA9IC04OyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgICBpZiAoKChkeCArIDgpICYgMykgIT09IHNsaWNlKSBjb250aW51ZTtcbiAgICAgIGZvciAobGV0IGR6ID0gLTg7IGR6IDw9IDg7IGR6KyspIHtcbiAgICAgICAgZm9yIChsZXQgZHkgPSAtMTsgZHkgPD0gMjsgZHkrKykge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogYnggKyBkeCwgeTogYnkgKyBkeSwgejogYnogKyBkeiB9KTtcbiAgICAgICAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCBpbmZvID0gQ1JPUFNbYi50eXBlSWRdO1xuICAgICAgICAgICAgaWYgKCFpbmZvKSBjb250aW51ZTtcbiAgICAgICAgICAgIGxldCBzdDogYW55O1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgc3QgPSBiLnBlcm11dGF0aW9uLmdldFN0YXRlKFwiaHM6Z3Jvd3RoXCIgYXMgYW55KTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0eXBlb2Ygc3QgIT09IFwibnVtYmVyXCIgfHwgc3QgPj0gaW5mby5zdGFnZXMgLSAxKSBjb250aW51ZTtcbiAgICAgICAgICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC4yMikgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCBuZXh0ID0gc3QgKyAxO1xuICAgICAgICAgICAgZGltLnNldEJsb2NrUGVybXV0YXRpb24oeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0sIEJsb2NrUGVybXV0YXRpb24ucmVzb2x2ZShiLnR5cGVJZCwgeyBcImhzOmdyb3d0aFwiOiBuZXh0IH0gYXMgYW55KSk7XG4gICAgICAgICAgICBpZiAobmV4dCA9PT0gaW5mby5zdGFnZXMgLSAxICYmIE1hdGgucmFuZG9tKCkgPCAwLjUpIHtcbiAgICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBieCArIGR4ICsgMC41LCB5OiBieSArIGR5ICsgMC42LCB6OiBieiArIGR6ICsgMC41IH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmNvbnN0IEdSQVNTX0RST1A6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7XG4gIFwibWluZWNyYWZ0OnNob3J0X2dyYXNzXCI6IDAuMSxcbiAgXCJtaW5lY3JhZnQ6Z3Jhc3NcIjogMC4xLFxuICBcIm1pbmVjcmFmdDp0YWxsX2dyYXNzXCI6IDAuMixcbiAgXCJtaW5lY3JhZnQ6ZmVyblwiOiAwLjEsXG4gIFwibWluZWNyYWZ0OmxhcmdlX2Zlcm5cIjogMC4yLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9uQnJlYWtCbG9jayhldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGIgPSBldi5ibG9jaztcbiAgaWYgKCFiKSByZXR1cm47XG4gIGNvbnN0IGNoYW5jZSA9IEdSQVNTX0RST1BbYi50eXBlSWRdO1xuICBpZiAoIWNoYW5jZSkgcmV0dXJuO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IGNoYW5jZSkgcmV0dXJuO1xuICB0cnkge1xuICAgIGIuZGltZW5zaW9uLnNwYXduSXRlbShuZXcgSXRlbVN0YWNrKFwiaHM6b2F0X3NlZWRzXCIsIDEpLCB7IHg6IGIubG9jYXRpb24ueCArIDAuNSwgeTogYi5sb2NhdGlvbi55ICsgMC4zLCB6OiBiLmxvY2F0aW9uLnogKyAwLjUgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmNvbnN0IEVOQ0hfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIHByb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwXCIsXG4gIGZpcmVfcHJvdGVjdGlvbjogXCJcdTA0MUVcdTA0MzNcdTA0M0RcdTA0MzVcdTA0NDNcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgZmVhdGhlcl9mYWxsaW5nOiBcIlx1MDQxRFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MVx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBwcm9qZWN0aWxlX3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0MzJcIixcbiAgYmxhc3RfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzMlx1MDQzN1x1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzRVx1MDQzMlwiLFxuICB0aG9ybnM6IFwiXHUwNDI4XHUwNDM4XHUwNDNGXHUwNDRCXCIsXG4gIHVuYnJlYWtpbmc6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG59O1xuXG5mdW5jdGlvbiBhcHBseUFudmlsRW5jaGFudChwOiBhbnksIGI6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGludiA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCk7XG4gICAgaWYgKCFoZWxkKSByZXR1cm47XG4gICAgY29uc3QgZW5jaENvbXA6IGFueSA9IGhlbGQuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmVuY2hhbnRhYmxlXCIpO1xuICAgIGNvbnN0IGxpc3Q6IGFueVtdID0gZW5jaENvbXAgJiYgdHlwZW9mIGVuY2hDb21wLmdldEVuY2hhbnRtZW50cyA9PT0gXCJmdW5jdGlvblwiID8gZW5jaENvbXAuZ2V0RW5jaGFudG1lbnRzKCkgOiBbXTtcbiAgICBpZiAobGlzdC5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgaGk6IGFueSA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgICAgcmV0dXJuICEhaGk/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDEpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBpZiAoIWgpIHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MjY5MiBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzIgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDM1XHUwNDM5LlwiKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcGljayA9IGxpc3RbMF07XG4gICAgY29uc3QgaWQgPSBTdHJpbmcocGljaz8udHlwZT8uaWQgPz8gcGljaz8uaWQgPz8gXCJwcm90ZWN0aW9uXCIpO1xuICAgIGNvbnN0IGx2bCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDMsIE51bWJlcihwaWNrPy5sZXZlbCA/PyAxKSkpO1xuICAgIGxldCBjdXI6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChyYXcpIHtcbiAgICAgICAgY29uc3QgYSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoYSkpIGN1ciA9IGE7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdXIgPSBbXTtcbiAgICB9XG4gICAgY29uc3QgZXggPSBjdXIuZmluZCgoZTogYW55KSA9PiBlLmlkID09PSBpZCk7XG4gICAgaWYgKGV4KSB7XG4gICAgICBpZiAoZXgubHZsID49IDMpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI2OTIgXHUwNDIzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDQzXHUwNDNDOiAke0VOQ0hfUlVbaWRdID8/IGlkfSAzIFx1MDQ0M1x1MDQ0MC5gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZXgubHZsID0gTWF0aC5taW4oMywgZXgubHZsICsgMSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmIChjdXIubGVuZ3RoID49IDMpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyNjkyIFx1MDQyMyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IDMgXHUwNDM3XHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY3VyLnB1c2goeyBpZCwgbHZsIH0pO1xuICAgIH1cbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoLCBKU09OLnN0cmluZ2lmeShjdXIpKTtcbiAgICBpZiAoaGVsZC5hbW91bnQgPiAxKSB7XG4gICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgaW52LnNldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCwgaGVsZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGludi5zZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgsIHVuZGVmaW5lZCk7XG4gICAgfVxuICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICBiLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjY5MiBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUwNDQzXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke0VOQ0hfUlVbaWRdID8/IGlkfSAke2V4ID8gZXgubHZsIDogbHZsfSBcdTA0NDNcdTA0NDAuYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkludGVyYWN0QmxvY2soZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwID0gZXYucGxheWVyO1xuICBjb25zdCBiID0gZXYuYmxvY2s7XG4gIGlmICghcCB8fCAhYikgcmV0dXJuO1xuICBpZiAoU3RyaW5nKGIudHlwZUlkKS5pbmNsdWRlcyhcImFudmlsXCIpKSB7XG4gICAgYXBwbHlBbnZpbEVuY2hhbnQocCwgYik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChiLnR5cGVJZCA9PT0gXCJoczpmZWVkX3Ryb3VnaFwiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTAsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhUy5pc0JhYnkoaCkpO1xuICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERkUwIFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0NDMgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgaG9tZSA9IGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gO1xuICAgICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaG9tZSwgaG9tZSk7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgPT09IFwiZm9sbG93XCIgfHwgIWguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSkgUy5zZXRNb2RlKGgsIFwic3RheVwiKTtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgICBwLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZFMCBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzQyBcdTA0MzRcdTA0M0JcdTA0NEYgJHtob3JzZXMubGVuZ3RofSBcdTA0M0JcdTA0M0VcdTA0NDguIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDFcdTA0MzBcdTA0M0NcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQ0RVx1MDQzNFx1MDQzMC5gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGIudHlwZUlkICE9PSBcImhzOmhpdGNoaW5nX3Bvc3RcIikgcmV0dXJuO1xuICB0cnkge1xuICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkpO1xuICAgIGNvbnN0IGggPSBob3JzZXNbMF07XG4gICAgaWYgKCFoKSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDMzQgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzguXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBTLnNldE1vZGUoaCwgXCJzdGF5XCIpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gKTtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjMsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzNS5gKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgbG9nRXJyb3IgfSBmcm9tIFwiLi9kaWFnXCI7XG5cbi8vIHYxLjYgaGVyZCBiZWhhdmlvdXI6IGxlYWRlciwgbW90aGVyLCBmZWFyLCByZXN0L3NsZWVwLCB3ZWF0aGVyLCBvd25lclxuLy8gcmVjb2duaXRpb24gYW5kIHNlbGYtZmVlZGluZy4gQmxvY2sgc2NhbnMgYXJlIGNhY2hlZCBwZXIgaG9yc2Ugc28gdGhlIHNhbWVcbi8vIGFyZWEgaXMgbm90IGNoZWNrZWQgYWdhaW4gYW5kIGFnYWluLlxuXG50eXBlIFdlYXRoZXIgPSBcImNsZWFyXCIgfCBcInJhaW5cIiB8IFwidGh1bmRlclwiO1xuXG5jb25zdCB3ZWF0aGVyQnlEaW0gPSBuZXcgTWFwPHN0cmluZywgV2VhdGhlcj4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGluaXRXZWF0aGVyKCk6IHZvaWQge1xuICB0cnkge1xuICAgICh3b3JsZC5hZnRlckV2ZW50cyBhcyBhbnkpLndlYXRoZXJDaGFuZ2U/LnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICAgICAgY29uc3QgZGltID0gZXY/LmRpbWVuc2lvbjtcbiAgICAgIGlmICghZGltKSByZXR1cm47XG4gICAgICBjb25zdCB3ID0gU3RyaW5nKGV2Lm5ld1dlYXRoZXIgPz8gXCJcIikudG9Mb3dlckNhc2UoKTtcbiAgICAgIHdlYXRoZXJCeURpbS5zZXQoZGltLmlkLCB3LmluY2x1ZGVzKFwidGh1bmRlclwiKSA/IFwidGh1bmRlclwiIDogdy5pbmNsdWRlcyhcInJhaW5cIikgPyBcInJhaW5cIiA6IFwiY2xlYXJcIik7XG4gICAgfSk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImluaXRXZWF0aGVyXCIsIGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB3ZWF0aGVyT2YoZGltOiBhbnkpOiBXZWF0aGVyIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gd2VhdGhlckJ5RGltLmdldChkaW0uaWQpID8/IFwiY2xlYXJcIjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiY2xlYXJcIjtcbiAgfVxufVxuXG4vLyAtLS0tIENhY2hlZCBibG9jayBzZWFyY2ggLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgU2NhbkVudHJ5IHtcbiAgdDogbnVtYmVyO1xuICBxOiBzdHJpbmc7XG4gIHJlczogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG59XG5cbmNvbnN0IHNjYW5DYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCBTY2FuRW50cnk+KCk7XG5jb25zdCBTQ0FOX1RUTCA9IDYwMDA7XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWNoZWRGaW5kKFxuICBoOiBhbnksXG4gIGtpbmQ6IHN0cmluZyxcbiAgaWRzOiBzdHJpbmdbXSxcbiAgcmFkaXVzOiBudW1iZXIsXG4gIGR5TWluID0gLTIsXG4gIGR5TWF4ID0gMixcbik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkIHtcbiAgbGV0IGtleTogc3RyaW5nO1xuICBsZXQgcTogc3RyaW5nO1xuICBsZXQgbG9jOiBhbnk7XG4gIHRyeSB7XG4gICAgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBrZXkgPSBgJHtoLmlkfToke2tpbmR9YDtcbiAgICBxID0gYCR7TWF0aC5mbG9vcihsb2MueCAvIDQpfSwke01hdGguZmxvb3IobG9jLnkgLyA0KX0sJHtNYXRoLmZsb29yKGxvYy56IC8gNCl9YDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBoaXQgPSBzY2FuQ2FjaGUuZ2V0KGtleSk7XG4gIGlmIChoaXQgJiYgaGl0LnEgPT09IHEgJiYgbm93IC0gaGl0LnQgPCBTQ0FOX1RUTCkgcmV0dXJuIGhpdC5yZXM7XG4gIGlmIChzY2FuQ2FjaGUuc2l6ZSA+IDcwMCkgc2NhbkNhY2hlLmNsZWFyKCk7XG4gIGxldCBiZXN0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbiAgbGV0IGJlc3REID0gSW5maW5pdHk7XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBieCA9IE1hdGguZmxvb3IobG9jLngpO1xuICBjb25zdCBieSA9IE1hdGguZmxvb3IobG9jLnkpO1xuICBjb25zdCBieiA9IE1hdGguZmxvb3IobG9jLnopO1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBjb25zdCBkMiA9IGR4ICogZHggKyBkeiAqIGR6O1xuICAgICAgaWYgKGQyID49IGJlc3REKSBjb250aW51ZTtcbiAgICAgIGZvciAobGV0IGR5ID0gZHlNaW47IGR5IDw9IGR5TWF4OyBkeSsrKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSk7XG4gICAgICAgICAgaWYgKGIgJiYgaWRzLmluY2x1ZGVzKGIudHlwZUlkKSkge1xuICAgICAgICAgICAgYmVzdEQgPSBkMjtcbiAgICAgICAgICAgIGJlc3QgPSB7IHg6IGJ4ICsgZHggKyAwLjUsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogKyAwLjUgfTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gY2h1bmsgbm90IGxvYWRlZFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHNjYW5DYWNoZS5zZXQoa2V5LCB7IHQ6IG5vdywgcSwgcmVzOiBiZXN0IH0pO1xuICByZXR1cm4gYmVzdDtcbn1cblxuLy8gLS0tLSBNb3ZlbWVudCBoZWxwZXJzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gc3RlcFRvd2FyZChoOiBhbnksIHQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9LCBzcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBjb25zdCBkeCA9IHQueCAtIGxvYy54O1xuICAgIGNvbnN0IGR6ID0gdC56IC0gbG9jLno7XG4gICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgaWYgKGQgPCAwLjQpIHJldHVybjtcbiAgICBjb25zdCBzID0gTWF0aC5taW4oc3BlZWQsIGQpO1xuICAgIGxldCBkeSA9IDA7XG4gICAgaWYgKHQueSA+IGxvYy55ICsgMS4xKSBkeSA9IDAuNTtcbiAgICBlbHNlIGlmICh0LnkgPCBsb2MueSAtIDEuMSkgZHkgPSAtMC41O1xuICAgIGgudGVsZXBvcnQoeyB4OiBsb2MueCArIChkeCAvIGQpICogcywgeTogbG9jLnkgKyBkeSwgejogbG9jLnogKyAoZHogLyBkKSAqIHMgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc05pZ2h0Tm93KCk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHQgPSAod29ybGQgYXMgYW55KS5nZXRUaW1lT2ZEYXkgPyB3b3JsZC5nZXRUaW1lT2ZEYXkoKSA6IDA7XG4gICAgcmV0dXJuIHQgPiAxMzAwMCAmJiB0IDwgMjMwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFuaWMoaDogYW55LCBmcm9tOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGxldCBkeCA9IGxvYy54IC0gZnJvbS54O1xuICAgIGxldCBkeiA9IGxvYy56IC0gZnJvbS56O1xuICAgIGxldCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICBpZiAoZCA8IDAuMSkge1xuICAgICAgY29uc3QgYSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGR4ID0gTWF0aC5jb3MoYSk7XG4gICAgICBkeiA9IE1hdGguc2luKGEpO1xuICAgICAgZCA9IDE7XG4gICAgfVxuICAgIGguYXBwbHlJbXB1bHNlKHsgeDogKGR4IC8gZCkgKiAwLjU1LCB5OiAwLjIyLCB6OiAoZHogLyBkKSAqIDAuNTUgfSk7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA2MCwgeyBhbXBsaWZpZXI6IDIsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIGguYWRkVGFnKFwiaHNfZmxlZVwiKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcInBhbmljXCIsIGUpO1xuICB9XG59XG5cbi8vIC0tLS0gT3duZXIgcmVjb2duaXRpb24gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IG93bmVyU2VlbiA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBzdHJhbmdlcldhcm4gPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gc3RyYW5nZXJXYXJuVGljayhob3JzZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgbGFzdCA9IHN0cmFuZ2VyV2Fybi5nZXQoaG9yc2VJZCkgPz8gMDtcbiAgaWYgKG5vdyAtIGxhc3QgPCA0MDAwKSByZXR1cm4gZmFsc2U7XG4gIHN0cmFuZ2VyV2Fybi5zZXQoaG9yc2VJZCwgbm93KTtcbiAgaWYgKHN0cmFuZ2VyV2Fybi5zaXplID4gNDAwKSBzdHJhbmdlcldhcm4uY2xlYXIoKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbi8vIC0tLS0gTWFpbiBiZWhhdmlvdXIgdGljayAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIGJlaGF2aW9yT2YoaDogYW55LCBwOiBhbnksIGRpbTogYW55LCB3ZWF0aGVyOiBXZWF0aGVyLCBuaWdodDogYm9vbGVhbik6IHZvaWQge1xuICBpZiAoaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgY29uc3QgdGFtZWQgPSBTLmlzVGFtZWQoaCk7XG4gIGNvbnN0IHJpZGRlbiA9IFMuaXNSaWRkZW4oaCk7XG4gIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGNvbnN0IGJhYnkgPSBTLmlzQmFieShoKTtcblxuICAvLyBGb2FsIGZvbGxvd3MgaXRzIG1vdGhlci5cbiAgaWYgKGJhYnkpIHtcbiAgICBjb25zdCBtb21JZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAobW9tSWQgJiYgIXJpZGRlbikge1xuICAgICAgbGV0IG1vbTogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgbW9tID0gd29ybGQuZ2V0RW50aXR5KG1vbUlkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBtb20gPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAobW9tICYmIG1vbS5kaW1lbnNpb24gJiYgbW9tLmRpbWVuc2lvbi5pZCA9PT0gZGltLmlkKSB7XG4gICAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICAgIGNvbnN0IG1sID0gbW9tLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChtbC54IC0gbG9jLngpICoqIDIgKyAobWwueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgICAgaWYgKGQgPiAzLjIgJiYgZCA8IDI4KSBzdGVwVG93YXJkKGgsIG1sLCAwLjY1KTtcbiAgICAgICAgaWYgKG5pZ2h0ICYmIGQgPCA0KSBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDYwLCB7IGFtcGxpZmllcjogNSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuXG4gIC8vIFRocmVhdCBzY2FuOiBob3N0aWxlIG1vYnMgbmVhciB0aGUgaG9yc2UuXG4gIGxldCB0aHJlYXQ6IGFueTtcbiAgaWYgKCFyaWRkZW4pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgbW9icyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcIm1vbnN0ZXJcIl0gfSk7XG4gICAgICBsZXQgYmVzdEQgPSBJbmZpbml0eTtcbiAgICAgIGZvciAoY29uc3QgbSBvZiBtb2JzKSB7XG4gICAgICAgIGlmICghUy5IT1NUSUxFX1RZUEVTLmhhcyhtLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgICAgICBpZiAobS50eXBlSWQgPT09IFwibWluZWNyYWZ0OndvbGZcIiAmJiB0YW1lZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGR4ID0gbS5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICBjb25zdCBkeiA9IG0ubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgICAgY29uc3QgZDIgPSBkeCAqIGR4ICsgZHogKiBkejtcbiAgICAgICAgaWYgKGQyIDwgYmVzdEQpIHtcbiAgICAgICAgICBiZXN0RCA9IGQyO1xuICAgICAgICAgIHRocmVhdCA9IG07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNodW5rIG1heSBub3QgYmUgbG9hZGVkXG4gICAgfVxuICB9XG5cbiAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCkuaWQ7XG4gIGlmICh0aHJlYXQpIHtcbiAgICBjb25zdCBwdWcgPSB0cmFpdCA9PT0gXCJzaHlcIjtcbiAgICBjb25zdCBzdG9ybSA9IHdlYXRoZXIgPT09IFwidGh1bmRlclwiICYmIHRyYWl0ICE9PSBcImJyYXZlXCIgJiYgdHJhaXQgIT09IFwiY2FsbVwiO1xuICAgIGlmICgocHVnIHx8ICghdGFtZWQgJiYgc3Rvcm0pKSAmJiBNYXRoLnJhbmRvbSgpIDwgMC43NSkge1xuICAgICAgcGFuaWMoaCwgdGhyZWF0LmxvY2F0aW9uKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHJlc3QgPiAwKSB7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIFRhbWVkIGhvcnNlcyByZWNvZ25pc2UgdGhlIG93bmVyIHdoZW4gdGhlIG93bmVyIGNvbWVzIGNsb3NlIGFnYWluLlxuICBpZiAodGFtZWQpIHtcbiAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBpZiAob3duZXJJZCkge1xuICAgICAgbGV0IG93bmVyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBvd25lciA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvd25lciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmIChvd25lciAmJiBvd25lci5kaW1lbnNpb24gJiYgb3duZXIuZGltZW5zaW9uLmlkID09PSBkaW0uaWQpIHtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgob3duZXIubG9jYXRpb24ueCAtIGxvYy54KSAqKiAyICsgKG93bmVyLmxvY2F0aW9uLnogLSBsb2MueikgKiogMik7XG4gICAgICAgIGlmIChkIDwgNikge1xuICAgICAgICAgIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gICAgICAgICAgY29uc3QgcHJldiA9IG93bmVyU2Vlbi5nZXQoaC5pZCk7XG4gICAgICAgICAgb3duZXJTZWVuLnNldChoLmlkLCBub3cpO1xuICAgICAgICAgIGlmIChvd25lclNlZW4uc2l6ZSA+IDQwMCkgb3duZXJTZWVuLmNsZWFyKCk7XG4gICAgICAgICAgaWYgKHByZXYgIT09IHVuZGVmaW5lZCAmJiBub3cgLSBwcmV2ID4gMTUwMDApIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIG93bmVyLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4oYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDQzXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDNCKFx1MDQzMCkgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGIWApO1xuICAgICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuNCwgejogbG9jLnogfSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgaWYgKHJpZGRlbikgcmV0dXJuO1xuXG4gIC8vIFVudGFtZWQgaGVyZCBtZW1iZXJzIGZvbGxvdyB0aGUgbGVhZGVyLlxuICBpZiAoIXRhbWVkICYmIHJlc3QgPT09IDApIHtcbiAgICBjb25zdCBsZWFkZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKGxlYWRlcklkKSB7XG4gICAgICBsZXQgbGVhZGVyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBsZWFkZXIgPSB3b3JsZC5nZXRFbnRpdHkobGVhZGVySWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxlYWRlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmIChsZWFkZXIgJiYgbGVhZGVyLmRpbWVuc2lvbiAmJiBsZWFkZXIuZGltZW5zaW9uLmlkID09PSBkaW0uaWQpIHtcbiAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgbGwgPSBsZWFkZXIubG9jYXRpb247XG4gICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxsLnggLSBsb2MueCkgKiogMiArIChsbC56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZCA+IDQgJiYgZCA8IDI2KSBzdGVwVG93YXJkKGgsIGxsLCAwLjU1KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBSZXN0IGJ5IGRheSBhbmQgc2xlZXAgYXQgbmlnaHQuXG4gIGlmIChyZXN0ID09PSAwKSB7XG4gICAgY29uc3QgaWRsZSA9IFMuc3BlZWRIb3Jpem9udGFsKGgpIDwgMC4wNjtcbiAgICBjb25zdCBvd25lckNsb3NlID0gdGFtZWQgJiYgISEoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpICYmICgoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nKTtcbiAgICAgICAgaWYgKCFvIHx8ICFvLmRpbWVuc2lvbiB8fCBvLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHJldHVybiBNYXRoLnNxcnQoKG8ubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueCkgKiogMiArIChvLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLnopICoqIDIpIDwgNztcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoaWRsZSAmJiAhdGhyZWF0ICYmIG1vZGUgIT09IFwiZm9sbG93XCIgJiYgIW93bmVyQ2xvc2UgJiYgd2VhdGhlciA9PT0gXCJjbGVhclwiKSB7XG4gICAgICBpZiAobmlnaHQgJiYgTWF0aC5yYW5kb20oKSA8IDAuMzUpIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDIpO1xuICAgICAgfSBlbHNlIGlmICghbmlnaHQgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDYpIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBjb25zdCB3YWtlID0gKG5pZ2h0ICYmIHJlc3QgPT09IDEpIHx8ICghbmlnaHQgJiYgcmVzdCA9PT0gMikgfHwgd2VhdGhlciAhPT0gXCJjbGVhclwiO1xuICAgIGlmICh3YWtlKSB7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDgwLCB7IGFtcGxpZmllcjogcmVzdCA9PT0gMiA/IDYgOiAzLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cbiAgaWYgKHJlc3QgPiAwKSByZXR1cm47XG5cbiAgLy8gU2VlayB3YXRlciB3aGVuIHRoaXJzdHkuXG4gIGNvbnN0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gIGlmICh0aGlyc3QgPCA0NSkge1xuICAgIGNvbnN0IHdhdGVyID0gY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCA4KTtcbiAgICBpZiAod2F0ZXIpIHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KCh3YXRlci54IC0gbG9jLngpICoqIDIgKyAod2F0ZXIueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgIGlmIChkID4gMi4yKSBzdGVwVG93YXJkKGgsIHdhdGVyLCAwLjYpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICAvLyBTZWVrIGZvb2Qgd2hlbiBodXJ0IG9yIGh1bmdyeS5cbiAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gICAgY29uc3QgaHVuZ3J5ID0gaHAuY3VyIDwgaHAubWF4ICogMC43NSB8fCBNYXRoLnJhbmRvbSgpIDwgMC4wNTtcbiAgICBpZiAoaHVuZ3J5KSB7XG4gICAgICBjb25zdCB0cm91Z2ggPSBjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCA4KTtcbiAgICAgIGNvbnN0IHRhcmdldCA9XG4gICAgICAgIHRyb3VnaCA/PyBjYWNoZWRGaW5kKGgsIFwiZ3Jhc3NcIiwgW1wibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIsIFwibWluZWNyYWZ0OmdyYXNzXCIsIFwibWluZWNyYWZ0OnRhbGxfZ3Jhc3NcIiwgXCJtaW5lY3JhZnQ6ZmVyblwiXSwgNiwgLTEsIDApO1xuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KCh0YXJnZXQueCAtIGxvYy54KSAqKiAyICsgKHRhcmdldC56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZCA+IDEuOCkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNTUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja0JlaGF2aW9yKCk6IHZvaWQge1xuICBjb25zdCBuaWdodCA9IGlzTmlnaHROb3coKTtcbiAgY29uc3QgcGxheWVycyA9IHdvcmxkLmdldEFsbFBsYXllcnMoKTtcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBmb3IgKGNvbnN0IHAgb2YgcGxheWVycykge1xuICAgIGxldCBkaW06IGFueTtcbiAgICB0cnkge1xuICAgICAgZGltID0gcC5kaW1lbnNpb247XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgY29uc3Qgd2VhdGhlciA9IHdlYXRoZXJPZihkaW0pO1xuICAgIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMzIsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICBpZiAoc2Vlbi5oYXMoaC5pZCkpIGNvbnRpbnVlO1xuICAgICAgc2Vlbi5hZGQoaC5pZCk7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBSYWluIG1ha2VzIHRoZSBjb2F0IHdldDsgY2xlYXIgd2VhdGhlciBkcmllcyBpdC5cbiAgICAgICAgY29uc3Qgd2V0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgPT09IHRydWU7XG4gICAgICAgIGlmICh3ZWF0aGVyID09PSBcImNsZWFyXCIgJiYgd2V0KSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2V0LCBmYWxzZSk7XG4gICAgICAgIGVsc2UgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhd2V0KSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2V0LCB0cnVlKTtcbiAgICAgICAgYmVoYXZpb3JPZihoLCBwLCBkaW0sIHdlYXRoZXIsIG5pZ2h0KTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJiZWhhdmlvclwiLCBlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFNBQUFBLFNBQU8sVUFBQUMsZUFBYzs7O0FDQTlCO0FBQUEsRUFDRSxRQUFVO0FBQUEsSUFDUjtBQUFBLE1BQ0UsSUFBTTtBQUFBLE1BQ04sTUFBUSxFQUFFLElBQU0sb0RBQVksSUFBTSxVQUFVO0FBQUEsTUFDNUMsUUFBVSxDQUFDLElBQUksRUFBRTtBQUFBLE1BQ2pCLE9BQVMsQ0FBQyxNQUFNLElBQUk7QUFBQSxNQUNwQixNQUFRLENBQUMsS0FBSyxHQUFHO0FBQUEsTUFDakIsT0FBUztBQUFBLE1BQ1QsT0FBUztBQUFBLE1BQ1QsT0FBUztBQUFBLE1BQ1QsTUFBUSxDQUFDLEdBQUcsQ0FBQztBQUFBLE1BQ2IsVUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsVUFBWTtBQUFBLE1BQ1osTUFBUSxFQUFFLEtBQU8sT0FBTyxLQUFPLEtBQUssS0FBTyxLQUFLO0FBQUEsSUFDbEQ7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFNO0FBQUEsTUFDTixNQUFRLEVBQUUsSUFBTSxrRkFBaUIsSUFBTSxhQUFhO0FBQUEsTUFDcEQsUUFBVSxDQUFDLElBQUksRUFBRTtBQUFBLE1BQ2pCLE9BQVMsQ0FBQyxLQUFNLElBQUk7QUFBQSxNQUNwQixNQUFRLENBQUMsS0FBSyxHQUFHO0FBQUEsTUFDakIsT0FBUztBQUFBLE1BQ1QsT0FBUztBQUFBLE1BQ1QsT0FBUztBQUFBLE1BQ1QsTUFBUSxDQUFDLEdBQUcsQ0FBQztBQUFBLE1BQ2IsVUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsVUFBWTtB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QUFDdEIsRUFBQUMsUUFBTTtBQUFBLElBQ0o7QUFBQSxFQUNGO0FBQ0YsR0FBRyxHQUFHOyIsCiAgIm5hbWVzIjogWyJ3b3JsZCIsICJzeXN0ZW0iLCAic3lzdGVtIiwgIndvcmxkIiwgInN5c3RlbSIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAiTW9kYWxGb3JtRGF0YSIsICJ3b3JsZCIsICJzeXN0ZW0iLCAiQWN0aW9uRm9ybURhdGEiLCAidG90YWwiLCAid29ybGQiLCAicSIsICJBY3Rpb25Gb3JtRGF0YSIsICJzeXN0ZW0iLCAid29ybGQiLCAic3lzdGVtIiwgIkl0ZW1TdGFjayIsICJBY3Rpb25Gb3JtRGF0YSIsICJzeXN0ZW0iLCAiQWN0aW9uRm9ybURhdGEiLCAiSXRlbVN0YWNrIiwgInB1dCIsICJ3b3JsZCIsICJ3b3JsZCIsICJ3b3JsZCIsICJiciIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIk1vZGFsRm9ybURhdGEiLCAid29ybGQiLCAiaCIsICJ3b3JsZCIsICJzeXN0ZW0iLCAid29ybGQiLCAiSXRlbVN0YWNrIiwgImd5IiwgIkl0ZW1TdGFjayIsICJ0b3RhbCIsICJ3b3JsZCIsICJwIiwgImRpbSIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAid29ybGQiLCAiSXRlbVN0YWNrIiwgIkVOQ0hfUlUiLCAiaCIsICJ3b3JsZCIsICJ3b3JsZCIsICJtb3VudE9mIiwgIndvcmxkIiwgInRvcFNvbGlkIiwgIndvcmxkIiwgInRvcFNvbGlkIiwgIm1vdW50T2YiLCAic3lzdGVtIiwgInN5c3RlbSIsICJiciIsICJzeXN0ZW0iLCAid29ybGQiXQp9Cg==
