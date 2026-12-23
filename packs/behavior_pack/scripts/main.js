// src/main.ts
import { world as world12, system as system8 } from "@minecraft/server";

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
  call: "hs:call"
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
import { world as world7, system as system5, ItemStack as ItemStack3 } from "@minecraft/server";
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

// src/behavior.ts
import { system as system4, world as world6 } from "@minecraft/server";
var weatherByDim = /* @__PURE__ */ new Map();
function initWeather() {
  try {
    world6.afterEvents.weatherChange?.subscribe((ev) => {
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
    const o = world6.getEntity(ownerId);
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
    const after = world6.afterEvents?.chatSend;
    if (after && typeof after.subscribe === "function") {
      after.subscribe(handler);
      return;
    }
    const before = world6.beforeEvents?.chatSend;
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
    const dim = world6.getDimension(dimName);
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
          mom = world6.getEntity(momId);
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
    const t = world6.getTimeOfDay ? world6.getTimeOfDay() : 0;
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
        mom = world6.getEntity(momId);
      } catch {
        mom = void 0;
      }
      if (mom && mom.dimension && mom.dimension.id === dim.id) {
        const loc = h.location;
        const ml = mom.location;
        const d = Math.sqrt((ml.x - loc.x) ** 2 + (ml.z - loc.z) ** 2);
        const br = breedOfEntity(h.typeId);
        if (br && br.perk === "glide" && !h.hasTag(FOAL_FLY_TAG)) {
          const momFlies = mom.getDynamicProperty(K.flight) === true;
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
        owner = world6.getEntity(ownerId);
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
  const callUntil = getNum(h, K.call, 0);
  if (callUntil > Date.now()) {
    const ownerId = h.getDynamicProperty(K.owner);
    let caller;
    try {
      caller = ownerId ? world6.getEntity(ownerId) : void 0;
    } catch {
      caller = void 0;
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
      h.setDynamicProperty(K.call, 0);
    }
  } else if (callUntil > 0) {
    h.setDynamicProperty(K.call, 0);
  }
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
  if (!tamed && rest === 0) {
    const leaderId = h.getDynamicProperty(K.herdLeader);
    if (leaderId) {
      let leader;
      try {
        leader = world6.getEntity(leaderId);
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
        const o = world6.getEntity(h.getDynamicProperty(K.owner));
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
  const players = world6.getAllPlayers();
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
        const br = breedOfEntity(h.typeId);
        if ((!br || br.perk !== "fire") && !hasWintershoe(h) && isWinterAt(h)) {
          try {
            h.addEffect("slowness", 60, { amplifier: 0, showParticles: false });
          } catch {
          }
        }
        if (weather !== "clear" && !isBaby(h) && !h.hasTag("hs_downed") && !isCold(h)) {
          if ((!br || br.perk !== "fire") && Math.random() < 6e-3) catchCold(h);
        }
        behaviorOf(h, p, dim, weather, night);
      } catch (e) {
        logError("behavior", e);
      }
    }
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
    sick ? "\xA7c\u{1F927} \u041F\u0440\u043E\u0441\u0442\u0443\u0436\u0435\u043D\u0430: \u0434\u0430\u0439 \u043F\u0443\u0447\u043E\u043A \u0442\u0440\u0430\u0432 \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u0432 \u0442\u0451\u043F\u043B\u043E\u0435 \u0441\u0442\u043E\u0439\u043B\u043E/\u043A\u043E\u0441\u0442\u0451\u0440." : "\u{1F927} \u041F\u0440\u043E\u0441\u0442\u0443\u0434\u0430: \xA7f\u043D\u0435\u0442",
    downed ? "\xA7c\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430! \u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C." : ""
  ].filter((l) => l.length > 0).join("\n") + flyLine;
  const form = new ActionFormData4().title("\u{1F4CB} \u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043B\u043E\u0448\u0430\u0434\u0438").body(body).button(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[gait]}`).button(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${modeRu}`).button("\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C").button("\u270F \u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C").button("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430\u0442\u044C (\u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u0432 \u0440\u0443\u043A\u0435)").button("\u{1F5D1} \u0421\u043D\u044F\u0442\u044C \u043F\u043E\u0434\u043A\u043E\u0432\u0443").button("\u{1F998} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B (\u0434\u043E\u0432\u0435\u0440\u0438\u0435 4+)").button("\u{1F392} \u0421\u0443\u043C\u043A\u0438 (27)").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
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
function sellPrice(h) {
  const br = breedOfEntity(h.typeId);
  const base = br ? 10 + Math.round((br.health[0] + br.health[1]) / 8) : 8;
  const mythic = br && br.mythical ? 12 : 0;
  const lvl = Math.floor(getNum(h, K.xp, 0) / 10);
  return base + Math.round(bondOf(h)) * 2 + mythic + Math.min(6, lvl);
}
function openSellMenu(player) {
  let horses = [];
  try {
    horses = player.dimension.getEntities({ location: player.location, maxDistance: 12, families: ["horse"] }).filter((h) => isTamed(h) && !h.hasTag("hs_downed"));
  } catch {
    horses = [];
  }
  if (horses.length === 0) {
    player.onScreenDisplay.setActionBar("\u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438.");
    return;
  }
  const list = horses.slice(0, 12);
  const form = new ActionFormData4().title("\u{1F434} \u0420\u044B\u043D\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439").body("\xA77\u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u043F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0440\u044F\u0434\u043E\u043C.\n\xA77\u0426\u0435\u043D\u0430 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u043F\u043E\u0440\u043E\u0434\u044B, \u0434\u043E\u0432\u0435\u0440\u0438\u044F \u0438 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041B\u043E\u0448\u0430\u0434\u044C \u0443\u0439\u0434\u0451\u0442 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430.");
  for (const h of list) {
    form.button(`\u{1F434} ${entityName(h)} (${breedLabel(h)}) \u2014 ${sellPrice(h)} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432`);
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
        const price = sellPrice(h);
        const name = entityName(h);
        const br = breedOfEntity(h.typeId);
        h.remove();
        giveItem(player, "minecraft:emerald", price);
        player.playSound("random.orb");
        player.onScreenDisplay.setActionBar(`\u{1F434} \u041F\u0440\u043E\u0434\u0430\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.`);
        questEvent(player, "sell_breed", br ? br.id : "");
        grant(player, "trader");
      } catch {
      }
    });
  }).catch(() => void 0);
}
function openTraderMenu(player) {
  let day = 0;
  try {
    day = world7.getDay();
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
        } else if (sel === offers.length) {
          system5.run(() => openSellMenu(player));
        } else if (sel === offers.length + 1) {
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
import { world as world10, system as system6 } from "@minecraft/server";

// src/structures.ts
import { world as world8, ItemStack as ItemStack4 } from "@minecraft/server";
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
  const players = world8.getAllPlayers();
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
    last = world8.getDynamicProperty(STRUCT_CD) ?? 0;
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
    world8.setDynamicProperty(STRUCT_CD, Date.now());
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
import { world as world9, ItemStack as ItemStack5, BlockPermutation } from "@minecraft/server";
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
  for (const p of world9.getAllPlayers()) {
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
      if (isCold(h)) regen *= 0.5;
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
  system6.runInterval(() => safeTick("tickBehavior", tickBehavior), 40);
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
  world12.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.7.0 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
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
system8.afterEvents.scriptEventReceive.subscribe(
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
      if (event.id === `${PREFIX}:call`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        onChatCall(player, String(event.message ?? ""));
        return;
      }
      if (event.id === `${PREFIX}:help`) {
        world12.sendMessage(
          "\xA76[hs] \xA7r/scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:call <\u043A\u043B\u0438\u0447\u043A\u0430>, hs:struct, hs:diag, hs:help"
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
system8.runTimeout(() => {
  world12.sendMessage(
    "\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B. \u041F\u0435\u0433\u0430\u0441 \u0432\u0437\u043B\u0435\u0442\u0430\u0435\u0442 \u0441\u0430\u043C: \u0441\u044F\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432\u0432\u0435\u0440\u0445 (\u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u0440\u044B\u0436\u043E\u043A \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435). \u041A\u0440\u0438\u043A\u043D\u0438 \u043A\u043B\u0438\u0447\u043A\u0443 \u043B\u043E\u0448\u0430\u0434\u0438 \u0432 \u0447\u0430\u0442 \u0440\u044F\u0434\u043E\u043C \u2014 \u043E\u043D\u0430 \u043F\u0440\u0438\u0431\u0435\u0436\u0438\u0442."
  );
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvYWNoaWV2ZW1lbnRzLnRzIiwgIi4uLy4uLy4uL3NyYy9leHRyYXMudHMiLCAiLi4vLi4vLi4vc3JjL2ZsaWdodC50cyIsICIuLi8uLi8uLi9zcmMvZGlhZy50cyIsICIuLi8uLi8uLi9zcmMvYmVoYXZpb3IudHMiLCAiLi4vLi4vLi4vc3JjL3N5c3RlbXMudHMiLCAiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMudHMiLCAiLi4vLi4vLi4vc3JjL3dvcmxkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IG9uSXRlbVVzZSwgb25JbnRlcmFjdEVudGl0eSB9IGZyb20gXCIuL2l0ZW1zXCI7XG5pbXBvcnQgeyBzdGFydFN5c3RlbXMsIG9uRGllLCBvbkh1cnQgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvbkJyZWFrQmxvY2ssIG9uSW50ZXJhY3RCbG9jayB9IGZyb20gXCIuL3dvcmxkXCI7XG5pbXBvcnQgeyBsb2dFcnJvciwgc2FmZUhhbmRsZXIsIHNlbmREaWFnIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHsgb25DaGF0Q2FsbCB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5cbmNvbnN0IFBSRUZJWCA9IFwiaHNcIjtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3NltcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwMEE3clx1MDQzQ1x1MDQzRVx1MDQzNCB2MS43LjAgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNELiBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQ6ICR7QlJFRURTLmxlbmd0aH0gKFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NTogJHtNWVRISUNBTF9CUkVFRFMubGVuZ3RofSkuYCk7XG59LCA0MCk7XG5cbnN0YXJ0U3lzdGVtcygpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5pdGVtVXNlLnN1YnNjcmliZShzYWZlSGFuZGxlcihcIml0ZW1Vc2VcIiwgKGV2OiBhbnkpID0+IG9uSXRlbVVzZShldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoRW50aXR5LnN1YnNjcmliZShcbiAgc2FmZUhhbmRsZXIoXCJwbGF5ZXJJbnRlcmFjdFdpdGhFbnRpdHlcIiwgKGV2OiBhbnkpID0+IG9uSW50ZXJhY3RFbnRpdHkoZXYpKSxcbik7XG5cbndvcmxkLmFmdGVyRXZlbnRzLmVudGl0eUh1cnQuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiZW50aXR5SHVydFwiLCAoZXY6IGFueSkgPT4gb25IdXJ0KGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlEaWUuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiZW50aXR5RGllXCIsIChldjogYW55KSA9PiBvbkRpZShldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVyQnJlYWtCbG9jay5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJwbGF5ZXJCcmVha0Jsb2NrXCIsIChldjogYW55KSA9PiBvbkJyZWFrQmxvY2soZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckludGVyYWN0V2l0aEJsb2NrLnN1YnNjcmliZShcbiAgc2FmZUhhbmRsZXIoXCJwbGF5ZXJJbnRlcmFjdFdpdGhCbG9ja1wiLCAoZXY6IGFueSkgPT4gb25JbnRlcmFjdEJsb2NrKGV2KSksXG4pO1xuXG5zeXN0ZW0uYWZ0ZXJFdmVudHMuc2NyaXB0RXZlbnRSZWNlaXZlLnN1YnNjcmliZShcbiAgKGV2ZW50OiBhbnkpID0+IHtcbiAgICB0cnkge1xuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9Omxpc3RgKSB7XG4gICAgICAgIGNvbnN0IGxpc3QgPSBCUkVFRFMubWFwKChiKSA9PiBgJHtiLmlkfSAoJHtiLm5hbWUucnV9KSR7Yi5teXRoaWNhbCA/IFwiIFx1MjcyOFwiIDogXCJcIn1gKS5qb2luKFwiLCBcIik7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2WyR7UFJFRklYfV0gXHUwMEE3ciR7bGlzdH1gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmJyZWVkYCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGJyZWVkID0gZ2V0QnJlZWQoZXZlbnQubWVzc2FnZS50cmltKCkpO1xuICAgICAgICBpZiAoIWJyZWVkKSB7XG4gICAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2NbJHtQUkVGSVh9XSBcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QjogJHtldmVudC5tZXNzYWdlfWApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7YnJlZWQuaWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiAke2JyZWVkLm5hbWUucnV9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpucGNgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgICAgY29uc3QgbnBjID0gZXZlbnQubWVzc2FnZS50cmltKCkgPT09IFwiZmFycmllclwiID8gXCJoczpmYXJyaWVyXCIgOiBcImhzOnRyYWRlclwiO1xuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkobnBjLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3YVske1BSRUZJWH1dIE5QQyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0Q6ICR7bnBjfWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06ZGlhZ2ApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAocGxheWVyICYmIHBsYXllci50eXBlSWQgPT09IFwibWluZWNyYWZ0OnBsYXllclwiKSBzZW5kRGlhZyhwbGF5ZXIpO1xuICAgICAgICBlbHNlIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W2hzOmRpYWddIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQzOFx1MDQ0OFx1MDQ0M1x1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDM2XHUwNDQzXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCIFx1MDQ0MVx1MDQzRVx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzRSAoY29udGVudCBsb2cpLmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06Y2FsbGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBvbkNoYXRDYWxsKHBsYXllciwgU3RyaW5nKGV2ZW50Lm1lc3NhZ2UgPz8gXCJcIikpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06aGVscGApIHtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoXG4gICAgICAgICAgXCJcdTAwQTc2W2hzXSBcdTAwQTdyL3NjcmlwdGV2ZW50IGhzOmxpc3QsIGhzOmJyZWVkIDxpZD4sIGhzOm5wYyB0cmFkZXJ8ZmFycmllciwgaHM6Y2FsbCA8XHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwPiwgaHM6c3RydWN0LCBoczpkaWFnLCBoczpoZWxwXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06c3RydWN0YCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAod29ybGQgYXMgYW55KS5zZXREeW5hbWljUHJvcGVydHkoXCJoczpzdHJ1Y3RfY2RcIiwgMCk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICBsb2dFcnJvcihcInN0cnVjdFwiLCBlKTtcbiAgICAgICAgfVxuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Nltoc10gXHUwMEE3clx1MDQxRlx1MDQzRVx1MDQzOFx1MDQ0MVx1MDQzQSBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzOVx1MDQzQVx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDQxICgke01hdGguZmxvb3IobG9jLngpfSwgJHtNYXRoLmZsb29yKGxvYy55KX0sICR7TWF0aC5mbG9vcihsb2Mueil9KS4uLmApO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKFwic2NyaXB0RXZlbnRcIiwgZSk7XG4gICAgfVxuICB9LFxuICB7IG5hbWVzcGFjZXM6IFtQUkVGSVhdIH0sXG4pO1xuXG5zeXN0ZW0ucnVuVGltZW91dCgoKSA9PiB7XG4gIHdvcmxkLnNlbmRNZXNzYWdlKFxuICAgIFwiXHUwMEE3N1tcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzOCBcdTA0M0RcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTIwMTQgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mi4gXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDAsIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0NDIgXHUwNDNDXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDMyLCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQyIFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0M0VcdTA0MzIuIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0MzggXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBIFx1MDQzNFx1MDQzMFx1MDQ0RVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NEIuIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0MzVcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDMwXHUwNDNDOiBcdTA0NDFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0NcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDMyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1IChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQ0Qlx1MDQzNlx1MDQzRVx1MDQzQSBcdTA0MzIgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDM0XHUwNDQzXHUwNDQ1XHUwNDM1KS4gXHUwNDFBXHUwNDQwXHUwNDM4XHUwNDNBXHUwNDNEXHUwNDM4IFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDMyIFx1MDQ0N1x1MDQzMFx1MDQ0MiBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzRVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzhcdTA0NDIuXCIsXG4gICk7XG59LCAxMDApO1xuIiwgIntcbiAgXCJicmVlZHNcIjogW1xuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcmFiaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQwXHUwNDMwXHUwNDMxXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBcmFiaWFuXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMiwgMjZdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45XSxcbiAgICAgIFwic2NhbGVcIjogMC45NixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC43LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJhcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwibWFuZXV2ZXJcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMS4yLCBcInZhbFwiOiAwLjk1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJha2hhbF90ZWtlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDEwXHUwNDQ1XHUwNDMwXHUwNDNCXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJBa2hhbC1UZWtlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyMCwgMjRdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4zMCwgMC4zNl0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wMixcbiAgICAgIFwic2xvdHNcIjogOSxcbiAgICAgIFwid2F0ZXJcIjogMC40NSxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3VnYXJfY3ViZVwiLFxuICAgICAgXCJwZXJrXCI6IFwic2hpbW1lclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDQsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS45IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJmcmllc2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQyNFx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiRnJpZXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzMwLCAzNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC41NSwgMC43NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDgsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzQsIDZdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOnN3ZWV0X2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZGFya19yZXNpc3RcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMTIsIFwidmFsXCI6IDAuNDIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInNoaXJlXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsIFwiZW5cIjogXCJTaGlyZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDYsIDUyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTEsIDAuMTVdLFxuICAgICAgXCJqdW1wXCI6IFswLjQsIDAuNTJdLFxuICAgICAgXCJzY2FsZVwiOiAxLjI0LFxuICAgICAgXCJzbG90c1wiOiAyNyxcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAzXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJicmVhZFwiLFxuICAgICAgXCJwZXJrXCI6IFwicmFtXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDIsIFwic2F0XCI6IDAuOTUsIFwidmFsXCI6IDAuNjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImNseWRlc2RhbGVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NDFcdTA0MzRcdTA0MzVcdTA0MzlcdTA0M0JcIiwgXCJlblwiOiBcIkNseWRlc2RhbGVcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzQwLCA0NF0sXG4gICAgICBcInNwZWVkXCI6IFswLjEzLCAwLjE3XSxcbiAgICAgIFwianVtcFwiOiBbMC40MiwgMC41NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMTgsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAxLjM1LCBcInZhbFwiOiAxLjI1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJtdXN0YW5nXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIFwiZW5cIjogXCJNdXN0YW5nXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNywgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNiwgMC44XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC43NSxcbiAgICAgIFwidGFtZVwiOiBbNSwgOF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6b2F0X3NoZWFmXCIsXG4gICAgICBcInBlcmtcIjogXCJwbGFpbnNcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAxLCBcInNhdFwiOiAwLjY1LCBcInZhbFwiOiAxLjA1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJhcHBhbG9vc2FcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgXCJlblwiOiBcIkFwcGFsb29zYVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjQsIDI4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjUsIDAuMzFdLFxuICAgICAgXCJqdW1wXCI6IFswLjcsIDAuOTVdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAxLjAsXG4gICAgICBcInRhbWVcIjogWzIsIDRdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImNhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYWdpbGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjoge1xuICAgICAgICBcImh1ZVwiOiAwLjA4LFxuICAgICAgICBcInNhdFwiOiAwLjIyLFxuICAgICAgICBcInZhbFwiOiAyLjYsXG4gICAgICAgIFwicGF0dGVyblwiOiBcInNwb3RzXCIsXG4gICAgICAgIFwiZGVuc2l0eVwiOiAwLjE2LFxuICAgICAgICBcInNwb3RcIjogeyBcImh1ZVwiOiAwLjA3LCBcInNhdFwiOiAwLjQsIFwidmFsXCI6IDAuMjggfVxuICAgICAgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFuZGFsdXNpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFuZGFsdXNpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI0LCAwLjMwXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjA0LFxuICAgICAgXCJzbG90c1wiOiAxMixcbiAgICAgIFwid2F0ZXJcIjogMC44LFxuICAgICAgXCJ0YW1lXCI6IFszLCA1XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfbWFzaFwiLFxuICAgICAgXCJwZXJrXCI6IFwiYnJhdmVcIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDcsIFwidmFsXCI6IDEuNywgXCJwYXR0ZXJuXCI6IFwiZGFwcGxlXCIsIFwiZGVuc2l0eVwiOiAwLjM0IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpY2VsYW5kaWNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkljZWxhbmRpY1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjRdLFxuICAgICAgXCJqdW1wXCI6IFswLjUsIDAuNjVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjksXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjQsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOmNsb3ZlclwiLFxuICAgICAgXCJwZXJrXCI6IFwidG9sdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuOSwgXCJ2YWxcIjogMS43NSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiaGFmbGluZ2VyXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsIFwiZW5cIjogXCJIYWZsaW5nZXJcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjE4LCAwLjIyXSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMC45MixcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwic3VnYXJcIixcbiAgICAgIFwicGVya1wiOiBcIm1vdW50YWluXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogLTAuMDA1LCBcInNhdFwiOiAxLjYsIFwidmFsXCI6IDEuMzUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInVuaWNvcm5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcIiwgXCJlblwiOiBcIlVuaWNvcm5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCAzOF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC43NSwgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOTUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAxLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiaGVhbF9yaWRlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjAzLCBcInZhbFwiOiAzLjIgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBlZ2FzdXNcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcIiwgXCJlblwiOiBcIlBlZ2FzdXNcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI4LCAzMl0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC44NSwgMS4wNV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwiZ2xpZGVcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wOCwgXCJ2YWxcIjogMi40IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJpbmZlcm5hbFwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcIiwgXCJlblwiOiBcIkluZmVybmFsIFN0ZWVkXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFszNCwgNDBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yOCwgMC4zNF0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMDUsXG4gICAgICBcInNsb3RzXCI6IDE1LFxuICAgICAgXCJ3YXRlclwiOiAwLjEsXG4gICAgICBcInRhbWVcIjogWzEsIDFdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImdvbGRlbl9hcHBsZVwiLFxuICAgICAgXCJwZXJrXCI6IFwiZmlyZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wMywgXCJzYXRcIjogMS40LCBcInZhbFwiOiAwLjU1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJwaGFudG9tX3N0ZWVkXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcImVuXCI6IFwiTW9vbmxpdCBQaGFudG9tXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNiwgMC4zMl0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC44NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuOSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2NhcnJvdFwiLFxuICAgICAgXCJwZXJrXCI6IFwibmlnaHRcIixcbiAgICAgIFwibXl0aGljYWxcIjogdHJ1ZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuNiwgXCJzYXRcIjogMC41LCBcInZhbFwiOiAxLjMgfVxuICAgIH1cbiAgXVxufVxuIiwgImltcG9ydCBkYXRhIGZyb20gXCIuL2JyZWVkcy5qc29uXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJlZWQge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiB7IHJ1OiBzdHJpbmc7IGVuOiBzdHJpbmcgfTtcbiAgaGVhbHRoOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzcGVlZDogW251bWJlciwgbnVtYmVyXTtcbiAganVtcDogW251bWJlciwgbnVtYmVyXTtcbiAgc2NhbGU6IG51bWJlcjtcbiAgc2xvdHM6IG51bWJlcjtcbiAgd2F0ZXI6IG51bWJlcjtcbiAgdGFtZTogW251bWJlciwgbnVtYmVyXTtcbiAgZmF2b3JpdGU6IHN0cmluZztcbiAgcGVyazogc3RyaW5nO1xuICBteXRoaWNhbDogYm9vbGVhbjtcbiAgY29hdDogUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG59XG5cbmV4cG9ydCBjb25zdCBOQU1FU1BBQ0UgPSBcImhzXCI7XG5cbmV4cG9ydCBjb25zdCBCUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBkYXRhLmJyZWVkcyBhcyB1bmtub3duIGFzIEJyZWVkW107XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZEVudGl0eUlkKGJyZWVkOiBCcmVlZCk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtOQU1FU1BBQ0V9OiR7YnJlZWQuaWR9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJyZWVkKGlkOiBzdHJpbmcpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRPZkVudGl0eSh0eXBlSWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgaWYgKCF0eXBlSWQuc3RhcnRzV2l0aChgJHtOQU1FU1BBQ0V9OmApKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gZ2V0QnJlZWQodHlwZUlkLnNsaWNlKE5BTUVTUEFDRS5sZW5ndGggKyAxKSk7XG59XG5cbmV4cG9ydCBjb25zdCBNWVRISUNBTF9CUkVFRFM6IHJlYWRvbmx5IEJyZWVkW10gPSBCUkVFRFMuZmlsdGVyKChiKSA9PiBiLm15dGhpY2FsKTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNWVRISUNBTF9CUkVFRFMsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuSG9yc2VNZW51LCBvcGVuVHJhZGVyTWVudSwgb3BlbkZhcnJpZXJNZW51LCBzaG93U2Nyb2xsIH0gZnJvbSBcIi4vdWlcIjtcbmltcG9ydCB7IHNob3dCb25kQ2hhbmdlIH0gZnJvbSBcIi4vc3lzdGVtc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RFdmVudCB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgb3Blbk5hbWVCb29rTWVudSwgb3BlbkNhcnRNZW51LCBlcXVpcFZlbHRyYXAsIHN5bmNIb3JzZVZpc3VhbHMgfSBmcm9tIFwiLi9leHRyYXNcIjtcbmltcG9ydCB7IGdyYW50LCByZWNvcmRUYW1lZEJyZWVkIH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7IGN1cmVDb2xkLCBpc0NvbGQgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuXG5jb25zdCBCUkVFRElOR19GT09EUyA9IG5ldyBTZXQoW1wiaHM6b2F0X21hc2hcIiwgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCBcImhzOnN1Z2FyX2N1YmVcIiwgXCJoczpzd2VldF9jYXJyb3RcIiwgXCJoczpncmFpbl9taXhcIl0pO1xuXG5mdW5jdGlvbiBjb25zdW1lSGVsZChwbGF5ZXI6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICBjb25zdCBjdXIgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICBpZiAoY3VyICYmIGN1ci50eXBlSWQgPT09IGl0ZW1TdGFjay50eXBlSWQpIHtcbiAgICAgIGlmIChjdXIuYW1vdW50ID4gMSkge1xuICAgICAgICBjdXIuYW1vdW50IC09IDE7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgY3VyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGZhdm9yaXRlT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKGJyKSByZXR1cm4gYnIuZmF2b3JpdGU7XG4gIHJldHVybiBTLkJSRUVEX0ZPT0RbaC50eXBlSWRdID8/IFwibWluZWNyYWZ0OmFwcGxlXCI7XG59XG5cbmZ1bmN0aW9uIHRyeUJyZWVkKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGlmICghQlJFRURJTkdfRk9PRFMuaGFzKGl0ZW1JZCkpIHJldHVybiBmYWxzZTtcbiAgaWYgKFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG90aGVyID0gcGxheWVyLmRpbWVuc2lvblxuICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgaWYgKGUuaWQgPT09IGguaWQgfHwgUy5pc0JhYnkoZSkgfHwgIVMuaXNUYW1lZChlKSB8fCBlLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDptdWxlXCIgfHwgZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRvbmtleVwiKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCB0ID0gUy5nZXROdW0oZSwgXCJoczpicmVkX3JlYWR5XCIsIDApO1xuICAgICAgcmV0dXJuIG5vdyAtIHQgPCAyMDAwMCAmJiBub3cgLSB0ID4gMTAwMDtcbiAgICB9KTtcbiAgaWYgKG90aGVyKSB7XG4gICAgLy8gdmFuaWxsYS1zdHlsZSA1MC81MCBicmVlZCBpbmhlcml0YW5jZSB3aXRob3V0IGh5YnJpZHNcbiAgICBjb25zdCBhID0gYnJlZWRPZkVudGl0eShvdGhlci50eXBlSWQpO1xuICAgIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBsZXQgY2hpbGRUeXBlID0gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICBpZiAoYSB8fCBiKSB7XG4gICAgICBjb25zdCBwaWNrID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IGEgPz8gYiA6IGIgPz8gYTtcbiAgICAgIGlmIChwaWNrKSBjaGlsZFR5cGUgPSBgaHM6JHtwaWNrLmlkfWA7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHtcbiAgICAgIHg6IChoLmxvY2F0aW9uLnggKyBvdGhlci5sb2NhdGlvbi54KSAvIDIsXG4gICAgICB5OiBNYXRoLm1heChoLmxvY2F0aW9uLnksIG90aGVyLmxvY2F0aW9uLnkpLFxuICAgICAgejogKGgubG9jYXRpb24ueiArIG90aGVyLmxvY2F0aW9uLnopIC8gMixcbiAgICB9O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiYWJ5ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShjaGlsZFR5cGUsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBiYWJ5LnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzLCBgJHtTLmVudGl0eU5hbWUob3RoZXIpfSAoJHtTLmJyZWVkTGFiZWwob3RoZXIpfSkgKyAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSlgKTtcbiAgICAgIC8vIEZvYWxzIGZvbGxvdyB0aGVpciBtb3RoZXIgKHRoZSBob3JzZSB0aGF0IHdhcyBmZWQgZmlyc3QgLyBzZWNvbmQpLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYmFieS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgb3RoZXIuaWQpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNldE1vdGhlclwiLCBlKTtcbiAgICAgIH1cbiAgICAgIFMuYXNzaWduVHJhaXQoYmFieSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmJyZWF0aFwiKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0E6ICR7Uy5icmVlZExhYmVsKGJhYnkpfSFgKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJicmVlZGVyXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIG90aGVyLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgRGF0ZS5ub3coKSk7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzlFIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDNBIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MzZcdTA0MzUgXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGZlZWRIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtU3RhY2s6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBpZiAoZG93bmVkKSB7XG4gICAgaWYgKCFTLkZPT0RTW2lkXSAmJiBpZCAhPT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIpIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDIVwiKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWF4KDEsIGhwLmVmZmVjdGl2ZU1heCAvIDIpKTtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmRvd25lZCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdW5kZWZpbmVkKTtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCEgXHUwNDE2XHUwNDM4XHUwNDM3XHUwNDNEXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDMuYCk7XG4gICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzYXZlXCIpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIC8vIGN1cmUgem9tYmllIGhvcnNlXG4gIGlmIChoLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIgJiYgKGlkID09PSBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiB8fCBpZCA9PT0gXCJoczpvYXRfbWFzaFwiKSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvcmlnID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgIGNvbnN0IGN1cmVkID0gaC5kaW1lbnNpb24uc3Bhd25FbnRpdHkob3JpZywgbG9jKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGN1cmVkLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBTLm1hcmtUYW1lZChjdXJlZCk7XG4gICAgICBjdXJlZC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICAgIFMuc2V0TnVtKGN1cmVkLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgIGlmIChuYW1lVGFnKSBjdXJlZC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgIGgucmVtb3ZlKCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzOFx1MDQ0MVx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtTLmJyZWVkTGFiZWwoY3VyZWQpfSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICAvLyBIZXJicyBjdXJlIGEgY29sZCBhdCBvbmNlLlxuICBpZiAoaWQgPT09IFwiaHM6aGVyYl9idW5kbGVcIiAmJiBpc0NvbGQoaCkpIHtcbiAgICB0cnkge1xuICAgICAgY3VyZUNvbGQoaCwgXCJoZXJiXCIpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERjNGICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzJcdTA0NEJcdTA0M0JcdTA0MzVcdTA0NDdcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDNBXHUwNDNFXHUwNDNDIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMiFgKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBjb25zdCBmb29kID0gUy5GT09EU1tpZF07XG4gIGlmICghZm9vZCkgcmV0dXJuIGZhbHNlO1xuICAvLyBicmVlZGluZyAodGFtZWQgYWR1bHRzKVxuICBpZiAodHJ5QnJlZWQocGxheWVyLCBoLCBpZCkpIHtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIGZvb2QuaGVhbCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgKGZvb2Quc3RhbWluYSA/PyAxNSkpKTtcbiAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCkgKyAoZm9vZC50aGlyc3QgPz8gNikpKTtcbiAgICBpZiAoUy5pc0JhYnkoaCkpIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5mb2FsRmVkLCBTLmdldE51bShoLCBTLksuZm9hbEZlZCwgMCkgKyAxKTtcbiAgICB9XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIHF1ZXN0RXZlbnQocGxheWVyLCBcImZlZWRcIik7XG4gICAgaWYgKFMuaXNUYW1lZChoKSkge1xuICAgICAgcmVjb3JkVGFtZWRCcmVlZChwbGF5ZXIsIGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpPy5pZCk7XG4gICAgICBjb25zdCBmYXYgPSBmYXZvcml0ZU9mKGgpO1xuICAgICAgY29uc3Qgb2xkTGV2ZWwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBmYXYgPT09IGlkID8gZm9vZC5ib25kICogMiA6IGZvb2QuYm9uZDtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5taW4oNSwgUy5ib25kT2YoaCkgKyBnYWluKSk7XG4gICAgICBpZiAoIWguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgIHNob3dCb25kQ2hhbmdlKHBsYXllciwgaCwgb2xkTGV2ZWwpO1xuICAgIH0gZWxzZSB7XG4gICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDQuOSwgUy5ib25kT2YoaCkgKyBmb29kLmJvbmQgKiAoZmF2b3JpdGVPZihoKSA9PT0gaWQgPyAyIDogMSkgKiAwLjYpKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmJyZWVkTGFiZWwoaCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQ0Qlx1MDQzQVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0EgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDM1OiAke1MuYm9uZFN0YXJzKFMuYm9uZExldmVsKGgpKX0gKFx1MDQ0MVx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzhcdTA0NDJcdTA0NEMpYCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSW50ZXJhY3RFbnRpdHkoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXIgPSBldi5wbGF5ZXI7XG4gIGNvbnN0IHRhcmdldCA9IGV2LnRhcmdldDtcbiAgaWYgKCFwbGF5ZXIgfHwgIXRhcmdldCkgcmV0dXJuO1xuICB0cnkge1xuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOnRyYWRlclwiKSB7XG4gICAgICBpZiAoIXBsYXllci5pc1NuZWFraW5nKSBzeXN0ZW0ucnVuKCgpID0+IG9wZW5UcmFkZXJNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczpmYXJyaWVyXCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkZhcnJpZXJNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGFyZ2V0LnR5cGVJZCA9PT0gXCJoczpjYXJ0XCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkNhcnRNZW51KHBsYXllciwgdGFyZ2V0KSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghUy5pc0hvcnNlRW50aXR5KHRhcmdldCkpIHJldHVybjtcbiAgICBTLmFzc2lnblRyYWl0KHRhcmdldCk7XG4gICAgaWYgKHBsYXllci5pc1NuZWFraW5nKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5Ib3JzZU1lbnUocGxheWVyLCB0YXJnZXQpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaGVsZCA9IGV2Lml0ZW1TdGFjaztcbiAgICBpZiAoaGVsZCkge1xuICAgICAgaWYgKFN0cmluZyhoZWxkLnR5cGVJZCkuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSB7XG4gICAgICAgIGVxdWlwVmVsdHJhcChwbGF5ZXIsIHRhcmdldCwgaGVsZC50eXBlSWQsICgpID0+IGNvbnN1bWVIZWxkKHBsYXllciwgaGVsZCkpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBmZWVkSG9yc2UocGxheWVyLCB0YXJnZXQsIGhlbGQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcmVsZWFzZUxhc3NvKHBsYXllcjogYW55KTogYm9vbGVhbiB7XG4gIGxldCByZWxlYXNlZCA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbGFzc29lZFwiXSB9KTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5KSA9PT0gcGxheWVyLmlkKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHVuZGVmaW5lZCk7XG4gICAgICAgIHJlbGVhc2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChyZWxlYXNlZCkge1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0UuXCIpO1xuICB9XG4gIHJldHVybiByZWxlYXNlZDtcbn1cblxuZnVuY3Rpb24gdXNlTGFzc28ocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgaWYgKHJlbGVhc2VMYXNzbyhwbGF5ZXIpKSByZXR1cm47XG4gIGxldCBoaXRzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhpdHMgPSBwbGF5ZXIuZ2V0RW50aXRpZXNGcm9tVmlld0RpcmVjdGlvbih7IG1heERpc3RhbmNlOiAxNCB9KTtcbiAgfSBjYXRjaCB7XG4gICAgaGl0cyA9IFtdO1xuICB9XG4gIGZvciAoY29uc3QgaGl0IG9mIGhpdHMpIHtcbiAgICBjb25zdCBlID0gaGl0LmVudGl0eTtcbiAgICBpZiAoIWUgfHwgUy5MQVNTT19ERU5ZLmhhcyhlLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgIGlmIChTLkhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCkpIHJldHVybjtcbiAgICBpZiAoIVMuTEFTU09fQUxMT1cuaW5jbHVkZXMoZS50eXBlSWQpKSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgZS5hZGRUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnksIHBsYXllci5pZCk7XG4gICAgICBpZiAoUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoZS50eXBlSWQpKSBxdWVzdEV2ZW50KHBsYXllciwgXCJ6b21iaWVcIik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQxRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzRSEgXHUwNDE4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0VcdTA0NDJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MjZcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNEXHUwNDM1IFx1MDQzRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzNVx1MDQzRFx1MDQzMCAoXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzVcdTA0M0JcdTA0NENcdTA0MzdcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDQyXHUwNDRDKS5cIik7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xufVxuXG5mdW5jdGlvbiBjeWNsZUdhaXQocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBnID0gKE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSArIDEpICUgNDtcbiAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIGcpO1xuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ119YCk7XG59XG5cbmZ1bmN0aW9uIHRyeVJhbShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGhlYXZ5ID0gYnIgJiYgKGJyLnBlcmsgPT09IFwicmFtXCIgfHwgYnIuaWQgPT09IFwiYW5kYWx1c2lhblwiKTtcbiAgaWYgKCFoZWF2eSkgcmV0dXJuO1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gaC5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUgfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCByb3QgPSBoLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgY29uc3QgZnggPSAtTWF0aC5zaW4ocm90KTtcbiAgY29uc3QgZnogPSBNYXRoLmNvcyhyb3QpO1xuICBsZXQgaGl0ID0gZmFsc2U7XG4gIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgaWYgKGUuaWQgPT09IGguaWQgfHwgZS5pZCA9PT0gcGxheWVyLmlkKSBjb250aW51ZTtcbiAgICBpZiAoUy5IT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpIHx8IGUudHlwZUlkID09PSBcImhzOmNhcnRcIiB8fCBlLnR5cGVJZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGUudHlwZUlkID09PSBcImhzOnBsb3dcIikgY29udGludWU7XG4gICAgY29uc3QgZHggPSBlLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgY29uc3QgZG90ID0gZHggKiBmeCArIGR6ICogZno7XG4gICAgaWYgKGRvdCA8IDAuNSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGUuYXBwbHlLbm9ja2JhY2soeyB4OiAoZHggLyBNYXRoLm1heCgxLCBkb3QpKSAqIDEuNiArIGZ4ICogMS4yLCB6OiAoZHogLyBNYXRoLm1heCgxLCBkb3QpKSAqIDEuNiArIGZ6ICogMS4yIH0sIDAuNSk7XG4gICAgICBlLmFwcGx5RGFtYWdlKDYsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiBwbGF5ZXIgfSk7XG4gICAgICBoaXQgPSB0cnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGlmIChoaXQpIHtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmNyaXRpY2FsX2hpdF9lbWl0dGVyXCIsIHsgeDogaC5sb2NhdGlvbi54ICsgZnggKiAxLjUsIHk6IGgubG9jYXRpb24ueSArIDEsIHo6IGgubG9jYXRpb24ueiArIGZ6ICogMS41IH0pO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYXR0YWNrXCIpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHVzZUhvcm4ocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGltID0gcGxheWVyLmRpbWVuc2lvbjtcbiAgbGV0IGJvdW5kOiBhbnkgfCB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgYm91bmQgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOTYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG4gICAgICByZXR1cm4gYnIgJiYgYnIubXl0aGljYWwgJiYgUy5pc1RhbWVkKGUpO1xuICAgIH0pO1xuICB9IGNhdGNoIHtcbiAgICBib3VuZCA9IHVuZGVmaW5lZDtcbiAgfVxuICBpZiAoYm91bmQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgcm90ID0gcGxheWVyLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICAgIGJvdW5kLnRlbGVwb3J0KHsgeDogcGxheWVyLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogMywgeTogcGxheWVyLmxvY2F0aW9uLnksIHo6IHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDMgfSk7XG4gICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBib3VuZC5sb2NhdGlvbik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFpZC5ob3JuXCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCAke1MuZW50aXR5TmFtZShib3VuZCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0MjBcdTA0M0VcdTA0MzNcdTA0M0VcdTA0M0MhYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGJyID0gTVlUSElDQUxfQlJFRURTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE1ZVEhJQ0FMX0JSRUVEUy5sZW5ndGgpXTtcbiAgdHJ5IHtcbiAgICBjb25zdCByb3QgPSBwbGF5ZXIuZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgIGNvbnN0IGxvYyA9IHsgeDogcGxheWVyLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogNCwgeTogcGxheWVyLmxvY2F0aW9uLnksIHo6IHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDQgfTtcbiAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIGxvYyk7XG4gICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICBTLm1hcmtUYW1lZChlKTtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICBTLnNldE51bShlLCBTLksudHJ1c3QsIDMpO1xuICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhaWQuaG9yblwiKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4IFx1MDQyMFx1MDQzRVx1MDQzMyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0I6ICR7YnIubmFtZS5ydX0hYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHVzZUNhcnQocGxheWVyOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IGVudGl0eUlkID0gaXRlbUlkID09PSBcImhzOmNhcnRcIiA/IFwiaHM6Y2FydFwiIDogaXRlbUlkID09PSBcImhzOmNhcnJpYWdlXCIgPyBcImhzOmNhcnJpYWdlXCIgOiBcImhzOnBsb3dcIjtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgY29uc3QgY2FydCA9IHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoZW50aXR5SWQsIHsgeDogbG9jLngsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgbGV0IGhvcnNlID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICBpZiAoIWhvcnNlIHx8ICFTLmlzSG9yc2VFbnRpdHkoaG9yc2UpKSB7XG4gICAgICBob3JzZSA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmluZCgoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkpO1xuICAgIH1cbiAgICBpZiAoaG9yc2UpIHtcbiAgICAgIGhvcnNlLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIiwgY2FydC5pZCk7XG4gICAgICB0cnkge1xuICAgICAgICBob3JzZS5hZGRUYWcoXCJoc19wdWxsaW5nXCIpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcImNhcnRUYWdcIiwgZSk7XG4gICAgICB9XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVERURFICR7Uy5lbnRpdHlOYW1lKGNhcnQpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5gKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJjYXJ0XCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MUZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwLiBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0VcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDQxIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEUgXHUwNDM4IFx1MDQzOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDLlwiKTtcbiAgICB9XG4gICAgcGxheWVyLnBsYXlTb3VuZChcImJsb2NrLndvb2QucGxhY2VcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkl0ZW1Vc2UoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXIgPSBldi5zb3VyY2U7XG4gIGNvbnN0IGl0ZW1TdGFjayA9IGV2Lml0ZW1TdGFjaztcbiAgaWYgKCFwbGF5ZXIgfHwgIWl0ZW1TdGFjaykgcmV0dXJuO1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIHRyeSB7XG4gICAgaWYgKGlkID09PSBcImhzOndoaXBcIikge1xuICAgICAgY29uc3QgcmlkaW5nID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgICAgY29uc3QgaCA9IHJpZGluZz8uZW50aXR5UmlkaW5nT247XG4gICAgICBpZiAoaCAmJiBTLmlzSG9yc2VFbnRpdHkoaCkpIHtcbiAgICAgICAgY3ljbGVHYWl0KHBsYXllciwgaCk7XG4gICAgICAgIHRyeVJhbShwbGF5ZXIsIGgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbmVhciA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgICAgICAgaWYgKG5lYXIpIGN5Y2xlR2FpdChwbGF5ZXIsIG5lYXIpO1xuICAgICAgICBlbHNlIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQxIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bGFzc29cIikge1xuICAgICAgdXNlTGFzc28ocGxheWVyKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOm15dGhpY19ob3JuXCIpIHtcbiAgICAgIHVzZUhvcm4ocGxheWVyKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmhvcnNlX3Njcm9sbFwiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IHNob3dTY3JvbGwocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpjb250cmFjdF9ib29rXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOm5hbWVfYm9va1wiKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5OYW1lQm9va01lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpzYWRkbGVfbGFtcFwiKSB7XG4gICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gICAgICBpZiAobmVhcikge1xuICAgICAgICBuZWFyLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCwgdHJ1ZSk7XG4gICAgICAgIHN5bmNIb3JzZVZpc3VhbHMobmVhcik7XG4gICAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDM3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDM1XHUwNDNGXHUwNDNCXHUwNDUxXHUwNDNEIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzU6ICR7Uy5lbnRpdHlOYW1lKG5lYXIpfWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDQTEgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNhcnRcIiB8fCBpZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGlkID09PSBcImhzOnBsb3dcIikge1xuICAgICAgdXNlQ2FydChwbGF5ZXIsIGlkKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcIml0ZW1Vc2VcIiwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IHsgZ2V0QnJlZWQgfTtcbiIsICJpbXBvcnQgeyBFbnRpdHksIFBsYXllciwgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEJSRUVEUywgQnJlZWQsIGJyZWVkT2ZFbnRpdHksIGdldEJyZWVkIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5cbmV4cG9ydCBjb25zdCBLID0ge1xuICB0cnVzdDogXCJoczp0cnVzdFwiLFxuICBzdGFtaW5hOiBcImhzOnN0YW1pbmFcIixcbiAgdGhpcnN0OiBcImhzOnRoaXJzdFwiLFxuICBnYWl0OiBcImhzOmdhaXRcIixcbiAgZG93bmVkOiBcImhzOmRvd25lZFwiLFxuICBpbmZlY3RlZDogXCJoczppbmZlY3RlZFwiLFxuICBvcmlnOiBcImhzOm9yaWdcIixcbiAgdGFtZWQ6IFwiaHM6dGFtZWRcIixcbiAgcGFyZW50czogXCJoczpwYXJlbnRzXCIsXG4gIG1vZGU6IFwiaHM6bW9kZVwiLFxuICBvd25lcjogXCJoczpvd25lclwiLFxuICBzaG9lOiBcImhzOnNob2VcIixcbiAgc2hvZUR1cmE6IFwiaHM6c2hvZV9kdXJhXCIsXG4gIGxhbXA6IFwiaHM6bGFtcFwiLFxuICB0ZXRoZXI6IFwiaHM6dGV0aGVyXCIsXG4gIGxhc3NvOiBcImhzOmxhc3NvXCIsXG4gIGxhc3NvQnk6IFwiaHM6bGFzc29fYnlcIixcbiAgdHJhaXQ6IFwiaHM6dHJhaXRcIixcbiAgZm9hbEZlZDogXCJoczpmb2FsX2ZlZFwiLFxuICB4cDogXCJoczp4cF9zcGVlZFwiLFxuICBuYW1lOiBcImhzOm5hbWVcIixcbiAgcHVsbDogXCJoczpwdWxsXCIsXG4gIHZlbHRyYXA6IFwiaHM6dmVsdHJhcFwiLFxuICBxdWVzdDogXCJoczpxdWVzdFwiLFxuICBsYXN0UXVlc3Q6IFwiaHM6bGFzdHF1ZXN0XCIsXG4gIGxhc3RQb3M6IFwiaHM6bGFzdHBvc1wiLFxuICBob21lOiBcImhzOmhvbWVcIixcbiAgYWNoOiBcImhzOmFjaFwiLFxuICBicmVlZHM6IFwiaHM6dGFtZWRfYnJlZWRzXCIsXG4gIGFybW9yRW5jaDogXCJoczphcm1vcl9lbmNoXCIsXG4gIGJhZ3M6IFwiaHM6YmFnc1wiLFxuICBmb2FsOiBcImhzOmZvYWxcIixcbiAgaGVyZExlYWRlcjogXCJoczpoZXJkX2xlYWRlclwiLFxuICBtb3RoZXI6IFwiaHM6bW90aGVyXCIsXG4gIHJlc3Q6IFwiaHM6cmVzdFwiLFxuICB3ZXQ6IFwiaHM6d2V0XCIsXG4gIGZsaWdodDogXCJoczpmbGlnaHRcIixcbiAgZmx5QmFzZTogXCJoczpmbHlfYmFzZVwiLFxuICBmbHlTdDogXCJoczpmbHlfc3RcIixcbiAgY29sZDogXCJoczpjb2xkXCIsXG4gIHdhcm06IFwiaHM6d2FybVwiLFxuICBjYWxsOiBcImhzOmNhbGxcIixcbn0gYXMgY29uc3Q7XG5cbi8vIFNldHMgdGhlIGhvcnNlIGNvbW1hbmQgbW9kZSBhbmQga2VlcHMgdGhlIGhzX2ZvbGxvdyB0YWcgaW4gc3luYyBmb3IgZmFzdCBsb29rdXBzLlxuZXhwb3J0IGZ1bmN0aW9uIHNldE1vZGUoZTogRW50aXR5LCBtb2RlOiBcImZyZWVcIiB8IFwic3RheVwiIHwgXCJmb2xsb3dcIik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsubW9kZSwgbW9kZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgaWYgKG1vZGUgPT09IFwiZm9sbG93XCIpIGUuYWRkVGFnKFwiaHNfZm9sbG93XCIpO1xuICAgIGVsc2UgZS5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBjb25zdCBWRUxUUkFQUyA9IFtcbiAgXCJ3aGl0ZVwiLCBcIm9yYW5nZVwiLCBcIm1hZ2VudGFcIiwgXCJsaWdodF9ibHVlXCIsIFwieWVsbG93XCIsIFwibGltZVwiLCBcInBpbmtcIiwgXCJncmF5XCIsXG4gIFwibGlnaHRfZ3JheVwiLCBcImN5YW5cIiwgXCJwdXJwbGVcIiwgXCJibHVlXCIsIFwiYnJvd25cIiwgXCJncmVlblwiLCBcInJlZFwiLCBcImJsYWNrXCIsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgZnVuY3Rpb24gdmVsdHJhcEluZGV4KGl0ZW1JZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgaWYgKCFpdGVtSWQuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSByZXR1cm4gMDtcbiAgY29uc3QgYyA9IGl0ZW1JZC5zbGljZShcImhzOnZlbHRyYXBfXCIubGVuZ3RoKTtcbiAgY29uc3QgaSA9IFZFTFRSQVBTLmluZGV4T2YoYyBhcyAodHlwZW9mIFZFTFRSQVBTKVtudW1iZXJdKTtcbiAgcmV0dXJuIGkgPCAwID8gMCA6IGkgKyAxO1xufVxuXG5leHBvcnQgY29uc3QgSE9SU0VfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDpob3JzZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIixcbiAgLi4uQlJFRURTLm1hcCgoYikgPT4gYGhzOiR7Yi5pZH1gKSxcbl0pO1xuXG5leHBvcnQgY29uc3QgVkFOSUxMQV9IT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBaT01CSUVfVFlQRVMgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlcl92MlwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0FMTE9XID0gW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnNwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpjYXZlX3NwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpwaWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp2aW5kaWNhdG9yXCIsXG4gIFwibWluZWNyYWZ0OndpdGNoXCIsXG4gIFwibWluZWNyYWZ0OnNsaW1lXCIsXG4gIFwibWluZWNyYWZ0Om1hZ21hX2N1YmVcIixcbiAgXCJtaW5lY3JhZnQ6Y293XCIsXG4gIFwibWluZWNyYWZ0OnBpZ1wiLFxuICBcIm1pbmVjcmFmdDpzaGVlcFwiLFxuICBcIm1pbmVjcmFmdDpjaGlja2VuXCIsXG4gIFwibWluZWNyYWZ0OnJhYmJpdFwiLFxuICBcIm1pbmVjcmFmdDp2aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp3b2xmXCIsXG4gIFwibWluZWNyYWZ0OmNhdFwiLFxuICBcIm1pbmVjcmFmdDp0cmFkZXJfbGxhbWFcIixcbl07XG5cbmV4cG9ydCBjb25zdCBIT1NUSUxFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnN0cmF5XCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6ZXZvY2F0aW9uX2lsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y3JlZXBlclwiLFxuICBcIm1pbmVjcmFmdDpzcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y2F2ZV9zcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6d29sZlwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBMQVNTT19ERU5ZID0gbmV3IFNldChbXG4gIFwibWluZWNyYWZ0OndhcmRlblwiLFxuICBcIm1pbmVjcmFmdDppcm9uX2dvbGVtXCIsXG4gIFwibWluZWNyYWZ0OndpdGhlclwiLFxuICBcIm1pbmVjcmFmdDpjcmVlcGVyXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVybWFuXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVyX2RyYWdvblwiLFxuICBcIm1pbmVjcmFmdDpwbGF5ZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZWxkZXJfZ3VhcmRpYW5cIixcbl0pO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZvb2REZWYge1xuICBoZWFsOiBudW1iZXI7XG4gIGJvbmQ6IG51bWJlcjtcbiAgc3RhbWluYT86IG51bWJlcjtcbiAgdGhpcnN0PzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgRk9PRFM6IFJlY29yZDxzdHJpbmcsIEZvb2REZWY+ID0ge1xuICBcIm1pbmVjcmFmdDphcHBsZVwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMjUgfSxcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IHsgaGVhbDogNSwgYm9uZDogMC4zNSB9LFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogeyBoZWFsOiAzLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogeyBoZWFsOiAyLCBib25kOiAwLjE1IH0sXG4gIFwibWluZWNyYWZ0OnN1Z2FyXCI6IHsgaGVhbDogMSwgYm9uZDogMC4yIH0sXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogeyBoZWFsOiAyMCwgYm9uZDogMC40IH0sXG4gIFwiaHM6b2F0c1wiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMjUgfSxcbiAgXCJoczpjbG92ZXJcIjogeyBoZWFsOiA0LCBib25kOiAwLjMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRfc2hlYWZcIjogeyBoZWFsOiA4LCBib25kOiAwLjUgfSxcbiAgXCJoczpvYXRfbWFzaFwiOiB7IGhlYWw6IDEwLCBib25kOiAwLjcgfSxcbiAgXCJoczpzdWdhcl9jdWJlXCI6IHsgaGVhbDogMywgYm9uZDogMC41IH0sXG4gIC8vIHYxLjcgY3JvcHMgYW5kIGZlZWRzOiByeWUgPSBzYXRpZXR5LCBiYXJsZXkgPSB0cnVzdCwgc3VuZmxvd2VyID0gc3RhbWluYVxuICBcImhzOnJ5ZVwiOiB7IGhlYWw6IDYsIGJvbmQ6IDAuMiB9LFxuICBcImhzOmJhcmxleVwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuNSB9LFxuICBcImhzOnN1bmZsb3dlclwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMjUsIHN0YW1pbmE6IDMwIH0sXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuOCwgc3RhbWluYTogMjUgfSxcbiAgXCJoczpoZXJiX2J1bmRsZVwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMiB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEJSRUVEX0ZPT0Q6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0OmhvcnNlXCI6IFwibWluZWNyYWZ0OmFwcGxlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiOiBcIm1pbmVjcmFmdDp3aGVhdFwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCI6IFwibWluZWNyYWZ0OmNhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiOiBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOiBcIm1pbmVjcmFmdDpyb3R0ZW5fZmxlc2hcIixcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hvZURlZiB7XG4gIG5hbWU6IHN0cmluZztcbiAgYW1wOiBudW1iZXI7XG4gIGR1cmFiaWxpdHk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNIT0VTOiBSZWNvcmQ8c3RyaW5nLCBTaG9lRGVmPiA9IHtcbiAgXCJoczpjb3BwZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiAyNTAgfSxcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogNjAwIH0sXG4gIFwiaHM6Z29sZF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDE4MCB9LFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0M0NcdTA0MzBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAwIH0sXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMzIwMCB9LFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDUwMCB9LFxuICBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGFtcDogMywgZHVyYWJpbGl0eTogMTQwIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFJBSVRTID0gW1xuICB7IGlkOiBcImJyYXZlXCIsIHJ1OiBcIlx1MDQyMVx1MDQzQ1x1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdUREODFcIiB9LFxuICB7IGlkOiBcInNoeVwiLCBydTogXCJcdTA0MUZcdTA0NDNcdTA0MzNcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVEQzMwXCIgfSxcbiAgeyBpZDogXCJjYWxtXCIsIHJ1OiBcIlx1MDQyMVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0NcdURGM0ZcIiB9LFxuICB7IGlkOiBcImZhc3RcIiwgcnU6IFwiXHUwNDIwXHUwNDM1XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1MjZBMVwiIH0sXG4gIHsgaWQ6IFwic3R1YmJvcm5cIiwgcnU6IFwiXHUwNDIzXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRVx1REVBOFwiIH0sXG4gIHsgaWQ6IFwiZnJpZW5kbHlcIiwgcnU6IFwiXHUwNDE0XHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REM5QlwiIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgR0FJVF9OQU1FUyA9IFtcIlx1MDQyOFx1MDQzMFx1MDQzM1wiLCBcIlx1MDQyMFx1MDQ0Qlx1MDQ0MVx1MDQ0Q1wiLCBcIlx1MDQxM1x1MDQzMFx1MDQzQlx1MDQzRVx1MDQzRlwiLCBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQ0Q1x1MDQzNVx1MDQ0MFwiXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHRyYWl0T2YoZTogRW50aXR5KTogeyBpZDogc3RyaW5nOyBydTogc3RyaW5nOyBlbW9qaTogc3RyaW5nIH0ge1xuICBjb25zdCBpZCA9IChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiY2FsbVwiO1xuICByZXR1cm4gVFJBSVRTLmZpbmQoKHQpID0+IHQuaWQgPT09IGlkKSA/PyBUUkFJVFNbMl07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc3NpZ25UcmFpdChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQpICE9PSB1bmRlZmluZWQpIHJldHVybjtcbiAgY29uc3QgdCA9IFRSQUlUU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBUUkFJVFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCwgdC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGVudGl0eSBtYXkgbm90IGFsbG93IGR5bmFtaWMgcHJvcGVydGllc1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgZGVmOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCB2ID0gZS5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgcmV0dXJuIHR5cGVvZiB2ID09PSBcIm51bWJlclwiID8gdiA6IGRlZjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldE51bShlOiBFbnRpdHksIGtleTogc3RyaW5nLCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0hvcnNlRW50aXR5KGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICByZXR1cm4gSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQmFieShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfYmFieVwiKSAhPT0gdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVGFtZWQoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIGlmICghaXNIb3JzZUVudGl0eShlKSkgcmV0dXJuIGZhbHNlO1xuICB0cnkge1xuICAgIGlmIChlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppc190YW1lZFwiKSkgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiBlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkKSA9PT0gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1hcmtUYW1lZChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkLCB0cnVlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRPZihlOiBFbnRpdHkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5taW4oNSwgZ2V0TnVtKGUsIEsudHJ1c3QsIDApKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kTGV2ZWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguZmxvb3IoYm9uZE9mKGUpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRTdGFycyhsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGxldmVsKSk7XG4gIHJldHVybiBcIlx1MjYwNVwiLnJlcGVhdChuKSArIFwiXHUyNjA2XCIucmVwZWF0KDUgLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkTGFiZWwoZTogRW50aXR5KTogc3RyaW5nIHtcbiAgY29uc3QgYiA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICBpZiAoYikgcmV0dXJuIGIubmFtZS5ydTtcbiAgc3dpdGNoIChlLnR5cGVJZCkge1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6aG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6ZG9ua2V5XCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUVcdTA0NDFcdTA0NTFcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0Om11bGVcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQ1x1MDQ0M1x1MDQzQlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy1cdTA0NDFcdTA0M0FcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDJcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWREZWYoZTogRW50aXR5KTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlbnRpdHlOYW1lKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIHJldHVybiBlLm5hbWVUYWcgJiYgZS5uYW1lVGFnLmxlbmd0aCA+IDAgPyBlLm5hbWVUYWcgOiBicmVlZExhYmVsKGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGVhbHRoT2YoZTogRW50aXR5KTogeyBjdXI6IG51bWJlcjsgbWF4OiBudW1iZXIgfSB7XG4gIHRyeSB7XG4gICAgY29uc3QgaHAgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgaWYgKGhwKSByZXR1cm4geyBjdXI6IGhwLmN1cnJlbnRWYWx1ZSwgbWF4OiBocC5lZmZlY3RpdmVNYXggfTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHsgY3VyOiAxLCBtYXg6IDEgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhcih2YWx1ZTogbnVtYmVyLCBtYXg6IG51bWJlciwgd2lkdGggPSAxMCk6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbih3aWR0aCwgTWF0aC5yb3VuZCgodmFsdWUgLyBNYXRoLm1heCgxLCBtYXgpKSAqIHdpZHRoKSkpO1xuICByZXR1cm4gXCJcdTAwQTdhXCIgKyBcIlx1MjU4OFwiLnJlcGVhdChuKSArIFwiXHUwMEE3N1wiICsgXCJcdTI1OTFcIi5yZXBlYXQod2lkdGggLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG93bmVyT2YoZTogRW50aXR5KTogUGxheWVyIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShLLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNSaWRkZW4oZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmlkZXJzID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgIGlmIChyaWRlcnMgJiYgdHlwZW9mIHJpZGVycy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHJpZGVycy5nZXRSaWRlcnMoKS5sZW5ndGggPiAwO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByaWRlck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICB0cnkge1xuICAgICAgaWYgKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSkge1xuICAgICAgICBjb25zdCByYyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGVhYmxlXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAocmMgJiYgdHlwZW9mIHJjLmdldFJpZGVycyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgaWYgKHJjLmdldFJpZGVycygpLnNvbWUoKHIpID0+IHIuaWQgPT09IHAuaWQpKSByZXR1cm4gcDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCb25kRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpID8/IChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6aG9yc2VcIiA/IGdldEJyZWVkKFwiYXJhYmlhblwiKSA6IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGVlZEhvcml6b250YWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gZS5nZXRWZWxvY2l0eSgpO1xuICAgIHJldHVybiBNYXRoLnNxcnQodi54ICogdi54ICsgdi56ICogdi56KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhLCBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBvcGVuUXVlc3RNZW51LCBxdWVzdFN1bW1hcnksIHF1ZXN0RXZlbnQgfSBmcm9tIFwiLi9xdWVzdHNcIjtcbmltcG9ydCB7IG9wZW5CYWdzTWVudSwgYmFnc09mIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyBncmFudCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgZmxpZ2h0U3RhbWluYSB9IGZyb20gXCIuL2ZsaWdodFwiO1xuaW1wb3J0IHsgaXNDb2xkIH0gZnJvbSBcIi4vYmVoYXZpb3JcIjtcblxuY29uc3QgRU5DSF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzBcIixcbiAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBmZWF0aGVyX2ZhbGxpbmc6IFwiXHUwNDFEXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQxXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIHByb2plY3RpbGVfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMlwiLFxuICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gIHRob3JuczogXCJcdTA0MjhcdTA0MzhcdTA0M0ZcdTA0NEJcIixcbiAgdW5icmVha2luZzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbn07XG5cbmZ1bmN0aW9uIGFybW9yRW5jaFRleHQoaDogYW55KTogc3RyaW5nIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSB8fCBhcnIubGVuZ3RoID09PSAwKSByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgICByZXR1cm4gYXJyLm1hcCgoZTogYW55KSA9PiBgJHtFTkNIX1JVW2UuaWRdID8/IGUuaWR9ICR7ZS5sdmx9YCkuam9pbihcIiwgXCIpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgfVxufVxuXG5mdW5jdGlvbiBjb250YWluZXJPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY291bnRJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuIDA7XG4gIGxldCBuID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCAmJiBpdC50eXBlSWQgPT09IHR5cGVJZCkgbiArPSBpdC5hbW91bnQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0YWtlSXRlbShwOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChjb3VudEl0ZW0ocCwgdHlwZUlkKSA8IGNvdW50KSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwKTtcbiAgaWYgKCFjKSByZXR1cm4gZmFsc2U7XG4gIGxldCBsZWZ0ID0gY291bnQ7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gdHlwZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbGVmdCA9PT0gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuO1xuICB0cnkge1xuICAgIGMuYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5Ib3JzZU1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGNvbnN0IGJvbmQgPSBTLmJvbmRPZihoKTtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpO1xuICBjb25zdCBnYWl0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpO1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICBjb25zdCBib290ID0gUy5nZXROdW0oaCwgUy5LLnhwLCAwKTtcbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgcGFyZW50cyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlx1MjAxNFwiO1xuICBjb25zdCBrbGljaGthID0gKChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnICYmIGgubmFtZVRhZy5sZW5ndGggPiAwID8gaC5uYW1lVGFnIDogXCJcdTIwMTRcIikpO1xuICBjb25zdCB2ZWx0cmFwSWR4ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpO1xuICBjb25zdCB2ZWx0cmFwUnUgPSB2ZWx0cmFwSWR4ID4gMCA/IFMuVkVMVFJBUFNbTWF0aC5taW4oUy5WRUxUUkFQUy5sZW5ndGgsIHZlbHRyYXBJZHgpIC0gMV0gOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCBiYWdzTiA9IGJhZ3NPZihoKS5sZW5ndGg7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBjb25zdCBtb2RlID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiZnJlZVwiO1xuICBjb25zdCBtb2RlUnUgPSBtb2RlID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBtb2RlID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGNvbnN0IGZseWluZyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICBjb25zdCBzdGF0ZVJ1ID0gZmx5aW5nID8gXCJcdUQ4M0VcdURFQkQgXHUwNDEyIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzNVwiIDogcmVzdCA9PT0gMiA/IFwiXHVEODNEXHVEQ0E0IFx1MDQyMVx1MDQzRlx1MDQzOFx1MDQ0MlwiIDogcmVzdCA9PT0gMSA/IFwiXHVEODNEXHVERTM0IFx1MDQxRVx1MDQ0Mlx1MDQzNFx1MDQ0Qlx1MDQ0NVx1MDQzMFx1MDQzNVx1MDQ0MlwiIDogXCJcdTA0MTFcdTA0M0VcdTA0MzRcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzVcdTA0NDJcIjtcbiAgY29uc3Qgd2V0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgPT09IHRydWUgPyBcIlx1MDQzQ1x1MDQzRVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0RlwiIDogXCJcdTA0NDFcdTA0NDNcdTA0NDVcdTA0MzBcdTA0NEZcIjtcbiAgY29uc3Qgc2ljayA9IGlzQ29sZChoKTtcbiAgY29uc3QgZmx5TGluZSA9IGJyICYmIGJyLnBlcmsgPT09IFwiZ2xpZGVcIiA/IGBcXG5cdUQ4M0VcdURFQkQgXHUwNDIxXHUwNDM4XHUwNDNCXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwMEE3ZiR7ZmxpZ2h0U3RhbWluYShoKX0lIFx1MDBBNzcoXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiwgXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDM3IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzApYCA6IFwiXCI7XG5cbiAgY29uc3QgYm9keSA9IFtcbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke1MuZW50aXR5TmFtZShoKX1gLFxuICAgIGBcdTAwQTc3XHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwOiBcdTAwQTdmJHtrbGljaGthfWAsXG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke1MuYnJlZWRMYWJlbChoKX0ke2JyICYmIGJyLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWAsXG4gICAgYCR7dHJhaXQuZW1vaml9IFx1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogXHUwMEE3ZiR7dHJhaXQucnV9YCxcbiAgICBgXHUyNzY0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7Uy5ib25kU3RhcnMobHZsKX0gXHUwMEE3Nygke2JvbmQudG9GaXhlZCgxKX0vNSlgLFxuICAgIGBcdUQ4M0RcdURDNkEgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfWAsXG4gICAgYFx1Mjc2NCBcdTA0MTdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NENcdTA0MzU6IFx1MDBBN2Yke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfWAsXG4gICAgYFx1MjZBMSBcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke01hdGgucm91bmQoc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDQTcgXHUwNDE2XHUwNDMwXHUwNDM2XHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtNYXRoLnJvdW5kKHRoaXJzdCl9JWAsXG4gICAgYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6IFx1MDBBN2Yke1MuR0FJVF9OQU1FU1tnYWl0XX0gXHUwMEE3N3wgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHttb2RlUnV9YCxcbiAgICBgXHVEODNDXHVERkM2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMDogXHUwMEE3Zlx1MDQ0M1x1MDQ0MC4gJHtNYXRoLmZsb29yKGJvb3QgLyAxMCkgKyAxfSAoJHtNYXRoLmZsb29yKGJvb3QgJSAxMCl9LzEwKWAsXG4gICAgYFx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6IFx1MDBBN2Yke3Nob2UgPyBgJHtzaG9lLm5hbWV9ICgke1MuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgc2hvZS5kdXJhYmlsaXR5KX0pYCA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCxcbiAgICBgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRjogXHUwMEE3ZiR7dmVsdHJhcFJ1fSBcdTAwQTc3fCBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiBcdTAwQTdmJHtiYWdzTn0vMjdgLFxuICAgIGBcdTI3MjggXHUwNDE3XHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzODogXHUwMEE3ZiR7YXJtb3JFbmNoVGV4dChoKX1gLFxuICAgIGBcdUQ4M0RcdURFQ0YgXHUwNDIxXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHtzdGF0ZVJ1fSBcdTAwQTc3fCBcdTA0MjhcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke3dldH1gLFxuICAgIHNpY2sgPyBcIlx1MDBBN2NcdUQ4M0VcdUREMjcgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDMwOiBcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDNFXHUwNDNBIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMiBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDRDIFx1MDQzMiBcdTA0NDJcdTA0NTFcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5XHUwNDNCXHUwNDNFL1x1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ1MVx1MDQ0MC5cIiA6IFwiXHVEODNFXHVERDI3IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzNFx1MDQzMDogXHUwMEE3Zlx1MDQzRFx1MDQzNVx1MDQ0MlwiLFxuICAgIGRvd25lZCA/IFwiXHUwMEE3Y1x1MkI1MCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwISBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDM1XHUwNDUxLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDLlwiIDogXCJcIixcbiAgXVxuICAgIC5maWx0ZXIoKGwpID0+IGwubGVuZ3RoID4gMClcbiAgICAuam9pbihcIlxcblwiKSArIGZseUxpbmU7XG5cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQ0NCIFx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIilcbiAgICAuYm9keShib2R5KVxuICAgIC5idXR0b24oYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW2dhaXRdfWApXG4gICAgLmJ1dHRvbihgXHVEODNFXHVEREVEIFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogJHttb2RlUnV9YClcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEQzk2IFx1MDQxRlx1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiKVxuICAgIC5idXR0b24oXCJcdTI3MEYgXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMgKFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM1KVwiKVxuICAgIC5idXR0b24oXCJcdUQ4M0RcdURERDEgXHUwNDIxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0M1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0VcdUREOTggXHUwNDEyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEIgKFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSA0KylcIilcbiAgICAuYnV0dG9uKFwiXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCAoMjcpXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA9PT0gMCkge1xuICAgICAgICAgIGNvbnN0IG5nID0gKGdhaXQgKyAxKSAlIDQ7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIG5nKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tuZ119YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAxKSB7XG4gICAgICAgICAgY29uc3QgbmV4dCA9IG1vZGUgPT09IFwiZm9sbG93XCIgPyBcInN0YXlcIiA6IG1vZGUgPT09IFwic3RheVwiID8gXCJmcmVlXCIgOiBcImZvbGxvd1wiO1xuICAgICAgICAgIFMuc2V0TW9kZShoLCBuZXh0KTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgICAgY29uc3QgcnUgPSBuZXh0ID09PSBcImZvbGxvd1wiID8gXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIgOiBuZXh0ID09PSBcInN0YXlcIiA/IFwiXHUwNDE2XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiIDogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXCI7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1RERFRCBcdTA0MUFcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzA6ICR7cnV9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAyKSB7XG4gICAgICAgICAgY29uc3Qgb2xkID0gUy5ib25kTGV2ZWwoaCk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIDAuMTUpKTtcbiAgICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgICAgY29uc3QgbmwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBpZiAobmwgIT09IG9sZCkgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6ICR7Uy5ib25kU3RhcnMobmwpfWApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gMykge1xuICAgICAgICAgIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKS50aXRsZShcIlx1MjcwRiBcdTA0MThcdTA0M0NcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpLnRleHRGaWVsZChcIlx1MDQxOFx1MDQzQ1x1MDQ0RlwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBTLmVudGl0eU5hbWUoaCkgfSkuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICAgICAgICAgIG1mLnNob3cocGxheWVyKS50aGVuKChyOiBhbnkpID0+IHtcbiAgICAgICAgICAgIGlmIChyLmNhbmNlbGVkKSByZXR1cm47XG4gICAgICAgICAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgICAgICAgICBpZiAobmFtZS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgICAgICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDQpIHtcbiAgICAgICAgICBjb25zdCBpbnYgPSBjb250YWluZXJPZihwbGF5ZXIpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgICAgaWYgKGhlbGQgJiYgUy5TSE9FU1toZWxkLnR5cGVJZF0pIHtcbiAgICAgICAgICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgICAgICAgICAgaGVsZC5hbW91bnQgLT0gMTtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCBoZWxkKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCBoZWxkLnR5cGVJZCk7XG4gICAgICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIFMuU0hPRVNbaGVsZC50eXBlSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6ICR7Uy5TSE9FU1toZWxkLnR5cGVJZF0ubmFtZX1gKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0MyBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzguXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDUpIHtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQ0MVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA2KSB7XG4gICAgICAgICAgaWYgKFMuYm9uZExldmVsKGgpID49IDQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGguYXBwbHlJbXB1bHNlKHsgeDogMCwgeTogMC40NSwgejogMCB9KTtcbiAgICAgICAgICAgICAgaC5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIik7XG4gICAgICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNiwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgICAgICBncmFudChwbGF5ZXIsIFwicmVhclwiKTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IDQgXHUyMDE0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLlwiKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSA3KSB7XG4gICAgICAgICAgb3BlbkJhZ3NNZW51KHBsYXllciwgaCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHNob3dTY3JvbGwocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgbGlzdCA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBmYW1pbGllczogW1wiaG9yc2VcIl0gfSkuZmlsdGVyKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSk7XG4gIH0gY2F0Y2gge1xuICAgIGxpc3QgPSBbXTtcbiAgfVxuICBjb25zdCBsaW5lcyA9IGxpc3Quc2xpY2UoMCwgMTUpLm1hcCgoaDogYW55LCBpOiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICByZXR1cm4gYCR7aSArIDF9LiAke1MuZW50aXR5TmFtZShoKX0gXHUyMDE0ICR7Uy5icmVlZExhYmVsKGgpfSwgXHUyNzY0JHtNYXRoLmNlaWwoaHAuY3VyKX0vJHtNYXRoLmNlaWwoaHAubWF4KX0sICR7aC5oYXNUYWcoXCJoc19kb3duZWRcIikgPyBcIlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMFwiIDogXCJcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDRFXCJ9LCAoJHtNYXRoLmZsb29yKGxvYy54KX0sICR7TWF0aC5mbG9vcihsb2MueSl9LCAke01hdGguZmxvb3IobG9jLnopfSlgO1xuICB9KTtcbiAgY29uc3QgYm9keSA9IGxpbmVzLmxlbmd0aCA+IDAgPyBsaW5lcy5qb2luKFwiXFxuXCIpIDogXCJcdTA0MUZcdTA0M0VcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzdcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMlx1MDQzRVx1MDQzOFx1MDQ0NSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiO1xuICBuZXcgQWN0aW9uRm9ybURhdGEoKS50aXRsZShcIlx1RDgzRFx1RENEQyBcdTA0MjFcdTA0MzJcdTA0MzhcdTA0NDJcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5XCIpLmJvZHkoYm9keSkuYnV0dG9uKFwiT0tcIikuc2hvdyhwbGF5ZXIpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmludGVyZmFjZSBPZmZlciB7XG4gIG5hbWU6IHN0cmluZztcbiAgYmFzZTogbnVtYmVyO1xuICBpdGVtPzogc3RyaW5nO1xuICBjb3VudD86IG51bWJlcjtcbiAgYnJlZWQ/OiBzdHJpbmc7XG59XG5cbmNvbnN0IEJSRUVEU19SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYXJhYmlhbjogXCJcdTA0MTBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgYWtoYWxfdGVrZTogXCJcdTA0MTBcdTA0NDVcdTA0MzBcdTA0M0JcdTA0NDJcdTA0MzVcdTA0M0FcdTA0MzhcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgZnJpZXNpYW46IFwiXHUwNDI0XHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIHNoaXJlOiBcIlx1MDQyOFx1MDQzMFx1MDQzOVx1MDQ0MFwiLFxuICBjbHlkZXNkYWxlOiBcIlx1MDQxQVx1MDQzQlx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzOVx1MDQzQlwiLCBtdXN0YW5nOiBcIlx1MDQxQ1x1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzM1wiLCBhcHBhbG9vc2E6IFwiXHUwNDEwXHUwNDNGXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDMwXCIsIGFuZGFsdXNpYW46IFwiXHUwNDEwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsXG4gIGljZWxhbmRpYzogXCJcdTA0MThcdTA0NDFcdTA0M0JcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgaGFmbGluZ2VyOiBcIlx1MDQyNVx1MDQzMFx1MDQzOVx1MDQ0NFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzM1x1MDQzNVx1MDQ0MFwiLFxufTtcblxuY29uc3QgVFJBREVSX09GRkVSUzogT2ZmZXJbXSA9IFtcbiAgLi4uW1xuICAgIFwiYXJhYmlhblwiLCBcImFraGFsX3Rla2VcIiwgXCJmcmllc2lhblwiLCBcInNoaXJlXCIsIFwiY2x5ZGVzZGFsZVwiLFxuICAgIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbiAgXS5tYXAoKGlkKSA9PiAoeyBuYW1lOiBgXHVEODNFXHVERDVBIFx1MDQyRlx1MDQzOVx1MDQ0Nlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHtCUkVFRFNfUlVbaWRdID8/IGlkfVx1MDBCQmAsIGJhc2U6IDEyLCBicmVlZDogaWQgfSkpLFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjNFIFx1MDQxRVx1MDQzMlx1MDQ1MVx1MDQ0MSB4NFwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOm9hdHNcIiwgY291bnQ6IDQgfSxcbiAgeyBuYW1lOiBcIlx1RDgzQ1x1REY0MCBcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDAgeDJcIiwgYmFzZTogMSwgaXRlbTogXCJoczpjbG92ZXJcIiwgY291bnQ6IDIgfSxcbiAgeyBuYW1lOiBcIlx1RDgzRVx1REQ1NSBcdTA0MjFcdTA0M0JcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDIHgyXCIsIGJhc2U6IDIsIGl0ZW06IFwiaHM6c3dlZXRfY2Fycm90XCIsIGNvdW50OiAyIH0sXG4gIHsgbmFtZTogXCJcdUQ4M0VcdURENjMgXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLCBiYXNlOiAzLCBpdGVtOiBcImhzOm9hdF9tYXNoXCIsIGNvdW50OiAxIH0sXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGMzEgXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNlx1MDQzOCB4NFwiLCBiYXNlOiAxLCBpdGVtOiBcImhzOnJ5ZV9zZWVkc1wiLCBjb3VudDogNCB9LFxuICB7IG5hbWU6IFwiXHVEODNDXHVERjMxIFx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NEZcdTA0NDdcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEYgeDRcIiwgYmFzZTogMSwgaXRlbTogXCJoczpiYXJsZXlfc2VlZHNcIiwgY291bnQ6IDQgfSxcbiAgeyBuYW1lOiBcIlx1RDgzQ1x1REYzQiBcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDQxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDQ1XHUwNDMwIHgyXCIsIGJhc2U6IDIsIGl0ZW06IFwiaHM6c3VuZmxvd2VyX3NlZWRzXCIsIGNvdW50OiAyIH0sXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGM0UgXHUwNDIwXHUwNDNFXHUwNDM2XHUwNDRDIHg0XCIsIGJhc2U6IDEsIGl0ZW06IFwiaHM6cnllXCIsIGNvdW50OiA0IH0sXG4gIHsgbmFtZTogXCJcdUQ4M0NcdURGM0UgXHUwNDJGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRDIHg0XCIsIGJhc2U6IDEsIGl0ZW06IFwiaHM6YmFybGV5XCIsIGNvdW50OiA0IH0sXG5dO1xuXG4vLyBUaGUgbWFya2V0IGNoYW5nZXMgcHJpY2VzIGV2ZXJ5IE1pbmVjcmFmdCBkYXkgKDAuNzV4IC4uIDEuMjV4IG9mIHRoZSBiYXNlIHByaWNlKS5cbmZ1bmN0aW9uIGRheVByaWNlKGRheTogbnVtYmVyLCBpbmRleDogbnVtYmVyLCBiYXNlOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCBoID0gTWF0aC5hYnMoTWF0aC5zaW4oZGF5ICogMTIuOTg5OCArIGluZGV4ICogNzguMjMzKSAqIDQzNzU4LjU0NTMpICUgMTtcbiAgY29uc3QgbXVsdCA9IFswLjc1LCAwLjgsIDEsIDEuMTUsIDEuMjVdW01hdGguZmxvb3IoaCAqIDUpXTtcbiAgcmV0dXJuIE1hdGgubWF4KDEsIE1hdGgucm91bmQoYmFzZSAqIG11bHQpKTtcbn1cblxuZnVuY3Rpb24gZW1lcmFsZFdvcmQobjogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbSA9IG4gJSAxMDA7XG4gIGlmIChtID49IDExICYmIG0gPD0gMTQpIHJldHVybiBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiO1xuICBjb25zdCBrID0gbiAlIDEwO1xuICByZXR1cm4gayA9PT0gMSA/IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIgOiBrID49IDIgJiYgayA8PSA0ID8gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiA6IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCI7XG59XG5cbi8vIHYxLjcgaG9yc2UgbWFya2V0OiBwcmljZSBncm93cyB3aXRoIGJyZWVkLCB0cnVzdCwgdHJhaW5pbmcgYW5kIG15dGhpYyBzdGF0dXMuXG5mdW5jdGlvbiBzZWxsUHJpY2UoaDogYW55KTogbnVtYmVyIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgYmFzZSA9IGJyID8gMTAgKyBNYXRoLnJvdW5kKChici5oZWFsdGhbMF0gKyBici5oZWFsdGhbMV0pIC8gOCkgOiA4O1xuICBjb25zdCBteXRoaWMgPSBiciAmJiBici5teXRoaWNhbCA/IDEyIDogMDtcbiAgY29uc3QgbHZsID0gTWF0aC5mbG9vcihTLmdldE51bShoLCBTLksueHAsIDApIC8gMTApO1xuICByZXR1cm4gYmFzZSArIE1hdGgucm91bmQoUy5ib25kT2YoaCkpICogMiArIG15dGhpYyArIE1hdGgubWluKDYsIGx2bCk7XG59XG5cbmZ1bmN0aW9uIG9wZW5TZWxsTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikpO1xuICB9IGNhdGNoIHtcbiAgICBob3JzZXMgPSBbXTtcbiAgfVxuICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzZcdTA0MzguXCIpO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBsaXN0ID0gaG9yc2VzLnNsaWNlKDAsIDEyKTtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIilcbiAgICAuYm9keShcIlx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlxcblx1MDBBNzdcdTA0MjZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDMwXHUwNDMyXHUwNDM4XHUwNDQxXHUwNDM4XHUwNDQyIFx1MDQzRVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIsIFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0RiBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDNBXHUwNDM4LiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQzXHUwNDM5XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMC5cIik7XG4gIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgZm9ybS5idXR0b24oYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSkgXHUyMDE0ICR7c2VsbFByaWNlKGgpfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJgKTtcbiAgfVxuICBmb3JtLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MURcdTA0MzBcdTA0MzdcdTA0MzBcdTA0MzRcIik7XG4gIGZvcm1cbiAgICAuc2hvdyhwbGF5ZXIpXG4gICAgLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBpZiAoc2VsID09PSBsaXN0Lmxlbmd0aCkge1xuICAgICAgICAgICAgb3BlblRyYWRlck1lbnUocGxheWVyKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgaCA9IGxpc3Rbc2VsXTtcbiAgICAgICAgICBpZiAoIWgpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBwcmljZSA9IHNlbGxQcmljZShoKTtcbiAgICAgICAgICBjb25zdCBuYW1lID0gUy5lbnRpdHlOYW1lKGgpO1xuICAgICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgICAgaC5yZW1vdmUoKTtcbiAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgcHJpY2UpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTAwQUIke25hbWV9XHUwMEJCIFx1MDQzN1x1MDQzMCAke3ByaWNlfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuYCk7XG4gICAgICAgICAgcXVlc3RFdmVudChwbGF5ZXIsIFwic2VsbF9icmVlZFwiLCBiciA/IGJyLmlkIDogXCJcIik7XG4gICAgICAgICAgZ3JhbnQocGxheWVyLCBcInRyYWRlclwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pXG4gICAgLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVHJhZGVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgZGF5ID0gMDtcbiAgdHJ5IHtcbiAgICBkYXkgPSB3b3JsZC5nZXREYXkoKTtcbiAgfSBjYXRjaCB7XG4gICAgZGF5ID0gMDtcbiAgfVxuICBjb25zdCBvZmZlcnMgPSBUUkFERVJfT0ZGRVJTLm1hcCgobywgaSkgPT4gKHsgLi4ubywgY29zdDogZGF5UHJpY2UoZGF5LCBpLCBvLmJhc2UpIH0pKTtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNFXHVEREYzIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcIilcbiAgICAuYm9keShcbiAgICAgIFwiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0NEZcdTA0MzlcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0LCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICtcbiAgICAgICAgYFxcblx1MDBBNzdcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNEXHUwNDRGIChcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgJHtkYXl9KSBcdTIwMTQgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzNSBcdTA0NDNcdTA0NDJcdTA0NDBcdTA0M0UuYCArIFwiXFxuXCIgKyBxdWVzdFN1bW1hcnkocGxheWVyKSxcbiAgICApO1xuICBmb3IgKGNvbnN0IG8gb2Ygb2ZmZXJzKSB7XG4gICAgY29uc3QgYXJyb3cgPSBvLmNvc3QgPCBvLmJhc2UgPyBcIlx1RDgzRFx1RENDOVwiIDogby5jb3N0ID4gby5iYXNlID8gXCJcdUQ4M0RcdURDQzhcIiA6IFwiXCI7XG4gICAgZm9ybS5idXR0b24oYCR7by5uYW1lfSBcdTIwMTQgJHtvLmNvc3R9ICR7ZW1lcmFsZFdvcmQoby5jb3N0KX0gJHthcnJvd31gLnRyaW0oKSk7XG4gIH1cbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyAoXHUwNDQwXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDNBKVwiKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpO1xuICBmb3JtLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MjNcdTA0MzlcdTA0NDJcdTA0MzhcIik7XG5cbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA8IG9mZmVycy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gb2ZmZXJzW3NlbF07XG4gICAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgby5jb3N0KSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKG8uYnJlZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7by5icmVlZH1gLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1REQ1QSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiAke0JSRUVEU19SVVtvLmJyZWVkXX1gKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKG8uaXRlbSkge1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBvLml0ZW0sIG8uY291bnQgPz8gMSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gb2ZmZXJzLmxlbmd0aCkge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblNlbGxNZW51KHBsYXllcikpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gb2ZmZXJzLmxlbmd0aCArIDEpIHtcbiAgICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyKSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmludGVyZmFjZSBTaG9wT2ZmZXIge1xuICBsYWJlbDogc3RyaW5nO1xuICBjb3N0OiBudW1iZXI7XG4gIGl0ZW06IHN0cmluZztcbiAgY291bnQ6IG51bWJlcjtcbn1cblxuY29uc3QgRkFSUklFUl9PRkZFUlM6IFNob3BPZmZlcltdID0gW1xuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAyLCBpdGVtOiBcImhzOmNvcHBlcl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczppcm9uX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA1IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA1LCBpdGVtOiBcImhzOmdvbGRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxMFx1MDQzQlx1MDQzQ1x1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDgsIGl0ZW06IFwiaHM6ZGlhbW9uZF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgMTQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDE0LCBpdGVtOiBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE3XHUwNDM4XHUwNDNDXHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczp3aW50ZXJfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6bGlnaHRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQyMVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDUgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDUsIGl0ZW06IFwiaHM6c2FkZGxlX3JhY2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDExXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpzYWRkbGVfYmF0dGxlXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6c2FkZGxlX3BhY2tcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgMTAgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDEwLCBpdGVtOiBcImhzOnNhZGRsZV9yb3lhbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpjb3BwZXJfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDEyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxMiwgaXRlbTogXCJoczplbWVyYWxkX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCAxOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTgsIGl0ZW06IFwiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMywgaXRlbTogXCJoczp3aGlwXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpsYXNzb1wiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENEQyBcdTA0MjFcdTA0MzJcdTA0MzhcdTA0NDJcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAzLCBpdGVtOiBcImhzOmhvcnNlX3Njcm9sbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpzYWRkbGVfbGFtcFwiLCBjb3VudDogMSB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5GYXJyaWVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0RcdUREMjggXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwLVx1MDQyOFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVwiKVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIsIFx1MDQ0MVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMCwgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpICsgXCJcXG5cIiArIHF1ZXN0U3VtbWFyeShwbGF5ZXIpKTtcbiAgZm9yIChjb25zdCBvIG9mIEZBUlJJRVJfT0ZGRVJTKSBmb3JtLmJ1dHRvbihvLmxhYmVsKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0NcdURGM0UgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCBcdTIwMTQgMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVERkVCIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOCBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiKTtcbiAgZm9ybS5idXR0b24oXCJcdTI3NEMgXHUwNDIzXHUwNDM5XHUwNDQyXHUwNDM4XCIpO1xuXG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNlbDogbnVtYmVyID0gcmVzLnNlbGVjdGlvbjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChzZWwgPCBGQVJSSUVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gRkFSUklFUl9PRkZFUlNbc2VsXTtcbiAgICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBvLmNvc3QpKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIG8uaXRlbSwgby5jb3VudCk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBpZiAodGFrZUl0ZW0ocGxheWVyLCBcImhzOm9hdHNcIiwgMTYpKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMik7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgICB9IGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwLlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IEZBUlJJRVJfT0ZGRVJTLmxlbmd0aCArIDEpIHtcbiAgICAgICAgICBpZiAodGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDpsZWF0aGVyXCIsIDgpKSB7XG4gICAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMyk7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgICB9IGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgOCBcdTA0M0FcdTA0M0VcdTA0MzZcdTA0MzguXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoICsgMikge1xuICAgICAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlblF1ZXN0TWVudShwbGF5ZXIpKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZXhwb3J0IHsgc2hvd1Njcm9sbCB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGdyYW50IH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWN0aXZlUXVlc3Qge1xuICBpZDogc3RyaW5nO1xuICBicmVlZD86IHN0cmluZztcbiAgcHJvZzogbnVtYmVyO1xuICBkb25lPzogYm9vbGVhbjtcbiAgdHI/OiBudW1iZXI7XG4gIHR6PzogbnVtYmVyO1xuICB0MD86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFF1ZXN0RGVmIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IChxOiBBY3RpdmVRdWVzdCkgPT4gc3RyaW5nO1xuICBkZXNjOiAocTogQWN0aXZlUXVlc3QpID0+IHN0cmluZztcbiAgbmVlZDogbnVtYmVyO1xuICBlbWVyYWxkczogbnVtYmVyO1xuICByZXdhcmQ6IFtzdHJpbmcsIG51bWJlcl1bXTtcbn1cblxuY29uc3QgTk9STUFMX0JSRUVEUyA9IFtcbiAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbl07XG5cbmNvbnN0IFFVRVNUUzogUXVlc3REZWZbXSA9IFtcbiAge1xuICAgIGlkOiBcIm9hdHNcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzVcdTA0NDFcdTA0MzggMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0M0VcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIChcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NTFcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MVx1MDQzNVx1MDQzQ1x1MDQ0Rlx1MDQzRCBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAsIFx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDRCKSBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNEXHUwNDM1XHUwNDQxXHUwNDM4IFx1MDQzNVx1MDQzM1x1MDQzRS5cIixcbiAgICBuZWVkOiAxNixcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczpzdWdhcl9jdWJlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInpvbWJpZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQzOSBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzggXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MTFcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzMiBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgsIFx1MDQzQVx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzMlx1MDQ0MFx1MDQzMCwgXHUwNDQzXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGLlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwicmlkZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgNDAwIFx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzMlwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzODogXHUwNDNGXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcdTA0M0MgXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQzMFx1MDQzQy5cIixcbiAgICBuZWVkOiA0MDAsXG4gICAgZW1lcmFsZHM6IDUsXG4gICAgcmV3YXJkOiBbW1wiaHM6b2F0X21hc2hcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwic2VsbF9icmVlZFwiLFxuICAgIHRpdGxlOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7YnJlZWRSdShxLmJyZWVkKX1cdTAwQkJgLFxuICAgIGRlc2M6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzNVx1MDQzQ1x1MDQ0MyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHticmVlZFJ1KHEuYnJlZWQpfVx1MDBCQi5gLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDYsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgM11dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwic2F2ZVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzOCBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDMwIFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzOC5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA1LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwibXl0aGljXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMCwgXHUwNDNGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxXHUwNDMwLCBcdTA0MzhcdTA0M0RcdTA0NDRcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzQlx1MDQ0M1x1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDRcdTA0MzBcdTA0M0RcdTA0NDJcdTA0M0VcdTA0M0NcdTA0MzAuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogMTAsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXSwgW1wiaHM6bXl0aGljX2hvcm5cIiwgMV1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiZmVlZDVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MURcdTA0MzBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCA1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0MzJcdTA0M0FcdTA0NDNcdTA0NDFcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEZcdTA0M0NcdTA0Mzg6IFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRSwgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDLCBcdTA0M0VcdTA0MzJcdTA0NTFcdTA0NDEsIFx1MDQzQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCwgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwLlwiLFxuICAgIG5lZWQ6IDUsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6c3VnYXJfY3ViZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJjYXJhdmFuXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRCBcdTA0MzRcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDM4XCIsXG4gICAgZGVzYzogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzggXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDQzXHUwNDRFIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEIFx1MDQzQSBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzUgWCAke01hdGgucm91bmQocS50ciA/PyAwKX0sIFogJHtNYXRoLnJvdW5kKHEudHogPz8gMCl9LmAsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogOCxcbiAgICByZXdhcmQ6IFtbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSwgW1wiaHM6b2F0X21hc2hcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiZm9hbFwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNBXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MTZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzNcdTA0MzUuIFx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0MzUuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNixcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdXSxcbiAgfSxcbl07XG5cbmZ1bmN0aW9uIHNwYXduTG9zdEZvYWwocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBub3JtYWwgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBub3JtYWxbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogbm9ybWFsLmxlbmd0aCldO1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAzMiArIE1hdGgucmFuZG9tKCkgKiAyMDtcbiAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgY29uc3QgeCA9IE1hdGguZmxvb3IobG9jLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihsb2MueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGxldCB5ID0gTWF0aC5mbG9vcihsb2MueSk7XG4gICAgY29uc3QgZGltID0gcGxheWVyLmRpbWVuc2lvbjtcbiAgICBmb3IgKGxldCBkeSA9IDEyOyBkeSA+PSAtMTI7IGR5LS0pIHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4LCB5OiBNYXRoLmZsb29yKGxvYy55KSArIGR5LCB6IH0pO1xuICAgICAgaWYgKGIgJiYgYi5pc1NvbGlkKSB7XG4gICAgICAgIHkgPSBNYXRoLmZsb29yKGxvYy55KSArIGR5ICsgMTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGZvYWwgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4OiB4ICsgMC41LCB5LCB6OiB6ICsgMC41IH0pO1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBmb2FsLmFkZFRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICB0cnkge1xuICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHBsYXllci5pZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwubmFtZVRhZyA9IFwiXHUwNDFGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGNvbnN0IG5zID0geCA+IGxvYy54ID8gKHogPiBsb2MueiA/IFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQVwiIDogXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIpIDogKHogPiBsb2MueiA/IFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiIDogXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XCIpO1xuICAgIHRyeSB7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQxNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDMyICR7TWF0aC5yb3VuZChkaXN0KX0gXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ1IFx1MDQzRFx1MDQzMCAke25zfSAoWCAke3h9LCBaICR7en0pLmApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBicmVlZFJ1KGlkOiBzdHJpbmcgfCB1bmRlZmluZWQpOiBzdHJpbmcge1xuICBpZiAoIWlkKSByZXR1cm4gXCI/XCI7XG4gIGNvbnN0IGIgPSBnZXRCcmVlZChpZCk7XG4gIHJldHVybiBiID8gYi5uYW1lLnJ1IDogaWQ7XG59XG5cbmZ1bmN0aW9uIGRlZk9mKGlkOiBzdHJpbmcpOiBRdWVzdERlZiB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBRVUVTVFMuZmluZCgocSkgPT4gcS5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UXVlc3QocGxheWVyOiBhbnkpOiBBY3RpdmVRdWVzdCB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLnF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghcmF3KSByZXR1cm4gdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGNvbnN0IHEgPSBKU09OLnBhcnNlKHJhdykgYXMgQWN0aXZlUXVlc3Q7XG4gICAgcmV0dXJuIHEgJiYgdHlwZW9mIHEuaWQgPT09IFwic3RyaW5nXCIgPyBxIDogdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVRdWVzdChwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5xdWVzdCwgcSA/IEpTT04uc3RyaW5naWZ5KHEpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcUNvdW50KHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gIHRyeSB7XG4gICAgY29uc3QgYyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgaWYgKCFjKSByZXR1cm4gMDtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQgJiYgaXQudHlwZUlkID09PSB0eXBlSWQpIG4gKz0gaXQuYW1vdW50O1xuICAgIH1cbiAgICByZXR1cm4gbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gcVRha2UocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChxQ291bnQocGxheWVyLCB0eXBlSWQpIDwgY291bnQpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBjID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgICBsZXQgbGVmdCA9IGNvdW50O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKCFpdCB8fCBpdC50eXBlSWQgIT09IHR5cGVJZCkgY29udGludWU7XG4gICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgICBsZWZ0IC09IHRha2U7XG4gICAgfVxuICAgIHJldHVybiBsZWZ0ID09PSAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gcUdpdmUocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcj8uYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gcHJvZ3Jlc3NPZihwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBudW1iZXIge1xuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIpIHJldHVybiBNYXRoLm1pbigxNiwgcUNvdW50KHBsYXllciwgXCJoczpvYXRzXCIpKTtcbiAgcmV0dXJuIE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEsIHEucHJvZyk7XG59XG5cbmZ1bmN0aW9uIGlzRG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIHEuZG9uZSA9PT0gdHJ1ZSB8fCBwcm9ncmVzc09mKHBsYXllciwgcSkgPj0gKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RFdmVudChwbGF5ZXI6IGFueSwga2luZDogc3RyaW5nLCBkYXRhPzogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHJldHVybjtcbiAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgY29uc3QgbWF0Y2ggPSBxLmlkID09PSBraW5kIHx8IChxLmlkID09PSBcImZlZWQ1XCIgJiYga2luZCA9PT0gXCJmZWVkXCIpO1xuICBpZiAobWF0Y2gpIHtcbiAgICBpZiAoa2luZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHtcbiAgICAgIGlmIChkYXRhICYmIHEuYnJlZWQgPT09IGRhdGEpIHtcbiAgICAgICAgcS5wcm9nID0gMTtcbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kID09PSBcImZlZWRcIikge1xuICAgICAgaWYgKCFxLmRvbmUpIHtcbiAgICAgICAgcS5wcm9nID0gTWF0aC5taW4oZGVmT2YocS5pZCk/Lm5lZWQgPz8gNSwgcS5wcm9nICsgMSk7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCAhPT0gXCJyaWRlXCIgJiYgIXEuZG9uZSkge1xuICAgICAgcS5wcm9nID0gMTtcbiAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgIH1cbiAgfVxuICBpZiAoY2hhbmdlZCkge1xuICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgcS5kb25lID0gdHJ1ZTtcbiAgICBzYXZlUXVlc3QocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgbm90aWZ5RG9uZShwbGF5ZXIsIHEpO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5vdGlmeURvbmUocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MDUgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyIFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRDogJHtkID8gZC50aXRsZShxKSA6IHEuaWR9LiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDQzIWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja1F1ZXN0cygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGxldCBtb3VudGVkID0gZmFsc2U7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgICAgbW91bnRlZCA9ICEhKHIgJiYgci5lbnRpdHlSaWRpbmdPbik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtb3VudGVkID0gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHAubG9jYXRpb247XG4gICAgbGV0IGxhc3Q6IG51bWJlcltdIHwgdW5kZWZpbmVkO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBwLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFBvcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHJhdykgbGFzdCA9IHJhdy5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsYXN0ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBxID0gZ2V0UXVlc3QocCk7XG4gICAgaWYgKG1vdW50ZWQgJiYgbGFzdCAmJiBxICYmIHEuaWQgPT09IFwicmlkZVwiICYmICFxLmRvbmUpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxvYy54IC0gbGFzdFswXSkgKiogMiArIChsb2MueiAtIGxhc3RbMl0pICoqIDIpO1xuICAgICAgaWYgKGQgPiAwLjUgJiYgZCA8IDI1KSB7XG4gICAgICAgIHEucHJvZyA9IE1hdGgucm91bmQoKHEucHJvZyArIGQpICogMTApIC8gMTA7XG4gICAgICAgIGlmIChxLnByb2cgPj0gNDAwKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICB9XG4gICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG1vdW50ZWQgJiYgcSAmJiBxLmlkID09PSBcIm9hdHNcIiAmJiAhcS5kb25lKSB7XG4gICAgICAvLyBvYXRzIHByb2dyZXNzIGlzIGNvdW50ZWQgZnJvbSB0aGUgaW52ZW50b3J5IHdoZW4gbmVlZGVkXG4gICAgfVxuICAgIGlmIChtb3VudGVkICYmIHEgJiYgcS5pZCA9PT0gXCJjYXJhdmFuXCIgJiYgIXEuZG9uZSAmJiBxLnRyICE9PSB1bmRlZmluZWQgJiYgcS50eiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsb2MueCAtIHEudHIpICoqIDIgKyAobG9jLnogLSBxLnR6KSAqKiAyKTtcbiAgICAgIGlmIChkIDwgOCkge1xuICAgICAgICBsZXQgcHVsbDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGggPSAocC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueSk/LmVudGl0eVJpZGluZ09uO1xuICAgICAgICAgIHB1bGwgPSBoPy5nZXREeW5hbWljUHJvcGVydHkoUy5LLnB1bGwpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBwdWxsID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwdWxsKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMlx1MDQ0QiBcdTA0M0RcdTA0MzAgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDM1ISBcdTA0MURcdTA0M0UgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHEgJiYgcS5pZCA9PT0gXCJmb2FsXCIgJiYgIXEuZG9uZSkge1xuICAgICAgbGV0IGZvYWw6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZvYWwgPSBwLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xvc3RfZm9hbFwiXSwgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDkwIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwpID09PSBwLmlkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBmb2FsID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFmb2FsKSB7XG4gICAgICAgIGlmICghcS50MCB8fCBEYXRlLm5vdygpIC0gcS50MCA+IDMwMDAwKSB7XG4gICAgICAgICAgc3Bhd25Mb3N0Rm9hbChwKTtcbiAgICAgICAgICBxLnQwID0gRGF0ZS5ub3coKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZm9hbC5sb2NhdGlvbi54IC0gbG9jLng7XG4gICAgICAgIGNvbnN0IGR6ID0gZm9hbC5sb2NhdGlvbi56IC0gbG9jLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDM2KSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RQb3MsIGAke2xvYy54fSwke2xvYy55fSwke2xvYy56fWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBxdWVzdFN1bW1hcnkocGxheWVyOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSByZXR1cm4gXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyOiBcdTAwQTdmXHUwNDNEXHUwNDM1XHUwNDQyIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMClcIjtcbiAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICBpZiAoIWQpIHJldHVybiBcIlwiO1xuICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICBjb25zdCBtYXJrID0gaXNEb25lKHBsYXllciwgcSkgPyBcIlx1MDBBN2FcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDNBIFx1MDQ0MVx1MDQzNFx1MDQzMFx1MDQ0N1x1MDQzNVwiIDogYFx1MDBBN2Uke01hdGguZmxvb3IocHJvZyl9LyR7ZC5uZWVkfWA7XG4gIHJldHVybiBgXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3ZiR7ZC50aXRsZShxKX0gXHUwMEE3Nygke21hcmt9XHUwMEE3NylgO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWNjZXB0UmFuZG9tUXVlc3QocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGxhc3QgPSBcIlwiO1xuICB0cnkge1xuICAgIGxhc3QgPSAocGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiXCI7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSBcIlwiO1xuICB9XG4gIGNvbnN0IHBvb2wgPSBRVUVTVFMuZmlsdGVyKChxKSA9PiBxLmlkICE9PSBsYXN0KTtcbiAgY29uc3QgZCA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgY29uc3QgcTogQWN0aXZlUXVlc3QgPSB7IGlkOiBkLmlkLCBwcm9nOiAwIH07XG4gIGlmIChkLmlkID09PSBcInNlbGxfYnJlZWRcIikgcS5icmVlZCA9IE5PUk1BTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTk9STUFMX0JSRUVEUy5sZW5ndGgpXTtcbiAgaWYgKGQuaWQgPT09IFwiY2FyYXZhblwiKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDExMCArIE1hdGgucmFuZG9tKCkgKiA3MDtcbiAgICBxLnRyID0gTWF0aC5yb3VuZChwbGF5ZXIubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIHEudHogPSBNYXRoLnJvdW5kKHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gIH1cbiAgaWYgKGQuaWQgPT09IFwiZm9hbFwiKSBxLnQwID0gRGF0ZS5ub3coKTtcbiAgc2F2ZVF1ZXN0KHBsYXllciwgcSk7XG4gIGlmIChkLmlkID09PSBcImZvYWxcIikgc3Bhd25Mb3N0Rm9hbChwbGF5ZXIpO1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCwgZC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogJHtkLnRpdGxlKHEpfWApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdHVybkluUXVlc3QocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzAuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gIGlmICghZCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIWlzRG9uZShwbGF5ZXIsIHEpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENEQyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRTogJHtNYXRoLmZsb29yKHByb2dyZXNzT2YocGxheWVyLCBxKSl9LyR7ZC5uZWVkfWApO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIgJiYgIXFUYWtlKHBsYXllciwgXCJoczpvYXRzXCIsIGQubmVlZCkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MDQzMiBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBxR2l2ZShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgZC5lbWVyYWxkcyk7XG4gIGZvciAoY29uc3QgW2lkLCBuXSBvZiBkLnJld2FyZCkgcUdpdmUocGxheWVyLCBpZCwgbik7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gIGlmIChxLmlkID09PSBcImZvYWxcIikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBmb2FsID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sb3N0X2ZvYWxcIl0sIGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiB9KVxuICAgICAgICAuZmluZCgoZTogYW55KSA9PiBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCkgPT09IHBsYXllci5pZCk7XG4gICAgICBpZiAoZm9hbCkge1xuICAgICAgICBmb2FsLnJlbW92ZVRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHVuZGVmaW5lZCk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgUy5zZXROdW0oZm9hbCwgUy5LLnRydXN0LCAyKTtcbiAgICAgICAgZm9hbC5uYW1lVGFnID0gXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NTFcdTA0M0RcdTA0NEJcdTA0NDhcIjtcbiAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogZm9hbC5sb2NhdGlvbi54LCB5OiBmb2FsLmxvY2F0aW9uLnkgKyAxLCB6OiBmb2FsLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZ3JhbnQocGxheWVyLCBcImZvYWxfZm91bmRcIik7XG4gIH1cbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5sZXZlbHVwXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM2IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0M0QhIFx1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOC5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuUXVlc3RNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiKTtcbiAgaWYgKHEpIHtcbiAgICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gICAgaWYgKGQpIHtcbiAgICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICAgIGNvbnN0IHByb2cgPSBwcm9ncmVzc09mKHBsYXllciwgcSk7XG4gICAgICBmb3JtXG4gICAgICAgIC5ib2R5KFxuICAgICAgICAgIGBcdTAwQTdsJHtkLnRpdGxlKHEpfVxcblx1MDBBN3JcdTAwQTc3JHtkLmRlc2MocSl9XFxuXFxuXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0MTogJHtkb25lID8gXCJcdTAwQTdhXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFXCIgOiBgXHUwMEE3ZSR7TWF0aC5mbG9vcihwcm9nKX0vJHtkLm5lZWR9YH1cXG5cdTAwQTc3XHUwNDFEXHUwNDMwXHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwOiBcdTAwQTdhJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3YCArXG4gICAgICAgICAgICAoZC5yZXdhcmQubGVuZ3RoID4gMCA/IFwiIFx1MDQzOCBcIiArIGQucmV3YXJkLm1hcCgoW2lkLCBuXSkgPT4gYCR7aWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKX0geCR7bn1gKS5qb2luKFwiLCBcIikgOiBcIlwiKSxcbiAgICAgICAgKVxuICAgICAgICAuYnV0dG9uKGRvbmUgPyBcIlx1MjcwNSBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIgOiBcIlx1MjNGMyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRVwiKVxuICAgICAgICAuYnV0dG9uKFwiXHUyMUE5IFx1MDQxRVx1MDQ0Mlx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQ0Q1x1MDQ0MVx1MDQ0RiBcdTA0M0VcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDMwXCIpXG4gICAgICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICAgICAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICAgICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgICAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIHR1cm5JblF1ZXN0KHBsYXllcik7XG4gICAgICAgICAgICBlbHNlIGlmIChyZXMuc2VsZWN0aW9uID09PSAxKSB7XG4gICAgICAgICAgICAgIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0M0VcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NTFcdTA0M0QuXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfVxuICBmb3JtXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUyMDE0IFx1MDQzRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIilcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxMlx1MDQzN1x1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIpXG4gICAgLmJ1dHRvbihcIlx1Mjc0QyBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIik7XG4gIGZvcm0uc2hvdyhwbGF5ZXIpLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgaWYgKHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHJlcy5zZWxlY3Rpb24gPT09IDApIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuIiwgImltcG9ydCB7IHN5c3RlbSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjaERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGRlc2M6IHN0cmluZztcbiAgeHA6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IEFDSElFVkVNRU5UUzogQWNoRGVmW10gPSBbXG4gIHsgaWQ6IFwiZmlyc3RfcmlkZVwiLCB0aXRsZTogXCJcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDM1XHUwNDM3XHUwNDM0XCIsIGRlc2M6IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiLCB4cDogMTUgfSxcbiAgeyBpZDogXCJ0aHVuZGVyXCIsIHRpdGxlOiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzQiBcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0MtXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRGXCIsIGRlc2M6IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzAuXCIsIHhwOiA1MCB9LFxuICB7IGlkOiBcInRhbWVyXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQiBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4IDEwIFx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiLCB4cDogMTUwIH0sXG4gIHsgaWQ6IFwicmVhclwiLCB0aXRsZTogXCJcdTA0MURcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCIFx1MDQzMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzUuXCIsIHhwOiAyMCB9LFxuICB7IGlkOiBcImJyZWVkZXJcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiLCBkZXNjOiBcIlx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzNFx1MDQzMlx1MDQ0M1x1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIsIHhwOiA0MCB9LFxuICB7IGlkOiBcImNhcnRcIiwgdGl0bGU6IFwiXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiLCB4cDogMjUgfSxcbiAgeyBpZDogXCJmb2FsX2ZvdW5kXCIsIHRpdGxlOiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NEZcdTA0NDJcIiwgZGVzYzogXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJ0cmFkZXJcIiwgdGl0bGU6IFwiXHUwNDIyXHUwNDNFXHUwNDQwXHUwNDMzXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQ2XCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzVcdTA0M0NcdTA0NDMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJsZWdlbmRcIiwgdGl0bGU6IFwiXHUwNDFCXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDMwIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Ri5cIiwgeHA6IDEwMCB9LFxuXTtcblxuY29uc3QgTk9STUFMX0JSRUVEX0lEUyA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKS5tYXAoKGIpID0+IGIuaWQpO1xuXG5mdW5jdGlvbiBsb2FkKHBsYXllcjogYW55KTogUmVjb3JkPHN0cmluZywgYm9vbGVhbj4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFjaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4ge307XG4gICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICByZXR1cm4gZGF0YSAmJiB0eXBlb2YgZGF0YSA9PT0gXCJvYmplY3RcIiA/IGRhdGEgOiB7fTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHt9O1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmUocGxheWVyOiBhbnksIGRhdGE6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYWNoLCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNBY2gocGxheWVyOiBhbnksIGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIGxvYWQocGxheWVyKVtpZF0gPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBncmFudChwbGF5ZXI6IGFueSwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCB0eXBlb2YgcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG4gIGNvbnN0IGRlZiA9IEFDSElFVkVNRU5UUy5maW5kKChhKSA9PiBhLmlkID09PSBpZCk7XG4gIGlmICghZGVmKSByZXR1cm47XG4gIGNvbnN0IGRhdGEgPSBsb2FkKHBsYXllcik7XG4gIGlmIChkYXRhW2lkXSkgcmV0dXJuO1xuICBkYXRhW2lkXSA9IHRydWU7XG4gIHNhdmUocGxheWVyLCBkYXRhKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuYWRkRXhwZXJpZW5jZShkZWYueHApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiAke2RlZi50aXRsZX0gKCske2RlZi54cH0gXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDMwKWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGlkICE9PSBcImxlZ2VuZFwiKSB7XG4gICAgY29uc3QgdG90YWwgPSBBQ0hJRVZFTUVOVFMuZmlsdGVyKChhKSA9PiBhLmlkICE9PSBcImxlZ2VuZFwiKS5ldmVyeSgoYSkgPT4gbG9hZChwbGF5ZXIpW2EuaWRdID09PSB0cnVlKTtcbiAgICBpZiAodG90YWwpIGdyYW50KHBsYXllciwgXCJsZWdlbmRcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdGFtZWRCcmVlZHMocGxheWVyOiBhbnkpOiBzdHJpbmdbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYnJlZWRzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkoYXJyKSA/IGFyci5maWx0ZXIoKHgpID0+IHR5cGVvZiB4ID09PSBcInN0cmluZ1wiKSA6IFtdO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFRhbWVkQnJlZWQocGxheWVyOiBhbnksIGJyZWVkSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCAhYnJlZWRJZCkgcmV0dXJuO1xuICBpZiAoIU5PUk1BTF9CUkVFRF9JRFMuaW5jbHVkZXMoYnJlZWRJZCkpIHJldHVybjtcbiAgY29uc3QgbGlzdCA9IHRhbWVkQnJlZWRzKHBsYXllcik7XG4gIGlmIChsaXN0LmluY2x1ZGVzKGJyZWVkSWQpKSByZXR1cm47XG4gIGxpc3QucHVzaChicmVlZElkKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5icmVlZHMsIEpTT04uc3RyaW5naWZ5KGxpc3QpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKE5PUk1BTF9CUkVFRF9JRFMuZXZlcnkoKGlkKSA9PiBsaXN0LmluY2x1ZGVzKGlkKSkpIGdyYW50KHBsYXllciwgXCJ0YW1lclwiKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFJpZGUocGxheWVyOiBhbnksIGJyOiB7IGlkPzogc3RyaW5nOyBteXRoaWNhbD86IGJvb2xlYW4gfSB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBncmFudChwbGF5ZXIsIFwiZmlyc3RfcmlkZVwiKTtcbiAgaWYgKGJyICYmIGJyLm15dGhpY2FsKSBncmFudChwbGF5ZXIsIFwidGh1bmRlclwiKTtcbiAgaWYgKGJyICYmIGJyLmlkKSByZWNvcmRUYW1lZEJyZWVkKHBsYXllciwgYnIuaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGF0YSA9IGxvYWQocGxheWVyKTtcbiAgY29uc3QgbGluZXMgPSBBQ0hJRVZFTUVOVFMubWFwKChhKSA9PiBgJHtkYXRhW2EuaWRdID8gXCJcdTAwQTdhXHUyNzE0XCIgOiBcIlx1MDBBNzdcdTI3MTZcIn0gXHUwMEE3ZiR7YS50aXRsZX0gXHUwMEE3NygrJHthLnhwfSBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0MzApXFxuXHUwMEE3NyAgICR7YS5kZXNjfWApO1xuICBjb25zdCBkb25lID0gQUNISUVWRU1FTlRTLmZpbHRlcigoYSkgPT4gZGF0YVthLmlkXSkubGVuZ3RoO1xuICBjb25zdCBib2R5ID0gYFx1MDBBNzdcdTA0MTJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0U6IFx1MDBBN2Uke2RvbmV9LyR7QUNISUVWRU1FTlRTLmxlbmd0aH1cXG5cXG4ke2xpbmVzLmpvaW4oXCJcXG5cIil9YDtcbiAgbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIpLmJvZHkoYm9keSkuYnV0dG9uKFwiT0tcIikuc2hvdyhwbGF5ZXIpLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gIHN5c3RlbS5ydW4oKCkgPT4gdW5kZWZpbmVkKTtcbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEFjdGlvbkZvcm1EYXRhLCBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuQWNoaWV2ZW1lbnRzTWVudSB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuXG5jb25zdCBJVEVNX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcIm1pbmVjcmFmdDpvYWtfcGxhbmtzXCI6IFwiXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDNBXHUwNDM4XCIsXG4gIFwibWluZWNyYWZ0OmNvYmJsZXN0b25lXCI6IFwiXHUwNDExXHUwNDQzXHUwNDNCXHUwNDRCXHUwNDM2XHUwNDNEXHUwNDM4XHUwNDNBXCIsXG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IFwiXHUwNDJGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IFwiXHUwNDI1XHUwNDNCXHUwNDM1XHUwNDMxXCIsXG4gIFwibWluZWNyYWZ0OndoZWF0XCI6IFwiXHUwNDFGXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDMwXCIsXG4gIFwibWluZWNyYWZ0OmhheV9ibG9ja1wiOiBcIlx1MDQyMVx1MDQzRFx1MDQzRVx1MDQzRiBcdTA0NDFcdTA0MzVcdTA0M0RcdTA0MzBcIixcbiAgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiOiBcIlx1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFwiLFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzUgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXCIsXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogXCJcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiBcIlx1MDQxQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcIm1pbmVjcmFmdDpzYWRkbGVcIjogXCJcdTA0MjFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6bGVhdGhlclwiOiBcIlx1MDQxQVx1MDQzRVx1MDQzNlx1MDQzMFwiLFxuICBcImhzOm9hdHNcIjogXCJcdTA0MUVcdTA0MzJcdTA0NTFcdTA0NDFcIixcbiAgXCJoczpvYXRfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwXCIsXG4gIFwiaHM6b2F0X3NoZWFmXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzRlwiLFxuICBcImhzOm9hdF9tYXNoXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICBcImhzOmNsb3ZlclwiOiBcIlx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFwiLFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiBcIlx1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJoczpzdWdhcl9jdWJlXCI6IFwiXHUwNDIxXHUwNDMwXHUwNDQ1XHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQzQVwiLFxuICBcImhzOnJ5ZVwiOiBcIlx1MDQyMFx1MDQzRVx1MDQzNlx1MDQ0Q1wiLFxuICBcImhzOmJhcmxleVwiOiBcIlx1MDQyRlx1MDQ0N1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Q1wiLFxuICBcImhzOnN1bmZsb3dlclwiOiBcIlx1MDQxRlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQzRVx1MDQzQlx1MDQzRFx1MDQ0M1x1MDQ0NVwiLFxuICBcImhzOnJ5ZV9zZWVkc1wiOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzZcdTA0MzhcIixcbiAgXCJoczpiYXJsZXlfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDRGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXCIsXG4gIFwiaHM6c3VuZmxvd2VyX3NlZWRzXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQzRVx1MDQzQlx1MDQzRFx1MDQ0M1x1MDQ0NVx1MDQzMFwiLFxuICBcImhzOmdyYWluX21peFwiOiBcIlx1MDQxN1x1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzBcIixcbiAgXCJoczpoZXJiX2J1bmRsZVwiOiBcIlx1MDQxRlx1MDQ0M1x1MDQ0N1x1MDQzRVx1MDQzQSBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzJcIixcbn07XG5cbmZ1bmN0aW9uIGl0ZW1SdSh0eXBlSWQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBJVEVNX1JVW3R5cGVJZF0gPz8gdHlwZUlkLnJlcGxhY2UoXCJtaW5lY3JhZnQ6XCIsIFwiXCIpLnJlcGxhY2UoXCJoczpcIiwgXCJcIik7XG59XG5cbmZ1bmN0aW9uIGhlbGRDb250YWluZXIocGxheWVyOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbi8vIEtlZXBzIHZpc3VhbCBwcm9wZXJ0aWVzIG9mIHRoZSBob3JzZSBpbiBzeW5jIHdpdGggaXRzIGdlYXIgZm9yIHRoZSByZXNvdXJjZSBwYWNrLlxuZXhwb3J0IGZ1bmN0aW9uIHN5bmNIb3JzZVZpc3VhbHMoaDogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgdnQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxNiwgTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpKSk7XG4gICAgaWYgKGguZ2V0UHJvcGVydHkoXCJoczp2ZWx0cmFwXCIpICE9PSB2dCkgaC5zZXRQcm9wZXJ0eShcImhzOnZlbHRyYXBcIiwgdnQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IGxhbXAgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCkgPT09IHRydWU7XG4gICAgaWYgKGguZ2V0UHJvcGVydHkoXCJoczpsYW1wXCIpICE9PSBsYW1wKSBoLnNldFByb3BlcnR5KFwiaHM6bGFtcFwiLCBsYW1wKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgdHJ5IHtcbiAgICBsZXQgYmFncyA9IGZhbHNlO1xuICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgIGJhZ3MgPSBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQgPT09IFwiaHM6c2FkZGxlX3BhY2tcIjtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOmJhZ3NcIikgIT09IGJhZ3MpIGguc2V0UHJvcGVydHkoXCJoczpiYWdzXCIsIGJhZ3MpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyAtLS0tIE5hbWUgYm9vayAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5mdW5jdGlvbiBuYW1lSG9yc2UocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBjdXIgPSAoKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IChoLm5hbWVUYWcgfHwgUy5icmVlZExhYmVsKGgpKSkuc2xpY2UoMCwgMzIpO1xuICBjb25zdCBtZiA9IG5ldyBNb2RhbEZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdTI3MEYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiKVxuICAgIC50ZXh0RmllbGQoXCJcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzBcIiwgXCJcdTA0MURcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDA6IFx1MDQxMlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0MFwiLCB7IGRlZmF1bHRWYWx1ZTogY3VyIH0pXG4gICAgLnN1Ym1pdEJ1dHRvbihcIlx1MDQyMVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgbWYuc2hvdyhwbGF5ZXIpLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgIGlmIChyLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3QgbmFtZSA9IFN0cmluZyhyLmZvcm1WYWx1ZXM/LlswXSA/PyBcIlwiKS50cmltKCkuc2xpY2UoMCwgMzIpO1xuICAgIGlmIChuYW1lLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUsIG5hbWUpO1xuICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0Q2IFx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMCBcdTA0NDFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzVcdTA0M0RcdTA0MzA6ICR7bmFtZX1gKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuTmFtZUJvb2tNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1RDgzRFx1RENENiBcdTA0MUFcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDNBXCIpXG4gICAgLmJvZHkoXCJcdTAwQTc3XHUwNDE0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0M0RcdTA0NEIgXHUwNDMyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIpXG4gICAgLmJ1dHRvbihcIlx1MjcwRiBcdTA0MTRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0NcIilcbiAgICAuYnV0dG9uKFwiXHVEODNDXHVERkM2IFx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RlwiKVxuICAgIC5idXR0b24oXCJcdTI3NEMgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIpO1xuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChyZXMuc2VsZWN0aW9uID09PSAwKSB7XG4gICAgICAgICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICBob3JzZXMgPSBbXTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgaCA9IGhvcnNlcy5maW5kKChlOiBhbnkpID0+IFMuaXNUYW1lZChlKSkgPz8gaG9yc2VzWzBdO1xuICAgICAgICAgIGlmICghaCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDRDYgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBuYW1lSG9yc2UocGxheWVyLCBoKTtcbiAgICAgICAgfSBlbHNlIGlmIChyZXMuc2VsZWN0aW9uID09PSAxKSB7XG4gICAgICAgICAgb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG4vLyAtLS0tIFZlbHRyYXAgKGJsYW5rZXQpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgZnVuY3Rpb24gZXF1aXBWZWx0cmFwKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nLCBjb25zdW1lOiAoKSA9PiB2b2lkKTogYm9vbGVhbiB7XG4gIGNvbnN0IGlkeCA9IFMudmVsdHJhcEluZGV4KGl0ZW1JZCk7XG4gIGlmIChpZHggPD0gMCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIVMuaXNUYW1lZChoKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREUzIFx1MDQyMVx1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzMFx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzggXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudmVsdHJhcCwgaWR4KTtcbiAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgY29uc3VtZSgpO1xuICB0cnkge1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UubGVhdGhlclwiKTtcbiAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRiBcdTA0M0RcdTA0MzBcdTA0MzRcdTA0MzVcdTA0NDIgXHUwNDNEXHUwNDMwICR7Uy5lbnRpdHlOYW1lKGgpfS5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbi8vIC0tLS0gU2FkZGxlIGJhZ3MgKDI3IHNsb3RzKSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmludGVyZmFjZSBCYWdJdGVtIHtcbiAgaWQ6IHN0cmluZztcbiAgbjogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFnc09mKGg6IGFueSk6IEJhZ0l0ZW1bXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmJhZ3MpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSkgcmV0dXJuIFtdO1xuICAgIHJldHVybiBhcnIuZmlsdGVyKChlKSA9PiBlICYmIHR5cGVvZiBlLmlkID09PSBcInN0cmluZ1wiICYmIHR5cGVvZiBlLm4gPT09IFwibnVtYmVyXCIpLnNsaWNlKDAsIDI3KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVCYWdzKGg6IGFueSwgbGlzdDogQmFnSXRlbVtdKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmJhZ3MsIGxpc3QubGVuZ3RoID4gMCA/IEpTT04uc3RyaW5naWZ5KGxpc3Quc2xpY2UoMCwgMjcpKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQmFnc01lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBsaXN0ID0gYmFnc09mKGgpO1xuICBjb25zdCBoYXNQYWNrID0gKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgICByZXR1cm4gaW52Py5jb250YWluZXI/LmdldEl0ZW0/LigwKT8udHlwZUlkID09PSBcImhzOnNhZGRsZV9wYWNrXCI7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9KSgpO1xuICBpZiAoIWhhc1BhY2sgJiYgbGlzdC5sZW5ndGggPT09IDApIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MURcdTA0MzBcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NEMgMjcgXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQS5cIik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKVxuICAgIC50aXRsZShgXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzODogJHtTLmVudGl0eU5hbWUoaCl9YClcbiAgICAuYm9keShgXHUwMEE3N1x1MDQyMVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0MzdcdTA0MzBcdTA0M0RcdTA0NEZcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2xpc3QubGVuZ3RofS8yN1xcblx1MDBBNzdcdTA0MURcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0NDMuYCk7XG4gIGZvciAoY29uc3QgYiBvZiBsaXN0KSBmb3JtLmJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShiLmlkKX0geCR7Yi5ufWApO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENFNSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzhcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY3VyID0gYmFnc09mKGgpO1xuICAgICAgICBpZiAoc2VsIDwgbGlzdC5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBlbnRyeSA9IGN1cltzZWxdO1xuICAgICAgICAgIGlmICghZW50cnkpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgaWYgKCFpbnYpIHJldHVybjtcbiAgICAgICAgICBpbnYuYWRkSXRlbShuZXcgSXRlbVN0YWNrKGVudHJ5LmlkLCBlbnRyeS5uKSk7XG4gICAgICAgICAgY3VyLnNwbGljZShzZWwsIDEpO1xuICAgICAgICAgIHNhdmVCYWdzKGgsIGN1cik7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBsaXN0Lmxlbmd0aCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGhlbGRDb250YWluZXIocGxheWVyKTtcbiAgICAgICAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICAgIGlmICghaGVsZCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGhlbGQubWF4QW1vdW50IDw9IDEpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxMiBcdTA0NDFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyIChcdTA0M0RcdTA0MzUgXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEUpLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgZXhpc3RpbmcgPSBjdXIuZmluZCgoZSkgPT4gZS5pZCA9PT0gaGVsZC50eXBlSWQgJiYgZS5uIDwgNjQpO1xuICAgICAgICAgIGxldCBwdXQgPSBoZWxkLmFtb3VudDtcbiAgICAgICAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgICAgICAgIGNvbnN0IHNwYWNlID0gNjQgLSBleGlzdGluZy5uO1xuICAgICAgICAgICAgY29uc3QgbW92ZSA9IE1hdGgubWluKHNwYWNlLCBwdXQpO1xuICAgICAgICAgICAgZXhpc3RpbmcubiArPSBtb3ZlO1xuICAgICAgICAgICAgcHV0IC09IG1vdmU7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChwdXQgPiAwKSB7XG4gICAgICAgICAgICBpZiAoY3VyLmxlbmd0aCA+PSAyNykge1xuICAgICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MjFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDRCICgyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIpLlwiKTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY3VyLnB1c2goeyBpZDogaGVsZC50eXBlSWQsIG46IHB1dCB9KTtcbiAgICAgICAgICAgIHB1dCA9IDA7XG4gICAgICAgICAgfVxuICAgICAgICAgIHNhdmVCYWdzKGgsIGN1cik7XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbi8vIC0tLS0gQ2FyZ28gY2FydCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQ2FydE1lbnUocGxheWVyOiBhbnksIGNhcnQ6IGFueSk6IHZvaWQge1xuICBjb25zdCBjb21wOiBhbnkgPSBjYXJ0LmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIikgPz8gY2FydC5nZXRDb21wb25lbnQoXCJpbnZlbnRvcnlcIik7XG4gIGNvbnN0IGMgPSBjb21wPy5jb250YWluZXI7XG4gIGlmICghYykge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzggXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQ0M1x1MDQzQVx1MDQzMC5cIik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHRvdGFsczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9O1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0KSB0b3RhbHNbaXQudHlwZUlkXSA9ICh0b3RhbHNbaXQudHlwZUlkXSA/PyAwKSArIGl0LmFtb3VudDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBjb25zdCBpZHMgPSBPYmplY3Qua2V5cyh0b3RhbHMpLnNsaWNlKDAsIDIwKTtcbiAgY29uc3QgYm9keVRleHQgPVxuICAgIGBcdTAwQTc3XHUwNDEzXHUwNDQwXHUwNDQzXHUwNDM3OiBcdTAwQTdlJHtPYmplY3Qua2V5cyh0b3RhbHMpLmxlbmd0aH0gXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDMyXHUwMEE3NywgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFIFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMjogXHUwMEE3ZSR7Yy5lbXB0eVNsb3RzQ291bnQgPz8gXCI/XCJ9LzU0XFxuYCArXG4gICAgXCJcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM4IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDQzLiBcdTA0MTIgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM1IFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQ0M1x1MDQ0MiBcdTA0MzVcdTA0NDVcdTA0MzBcdTA0NDJcdTA0NEMgMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDBcdTA0MzAuXCI7XG4gIGNvbnN0IGZvcm0gPSBuZXcgQWN0aW9uRm9ybURhdGEoKS50aXRsZShcIlx1RDgzRFx1REVERSBcdTA0MTNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwXCIpLmJvZHkoYm9keVRleHQpO1xuICBmb3IgKGNvbnN0IGlkIG9mIGlkcykgZm9ybS5idXR0b24oYFx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QzogJHtpdGVtUnUoaWQpfSB4JHt0b3RhbHNbaWRdfWApO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1RENFNSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzhcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgZm9ybS5zaG93KHBsYXllcikudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICBpZiAocmVzLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3Qgc2VsOiBudW1iZXIgPSByZXMuc2VsZWN0aW9uO1xuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHNlbCA8IGlkcy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBpZCA9IGlkc1tzZWxdO1xuICAgICAgICAgIGxldCBsZWZ0ID0gNjQ7XG4gICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemUgJiYgbGVmdCA+IDA7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICAgICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gaWQpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICAgICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGVmdCAtPSB0YWtlO1xuICAgICAgICAgICAgY29uc3QgaW52ID0gaGVsZENvbnRhaW5lcihwbGF5ZXIpO1xuICAgICAgICAgICAgaWYgKGludikgaW52LmFkZEl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgdGFrZSkpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IGlkcy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBpbnYgPSBoZWxkQ29udGFpbmVyKHBsYXllcik7XG4gICAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICAgICAgICBpZiAoIWhlbGQpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQ0My5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChoZWxkLm1heEFtb3VudCA8PSAxKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MTIgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDQzIFx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHN0YWNrID0gbmV3IEl0ZW1TdGFjayhoZWxkLnR5cGVJZCwgaGVsZC5hbW91bnQpO1xuICAgICAgICAgIGNvbnN0IGxlZnRvdmVyID0gYy5hZGRJdGVtKHN0YWNrKTtcbiAgICAgICAgICBpZiAobGVmdG92ZXIpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzUgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG5leHBvcnQgeyBzeXN0ZW0sIHdvcmxkIH07XG4iLCAiaW1wb3J0IHsgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG4vLyB2MS42LjUgcGVnYXN1cyBmbGlnaHQgd2l0aG91dCBhbiBpdGVtOiBsb29rIHVwIChvciBkb3VibGUtdGFwIGp1bXAgd2hpbGVcbi8vIGFpcmJvcm5lKSB0byB0YWtlIG9mZjsgbG9vayBkb3duIG9yIHByZXNzIHNuZWFrIHRvIGxhbmQuIFN0ZWVyaW5nIHVzZXMgbG9va1xuLy8gYW5kIG1vdmVtZW50IGlucHV0LCB3aXRoIGFpciBzdGFtaW5hLCBoZWlnaHQgbGltaXQgYW5kIGEgc2FmZSBmb3JjZWQgZGVzY2VudC5cblxuY29uc3QgbW91bnRzID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbmNvbnN0IGp1bXBIZWxkID0gbmV3IE1hcDxzdHJpbmcsIGJvb2xlYW4+KCk7XG5jb25zdCBIT1ZFUl9NQVggPSAyNDtcblxuZnVuY3Rpb24gbW91bnRPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIik7XG4gICAgcmV0dXJuIHIgJiYgci5lbnRpdHlSaWRpbmdPbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBidXR0b25QcmVzc2VkKHA6IGFueSwgYnV0dG9uOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbmZvID0gKHAgYXMgYW55KS5pbnB1dEluZm87XG4gICAgaWYgKCFpbmZvIHx8IHR5cGVvZiBpbmZvLmdldEJ1dHRvblN0YXRlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gU3RyaW5nKGluZm8uZ2V0QnV0dG9uU3RhdGUoYnV0dG9uKSkudG9Mb3dlckNhc2UoKSA9PT0gXCJwcmVzc2VkXCI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNGbHlpbmcoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gZW5kRmxpZ2h0KGg6IGFueSwgcGxheWVyPzogYW55LCBtc2c/OiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0LCB1bmRlZmluZWQpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCB1bmRlZmluZWQpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJmbGlnaHQuZW5kXCIsIGUpO1xuICB9XG4gIGlmIChwbGF5ZXIpIHtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgaWYgKG1zZykgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIobXNnKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzdGFydEZsaWdodChwbGF5ZXI6IGFueSwgaDogYW55KTogYm9vbGVhbiB7XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLmZseVN0LCAxMDApO1xuICBpZiAoc3QgPCAxNSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxQ1x1MDQzMFx1MDQzQlx1MDQzRSBcdTA0NDFcdTA0MzhcdTA0M0IgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQsIHRydWUpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCBNYXRoLmZsb29yKGgubG9jYXRpb24ueSkpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIG1vdW50cy5zZXQocGxheWVyLmlkLCBoLmlkKTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNzUsIHo6IDAgfSk7XG4gICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAyNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MTJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIhIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCwgXHUwNDNBXHUwNDQzXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QywgXHUwNDM4IFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0NTFcdTA0MzQuIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImZsaWdodC50YWtlb2ZmXCIsIGUpO1xuICAgIGVuZEZsaWdodChoLCBwbGF5ZXIsIFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrRmxpZ2h0KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IGg6IGFueTtcbiAgICB0cnkge1xuICAgICAgaCA9IG1vdW50T2YocCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBoID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCB0cmFja2VkID0gbW91bnRzLmdldChwLmlkKTtcbiAgICBpZiAodHJhY2tlZCkge1xuICAgICAgaWYgKCFoIHx8IGguaWQgIT09IHRyYWNrZWQgfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICAvLyBSaWRlciBsYW5kZWQgb3IgZGlzbW91bnRlZCBtaWQtYWlyOiBzdG9wIHRoZSBmbGlnaHQgbW9kZS5cbiAgICAgICAgbGV0IG9sZDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG9sZCA9IHdvcmxkLmdldEVudGl0eSh0cmFja2VkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgb2xkID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvbGQgJiYgaXNGbHlpbmcob2xkKSkgZW5kRmxpZ2h0KG9sZCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0OFx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgbGV0IHN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpKTtcbiAgICBpZiAoIWlzRmx5aW5nKGgpKSB7XG4gICAgICAvLyBTdGFtaW5hIHJlY292ZXJzIHdoaWxlIHJpZGluZyBvbiB0aGUgZ3JvdW5kLlxuICAgICAgaWYgKHN0IDwgMTAwKSBTLnNldE51bShoLCBTLksuZmx5U3QsIE1hdGgubWluKDEwMCwgc3QgKyAwLjYpKTtcbiAgICAgIC8vIEl0ZW1sZXNzIHRha2VvZmY6IGxvb2sgdXAsIG9yIGRvdWJsZS10YXAganVtcCBpbiB0aGUgYWlyLlxuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgIGlmICghYnIgfHwgYnIucGVyayAhPT0gXCJnbGlkZVwiIHx8ICFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGxldCBqdW1wID0gYnV0dG9uUHJlc3NlZChwLCBcIkp1bXBcIik7XG4gICAgICBjb25zdCBwcmV2SnVtcCA9IGp1bXBIZWxkLmdldChwLmlkKSA9PT0gdHJ1ZTtcbiAgICAgIGp1bXBIZWxkLnNldChwLmlkLCBqdW1wKTtcbiAgICAgIGlmICghanVtcCB8fCBwcmV2SnVtcCkgY29udGludWU7XG4gICAgICBsZXQgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uR3JvdW5kID0gKGggYXMgYW55KS5pc09uR3JvdW5kID09PSB0cnVlO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBsZXQgbG9va1VwID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBsb29rVXAgPSBwLmdldFZpZXdEaXJlY3Rpb24oKS55ID4gMC41O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxvb2tVcCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKGxvb2tVcCB8fCAhb25Hcm91bmQpIHN0YXJ0RmxpZ2h0KHAsIGgpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZ2xpZGVcIiB8fCAhUy5pc1RhbWVkKGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBiYXNlID0gUy5nZXROdW0oaCwgUy5LLmZseUJhc2UsIE1hdGguZmxvb3IobG9jLnkpKTtcbiAgICAgIGNvbnN0IG1heFkgPSBNYXRoLm1pbihiYXNlICsgSE9WRVJfTUFYLCAzMDApO1xuXG4gICAgICBsZXQgZndkID0gMDtcbiAgICAgIGxldCBzdHJhZmUgPSAwO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbXYgPSAocCBhcyBhbnkpLmlucHV0SW5mbz8uZ2V0TW92ZW1lbnRWZWN0b3I/LigpO1xuICAgICAgICBpZiAobXYpIHtcbiAgICAgICAgICBmd2QgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LnkpIHx8IDApKTtcbiAgICAgICAgICBzdHJhZmUgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LngpIHx8IDApKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlucHV0IG1heSBiZSB1bmF2YWlsYWJsZSBvbiBzb21lIGhvc3RzXG4gICAgICB9XG4gICAgICBjb25zdCBkaXIgPSBwLmdldFZpZXdEaXJlY3Rpb24oKTtcbiAgICAgIC8vIExhbmQgd2hlbiB0aGUgcmlkZXIgbG9va3MgZG93biBvciBwcmVzc2VzIHNuZWFrLlxuICAgICAgaWYgKGRpci55IDwgLTAuNiB8fCBidXR0b25QcmVzc2VkKHAsIFwiU25lYWtcIikpIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkaXIueCAqIGRpci54ICsgZGlyLnogKiBkaXIueikgfHwgMTtcbiAgICAgIGNvbnN0IGZ4ID0gZGlyLnggLyBsZW47XG4gICAgICBjb25zdCBmeiA9IGRpci56IC8gbGVuO1xuICAgICAgY29uc3QgcnggPSAtZno7XG4gICAgICBjb25zdCByeiA9IGZ4O1xuXG4gICAgICBjb25zdCBzcGVlZCA9IDAuNjtcbiAgICAgIGxldCB2eCA9IGZ4ICogZndkICogc3BlZWQgKyByeCAqIHN0cmFmZSAqIHNwZWVkICogMC43O1xuICAgICAgbGV0IHZ6ID0gZnogKiBmd2QgKiBzcGVlZCArIHJ6ICogc3RyYWZlICogc3BlZWQgKiAwLjc7XG4gICAgICBsZXQgY2xpbWIgPSBmd2QgIT09IDAgPyBkaXIueSAqIE1hdGguYWJzKGZ3ZCkgKiAwLjQ1IDogZGlyLnkgKiAwLjEyO1xuICAgICAgaWYgKHN0IDw9IDApIHtcbiAgICAgICAgLy8gTm8gc3RhbWluYTogc2xvdyBmb3JjZWQgZGVzY2VudCwgc3RlZXJpbmcgaXMgd2Vhay5cbiAgICAgICAgdnggPSBmeCAqIGZ3ZCAqIDAuMTg7XG4gICAgICAgIHZ6ID0gZnogKiBmd2QgKiAwLjE4O1xuICAgICAgICBjbGltYiA9IC0wLjQ7XG4gICAgICB9XG4gICAgICBpZiAobG9jLnkgPj0gbWF4WSkgY2xpbWIgPSBNYXRoLm1pbihjbGltYiwgLTAuMSk7XG4gICAgICBpZiAobG9jLnkgPD0gYmFzZSAtIDQwICYmIGNsaW1iIDwgMCkgY2xpbWIgPSAwO1xuXG4gICAgICBjb25zdCBjdXIgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICBoLmFwcGx5SW1wdWxzZSh7XG4gICAgICAgIHg6IE1hdGgubWF4KC0wLjgsIE1hdGgubWluKDAuOCwgdnggLSBjdXIueCkpLFxuICAgICAgICB5OiBNYXRoLm1heCgtMC42LCBNYXRoLm1pbigwLjYsIGNsaW1iIC0gY3VyLnkpKSxcbiAgICAgICAgejogTWF0aC5tYXgoLTAuOCwgTWF0aC5taW4oMC44LCB2eiAtIGN1ci56KSksXG4gICAgICB9KTtcbiAgICAgIHAuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG5cbiAgICAgIGlmIChzdCA+IDApIHtcbiAgICAgICAgc3QgPSBNYXRoLm1heCgwLCBzdCAtIDAuMjUpO1xuICAgICAgICBTLnNldE51bShoLCBTLksuZmx5U3QsIHN0KTtcbiAgICAgIH1cblxuICAgICAgbGV0IG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBvbkdyb3VuZCA9IChoIGFzIGFueSkuaXNPbkdyb3VuZCA9PT0gdHJ1ZTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvbkdyb3VuZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIHN0IDw9IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0Ri4gXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIE1hdGguYWJzKGNsaW1iKSA8IDAuMDUgJiYgYmFzZSAtIGxvYy55ID4gMSAmJiBmd2QgPT09IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChsb2MueSAtIGJhc2UpKTtcbiAgICAgIGNvbnN0IHdhcm4gPSBzdCA8PSAwID8gXCIgXHUwMEE3Y1x1MjZBMCBcdTA0MjNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUyMDE0IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RlwiIDogbG9jLnkgPj0gbWF4WSA/IFwiIFx1MDBBN2VcdTIxRTcgXHUwNDFGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDM1XHUwNDNCIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQ0QlwiIDogXCJcIjtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0MiAgJHtTLmJhcihzdCwgMTAwLCA4KX0gJHtNYXRoLnJvdW5kKHN0KX0lICBcdTAwQTc3XHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDMwOiBcdTAwQTdmJHthbHR9IFx1MDQzQyR7d2Fybn0gXHUwMEE3N1x1MjAxNCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgPSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBgKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcImZsaWdodC50aWNrXCIsIGUpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZmxpZ2h0U3RhbWluYShoOiBhbnkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpO1xufVxuIiwgImltcG9ydCB7IHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5cbi8vIERpYWdub3N0aWNzOiBldmVyeSBjYXVnaHQgZXJyb3IgaXMgY291bnRlZCBhbmQgd3JpdHRlbiB0byB0aGUgY29udGVudCBsb2cuXG4vLyBUaGUgbGFzdCBlcnJvcnMgY2FuIGJlIHNob3duIHRvIGEgcGxheWVyIHdpdGggL3NjcmlwdGV2ZW50IGhzOmRpYWcuXG5cbmNvbnN0IE1BWF9SRUNFTlQgPSA0MDtcbmNvbnN0IHJlY2VudDogc3RyaW5nW10gPSBbXTtcbmNvbnN0IGNvdW50cyA9IG5ldyBNYXA8c3RyaW5nLCB7IG46IG51bWJlcjsgbGFzdDogbnVtYmVyIH0+KCk7XG5sZXQgdG90YWwgPSAwO1xuXG5leHBvcnQgZnVuY3Rpb24gbG9nRXJyb3IoY29udGV4dDogc3RyaW5nLCBlcnI6IHVua25vd24pOiB2b2lkIHtcbiAgdG90YWwrKztcbiAgbGV0IG1zZzogc3RyaW5nO1xuICBpZiAoZXJyIGluc3RhbmNlb2YgRXJyb3IpIG1zZyA9IGAke2Vyci5uYW1lfTogJHtlcnIubWVzc2FnZX1gO1xuICBlbHNlIHtcbiAgICB0cnkge1xuICAgICAgbXNnID0gdHlwZW9mIGVyciA9PT0gXCJzdHJpbmdcIiA/IGVyciA6IEpTT04uc3RyaW5naWZ5KGVycik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtc2cgPSBTdHJpbmcoZXJyKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFtc2cpIG1zZyA9IFwidW5rbm93biBlcnJvclwiO1xuICBjb25zdCBrZXkgPSBgJHtjb250ZXh0fXwke21zZ31gO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCByZWMgPSBjb3VudHMuZ2V0KGtleSkgPz8geyBuOiAwLCBsYXN0OiAwIH07XG4gIHJlYy5uKys7XG4gIGNvdW50cy5zZXQoa2V5LCByZWMpO1xuICAvLyBMb2cgdGhlIGZpcnN0IDMgaGl0cyBhbmQgdGhlbiBhdCBtb3N0IG9uZSBldmVyeSAzMCBzZWNvbmRzIHBlciB1bmlxdWUgZXJyb3IuXG4gIGlmIChyZWMubiA8PSAzIHx8IG5vdyAtIHJlYy5sYXN0ID4gMzAwMDApIHtcbiAgICByZWMubGFzdCA9IG5vdztcbiAgICBjb25zdCBsaW5lID0gYFske25ldyBEYXRlKG5vdykudG9JU09TdHJpbmcoKX1dICR7Y29udGV4dH06ICR7bXNnfWA7XG4gICAgcmVjZW50LnB1c2gobGluZSk7XG4gICAgaWYgKHJlY2VudC5sZW5ndGggPiBNQVhfUkVDRU5UKSByZWNlbnQuc2hpZnQoKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYyA9IChnbG9iYWxUaGlzIGFzIGFueSkuY29uc29sZTtcbiAgICAgIGlmIChjICYmIHR5cGVvZiBjLndhcm4gPT09IFwiZnVuY3Rpb25cIikgYy53YXJuKGBbaHM6ZGlhZ10gJHtsaW5lfWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY29uc29sZSBpcyBub3QgYXZhaWxhYmxlIG9uIHNvbWUgaG9zdHNcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVycm9yVG90YWwoKTogbnVtYmVyIHtcbiAgcmV0dXJuIHRvdGFsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjZW50RXJyb3JzKGxpbWl0ID0gMTApOiBzdHJpbmdbXSB7XG4gIHJldHVybiByZWNlbnQuc2xpY2UoLWxpbWl0KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlbmREaWFnKHBsYXllcjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGluZXMgPSByZWNlbnRFcnJvcnMoMTApO1xuICAgIGlmIChsaW5lcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3YVtoczpkaWFnXSBcdTAwQTdyXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNFXHUwNDNBIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0uYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3NltoczpkaWFnXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCAoXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0pOlxcblx1MDBBNzcke2xpbmVzLmpvaW4oXCJcXG5cdTAwQTc3XCIpfWApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJzZW5kRGlhZ1wiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FmZUhhbmRsZXI8RT4oY29udGV4dDogc3RyaW5nLCBoYW5kbGVyOiAoZXY6IEUpID0+IHZvaWQpOiAoZXY6IEUpID0+IHZvaWQge1xuICByZXR1cm4gKGV2OiBFKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGhhbmRsZXIoZXYpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKGNvbnRleHQsIGUpO1xuICAgIH1cbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhZmVUaWNrKGNvbnRleHQ6IHN0cmluZywgZm46ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBmbigpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoY29udGV4dCwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IHsgd29ybGQgfTtcbiIsICJpbXBvcnQgeyBzeXN0ZW0sIHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciB9IGZyb20gXCIuL2RpYWdcIjtcblxuLy8gdjEuNiBoZXJkIGJlaGF2aW91cjogbGVhZGVyLCBtb3RoZXIsIGZlYXIsIHJlc3Qvc2xlZXAsIHdlYXRoZXIsIG93bmVyXG4vLyByZWNvZ25pdGlvbiBhbmQgc2VsZi1mZWVkaW5nLiBCbG9jayBzY2FucyBhcmUgY2FjaGVkIHBlciBob3JzZSBzbyB0aGUgc2FtZVxuLy8gYXJlYSBpcyBub3QgY2hlY2tlZCBhZ2FpbiBhbmQgYWdhaW4uXG5cbnR5cGUgV2VhdGhlciA9IFwiY2xlYXJcIiB8IFwicmFpblwiIHwgXCJ0aHVuZGVyXCI7XG5cbmNvbnN0IHdlYXRoZXJCeURpbSA9IG5ldyBNYXA8c3RyaW5nLCBXZWF0aGVyPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gaW5pdFdlYXRoZXIoKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKHdvcmxkLmFmdGVyRXZlbnRzIGFzIGFueSkud2VhdGhlckNoYW5nZT8uc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gICAgICBjb25zdCBkaW0gPSBldj8uZGltZW5zaW9uO1xuICAgICAgaWYgKCFkaW0pIHJldHVybjtcbiAgICAgIGNvbnN0IHcgPSBTdHJpbmcoZXYubmV3V2VhdGhlciA/PyBcIlwiKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgd2VhdGhlckJ5RGltLnNldChkaW0uaWQsIHcuaW5jbHVkZXMoXCJ0aHVuZGVyXCIpID8gXCJ0aHVuZGVyXCIgOiB3LmluY2x1ZGVzKFwicmFpblwiKSA/IFwicmFpblwiIDogXCJjbGVhclwiKTtcbiAgICB9KTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiaW5pdFdlYXRoZXJcIiwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHdlYXRoZXJPZihkaW06IGFueSk6IFdlYXRoZXIge1xuICB0cnkge1xuICAgIHJldHVybiB3ZWF0aGVyQnlEaW0uZ2V0KGRpbS5pZCkgPz8gXCJjbGVhclwiO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJjbGVhclwiO1xuICB9XG59XG5cbi8vIC0tLS0gdjEuNzogd2ludGVyLCB0cmVlcywgY29sZCwgbmFtZSBjYWxsIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IExFQUZfQkxPQ0tTID0gW1xuICBcIm1pbmVjcmFmdDpvYWtfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmJpcmNoX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpzcHJ1Y2VfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0Omp1bmdsZV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6YWNhY2lhX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpkYXJrX29ha19sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6bWFuZ3JvdmVfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmNoZXJyeV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6YXphbGVhX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDphemFsZWFfbGVhdmVzX2Zsb3dlcmVkXCIsXG5dO1xuXG5jb25zdCBTTk9XX0JMT0NLUyA9IFtcbiAgXCJtaW5lY3JhZnQ6c25vd19sYXllclwiLFxuICBcIm1pbmVjcmFmdDpzbm93XCIsXG4gIFwibWluZWNyYWZ0OnBvd2Rlcl9zbm93XCIsXG4gIFwibWluZWNyYWZ0OmljZVwiLFxuICBcIm1pbmVjcmFmdDpwYWNrZWRfaWNlXCIsXG4gIFwibWluZWNyYWZ0OmJsdWVfaWNlXCIsXG4gIFwibWluZWNyYWZ0OmZyb3N0ZWRfaWNlXCIsXG5dO1xuXG5leHBvcnQgY29uc3QgV0FSTV9CTE9DS1MgPSBbXCJoczpzdGFsbFwiLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiLCBcIm1pbmVjcmFmdDpzb3VsX2NhbXBmaXJlXCJdO1xuXG4vLyBXaW50ZXIgaXMgZGV0ZWN0ZWQgYnkgbmVhcmJ5IHNub3cgYW5kIGljZSBibG9ja3MgKHRoZSBzdGFibGUgQVBJIGhhcyBubyBiaW9tZSBjYWxsKS5cbmV4cG9ydCBmdW5jdGlvbiBpc1dpbnRlckF0KGg6IGFueSk6IGJvb2xlYW4ge1xuICByZXR1cm4gY2FjaGVkRmluZChoLCBcInNub3dcIiwgU05PV19CTE9DS1MsIDMsIC0xLCAxKSAhPT0gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGFzV2ludGVyc2hvZShoOiBhbnkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpID09PSBcImhzOndpbnRlcl9ob3JzZXNob2VcIjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0NvbGQoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jb2xkKTtcbiAgICByZXR1cm4gdHlwZW9mIHQgPT09IFwibnVtYmVyXCIgJiYgRGF0ZS5ub3coKSAtIHQgPCA2MDAwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5mdW5jdGlvbiBub3RpZnlPd25lcihoOiBhbnksIHRleHQ6IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIW93bmVySWQpIHJldHVybjtcbiAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgIGlmICghbyB8fCAhby5kaW1lbnNpb24gfHwgby5kaW1lbnNpb24uaWQgIT09IGguZGltZW5zaW9uLmlkKSByZXR1cm47XG4gICAgY29uc3QgZCA9IE1hdGguc3FydCgoby5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54KSAqKiAyICsgKG8ubG9jYXRpb24ueiAtIGgubG9jYXRpb24ueikgKiogMik7XG4gICAgaWYgKGQgPD0gMjApIChvIGFzIGFueSkub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/Lih0ZXh0KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhdGNoQ29sZChoOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuY29sZCwgRGF0ZS5ub3coKSk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndhcm0sIDApO1xuICAgIG5vdGlmeU93bmVyKGgsIGBcdUQ4M0VcdUREMjcgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RihcdTA0MzBcdTA0NDFcdTA0NEMpIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0NTFcdTA0M0MhIFx1MDQyMVx1MDQzRVx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQzOSBcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5XHUwNDNCXHUwNDM1IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDNFXHUwNDNBIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMi5gKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiY2F0Y2hDb2xkXCIsIGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjdXJlQ29sZChoOiBhbnksIGhvdzogXCJoZXJiXCIgfCBcIndhcm1cIik6IHZvaWQge1xuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jb2xkLCB1bmRlZmluZWQpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy53YXJtLCAwKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgY29uc3Qgd2h5ID0gaG93ID09PSBcImhlcmJcIiA/IFwiXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDRCXCIgOiBcIlx1MDQ0Mlx1MDQ1MVx1MDQzRlx1MDQzQlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzlcdTA0M0JcdTA0M0VcIjtcbiAgICBub3RpZnlPd25lcihoLCBgXHVEODNEXHVEQzlBICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzAhIFx1MDQxRlx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzQlx1MDQzRTogJHt3aHl9LmApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJjdXJlQ29sZFwiLCBlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBlc2NhcGVSZShzOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gcy5yZXBsYWNlKC9bLiorP14ke30oKXxbXFxdXFxcXF0vZywgXCJcXFxcJCZcIik7XG59XG5cbi8vIEEgaG9yc2UgYW5zd2VycyB3aGVuIHRoZSBwbGF5ZXIgY2FsbHMgaXRzIG5hbWUgaW4gbmVhcmJ5IGNoYXQgKG9yIHdpdGhcbi8vIC9zY3JpcHRldmVudCBoczpjYWxsIDxuYW1lPikuIFdvcmQgYm91bmRzIGtlZXAgc2hvcnQgbmFtZXMgaW5zaWRlIG90aGVyXG4vLyB3b3JkcyBmcm9tIHRyaWdnZXJpbmcgdGhlIGNhbGwuXG5leHBvcnQgZnVuY3Rpb24gb25DaGF0Q2FsbChwbGF5ZXI6IGFueSwgbWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gIGlmICghcGxheWVyIHx8IHR5cGVvZiBtZXNzYWdlICE9PSBcInN0cmluZ1wiKSByZXR1cm47XG4gIGNvbnN0IHRleHQgPSBtZXNzYWdlLnRyaW0oKS50b0xvd2VyQ2FzZSgpO1xuICBpZiAodGV4dC5sZW5ndGggPCAyKSByZXR1cm47XG4gIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAyNCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgbGV0IGNhbGxlZCA9IDA7XG4gIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICBpZiAoY2FsbGVkID49IDQpIGJyZWFrO1xuICAgIHRyeSB7XG4gICAgICBpZiAoIVMuaXNUYW1lZChoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICBjb25zdCByYXcgPSAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gKGgubmFtZVRhZyB8fCBcIlwiKTtcbiAgICAgIGNvbnN0IG5hbWUgPSByYXcudHJpbSgpLnRvTG93ZXJDYXNlKCk7XG4gICAgICBpZiAobmFtZS5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJlID0gbmV3IFJlZ0V4cChgKF58W15hLXpcdTA0MzAtXHUwNDRGXHUwNDUxMC05XSkke2VzY2FwZVJlKG5hbWUpfSgkfFteYS16XHUwNDMwLVx1MDQ0Rlx1MDQ1MTAtOV0pYCwgXCJpXCIpO1xuICAgICAgaWYgKCFyZS50ZXN0KHRleHQpKSBjb250aW51ZTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jYWxsLCBub3cgKyAxMjAwMCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICBjYWxsZWQrKztcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQ0M1x1MDQ0MVx1MDQzQlx1MDQ0Qlx1MDQ0OFx1MDQzMFx1MDQzQihcdTA0MzApIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0MzggXHUwNDMxXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDQyIWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGlmIChjYWxsZWQgPiAwKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5pdENoYXRDYWxsKCk6IHZvaWQge1xuICBjb25zdCBoYW5kbGVyID0gKGV2OiBhbnkpID0+IHtcbiAgICBjb25zdCBzZW5kZXIgPSBldj8uc2VuZGVyO1xuICAgIGNvbnN0IG1zZyA9IFN0cmluZyhldj8ubWVzc2FnZSA/PyBcIlwiKTtcbiAgICAvLyBiZWZvcmVFdmVudHMgcnVuIHJlYWQtb25seSwgc28gdGhlIHdvcmsgaXMgbW92ZWQgdG8gdGhlIG5leHQgdGljay5cbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uQ2hhdENhbGwoc2VuZGVyLCBtc2cpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcImNoYXRDYWxsXCIsIGUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuICB0cnkge1xuICAgIGNvbnN0IGFmdGVyID0gKHdvcmxkIGFzIGFueSkuYWZ0ZXJFdmVudHM/LmNoYXRTZW5kO1xuICAgIGlmIChhZnRlciAmJiB0eXBlb2YgYWZ0ZXIuc3Vic2NyaWJlID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgIGFmdGVyLnN1YnNjcmliZShoYW5kbGVyKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYmVmb3JlID0gKHdvcmxkIGFzIGFueSkuYmVmb3JlRXZlbnRzPy5jaGF0U2VuZDtcbiAgICBpZiAoYmVmb3JlICYmIHR5cGVvZiBiZWZvcmUuc3Vic2NyaWJlID09PSBcImZ1bmN0aW9uXCIpIGJlZm9yZS5zdWJzY3JpYmUoaGFuZGxlcik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICAvLyBjaGF0IGV2ZW50cyBhcmUgbm90IGluIHRoZSBzdGFibGUgMi4wIHR5cGVzOyAvc2NyaXB0ZXZlbnQgaHM6Y2FsbCBzdGlsbCB3b3Jrc1xuICAgIGxvZ0Vycm9yKFwiaW5pdENoYXRDYWxsXCIsIGUpO1xuICB9XG59XG5cbmNvbnN0IEZPQUxfRkxZX1RBRyA9IFwiaHNfZm9hbF9mbHlcIjtcblxuZnVuY3Rpb24gc3RhcnRGb2FsVGFrZW9mZihoOiBhbnksIG1vbTogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBjb25zdCBtbCA9IG1vbS5sb2NhdGlvbjtcbiAgICBjb25zdCBkeCA9IG1sLnggLSBsb2MueDtcbiAgICBjb25zdCBkeiA9IG1sLnogLSBsb2MuejtcbiAgICBjb25zdCBsZW4gPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopIHx8IDE7XG4gICAgaC5hZGRUYWcoRk9BTF9GTFlfVEFHKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgaC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IChkeCAvIGxlbikgKiAwLjM1LCB5OiAwLjU1LCB6OiAoZHogLyBsZW4pICogMC4zNSB9KTtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMC45LCB6OiBsb2MueiB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuLy8gV2luZ2VkIGZvYWxzIGxlYXJuIHRvIGZseTogdGhleSBob3AgaW50byB0aGUgYWlyIHdoZW4gdGhlIG1vdGhlciBpcyBmbHlpbmdcbi8vIGF3YXkgYW5kIGdsaWRlIGFmdGVyIGhlciwgdGhlbiBsYW5kIHJpZ2h0IGJlaGluZCBoZXIuXG5leHBvcnQgZnVuY3Rpb24gdGlja0ZvYWxGbGlnaHQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW0ZPQUxfRkxZX1RBR10gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IG1vbUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoIW1vbUlkIHx8ICFTLmlzQmFieShoKSkge1xuICAgICAgICAgIGgucmVtb3ZlVGFnKEZPQUxfRkxZX1RBRyk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IG1vbTogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG1vbSA9IHdvcmxkLmdldEVudGl0eShtb21JZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIG1vbSA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIW1vbSB8fCAhbW9tLmRpbWVuc2lvbiB8fCBtb20uZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHtcbiAgICAgICAgICBoLnJlbW92ZVRhZyhGT0FMX0ZMWV9UQUcpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICAgIGNvbnN0IG1sID0gbW9tLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkMyA9IE1hdGguc3FydCgobWwueCAtIGxvYy54KSAqKiAyICsgKG1sLnkgLSBsb2MueSkgKiogMiArIChtbC56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZDMgPD0gMi42IHx8IGQzID4gMjYpIHtcbiAgICAgICAgICBoLnJlbW92ZVRhZyhGT0FMX0ZMWV9UQUcpO1xuICAgICAgICAgIGguY2xlYXJWZWxvY2l0eSgpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDIwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGNvbnN0IGR4ID0gbWwueCAtIGxvYy54O1xuICAgICAgICBjb25zdCBkeiA9IG1sLnogLSBsb2MuejtcbiAgICAgICAgY29uc3QgbGVuID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KSB8fCAxO1xuICAgICAgICBjb25zdCBsaWZ0ID0gbWwueSA+IGxvYy55ICsgMC41ID8gMC4yIDogLTAuMTtcbiAgICAgICAgY29uc3QgY3VyID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgICBoLmFwcGx5SW1wdWxzZSh7XG4gICAgICAgICAgeDogTWF0aC5tYXgoLTAuMywgTWF0aC5taW4oMC4zLCAoZHggLyBsZW4pICogMC4zIC0gY3VyLngpKSxcbiAgICAgICAgICB5OiBNYXRoLm1heCgtMC4zLCBNYXRoLm1pbigwLjMsIGxpZnQgLSBjdXIueSkpLFxuICAgICAgICAgIHo6IE1hdGgubWF4KC0wLjMsIE1hdGgubWluKDAuMywgKGR6IC8gbGVuKSAqIDAuMyAtIGN1ci56KSksXG4gICAgICAgIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyAtLS0tIENhY2hlZCBibG9jayBzZWFyY2ggLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgU2NhbkVudHJ5IHtcbiAgdDogbnVtYmVyO1xuICBxOiBzdHJpbmc7XG4gIHJlczogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG59XG5cbmNvbnN0IHNjYW5DYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCBTY2FuRW50cnk+KCk7XG5jb25zdCBTQ0FOX1RUTCA9IDYwMDA7XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWNoZWRGaW5kKFxuICBoOiBhbnksXG4gIGtpbmQ6IHN0cmluZyxcbiAgaWRzOiBzdHJpbmdbXSxcbiAgcmFkaXVzOiBudW1iZXIsXG4gIGR5TWluID0gLTIsXG4gIGR5TWF4ID0gMixcbik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkIHtcbiAgbGV0IGtleTogc3RyaW5nO1xuICBsZXQgcTogc3RyaW5nO1xuICBsZXQgbG9jOiBhbnk7XG4gIHRyeSB7XG4gICAgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBrZXkgPSBgJHtoLmlkfToke2tpbmR9YDtcbiAgICBxID0gYCR7TWF0aC5mbG9vcihsb2MueCAvIDQpfSwke01hdGguZmxvb3IobG9jLnkgLyA0KX0sJHtNYXRoLmZsb29yKGxvYy56IC8gNCl9YDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBoaXQgPSBzY2FuQ2FjaGUuZ2V0KGtleSk7XG4gIGlmIChoaXQgJiYgaGl0LnEgPT09IHEgJiYgbm93IC0gaGl0LnQgPCBTQ0FOX1RUTCkgcmV0dXJuIGhpdC5yZXM7XG4gIGlmIChzY2FuQ2FjaGUuc2l6ZSA+IDcwMCkgc2NhbkNhY2hlLmNsZWFyKCk7XG4gIGxldCBiZXN0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbiAgbGV0IGJlc3REID0gSW5maW5pdHk7XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBieCA9IE1hdGguZmxvb3IobG9jLngpO1xuICBjb25zdCBieSA9IE1hdGguZmxvb3IobG9jLnkpO1xuICBjb25zdCBieiA9IE1hdGguZmxvb3IobG9jLnopO1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBjb25zdCBkMiA9IGR4ICogZHggKyBkeiAqIGR6O1xuICAgICAgaWYgKGQyID49IGJlc3REKSBjb250aW51ZTtcbiAgICAgIGZvciAobGV0IGR5ID0gZHlNaW47IGR5IDw9IGR5TWF4OyBkeSsrKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSk7XG4gICAgICAgICAgaWYgKGIgJiYgaWRzLmluY2x1ZGVzKGIudHlwZUlkKSkge1xuICAgICAgICAgICAgYmVzdEQgPSBkMjtcbiAgICAgICAgICAgIGJlc3QgPSB7IHg6IGJ4ICsgZHggKyAwLjUsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogKyAwLjUgfTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gY2h1bmsgbm90IGxvYWRlZFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHNjYW5DYWNoZS5zZXQoa2V5LCB7IHQ6IG5vdywgcSwgcmVzOiBiZXN0IH0pO1xuICByZXR1cm4gYmVzdDtcbn1cblxuLy8gLS0tLSBNb3ZlbWVudCBoZWxwZXJzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gc3RlcFRvd2FyZChoOiBhbnksIHQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9LCBzcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBjb25zdCBkeCA9IHQueCAtIGxvYy54O1xuICAgIGNvbnN0IGR6ID0gdC56IC0gbG9jLno7XG4gICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgaWYgKGQgPCAwLjQpIHJldHVybjtcbiAgICBjb25zdCBzID0gTWF0aC5taW4oc3BlZWQsIGQpO1xuICAgIGxldCBkeSA9IDA7XG4gICAgaWYgKHQueSA+IGxvYy55ICsgMS4xKSBkeSA9IDAuNTtcbiAgICBlbHNlIGlmICh0LnkgPCBsb2MueSAtIDEuMSkgZHkgPSAtMC41O1xuICAgIGgudGVsZXBvcnQoeyB4OiBsb2MueCArIChkeCAvIGQpICogcywgeTogbG9jLnkgKyBkeSwgejogbG9jLnogKyAoZHogLyBkKSAqIHMgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc05pZ2h0Tm93KCk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHQgPSAod29ybGQgYXMgYW55KS5nZXRUaW1lT2ZEYXkgPyB3b3JsZC5nZXRUaW1lT2ZEYXkoKSA6IDA7XG4gICAgcmV0dXJuIHQgPiAxMzAwMCAmJiB0IDwgMjMwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFuaWMoaDogYW55LCBmcm9tOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGxldCBkeCA9IGxvYy54IC0gZnJvbS54O1xuICAgIGxldCBkeiA9IGxvYy56IC0gZnJvbS56O1xuICAgIGxldCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICBpZiAoZCA8IDAuMSkge1xuICAgICAgY29uc3QgYSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGR4ID0gTWF0aC5jb3MoYSk7XG4gICAgICBkeiA9IE1hdGguc2luKGEpO1xuICAgICAgZCA9IDE7XG4gICAgfVxuICAgIGguYXBwbHlJbXB1bHNlKHsgeDogKGR4IC8gZCkgKiAwLjU1LCB5OiAwLjIyLCB6OiAoZHogLyBkKSAqIDAuNTUgfSk7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA2MCwgeyBhbXBsaWZpZXI6IDIsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIGguYWRkVGFnKFwiaHNfZmxlZVwiKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcInBhbmljXCIsIGUpO1xuICB9XG59XG5cbi8vIC0tLS0gT3duZXIgcmVjb2duaXRpb24gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IG93bmVyU2VlbiA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBzdHJhbmdlcldhcm4gPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gc3RyYW5nZXJXYXJuVGljayhob3JzZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgbGFzdCA9IHN0cmFuZ2VyV2Fybi5nZXQoaG9yc2VJZCkgPz8gMDtcbiAgaWYgKG5vdyAtIGxhc3QgPCA0MDAwKSByZXR1cm4gZmFsc2U7XG4gIHN0cmFuZ2VyV2Fybi5zZXQoaG9yc2VJZCwgbm93KTtcbiAgaWYgKHN0cmFuZ2VyV2Fybi5zaXplID4gNDAwKSBzdHJhbmdlcldhcm4uY2xlYXIoKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbi8vIC0tLS0gTWFpbiBiZWhhdmlvdXIgdGljayAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIGJlaGF2aW9yT2YoaDogYW55LCBwOiBhbnksIGRpbTogYW55LCB3ZWF0aGVyOiBXZWF0aGVyLCBuaWdodDogYm9vbGVhbik6IHZvaWQge1xuICBpZiAoaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgY29uc3QgdGFtZWQgPSBTLmlzVGFtZWQoaCk7XG4gIGNvbnN0IHJpZGRlbiA9IFMuaXNSaWRkZW4oaCk7XG4gIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGNvbnN0IGJhYnkgPSBTLmlzQmFieShoKTtcblxuICAvLyBGb2FsIGZvbGxvd3MgaXRzIG1vdGhlci4gV2luZ2VkIGZvYWxzIGFsc28gaG9wIGFuZCBnbGlkZSBhZnRlciBoZXIuXG4gIGlmIChiYWJ5KSB7XG4gICAgY29uc3QgbW9tSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKG1vbUlkICYmICFyaWRkZW4pIHtcbiAgICAgIGxldCBtb206IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG1vbSA9IHdvcmxkLmdldEVudGl0eShtb21JZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgbW9tID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKG1vbSAmJiBtb20uZGltZW5zaW9uICYmIG1vbS5kaW1lbnNpb24uaWQgPT09IGRpbS5pZCkge1xuICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBtbCA9IG1vbS5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgobWwueCAtIGxvYy54KSAqKiAyICsgKG1sLnogLSBsb2MueikgKiogMik7XG4gICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcImdsaWRlXCIgJiYgIWguaGFzVGFnKEZPQUxfRkxZX1RBRykpIHtcbiAgICAgICAgICBjb25zdCBtb21GbGllcyA9IG1vbS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWU7XG4gICAgICAgICAgaWYgKGQgPiAzICYmIGQgPCAyNCAmJiAobW9tRmxpZXMgfHwgTWF0aC5yYW5kb20oKSA8IDAuMikpIHtcbiAgICAgICAgICAgIHN0YXJ0Rm9hbFRha2VvZmYoaCwgbW9tKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGQgPiAzLjIgJiYgZCA8IDI4KSB7XG4gICAgICAgICAgICBzdGVwVG93YXJkKGgsIG1sLCAwLjY1KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoZCA+IDMuMiAmJiBkIDwgMjgpIHtcbiAgICAgICAgICBzdGVwVG93YXJkKGgsIG1sLCAwLjY1KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAobmlnaHQgJiYgZCA8IDQpIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNjAsIHsgYW1wbGlmaWVyOiA1LCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gVGhyZWF0IHNjYW46IGhvc3RpbGUgbW9icyBuZWFyIHRoZSBob3JzZS5cbiAgbGV0IHRocmVhdDogYW55O1xuICBpZiAoIXJpZGRlbikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBtb2JzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wibW9uc3RlclwiXSB9KTtcbiAgICAgIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBtIG9mIG1vYnMpIHtcbiAgICAgICAgaWYgKCFTLkhPU1RJTEVfVFlQRVMuaGFzKG0udHlwZUlkKSkgY29udGludWU7XG4gICAgICAgIGlmIChtLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6d29sZlwiICYmIHRhbWVkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZHggPSBtLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgIGNvbnN0IGR6ID0gbS5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICBjb25zdCBkMiA9IGR4ICogZHggKyBkeiAqIGR6O1xuICAgICAgICBpZiAoZDIgPCBiZXN0RCkge1xuICAgICAgICAgIGJlc3REID0gZDI7XG4gICAgICAgICAgdGhyZWF0ID0gbTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICB9XG4gIH1cblxuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKS5pZDtcbiAgaWYgKHRocmVhdCkge1xuICAgIGNvbnN0IHB1ZyA9IHRyYWl0ID09PSBcInNoeVwiO1xuICAgIGNvbnN0IHN0b3JtID0gd2VhdGhlciA9PT0gXCJ0aHVuZGVyXCIgJiYgdHJhaXQgIT09IFwiYnJhdmVcIiAmJiB0cmFpdCAhPT0gXCJjYWxtXCI7XG4gICAgaWYgKChwdWcgfHwgKCF0YW1lZCAmJiBzdG9ybSkpICYmIE1hdGgucmFuZG9tKCkgPCAwLjc1KSB7XG4gICAgICBwYW5pYyhoLCB0aHJlYXQubG9jYXRpb24pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAocmVzdCA+IDApIHtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gVGFtZWQgaG9yc2VzIHJlY29nbmlzZSB0aGUgb3duZXIgd2hlbiB0aGUgb3duZXIgY29tZXMgY2xvc2UgYWdhaW4uXG4gIGlmICh0YW1lZCkge1xuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGlmIChvd25lcklkKSB7XG4gICAgICBsZXQgb3duZXI6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG93bmVyID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG93bmVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKG93bmVyICYmIG93bmVyLmRpbWVuc2lvbiAmJiBvd25lci5kaW1lbnNpb24uaWQgPT09IGRpbS5pZCkge1xuICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChvd25lci5sb2NhdGlvbi54IC0gbG9jLngpICoqIDIgKyAob3duZXIubG9jYXRpb24ueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgICAgaWYgKGQgPCA2KSB7XG4gICAgICAgICAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgICAgICAgICBjb25zdCBwcmV2ID0gb3duZXJTZWVuLmdldChoLmlkKTtcbiAgICAgICAgICBvd25lclNlZW4uc2V0KGguaWQsIG5vdyk7XG4gICAgICAgICAgaWYgKG93bmVyU2Vlbi5zaXplID4gNDAwKSBvd25lclNlZW4uY2xlYXIoKTtcbiAgICAgICAgICBpZiAocHJldiAhPT0gdW5kZWZpbmVkICYmIG5vdyAtIHByZXYgPiAxNTAwMCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgb3duZXIub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDNcdTA0MzdcdTA0M0RcdTA0MzBcdTA0M0IoXHUwNDMwKSBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYhYCk7XG4gICAgICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS40LCB6OiBsb2MueiB9KTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBpZiAocmlkZGVuKSByZXR1cm47XG5cbiAgLy8gQ2FsbGVkIGJ5IG5hbWU6IHJ1biB0byB0aGUgb3duZXIgZm9yIGEgc2hvcnQgdGltZS5cbiAgY29uc3QgY2FsbFVudGlsID0gUy5nZXROdW0oaCwgUy5LLmNhbGwsIDApO1xuICBpZiAoY2FsbFVudGlsID4gRGF0ZS5ub3coKSkge1xuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBsZXQgY2FsbGVyOiBhbnk7XG4gICAgdHJ5IHtcbiAgICAgIGNhbGxlciA9IG93bmVySWQgPyB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCkgOiB1bmRlZmluZWQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjYWxsZXIgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmIChjYWxsZXIgJiYgY2FsbGVyLmRpbWVuc2lvbiAmJiBjYWxsZXIuZGltZW5zaW9uLmlkID09PSBkaW0uaWQpIHtcbiAgICAgIGNvbnN0IGR4ID0gY2FsbGVyLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICBjb25zdCBkeiA9IGNhbGxlci5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICBpZiAoZCA+IDIuMiAmJiBkIDwgNDgpIHtcbiAgICAgICAgc3RlcFRvd2FyZChoLCBjYWxsZXIubG9jYXRpb24sIDAuODUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jYWxsLCAwKTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoY2FsbFVudGlsID4gMCkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jYWxsLCAwKTtcbiAgfVxuXG4gIC8vIFRodW5kZXI6IGhvcnNlcyBoaWRlIHVuZGVyIGEgdHJlZS5cbiAgaWYgKHdlYXRoZXIgPT09IFwidGh1bmRlclwiICYmIHRyYWl0ICE9PSBcImJyYXZlXCIgJiYgcmVzdCA9PT0gMCAmJiAhcmlkZGVuKSB7XG4gICAgY29uc3QgdHJlZSA9IGNhY2hlZEZpbmQoaCwgXCJ0cmVlXCIsIExFQUZfQkxPQ0tTLCA4LCAzLCAxMCk7XG4gICAgaWYgKHRyZWUpIHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBkMiA9IE1hdGguc3FydCgodHJlZS54IC0gbG9jLngpICoqIDIgKyAodHJlZS56IC0gbG9jLnopICoqIDIpO1xuICAgICAgaWYgKGQyID4gMS44KSB7XG4gICAgICAgIHN0ZXBUb3dhcmQoaCwgeyB4OiB0cmVlLngsIHk6IGxvYy55LCB6OiB0cmVlLnogfSwgMC44KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIFVudGFtZWQgaGVyZCBtZW1iZXJzIGZvbGxvdyB0aGUgbGVhZGVyLlxuICBpZiAoIXRhbWVkICYmIHJlc3QgPT09IDApIHtcbiAgICBjb25zdCBsZWFkZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKGxlYWRlcklkKSB7XG4gICAgICBsZXQgbGVhZGVyOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBsZWFkZXIgPSB3b3JsZC5nZXRFbnRpdHkobGVhZGVySWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxlYWRlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmIChsZWFkZXIgJiYgbGVhZGVyLmRpbWVuc2lvbiAmJiBsZWFkZXIuZGltZW5zaW9uLmlkID09PSBkaW0uaWQpIHtcbiAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgbGwgPSBsZWFkZXIubG9jYXRpb247XG4gICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxsLnggLSBsb2MueCkgKiogMiArIChsbC56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZCA+IDQgJiYgZCA8IDI2KSBzdGVwVG93YXJkKGgsIGxsLCAwLjU1KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBSZXN0IGJ5IGRheSBhbmQgc2xlZXAgYXQgbmlnaHQuXG4gIGlmIChyZXN0ID09PSAwKSB7XG4gICAgY29uc3QgaWRsZSA9IFMuc3BlZWRIb3Jpem9udGFsKGgpIDwgMC4wNjtcbiAgICBjb25zdCBvd25lckNsb3NlID0gdGFtZWQgJiYgISEoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpICYmICgoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nKTtcbiAgICAgICAgaWYgKCFvIHx8ICFvLmRpbWVuc2lvbiB8fCBvLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHJldHVybiBNYXRoLnNxcnQoKG8ubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueCkgKiogMiArIChvLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLnopICoqIDIpIDwgNztcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoaWRsZSAmJiAhdGhyZWF0ICYmIG1vZGUgIT09IFwiZm9sbG93XCIgJiYgIW93bmVyQ2xvc2UgJiYgd2VhdGhlciA9PT0gXCJjbGVhclwiKSB7XG4gICAgICBpZiAobmlnaHQgJiYgTWF0aC5yYW5kb20oKSA8IDAuMzUpIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDIpO1xuICAgICAgfSBlbHNlIGlmICghbmlnaHQgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDYpIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBjb25zdCB3YWtlID0gKG5pZ2h0ICYmIHJlc3QgPT09IDEpIHx8ICghbmlnaHQgJiYgcmVzdCA9PT0gMikgfHwgd2VhdGhlciAhPT0gXCJjbGVhclwiO1xuICAgIGlmICh3YWtlKSB7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDgwLCB7IGFtcGxpZmllcjogcmVzdCA9PT0gMiA/IDYgOiAzLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cbiAgaWYgKHJlc3QgPiAwKSByZXR1cm47XG5cbiAgLy8gU2VlayB3YXRlciB3aGVuIHRoaXJzdHkuXG4gIGNvbnN0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gIGlmICh0aGlyc3QgPCA0NSkge1xuICAgIGNvbnN0IHdhdGVyID0gY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCA4KTtcbiAgICBpZiAod2F0ZXIpIHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KCh3YXRlci54IC0gbG9jLngpICoqIDIgKyAod2F0ZXIueiAtIGxvYy56KSAqKiAyKTtcbiAgICAgIGlmIChkID4gMi4yKSBzdGVwVG93YXJkKGgsIHdhdGVyLCAwLjYpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICAvLyBTZWVrIGZvb2Qgd2hlbiBodXJ0IG9yIGh1bmdyeS5cbiAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gICAgY29uc3QgaHVuZ3J5ID0gaHAuY3VyIDwgaHAubWF4ICogMC43NSB8fCBNYXRoLnJhbmRvbSgpIDwgMC4wNTtcbiAgICBpZiAoaHVuZ3J5KSB7XG4gICAgICBjb25zdCB0cm91Z2ggPSBjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCA4KTtcbiAgICAgIGNvbnN0IHRhcmdldCA9XG4gICAgICAgIHRyb3VnaCA/PyBjYWNoZWRGaW5kKGgsIFwiZ3Jhc3NcIiwgW1wibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIsIFwibWluZWNyYWZ0OmdyYXNzXCIsIFwibWluZWNyYWZ0OnRhbGxfZ3Jhc3NcIiwgXCJtaW5lY3JhZnQ6ZmVyblwiXSwgNiwgLTEsIDApO1xuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KCh0YXJnZXQueCAtIGxvYy54KSAqKiAyICsgKHRhcmdldC56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZCA+IDEuOCkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNTUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja0JlaGF2aW9yKCk6IHZvaWQge1xuICBjb25zdCBuaWdodCA9IGlzTmlnaHROb3coKTtcbiAgY29uc3QgcGxheWVycyA9IHdvcmxkLmdldEFsbFBsYXllcnMoKTtcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBmb3IgKGNvbnN0IHAgb2YgcGxheWVycykge1xuICAgIGxldCBkaW06IGFueTtcbiAgICB0cnkge1xuICAgICAgZGltID0gcC5kaW1lbnNpb247XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgY29uc3Qgd2VhdGhlciA9IHdlYXRoZXJPZihkaW0pO1xuICAgIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMzIsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICBpZiAoc2Vlbi5oYXMoaC5pZCkpIGNvbnRpbnVlO1xuICAgICAgc2Vlbi5hZGQoaC5pZCk7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBSYWluIG1ha2VzIHRoZSBjb2F0IHdldDsgY2xlYXIgd2VhdGhlciBkcmllcyBpdC5cbiAgICAgICAgY29uc3Qgd2V0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgPT09IHRydWU7XG4gICAgICAgIGlmICh3ZWF0aGVyID09PSBcImNsZWFyXCIgJiYgd2V0KSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2V0LCBmYWxzZSk7XG4gICAgICAgIGVsc2UgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhd2V0KSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2V0LCB0cnVlKTtcbiAgICAgICAgLy8gV2ludGVyOiBzbm93IGFuZCBpY2Ugc2xvdyBob3JzZXMgZG93biAod2ludGVyIGhvcnNlc2hvZXMgaGVscCkuXG4gICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgIGlmICgoIWJyIHx8IGJyLnBlcmsgIT09IFwiZmlyZVwiKSAmJiAhaGFzV2ludGVyc2hvZShoKSAmJiBpc1dpbnRlckF0KGgpKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyBSYWluIGFuZCB0aHVuZGVyIGNhbiBnaXZlIGFuIGFkdWx0IGhvcnNlIGEgY29sZC5cbiAgICAgICAgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhUy5pc0JhYnkoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpICYmICFpc0NvbGQoaCkpIHtcbiAgICAgICAgICBpZiAoKCFiciB8fCBici5wZXJrICE9PSBcImZpcmVcIikgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDA2KSBjYXRjaENvbGQoaCk7XG4gICAgICAgIH1cbiAgICAgICAgYmVoYXZpb3JPZihoLCBwLCBkaW0sIHdlYXRoZXIsIG5pZ2h0KTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJiZWhhdmlvclwiLCBlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgcXVlc3RFdmVudCwgdGlja1F1ZXN0cyB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgdGlja1N0cnVjdHVyZXMgfSBmcm9tIFwiLi9zdHJ1Y3R1cmVzXCI7XG5pbXBvcnQgeyB0aWNrQ3JvcHMgfSBmcm9tIFwiLi93b3JsZFwiO1xuaW1wb3J0IHsgc3luY0hvcnNlVmlzdWFscyB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgcmVjb3JkUmlkZSwgcmVjb3JkVGFtZWRCcmVlZCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IsIHNhZmVUaWNrIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHtcbiAgY2FjaGVkRmluZCxcbiAgY3VyZUNvbGQsXG4gIGhhc1dpbnRlcnNob2UsXG4gIGluaXRDaGF0Q2FsbCxcbiAgaW5pdFdlYXRoZXIsXG4gIGlzQ29sZCxcbiAgaXNXaW50ZXJBdCxcbiAgcGFuaWMsXG4gIHRpY2tCZWhhdmlvcixcbiAgdGlja0ZvYWxGbGlnaHQsXG4gIHdlYXRoZXJPZixcbiAgc3RyYW5nZXJXYXJuVGljayxcbiAgV0FSTV9CTE9DS1MsXG59IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5pbXBvcnQgeyB0aWNrRmxpZ2h0IH0gZnJvbSBcIi4vZmxpZ2h0XCI7XG5cbmNvbnN0IEdBSVRfRFJBSU4gPSBbMCwgMC41LCAwLjksIDEuNV07XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gbmVhcmJ5SG9yc2VzKGRpbTogYW55LCBsb2M6IGFueSwgZGlzdDogbnVtYmVyKTogYW55W10ge1xuICB0cnkge1xuICAgIHJldHVybiBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogZGlzdCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gaXNOaWdodCgpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gKHdvcmxkIGFzIGFueSkuZ2V0VGltZU9mRGF5ID8gd29ybGQuZ2V0VGltZU9mRGF5KCkgOiAwO1xuICAgIHJldHVybiB0ID4gMTMwMDAgJiYgdCA8IDIzMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDE0OyBkeSA+PSAtMTQ7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpsYXZhXCIpIHJldHVybiBNYXRoLmZsb29yKHkgKyBkeSkgKyAxO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGFwcGx5SG9yc2VFZmZlY3RzKGg6IGFueSwgZ2FpdDogbnVtYmVyLCBzdGFtaW5hOiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChzdGFtaW5hIDw9IDAgfHwgZ2FpdCA8PSAwKSB7XG4gICAgaWYgKHN0YW1pbmEgPD0gMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgYW1wID0gTWF0aC5taW4oMywgZ2FpdCAtIDEgKyAoc2hvZSAmJiBzaG9lLmFtcCA+PSAyID8gMSA6IDApKTtcbiAgdHJ5IHtcbiAgICBoLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogYW1wLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdHJlYWRQZXJrcyhoOiBhbnksIHJpZGVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKCFicikgcmV0dXJuO1xuICBjb25zdCBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgdHJ5IHtcbiAgICBzd2l0Y2ggKGJyLnBlcmspIHtcbiAgICAgIGNhc2UgXCJoZWFsX3JpZGVyXCI6XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwicmVnZW5lcmF0aW9uXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZ2xpZGVcIjpcbiAgICAgICAgaWYgKHJpZGVyKSB7XG4gICAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgaWYgKFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4yKSByaWRlci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJmaXJlXCI6IHtcbiAgICAgICAgaWYgKHJpZGVyKSByaWRlci5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjIpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIGxvYyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYmVsb3cgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54KSwgeTogTWF0aC5mbG9vcihsb2MueSAtIDAuNSksIHo6IE1hdGguZmxvb3IobG9jLnopIH0pO1xuICAgICAgICAgIGlmIChiZWxvdyAmJiAoYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpsYXZhXCIgfHwgYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpmbG93aW5nX2xhdmFcIikpIHtcbiAgICAgICAgICAgIGNvbnN0IHYgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogbG9jLnggKyB2LnggKiAwLjA1LCB5OiBsb2MueSArIDAuMTIsIHo6IGxvYy56ICsgdi56ICogMC4wNSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcIm5pZ2h0XCI6XG4gICAgICAgIGlmIChpc05pZ2h0KCkpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcInNoaW1tZXJcIjpcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjEpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBhcHBseVNhZGRsZUFuZExhbXAoaDogYW55LCByaWRlcjogYW55LCBicjogYW55KTogdm9pZCB7XG4gIGlmIChiciAmJiBici5teXRoaWNhbCkgcXVlc3RFdmVudChyaWRlciwgXCJteXRoaWNcIik7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgY29uc3Qgc2FkZGxlSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZDtcbiAgICBpZiAoc2FkZGxlSWQgPT09IFwiaHM6c2FkZGxlX3JhY2VcIikge1xuICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9IGVsc2UgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9iYXR0bGVcIikge1xuICAgICAgcmlkZXIuYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZSkge1xuICAgIGNvbnN0IG5pZ2h0ID0gaXNOaWdodCgpO1xuICAgIGlmIChuaWdodCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwibmlnaHRfdmlzaW9uXCIsIDgwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjksIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1JpZGVycygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgIGxldCBnYWl0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMywgTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpKSk7XG4gICAgbGV0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gICAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCkuaWQ7XG4gICAgY29uc3QgbW92aW5nID0gUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjA4O1xuICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgaWYgKG1vdmluZyAmJiBnYWl0ID4gMCkge1xuICAgICAgbGV0IGRyYWluID0gR0FJVF9EUkFJTltnYWl0XTtcbiAgICAgIGlmICh0cmFpdCA9PT0gXCJmYXN0XCIpIGRyYWluICo9IDEuMjtcbiAgICAgIGlmICh0cmFpdCA9PT0gXCJjYWxtXCIpIGRyYWluICo9IDAuOTtcbiAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcInRvbHRcIiAmJiBnYWl0ID09PSAxKSBkcmFpbiAqPSAwLjY7XG4gICAgICBzdCAtPSBkcmFpbjtcbiAgICB9IGVsc2Uge1xuICAgICAgbGV0IHJlZ2VuID0gMS42ICogKGJyICYmIGJyLnBlcmsgPT09IFwibW91bnRhaW5cIiA/IDEuMiA6IDEpO1xuICAgICAgaWYgKHdlYXRoZXJPZihoLmRpbWVuc2lvbikgIT09IFwiY2xlYXJcIikgcmVnZW4gKj0gMC42NTtcbiAgICAgIC8vIEEgc2ljayBob3JzZSByZXN0cyB3b3JzZTogc3RhbWluYSBjb21lcyBiYWNrIHNsb3dlci5cbiAgICAgIGlmIChpc0NvbGQoaCkpIHJlZ2VuICo9IDAuNTtcbiAgICAgIHN0ICs9IHJlZ2VuO1xuICAgIH1cbiAgICBzdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgc3QpKTtcbiAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgc3QpO1xuICAgIGlmIChzdCA8PSAwKSBnYWl0ID0gMDtcbiAgICBhcHBseUhvcnNlRWZmZWN0cyhoLCBnYWl0LCBzdCk7XG4gICAgLy8gV2ludGVyIHNub3cgYW5kIGljZSBtYWtlIGEgaG9yc2Ugc2xvd2VyOyB3aW50ZXIgaG9yc2VzaG9lcyBoZWxwLlxuICAgIGlmICghaGFzV2ludGVyc2hvZShoKSAmJiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZmlyZVwiKSAmJiBpc1dpbnRlckF0KGgpKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHRyZWFkUGVya3MoaCwgcCk7XG4gICAgYXBwbHlTYWRkbGVBbmRMYW1wKGgsIHAsIGJyKTtcbiAgICAvLyBUYW1lZCBob3JzZXMgb2JleSBvbmx5IHRoZWlyIG93bmVyOyBhIHN0cmFuZ2VyIGdldHMgbm8gcmVhbCBzcGVlZC5cbiAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKFMuaXNUYW1lZChoKSAmJiBvd25lcklkICYmIG93bmVySWQgIT09IHAuaWQpIHtcbiAgICAgIGlmIChzdHJhbmdlcldhcm5UaWNrKGguaWQpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQ3XHUwNDQzXHUwNDM2XHUwNDNFXHUwNDMzXHUwNDNFOiBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzNFx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzhcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAuYCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDIwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChTLmlzVGFtZWQoaCkgJiYgb3duZXJJZCA9PT0gcC5pZCAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHJlY29yZFJpZGUocCwgYnIpO1xuICAgIHJlY29yZFRhbWVkQnJlZWQocCwgYnI/LmlkKTtcbiAgICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICAgIC8vIEFybW9yIGVuY2hhbnRtZW50cyBoZWxwIHRoZSByaWRlci5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgbGlzdCA9IHJhdyA/IEpTT04ucGFyc2UocmF3KSA6IFtdO1xuICAgICAgaWYgKEFycmF5LmlzQXJyYXkobGlzdCkpIHtcbiAgICAgICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgICAgICBpZiAoZS5pZCA9PT0gXCJwcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJwcm9qZWN0aWxlX3Byb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcImJsYXN0X3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDQwLCB7IGFtcGxpZmllcjogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgTnVtYmVyKGUubHZsKSAtIDEpKSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZpcmVfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmZWF0aGVyX2ZhbGxpbmdcIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMEUgJHtTLkdBSVRfTkFNRVNbZ2FpdF19ICBcdTAwQTdmJHtTLmJhcihzdCwgMTAwLCA4KX0gXHUwMEE3N1x1MDQxMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q2ApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tMYXNzbygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgY29uc3QgcGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IHAgPSBwaWQgPyB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocGwpID0+IHBsLmlkID09PSBwaWQpIDogdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIHAubG9jYXRpb24ueDtcbiAgICAgICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBwLmxvY2F0aW9uLno7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICBpZiAoZGlzdCA+IDIyKSB7XG4gICAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkaXN0ID4gMi4yKSB7XG4gICAgICAgICAgZS50ZWxlcG9ydCh7IHg6IHAubG9jYXRpb24ueCArIChkeCAvIGRpc3QpICogMS44LCB5OiBwLmxvY2F0aW9uLnksIHo6IHAubG9jYXRpb24ueiArIChkeiAvIGRpc3QpICogMS44IH0pO1xuICAgICAgICAgIGUuY2xlYXJWZWxvY2l0eSgpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tEb3duZWQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfZG93bmVkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgY29uc3QgdW50aWwgPSBTLmdldE51bShoLCBTLksuZG93bmVkLCAwKTtcbiAgICAgIGlmIChEYXRlLm5vdygpID4gdW50aWwpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19kb3duZWRcIik7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQpID09PSB0cnVlKSB7XG4gICAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgICBjb25zdCBvcmlnID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgemggPSBkaW0uc3Bhd25FbnRpdHkoXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsIGxvYyk7XG4gICAgICAgICAgICBpZiAob3JpZykgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnLCBvcmlnKTtcbiAgICAgICAgICAgIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgZmFsc2UpO1xuICAgICAgICAgICAgUy5zZXROdW0oemgsIFMuSy50cnVzdCwgdHJ1c3QpO1xuICAgICAgICAgICAgaWYgKG5hbWVUYWcpIHpoLm5hbWVUYWcgPSBuYW1lVGFnO1xuICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgICAgIGRpbS5wbGF5U291bmQoXCJtb2Iuem9tYmllLmluZmVjdFwiLCBsb2MpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgY29uc3QgbGVmdCA9IE1hdGguY2VpbCgodW50aWwgLSBEYXRlLm5vdygpKSAvIDEwMDApO1xuICAgICAgICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgICAgICAgaWYgKHAuZGltZW5zaW9uLmlkICE9PSBoLmRpbWVuc2lvbi5pZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZHggPSBwLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSBwLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMTAwKSBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MkI1MCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke2xlZnR9IFx1MDQ0MS4gXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4IWApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tab21iaWVzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgbGV0IG1vYnM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIG1vYnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wibW9uc3RlclwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBsZXQgaGFuZGxlZCA9IDA7XG4gICAgZm9yIChjb25zdCB6IG9mIG1vYnMpIHtcbiAgICAgIGlmICghUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoei50eXBlSWQpKSBjb250aW51ZTtcbiAgICAgIGlmIChoYW5kbGVkKysgPj0gOCkgYnJlYWs7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNDUpIGNvbnRpbnVlO1xuICAgICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB6LmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOSwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFwcGx5RGFtYWdlKDIsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiB6IH0pO1xuICAgICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJmaXJlXCIpIGNvbnRpbnVlO1xuICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzY2FuQmxvY2soZGltOiBhbnksIGxvYzogYW55LCBpZHM6IHN0cmluZ1tdLCByYWRpdXM6IG51bWJlcik6IGJvb2xlYW4ge1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBmb3IgKGxldCBkeSA9IDA7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCArIGR4KSwgeTogTWF0aC5mbG9vcihsb2MueSArIGR5KSwgejogTWF0aC5mbG9vcihsb2MueiArIGR6KSB9KTtcbiAgICAgICAgICBpZiAoYiAmJiBpZHMuaW5jbHVkZXMoYi50eXBlSWQpKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiB0aWNrQ2FyZSgpOiB2b2lkIHtcbiAgY29uc3QgZG9uZSA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgaG9yc2VzID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgMzYpO1xuICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgIGlmIChTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICAvLyBQcm9jZXNzIGV2ZXJ5IGhvcnNlIG9uY2UsIGV2ZW4gd2hlbiBzZXZlcmFsIHBsYXllcnMgc3RhbmQgbmVhcmJ5LlxuICAgICAgaWYgKGRvbmUuaGFzKGguaWQpKSBjb250aW51ZTtcbiAgICAgIGRvbmUuYWRkKGguaWQpO1xuICAgICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICAgIHN5bmNIb3JzZVZpc3VhbHMoaCk7XG4gICAgICAvLyB2MS43OiBjb2xkIGlzIGN1cmVkIGJ5IGEgd2FybSBzdGFibGUgKHN0YWxsIG9yIGNhbXBmaXJlKSBvciBieSBoZXJicy5cbiAgICAgIGlmIChpc0NvbGQoaCkpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBpZiAoY2FjaGVkRmluZChoLCBcIndhcm1cIiwgV0FSTV9CTE9DS1MsIDQpKSB7XG4gICAgICAgICAgY29uc3QgdyA9IFMuZ2V0TnVtKGgsIFMuSy53YXJtLCAwKSArIDE7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLndhcm0sIHcpO1xuICAgICAgICAgIGlmICh3ID49IDMpIGN1cmVDb2xkKGgsIFwid2FybVwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChTLmdldE51bShoLCBTLksud2FybSwgMCkgPiAwKSB7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLndhcm0sIDApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKFMuZ2V0TnVtKGgsIFMuSy53YXJtLCAwKSAhPT0gMCkge1xuICAgICAgICBTLnNldE51bShoLCBTLksud2FybSwgMCk7XG4gICAgICB9XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgLy8gRW5jaGFudGVkIGhvcnNlIGFybW9yIGdpdmVzIHRoZSBob3JzZSBhIHNtYWxsIGJsZXNzaW5nLlxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmF3RW5jaCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgY29uc3QgZW5jaExpc3QgPSByYXdFbmNoID8gSlNPTi5wYXJzZShyYXdFbmNoKSA6IFtdO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShlbmNoTGlzdCkpIHtcbiAgICAgICAgICBmb3IgKGNvbnN0IGUgb2YgZW5jaExpc3QpIHtcbiAgICAgICAgICAgIGlmIChlLmlkID09PSBcInByb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcInByb2plY3RpbGVfcHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwiYmxhc3RfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCAxMjAsIHsgYW1wbGlmaWVyOiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBOdW1iZXIoZS5sdmwpIC0gMSkpLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmaXJlX3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmZWF0aGVyX2ZhbGxpbmdcIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIC8vIEhvbWUgc3RhYmxlOiBhIGhvcnNlIHdpdGggYSBob21lIHJldHVybnMgdG8gaXRzIGZlZWQgdHJvdWdoLlxuICAgICAgY29uc3QgaG9tZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoaG9tZSAmJiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICAgIGNvbnN0IGhwID0gaG9tZS5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgIGlmIChocC5sZW5ndGggPT09IDMgJiYgaHAuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgY29uc3QgZHggPSBocFswXSArIDAuNSAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IGhwWzJdICsgMC41IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgIGlmIChkID4gOSkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMS4yLCB5OiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMS4yIH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gdGhpcnN0IChjYWNoZWQgYmxvY2sgc2VhcmNoKVxuICAgICAgbGV0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gICAgICBjb25zdCBuZWFyV2F0ZXIgPSAhIWNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgMyk7XG4gICAgICBpZiAobmVhcldhdGVyKSB0aGlyc3QgPSBNYXRoLm1pbigxMDAsIHRoaXJzdCArIDI1KTtcbiAgICAgIGVsc2UgdGhpcnN0ID0gTWF0aC5tYXgoMCwgdGhpcnN0IC0gMik7XG4gICAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCB0aGlyc3QpO1xuICAgICAgaWYgKHRoaXJzdCA8IDIwKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gdHJvdWdoc1xuICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDMpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgICAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyAyKSk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyAxMCkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJzYWx0XCIsIFtcImhzOnNhbHRfbGlja1wiXSwgNCkpIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyA4KSk7XG4gICAgICB9XG4gICAgICAvLyB0ZXRoZXIgdG8gaGl0Y2hpbmcgcG9zdFxuICAgICAgY29uc3QgdGV0aGVyID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHRldGhlcikge1xuICAgICAgICBpZiAoUy5pc1JpZGRlbihoKSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgcGFydHMgPSB0ZXRoZXIuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgICAgICAgIGlmIChwYXJ0cy5sZW5ndGggPT09IDMgJiYgcGFydHMuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgICBjb25zdCBkeCA9IGgubG9jYXRpb24ueCAtIHBhcnRzWzBdO1xuICAgICAgICAgICAgY29uc3QgZHogPSBoLmxvY2F0aW9uLnogLSBwYXJ0c1syXTtcbiAgICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgICAgaWYgKGQgPiA2KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IHBhcnRzWzBdICsgKGR4IC8gZCkgKiAzLCB5OiBwYXJ0c1sxXSwgejogcGFydHNbMl0gKyAoZHogLyBkKSAqIDMgfSk7XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBGb2xsb3cgbW9kZSBpcyBoYW5kbGVkIGJ5IHRpY2tGb2xsb3cgKHRhZyBoc19mb2xsb3cpLCBvbmNlIHBlciBob3JzZS5cbiAgICAgIGlmICghYnIpIGNvbnRpbnVlO1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrQ2FydHMoKTogdm9pZCB7XG4gIC8vIEhvcnNlcyB0aGF0IHB1bGwgYSBjYXJ0IGFyZSB0YWdnZWQgaHNfcHVsbGluZywgc28gb25lIGxvb2t1cCBwZXJcbiAgLy8gZGltZW5zaW9uIHJlcGxhY2VzIHRoZSBvbGQgcGVyLXBsYXllciByYWRpdXMgc2NhbiBldmVyeSAyIHRpY2tzLlxuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgcHVsbGluZzogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgcHVsbGluZyA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX3B1bGxpbmdcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIHB1bGxpbmcpIHtcbiAgICAgIGNvbnN0IHB1bGxJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIXB1bGxJZCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgbGV0IGNhcnQ6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNhcnQgPSB3b3JsZC5nZXRFbnRpdHkocHVsbElkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBjYXJ0ID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFjYXJ0IHx8IGNhcnQuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19wdWxsaW5nXCIpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiLCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgICBjb25zdCBieCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAyLjY7XG4gICAgICAgIGNvbnN0IGJ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDIuNjtcbiAgICAgICAgY2FydC50ZWxlcG9ydCh7IHg6IGJ4LCB5OiBoLmxvY2F0aW9uLnksIHo6IGJ6IH0sIHsgcm90YXRpb246IHsgeDogMCwgeTogaC5nZXRSb3RhdGlvbigpLnkgfSB9KTtcbiAgICAgICAgaWYgKGNhcnQudHlwZUlkID09PSBcImhzOnBsb3dcIiAmJiBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMSkge1xuICAgICAgICAgIGZvciAobGV0IGsgPSAxOyBrIDw9IDI7IGsrKykge1xuICAgICAgICAgICAgY29uc3QgZnggPSBoLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGZ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIGs7XG4gICAgICAgICAgICBjb25zdCBicCA9IHsgeDogTWF0aC5mbG9vcihmeCksIHk6IE1hdGguZmxvb3IoaC5sb2NhdGlvbi55KSwgejogTWF0aC5mbG9vcihmeikgfTtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soYnApO1xuICAgICAgICAgICAgaWYgKGIgJiYgKGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpncmFzc19ibG9ja1wiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0XCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX3BhdGhcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6ZGlydF93aXRoX3Jvb3RzXCIpKSB7XG4gICAgICAgICAgICAgIGRpbS5zZXRCbG9ja1R5cGUoYnAsIFwibWluZWNyYWZ0OmZhcm1sYW5kXCIpO1xuICAgICAgICAgICAgICBjb25zdCBhYm92ZSA9IGRpbS5nZXRCbG9jayh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0pO1xuICAgICAgICAgICAgICBpZiAoYWJvdmUgJiYgYWJvdmUudHlwZUlkICE9PSBcIm1pbmVjcmFmdDphaXJcIikgZGltLnNldEJsb2NrVHlwZSh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0sIFwibWluZWNyYWZ0OmFpclwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJ5U3Bhd25IZXJkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjEyKSBjb250aW51ZTtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBleGlzdGluZyA9IG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDQ4KS5maWx0ZXIoKGgpID0+ICFTLmlzVGFtZWQoaCkpO1xuICAgIGlmIChleGlzdGluZy5sZW5ndGggPj0gMTApIGNvbnRpbnVlO1xuICAgIGNvbnN0IHBvb2wgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDIwICsgTWF0aC5yYW5kb20oKSAqIDEyO1xuICAgIGNvbnN0IHggPSBwLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHogPSBwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHAubG9jYXRpb24ueSArIDIsIHopO1xuICAgIGNvbnN0IGNvdW50ID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDMpO1xuICAgIGxldCBsZWFkZXJJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHg6IHggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1LCB5LCB6OiB6ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNSB9KTtcbiAgICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICAgICAgaWYgKGkgPT09IDApIHtcbiAgICAgICAgICBsZWFkZXJJZCA9IGUuaWQ7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGUubmFtZVRhZyA9IFwiXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXCI7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAobGVhZGVySWQpIHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgbGVhZGVySWQpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwic3Bhd25IZXJkXCIsIGUpO1xuICAgICAgfVxuICAgIH1cbiAgICAvLyBBIGZvYWwgc3RheXMgY2xvc2UgdG8gaXRzIG1vdGhlciBpbiB0aGUgaGVyZC5cbiAgICBpZiAobGVhZGVySWQgJiYgTWF0aC5yYW5kb20oKSA8IDAuNikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZm9hbCA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHgsIHksIHogfSk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZm9hbC50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb3RoZXIsIGxlYWRlcklkKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIsIGxlYWRlcklkKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzcGF3bkZvYWxcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkh1cnQoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBoID0gZXYuaHVydEVudGl0eTtcbiAgaWYgKCFTLmlzSG9yc2VFbnRpdHkoaCkpIHJldHVybjtcbiAgUy5hc3NpZ25UcmFpdChoKTtcbiAgY29uc3QgZG1nID0gZXYuZGFtYWdlU291cmNlO1xuICBjb25zdCBhdHRhY2tlciA9IGRtZz8uZGFtYWdpbmdFbnRpdHk7XG4gIC8vIFNoeSBob3JzZXMgYm9sdCBhd2F5IGZyb20gd2hvZXZlciBodXJ0IHRoZW0uXG4gIGlmIChhdHRhY2tlciAmJiBTLnRyYWl0T2YoaCkuaWQgPT09IFwic2h5XCIgJiYgIVMuaXNUYW1lZChoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikgJiYgTWF0aC5yYW5kb20oKSA8IDAuNykge1xuICAgIHBhbmljKGgsIGF0dGFja2VyLmxvY2F0aW9uKTtcbiAgfVxuICBpZiAoYXR0YWNrZXIgJiYgYXR0YWNrZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIiAmJiBTLmlzVGFtZWQoaCkpIHtcbiAgICBjb25zdCBjdXIgPSBTLmJvbmRPZihoKTtcbiAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWF4KDAsIGN1ciAtIDAuNSkpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwID0gYXR0YWNrZXIgYXMgYW55O1xuICAgICAgaWYgKHAub25TY3JlZW5EaXNwbGF5ICYmIE1hdGguZmxvb3IoY3VyKSA+IE1hdGguZmxvb3IoUy5ib25kT2YoaCkpKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzdcdTA0MzhcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEM6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfWApO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkRpZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRlYWQgPSBldi5kZWFkRW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShkZWFkKSkgcmV0dXJuO1xuICBpZiAoZGVhZC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgaWYgKFMuaXNCYWJ5KGRlYWQpKSByZXR1cm47XG4gIGlmICghUy5pc1RhbWVkKGRlYWQpKSByZXR1cm47XG4gIGNvbnN0IHNyYyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3Qga2lsbGVyID0gc3JjPy5kYW1hZ2luZ0VudGl0eTtcbiAgY29uc3QgYnlab21iaWUgPSAhIWtpbGxlciAmJiBTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhraWxsZXIudHlwZUlkKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBkZWFkLmxvY2F0aW9uO1xuICAgIGNvbnN0IGRpbSA9IGRlYWQuZGltZW5zaW9uO1xuICAgIGNvbnN0IHJlcGwgPSBkaW0uc3Bhd25FbnRpdHkoZGVhZC50eXBlSWQsIGxvYyk7XG4gICAgdHJ5IHtcbiAgICAgIHJlcGwudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fdGFtZV9hZHVsdFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBTLm1hcmtUYW1lZChyZXBsKTtcbiAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGNvbnN0IGtleXMgPSBbUy5LLnRydXN0LCBTLksudHJhaXQsIFMuSy5wYXJlbnRzLCBTLksuc2hvZSwgUy5LLnNob2VEdXJhLCBTLksub3JpZywgUy5LLm1vZGVdO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IHYgPSBkZWFkLmdldER5bmFtaWNQcm9wZXJ0eShrZXkpO1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdiBhcyBhbnkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZGVhZC5uYW1lVGFnKSByZXBsLm5hbWVUYWcgPSBkZWFkLm5hbWVUYWc7XG4gICAgaWYgKGJ5Wm9tYmllKSB7XG4gICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgaWYgKCFyZXBsLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykpIHtcbiAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIGRlYWQudHlwZUlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgUy5zZXROdW0ocmVwbCwgUy5LLmRvd25lZCwgRGF0ZS5ub3coKSArIDYwMDAwKTtcbiAgICByZXBsLmFkZFRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IHJlcGwuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKDEpO1xuICAgICAgcmVwbC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAyMDAsIHsgYW1wbGlmaWVyOiAxMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuZGVhdGhcIiwgbG9jKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0ZvbGxvdygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19mb2xsb3dcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSB8fCBTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChtb2RlICE9PSBcImZvbGxvd1wiIHx8ICFTLmlzVGFtZWQoaCkpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKFMuaXNSaWRkZW4oaCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFvd25lcklkKSBjb250aW51ZTtcbiAgICAgIGxldCBvd25lcjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgb3duZXIgPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb3duZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIW93bmVyIHx8IG93bmVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gb3duZXIubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgIGNvbnN0IGR6ID0gb3duZXIubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgaWYgKGQgPiA1ICYmIGQgPCA0MCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBkKSAqIDAuNywgeTogb3duZXIubG9jYXRpb24ueSA+IGgubG9jYXRpb24ueSArIDEuMiA/IG93bmVyLmxvY2F0aW9uLnkgOiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMC43IH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrU2hvZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXNob2VJZCB8fCAhUy5TSE9FU1tzaG9lSWRdKSBjb250aW51ZTtcbiAgICBpZiAoUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjE1KSB7XG4gICAgICBsZXQgZHVyYSA9IFMuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1tzaG9lSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgZHVyYSAtPSAxO1xuICAgICAgaWYgKGR1cmEgPD0gMCkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2VEdXJhLCB1bmRlZmluZWQpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REQyOCBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDM4XHUwNDM3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDMwXHUwNDQxXHUwNDRDIFx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMhXCIpO1xuICAgICAgICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmJyZWFrXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnNob2VEdXJhLCBkdXJhKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN0YXJ0U3lzdGVtcygpOiB2b2lkIHtcbiAgaW5pdFdlYXRoZXIoKTtcbiAgaW5pdENoYXRDYWxsKCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1JpZGVyc1wiLCB0aWNrUmlkZXJzKSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgc2FmZVRpY2soXCJ0aWNrTGFzc29cIiwgdGlja0xhc3NvKTtcbiAgICBzYWZlVGljayhcInRpY2tEb3duZWRcIiwgdGlja0Rvd25lZCk7XG4gICAgc2FmZVRpY2soXCJ0aWNrRm9sbG93XCIsIHRpY2tGb2xsb3cpO1xuICAgIHNhZmVUaWNrKFwidGlja1Nob2VzXCIsIHRpY2tTaG9lcyk7XG4gIH0sIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrRmxpZ2h0XCIsIHRpY2tGbGlnaHQpLCAyKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQ2FydHNcIiwgdGlja0NhcnRzKSwgMik7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0ZvYWxGbGlnaHRcIiwgdGlja0ZvYWxGbGlnaHQpLCA1KTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQmVoYXZpb3JcIiwgdGlja0JlaGF2aW9yKSwgNDApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tab21iaWVzXCIsIHRpY2tab21iaWVzKSwgMjApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgc2FmZVRpY2soXCJ0aWNrQ2FyZVwiLCB0aWNrQ2FyZSk7XG4gICAgc2FmZVRpY2soXCJ0cnlTcGF3bkhlcmRcIiwgdHJ5U3Bhd25IZXJkKTtcbiAgfSwgMTAwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrUXVlc3RzXCIsIHRpY2tRdWVzdHMpLCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0Nyb3BzXCIsIHRpY2tDcm9wcyksIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1N0cnVjdHVyZXNcIiwgdGlja1N0cnVjdHVyZXMpLCAyMDApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2hvd0JvbmRDaGFuZ2UocDogYW55LCBoOiBhbnksIG9sZExldmVsOiBudW1iZXIpOiB2b2lkIHtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGlmIChsdmwgIT09IG9sZExldmVsKSB7XG4gICAgY29uc3QgdHh0ID0gbHZsID4gb2xkTGV2ZWwgPyBgXHVEODNEXHVEQzk2IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0MzJcdTA0NEJcdTA0NDBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0M0U6ICR7Uy5ib25kU3RhcnMobHZsKX1gIDogYFx1RDgzRFx1REM5NCBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YDtcbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKHR4dCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IHsgTVlUSElDQUxfQlJFRURTIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgQlJFRURTIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5cbmNvbnN0IFNUUlVDVF9DRCA9IFwiaHM6c3RydWN0X2NkXCI7XG5jb25zdCBOT1JNQUwgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG5cbmZ1bmN0aW9uIHB1dChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgdHlwZTogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZGltLnNldEJsb2NrVHlwZSh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSksIHo6IE1hdGguZmxvb3IoeikgfSwgdHlwZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGNodW5rIGlzIG5vdCBsb2FkZWRcbiAgfVxufVxuXG5mdW5jdGlvbiB0b3BTb2xpZChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IG51bWJlciB7XG4gIGZvciAobGV0IGR5ID0gMTA7IGR5ID49IC0xMjsgZHktLSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5ICsgZHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgIGlmIChiLmlzU29saWQgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OndhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGVhdmVzXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0Om9ha19sZWF2ZXNcIikge1xuICAgICAgICByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gTWF0aC5mbG9vcih5KTtcbn1cblxuZnVuY3Rpb24gZmluZFNpdGUoZGltOiBhbnksIHB4OiBudW1iZXIsIHB5OiBudW1iZXIsIHB6OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCB7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyBhdHRlbXB0IDwgNjsgYXR0ZW1wdCsrKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDI4ICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHB4ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeiA9IE1hdGguZmxvb3IocHogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB5ID0gdG9wU29saWQoZGltLCB4LCBweSArIDMsIHopO1xuICAgIGxldCBvayA9IHRydWU7XG4gICAgbGV0IHN1bSA9IDA7XG4gICAgbGV0IG4gPSAwO1xuICAgIGZvciAobGV0IGR4ID0gLTQ7IGR4IDw9IDQgJiYgb2s7IGR4ICs9IDIpIHtcbiAgICAgIGZvciAobGV0IGR6ID0gLTQ7IGR6IDw9IDQgJiYgb2s7IGR6ICs9IDIpIHtcbiAgICAgICAgY29uc3QgZ3kgPSB0b3BTb2xpZChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeik7XG4gICAgICAgIGlmIChNYXRoLmFicyhneSAtIHkpID4gMSkgb2sgPSBmYWxzZTtcbiAgICAgICAgc3VtICs9IGd5O1xuICAgICAgICBuKys7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghb2sgfHwgbiA9PT0gMCkgY29udGludWU7XG4gICAgY29uc3QgZ3kgPSBNYXRoLmZsb29yKHN1bSAvIG4pO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBncm91bmQgPSBkaW0uZ2V0QmxvY2soeyB4LCB5OiBneSAtIDEsIHogfSk7XG4gICAgICBpZiAoIWdyb3VuZCkgY29udGludWU7XG4gICAgICBjb25zdCB0OiBzdHJpbmcgPSBncm91bmQudHlwZUlkO1xuICAgICAgaWYgKHQuaW5jbHVkZXMoXCJ3YXRlclwiKSB8fCB0LmluY2x1ZGVzKFwibGF2YVwiKSB8fCB0LmluY2x1ZGVzKFwibGVhdmVzXCIpIHx8IHQgPT09IFwibWluZWNyYWZ0OmljZVwiIHx8IHQgPT09IFwibWluZWNyYWZ0OnBhY2tlZF9pY2VcIikgY29udGludWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgcmV0dXJuIHsgeCwgeTogZ3ksIHogfTtcbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBjaGVzdChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgbG9vdDogW3N0cmluZywgbnVtYmVyXVtdKTogdm9pZCB7XG4gIHB1dChkaW0sIHgsIHksIHosIFwibWluZWNyYWZ0OmNoZXN0XCIpO1xuICBsZXQgcGxhY2VkID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgYmxrOiBhbnkgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgIGNvbnN0IGNvbXAgPSBibGs/LmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIikgPz8gYmxrPy5nZXRDb21wb25lbnQoXCJpbnZlbnRvcnlcIik7XG4gICAgY29uc3QgY29udGFpbmVyID0gY29tcD8uY29udGFpbmVyO1xuICAgIGlmIChjb250YWluZXIpIHtcbiAgICAgIGZvciAoY29uc3QgW2lkLCBuXSBvZiBsb290KSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29udGFpbmVyLmFkZEl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgbikpO1xuICAgICAgICAgIHBsYWNlZCA9IHRydWU7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoIXBsYWNlZCkge1xuICAgIGZvciAoY29uc3QgW2lkLCBuXSBvZiBsb290KSB7XG4gICAgICB0cnkge1xuICAgICAgICBkaW0uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2soaWQsIG4pLCB7IHg6IHggKyAwLjUsIHk6IHkgKyAxLjIsIHo6IHogKyAwLjUgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNwYXduKGRpbTogYW55LCB0eXBlSWQ6IHN0cmluZywgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgYmFieSA9IGZhbHNlKTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KHR5cGVJZCwgeyB4OiB4ICsgMC41LCB5LCB6OiB6ICsgMC41IH0pO1xuICAgIGlmIChiYWJ5KSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICB9XG4gICAgcmV0dXJuIGU7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRWaWxsYWdlU3RhYmxlKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiKTtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSAzOyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiArIDUsIGR5ID09PSAzID8gXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiIDogXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiKTtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDU7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSArIDQsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX3NsYWJcIik7XG4gIH1cbiAgZm9yIChjb25zdCBkeCBvZiBbMCwgNCwgOF0pIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHosIGR5ID09PSAzID8gXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiIDogXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA0LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA0LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyA0LCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgNiwgeSArIDEsIHogKyA0LCBcImhzOndhdGVyX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDgsIHkgKyAxLCB6ICsgMiwgXCJoczpzYWRkbGVfcmFja1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgMSwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBjaGVzdChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDQsIFtcbiAgICBbXCJoczpvYXRzXCIsIDhdLFxuICAgIFtcIm1pbmVjcmFmdDpzYWRkbGVcIiwgMV0sXG4gICAgW1wibWluZWNyYWZ0OmFwcGxlXCIsIDRdLFxuICAgIFtcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcIm1pbmVjcmFmdDpsZWFkXCIsIDFdLFxuICBdKTtcbiAgc3Bhd24oZGltLCBcImhzOmZhcnJpZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkV2lsZFBhZGRvY2soZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSAxMDsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gMTA7IGR6KyspIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSBkeCA9PT0gMCB8fCBkeiA9PT0gMCB8fCBkeCA9PT0gMTAgfHwgZHogPT09IDEwO1xuICAgICAgaWYgKCFlZGdlKSBjb250aW51ZTtcbiAgICAgIGlmIChkeCA+PSA1ICYmIGR4IDw9IDYgJiYgZHogPT09IDApIHtcbiAgICAgICAgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwiaHM6cGFkZG9ja19nYXRlXCIpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4wOCkgY29udGludWU7XG4gICAgICBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gICAgfVxuICB9XG4gIHB1dChkaW0sIHggKyAyLCB5LCB6ICsgNSwgXCJoczp3YXRlcl90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA4LCB5LCB6ICsgNSwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHksIHogLSAxLCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIGNvbnN0IGJyID0gTk9STUFMW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE5PUk1BTC5sZW5ndGgpXTtcbiAgY29uc3QgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICBsZXQgbGVhZGVySWQ6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCBoID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgMiArIGkgKiAzLCB5ICsgMSwgeiArIDMgKyAoaSAlIDIpICogMyk7XG4gICAgaWYgKGggJiYgaSA9PT0gMCkge1xuICAgICAgbGVhZGVySWQgPSBoLmlkO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGggJiYgbGVhZGVySWQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBsZWFkZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGhvcnNlcy5wdXNoKGgpO1xuICB9XG4gIGNvbnN0IGZvYWwgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA1LCB5ICsgMSwgeiArIDcsIHRydWUpO1xuICBpZiAoZm9hbCAmJiBsZWFkZXJJZCkge1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyLCBsZWFkZXJJZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBYmFuZG9uZWRSYW5jaChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmICgoZHggKyBkeikgJSAyID09PSAwKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgTWF0aC5yYW5kb20oKSA8IDAuMjUgPyBcIm1pbmVjcmFmdDpjb2Fyc2VfZGlydFwiIDogXCJtaW5lY3JhZnQ6c3BydWNlX3BsYW5rc1wiKTtcbiAgICB9XG4gIH1cbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA2OyBkeisrKSB7XG4gICAgICBpZiAoZHggIT09IDAgJiYgZHggIT09IDggJiYgZHogIT09IDAgJiYgZHogIT09IDYpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c3BydWNlX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgMywgeSArIDEsIHogKyAyLCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBjaGVzdChkaW0sIHggKyA1LCB5ICsgMSwgeiArIDIsIFtcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpnb2xkX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpjb250cmFjdF9ib29rXCIsIDFdLFxuICAgIFtcImhzOm9hdF9zZWVkc1wiLCAzXSxcbiAgICBbXCJtaW5lY3JhZnQ6YnJlYWRcIiwgMl0sXG4gIF0pO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyAxLCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkTm9tYWRDYW1wKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIC8vIHR3byB3b29sIHRlbnRzXG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMTsgZHogPD0gNDsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp3aGl0ZV93b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIDEsIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBpZiAoZHggPT09IDIpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6cmVkX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp5ZWxsb3dfd29vbFwiKTtcbiAgfVxuICBmb3IgKGxldCBkeCA9IDU7IGR4IDw9IDc7IGR4KyspIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgaWYgKGR4ID09PSA2KSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0Om9yYW5nZV93b29sXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAzLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNSwgXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6LCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDYsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgMSwgW1xuICAgIFtcImhzOm9hdF9tYXNoXCIsIDFdLFxuICAgIFtcImhzOnN1Z2FyX2N1YmVcIiwgMl0sXG4gICAgW1wiaHM6b2F0c1wiLCA0XSxcbiAgICBbXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMyk7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkRGF3blNhbmN0dWFyeShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9ibG9ja1wiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gNDsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X3BpbGxhclwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA1LCB6ICsgZHosIFwibWluZWNyYWZ0Omdsb3dzdG9uZVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgMF0sIFs0LCA4XSwgWzAsIDRdLCBbOCwgNF1dKSB7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGNvbnN0IGZsb3dlcnM6IFtudW1iZXIsIG51bWJlciwgc3RyaW5nXVtdID0gW1xuICAgIFsxLCAxLCBcIm1pbmVjcmFmdDpwb3BweVwiXSwgWzcsIDEsIFwibWluZWNyYWZ0OmRhbmRlbGlvblwiXSwgWzEsIDcsIFwibWluZWNyYWZ0OmNvcm5mbG93ZXJcIl0sIFs3LCA3LCBcIm1pbmVjcmFmdDpsaWx5X29mX3RoZV92YWxsZXlcIl0sXG4gICAgWzQsIDQsIFwibWluZWNyYWZ0OnBpbmtfdHVsaXBcIl0sIFsyLCA0LCBcIm1pbmVjcmFmdDphenVyZV9ibHVldFwiXSwgWzYsIDQsIFwibWluZWNyYWZ0Om94ZXllX2RhaXN5XCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtkeCwgZHosIGZdIG9mIGZsb3dlcnMpIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIGYpO1xuICB9XG4gIGNvbnN0IGJyID0gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gXCJ1bmljb3JuXCIgOiBcInBlZ2FzdXNcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyA0KTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBc2hBbHRhcihkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OmJsYWNrc3RvbmVcIik7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1swLCAwXSwgWzgsIDBdLCBbMCwgOF0sIFs4LCA4XV0pIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgZHosIFwibWluZWNyYWZ0OnBvbGlzaGVkX2Jhc2FsdFwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6bWFnbWFcIik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzQsIDRdLCBbMywgNF0sIFs1LCA0XSwgWzQsIDNdLCBbNCwgNV1dKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OmdpbGRlZF9ibGFja3N0b25lXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDIsIHogKyA0LCBcIm1pbmVjcmFmdDpzaHJvb21saWdodFwiKTtcbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcImluZmVybmFsXCIgOiBcInBoYW50b21fc3RlZWRcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyAyKTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgY2hlc3QoZGltLCB4ICsgMSwgeSArIDEsIHogKyA3LCBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAxXSwgW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgMl1dKTtcbn1cblxuY29uc3QgQlVJTERFUlM6IHsgbmFtZTogc3RyaW5nOyB3ZWlnaHQ6IG51bWJlcjsgYnVpbGQ6IChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcikgPT4gdm9pZCB9W10gPSBbXG4gIHsgbmFtZTogXCJcdTA0MTRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDRGXCIsIHdlaWdodDogMjQsIGJ1aWxkOiBidWlsZFZpbGxhZ2VTdGFibGUgfSxcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzOFx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0M0RcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkV2lsZFBhZGRvY2sgfSxcbiAgeyBuYW1lOiBcIlx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NDdcdTA0M0VcIiwgd2VpZ2h0OiAyMCwgYnVpbGQ6IGJ1aWxkQWJhbmRvbmVkUmFuY2ggfSxcbiAgeyBuYW1lOiBcIlx1MDQxQVx1MDQzRVx1MDQ0N1x1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzBcdTA0MzNcdTA0MzVcdTA0NDBcdTA0NENcIiwgd2VpZ2h0OiAxNCwgYnVpbGQ6IGJ1aWxkTm9tYWRDYW1wIH0sXG4gIHsgbmFtZTogXCJcdTA0MjFcdTA0MzJcdTA0NEZcdTA0NDJcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkRGF3blNhbmN0dWFyeSB9LFxuICB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzMFwiLCB3ZWlnaHQ6IDksIGJ1aWxkOiBidWlsZEFzaEFsdGFyIH0sXG5dO1xuXG5mdW5jdGlvbiBwaWNrQnVpbGRlcigpOiAodHlwZW9mIEJVSUxERVJTKVtudW1iZXJdIHtcbiAgY29uc3QgdG90YWwgPSBCVUlMREVSUy5yZWR1Y2UoKHMsIGIpID0+IHMgKyBiLndlaWdodCwgMCk7XG4gIGxldCByID0gTWF0aC5yYW5kb20oKSAqIHRvdGFsO1xuICBmb3IgKGNvbnN0IGIgb2YgQlVJTERFUlMpIHtcbiAgICByIC09IGIud2VpZ2h0O1xuICAgIGlmIChyIDw9IDApIHJldHVybiBiO1xuICB9XG4gIHJldHVybiBCVUlMREVSU1swXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tTdHJ1Y3R1cmVzKCk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXJzID0gd29ybGQuZ2V0QWxsUGxheWVycygpO1xuICBpZiAocGxheWVycy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAvLyBXYW5kZXJpbmcgdHJhZGVyIHNob3dzIHVwIG5vdyBhbmQgdGhlbiBuZWFyIGEgcGxheWVyLlxuICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMjUpIHtcbiAgICBjb25zdCBwID0gcGxheWVyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwbGF5ZXJzLmxlbmd0aCldO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICAgIGNvbnN0IG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgwLCB0eXBlOiBcImhzOnRyYWRlclwiIH0pO1xuICAgICAgaWYgKG5lYXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBkaXN0ID0gMjQgKyBNYXRoLnJhbmRvbSgpICogMTA7XG4gICAgICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICAgICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMywgeik7XG4gICAgICAgIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCwgeSwgeik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREYzIFx1MDQxRFx1MDQzNVx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ1MVx1MDQzQVx1MDQ0MyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDM5IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNC5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cblxuICBsZXQgbGFzdCA9IDA7XG4gIHRyeSB7XG4gICAgbGFzdCA9ICh3b3JsZC5nZXREeW5hbWljUHJvcGVydHkoU1RSVUNUX0NEKSBhcyBudW1iZXIgfCB1bmRlZmluZWQpID8/IDA7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSAwO1xuICB9XG4gIGlmIChEYXRlLm5vdygpIC0gbGFzdCA8IDE1MDAwMCkgcmV0dXJuO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNikgcmV0dXJuO1xuXG4gIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChkaW0uaWQgIT09IFwibWluZWNyYWZ0Om92ZXJ3b3JsZFwiKSByZXR1cm47XG4gIGNvbnN0IHNpdGUgPSBmaW5kU2l0ZShkaW0sIHAubG9jYXRpb24ueCwgcC5sb2NhdGlvbi55LCBwLmxvY2F0aW9uLnopO1xuICBpZiAoIXNpdGUpIHJldHVybjtcbiAgY29uc3QgYnVpbGRlciA9IHBpY2tCdWlsZGVyKCk7XG4gIHRyeSB7XG4gICAgYnVpbGRlci5idWlsZChkaW0sIHNpdGUueCwgc2l0ZS55LCBzaXRlLnopO1xuICAgIHdvcmxkLnNldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QsIERhdGUubm93KCkpO1xuICAgIGZvciAoY29uc3QgcGwgb2YgcGxheWVycykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHBsLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZHggPSBwbC5sb2NhdGlvbi54IC0gc2l0ZS54O1xuICAgICAgICBjb25zdCBkeiA9IHBsLmxvY2F0aW9uLnogLSBzaXRlLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDExMCAqIDExMCkge1xuICAgICAgICAgIHBsLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDNBXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2J1aWxkZXIubmFtZX0gXHUwMEE3cigke3NpdGUueH0sICR7c2l0ZS55fSwgJHtzaXRlLnp9KS5gKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrLCBCbG9ja1Blcm11dGF0aW9uIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5cbmNvbnN0IENST1BTOiBSZWNvcmQ8c3RyaW5nLCB7IHN0YWdlczogbnVtYmVyIH0+ID0ge1xuICBcImhzOm9hdF9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6Y2xvdmVyX3BsYW50XCI6IHsgc3RhZ2VzOiAzIH0sXG4gIFwiaHM6c3dlZXRfY2Fycm90X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbiAgXCJoczpyeWVfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxuICBcImhzOmJhcmxleV9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6c3VuZmxvd2VyX2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbn07XG5cbi8vIENyb3BzIGdyb3cgc3RhZ2UgYnkgc3RhZ2UuIFRoZSBzdGFnZSBpcyBzdG9yZWQgaW4gdGhlIGJsb2NrIHN0YXRlIGhzOmdyb3d0aC5cbi8vIHYxLjY6IHRoZSBhcmVhIGlzIHNjYW5uZWQgaW4gNCBzbGljZXMgKG9uZSBzbGljZSBwZXIgY2FsbCksIHNvIGVhY2ggdGlja1xuLy8gY2hlY2tzIGFib3V0IDR4IGZld2VyIGJsb2NrcyB3aGlsZSB0aGUgd2hvbGUgZmllbGQgc3RpbGwgZ3Jvd3MuXG5sZXQgY3JvcFNsaWNlID0gMDtcbmV4cG9ydCBmdW5jdGlvbiB0aWNrQ3JvcHMoKTogdm9pZCB7XG4gIGNvbnN0IHNsaWNlID0gY3JvcFNsaWNlO1xuICBjcm9wU2xpY2UgPSAoY3JvcFNsaWNlICsgMSkgJSA0O1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgYnggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCk7XG4gICAgY29uc3QgYnkgPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueSk7XG4gICAgY29uc3QgYnogPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueik7XG4gICAgZm9yIChsZXQgZHggPSAtODsgZHggPD0gODsgZHgrKykge1xuICAgICAgaWYgKCgoZHggKyA4KSAmIDMpICE9PSBzbGljZSkgY29udGludWU7XG4gICAgICBmb3IgKGxldCBkeiA9IC04OyBkeiA8PSA4OyBkeisrKSB7XG4gICAgICAgIGZvciAobGV0IGR5ID0gLTE7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSk7XG4gICAgICAgICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgaW5mbyA9IENST1BTW2IudHlwZUlkXTtcbiAgICAgICAgICAgIGlmICghaW5mbykgY29udGludWU7XG4gICAgICAgICAgICBsZXQgc3Q6IGFueTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHN0ID0gYi5wZXJtdXRhdGlvbi5nZXRTdGF0ZShcImhzOmdyb3d0aFwiIGFzIGFueSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodHlwZW9mIHN0ICE9PSBcIm51bWJlclwiIHx8IHN0ID49IGluZm8uc3RhZ2VzIC0gMSkgY29udGludWU7XG4gICAgICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMjIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgbmV4dCA9IHN0ICsgMTtcbiAgICAgICAgICAgIGRpbS5zZXRCbG9ja1Blcm11dGF0aW9uKHsgeDogYnggKyBkeCwgeTogYnkgKyBkeSwgejogYnogKyBkeiB9LCBCbG9ja1Blcm11dGF0aW9uLnJlc29sdmUoYi50eXBlSWQsIHsgXCJoczpncm93dGhcIjogbmV4dCB9IGFzIGFueSkpO1xuICAgICAgICAgICAgaWYgKG5leHQgPT09IGluZm8uc3RhZ2VzIC0gMSAmJiBNYXRoLnJhbmRvbSgpIDwgMC41KSB7XG4gICAgICAgICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogYnggKyBkeCArIDAuNSwgeTogYnkgKyBkeSArIDAuNiwgejogYnogKyBkeiArIDAuNSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyB2MS43OiBncmFzcyBjYW4gZ2l2ZSBzZWVkcyBvZiBhbnkgZmllbGQgY3JvcCAob2F0cywgcnllLCBiYXJsZXksIHN1bmZsb3dlcikuXG5jb25zdCBHUkFTU19EUk9QUzogW3N0cmluZywgbnVtYmVyXVtdID0gW1xuICBbXCJoczpvYXRfc2VlZHNcIiwgMC4xMF0sXG4gIFtcImhzOnJ5ZV9zZWVkc1wiLCAwLjA2XSxcbiAgW1wiaHM6YmFybGV5X3NlZWRzXCIsIDAuMDZdLFxuICBbXCJoczpzdW5mbG93ZXJfc2VlZHNcIiwgMC4wNF0sXG5dO1xuXG5jb25zdCBHUkFTU19CTE9DS1MgPSBuZXcgU2V0KFtcbiAgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIixcbiAgXCJtaW5lY3JhZnQ6Z3Jhc3NcIixcbiAgXCJtaW5lY3JhZnQ6dGFsbF9ncmFzc1wiLFxuICBcIm1pbmVjcmFmdDpmZXJuXCIsXG4gIFwibWluZWNyYWZ0OmxhcmdlX2Zlcm5cIixcbl0pO1xuXG5leHBvcnQgZnVuY3Rpb24gb25CcmVha0Jsb2NrKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYiA9IGV2LmJsb2NrO1xuICBpZiAoIWIpIHJldHVybjtcbiAgaWYgKCFHUkFTU19CTE9DS1MuaGFzKGIudHlwZUlkKSkgcmV0dXJuO1xuICBsZXQgdG90YWwgPSAwO1xuICBmb3IgKGNvbnN0IFssIGNoYW5jZV0gb2YgR1JBU1NfRFJPUFMpIHRvdGFsICs9IGNoYW5jZTtcbiAgdG90YWwgPSBNYXRoLm1pbigxLCB0b3RhbCk7XG4gIGlmIChNYXRoLnJhbmRvbSgpID4gdG90YWwpIHJldHVybjtcbiAgbGV0IHJvbGwgPSBNYXRoLnJhbmRvbSgpICogdG90YWw7XG4gIGxldCBzZWVkID0gR1JBU1NfRFJPUFNbMF1bMF07XG4gIGZvciAoY29uc3QgW2lkLCBjaGFuY2VdIG9mIEdSQVNTX0RST1BTKSB7XG4gICAgaWYgKHJvbGwgPCBjaGFuY2UpIHtcbiAgICAgIHNlZWQgPSBpZDtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICByb2xsIC09IGNoYW5jZTtcbiAgfVxuICB0cnkge1xuICAgIGIuZGltZW5zaW9uLnNwYXduSXRlbShuZXcgSXRlbVN0YWNrKHNlZWQsIDEpLCB7IHg6IGIubG9jYXRpb24ueCArIDAuNSwgeTogYi5sb2NhdGlvbi55ICsgMC4zLCB6OiBiLmxvY2F0aW9uLnogKyAwLjUgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmNvbnN0IEVOQ0hfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIHByb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwXCIsXG4gIGZpcmVfcHJvdGVjdGlvbjogXCJcdTA0MUVcdTA0MzNcdTA0M0RcdTA0MzVcdTA0NDNcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgZmVhdGhlcl9mYWxsaW5nOiBcIlx1MDQxRFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MVx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBwcm9qZWN0aWxlX3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0MzJcIixcbiAgYmxhc3RfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzMlx1MDQzN1x1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzRVx1MDQzMlwiLFxuICB0aG9ybnM6IFwiXHUwNDI4XHUwNDM4XHUwNDNGXHUwNDRCXCIsXG4gIHVuYnJlYWtpbmc6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG59O1xuXG5mdW5jdGlvbiBhcHBseUFudmlsRW5jaGFudChwOiBhbnksIGI6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGludiA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCk7XG4gICAgaWYgKCFoZWxkKSByZXR1cm47XG4gICAgY29uc3QgZW5jaENvbXA6IGFueSA9IGhlbGQuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmVuY2hhbnRhYmxlXCIpO1xuICAgIGNvbnN0IGxpc3Q6IGFueVtdID0gZW5jaENvbXAgJiYgdHlwZW9mIGVuY2hDb21wLmdldEVuY2hhbnRtZW50cyA9PT0gXCJmdW5jdGlvblwiID8gZW5jaENvbXAuZ2V0RW5jaGFudG1lbnRzKCkgOiBbXTtcbiAgICBpZiAobGlzdC5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBob3JzZXMgPSBiLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgaGk6IGFueSA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgICAgcmV0dXJuICEhaGk/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDEpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBpZiAoIWgpIHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MjY5MiBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzIgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDM1XHUwNDM5LlwiKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcGljayA9IGxpc3RbMF07XG4gICAgY29uc3QgaWQgPSBTdHJpbmcocGljaz8udHlwZT8uaWQgPz8gcGljaz8uaWQgPz8gXCJwcm90ZWN0aW9uXCIpO1xuICAgIGNvbnN0IGx2bCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDMsIE51bWJlcihwaWNrPy5sZXZlbCA/PyAxKSkpO1xuICAgIGxldCBjdXI6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChyYXcpIHtcbiAgICAgICAgY29uc3QgYSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoYSkpIGN1ciA9IGE7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdXIgPSBbXTtcbiAgICB9XG4gICAgY29uc3QgZXggPSBjdXIuZmluZCgoZTogYW55KSA9PiBlLmlkID09PSBpZCk7XG4gICAgaWYgKGV4KSB7XG4gICAgICBpZiAoZXgubHZsID49IDMpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI2OTIgXHUwNDIzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDQzXHUwNDNDOiAke0VOQ0hfUlVbaWRdID8/IGlkfSAzIFx1MDQ0M1x1MDQ0MC5gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZXgubHZsID0gTWF0aC5taW4oMywgZXgubHZsICsgMSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmIChjdXIubGVuZ3RoID49IDMpIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyNjkyIFx1MDQyMyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IDMgXHUwNDM3XHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY3VyLnB1c2goeyBpZCwgbHZsIH0pO1xuICAgIH1cbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoLCBKU09OLnN0cmluZ2lmeShjdXIpKTtcbiAgICBpZiAoaGVsZC5hbW91bnQgPiAxKSB7XG4gICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgaW52LnNldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCwgaGVsZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGludi5zZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgsIHVuZGVmaW5lZCk7XG4gICAgfVxuICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICBiLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjY5MiBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUwNDQzXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke0VOQ0hfUlVbaWRdID8/IGlkfSAke2V4ID8gZXgubHZsIDogbHZsfSBcdTA0NDNcdTA0NDAuYCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkludGVyYWN0QmxvY2soZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBwID0gZXYucGxheWVyO1xuICBjb25zdCBiID0gZXYuYmxvY2s7XG4gIGlmICghcCB8fCAhYikgcmV0dXJuO1xuICBpZiAoU3RyaW5nKGIudHlwZUlkKS5pbmNsdWRlcyhcImFudmlsXCIpKSB7XG4gICAgYXBwbHlBbnZpbEVuY2hhbnQocCwgYik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChiLnR5cGVJZCA9PT0gXCJoczpmZWVkX3Ryb3VnaFwiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTAsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhUy5pc0JhYnkoaCkpO1xuICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERkUwIFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0NDMgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgaG9tZSA9IGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gO1xuICAgICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaG9tZSwgaG9tZSk7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgPT09IFwiZm9sbG93XCIgfHwgIWguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSkgUy5zZXRNb2RlKGgsIFwic3RheVwiKTtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgICBwLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZFMCBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzQyBcdTA0MzRcdTA0M0JcdTA0NEYgJHtob3JzZXMubGVuZ3RofSBcdTA0M0JcdTA0M0VcdTA0NDguIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDFcdTA0MzBcdTA0M0NcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQ0RVx1MDQzNFx1MDQzMC5gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGIudHlwZUlkICE9PSBcImhzOmhpdGNoaW5nX3Bvc3RcIikgcmV0dXJuO1xuICB0cnkge1xuICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkpO1xuICAgIGNvbnN0IGggPSBob3JzZXNbMF07XG4gICAgaWYgKCFoKSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDMzQgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzguXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBTLnNldE1vZGUoaCwgXCJzdGF5XCIpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gKTtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjMsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBwLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzNS5gKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFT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QyxjQUFNLFNBQVMsTUFBTTtBQUNyQixZQUFJLENBQUMsVUFBVSxPQUFPLFdBQVcsbUJBQW9CO0FBQ3JELGNBQU0sTUFBTSxPQUFPO0FBQ25CLFlBQUk7QUFDRixVQUFDQSxRQUFjLG1CQUFtQixnQkFBZ0IsQ0FBQztBQUFBLFFBQ3JELFNBQVMsR0FBRztBQUNWLG1CQUFTLFVBQVUsQ0FBQztBQUFBLFFBQ3RCO0FBQ0EsUUFBQUEsUUFBTSxZQUFZLGlNQUErQyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQUMsS0FBSyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQUMsS0FBSyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQUMsTUFBTTtBQUFBLE1BQ3RJO0FBQUEsSUFDRixTQUFTLEdBQUc7QUFDVixlQUFTLGVBQWUsQ0FBQztBQUFBLElBQzNCO0FBQUEsRUFDRjtBQUFBLEVBQ0EsRUFBRSxZQUFZLENBQUMsTUFBTSxFQUFFO0FBQ3pCO0FBRUFELFFBQU8sV0FBVyxNQUFNO0FBQ3RCLEVBQUFDLFFBQU07QUFBQSxJQUNKO0FBQUEsRUFDRjtBQUNGLEdBQUcsR0FBRzsiLAogICJuYW1lcyI6IFsid29ybGQiLCAic3lzdGVtIiwgInN5c3RlbSIsICJ3b3JsZCIsICJzeXN0ZW0iLCAiSXRlbVN0YWNrIiwgIkFjdGlvbkZvcm1EYXRhIiwgIk1vZGFsRm9ybURhdGEiLCAid29ybGQiLCAic3lzdGVtIiwgIkFjdGlvbkZvcm1EYXRhIiwgInRvdGFsIiwgIndvcmxkIiwgInEiLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIndvcmxkIiwgInN5c3RlbSIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIkFjdGlvbkZvcm1EYXRhIiwgIkl0ZW1TdGFjayIsICJwdXQiLCAid29ybGQiLCAid29ybGQiLCAid29ybGQiLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIiwgIndvcmxkIiwgInN5c3RlbSIsICJJdGVtU3RhY2siLCAiQWN0aW9uRm9ybURhdGEiLCAic3lzdGVtIiwgIk1vZGFsRm9ybURhdGEiLCAid29ybGQiLCAid29ybGQiLCAic3lzdGVtIiwgIndvcmxkIiwgIkl0ZW1TdGFjayIsICJneSIsICJJdGVtU3RhY2siLCAidG90YWwiLCAid29ybGQiLCAicCIsICJkaW0iLCAid29ybGQiLCAiSXRlbVN0YWNrIiwgIndvcmxkIiwgInRvdGFsIiwgIkl0ZW1TdGFjayIsICJFTkNIX1JVIiwgImgiLCAibW91bnRPZiIsICJ3b3JsZCIsICJ0b3BTb2xpZCIsICJ3b3JsZCIsICJ0b3BTb2xpZCIsICJtb3VudE9mIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIl0KfQo=
