// src/main.ts
import { world as world5, system as system4 } from "@minecraft/server";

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
import { system as system3 } from "@minecraft/server";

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
  name: "hs:name"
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
function speedHorizontal(e) {
  try {
    const v = e.getVelocity();
    return Math.sqrt(v.x * v.x + v.z * v.z);
  } catch {
    return 0;
  }
}

// src/ui.ts
import { system, ItemStack } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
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
    c.addItem(new ItemStack(typeId, count));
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
  const form = new ActionFormData().title("\u{1F4CB} \u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043B\u043E\u0448\u0430\u0434\u0438").body(body).button(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[gait]}`).button(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${modeRu}`).button("\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C").button("\u270F \u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C").button("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430\u0442\u044C (\u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u0432 \u0440\u0443\u043A\u0435)").button("\u{1F5D1} \u0421\u043D\u044F\u0442\u044C \u043F\u043E\u0434\u043A\u043E\u0432\u0443").button("\u{1F998} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B (\u0434\u043E\u0432\u0435\u0440\u0438\u0435 4+)").button("\u274C \u0417\u0430\u043A\u0440\u044B\u0442\u044C");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system.run(() => {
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
              system.run(() => {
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
  new ActionFormData().title("\u{1F4DC} \u0421\u0432\u0438\u0442\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439").body(body).button("OK").show(player).catch(() => void 0);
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
  const form = new ActionFormData().title("\u{1F9F3} \u0411\u0440\u043E\u0434\u044F\u0447\u0438\u0439 \u041A\u043E\u043D\u043E\u0432\u043E\u0434").body("\xA77\u041F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0438 \u043F\u0440\u043E\u0434\u0430\u0451\u0442 \u044F\u0439\u0446\u0430 \u043F\u043E\u0440\u043E\u0434, \u043A\u043E\u0440\u043C\u0430.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald"));
  for (const o of TRADER_OFFERS) form.button(o.label);
  form.button("\u{1F434} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0443\u044E \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system.run(() => {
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
          h.remove();
          giveItem(player, "minecraft:emerald", price);
          player.playSound("random.orb");
          player.onScreenDisplay.setActionBar(`\u{1F434} \u041F\u0440\u043E\u0434\u0430\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.`);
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
  const form = new ActionFormData().title("\u{1F528} \u041C\u0430\u0441\u0442\u0435\u0440-\u0428\u043E\u0440\u043D\u0438\u043A").body("\xA77\u041F\u0440\u043E\u0434\u0430\u0451\u0442 \u043F\u043E\u0434\u043A\u043E\u0432\u044B, \u0441\u0451\u0434\u043B\u0430, \u0431\u0440\u043E\u043D\u044E \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B.\n\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a" + countItem(player, "minecraft:emerald"));
  for (const o of FARRIER_OFFERS) form.button(o.label);
  form.button("\u{1F33E} \u0421\u0434\u0430\u0442\u044C 16 \u043E\u0432\u0441\u0430 \u2014 2 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430");
  form.button("\u{1F7EB} \u0421\u0434\u0430\u0442\u044C 8 \u043A\u043E\u0436\u0438 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430");
  form.button("\u274C \u0423\u0439\u0442\u0438");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const sel = res.selection;
    system.run(() => {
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
        }
      } catch {
      }
    });
  });
}

// src/systems.ts
import { world as world3, system as system2 } from "@minecraft/server";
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
    const t = world3.getTimeOfDay ? world3.getTimeOfDay() : 0;
    return t > 13e3 && t < 23e3;
  } catch {
    return false;
  }
}
function topSolid(dim, x, y, z) {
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
function tickRiders() {
  for (const p of world3.getAllPlayers()) {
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
    try {
      p.onScreenDisplay.setActionBar(`\u{1F40E} ${GAIT_NAMES[gait]}  \xA7f${bar(st, 100, 8)} \xA77\u0412\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u044C`);
    } catch {
    }
  }
}
function tickLasso() {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world3.getDimension(dimName);
    let list = [];
    try {
      list = dim.getEntities({ tags: ["hs_lassoed"] });
    } catch {
      list = [];
    }
    for (const e of list) {
      const pid = e.getDynamicProperty(K.lassoBy);
      const p = pid ? world3.getAllPlayers().find((pl) => pl.id === pid) : void 0;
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
    const dim = world3.getDimension(dimName);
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
        for (const p of world3.getAllPlayers()) {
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
  for (const p of world3.getAllPlayers()) {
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
  for (const p of world3.getAllPlayers()) {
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
      const mode = h.getDynamicProperty(K.mode);
      if (mode === "follow" && isTamed(h)) {
        const ownerId = h.getDynamicProperty(K.owner);
        const owner = ownerId ? world3.getAllPlayers().find((pl) => pl.id === ownerId) : void 0;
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
  for (const p of world3.getAllPlayers()) {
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
    const y = topSolid(dim, x, p.location.y + 2, z);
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
  for (const p of world3.getAllPlayers()) {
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
  for (const p of world3.getAllPlayers()) {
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
  system2.runInterval(() => {
    try {
      tickRiders();
    } catch {
    }
  }, 10);
  system2.runInterval(() => {
    try {
      tickLasso();
      tickDowned();
      tickFollow();
      tickShoes();
    } catch {
    }
  }, 10);
  system2.runInterval(() => {
    try {
      tickZombies();
    } catch {
    }
  }, 20);
  system2.runInterval(() => {
    try {
      tickCare();
      trySpawnHerd();
    } catch {
    }
  }, 100);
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
      if (!player.isSneaking) system3.run(() => openTraderMenu(player));
      return;
    }
    if (target.typeId === "hs:farrier") {
      if (!player.isSneaking) system3.run(() => openFarrierMenu(player));
      return;
    }
    if (!isHorseEntity(target)) return;
    assignTrait(target);
    if (player.isSneaking) {
      system3.run(() => openHorseMenu(player, target));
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
      system3.run(() => showScroll(player));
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
system4.runTimeout(() => {
  world5.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.0 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
}, 40);
startSystems();
world5.afterEvents.itemUse.subscribe((ev) => {
  try {
    onItemUse(ev);
  } catch {
  }
});
world5.afterEvents.playerInteractWithEntity.subscribe((ev) => {
  try {
    onInteractEntity(ev);
  } catch {
  }
});
world5.afterEvents.entityHurt.subscribe((ev) => {
  try {
    onHurt(ev);
  } catch {
  }
});
world5.afterEvents.entityDie.subscribe((ev) => {
  try {
    onDie(ev);
  } catch {
  }
});
system4.afterEvents.scriptEventReceive.subscribe(
  (event) => {
    if (event.id === `${PREFIX}:list`) {
      const list = BREEDS.map((b) => `${b.id} (${b.name.ru})${b.mythical ? " \u2728" : ""}`).join(", ");
      world5.sendMessage(`\xA76[${PREFIX}] \xA7r${list}`);
      return;
    }
    if (event.id === `${PREFIX}:breed`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const breed = getBreed(event.message.trim());
      if (!breed) {
        world5.sendMessage(`\xA7c[${PREFIX}] \u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043E\u0440\u043E\u0434\u044B: ${event.message}`);
        return;
      }
      const loc = player.location;
      player.dimension.spawnEntity(`hs:${breed.id}`, { x: loc.x + 2, y: loc.y, z: loc.z });
      world5.sendMessage(`\xA7a[${PREFIX}] \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043F\u043E\u0440\u043E\u0434\u0430: ${breed.name.ru}`);
      return;
    }
    if (event.id === `${PREFIX}:npc`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const npc = event.message.trim() === "farrier" ? "hs:farrier" : "hs:trader";
      const loc = player.location;
      player.dimension.spawnEntity(npc, { x: loc.x + 2, y: loc.y, z: loc.z });
      world5.sendMessage(`\xA7a[${PREFIX}] NPC \u043F\u0440\u0438\u0437\u0432\u0430\u043D: ${npc}`);
      return;
    }
    if (event.id === `${PREFIX}:help`) {
      world5.sendMessage("\xA76[hs] \xA7r/horse \u2014 \u043D\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u0430, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 /scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:help");
    }
  },
  { namespaces: [PREFIX] }
);
system4.runTimeout(() => {
  world5.sendMessage("\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432.");
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3N5c3RlbXMudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEJSRUVEUywgTVlUSElDQUxfQlJFRURTLCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb25JdGVtVXNlLCBvbkludGVyYWN0RW50aXR5IH0gZnJvbSBcIi4vaXRlbXNcIjtcbmltcG9ydCB7IHN0YXJ0U3lzdGVtcywgb25EaWUsIG9uSHVydCB9IGZyb20gXCIuL3N5c3RlbXNcIjtcblxuY29uc3QgUFJFRklYID0gXCJoc1wiO1xuXG5zeXN0ZW0ucnVuVGltZW91dCgoKSA9PiB7XG4gIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDNDXHUwNDNFXHUwNDM0IHYxLjAgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNELiBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQ6ICR7QlJFRURTLmxlbmd0aH0gKFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NTogJHtNWVRISUNBTF9CUkVFRFMubGVuZ3RofSkuYCk7XG59LCA0MCk7XG5cbnN0YXJ0U3lzdGVtcygpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5pdGVtVXNlLnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uSXRlbVVzZShldik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59KTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoRW50aXR5LnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICB0cnkge1xuICAgIG9uSW50ZXJhY3RFbnRpdHkoZXYpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLmVudGl0eUh1cnQuc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gIHRyeSB7XG4gICAgb25IdXJ0KGV2KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn0pO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlEaWUuc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gIHRyeSB7XG4gICAgb25EaWUoZXYpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufSk7XG5cbnN5c3RlbS5hZnRlckV2ZW50cy5zY3JpcHRFdmVudFJlY2VpdmUuc3Vic2NyaWJlKFxuICAoZXZlbnQ6IGFueSkgPT4ge1xuICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpsaXN0YCkge1xuICAgICAgY29uc3QgbGlzdCA9IEJSRUVEUy5tYXAoKGIpID0+IGAke2IuaWR9ICgke2IubmFtZS5ydX0pJHtiLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWApLmpvaW4oXCIsIFwiKTtcbiAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2WyR7UFJFRklYfV0gXHUwMEE3ciR7bGlzdH1gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmJyZWVkYCkge1xuICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgIGNvbnN0IGJyZWVkID0gZ2V0QnJlZWQoZXZlbnQubWVzc2FnZS50cmltKCkpO1xuICAgICAgaWYgKCFicmVlZCkge1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Y1ske1BSRUZJWH1dIFx1MDQxRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCOiAke2V2ZW50Lm1lc3NhZ2V9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7YnJlZWQuaWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTdhWyR7UFJFRklYfV0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHticmVlZC5uYW1lLnJ1fWApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06bnBjYCkge1xuICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgIGNvbnN0IG5wYyA9IGV2ZW50Lm1lc3NhZ2UudHJpbSgpID09PSBcImZhcnJpZXJcIiA/IFwiaHM6ZmFycmllclwiIDogXCJoczp0cmFkZXJcIjtcbiAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkobnBjLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBOUEMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEOiAke25wY31gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmhlbHBgKSB7XG4gICAgICB3b3JsZC5zZW5kTWVzc2FnZShcIlx1MDBBNzZbaHNdIFx1MDBBN3IvaG9yc2UgXHUyMDE0IFx1MDQzRFx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzAsIFx1MDQzOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSAvc2NyaXB0ZXZlbnQgaHM6bGlzdCwgaHM6YnJlZWQgPGlkPiwgaHM6bnBjIHRyYWRlcnxmYXJyaWVyLCBoczpoZWxwXCIpO1xuICAgIH1cbiAgfSxcbiAgeyBuYW1lc3BhY2VzOiBbUFJFRklYXSB9LFxuKTtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShcIlx1MDBBNzdbXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDRCIFx1MDQzOCBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBdIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzggXHUwNDNEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUyMDE0IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDIuIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcdTA0MzVcdTA0NDIgXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwLCBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQyIFx1MDQzQ1x1MDQzRVx1MDQzMVx1MDQzRVx1MDQzMiwgXHUwNDIwXHUwNDNFXHUwNDMzIFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ1MVx1MDQ0MiBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0NDUgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDNFXHUwNDMyLlwiKTtcbn0sIDEwMCk7XG4iLCAie1xuICBcImJyZWVkc1wiOiBbXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFyYWJpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFyYWJpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzIyLCAyNl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI4LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjldLFxuICAgICAgXCJzY2FsZVwiOiAwLjk2LFxuICAgICAgXCJzbG90c1wiOiA5LFxuICAgICAgXCJ3YXRlclwiOiAwLjcsXG4gICAgICBcInRhbWVcIjogWzMsIDVdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJtYW5ldXZlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IC0wLjAyLCBcInNhdFwiOiAxLjIsIFwidmFsXCI6IDAuOTUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFraGFsX3Rla2VcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0NDVcdTA0MzBcdTA0M0JcdTA0NDJcdTA0MzVcdTA0M0FcdTA0MzhcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFraGFsLVRla2VcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzIwLCAyNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAyLFxuICAgICAgXCJzbG90c1wiOiA5LFxuICAgICAgXCJ3YXRlclwiOiAwLjQ1LFxuICAgICAgXCJ0YW1lXCI6IFs0LCA2XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpzdWdhcl9jdWJlXCIsXG4gICAgICBcInBlcmtcIjogXCJzaGltbWVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wNCwgXCJzYXRcIjogMS42LCBcInZhbFwiOiAxLjkgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImZyaWVzaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI0XHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJGcmllc2lhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzAsIDM0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjQsIDAuMzBdLFxuICAgICAgXCJqdW1wXCI6IFswLjU1LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wOCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3dlZXRfY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJkYXJrX3Jlc2lzdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4xMiwgXCJ2YWxcIjogMC40MiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwic2hpcmVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjhcdTA0MzBcdTA0MzlcdTA0NDBcIiwgXCJlblwiOiBcIlNoaXJlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFs0NiwgNTJdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xMSwgMC4xNV0sXG4gICAgICBcImp1bXBcIjogWzAuNCwgMC41Ml0sXG4gICAgICBcInNjYWxlXCI6IDEuMjQsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAwLjgsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImJyZWFkXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMC45NSwgXCJ2YWxcIjogMC42MiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiY2x5ZGVzZGFsZVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxQVx1MDQzQlx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzOVx1MDQzQlwiLCBcImVuXCI6IFwiQ2x5ZGVzZGFsZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDAsIDQ0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTMsIDAuMTddLFxuICAgICAgXCJqdW1wXCI6IFswLjQyLCAwLjU1XSxcbiAgICAgIFwic2NhbGVcIjogMS4xOCxcbiAgICAgIFwic2xvdHNcIjogMjcsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiYXBwbGVcIixcbiAgICAgIFwicGVya1wiOiBcInJhbVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDEsIFwic2F0XCI6IDEuMzUsIFwidmFsXCI6IDEuMjUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcIm11c3RhbmdcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUNcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzNcIiwgXCJlblwiOiBcIk11c3RhbmdcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI3LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAwLjc1LFxuICAgICAgXCJ0YW1lXCI6IFs1LCA4XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfc2hlYWZcIixcbiAgICAgIFwicGVya1wiOiBcInBsYWluc1wiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDEsIFwic2F0XCI6IDAuNjUsIFwidmFsXCI6IDEuMDUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFwcGFsb29zYVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQzRlx1MDQzRlx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQzMFwiLCBcImVuXCI6IFwiQXBwYWxvb3NhXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNCwgMjhdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNSwgMC4zMV0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTIsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMiwgNF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJhZ2lsZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7XG4gICAgICAgIFwiaHVlXCI6IDAuMDgsXG4gICAgICAgIFwic2F0XCI6IDAuMjIsXG4gICAgICAgIFwidmFsXCI6IDIuNixcbiAgICAgICAgXCJwYXR0ZXJuXCI6IFwic3BvdHNcIixcbiAgICAgICAgXCJkZW5zaXR5XCI6IDAuMTYsXG4gICAgICAgIFwic3BvdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuNCwgXCJ2YWxcIjogMC4yOCB9XG4gICAgICB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiYW5kYWx1c2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiQW5kYWx1c2lhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjQsIDAuMzBdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuOF0sXG4gICAgICBcInNjYWxlXCI6IDEuMDQsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAwLjgsXG4gICAgICBcInRhbWVcIjogWzMsIDVdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOm9hdF9tYXNoXCIsXG4gICAgICBcInBlcmtcIjogXCJicmF2ZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wNywgXCJ2YWxcIjogMS43LCBcInBhdHRlcm5cIjogXCJkYXBwbGVcIiwgXCJkZW5zaXR5XCI6IDAuMzQgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImljZWxhbmRpY1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiSWNlbGFuZGljXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xOCwgMC4yNF0sXG4gICAgICBcImp1bXBcIjogWzAuNSwgMC42NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuNCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6Y2xvdmVyXCIsXG4gICAgICBcInBlcmtcIjogXCJ0b2x0XCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wNywgXCJzYXRcIjogMC45LCBcInZhbFwiOiAxLjc1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJoYWZsaW5nZXJcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjVcdTA0MzBcdTA0MzlcdTA0NDRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzNcdTA0MzVcdTA0NDBcIiwgXCJlblwiOiBcIkhhZmxpbmdlclwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjJdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuNzVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjkyLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAyXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJzdWdhclwiLFxuICAgICAgXCJwZXJrXCI6IFwibW91bnRhaW5cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMDUsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS4zNSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwidW5pY29yblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1wiLCBcImVuXCI6IFwiVW5pY29yblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzQsIDM4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjc1LCAwLjk1XSxcbiAgICAgIFwic2NhbGVcIjogMC45NSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2FwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJoZWFsX3JpZGVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDMsIFwidmFsXCI6IDMuMiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwicGVnYXN1c1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MVwiLCBcImVuXCI6IFwiUGVnYXN1c1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjgsIDMyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjg1LCAxLjA1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJnbGlkZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjA4LCBcInZhbFwiOiAyLjQgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImluZmVybmFsXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDE4XHUwNDNEXHUwNDQ0XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFwiLCBcImVuXCI6IFwiSW5mZXJuYWwgU3RlZWRcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCA0MF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI4LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjg1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wNSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuMSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2FwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJmaXJlXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAzLCBcInNhdFwiOiAxLjQsIFwidmFsXCI6IDAuNTUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBoYW50b21fc3RlZWRcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUJcdTA0NDNcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ0XHUwNDMwXHUwNDNEXHUwNDQyXHUwNDNFXHUwNDNDXCIsIFwiZW5cIjogXCJNb29ubGl0IFBoYW50b21cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI2LCAwLjMyXSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjg1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMC45LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJuaWdodFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC42LCBcInNhdFwiOiAwLjUsIFwidmFsXCI6IDEuMyB9XG4gICAgfVxuICBdXG59XG4iLCAiaW1wb3J0IGRhdGEgZnJvbSBcIi4vYnJlZWRzLmpzb25cIjtcblxuZXhwb3J0IGludGVyZmFjZSBCcmVlZCB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWU6IHsgcnU6IHN0cmluZzsgZW46IHN0cmluZyB9O1xuICBoZWFsdGg6IFtudW1iZXIsIG51bWJlcl07XG4gIHNwZWVkOiBbbnVtYmVyLCBudW1iZXJdO1xuICBqdW1wOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzY2FsZTogbnVtYmVyO1xuICBzbG90czogbnVtYmVyO1xuICB3YXRlcjogbnVtYmVyO1xuICB0YW1lOiBbbnVtYmVyLCBudW1iZXJdO1xuICBmYXZvcml0ZTogc3RyaW5nO1xuICBwZXJrOiBzdHJpbmc7XG4gIG15dGhpY2FsOiBib29sZWFuO1xuICBjb2F0OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbn1cblxuZXhwb3J0IGNvbnN0IE5BTUVTUEFDRSA9IFwiaHNcIjtcblxuZXhwb3J0IGNvbnN0IEJSRUVEUzogcmVhZG9ubHkgQnJlZWRbXSA9IGRhdGEuYnJlZWRzIGFzIHVua25vd24gYXMgQnJlZWRbXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkRW50aXR5SWQoYnJlZWQ6IEJyZWVkKTogc3RyaW5nIHtcbiAgcmV0dXJuIGAke05BTUVTUEFDRX06JHticmVlZC5pZH1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0QnJlZWQoaWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIEJSRUVEUy5maW5kKChiKSA9PiBiLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZE9mRW50aXR5KHR5cGVJZDogc3RyaW5nKTogQnJlZWQgfCB1bmRlZmluZWQge1xuICBpZiAoIXR5cGVJZC5zdGFydHNXaXRoKGAke05BTUVTUEFDRX06YCkpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiBnZXRCcmVlZCh0eXBlSWQuc2xpY2UoTkFNRVNQQUNFLmxlbmd0aCArIDEpKTtcbn1cblxuZXhwb3J0IGNvbnN0IE1ZVEhJQ0FMX0JSRUVEUzogcmVhZG9ubHkgQnJlZWRbXSA9IEJSRUVEUy5maWx0ZXIoKGIpID0+IGIubXl0aGljYWwpO1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IG9wZW5Ib3JzZU1lbnUsIG9wZW5UcmFkZXJNZW51LCBvcGVuRmFycmllck1lbnUsIHNob3dTY3JvbGwgfSBmcm9tIFwiLi91aVwiO1xuaW1wb3J0IHsgc2hvd0JvbmRDaGFuZ2UgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5cbmNvbnN0IEJSRUVESU5HX0ZPT0RTID0gbmV3IFNldChbXCJoczpvYXRfbWFzaFwiLCBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsIFwiaHM6c3VnYXJfY3ViZVwiLCBcImhzOnN3ZWV0X2NhcnJvdFwiXSk7XG5cbmZ1bmN0aW9uIGNvbnN1bWVIZWxkKHBsYXllcjogYW55LCBpdGVtU3RhY2s6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGludiA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgIGNvbnN0IGN1ciA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgIGlmIChjdXIgJiYgY3VyLnR5cGVJZCA9PT0gaXRlbVN0YWNrLnR5cGVJZCkge1xuICAgICAgaWYgKGN1ci5hbW91bnQgPiAxKSB7XG4gICAgICAgIGN1ci5hbW91bnQgLT0gMTtcbiAgICAgICAgaW52LnNldEl0ZW0oaWR4LCBjdXIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gZmF2b3JpdGVPZihoOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBpZiAoYnIpIHJldHVybiBici5mYXZvcml0ZTtcbiAgcmV0dXJuIFMuQlJFRURfRk9PRFtoLnR5cGVJZF0gPz8gXCJtaW5lY3JhZnQ6YXBwbGVcIjtcbn1cblxuZnVuY3Rpb24gdHJ5QnJlZWQocGxheWVyOiBhbnksIGg6IGFueSwgaXRlbUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgaWYgKCFCUkVFRElOR19GT09EUy5oYXMoaXRlbUlkKSkgcmV0dXJuIGZhbHNlO1xuICBpZiAoUy5pc0JhYnkoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybiBmYWxzZTtcbiAgaWYgKCFTLmlzVGFtZWQoaCkpIHJldHVybiBmYWxzZTtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3Qgb3RoZXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAuZmluZCgoZTogYW55KSA9PiB7XG4gICAgICBpZiAoZS5pZCA9PT0gaC5pZCB8fCBTLmlzQmFieShlKSB8fCAhUy5pc1RhbWVkKGUpIHx8IGUuaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gICAgICBpZiAoZS50eXBlSWQgPT09IFwibWluZWNyYWZ0Om11bGVcIiB8fCBlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6ZG9ua2V5XCIpIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IHQgPSBTLmdldE51bShlLCBcImhzOmJyZWRfcmVhZHlcIiwgMCk7XG4gICAgICByZXR1cm4gbm93IC0gdCA8IDIwMDAwICYmIG5vdyAtIHQgPiAxMDAwO1xuICAgIH0pO1xuICBpZiAob3RoZXIpIHtcbiAgICAvLyB2YW5pbGxhLXN0eWxlIDUwLzUwIGJyZWVkIGluaGVyaXRhbmNlIHdpdGhvdXQgaHlicmlkc1xuICAgIGNvbnN0IGEgPSBicmVlZE9mRW50aXR5KG90aGVyLnR5cGVJZCk7XG4gICAgY29uc3QgYiA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIGxldCBjaGlsZFR5cGUgPSBcIm1pbmVjcmFmdDpob3JzZVwiO1xuICAgIGlmIChhIHx8IGIpIHtcbiAgICAgIGNvbnN0IHBpY2sgPSBNYXRoLnJhbmRvbSgpIDwgMC41ID8gYSA/PyBiIDogYiA/PyBhO1xuICAgICAgaWYgKHBpY2spIGNoaWxkVHlwZSA9IGBoczoke3BpY2suaWR9YDtcbiAgICB9XG4gICAgY29uc3QgbG9jID0ge1xuICAgICAgeDogKGgubG9jYXRpb24ueCArIG90aGVyLmxvY2F0aW9uLngpIC8gMixcbiAgICAgIHk6IE1hdGgubWF4KGgubG9jYXRpb24ueSwgb3RoZXIubG9jYXRpb24ueSksXG4gICAgICB6OiAoaC5sb2NhdGlvbi56ICsgb3RoZXIubG9jYXRpb24ueikgLyAyLFxuICAgIH07XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGJhYnkgPSBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGNoaWxkVHlwZSwgbG9jKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGJhYnkudHJpZ2dlckV2ZW50KFwibWluZWNyYWZ0OmVudGl0eV9ib3JuXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgYmFieS5zZXREeW5hbWljUHJvcGVydHkoUy5LLnBhcmVudHMsIGAke1MuZW50aXR5TmFtZShvdGhlcil9ICgke1MuYnJlZWRMYWJlbChvdGhlcil9KSArICR7Uy5lbnRpdHlOYW1lKGgpfSAoJHtTLmJyZWVkTGFiZWwoaCl9KWApO1xuICAgICAgUy5hc3NpZ25UcmFpdChiYWJ5KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYnJlYXRoXCIpO1xuICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4zLCB6OiBsb2MueiB9KTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQTogJHtTLmJyZWVkTGFiZWwoYmFieSl9IWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIG90aGVyLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgRGF0ZS5ub3coKSk7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzlFIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDNBIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MzZcdTA0MzUgXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGZlZWRIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtU3RhY2s6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBpZiAoZG93bmVkKSB7XG4gICAgaWYgKCFTLkZPT0RTW2lkXSAmJiBpZCAhPT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIpIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDIVwiKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWF4KDEsIGhwLmVmZmVjdGl2ZU1heCAvIDIpKTtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmRvd25lZCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdW5kZWZpbmVkKTtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCEgXHUwNDE2XHUwNDM4XHUwNDM3XHUwNDNEXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDMuYCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgLy8gY3VyZSB6b21iaWUgaG9yc2VcbiAgaWYgKGgudHlwZUlkID09PSBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIiAmJiAoaWQgPT09IFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiIHx8IGlkID09PSBcImhzOm9hdF9tYXNoXCIpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG9yaWcgPSAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBuYW1lVGFnID0gaC5uYW1lVGFnO1xuICAgICAgY29uc3QgdHJ1c3QgPSBTLmdldE51bShoLCBTLksudHJ1c3QsIDEpO1xuICAgICAgY29uc3QgY3VyZWQgPSBoLmRpbWVuc2lvbi5zcGF3bkVudGl0eShvcmlnLCBsb2MpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY3VyZWQudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fdGFtZV9hZHVsdFwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIFMubWFya1RhbWVkKGN1cmVkKTtcbiAgICAgIGN1cmVkLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgICAgUy5zZXROdW0oY3VyZWQsIFMuSy50cnVzdCwgdHJ1c3QpO1xuICAgICAgaWYgKG5hbWVUYWcpIGN1cmVkLm5hbWVUYWcgPSBuYW1lVGFnO1xuICAgICAgaC5yZW1vdmUoKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMiwgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4IFx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDM4XHUwNDQxXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke1MuYnJlZWRMYWJlbChjdXJlZCl9IWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIGNvbnN0IGZvb2QgPSBTLkZPT0RTW2lkXTtcbiAgaWYgKCFmb29kKSByZXR1cm4gZmFsc2U7XG4gIC8vIGJyZWVkaW5nICh0YW1lZCBhZHVsdHMpXG4gIGlmICh0cnlCcmVlZChwbGF5ZXIsIGgsIGlkKSkge1xuICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IGhwOiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgaWYgKGhwICYmIGhwLmN1cnJlbnRWYWx1ZSA8IGhwLmVmZmVjdGl2ZU1heCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWluKGhwLmVmZmVjdGl2ZU1heCwgaHAuY3VycmVudFZhbHVlICsgZm9vZC5oZWFsKSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyAxNSkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy50aGlyc3QsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKSArIDYpKTtcbiAgICBpZiAoUy5pc0JhYnkoaCkpIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5mb2FsRmVkLCBTLmdldE51bShoLCBTLksuZm9hbEZlZCwgMCkgKyAxKTtcbiAgICB9XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIGlmIChTLmlzVGFtZWQoaCkpIHtcbiAgICAgIGNvbnN0IGZhdiA9IGZhdm9yaXRlT2YoaCk7XG4gICAgICBjb25zdCBvbGRMZXZlbCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGZhdiA9PT0gaWQgPyBmb29kLmJvbmQgKiAyIDogZm9vZC5ib25kO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIGdhaW4pKTtcbiAgICAgIGlmICghaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgICAgc2hvd0JvbmRDaGFuZ2UocGxheWVyLCBoLCBvbGRMZXZlbCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5taW4oNC45LCBTLmJvbmRPZihoKSArIGZvb2QuYm9uZCAqIChmYXZvcml0ZU9mKGgpID09PSBpZCA/IDIgOiAxKSAqIDAuNikpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuYnJlZWRMYWJlbChoKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQSBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0MzU6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfSAoXHUwNDQxXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQ0QylgKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JbnRlcmFjdEVudGl0eShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnBsYXllcjtcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0O1xuICBpZiAoIXBsYXllciB8fCAhdGFyZ2V0KSByZXR1cm47XG4gIHRyeSB7XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6dHJhZGVyXCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmZhcnJpZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghUy5pc0hvcnNlRW50aXR5KHRhcmdldCkpIHJldHVybjtcbiAgICBTLmFzc2lnblRyYWl0KHRhcmdldCk7XG4gICAgaWYgKHBsYXllci5pc1NuZWFraW5nKSB7XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IG9wZW5Ib3JzZU1lbnUocGxheWVyLCB0YXJnZXQpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaGVsZCA9IGV2Lml0ZW1TdGFjaztcbiAgICBpZiAoaGVsZCkge1xuICAgICAgZmVlZEhvcnNlKHBsYXllciwgdGFyZ2V0LCBoZWxkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHJlbGVhc2VMYXNzbyhwbGF5ZXI6IGFueSk6IGJvb2xlYW4ge1xuICBsZXQgcmVsZWFzZWQgPSBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xhc3NvZWRcIl0gfSk7XG4gICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgIGlmIChlLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSkgPT09IHBsYXllci5pZCkge1xuICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCB1bmRlZmluZWQpO1xuICAgICAgICByZWxlYXNlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAocmVsZWFzZWQpIHtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MUJcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNFLlwiKTtcbiAgfVxuICByZXR1cm4gcmVsZWFzZWQ7XG59XG5cbmZ1bmN0aW9uIHVzZUxhc3NvKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGlmIChyZWxlYXNlTGFzc28ocGxheWVyKSkgcmV0dXJuO1xuICBsZXQgaGl0czogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBoaXRzID0gcGxheWVyLmdldEVudGl0aWVzRnJvbVZpZXdEaXJlY3Rpb24oeyBtYXhEaXN0YW5jZTogMTQgfSk7XG4gIH0gY2F0Y2gge1xuICAgIGhpdHMgPSBbXTtcbiAgfVxuICBmb3IgKGNvbnN0IGhpdCBvZiBoaXRzKSB7XG4gICAgY29uc3QgZSA9IGhpdC5lbnRpdHk7XG4gICAgaWYgKCFlIHx8IFMuTEFTU09fREVOWS5oYXMoZS50eXBlSWQpKSBjb250aW51ZTtcbiAgICBpZiAoUy5IT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpKSByZXR1cm47XG4gICAgaWYgKCFTLkxBU1NPX0FMTE9XLmluY2x1ZGVzKGUudHlwZUlkKSkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGUuYWRkVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCBwbGF5ZXIuaWQpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVBMiBcdTA0MUZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0M0RcdTA0M0UhIFx1MDQxOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNFXHUwNDQyXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDLlwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI2XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzRFx1MDQzNSBcdTA0M0RcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzAgKFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDM3XHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQ0QykuXCIpO1xuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmJvd1wiKTtcbn1cblxuZnVuY3Rpb24gY3ljbGVHYWl0KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZyA9IChNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSkgKyAxKSAlIDQ7XG4gIFMuc2V0TnVtKGgsIFMuSy5nYWl0LCBnKTtcbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5jbGlja1wiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW2ddfWApO1xufVxuXG5mdW5jdGlvbiB0cnlSYW0ocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBoZWF2eSA9IGJyICYmIChici5wZXJrID09PSBcInJhbVwiIHx8IGJyLmlkID09PSBcImFuZGFsdXNpYW5cIik7XG4gIGlmICghaGVhdnkpIHJldHVybjtcbiAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgbGlzdCA9IGguZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiA1IH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gIGNvbnN0IGZ4ID0gLU1hdGguc2luKHJvdCk7XG4gIGNvbnN0IGZ6ID0gTWF0aC5jb3Mocm90KTtcbiAgbGV0IGhpdCA9IGZhbHNlO1xuICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgIGlmIChlLmlkID09PSBoLmlkIHx8IGUuaWQgPT09IHBsYXllci5pZCkgY29udGludWU7XG4gICAgaWYgKFMuSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKSB8fCBlLnR5cGVJZCA9PT0gXCJoczpjYXJ0XCIgfHwgZS50eXBlSWQgPT09IFwiaHM6Y2FycmlhZ2VcIiB8fCBlLnR5cGVJZCA9PT0gXCJoczpwbG93XCIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGR4ID0gZS5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgIGNvbnN0IGR6ID0gZS5sb2NhdGlvbi56IC0gaC5sb2NhdGlvbi56O1xuICAgIGNvbnN0IGRvdCA9IGR4ICogZnggKyBkeiAqIGZ6O1xuICAgIGlmIChkb3QgPCAwLjUpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBlLmFwcGx5S25vY2tiYWNrKHsgeDogKGR4IC8gTWF0aC5tYXgoMSwgZG90KSkgKiAxLjYgKyBmeCAqIDEuMiwgejogKGR6IC8gTWF0aC5tYXgoMSwgZG90KSkgKiAxLjYgKyBmeiAqIDEuMiB9LCAwLjUpO1xuICAgICAgZS5hcHBseURhbWFnZSg2LCB7IGNhdXNlOiBcImVudGl0eUF0dGFja1wiLCBkYW1hZ2luZ0VudGl0eTogcGxheWVyIH0pO1xuICAgICAgaGl0ID0gdHJ1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBpZiAoaGl0KSB7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCArIGZ4ICogMS41LCB5OiBoLmxvY2F0aW9uLnkgKyAxLCB6OiBoLmxvY2F0aW9uLnogKyBmeiAqIDEuNSB9KTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmF0dGFja1wiKTtcbiAgfVxufVxuXG5mdW5jdGlvbiB1c2VIb3JuKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRpbSA9IHBsYXllci5kaW1lbnNpb247XG4gIGxldCBib3VuZDogYW55IHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGJvdW5kID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDk2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSkuZmluZCgoZTogYW55KSA9PiB7XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICAgICAgcmV0dXJuIGJyICYmIGJyLm15dGhpY2FsICYmIFMuaXNUYW1lZChlKTtcbiAgICB9KTtcbiAgfSBjYXRjaCB7XG4gICAgYm91bmQgPSB1bmRlZmluZWQ7XG4gIH1cbiAgaWYgKGJvdW5kKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJvdCA9IHBsYXllci5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICBib3VuZC50ZWxlcG9ydCh7IHg6IHBsYXllci5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDMsIHk6IHBsYXllci5sb2NhdGlvbi55LCB6OiBwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiAzIH0pO1xuICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgYm91bmQubG9jYXRpb24pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhaWQuaG9yblwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggJHtTLmVudGl0eU5hbWUoYm91bmQpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDIwXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDNDIWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBiciA9IE1ZVEhJQ0FMX0JSRUVEU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBNWVRISUNBTF9CUkVFRFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgY29uc3Qgcm90ID0gcGxheWVyLmdldFJvdGF0aW9uKCkueSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICBjb25zdCBsb2MgPSB7IHg6IHBsYXllci5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDQsIHk6IHBsYXllci5sb2NhdGlvbi55LCB6OiBwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguY29zKHJvdCkgKiA0IH07XG4gICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCBsb2MpO1xuICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgUy5tYXJrVGFtZWQoZSk7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgUy5zZXROdW0oZSwgUy5LLnRydXN0LCAzKTtcbiAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYWlkLmhvcm5cIik7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNCOiAke2JyLm5hbWUucnV9IWApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB1c2VDYXJ0KHBsYXllcjogYW55LCBpdGVtSWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBlbnRpdHlJZCA9IGl0ZW1JZCA9PT0gXCJoczpjYXJ0XCIgPyBcImhzOmNhcnRcIiA6IGl0ZW1JZCA9PT0gXCJoczpjYXJyaWFnZVwiID8gXCJoczpjYXJyaWFnZVwiIDogXCJoczpwbG93XCI7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgIGNvbnN0IGNhcnQgPSBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGVudGl0eUlkLCB7IHg6IGxvYy54LCB5OiBsb2MueSwgejogbG9jLnogfSk7XG4gICAgY29uc3QgcmlkaW5nID0gcGxheWVyLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgIGxldCBob3JzZSA9IHJpZGluZz8uZW50aXR5UmlkaW5nT247XG4gICAgaWYgKCFob3JzZSB8fCAhUy5pc0hvcnNlRW50aXR5KGhvcnNlKSkge1xuICAgICAgaG9yc2UgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbmQoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgICB9XG4gICAgaWYgKGhvcnNlKSB7XG4gICAgICBob3JzZS5zZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIsIGNhcnQuaWQpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REVERSAke1MuZW50aXR5TmFtZShjYXJ0KX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAuIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RSBcdTA0MzggXHUwNDM4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH1cbiAgICBwbGF5ZXIucGxheVNvdW5kKFwiYmxvY2sud29vZC5wbGFjZVwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSXRlbVVzZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnNvdXJjZTtcbiAgY29uc3QgaXRlbVN0YWNrID0gZXYuaXRlbVN0YWNrO1xuICBpZiAoIXBsYXllciB8fCAhaXRlbVN0YWNrKSByZXR1cm47XG4gIGNvbnN0IGlkID0gaXRlbVN0YWNrLnR5cGVJZDtcbiAgdHJ5IHtcbiAgICBpZiAoaWQgPT09IFwiaHM6d2hpcFwiKSB7XG4gICAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgICBjb25zdCBoID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICAgIGlmIChoICYmIFMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICBjeWNsZUdhaXQocGxheWVyLCBoKTtcbiAgICAgICAgdHJ5UmFtKHBsYXllciwgaCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgICAuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICAgICAgICBpZiAobmVhcikgY3ljbGVHYWl0KHBsYXllciwgbmVhcik7XG4gICAgICAgIGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQy5cIik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpsYXNzb1wiKSB7XG4gICAgICB1c2VMYXNzbyhwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bXl0aGljX2hvcm5cIikge1xuICAgICAgdXNlSG9ybihwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6aG9yc2Vfc2Nyb2xsXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gc2hvd1Njcm9sbChwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNhcnRcIiB8fCBpZCA9PT0gXCJoczpjYXJyaWFnZVwiIHx8IGlkID09PSBcImhzOnBsb3dcIikge1xuICAgICAgdXNlQ2FydChwbGF5ZXIsIGlkKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCB7IGdldEJyZWVkIH07XG4iLCAiaW1wb3J0IHsgRW50aXR5LCBQbGF5ZXIsIHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIEJyZWVkLCBicmVlZE9mRW50aXR5LCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG5leHBvcnQgY29uc3QgSyA9IHtcbiAgdHJ1c3Q6IFwiaHM6dHJ1c3RcIixcbiAgc3RhbWluYTogXCJoczpzdGFtaW5hXCIsXG4gIHRoaXJzdDogXCJoczp0aGlyc3RcIixcbiAgZ2FpdDogXCJoczpnYWl0XCIsXG4gIGRvd25lZDogXCJoczpkb3duZWRcIixcbiAgaW5mZWN0ZWQ6IFwiaHM6aW5mZWN0ZWRcIixcbiAgb3JpZzogXCJoczpvcmlnXCIsXG4gIHRhbWVkOiBcImhzOnRhbWVkXCIsXG4gIHBhcmVudHM6IFwiaHM6cGFyZW50c1wiLFxuICBtb2RlOiBcImhzOm1vZGVcIixcbiAgb3duZXI6IFwiaHM6b3duZXJcIixcbiAgc2hvZTogXCJoczpzaG9lXCIsXG4gIHNob2VEdXJhOiBcImhzOnNob2VfZHVyYVwiLFxuICBsYW1wOiBcImhzOmxhbXBcIixcbiAgdGV0aGVyOiBcImhzOnRldGhlclwiLFxuICBsYXNzbzogXCJoczpsYXNzb1wiLFxuICBsYXNzb0J5OiBcImhzOmxhc3NvX2J5XCIsXG4gIHRyYWl0OiBcImhzOnRyYWl0XCIsXG4gIGZvYWxGZWQ6IFwiaHM6Zm9hbF9mZWRcIixcbiAgeHA6IFwiaHM6eHBfc3BlZWRcIixcbiAgbmFtZTogXCJoczpuYW1lXCIsXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgSE9SU0VfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDpob3JzZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIixcbiAgLi4uQlJFRURTLm1hcCgoYikgPT4gYGhzOiR7Yi5pZH1gKSxcbl0pO1xuXG5leHBvcnQgY29uc3QgVkFOSUxMQV9IT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBaT01CSUVfVFlQRVMgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlcl92MlwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0FMTE9XID0gW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnNwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpjYXZlX3NwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpwaWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp2aW5kaWNhdG9yXCIsXG4gIFwibWluZWNyYWZ0OndpdGNoXCIsXG4gIFwibWluZWNyYWZ0OnNsaW1lXCIsXG4gIFwibWluZWNyYWZ0Om1hZ21hX2N1YmVcIixcbiAgXCJtaW5lY3JhZnQ6Y293XCIsXG4gIFwibWluZWNyYWZ0OnBpZ1wiLFxuICBcIm1pbmVjcmFmdDpzaGVlcFwiLFxuICBcIm1pbmVjcmFmdDpjaGlja2VuXCIsXG4gIFwibWluZWNyYWZ0OnJhYmJpdFwiLFxuICBcIm1pbmVjcmFmdDp2aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp3b2xmXCIsXG4gIFwibWluZWNyYWZ0OmNhdFwiLFxuICBcIm1pbmVjcmFmdDp0cmFkZXJfbGxhbWFcIixcbl07XG5cbmV4cG9ydCBjb25zdCBMQVNTT19ERU5ZID0gbmV3IFNldChbXG4gIFwibWluZWNyYWZ0OndhcmRlblwiLFxuICBcIm1pbmVjcmFmdDppcm9uX2dvbGVtXCIsXG4gIFwibWluZWNyYWZ0OndpdGhlclwiLFxuICBcIm1pbmVjcmFmdDpjcmVlcGVyXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVybWFuXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVyX2RyYWdvblwiLFxuICBcIm1pbmVjcmFmdDpwbGF5ZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZWxkZXJfZ3VhcmRpYW5cIixcbl0pO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZvb2REZWYge1xuICBoZWFsOiBudW1iZXI7XG4gIGJvbmQ6IG51bWJlcjtcbiAgc3RhbWluYT86IG51bWJlcjtcbiAgdGhpcnN0PzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgRk9PRFM6IFJlY29yZDxzdHJpbmcsIEZvb2REZWY+ID0ge1xuICBcIm1pbmVjcmFmdDphcHBsZVwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMjUgfSxcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IHsgaGVhbDogNSwgYm9uZDogMC4zNSB9LFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogeyBoZWFsOiAzLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogeyBoZWFsOiAyLCBib25kOiAwLjE1IH0sXG4gIFwibWluZWNyYWZ0OnN1Z2FyXCI6IHsgaGVhbDogMSwgYm9uZDogMC4yIH0sXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogeyBoZWFsOiAyMCwgYm9uZDogMC40IH0sXG4gIFwiaHM6b2F0c1wiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMjUgfSxcbiAgXCJoczpjbG92ZXJcIjogeyBoZWFsOiA0LCBib25kOiAwLjMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRfc2hlYWZcIjogeyBoZWFsOiA4LCBib25kOiAwLjUgfSxcbiAgXCJoczpvYXRfbWFzaFwiOiB7IGhlYWw6IDEwLCBib25kOiAwLjcgfSxcbiAgXCJoczpzdWdhcl9jdWJlXCI6IHsgaGVhbDogMywgYm9uZDogMC41IH0sXG59O1xuXG5leHBvcnQgY29uc3QgQlJFRURfRk9PRDogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgXCJtaW5lY3JhZnQ6aG9yc2VcIjogXCJtaW5lY3JhZnQ6YXBwbGVcIixcbiAgXCJtaW5lY3JhZnQ6ZG9ua2V5XCI6IFwibWluZWNyYWZ0OndoZWF0XCIsXG4gIFwibWluZWNyYWZ0Om11bGVcIjogXCJtaW5lY3JhZnQ6Y2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCI6IFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCI6IFwibWluZWNyYWZ0OnJvdHRlbl9mbGVzaFwiLFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBTaG9lRGVmIHtcbiAgbmFtZTogc3RyaW5nO1xuICBhbXA6IG51bWJlcjtcbiAgZHVyYWJpbGl0eTogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgU0hPRVM6IFJlY29yZDxzdHJpbmcsIFNob2VEZWY+ID0ge1xuICBcImhzOmNvcHBlcl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDI1MCB9LFxuICBcImhzOmlyb25faG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTZcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiA2MDAgfSxcbiAgXCJoczpnb2xkX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMTgwIH0sXG4gIFwiaHM6ZGlhbW9uZF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxMFx1MDQzQlx1MDQzQ1x1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDE4MDAgfSxcbiAgXCJoczpuZXRoZXJpdGVfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MURcdTA0MzVcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAzMjAwIH0sXG4gIFwiaHM6d2ludGVyX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE3XHUwNDM4XHUwNDNDXHUwNDNEXHUwNDRGXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogNTAwIH0sXG4gIFwiaHM6bGlnaHRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MUJcdTA0NTFcdTA0MzNcdTA0M0FcdTA0MzBcdTA0NEZcIiwgYW1wOiAzLCBkdXJhYmlsaXR5OiAxNDAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUUkFJVFMgPSBbXG4gIHsgaWQ6IFwiYnJhdmVcIiwgcnU6IFwiXHUwNDIxXHUwNDNDXHUwNDM1XHUwNDNCXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRVx1REQ4MVwiIH0sXG4gIHsgaWQ6IFwic2h5XCIsIHJ1OiBcIlx1MDQxRlx1MDQ0M1x1MDQzM1x1MDQzQlx1MDQzOFx1MDQzMlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0RcdURDMzBcIiB9LFxuICB7IGlkOiBcImNhbG1cIiwgcnU6IFwiXHUwNDIxXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDM5XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzQ1x1REYzRlwiIH0sXG4gIHsgaWQ6IFwiZmFzdFwiLCBydTogXCJcdTA0MjBcdTA0MzVcdTA0MzdcdTA0MzJcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHUyNkExXCIgfSxcbiAgeyBpZDogXCJzdHViYm9yblwiLCBydTogXCJcdTA0MjNcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNFXHVERUE4XCIgfSxcbiAgeyBpZDogXCJmcmllbmRseVwiLCBydTogXCJcdTA0MTRcdTA0NDBcdTA0NDNcdTA0MzZcdTA0MzVcdTA0M0JcdTA0NEVcdTA0MzFcdTA0M0RcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVEQzlCXCIgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBHQUlUX05BTUVTID0gW1wiXHUwNDI4XHUwNDMwXHUwNDMzXCIsIFwiXHUwNDIwXHUwNDRCXHUwNDQxXHUwNDRDXCIsIFwiXHUwNDEzXHUwNDMwXHUwNDNCXHUwNDNFXHUwNDNGXCIsIFwiXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDRDXHUwNDM1XHUwNDQwXCJdO1xuXG5leHBvcnQgZnVuY3Rpb24gdHJhaXRPZihlOiBFbnRpdHkpOiB7IGlkOiBzdHJpbmc7IHJ1OiBzdHJpbmc7IGVtb2ppOiBzdHJpbmcgfSB7XG4gIGNvbnN0IGlkID0gKGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gXCJjYWxtXCI7XG4gIHJldHVybiBUUkFJVFMuZmluZCgodCkgPT4gdC5pZCA9PT0gaWQpID8/IFRSQUlUU1syXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFzc2lnblRyYWl0KGU6IEVudGl0eSk6IHZvaWQge1xuICBpZiAoZS5nZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCkgIT09IHVuZGVmaW5lZCkgcmV0dXJuO1xuICBjb25zdCB0ID0gVFJBSVRTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIFRSQUlUUy5sZW5ndGgpXTtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0LCB0LmlkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gZW50aXR5IG1heSBub3QgYWxsb3cgZHluYW1pYyBwcm9wZXJ0aWVzXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldE51bShlOiBFbnRpdHksIGtleTogc3RyaW5nLCBkZWY6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IHYgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShrZXkpO1xuICByZXR1cm4gdHlwZW9mIHYgPT09IFwibnVtYmVyXCIgPyB2IDogZGVmO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0TnVtKGU6IEVudGl0eSwga2V5OiBzdHJpbmcsIHZhbHVlOiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShrZXksIHZhbHVlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzSG9yc2VFbnRpdHkoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHJldHVybiBIT1JTRV9UWVBFUy5oYXMoZS50eXBlSWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNCYWJ5KGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppc19iYWJ5XCIpICE9PSB1bmRlZmluZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNUYW1lZChlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgaWYgKCFpc0hvcnNlRW50aXR5KGUpKSByZXR1cm4gZmFsc2U7XG4gIHRyeSB7XG4gICAgaWYgKGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmlzX3RhbWVkXCIpKSByZXR1cm4gdHJ1ZTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudGFtZWQpID09PSB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWFya1RhbWVkKGU6IEVudGl0eSk6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsudGFtZWQsIHRydWUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYm9uZE9mKGU6IEVudGl0eSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heCgwLCBNYXRoLm1pbig1LCBnZXROdW0oZSwgSy50cnVzdCwgMCkpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRMZXZlbChlOiBFbnRpdHkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5mbG9vcihib25kT2YoZSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYm9uZFN0YXJzKGxldmVsOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBuID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oNSwgbGV2ZWwpKTtcbiAgcmV0dXJuIFwiXHUyNjA1XCIucmVwZWF0KG4pICsgXCJcdTI2MDZcIi5yZXBlYXQoNSAtIG4pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWRMYWJlbChlOiBFbnRpdHkpOiBzdHJpbmcge1xuICBjb25zdCBiID0gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG4gIGlmIChiKSByZXR1cm4gYi5uYW1lLnJ1O1xuICBzd2l0Y2ggKGUudHlwZUlkKSB7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDpob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDpkb25rZXlcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxRVx1MDQ0MVx1MDQ1MVx1MDQzQlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6bXVsZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDFDXHUwNDQzXHUwNDNCXCI7XG4gICAgY2FzZSBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLVx1MDQ0MVx1MDQzQVx1MDQzNVx1MDQzQlx1MDQzNVx1MDQ0MlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCI6XG4gICAgICByZXR1cm4gXCJcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCI7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZERlZihlOiBFbnRpdHkpOiBCcmVlZCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVudGl0eU5hbWUoZTogRW50aXR5KTogc3RyaW5nIHtcbiAgcmV0dXJuIGUubmFtZVRhZyAmJiBlLm5hbWVUYWcubGVuZ3RoID4gMCA/IGUubmFtZVRhZyA6IGJyZWVkTGFiZWwoZSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoZWFsdGhPZihlOiBFbnRpdHkpOiB7IGN1cjogbnVtYmVyOyBtYXg6IG51bWJlciB9IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBocCA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICBpZiAoaHApIHJldHVybiB7IGN1cjogaHAuY3VycmVudFZhbHVlLCBtYXg6IGhwLmVmZmVjdGl2ZU1heCB9O1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4geyBjdXI6IDEsIG1heDogMSB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFyKHZhbHVlOiBudW1iZXIsIG1heDogbnVtYmVyLCB3aWR0aCA9IDEwKTogc3RyaW5nIHtcbiAgY29uc3QgbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKHdpZHRoLCBNYXRoLnJvdW5kKCh2YWx1ZSAvIE1hdGgubWF4KDEsIG1heCkpICogd2lkdGgpKSk7XG4gIHJldHVybiBcIlx1MDBBN2FcIiArIFwiXHUyNTg4XCIucmVwZWF0KG4pICsgXCJcdTAwQTc3XCIgKyBcIlx1MjU5MVwiLnJlcGVhdCh3aWR0aCAtIG4pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3duZXJPZihlOiBFbnRpdHkpOiBQbGF5ZXIgfCB1bmRlZmluZWQge1xuICBjb25zdCBpZCA9IGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKCFpZCkgcmV0dXJuIHVuZGVmaW5lZDtcbiAgcmV0dXJuIHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwKSA9PiBwLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1JpZGRlbihlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByaWRlcnMgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgdW5rbm93biBhcyB7IGdldFJpZGVycz86ICgpID0+IEVudGl0eVtdIH0gfCB1bmRlZmluZWQ7XG4gICAgaWYgKHJpZGVycyAmJiB0eXBlb2YgcmlkZXJzLmdldFJpZGVycyA9PT0gXCJmdW5jdGlvblwiKSByZXR1cm4gcmlkZXJzLmdldFJpZGVycygpLmxlbmd0aCA+IDA7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJpZGVyT2YoZTogRW50aXR5KTogUGxheWVyIHwgdW5kZWZpbmVkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIHRyeSB7XG4gICAgICBpZiAocC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpKSB7XG4gICAgICAgIGNvbnN0IHJjID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkZWFibGVcIikgYXMgdW5rbm93biBhcyB7IGdldFJpZGVycz86ICgpID0+IEVudGl0eVtdIH0gfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChyYyAmJiB0eXBlb2YgcmMuZ2V0UmlkZXJzID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICBpZiAocmMuZ2V0UmlkZXJzKCkuc29tZSgocikgPT4gci5pZCA9PT0gcC5pZCkpIHJldHVybiBwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJvbmREZWYoZTogRW50aXR5KTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gYnJlZWRPZkVudGl0eShlLnR5cGVJZCkgPz8gKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDpob3JzZVwiID8gZ2V0QnJlZWQoXCJhcmFiaWFuXCIpIDogdW5kZWZpbmVkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNwZWVkSG9yaXpvbnRhbChlOiBFbnRpdHkpOiBudW1iZXIge1xuICB0cnkge1xuICAgIGNvbnN0IHYgPSBlLmdldFZlbG9jaXR5KCk7XG4gICAgcmV0dXJuIE1hdGguc3FydCh2LnggKiB2LnggKyB2LnogKiB2LnopO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gMDtcbiAgfVxufVxuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEsIE1vZGFsRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuZnVuY3Rpb24gY29udGFpbmVyT2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvdW50SXRlbShwOiBhbnksIHR5cGVJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgY29uc3QgYyA9IGNvbnRhaW5lck9mKHApO1xuICBpZiAoIWMpIHJldHVybiAwO1xuICBsZXQgbiA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoaXQgJiYgaXQudHlwZUlkID09PSB0eXBlSWQpIG4gKz0gaXQuYW1vdW50O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiBuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdGFrZUl0ZW0ocDogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICBpZiAoY291bnRJdGVtKHAsIHR5cGVJZCkgPCBjb3VudCkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocCk7XG4gIGlmICghYykgcmV0dXJuIGZhbHNlO1xuICBsZXQgbGVmdCA9IGNvdW50O1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZSAmJiBsZWZ0ID4gMDsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKCFpdCB8fCBpdC50eXBlSWQgIT09IHR5cGVJZCkgY29udGludWU7XG4gICAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obGVmdCwgaXQuYW1vdW50KTtcbiAgICAgIGlmIChpdC5hbW91bnQgPiB0YWtlKSB7XG4gICAgICAgIGl0LmFtb3VudCAtPSB0YWtlO1xuICAgICAgICBjLnNldEl0ZW0oaSwgaXQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICB9XG4gICAgICBsZWZ0IC09IHRha2U7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGxlZnQgPT09IDA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnaXZlSXRlbShwOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudCA9IDEpOiB2b2lkIHtcbiAgY29uc3QgYyA9IGNvbnRhaW5lck9mKHApO1xuICBpZiAoIWMpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBjLmFkZEl0ZW0obmV3IEl0ZW1TdGFjayh0eXBlSWQsIGNvdW50KSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuSG9yc2VNZW51KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICBjb25zdCBib25kID0gUy5ib25kT2YoaCk7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKTtcbiAgY29uc3QgZ2FpdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKTtcbiAgY29uc3Qgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgY29uc3QgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgY29uc3QgYm9vdCA9IFMuZ2V0TnVtKGgsIFMuSy54cCwgMCk7XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IHBhcmVudHMgPSAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnBhcmVudHMpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gXCJcdTIwMTRcIjtcbiAgY29uc3QgZG93bmVkID0gaC5oYXNUYWcoXCJoc19kb3duZWRcIik7XG4gIGNvbnN0IG1vZGUgPSAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gXCJmcmVlXCI7XG4gIGNvbnN0IG1vZGVSdSA9IG1vZGUgPT09IFwiZm9sbG93XCIgPyBcIlx1MDQxOFx1MDQzNFx1MDQ0Mlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIiA6IG1vZGUgPT09IFwic3RheVwiID8gXCJcdTA0MTZcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDQxXHUwNDRDXCIgOiBcIlx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcIjtcblxuICBjb25zdCBib2R5ID0gW1xuICAgIGBcdTAwQTdsXHVEODNEXHVEQzBFICR7Uy5lbnRpdHlOYW1lKGgpfWAsXG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke1MuYnJlZWRMYWJlbChoKX0ke2JyICYmIGJyLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWAsXG4gICAgYCR7dHJhaXQuZW1vaml9IFx1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogXHUwMEE3ZiR7dHJhaXQucnV9YCxcbiAgICBgXHUyNzY0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7Uy5ib25kU3RhcnMobHZsKX0gXHUwMEE3Nygke2JvbmQudG9GaXhlZCgxKX0vNSlgLFxuICAgIGBcdUQ4M0RcdURDNkEgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfWAsXG4gICAgYFx1Mjc2NCBcdTA0MTdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NENcdTA0MzU6IFx1MDBBN2Yke01hdGguY2VpbChocC5jdXIpfS8ke01hdGguY2VpbChocC5tYXgpfWAsXG4gICAgYFx1MjZBMSBcdTA0MTJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzhcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke01hdGgucm91bmQoc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDQTcgXHUwNDE2XHUwNDMwXHUwNDM2XHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtNYXRoLnJvdW5kKHRoaXJzdCl9JWAsXG4gICAgYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6IFx1MDBBN2Yke1MuR0FJVF9OQU1FU1tnYWl0XX0gXHUwMEE3N3wgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHttb2RlUnV9YCxcbiAgICBgXHVEODNDXHVERkM2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMDogXHUwMEE3Zlx1MDQ0M1x1MDQ0MC4gJHtNYXRoLmZsb29yKGJvb3QgLyAxMCkgKyAxfSAoJHtNYXRoLmZsb29yKGJvb3QgJSAxMCl9LzEwKWAsXG4gICAgYFx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6IFx1MDBBN2Yke3Nob2UgPyBgJHtzaG9lLm5hbWV9ICgke1MuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgc2hvZS5kdXJhYmlsaXR5KX0pYCA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCxcbiAgICBkb3duZWQgPyBcIlx1MDBBN2NcdTJCNTAgXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCEgXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQzNVx1MDQ1MSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0Qy5cIiA6IFwiXCIsXG4gIF1cbiAgICAuZmlsdGVyKChsKSA9PiBsLmxlbmd0aCA+IDApXG4gICAgLmpvaW4oXCJcXG5cIik7XG5cbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHVEODNEXHVEQ0NCIFx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIilcbiAgICAuYm9keShib2R5KVxuICAgIC5idXR0b24oYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW2dhaXRdfWApXG4gICAgLmJ1dHRvbihgXHVEODNFXHVEREVEIFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogJHttb2RlUnV9YClcbiAgICAuYnV0dG9uKFwiXHVEODNEXHVEQzk2IFx1MDQxRlx1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiKVxuICAgIC5idXR0b24oXCJcdTI3MEYgXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDXCIpXG4gICAgLmJ1dHRvbihcIlx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMgKFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM1KVwiKVxuICAgIC5idXR0b24oXCJcdUQ4M0RcdURERDEgXHUwNDIxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0M1wiKVxuICAgIC5idXR0b24oXCJcdUQ4M0VcdUREOTggXHUwNDEyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEIgKFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSA0KylcIilcbiAgICAuYnV0dG9uKFwiXHUyNzRDIFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsID09PSAwKSB7XG4gICAgICAgICAgY29uc3QgbmcgPSAoZ2FpdCArIDEpICUgNDtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuZ2FpdCwgbmcpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNyBcdTA0MTBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDA6ICR7Uy5HQUlUX05BTUVTW25nXX1gKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDEpIHtcbiAgICAgICAgICBjb25zdCBuZXh0ID0gbW9kZSA9PT0gXCJmb2xsb3dcIiA/IFwic3RheVwiIDogbW9kZSA9PT0gXCJzdGF5XCIgPyBcImZyZWVcIiA6IFwiZm9sbG93XCI7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUsIG5leHQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgICBjb25zdCBydSA9IG5leHQgPT09IFwiZm9sbG93XCIgPyBcIlx1MDQxOFx1MDQzNFx1MDQ0Mlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIiA6IG5leHQgPT09IFwic3RheVwiID8gXCJcdTA0MTZcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDQxXHUwNDRDXCIgOiBcIlx1MDQxRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcIjtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREVEIFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogJHtydX1gKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDIpIHtcbiAgICAgICAgICBjb25zdCBvbGQgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgMC4xNSkpO1xuICAgICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgICAgICBjb25zdCBubCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICAgIGlmIChubCAhPT0gb2xkKSBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk2IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNTogJHtTLmJvbmRTdGFycyhubCl9YCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSAzKSB7XG4gICAgICAgICAgY29uc3QgbWYgPSBuZXcgTW9kYWxGb3JtRGF0YSgpLnRpdGxlKFwiXHUyNzBGIFx1MDQxOFx1MDQzQ1x1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIikudGV4dEZpZWxkKFwiXHUwNDE4XHUwNDNDXHUwNDRGXCIsIFwiXHUwNDFEXHUwNDMwXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQwOiBcdTA0MTJcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcIiwgeyBkZWZhdWx0VmFsdWU6IFMuZW50aXR5TmFtZShoKSB9KS5zdWJtaXRCdXR0b24oXCJcdTA0MjFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDJcdTA0NENcIik7XG4gICAgICAgICAgbWYuc2hvdyhwbGF5ZXIpLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgICAgICAgICAgaWYgKHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgICAgICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcoci5mb3JtVmFsdWVzPy5bMF0gPz8gXCJcIikudHJpbSgpLnNsaWNlKDAsIDMyKTtcbiAgICAgICAgICAgIGlmIChuYW1lLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gNCkge1xuICAgICAgICAgIGNvbnN0IGludiA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gICAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICAgICAgICBpZiAoaGVsZCAmJiBTLlNIT0VTW2hlbGQudHlwZUlkXSkge1xuICAgICAgICAgICAgaWYgKGhlbGQuYW1vdW50ID4gMSkge1xuICAgICAgICAgICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgICAgICAgICBpbnYuc2V0SXRlbShpZHgsIGhlbGQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UsIGhlbGQudHlwZUlkKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1toZWxkLnR5cGVJZF0uZHVyYWJpbGl0eSk7XG4gICAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMDogJHtTLlNIT0VTW2hlbGQudHlwZUlkXS5uYW1lfWApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOC5cIik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gNSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lRHVyYSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDQxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IDYpIHtcbiAgICAgICAgICBpZiAoUy5ib25kTGV2ZWwoaCkgPj0gNCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC5hcHBseUltcHVsc2UoeyB4OiAwLCB5OiAwLjQ1LCB6OiAwIH0pO1xuICAgICAgICAgICAgICBoLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbmdyeVwiKTtcbiAgICAgICAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS42LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzNSA0IFx1MjAxNCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNEXHUwNDM1IFx1MDQ0MVx1MDQzQlx1MDQ0M1x1MDQ0OFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0Ri5cIik7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBzaG93U2Nyb2xsKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGxpc3QgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pLmZpbHRlcigoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICB9IGNhdGNoIHtcbiAgICBsaXN0ID0gW107XG4gIH1cbiAgY29uc3QgbGluZXMgPSBsaXN0LnNsaWNlKDAsIDE1KS5tYXAoKGg6IGFueSwgaTogbnVtYmVyKSA9PiB7XG4gICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgcmV0dXJuIGAke2kgKyAxfS4gJHtTLmVudGl0eU5hbWUoaCl9IFx1MjAxNCAke1MuYnJlZWRMYWJlbChoKX0sIFx1Mjc2NCR7TWF0aC5jZWlsKGhwLmN1cil9LyR7TWF0aC5jZWlsKGhwLm1heCl9LCAke2guaGFzVGFnKFwiaHNfZG93bmVkXCIpID8gXCJcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzBcIiA6IFwiXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQ0RVwifSwgKCR7TWF0aC5mbG9vcihsb2MueCl9LCAke01hdGguZmxvb3IobG9jLnkpfSwgJHtNYXRoLmZsb29yKGxvYy56KX0pYDtcbiAgfSk7XG4gIGNvbnN0IGJvZHkgPSBsaW5lcy5sZW5ndGggPiAwID8gbGluZXMuam9pbihcIlxcblwiKSA6IFwiXHUwNDFGXHUwNDNFXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzJcdTA0M0VcdTA0MzhcdTA0NDUgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIjtcbiAgbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUoXCJcdUQ4M0RcdURDREMgXHUwNDIxXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOVwiKS5ib2R5KGJvZHkpLmJ1dHRvbihcIk9LXCIpLnNob3cocGxheWVyKS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xufVxuXG5pbnRlcmZhY2UgT2ZmZXIge1xuICBsYWJlbDogc3RyaW5nO1xuICBjb3N0OiBudW1iZXI7XG4gIGl0ZW0/OiBzdHJpbmc7XG4gIGNvdW50PzogbnVtYmVyO1xuICBicmVlZD86IHN0cmluZztcbn1cblxuY29uc3QgQlJFRURTX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBhcmFiaWFuOiBcIlx1MDQxMFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBha2hhbF90ZWtlOiBcIlx1MDQxMFx1MDQ0NVx1MDQzMFx1MDQzQlx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBmcmllc2lhbjogXCJcdTA0MjRcdTA0NDBcdTA0MzhcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgc2hpcmU6IFwiXHUwNDI4XHUwNDMwXHUwNDM5XHUwNDQwXCIsXG4gIGNseWRlc2RhbGU6IFwiXHUwNDFBXHUwNDNCXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDQxXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDNCXCIsIG11c3Rhbmc6IFwiXHUwNDFDXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMzXCIsIGFwcGFsb29zYTogXCJcdTA0MTBcdTA0M0ZcdTA0M0ZcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0MzBcIiwgYW5kYWx1c2lhbjogXCJcdTA0MTBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NDNcdTA0MzdcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIixcbiAgaWNlbGFuZGljOiBcIlx1MDQxOFx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBoYWZsaW5nZXI6IFwiXHUwNDI1XHUwNDMwXHUwNDM5XHUwNDQ0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMzXHUwNDM1XHUwNDQwXCIsXG59O1xuXG5jb25zdCBUUkFERVJfT0ZGRVJTOiBPZmZlcltdID0gW1xuICAuLi5bXG4gICAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gICAgXCJtdXN0YW5nXCIsIFwiYXBwYWxvb3NhXCIsIFwiYW5kYWx1c2lhblwiLCBcImljZWxhbmRpY1wiLCBcImhhZmxpbmdlclwiLFxuICBdLm1hcCgoaWQsIGkpID0+ICh7IGxhYmVsOiBgXHVEODNFXHVERDVBIFx1MDQyRlx1MDQzOVx1MDQ0Nlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHtCUkVFRFNfUlVbaWRdID8/IGlkfVx1MDBCQiBcdTIwMTQgMTIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyYCwgY29zdDogMTIsIGJyZWVkOiBpZCwgY291bnQ6IGkgJSAyID09PSAwID8gMTQgOiAxMiB9KSksXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERjNFIFx1MDQxRVx1MDQzMlx1MDQ1MVx1MDQ0MSB4NCBcdTIwMTQgMSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcIiwgY29zdDogMSwgaXRlbTogXCJoczpvYXRzXCIsIGNvdW50OiA0IH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERjQwIFx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCB4MiBcdTIwMTQgMSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcIiwgY29zdDogMSwgaXRlbTogXCJoczpjbG92ZXJcIiwgY291bnQ6IDIgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdURENTUgXHUwNDIxXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QyB4MiBcdTIwMTQgMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMiwgaXRlbTogXCJoczpzd2VldF9jYXJyb3RcIiwgY291bnQ6IDIgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdURENjMgXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMCBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMywgaXRlbTogXCJoczpvYXRfbWFzaFwiLCBjb3VudDogMSB9LFxuXTtcblxuZnVuY3Rpb24gc2VsbFByaWNlKGg6IGFueSk6IG51bWJlciB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGJhc2UgPSBiciA/IDEwICsgTWF0aC5yb3VuZCgoYnIuaGVhbHRoWzBdICsgYnIuaGVhbHRoWzFdKSAvIDgpIDogODtcbiAgcmV0dXJuIGJhc2UgKyBNYXRoLnJvdW5kKFMuYm9uZE9mKGgpKSAqIDI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuVHJhZGVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0VcdURERjMgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDM5IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFwiKVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0NEZcdTA0MzlcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0LCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpKTtcbiAgZm9yIChjb25zdCBvIG9mIFRSQURFUl9PRkZFUlMpIGZvcm0uYnV0dG9uKG8ubGFiZWwpO1xuICBmb3JtLmJ1dHRvbihcIlx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM2XHUwNDMwXHUwNDM5XHUwNDQ4XHUwNDQzXHUwNDRFIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgVFJBREVSX09GRkVSUy5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBvID0gVFJBREVSX09GRkVSU1tzZWxdO1xuICAgICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIG8uY29zdCkpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChvLmJyZWVkKSB7XG4gICAgICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke28uYnJlZWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURENUEgXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMDogJHtCUkVFRFNfUlVbby5icmVlZF19YCk7XG4gICAgICAgICAgfSBlbHNlIGlmIChvLml0ZW0pIHtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgby5pdGVtLCBvLmNvdW50ID8/IDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWwgPT09IFRSQURFUl9PRkZFUlMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKTtcbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgICAgIGlmICghaCkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzNlx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHByaWNlID0gc2VsbFByaWNlKGgpO1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gICAgICAgICAgaC5yZW1vdmUoKTtcbiAgICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgcHJpY2UpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTAwQUIke25hbWV9XHUwMEJCIFx1MDQzN1x1MDQzMCAke3ByaWNlfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuYCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59XG5cbmludGVyZmFjZSBTaG9wT2ZmZXIge1xuICBsYWJlbDogc3RyaW5nO1xuICBjb3N0OiBudW1iZXI7XG4gIGl0ZW06IHN0cmluZztcbiAgY291bnQ6IG51bWJlcjtcbn1cblxuY29uc3QgRkFSUklFUl9PRkZFUlM6IFNob3BPZmZlcltdID0gW1xuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAyLCBpdGVtOiBcImhzOmNvcHBlcl9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczppcm9uX2hvcnNlc2hvZVwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRVx1REQ3RSBcdTA0MTdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MjAxNCA1IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiA1LCBpdGVtOiBcImhzOmdvbGRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxMFx1MDQzQlx1MDQzQ1x1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDgsIGl0ZW06IFwiaHM6ZGlhbW9uZF9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgMTQgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDE0LCBpdGVtOiBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0VcdUREN0UgXHUwNDE3XHUwNDM4XHUwNDNDXHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczp3aW50ZXJfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERDdFIFx1MDQxQlx1MDQ1MVx1MDQzM1x1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6bGlnaHRfaG9yc2VzaG9lXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQyMVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDUgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDUsIGl0ZW06IFwiaHM6c2FkZGxlX3JhY2VcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDExXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpzYWRkbGVfYmF0dGxlXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNDXHVERkM3IFx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0UgXHUyMDE0IDYgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDYsIGl0ZW06IFwiaHM6c2FkZGxlX3BhY2tcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0NcdURGQzcgXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgMTAgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCIsIGNvc3Q6IDEwLCBpdGVtOiBcImhzOnNhZGRsZV9yb3lhbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1REVFMSBcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTIwMTQgNiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogNiwgaXRlbTogXCJoczpjb3BwZXJfaG9yc2VfYXJtb3JcIiwgY291bnQ6IDEgfSxcbiAgeyBsYWJlbDogXCJcdUQ4M0RcdURFRTEgXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgXHUyMDE0IDEyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiLCBjb3N0OiAxMiwgaXRlbTogXCJoczplbWVyYWxkX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNEXHVERUUxIFx1MDQxRFx1MDQzNVx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MjAxNCAxOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcIiwgY29zdDogMTgsIGl0ZW06IFwiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MiBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogMywgaXRlbTogXCJoczp3aGlwXCIsIGNvdW50OiAxIH0sXG4gIHsgbGFiZWw6IFwiXHVEODNFXHVERUEyIFx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpsYXNzb1wiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENEQyBcdTA0MjFcdTA0MzJcdTA0MzhcdTA0NDJcdTA0M0VcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMFwiLCBjb3N0OiAzLCBpdGVtOiBcImhzOmhvcnNlX3Njcm9sbFwiLCBjb3VudDogMSB9LFxuICB7IGxhYmVsOiBcIlx1RDgzRFx1RENBMSBcdTA0MjRcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSBcdTIwMTQgNCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiwgY29zdDogNCwgaXRlbTogXCJoczpzYWRkbGVfbGFtcFwiLCBjb3VudDogMSB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5GYXJyaWVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdUQ4M0RcdUREMjggXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwLVx1MDQyOFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVwiKVxuICAgIC5ib2R5KFwiXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIsIFx1MDQ0MVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMCwgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhXCIgKyBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpKTtcbiAgZm9yIChjb25zdCBvIG9mIEZBUlJJRVJfT0ZGRVJTKSBmb3JtLmJ1dHRvbihvLmxhYmVsKTtcbiAgZm9ybS5idXR0b24oXCJcdUQ4M0NcdURGM0UgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCBcdTIwMTQgMiBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHVEODNEXHVERkVCIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOCBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIik7XG4gIGZvcm0uYnV0dG9uKFwiXHUyNzRDIFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiKTtcblxuICBmb3JtLnNob3cocGxheWVyKS50aGVuKChyZXM6IGFueSkgPT4ge1xuICAgIGlmIChyZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBzZWw6IG51bWJlciA9IHJlcy5zZWxlY3Rpb247XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc2VsIDwgRkFSUklFUl9PRkZFUlMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgbyA9IEZBUlJJRVJfT0ZGRVJTW3NlbF07XG4gICAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgby5jb3N0KSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBvLml0ZW0sIG8uY291bnQpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbCA9PT0gRkFSUklFUl9PRkZFUlMubGVuZ3RoKSB7XG4gICAgICAgICAgaWYgKHRha2VJdGVtKHBsYXllciwgXCJoczpvYXRzXCIsIDE2KSkge1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDIpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgfSBlbHNlIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMC5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoc2VsID09PSBGQVJSSUVSX09GRkVSUy5sZW5ndGggKyAxKSB7XG4gICAgICAgICAgaWYgKHRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6bGVhdGhlclwiLCA4KSkge1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDMpO1xuICAgICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgfSBlbHNlIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDggXHUwNDNBXHUwNDNFXHUwNDM2XHUwNDM4LlwiKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH0pO1xuICB9KTtcbn1cblxuZXhwb3J0IHsgc2hvd1Njcm9sbCB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEJSRUVEUywgTVlUSElDQUxfQlJFRURTLCBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5cbmNvbnN0IEdBSVRfRFJBSU4gPSBbMCwgMC41LCAwLjksIDEuNV07XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gbmVhcmJ5SG9yc2VzKGRpbTogYW55LCBsb2M6IGFueSwgZGlzdDogbnVtYmVyKTogYW55W10ge1xuICB0cnkge1xuICAgIHJldHVybiBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogZGlzdCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gaXNOaWdodCgpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gKHdvcmxkIGFzIGFueSkuZ2V0VGltZU9mRGF5ID8gd29ybGQuZ2V0VGltZU9mRGF5KCkgOiAwO1xuICAgIHJldHVybiB0ID4gMTMwMDAgJiYgdCA8IDIzMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDE0OyBkeSA+PSAtMTQ7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpsYXZhXCIpIHJldHVybiBNYXRoLmZsb29yKHkgKyBkeSkgKyAxO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGFwcGx5SG9yc2VFZmZlY3RzKGg6IGFueSwgZ2FpdDogbnVtYmVyLCBzdGFtaW5hOiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChzdGFtaW5hIDw9IDAgfHwgZ2FpdCA8PSAwKSB7XG4gICAgaWYgKHN0YW1pbmEgPD0gMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvZSA9IHNob2VJZCA/IFMuU0hPRVNbc2hvZUlkXSA6IHVuZGVmaW5lZDtcbiAgY29uc3QgYW1wID0gTWF0aC5taW4oMywgZ2FpdCAtIDEgKyAoc2hvZSAmJiBzaG9lLmFtcCA+PSAyID8gMSA6IDApKTtcbiAgdHJ5IHtcbiAgICBoLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogYW1wLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdHJlYWRQZXJrcyhoOiBhbnksIHJpZGVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKCFicikgcmV0dXJuO1xuICBjb25zdCBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgdHJ5IHtcbiAgICBzd2l0Y2ggKGJyLnBlcmspIHtcbiAgICAgIGNhc2UgXCJoZWFsX3JpZGVyXCI6XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwicmVnZW5lcmF0aW9uXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZ2xpZGVcIjpcbiAgICAgICAgaWYgKHJpZGVyKSB7XG4gICAgICAgICAgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgaWYgKFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4yKSByaWRlci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJmaXJlXCI6IHtcbiAgICAgICAgaWYgKHJpZGVyKSByaWRlci5hZGRFZmZlY3QoXCJmaXJlX3Jlc2lzdGFuY2VcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjIpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmJhc2ljX2ZsYW1lX3BhcnRpY2xlXCIsIGxvYyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYmVsb3cgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54KSwgeTogTWF0aC5mbG9vcihsb2MueSAtIDAuNSksIHo6IE1hdGguZmxvb3IobG9jLnopIH0pO1xuICAgICAgICAgIGlmIChiZWxvdyAmJiAoYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpsYXZhXCIgfHwgYmVsb3cudHlwZUlkID09PSBcIm1pbmVjcmFmdDpmbG93aW5nX2xhdmFcIikpIHtcbiAgICAgICAgICAgIGNvbnN0IHYgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogbG9jLnggKyB2LnggKiAwLjA1LCB5OiBsb2MueSArIDAuMTIsIHo6IGxvYy56ICsgdi56ICogMC4wNSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcIm5pZ2h0XCI6XG4gICAgICAgIGlmIChpc05pZ2h0KCkpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcInNoaW1tZXJcIjpcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjEpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrUmlkZXJzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgaCA9IG1vdW50T2YocCk7XG4gICAgaWYgKCFoIHx8ICFTLmlzSG9yc2VFbnRpdHkoaCkpIGNvbnRpbnVlO1xuICAgIFMuYXNzaWduVHJhaXQoaCk7XG4gICAgbGV0IGdhaXQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSkpKTtcbiAgICBsZXQgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKS5pZDtcbiAgICBjb25zdCBtb3ZpbmcgPSBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMDg7XG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAobW92aW5nICYmIGdhaXQgPiAwKSB7XG4gICAgICBsZXQgZHJhaW4gPSBHQUlUX0RSQUlOW2dhaXRdO1xuICAgICAgaWYgKHRyYWl0ID09PSBcImZhc3RcIikgZHJhaW4gKj0gMS4yO1xuICAgICAgaWYgKHRyYWl0ID09PSBcImNhbG1cIikgZHJhaW4gKj0gMC45O1xuICAgICAgaWYgKGJyICYmIGJyLnBlcmsgPT09IFwidG9sdFwiICYmIGdhaXQgPT09IDEpIGRyYWluICo9IDAuNjtcbiAgICAgIHN0IC09IGRyYWluO1xuICAgIH0gZWxzZSB7XG4gICAgICBzdCArPSAxLjYgKiAoYnIgJiYgYnIucGVyayA9PT0gXCJtb3VudGFpblwiID8gMS4yIDogMSk7XG4gICAgfVxuICAgIHN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBzdCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBzdCk7XG4gICAgaWYgKHN0IDw9IDApIGdhaXQgPSAwO1xuICAgIGFwcGx5SG9yc2VFZmZlY3RzKGgsIGdhaXQsIHN0KTtcbiAgICB0cmVhZFBlcmtzKGgsIHApO1xuICAgIHRyeSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMwRSAke1MuR0FJVF9OQU1FU1tnYWl0XX0gIFx1MDBBN2Yke1MuYmFyKHN0LCAxMDAsIDgpfSBcdTAwQTc3XHUwNDEyXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0xhc3NvKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xhc3NvZWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsaXN0ID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICBjb25zdCBwaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgcCA9IHBpZCA/IHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwbCkgPT4gcGwuaWQgPT09IHBpZCkgOiB1bmRlZmluZWQ7XG4gICAgICBpZiAoIXApIHtcbiAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZS5sb2NhdGlvbi54IC0gcC5sb2NhdGlvbi54O1xuICAgICAgICBjb25zdCBkeiA9IGUubG9jYXRpb24ueiAtIHAubG9jYXRpb24uejtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgIGlmIChkaXN0ID4gMjIpIHtcbiAgICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRpc3QgPiAyLjIpIHtcbiAgICAgICAgICBlLnRlbGVwb3J0KHsgeDogcC5sb2NhdGlvbi54ICsgKGR4IC8gZGlzdCkgKiAxLjgsIHk6IHAubG9jYXRpb24ueSwgejogcC5sb2NhdGlvbi56ICsgKGR6IC8gZGlzdCkgKiAxLjggfSk7XG4gICAgICAgICAgZS5jbGVhclZlbG9jaXR5KCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0Rvd25lZCgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19kb3duZWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsaXN0ID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgICBjb25zdCB1bnRpbCA9IFMuZ2V0TnVtKGgsIFMuSy5kb3duZWQsIDApO1xuICAgICAgaWYgKERhdGUubm93KCkgPiB1bnRpbCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICAgICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCkgPT09IHRydWUpIHtcbiAgICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICAgIGNvbnN0IG9yaWcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgICAgICBjb25zdCBuYW1lVGFnID0gaC5uYW1lVGFnO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCB6aCA9IGRpbS5zcGF3bkVudGl0eShcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIiwgbG9jKTtcbiAgICAgICAgICAgIGlmIChvcmlnKSB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIG9yaWcpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdHJ1ZSk7XG4gICAgICAgICAgICB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCBmYWxzZSk7XG4gICAgICAgICAgICBTLnNldE51bSh6aCwgUy5LLnRydXN0LCB0cnVzdCk7XG4gICAgICAgICAgICBpZiAobmFtZVRhZykgemgubmFtZVRhZyA9IG5hbWVUYWc7XG4gICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICAgICAgZGltLnBsYXlTb3VuZChcIm1vYi56b21iaWUuaW5mZWN0XCIsIGxvYyk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMTAwMCk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMTAwMCk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICBjb25zdCBsZWZ0ID0gTWF0aC5jZWlsKCh1bnRpbCAtIERhdGUubm93KCkpIC8gMTAwMCk7XG4gICAgICAgIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICAgICAgICBpZiAocC5kaW1lbnNpb24uaWQgIT09IGguZGltZW5zaW9uLmlkKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBkeCA9IHAubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IHAubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgICAgICBpZiAoZHggKiBkeCArIGR6ICogZHogPCAxMDApIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyQjUwICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7bGVmdH0gXHUwNDQxLiBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzgsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzghYCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1pvbWJpZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBmb3IgKGNvbnN0IHp0IG9mIFMuWk9NQklFX1RZUEVTKSB7XG4gICAgICBsZXQgem9tYmllczogYW55W10gPSBbXTtcbiAgICAgIHRyeSB7XG4gICAgICAgIHpvbWJpZXMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI2LCB0eXBlOiB6dCB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3QgeiBvZiB6b21iaWVzKSB7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC40NSkgY29udGludWU7XG4gICAgICAgIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaG9yc2VzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHoubG9jYXRpb24sIG1heERpc3RhbmNlOiA5LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChob3JzZXMubGVuZ3RoID09PSAwKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFwcGx5RGFtYWdlKDIsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiB6IH0pO1xuICAgICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgICAgaWYgKGJyICYmIGJyLnBlcmsgPT09IFwiZmlyZVwiKSBjb250aW51ZTtcbiAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzY2FuQmxvY2soZGltOiBhbnksIGxvYzogYW55LCBpZHM6IHN0cmluZ1tdLCByYWRpdXM6IG51bWJlcik6IGJvb2xlYW4ge1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBmb3IgKGxldCBkeSA9IDA7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCArIGR4KSwgeTogTWF0aC5mbG9vcihsb2MueSArIGR5KSwgejogTWF0aC5mbG9vcihsb2MueiArIGR6KSB9KTtcbiAgICAgICAgICBpZiAoYiAmJiBpZHMuaW5jbHVkZXMoYi50eXBlSWQpKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiB0aWNrQ2FyZSgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGhvcnNlcyA9IG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDM2KTtcbiAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICBpZiAoUy5pc0JhYnkoaCkpIGNvbnRpbnVlO1xuICAgICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAvLyB0aGlyc3RcbiAgICAgIGxldCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICAgICAgY29uc3QgbmVhcldhdGVyID0gc2NhbkJsb2NrKGRpbSwgaC5sb2NhdGlvbiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiwgXCJoczp3YXRlcl90cm91Z2hcIl0sIDMpO1xuICAgICAgaWYgKG5lYXJXYXRlcikgdGhpcnN0ID0gTWF0aC5taW4oMTAwLCB0aGlyc3QgKyAyNSk7XG4gICAgICBlbHNlIHRoaXJzdCA9IE1hdGgubWF4KDAsIHRoaXJzdCAtIDIpO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgdGhpcnN0KTtcbiAgICAgIGlmICh0aGlyc3QgPCAyMCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIHRyb3VnaHNcbiAgICAgIGlmIChzY2FuQmxvY2soZGltLCBoLmxvY2F0aW9uLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgMykpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgICAgICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIDIpKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDEwKSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoc2NhbkJsb2NrKGRpbSwgaC5sb2NhdGlvbiwgW1wiaHM6c2FsdF9saWNrXCJdLCA0KSkge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDgpKTtcbiAgICAgIH1cbiAgICAgIC8vIGZvbGxvdyBtb2RlXG4gICAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChtb2RlID09PSBcImZvbGxvd1wiICYmIFMuaXNUYW1lZChoKSkge1xuICAgICAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICAgIGNvbnN0IG93bmVyID0gb3duZXJJZCA/IHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwbCkgPT4gcGwuaWQgPT09IG93bmVySWQpIDogdW5kZWZpbmVkO1xuICAgICAgICBpZiAob3duZXIgJiYgb3duZXIuZGltZW5zaW9uLmlkID09PSBoLmRpbWVuc2lvbi5pZCkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gb3duZXIubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IG93bmVyLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgaWYgKGQgPiA0ICYmIGQgPCA0MCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMC44LCB5OiBvd25lci5sb2NhdGlvbi55ID4gaC5sb2NhdGlvbi55ICsgMSA/IG93bmVyLmxvY2F0aW9uLnkgOiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMC44IH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gZnJpZW5kc2hpcCBwYXJ0aWNsZXNcbiAgICAgIGlmIChoLmRpbWVuc2lvbi5pZCA9PT0gcC5kaW1lbnNpb24uaWQpIHtcbiAgICAgICAgLy8gbm90aGluZyBoZWF2eSBoZXJlXG4gICAgICB9XG4gICAgICB2b2lkIGJyO1xuICAgIH1cbiAgICAvLyB0ZXRoZXIgY2FydHNcbiAgICBmb3IgKGNvbnN0IGggb2YgbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgMjApKSB7XG4gICAgICBjb25zdCBwdWxsSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShcImhzOnB1bGxcIikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwdWxsSWQpIGNvbnRpbnVlO1xuICAgICAgbGV0IGNhcnRzOiBhbnlbXSA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY2FydHMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJoc191dGlsaXR5XCJdIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgY2FydCA9IGNhcnRzLmZpbmQoKGMpID0+IGMuaWQgPT09IHB1bGxJZCk7XG4gICAgICBpZiAoIWNhcnQpIGNvbnRpbnVlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICAgIGNvbnN0IGJ4ID0gaC5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDIuNjtcbiAgICAgICAgY29uc3QgYnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMi42O1xuICAgICAgICBjYXJ0LnRlbGVwb3J0KHsgeDogYngsIHk6IGgubG9jYXRpb24ueSwgejogYnogfSwgeyByb3RhdGlvbjogeyB4OiAwLCB5OiBoLmdldFJvdGF0aW9uKCkueSB9IH0pO1xuICAgICAgICBpZiAoY2FydC50eXBlSWQgPT09IFwiaHM6cGxvd1wiICYmIFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4xKSB7XG4gICAgICAgICAgZm9yIChsZXQgayA9IDE7IGsgPD0gMjsgaysrKSB7XG4gICAgICAgICAgICBjb25zdCBmeCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiBrO1xuICAgICAgICAgICAgY29uc3QgZnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGJwID0geyB4OiBNYXRoLmZsb29yKGZ4KSwgeTogTWF0aC5mbG9vcihoLmxvY2F0aW9uLnkpLCB6OiBNYXRoLmZsb29yKGZ6KSB9O1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayhicCk7XG4gICAgICAgICAgICBpZiAoYiAmJiAoYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX2Jsb2NrXCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRpcnRcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Z3Jhc3NfcGF0aFwiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0X3dpdGhfcm9vdHNcIikpIHtcbiAgICAgICAgICAgICAgZGltLnNldEJsb2NrVHlwZShicCwgXCJtaW5lY3JhZnQ6ZmFybWxhbmRcIik7XG4gICAgICAgICAgICAgIGNvbnN0IGFib3ZlID0gZGltLmdldEJsb2NrKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSk7XG4gICAgICAgICAgICAgIGlmIChhYm92ZSAmJiBhYm92ZS50eXBlSWQgIT09IFwibWluZWNyYWZ0OmFpclwiKSBkaW0uc2V0QmxvY2tUeXBlKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSwgXCJtaW5lY3JhZnQ6YWlyXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0cnlTcGF3bkhlcmQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMTIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGV4aXN0aW5nID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgNDgpLmZpbHRlcigoaCkgPT4gIVMuaXNUYW1lZChoKSk7XG4gICAgaWYgKGV4aXN0aW5nLmxlbmd0aCA+PSAxMCkgY29udGludWU7XG4gICAgY29uc3QgcG9vbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICBjb25zdCBiciA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjAgKyBNYXRoLnJhbmRvbSgpICogMTI7XG4gICAgY29uc3QgeCA9IHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeiA9IHAubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMiwgeik7XG4gICAgY29uc3QgY291bnQgPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMyk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeDogeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDUsIHksIHo6IHogKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1IH0pO1xuICAgICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgICAgICBpZiAoaSA9PT0gMCkge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBlLm5hbWVUYWcgPSBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC42KSB7XG4gICAgICB0cnkge1xuICAgICAgICBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4LCB5LCB6IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25IdXJ0KGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgaCA9IGV2Lmh1cnRFbnRpdHk7XG4gIGlmICghUy5pc0hvcnNlRW50aXR5KGgpKSByZXR1cm47XG4gIFMuYXNzaWduVHJhaXQoaCk7XG4gIGNvbnN0IGRtZyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3QgYXR0YWNrZXIgPSBkbWc/LmRhbWFnaW5nRW50aXR5O1xuICBpZiAoYXR0YWNrZXIgJiYgYXR0YWNrZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIiAmJiBTLmlzVGFtZWQoaCkpIHtcbiAgICBjb25zdCBjdXIgPSBTLmJvbmRPZihoKTtcbiAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWF4KDAsIGN1ciAtIDAuNSkpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwID0gYXR0YWNrZXIgYXMgYW55O1xuICAgICAgaWYgKHAub25TY3JlZW5EaXNwbGF5ICYmIE1hdGguZmxvb3IoY3VyKSA+IE1hdGguZmxvb3IoUy5ib25kT2YoaCkpKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzdcdTA0MzhcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEM6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfWApO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkRpZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRlYWQgPSBldi5kZWFkRW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShkZWFkKSkgcmV0dXJuO1xuICBpZiAoZGVhZC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgaWYgKFMuaXNCYWJ5KGRlYWQpKSByZXR1cm47XG4gIGlmICghUy5pc1RhbWVkKGRlYWQpKSByZXR1cm47XG4gIGNvbnN0IHNyYyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3Qga2lsbGVyID0gc3JjPy5kYW1hZ2luZ0VudGl0eTtcbiAgY29uc3QgYnlab21iaWUgPSAhIWtpbGxlciAmJiBTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhraWxsZXIudHlwZUlkKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBkZWFkLmxvY2F0aW9uO1xuICAgIGNvbnN0IGRpbSA9IGRlYWQuZGltZW5zaW9uO1xuICAgIGNvbnN0IHJlcGwgPSBkaW0uc3Bhd25FbnRpdHkoZGVhZC50eXBlSWQsIGxvYyk7XG4gICAgdHJ5IHtcbiAgICAgIHJlcGwudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fdGFtZV9hZHVsdFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBTLm1hcmtUYW1lZChyZXBsKTtcbiAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGNvbnN0IGtleXMgPSBbUy5LLnRydXN0LCBTLksudHJhaXQsIFMuSy5wYXJlbnRzLCBTLksuc2hvZSwgUy5LLnNob2VEdXJhLCBTLksub3JpZywgUy5LLm1vZGVdO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IHYgPSBkZWFkLmdldER5bmFtaWNQcm9wZXJ0eShrZXkpO1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdiBhcyBhbnkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZGVhZC5uYW1lVGFnKSByZXBsLm5hbWVUYWcgPSBkZWFkLm5hbWVUYWc7XG4gICAgaWYgKGJ5Wm9tYmllKSB7XG4gICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgaWYgKCFyZXBsLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykpIHtcbiAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIGRlYWQudHlwZUlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgUy5zZXROdW0ocmVwbCwgUy5LLmRvd25lZCwgRGF0ZS5ub3coKSArIDYwMDAwKTtcbiAgICByZXBsLmFkZFRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IHJlcGwuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKDEpO1xuICAgICAgcmVwbC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAyMDAsIHsgYW1wbGlmaWVyOiAxMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuZGVhdGhcIiwgbG9jKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0ZvbGxvdygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGZvciAoY29uc3QgaCBvZiBuZWFyYnlIb3JzZXMocC5kaW1lbnNpb24sIHAubG9jYXRpb24sIDQwKSkge1xuICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpIHx8IFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG1vZGUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKG1vZGUgIT09IFwiZm9sbG93XCIgfHwgIVMuaXNUYW1lZChoKSkgY29udGludWU7XG4gICAgICBpZiAobW91bnRPZihwKSAmJiBtb3VudE9mKHApLmlkID09PSBoLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChvd25lcklkICE9PSBwLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gcC5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54O1xuICAgICAgY29uc3QgZHogPSBwLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgIGlmIChkID4gNSAmJiBkIDwgNDApIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiAwLjcsIHk6IHAubG9jYXRpb24ueSA+IGgubG9jYXRpb24ueSArIDEuMiA/IHAubG9jYXRpb24ueSA6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAwLjcgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tTaG9lcygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGggPSBtb3VudE9mKHApO1xuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSBjb250aW51ZTtcbiAgICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghc2hvZUlkIHx8ICFTLlNIT0VTW3Nob2VJZF0pIGNvbnRpbnVlO1xuICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMTUpIHtcbiAgICAgIGxldCBkdXJhID0gUy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBTLlNIT0VTW3Nob2VJZF0uZHVyYWJpbGl0eSk7XG4gICAgICBkdXJhIC09IDE7XG4gICAgICBpZiAoZHVyYSA8PSAwKSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCB1bmRlZmluZWQpO1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERDI4IFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzhcdTA0MzdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0QyFcIik7XG4gICAgICAgICAgcC5wbGF5U291bmQoXCJyYW5kb20uYnJlYWtcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc2hvZUR1cmEsIGR1cmEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc3RhcnRTeXN0ZW1zKCk6IHZvaWQge1xuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICB0aWNrUmlkZXJzKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0sIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICB0aWNrTGFzc28oKTtcbiAgICAgIHRpY2tEb3duZWQoKTtcbiAgICAgIHRpY2tGb2xsb3coKTtcbiAgICAgIHRpY2tTaG9lcygpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9LCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICB0cnkge1xuICAgICAgdGlja1pvbWJpZXMoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSwgMjApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHRpY2tDYXJlKCk7XG4gICAgICB0cnlTcGF3bkhlcmQoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSwgMTAwKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNob3dCb25kQ2hhbmdlKHA6IGFueSwgaDogYW55LCBvbGRMZXZlbDogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBpZiAobHZsICE9PSBvbGRMZXZlbCkge1xuICAgIGNvbnN0IHR4dCA9IGx2bCA+IG9sZExldmVsID8gYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YCA6IGBcdUQ4M0RcdURDOTQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzQlx1MDQzRTogJHtTLmJvbmRTdGFycyhsdmwpfWA7XG4gICAgdHJ5IHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcih0eHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUyB9O1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsU0FBQUEsUUFBTyxVQUFBQyxlQUFjOzs7QUNBOUI7QUFBQSxFQUNFLFFBQVU7QUFBQSxJQUNSO0FBQUEsTUFDRSxJQUFNO0FBQUEsTUFDTixNQUFRLEVBQUUsSUFBTSxvREFBWSxJQUFNLFVBQVU7QUFBQSxNQUM1QyxRQUFVLENBQUMsSUFBSSxFQUFFO0FBQUEsTUFDakIsT0FBUyxDQUFDLE1BQU0sSUFBSTtBQUFBLE1BQ3BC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
