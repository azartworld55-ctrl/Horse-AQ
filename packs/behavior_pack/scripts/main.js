// src/main.ts
import { world as world13, system as system7 } from "@minecraft/server";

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
      name: { ru: "\u0425\u0430\u0444\u043B\u0438\u043D\u0433\u0435\u0440", en: "Haflinger" },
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
  patAt: "hs:pat_at"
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
import { world as world8, system as system4 } from "@minecraft/server";
import { ModalFormData as ModalFormData2 } from "@minecraft/server-ui";

// src/quests.ts
import { world as world3 } from "@minecraft/server";

// src/ui_kit.ts
import { system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

// src/diag.ts
import { world as world2 } from "@minecraft/server";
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

// src/ui_kit.ts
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
  "minecraft:sugar": "\u0421\u0430\u0445\u0430\u0440",
  "minecraft:leather": "\u041A\u043E\u0436\u0430",
  "minecraft:saddle": "\u0421\u0435\u0434\u043B\u043E",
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
  "hs:herb_bundle": "\u041F\u0443\u0447\u043E\u043A \u0442\u0440\u0430\u0432",
  "hs:whip": "\u0425\u043B\u044B\u0441\u0442",
  "hs:lasso": "\u041B\u0430\u0441\u0441\u043E",
  "hs:mythic_horn": "\u041C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u043E\u0433",
  "hs:horse_scroll": "\u0421\u0432\u0438\u0442\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439",
  "hs:contract_book": "\u041A\u043D\u0438\u0433\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u043E\u0432",
  "hs:name_book": "\u041A\u043D\u0438\u0433\u0430 \u043A\u043B\u0438\u0447\u0435\u043A",
  "hs:saddle_lamp": "\u0424\u043E\u043D\u0430\u0440\u044C \u043D\u0430 \u0441\u0435\u0434\u043B\u043E",
  "hs:saddle_race": "\u0421\u043A\u0430\u043A\u043E\u0432\u043E\u0435 \u0441\u0435\u0434\u043B\u043E",
  "hs:saddle_battle": "\u0411\u043E\u0435\u0432\u043E\u0435 \u0441\u0435\u0434\u043B\u043E",
  "hs:saddle_pack": "\u0412\u044C\u044E\u0447\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E",
  "hs:saddle_royal": "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0441\u0435\u0434\u043B\u043E",
  "hs:copper_horseshoe": "\u041C\u0435\u0434\u043D\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:iron_horseshoe": "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:gold_horseshoe": "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:diamond_horseshoe": "\u0410\u043B\u043C\u0430\u0437\u043D\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:netherite_horseshoe": "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:winter_horseshoe": "\u0417\u0438\u043C\u043D\u044F\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:light_horseshoe": "\u041B\u0451\u0433\u043A\u0430\u044F \u043F\u043E\u0434\u043A\u043E\u0432\u0430",
  "hs:copper_horse_armor": "\u041C\u0435\u0434\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F",
  "hs:emerald_horse_armor": "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F",
  "hs:netherite_horse_armor": "\u041D\u0435\u0437\u0435\u0440\u0438\u0442\u043E\u0432\u0430\u044F \u043A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F",
  "hs:cart": "\u0413\u0440\u0443\u0437\u043E\u0432\u0430\u044F \u0442\u0435\u043B\u0435\u0433\u0430",
  "hs:carriage": "\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0441\u043A\u0430\u044F \u043A\u0430\u0440\u0435\u0442\u0430",
  "hs:plow": "\u041F\u043B\u0443\u0433"
};
function itemRu(typeId) {
  if (ITEM_RU[typeId]) return ITEM_RU[typeId];
  if (typeId.startsWith("hs:veltrap_")) return "\u0412\u0430\u043B\u044C\u0442\u0440\u0430\u043F";
  return typeId.replace("minecraft:", "").replace("hs:", "");
}
var ICON_IDS = {
  "hs:oats": "hs_oats",
  "hs:oat_seeds": "hs_oat_seeds",
  "hs:oat_sheaf": "hs_oat_sheaf",
  "hs:oat_mash": "hs_oat_mash",
  "hs:clover": "hs_clover",
  "hs:sweet_carrot": "hs_sweet_carrot",
  "hs:sugar_cube": "hs_sugar_cube",
  "hs:rye": "hs_rye",
  "hs:rye_seeds": "hs_rye_seeds",
  "hs:barley": "hs_barley",
  "hs:barley_seeds": "hs_barley_seeds",
  "hs:sunflower": "hs_sunflower",
  "hs:sunflower_seeds": "hs_sunflower_seeds",
  "hs:grain_mix": "hs_grain_mix",
  "hs:herb_bundle": "hs_herb_bundle",
  "hs:whip": "hs_whip",
  "hs:lasso": "hs_lasso",
  "hs:mythic_horn": "hs_mythic_horn",
  "hs:horse_scroll": "hs_horse_scroll",
  "hs:contract_book": "hs_contract_book",
  "hs:name_book": "hs_name_book",
  "hs:saddle_lamp": "hs_saddle_lamp",
  "hs:saddle_race": "hs_saddle_race",
  "hs:saddle_battle": "hs_saddle_battle",
  "hs:saddle_pack": "hs_saddle_pack",
  "hs:saddle_royal": "hs_saddle_royal",
  "hs:copper_horseshoe": "hs_copper_horseshoe",
  "hs:iron_horseshoe": "hs_iron_horseshoe",
  "hs:gold_horseshoe": "hs_gold_horseshoe",
  "hs:diamond_horseshoe": "hs_diamond_horseshoe",
  "hs:netherite_horseshoe": "hs_netherite_horseshoe",
  "hs:winter_horseshoe": "hs_winter_horseshoe",
  "hs:light_horseshoe": "hs_light_horseshoe",
  "hs:copper_horse_armor": "hs_copper_horse_armor",
  "hs:emerald_horse_armor": "hs_emerald_horse_armor",
  "hs:netherite_horse_armor": "hs_netherite_horse_armor",
  "minecraft:emerald": "emerald",
  "minecraft:apple": "apple",
  "minecraft:golden_apple": "golden_apple",
  "minecraft:golden_carrot": "golden_carrot",
  "minecraft:carrot": "carrot",
  "minecraft:bread": "bread",
  "minecraft:wheat": "wheat",
  "minecraft:leather": "leather",
  "minecraft:saddle": "saddle"
};
function iconOf(typeId) {
  const id = ICON_IDS[typeId];
  return id ? `textures/items/${id}` : void 0;
}
function containerOf(player) {
  try {
    return player.getComponent("minecraft:inventory")?.container;
  } catch {
    return void 0;
  }
}
function countItem(player, typeId) {
  const c = containerOf(player);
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
function takeItem(player, typeId, count) {
  if (countItem(player, typeId) < count) return false;
  const c = containerOf(player);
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
function giveItemOrDrop(player, typeId, count = 1) {
  if (count <= 0) return;
  const c = containerOf(player);
  let leftover = void 0;
  try {
    if (c) leftover = c.addItem(new ItemStack(typeId, count));
    else leftover = new ItemStack(typeId, count);
  } catch {
    leftover = void 0;
  }
  const left = typeof leftover?.amount === "number" ? leftover.amount : 0;
  if (left > 0) {
    try {
      player.dimension.spawnItem(new ItemStack(leftover.typeId ?? typeId, left), player.location);
      player.onScreenDisplay?.setActionBar?.("\u{1F392} \u0418\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C \u043F\u043E\u043B\u043E\u043D \u2014 \u043B\u0438\u0448\u043D\u0435\u0435 \u0432\u044B\u0431\u0440\u043E\u0448\u0435\u043D\u043E \u043D\u0430 \u0437\u0435\u043C\u043B\u044E.");
    } catch {
    }
  }
}
function giveItem(player, typeId, count = 1) {
  giveItemOrDrop(player, typeId, count);
}
function button(label, run, icon) {
  return { kind: "button", label, run, icon };
}
function backEntry(run) {
  return { kind: "button", label: "\u2190 \u041D\u0430\u0437\u0430\u0434", run };
}
function showForm(player, form, onSelect) {
  let attempts = 0;
  const open = () => {
    let pr;
    try {
      pr = form.show(player);
    } catch (e) {
      logError("showForm", e);
      return;
    }
    if (!pr || typeof pr.then !== "function") return;
    pr.then((res) => {
      if (!res || res.canceled) return;
      const sel = res.selection;
      if (typeof sel !== "number") return;
      system.run(() => {
        try {
          onSelect(sel);
        } catch (e) {
          logError("formAction", e);
        }
      });
    }).catch((err) => {
      const name = String(err?.name ?? err ?? "");
      if (name.includes("UserBusy") && attempts < 8) {
        attempts++;
        system.runTimeout(open, 10);
      }
    });
  };
  open();
}
function buildForm(player, title, body, entries) {
  const form = new ActionFormData().title(title);
  if (body && body.length > 0) form.body(body);
  const buttons = [];
  for (const e of entries) {
    if (e.kind === "button") {
      buttons.push(e);
      if (e.icon) form.button(e.label, e.icon);
      else form.button(e.label);
    } else if (e.kind === "label") {
      try {
        form.label(e.text);
      } catch {
        form.body(`
${e.text}`);
      }
    } else if (e.kind === "header") {
      try {
        form.header(e.text);
      } catch {
        form.body(`
\xA7l${e.text}`);
      }
    } else {
      try {
        form.divider();
      } catch {
      }
    }
  }
  showForm(player, form, (sel) => {
    const b = buttons[sel];
    if (b) b.run();
  });
}
function distTo(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
}
function directionWord(from, to) {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const ang = Math.atan2(dx, -dz) * 180 / Math.PI;
  const idx = Math.round((ang + 360) % 360 / 45) % 8;
  return ["\u0441\u0435\u0432\u0435\u0440", "\u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u043A", "\u0432\u043E\u0441\u0442\u043E\u043A", "\u044E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u043A", "\u044E\u0433", "\u044E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434", "\u0437\u0430\u043F\u0430\u0434", "\u0441\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434"][idx];
}
function directionArrow(from, to) {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const ang = Math.atan2(dx, -dz) * 180 / Math.PI;
  const idx = Math.round((ang + 360) % 360 / 45) % 8;
  return ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"][idx];
}

// src/achievements.ts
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
function openAchievementsMenu(player, back) {
  const data = load(player);
  const lines = ACHIEVEMENTS.map((a) => `${data[a.id] ? "\xA7a\u2714" : "\xA77\u2716"} \xA7f${a.title} \xA77(+${a.xp} \u043E\u043F\u044B\u0442\u0430)
\xA77   ${a.desc}`);
  const done = ACHIEVEMENTS.filter((a) => data[a.id]).length;
  const body = `\xA77\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E: \xA7e${done}/${ACHIEVEMENTS.length}  ${bar(done, ACHIEVEMENTS.length, 10)}

${lines.join("\n")}`;
  buildForm(player, "\u{1F3C6} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F", body, back ? [backEntry(back)] : [button("OK", () => void 0)]);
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
  return countItem(player, typeId);
}
function qTake(player, typeId, count) {
  return takeItem(player, typeId, count);
}
function qGive(player, typeId, count) {
  giveItem(player, typeId, count);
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
  for (const p of world3.getAllPlayers()) {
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
function openQuestMenu(player, back) {
  const again = () => openQuestMenu(player, back);
  const q = getQuest(player);
  const entries = [];
  const tail = () => back ? backEntry(back) : button("\u2716 \u0417\u0430\u043A\u0440\u044B\u0442\u044C", () => void 0);
  if (q) {
    const d = defOf(q.id);
    if (d) {
      const done = isDone(player, q);
      const prog = progressOf(player, q);
      const body = `\xA7l${d.title(q)}
\xA7r\xA77${d.desc(q)}

\xA77\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441: ${done ? "\xA7a\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E" : `\xA7e${Math.floor(prog)}/${d.need}`}  ${bar(Math.min(prog, d.need), d.need, 10)}
\xA77\u041D\u0430\u0433\u0440\u0430\u0434\u0430: \xA7a${d.emeralds} \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432\xA77` + (d.reward.length > 0 ? " \u0438 " + d.reward.map(([id, n]) => `${itemRu(id)} x${n}`).join(", ") : "");
      entries.push(
        button(
          done ? "\u2705 \u0421\u0434\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442" : "\u23F3 \u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C",
          () => {
            turnInQuest(player);
            again();
          },
          done ? iconOf("minecraft:emerald") : void 0
        )
      );
      entries.push(
        button("\u21A9 \u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F \u043E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430", () => {
          saveQuest(player, void 0);
          player.onScreenDisplay.setActionBar("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D.");
          again();
        })
      );
      entries.push(tail());
      buildForm(player, "\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B \u043A\u043E\u043D\u044E\u0448\u043D\u0438", body, entries);
      return;
    }
  }
  entries.push(
    button(
      "\u{1F4DC} \u0412\u0437\u044F\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442",
      () => {
        acceptRandomQuest(player);
        again();
      },
      iconOf("hs:contract_book")
    )
  );
  entries.push(tail());
  buildForm(
    player,
    "\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B \u043A\u043E\u043D\u044E\u0448\u043D\u0438",
    "\xA77\u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u043E\u0432 \u043D\u0435\u0442. \u0412\u043E\u0437\u044C\u043C\u0438 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u2014 \u043D\u0430\u0433\u0440\u0430\u0434\u0430: \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u044B \u0438 \u043F\u043E\u0434\u0430\u0440\u043A\u0438 \u0434\u043B\u044F \u043B\u043E\u0448\u0430\u0434\u0435\u0439.",
    entries
  );
}

// src/extras.ts
import { world as world4, system as system2, ItemStack as ItemStack2 } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";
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
function nameHorse(player, h, again) {
  const cur = (h.getDynamicProperty(K.name) ?? (h.nameTag || breedLabel(h))).slice(0, 32);
  const mf = new ModalFormData().title("\u270F \u041A\u043B\u0438\u0447\u043A\u0430 \u043B\u043E\u0448\u0430\u0434\u0438").textField("\u041A\u043B\u0438\u0447\u043A\u0430 (\u043F\u0443\u0441\u0442\u043E \u2014 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u043A \u0435\u0441\u0442\u044C)", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0412\u0435\u0442\u0435\u0440", { defaultValue: cur }).submitButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C");
  let pr;
  try {
    pr = mf.show(player);
  } catch {
    return;
  }
  pr.then((r) => {
    if (!r || r.canceled) return;
    const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
    if (name.length === 0) return;
    system2.run(() => {
      try {
        h.setDynamicProperty(K.name, name);
        h.nameTag = name;
        player.onScreenDisplay.setActionBar(`\u{1F4D6} \u041A\u043B\u0438\u0447\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430: ${name}`);
        player.playSound("random.orb");
      } catch {
      }
      again();
    });
  }).catch(() => void 0);
}
function openNameBookMenu(player) {
  buildForm(
    player,
    "\u{1F4D6} \u041A\u043D\u0438\u0433\u0430 \u043A\u043B\u0438\u0447\u0435\u043A",
    "\xA77\u0414\u0430\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0440\u044F\u0434\u043E\u043C \u043A\u043B\u0438\u0447\u043A\u0443. \u041A\u043B\u0438\u0447\u043A\u0430 \u0438 \u0440\u043E\u0434\u043E\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0432\u0438\u0434\u043D\u044B \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435 \u043B\u043E\u0448\u0430\u0434\u0438.\n\xA77\u041A\u0440\u0438\u043A\u043D\u0438 \u043A\u043B\u0438\u0447\u043A\u0443 \u0432 \u0447\u0430\u0442 \u0440\u044F\u0434\u043E\u043C \u2014 \u043B\u043E\u0448\u0430\u0434\u044C \u043F\u0440\u0438\u0431\u0435\u0436\u0438\u0442.",
    [
      button(
        "\u270F \u0414\u0430\u0442\u044C \u043A\u043B\u0438\u0447\u043A\u0443 \u043B\u043E\u0448\u0430\u0434\u0438 \u0440\u044F\u0434\u043E\u043C",
        () => {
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
          nameHorse(player, h, () => openNameBookMenu(player));
        },
        iconOf("hs:name_book")
      ),
      button("\u{1F3C6} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F", () => openAchievementsMenu(player, () => openNameBookMenu(player))),
      button("\u2716 \u0417\u0430\u043A\u0440\u044B\u0442\u044C", () => void 0)
    ]
  );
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
var BAG_SLOTS = 27;
function bagsOf(h) {
  try {
    const raw = h.getDynamicProperty(K.bags);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((e) => e && typeof e.id === "string" && typeof e.n === "number").slice(0, BAG_SLOTS);
  } catch {
    return [];
  }
}
function saveBags(h, list) {
  try {
    h.setDynamicProperty(K.bags, list.length > 0 ? JSON.stringify(list.slice(0, BAG_SLOTS)) : void 0);
  } catch {
  }
}
function clearBags(h) {
  const list = bagsOf(h);
  saveBags(h, []);
  return list;
}
function openBagsMenu(player, h, back) {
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
  const again = () => openBagsMenu(player, h, back);
  const body = `\xA77\u041B\u043E\u0448\u0430\u0434\u044C: \xA7f${entityName(h)}
\xA77\u0421\u043B\u043E\u0442\u043E\u0432 \u0437\u0430\u043D\u044F\u0442\u043E: \xA7e${list.length}/${BAG_SLOTS}  ${bar(list.length, BAG_SLOTS, 10)}
\xA77\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u0435\u0434\u043C\u0435\u0442, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u043E\u043F\u043A\u0443. \u041B\u0438\u0448\u043D\u0435\u0435 \u043F\u0440\u0438 \u043F\u043E\u043B\u043D\u043E\u043C \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435 \u0443\u043F\u0430\u0434\u0451\u0442 \u043D\u0430 \u0437\u0435\u043C\u043B\u044E.`;
  const entries = [];
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    entries.push(
      button(`\u0417\u0430\u0431\u0440\u0430\u0442\u044C: ${itemRu(b.id)} x${b.n}`, () => {
        const cur = bagsOf(h);
        const entry = cur[i];
        if (!entry) return;
        cur.splice(i, 1);
        saveBags(h, cur);
        giveItem(player, entry.id, entry.n);
        player.playSound("random.pop");
        again();
      }, iconOf(b.id))
    );
  }
  entries.push(
    button(
      "\u{1F4E5} \u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u0440\u0443\u043A\u0438",
      () => {
        const cur = bagsOf(h);
        const inv = containerOf(player);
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
          if (cur.length >= BAG_SLOTS) {
            player.onScreenDisplay.setActionBar("\u{1F392} \u0421\u0443\u043C\u043A\u0438 \u043F\u043E\u043B\u043D\u044B (27 \u0441\u043B\u043E\u0442\u043E\u0432).");
            return;
          }
          cur.push({ id: held.typeId, n: put2 });
          put2 = 0;
        }
        saveBags(h, cur);
        inv.setItem(idx, void 0);
        player.playSound("random.pop");
        again();
      },
      iconOf("hs:saddle_pack")
    )
  );
  if (back) entries.push(backEntry(back));
  else entries.push(button("\u2716 \u0417\u0430\u043A\u0440\u044B\u0442\u044C", () => void 0));
  buildForm(player, `\u{1F392} \u0421\u0443\u043C\u043A\u0438: ${entityName(h)}`, body, entries);
}
function openCartMenu(player, cart, back) {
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
  const again = () => openCartMenu(player, cart, back);
  const bodyText = `\xA77\u0413\u0440\u0443\u0437: \xA7e${Object.keys(totals).length} \u0432\u0438\u0434\u043E\u0432\xA77, \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u0441\u043B\u043E\u0442\u043E\u0432: \xA7e${c.emptySlotsCount ?? "?"}/54
\xA77\u041F\u043E\u043B\u043E\u0436\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u0440\u0443\u043A\u0438 \u0438\u043B\u0438 \u0437\u0430\u0431\u0435\u0440\u0438 \u0441\u0442\u043E\u043F\u043A\u0443. \u0412 \u0442\u0435\u043B\u0435\u0433\u0435 \u043C\u043E\u0433\u0443\u0442 \u0435\u0445\u0430\u0442\u044C 2 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430.`;
  const entries = [];
  for (const id of ids) {
    entries.push(
      button(`\u0417\u0430\u0431\u0440\u0430\u0442\u044C: ${itemRu(id)} x${totals[id]}`, () => {
        const cur = Object.keys(
          (() => {
            const t = {};
            for (let i = 0; i < c.size; i++) {
              try {
                const it = c.getItem(i);
                if (it) t[it.typeId] = (t[it.typeId] ?? 0) + it.amount;
              } catch {
              }
            }
            return t;
          })()
        );
        if (!cur.includes(id)) return;
        let left = 64;
        for (let i = 0; i < c.size && left > 0; i++) {
          try {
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
            giveItem(player, id, take);
          } catch {
          }
        }
        player.playSound("random.pop");
        again();
      }, iconOf(id))
    );
  }
  entries.push(
    button(
      "\u{1F4E5} \u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u0440\u0443\u043A\u0438",
      () => {
        const inv = containerOf(player);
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
        again();
      }
    )
  );
  if (back) entries.push(backEntry(back));
  else entries.push(button("\u2716 \u0417\u0430\u043A\u0440\u044B\u0442\u044C", () => void 0));
  buildForm(player, "\u{1F6DE} \u0413\u0440\u0443\u0437\u043E\u0432\u0430\u044F \u0442\u0435\u043B\u0435\u0433\u0430", bodyText, entries);
}

// src/flight.ts
import { world as world6 } from "@minecraft/server";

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
var MEM_RU = {
  fav: "\u043A\u043E\u0440\u043C\u0438\u043B(\u0430) \u043B\u044E\u0431\u0438\u043C\u044B\u043C \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E\u043C",
  saved: "\u0441\u043F\u0430\u0441(\u043B\u0430) \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F",
  hit: "\u0443\u0434\u0430\u0440\u0438\u043B(\u0430)",
  left: "\u043E\u0441\u0442\u0430\u0432\u0438\u043B(\u0430) \u043F\u043E\u0434 \u0434\u043E\u0436\u0434\u0451\u043C",
  tamed: "\u043F\u0440\u0438\u0440\u0443\u0447\u0438\u043B(\u0430)",
  play: "\u0438\u0433\u0440\u0430\u043B(\u0430)"
};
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
function buttonPressed(p, button2) {
  try {
    const info = p.inputInfo;
    if (!info || typeof info.getButtonState !== "function") return false;
    return String(info.getButtonState(button2)).toLowerCase() === "pressed";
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
import { system as system3, world as world7 } from "@minecraft/server";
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
    system3.run(() => {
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
var PAT_CD = 25e3;
function breedRu2(id) {
  if (!id) return "?";
  const b = getBreed(id);
  return b ? b.name.ru : id;
}
function playerName(id) {
  if (!id) return "\u0438\u0433\u0440\u043E\u043A";
  try {
    return world8.getAllPlayers().find((p) => p.id === id)?.name ?? "\u0438\u0433\u0440\u043E\u043A";
  } catch {
    return "\u0438\u0433\u0440\u043E\u043A";
  }
}
function ago(t) {
  const min = Math.max(0, Math.floor((Date.now() - t) / 6e4));
  if (min < 1) return "\u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E";
  if (min < 60) return `${min} \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} \u0447 \u043D\u0430\u0437\u0430\u0434`;
  return `${Math.floor(h / 24)} \u0434\u043D \u043D\u0430\u0437\u0430\u0434`;
}
function emeraldWord(n) {
  const m = n % 100;
  if (m >= 11 && m <= 14) return "\u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432";
  const k = n % 10;
  return k === 1 ? "\u0438\u0437\u0443\u043C\u0440\u0443\u0434" : k >= 2 && k <= 4 ? "\u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430" : "\u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432";
}
function statusOf(h) {
  if (h.hasTag("hs_downed")) return "\u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430!";
  if (h.getDynamicProperty(K.flight) === true) return "\u0432 \u043F\u043E\u043B\u0451\u0442\u0435";
  const rest = Math.round(getNum(h, K.rest, 0));
  if (rest === 2) return "\u0441\u043F\u0438\u0442";
  if (rest === 1) return "\u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442";
  if (isCold(h)) return "\u043F\u0440\u043E\u0441\u0442\u0443\u0436\u0435\u043D\u0430";
  const mode = h.getDynamicProperty(K.mode);
  if (mode === "stay") return "\u0436\u0434\u0451\u0442";
  if (mode === "follow") return "\u0438\u0434\u0451\u0442 \u0441\u043B\u0435\u0434\u043E\u043C";
  if (h.getDynamicProperty(K.tether)) return "\u043D\u0430 \u043F\u0440\u0438\u0432\u044F\u0437\u0438";
  return GOAL_RU[goalOf(h)] ?? "";
}
function armorEnchText(h) {
  const ENCH_RU2 = {
    protection: "\u0417\u0430\u0449\u0438\u0442\u0430",
    fire_protection: "\u041E\u0433\u043D\u0435\u0443\u043F\u043E\u0440\u043D\u043E\u0441\u0442\u044C",
    feather_falling: "\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",
    projectile_protection: "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432",
    blast_protection: "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0432\u0437\u0440\u044B\u0432\u043E\u0432",
    thorns: "\u0428\u0438\u043F\u044B",
    unbreaking: "\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C"
  };
  try {
    const raw = h.getDynamicProperty(K.armorEnch);
    if (!raw) return "\u043D\u0435\u0442";
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length === 0) return "\u043D\u0435\u0442";
    return arr.map((e) => `${ENCH_RU2[e.id] ?? e.id} ${e.lvl}`).join(", ");
  } catch {
    return "\u043D\u0435\u0442";
  }
}
function openHorseMenu(player, h) {
  if (!h) return;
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
  const nameProp = h.getDynamicProperty(K.name);
  const showName = entityName(h);
  const klichkaLine = nameProp && nameProp !== showName ? `\xA77\u041A\u043B\u0438\u0447\u043A\u0430:\xA7f ${nameProp}` : "";
  const downed = h.hasTag("hs_downed");
  const rest = Math.round(getNum(h, K.rest, 0));
  const flying = h.getDynamicProperty(K.flight) === true;
  const stateRu = flying ? "\u{1FABD} \u0412 \u043F\u043E\u043B\u0451\u0442\u0435" : rest === 2 ? "\u{1F4A4} \u0421\u043F\u0438\u0442" : rest === 1 ? "\u{1F634} \u041E\u0442\u0434\u044B\u0445\u0430\u0435\u0442" : "\u0411\u043E\u0434\u0440\u0441\u0442\u0432\u0443\u0435\u0442";
  const wet = h.getDynamicProperty(K.wet) === true ? "\u043C\u043E\u043A\u0440\u0430\u044F" : "\u0441\u0443\u0445\u0430\u044F";
  const sick = isCold(h);
  const roleDef = roleDefOf(roleOf(h));
  const moodDef = MOOD_DEFS[moodOf(h)];
  const goalRu = GOAL_RU[goalOf(h)] ?? "\u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442";
  const flyLine = br && br.perk === "glide" ? `\u{1FABD} \u0421\u0438\u043B\u044B \u043F\u043E\u043B\u0451\u0442\u0430: \xA7f${flightStamina(h)}% \xA77(\u0432\u0432\u0435\u0440\u0445 \u0432\u0435\u0440\u0445\u043E\u043C \u2014 \u0432\u0437\u043B\u0451\u0442, \u0432\u043D\u0438\u0437 \u2014 \u043F\u043E\u0441\u0430\u0434\u043A\u0430)` : "";
  const body = [
    `\xA7l\u{1F40E} ${showName}\xA7r  \xA77${breedLabel(h)}${br && br.mythical ? " \u2728" : ""}`,
    klichkaLine,
    `${trait.emoji} ${trait.ru}  \xA77|  ${roleDef.emoji} ${roleDef.ru}  \xA77|  ${moodDef.emoji} ${moodDef.ru}`,
    "",
    `\u2764 \u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435   ${bar(hp.cur, hp.max, 10)} \xA7f${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}`,
    `\u26A1 \u0421\u0438\u043B\u044B       ${bar(st, 100, 10)} \xA7f${Math.round(st)}%`,
    `\u{1F4A7} \u0416\u0430\u0436\u0434\u0430      ${bar(thirst, 100, 10)} \xA7f${Math.round(thirst)}%`,
    `\u{1F496} \u0414\u043E\u0432\u0435\u0440\u0438\u0435    \xA7f${bondStars(lvl)} \xA77(${bond.toFixed(1)}/5)`,
    `\u{1F3C6} \u041F\u0440\u043E\u043A\u0430\u0447\u043A\u0430   \xA7f\u0443\u0440. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10)`,
    `\u{1F3AF} \u0421\u0435\u0439\u0447\u0430\u0441: \xA7f${goalRu} \xA77| \u{1F6CF} \xA7f${stateRu} \xA77| \u{1F97E} \xA7f${shoe ? shoe.name : "\u043D\u0435\u0442"}`,
    `\u{1F9E3} \u0412\u0430\u043B\u044C\u0442\u0440\u0430\u043F: \xA7f${Math.round(getNum(h, K.veltrap, 0)) > 0 ? "\u043D\u0430\u0434\u0435\u0442" : "\u043D\u0435\u0442"} \xA77| \u{1F392} \u0421\u0443\u043C\u043A\u0438: \xA7f${bagsOf(h).length}/27 \xA77| \u0428\u0435\u0440\u0441\u0442\u044C: \xA7f${wet}`,
    sick ? "\xA7c\u{1F927} \u041F\u0440\u043E\u0441\u0442\u0443\u0436\u0435\u043D\u0430: \u043F\u0443\u0447\u043E\u043A \u0442\u0440\u0430\u0432 \u0438\u043B\u0438 \u0442\u0451\u043F\u043B\u043E\u0435 \u0441\u0442\u043E\u0439\u043B\u043E/\u043A\u043E\u0441\u0442\u0451\u0440." : "",
    downed ? "\xA7c\u2B50 \u041B\u043E\u0448\u0430\u0434\u044C \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0430! \u041F\u043E\u043A\u043E\u0440\u043C\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C." : "",
    flyLine
  ].filter((l) => l.length > 0).join("\n");
  buildForm(player, "\u{1F4CB} \u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043B\u043E\u0448\u0430\u0434\u0438", body, [
    button("\u{1F3C7} \u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", () => openControlMenu(player, h), iconOf("hs:whip")),
    button("\u{1F9F0} \u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u0438 \u0443\u0445\u043E\u0434", () => openGearMenu(player, h), iconOf("hs:saddle_race")),
    button("\u{1F9E0} \u041C\u043E\u0437\u0433 \u0438 \u0442\u0430\u0431\u0443\u043D", () => openBrainMenu(player, h), iconOf("hs:horse_scroll")),
    button("\u270F \u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C", () => renameHorse(player, h)),
    button("\u2716 \u0417\u0430\u043A\u0440\u044B\u0442\u044C", () => void 0)
  ]);
}
function renameHorse(player, h) {
  const cur = (h.getDynamicProperty(K.name) ?? (h.nameTag || breedLabel(h))).slice(0, 32);
  const mf = new ModalFormData2().title("\u270F \u0418\u043C\u044F \u043B\u043E\u0448\u0430\u0434\u0438").textField("\u0418\u043C\u044F (\u043F\u0443\u0441\u0442\u043E \u2014 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u043A \u0435\u0441\u0442\u044C)", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0412\u0435\u0442\u0435\u0440", { defaultValue: cur }).submitButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C");
  let pr;
  try {
    pr = mf.show(player);
  } catch {
    return;
  }
  pr.then((r) => {
    if (!r || r.canceled) return;
    const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
    if (name.length > 0) {
      system4.run(() => {
        try {
          h.setDynamicProperty(K.name, name);
          h.nameTag = name;
          player.onScreenDisplay.setActionBar(`\u270F \u0418\u043C\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E: ${name}`);
        } catch {
        }
        openHorseMenu(player, h);
      });
    } else {
      system4.run(() => openHorseMenu(player, h));
    }
  }).catch(() => void 0);
}
function openControlMenu(player, h) {
  const again = () => openControlMenu(player, h);
  const gait = Math.round(getNum(h, K.gait, 1));
  const mode = h.getDynamicProperty(K.mode) ?? "free";
  const modeRu = mode === "follow" ? "\u0418\u0434\u0442\u0438 \u0441\u043B\u0435\u0434\u043E\u043C" : mode === "stay" ? "\u0416\u0434\u0430\u0442\u044C \u0437\u0434\u0435\u0441\u044C" : "\u041F\u0430\u0441\u0442\u0438\u0441\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E";
  const bondOk = bondLevel(h) >= 4;
  const role = roleOf(h);
  const body = `\xA77\u041B\u043E\u0448\u0430\u0434\u044C: \xA7f${entityName(h)}
\xA77\u0410\u043B\u043B\u044E\u0440: \xA7f${GAIT_NAMES[gait]} \xA77| \u041A\u043E\u043C\u0430\u043D\u0434\u0430: \xA7f${modeRu}
\xA77\u0414\u043E\u0432\u0435\u0440\u0438\u0435: \xA7f${bondStars(bondLevel(h))}\xA77. \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B \u043C\u043E\u0436\u043D\u043E \u0441 4 \u0437\u0432\u0451\u0437\u0434.`;
  const entries = [];
  entries.push({ kind: "header", text: "\u0410\u043B\u043B\u044E\u0440" });
  for (let g = 0; g < GAIT_NAMES.length; g++) {
    entries.push(
      button(`${g === gait ? "\u2713 " : ""}${GAIT_NAMES[g]}`, () => {
        setNum(h, K.gait, g);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`\u{1F3C7} \u0410\u043B\u043B\u044E\u0440: ${GAIT_NAMES[g]}`);
        again();
      })
    );
  }
  entries.push({ kind: "divider" });
  entries.push({ kind: "header", text: "\u041A\u043E\u043C\u0430\u043D\u0434\u0430" });
  const modes = [
    ["follow", "\u0421\u043B\u0435\u0434\u043E\u043C"],
    ["stay", "\u0416\u0434\u0430\u0442\u044C"],
    ["free", "\u041F\u0430\u0441\u0442\u0438\u0441\u044C"]
  ];
  for (const [id, ru] of modes) {
    entries.push(
      button(`${mode === id ? "\u2713 " : ""}${ru}`, () => {
        setMode(h, id);
        if (id === "follow") addCommand(h, "follow");
        if (id === "stay") addCommand(h, "stay");
        h.setDynamicProperty(K.owner, player.id);
        player.onScreenDisplay.setActionBar(`\u{1F9ED} \u041A\u043E\u043C\u0430\u043D\u0434\u0430: ${ru}`);
        again();
      })
    );
  }
  entries.push({ kind: "divider" });
  entries.push(
    button(
      bondOk ? "\u{1F998} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B" : "\u{1F512} \u0412\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u0434\u044B\u0431\u044B (\u043D\u0443\u0436\u043D\u043E \u0434\u043E\u0432\u0435\u0440\u0438\u0435 4+)",
      () => {
        if (!bondOk) {
          player.onScreenDisplay.setActionBar("\u{1F512} \u0414\u043E\u0432\u0435\u0440\u0438\u0435 \u043D\u0438\u0436\u0435 4 \u2014 \u043B\u043E\u0448\u0430\u0434\u044C \u043D\u0435 \u0441\u043B\u0443\u0448\u0430\u0435\u0442\u0441\u044F.");
          return;
        }
        try {
          h.applyImpulse({ x: 0, y: 0.45, z: 0 });
          h.playSound("mob.horse.angry");
          h.dimension.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x, y: h.location.y + 1.6, z: h.location.z });
          grant(player, "rear");
        } catch {
        }
        again();
      }
    )
  );
  if (role === "leader") {
    entries.push(
      button("\u{1F4E3} \u0421\u043E\u0437\u0432\u0430\u0442\u044C \u0442\u0430\u0431\u0443\u043D \u0438 \u0432\u0435\u0441\u0442\u0438 \u043A \u043A\u043E\u0440\u043C\u0443\u0448\u043A\u0435", () => {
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
        again();
      })
    );
  }
  entries.push(backEntry(() => openHorseMenu(player, h)));
  buildForm(player, `\u{1F3C7} \u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435: ${entityName(h)}`, body, entries);
}
function openGearMenu(player, h) {
  const again = () => openGearMenu(player, h);
  const shoeId = h.getDynamicProperty(K.shoe);
  const shoe = shoeId ? SHOES[shoeId] : void 0;
  const bagsN = bagsOf(h).length;
  const patLeft = Math.max(0, PAT_CD - (Date.now() - getNum(h, K.patAt, 0)));
  const body = `\xA77\u041B\u043E\u0448\u0430\u0434\u044C: \xA7f${entityName(h)}
\xA77\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430: \xA7f${shoe ? `${shoe.name} (${getNum(h, K.shoeDura, shoe.durability)})` : "\u043D\u0435\u0442"}
\xA77\u{1F9E3} \u0412\u0430\u043B\u044C\u0442\u0440\u0430\u043F: \xA7f${Math.round(getNum(h, K.veltrap, 0)) > 0 ? "\u043D\u0430\u0434\u0435\u0442" : "\u043D\u0435\u0442"} \xA77| \u{1F392} \u0421\u0443\u043C\u043A\u0438: \xA7f${bagsN}/27
\xA77\u2728 \u0411\u0440\u043E\u043D\u044F: \xA7f${armorEnchText(h)}`;
  buildForm(player, `\u{1F9F0} \u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u0438 \u0443\u0445\u043E\u0434: ${entityName(h)}`, body, [
    button(
      patLeft > 0 ? `\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C (\u0447\u0435\u0440\u0435\u0437 ${Math.ceil(patLeft / 1e3)} \u0441)` : "\u{1F496} \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",
      () => {
        const left = PAT_CD - (Date.now() - getNum(h, K.patAt, 0));
        if (left > 0) {
          player.onScreenDisplay.setActionBar(`\u{1F496} \u041B\u043E\u0448\u0430\u0434\u044C \u0435\u0449\u0451 \u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442 \u043E\u0442 \u043B\u0430\u0441\u043A\u0438 \u2014 \u0447\u0435\u0440\u0435\u0437 ${Math.ceil(left / 1e3)} \u0441.`);
          return;
        }
        const old = bondLevel(h);
        setNum(h, K.patAt, Date.now());
        setNum(h, K.trust, Math.min(5, bondOf(h) + 0.15));
        h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
        player.playSound("mob.horse.ambient");
        const nl = bondLevel(h);
        player.onScreenDisplay.setActionBar(nl !== old ? `\u{1F496} \u0414\u043E\u0432\u0435\u0440\u0438\u0435: ${bondStars(nl)}` : "\u{1F496} \u041B\u043E\u0448\u0430\u0434\u044C \u0440\u0430\u0434\u0430 \u043B\u0430\u0441\u043A\u0435.");
        again();
      }
    ),
    button(
      "\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430\u0442\u044C (\u043F\u043E\u0434\u043A\u043E\u0432\u0430 \u0432 \u0440\u0443\u043A\u0435)",
      () => {
        const inv = containerOf(player);
        const idx = player.selectedSlotIndex;
        const held = inv?.getItem(idx);
        if (!held || !SHOES[held.typeId]) {
          player.onScreenDisplay.setActionBar("\u{1F97E} \u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u043E\u0434\u043A\u043E\u0432\u0443 \u0432 \u0440\u0443\u043A\u0443 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438.");
          return;
        }
        const oldShoe = h.getDynamicProperty(K.shoe);
        if (oldShoe) giveItemOrDrop(player, oldShoe, 1);
        if (held.amount > 1) {
          held.amount -= 1;
          inv.setItem(idx, held);
        } else {
          inv.setItem(idx, void 0);
        }
        h.setDynamicProperty(K.shoe, held.typeId);
        setNum(h, K.shoeDura, SHOES[held.typeId].durability);
        player.playSound("random.anvil_use");
        player.onScreenDisplay.setActionBar(`\u{1F97E} \u041D\u0430\u0434\u0435\u0442\u0430 \u043F\u043E\u0434\u043A\u043E\u0432\u0430: ${SHOES[held.typeId].name}${oldShoe ? " (\u0441\u0442\u0430\u0440\u0430\u044F \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0430)" : ""}`);
        again();
      },
      iconOf("hs:iron_horseshoe")
    ),
    button(
      "\u{1F5D1} \u0421\u043D\u044F\u0442\u044C \u043F\u043E\u0434\u043A\u043E\u0432\u0443",
      () => {
        const oldShoe = h.getDynamicProperty(K.shoe);
        if (!oldShoe) {
          player.onScreenDisplay.setActionBar("\u{1F97E} \u041D\u0430 \u043B\u043E\u0448\u0430\u0434\u0438 \u043D\u0435\u0442 \u043F\u043E\u0434\u043A\u043E\u0432\u044B.");
          return;
        }
        h.setDynamicProperty(K.shoe, void 0);
        h.setDynamicProperty(K.shoeDura, void 0);
        giveItemOrDrop(player, oldShoe, 1);
        player.playSound("random.anvil_use");
        player.onScreenDisplay.setActionBar("\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u0430 \u0441\u043D\u044F\u0442\u0430 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0430 \u0442\u0435\u0431\u0435.");
        again();
      }
    ),
    button(`\u{1F392} \u0421\u0443\u043C\u043A\u0438 (${bagsN}/27)`, () => openBagsMenu(player, h, () => openGearMenu(player, h)), iconOf("hs:saddle_pack")),
    backEntry(() => openHorseMenu(player, h))
  ]);
}
function memoryLines(h) {
  const mem = memOf(h);
  if (mem.length === 0) return ["\xA77\u041F\u043E\u043A\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043F\u043E\u043C\u043D\u0438\u0442."];
  return mem.slice(-8).map((e) => `\xA77\u2022 \xA7f${playerName(e.p)} \xA77${MEM_RU[e.k] ?? e.k} \xA78(${ago(e.t)})`);
}
function openBrainMenu(player, h) {
  const again = () => openBrainMenu(player, h);
  const cur = roleOf(h);
  const trait = traitOf(h);
  const moodDef = MOOD_DEFS[moodOf(h)];
  const cmds = commandsOf(h);
  const parents = h.getDynamicProperty(K.parents) ?? "\u2014";
  const boot = getNum(h, K.xp, 0);
  const mem = memoryLines(h).join("\n");
  const body = `\xA77\u041B\u043E\u0448\u0430\u0434\u044C: \xA7f${entityName(h)}
\xA77\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440: \xA7f${trait.emoji} ${trait.ru} \xA77| \u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435: \xA7f${moodDef.emoji} ${moodDef.ru}
\xA77\u041A\u043E\u043C\u0430\u043D\u0434\u044B: \xA7f${cmds.length > 0 ? cmds.map((c) => CMD_RU[c] ?? c).join(", ") : "\u043D\u0435\u0442"}
\xA77\u041F\u0440\u043E\u043A\u0430\u0447\u043A\u0430: \xA7f\u0443\u0440. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10) \xA77| \u0420\u043E\u0434\u0438\u0442\u0435\u043B\u0438: \xA7f${parents}

\xA77\u041F\u0430\u043C\u044F\u0442\u044C (\xA7e${memOf(h).length}/8\xA77):
${mem}`;
  const entries = [];
  entries.push({ kind: "header", text: "\u0420\u043E\u043B\u044C \u0432 \u0442\u0430\u0431\u0443\u043D\u0435" });
  for (const d of ROLE_DEFS) {
    entries.push(
      button(`${d.emoji} ${d.ru}${d.id === cur ? " \u2713" : ""} \u2014 ${d.desc}`, () => {
        setRole(h, d.id);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`\u{1F396} \u0420\u043E\u043B\u044C: ${d.emoji} ${d.ru}`);
        again();
      })
    );
  }
  entries.push(backEntry(() => openHorseMenu(player, h)));
  buildForm(player, `\u{1F9E0} \u041C\u043E\u0437\u0433 \u0438 \u0442\u0430\u0431\u0443\u043D: ${entityName(h)}`, body, entries);
}
function horseValuables(h) {
  const items = [];
  const notes = [];
  let c;
  try {
    c = h.getComponent("minecraft:inventory")?.container;
  } catch {
    c = void 0;
  }
  if (c) {
    for (let i = 0; i < c.size; i++) {
      try {
        const it = c.getItem(i);
        if (it) items.push({ id: it.typeId, n: it.amount });
      } catch {
      }
    }
  }
  const shoe = h.getDynamicProperty(K.shoe);
  if (shoe) items.push({ id: shoe, n: 1 });
  const vt = Math.round(getNum(h, K.veltrap, 0));
  if (vt > 0 && vt <= VELTRAPS.length) items.push({ id: `hs:veltrap_${VELTRAPS[vt - 1]}`, n: 1 });
  if (bagsOf(h).length > 0) notes.push("\u0432\u0435\u0449\u0438 \u0438\u0437 \u0441\u0443\u043C\u043E\u043A");
  try {
    const raw = h.getDynamicProperty(K.armorEnch);
    if (raw && raw !== "[]" && raw !== "") notes.push("\u0447\u0430\u0440\u044B \u0431\u0440\u043E\u043D\u0438");
  } catch {
  }
  const take = () => {
    if (c) {
      for (let i = 0; i < c.size; i++) {
        try {
          if (c.getItem(i)) c.setItem(i, void 0);
        } catch {
        }
      }
    }
    try {
      h.setDynamicProperty(K.shoe, void 0);
      h.setDynamicProperty(K.shoeDura, void 0);
      h.setDynamicProperty(K.veltrap, void 0);
      h.setDynamicProperty(K.armorEnch, void 0);
    } catch {
    }
    clearBags(h);
  };
  return { items, notes, take };
}
function breakdownLines(lines) {
  return lines.map((l) => `${l.v > 0 ? "\xA7a+" : l.v < 0 ? "\xA7c" : "\xA77"}${l.v} \xA7f\u2014 ${l.ru}${l.note ? ` \xA7a(${l.note})` : ""}`).join("\n");
}
function showDeal(player, h, mode, back) {
  const pb = priceBreakdown(h);
  const title = mode === "buy" ? `\u{1F434} \u041A\u0443\u043F\u0438\u0442\u044C: ${entityName(h)}` : `\u{1F434} \u041F\u0440\u043E\u0434\u0430\u0442\u044C: ${entityName(h)}`;
  let extra = "";
  if (mode === "sell") {
    const val = horseValuables(h);
    if (val.items.length > 0) {
      extra = `
\xA7e\u26A0 \u0421 \u043B\u043E\u0448\u0430\u0434\u0438 \u0431\u0443\u0434\u0443\u0442 \u0441\u043D\u044F\u0442\u044B \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u044B \u0442\u0435\u0431\u0435:\xA7f ` + val.items.map((i) => `${itemRu(i.id)}${i.n > 1 ? ` x${i.n}` : ""}`).join(", ") + "\n" + (val.notes.length > 0 ? `\xA77(\u0441\u0431\u0440\u043E\u0441\u044F\u0442\u0441\u044F: ${val.notes.join(", ")})
` : "") + "\xA77\u0415\u0441\u043B\u0438 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C \u043F\u043E\u043B\u043E\u043D, \u043B\u0438\u0448\u043D\u0435\u0435 \u0443\u043F\u0430\u0434\u0451\u0442 \u043D\u0430 \u0437\u0435\u043C\u043B\u044E.";
    } else {
      extra = "\n\xA77\u0421 \u043B\u043E\u0448\u0430\u0434\u0438 \u043D\u0435\u0447\u0435\u0433\u043E \u0441\u043D\u0438\u043C\u0430\u0442\u044C.";
    }
  } else {
    extra = "\n\xA77\u041B\u043E\u0448\u0430\u0434\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442 \u043A\u043B\u0438\u0447\u043A\u0443, \u043E\u043F\u044B\u0442, \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u0439, \u043F\u043E\u0434\u043A\u043E\u0432\u0443, \u0432\u0430\u043B\u044C\u0442\u0440\u0430\u043F, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0430\u043C\u044F\u0442\u044C.";
  }
  const body = `\xA77\u041F\u043E\u0440\u043E\u0434\u0430: \xA7f${breedLabel(h)}
\xA77\u0426\u0435\u043D\u0430 \u043F\u043E \u0444\u0430\u043A\u0442\u043E\u0440\u0430\u043C:
${breakdownLines(pb.lines)}
\xA77\u0418\u0442\u043E\u0433\u043E: \xA7a${pb.total} ${emeraldWord(pb.total)}
` + (mode === "buy" ? "\xA77\u041B\u043E\u0448\u0430\u0434\u044C \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u0432\u043E\u0435\u0439 \u0438 \u0431\u0443\u0434\u0435\u0442 \u0441\u043B\u0443\u0448\u0430\u0442\u044C\u0441\u044F." : "\xA77\u041B\u043E\u0448\u0430\u0434\u044C \u0443\u0439\u0434\u0451\u0442 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u044B \u0431\u0443\u0434\u0443\u0442 \u0432\u044B\u0434\u0430\u043D\u044B \u0441\u0440\u0430\u0437\u0443.") + extra;
  buildForm(player, title, body, [
    button(
      mode === "buy" ? `\u2705 \u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 ${pb.total} ${emeraldWord(pb.total)}` : `\u2705 \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0437\u0430 ${pb.total} ${emeraldWord(pb.total)}`,
      () => {
        const price = priceBreakdown(h).total;
        const name = entityName(h);
        const br = breedOfEntity(h.typeId);
        if (mode === "sell") {
          const val = horseValuables(h);
          val.take();
          for (const it of val.items) giveItemOrDrop(player, it.id, it.n);
          try {
            h.remove();
          } catch {
          }
          giveItemOrDrop(player, "minecraft:emerald", price);
          player.playSound("random.orb");
          player.onScreenDisplay.setActionBar(`\u{1F434} \u041F\u0440\u043E\u0434\u0430\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} ${emeraldWord(price)}. \u0412\u0435\u0449\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u044B.`);
          questEvent(player, "sell_breed", br ? br.id : "");
          grant(player, "trader");
          back();
        } else {
          if (countItem(player, "minecraft:emerald") < price) {
            player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
            return;
          }
          if (!takeItem(player, "minecraft:emerald", price)) {
            player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
            return;
          }
          try {
            h.triggerEvent("hs:on_tame");
          } catch {
          }
          try {
            h.removeTag("hs_lead");
            h.removeTag("hs_herd");
          } catch {
          }
          h.setDynamicProperty(K.trader, void 0);
          h.setDynamicProperty(K.herdLeader, void 0);
          markTamed(h);
          h.setDynamicProperty(K.tamed, true);
          h.setDynamicProperty(K.owner, player.id);
          setNum(h, K.trust, Math.max(1, bondOf(h)));
          setMood(h, "calm");
          try {
            player.dimension.spawnParticle("minecraft:heart_particle", {
              x: h.location.x,
              y: h.location.y + 1.4,
              z: h.location.z
            });
          } catch {
          }
          player.playSound("mob.horse.ambient");
          player.onScreenDisplay.setActionBar(`\u{1F434} \u041A\u0443\u043F\u043B\u0435\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \xAB${name}\xBB \u0437\u0430 ${price} ${emeraldWord(price)}!`);
          back();
        }
      },
      iconOf("minecraft:emerald")
    ),
    backEntry(back)
  ]);
}
function traderLots(player) {
  try {
    const trader = player.dimension.getEntities({ location: player.location, maxDistance: 12, type: "hs:trader" })[0];
    if (!trader) return [];
    return player.dimension.getEntities({ location: trader.location, maxDistance: 20, families: ["horse"] }).filter((h) => h.getDynamicProperty(K.trader) === trader.id && !h.hasTag("hs_downed")).slice(0, 4);
  } catch {
    return [];
  }
}
function openSellMenu(player) {
  let horses = [];
  try {
    horses = player.dimension.getEntities({ location: player.location, maxDistance: 12, families: ["horse"] }).filter((h) => isTamed(h) && !h.hasTag("hs_downed") && h.getDynamicProperty(K.trader) === void 0);
  } catch {
    horses = [];
  }
  const back = () => openTraderMenu(player);
  if (horses.length === 0) {
    buildForm(player, "\u{1F4B0} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u043B\u043E\u0448\u0430\u0434\u044C", "\xA77\u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u043E\u0439 \u043B\u043E\u0448\u0430\u0434\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438.", [backEntry(back)]);
    return;
  }
  const list = horses.slice(0, 12);
  const body = "\xA77\u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u043F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0440\u044F\u0434\u043E\u043C.\n\xA77\u0426\u0435\u043D\u0430: \u043F\u043E\u0440\u043E\u0434\u0430 + \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0430 + \u0434\u043E\u0432\u0435\u0440\u0438\u0435 + \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440 + \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 + \u043A\u043E\u043C\u0430\u043D\u0434\u044B + \u0431\u043E\u043D\u0443\u0441 \u0437\u0430 \u0443\u0445\u043E\u0436\u0435\u043D\u043D\u0443\u044E \u043B\u043E\u0448\u0430\u0434\u044C.\n\xA77\u041F\u0435\u0440\u0435\u0434 \u043F\u0440\u043E\u0434\u0430\u0436\u0435\u0439 \u043F\u043E\u043A\u0430\u0436\u0435\u043C \u0440\u0430\u0441\u0447\u0451\u0442 \u0438 \u0432\u0435\u0440\u043D\u0451\u043C \u0432\u0435\u0449\u0438 \u0441 \u043B\u043E\u0448\u0430\u0434\u0438.";
  const entries = [];
  for (let i = 0; i < list.length; i++) {
    const h = list[i];
    entries.push(
      button(
        `\u{1F434} ${entityName(h)} (${breedLabel(h)}) \u2014 ${priceBreakdown(h).total} ${emeraldWord(priceBreakdown(h).total)}`,
        () => {
          const real = player.dimension.getEntities({ location: player.location, maxDistance: 12, families: ["horse"] }).find((e) => e.id === h.id);
          if (!real) {
            player.onScreenDisplay.setActionBar("\u{1F434} \u041B\u043E\u0448\u0430\u0434\u044C \u0443\u0436\u0435 \u043D\u0435 \u0440\u044F\u0434\u043E\u043C.");
            openSellMenu(player);
            return;
          }
          showDeal(player, real, "sell", () => openSellMenu(player));
        },
        iconOf("minecraft:emerald")
      )
    );
  }
  entries.push(backEntry(back));
  buildForm(player, "\u{1F4B0} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u043B\u043E\u0448\u0430\u0434\u044C", body, entries);
}
function dayPrice(day, index, base) {
  const h = Math.abs(Math.sin(day * 12.9898 + index * 78.233) * 43758.5453) % 1;
  const mult = [0.75, 0.8, 1, 1.15, 1.25][Math.floor(h * 5)];
  return Math.max(1, Math.round(base * mult));
}
var TRADER_BREEDS = [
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
var TRADER_GOODS = [
  { id: "hs:oats", base: 1, count: 4, label: "\u041E\u0432\u0451\u0441 x4" },
  { id: "hs:clover", base: 1, count: 2, label: "\u041A\u043B\u0435\u0432\u0435\u0440 x2" },
  { id: "hs:sweet_carrot", base: 2, count: 2, label: "\u0421\u043B\u0430\u0434\u043A\u0430\u044F \u043C\u043E\u0440\u043A\u043E\u0432\u044C x2" },
  { id: "hs:oat_mash", base: 3, count: 1, label: "\u041E\u0432\u0441\u044F\u043D\u0430\u044F \u043C\u0435\u0448\u0430\u043D\u043A\u0430" },
  { id: "hs:rye_seeds", base: 1, count: 4, label: "\u0421\u0435\u043C\u0435\u043D\u0430 \u0440\u0436\u0438 x4" },
  { id: "hs:barley_seeds", base: 1, count: 4, label: "\u0421\u0435\u043C\u0435\u043D\u0430 \u044F\u0447\u043C\u0435\u043D\u044F x4" },
  { id: "hs:sunflower_seeds", base: 2, count: 2, label: "\u0421\u0435\u043C\u0435\u043D\u0430 \u043F\u043E\u0434\u0441\u043E\u043B\u043D\u0443\u0445\u0430 x2" },
  { id: "hs:rye", base: 1, count: 4, label: "\u0420\u043E\u0436\u044C x4" },
  { id: "hs:barley", base: 1, count: 4, label: "\u042F\u0447\u043C\u0435\u043D\u044C x4" }
];
function safeSpot(dim, loc) {
  const offsets = [
    [2, 0],
    [0, 2],
    [-2, 0],
    [0, -2],
    [2, 2],
    [-2, 2],
    [2, -2],
    [-2, -2],
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1]
  ];
  const by = Math.floor(loc.y);
  for (const [dx, dz] of offsets) {
    const bx = Math.floor(loc.x + dx);
    const bz = Math.floor(loc.z + dz);
    for (let dy = 1; dy >= -3; dy--) {
      const y = by + dy;
      try {
        const b1 = dim.getBlock({ x: bx, y, z: bz });
        const b2 = dim.getBlock({ x: bx, y: y + 1, z: bz });
        const below = dim.getBlock({ x: bx, y: y - 1, z: bz });
        if (!b1 || !b2 || !below) continue;
        if (b1.isSolid || b2.isSolid || !below.isSolid) continue;
        if (b1.typeId === "minecraft:water" || b1.typeId === "minecraft:lava" || b2.typeId === "minecraft:lava") continue;
        return { x: bx + 0.5, y, z: bz + 0.5 };
      } catch {
      }
    }
  }
  return void 0;
}
function dayAndIndex() {
  try {
    return world8.getDay();
  } catch {
    return 0;
  }
}
function openTraderBreeds(player) {
  const day = dayAndIndex();
  const again = () => openTraderBreeds(player);
  const body = `\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a${countItem(player, "minecraft:emerald")}
\xA77\u041B\u043E\u0448\u0430\u0434\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0432 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435. \u0426\u0435\u043D\u044B \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.`;
  const entries = [];
  TRADER_BREEDS.forEach((id, i) => {
    const cost = dayPrice(day, i, 12);
    const arrow = cost < 12 ? "\u{1F4C9}" : cost > 12 ? "\u{1F4C8}" : "";
    entries.push(
      button(`\u{1F434} ${breedRu2(id)} \u2014 ${cost} ${emeraldWord(cost)} ${arrow}`.trim(), () => {
        if (countItem(player, "minecraft:emerald") < cost) {
          player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
          return;
        }
        const spot = safeSpot(player.dimension, player.location);
        if (!spot) {
          player.onScreenDisplay.setActionBar("\u{1F434} \u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043B\u043E\u0448\u0430\u0434\u0438.");
          return;
        }
        if (!takeItem(player, "minecraft:emerald", cost)) {
          player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
          return;
        }
        try {
          const e = player.dimension.spawnEntity(`hs:${id}`, spot);
          assignTrait(e);
        } catch {
        }
        player.playSound("random.orb");
        player.onScreenDisplay.setActionBar(`\u{1F434} \u041F\u0440\u0438\u0437\u0432\u0430\u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C \u043F\u043E\u0440\u043E\u0434\u044B \xAB${breedRu2(id)}\xBB!`);
        again();
      })
    );
  });
  entries.push(backEntry(() => openTraderMenu(player)));
  buildForm(player, "\u{1F95A} \u041F\u0440\u0438\u0437\u0432\u0430\u0442\u044C \u043F\u043E\u0440\u043E\u0434\u0443", body, entries);
}
function openTraderGoods(player) {
  const day = dayAndIndex();
  const again = () => openTraderGoods(player);
  const body = `\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a${countItem(player, "minecraft:emerald")}
\xA77\u041A\u043E\u0440\u043C\u0430 \u0438 \u0441\u0435\u043C\u0435\u043D\u0430. \u0426\u0435\u043D\u044B \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.`;
  const entries = [];
  TRADER_GOODS.forEach((o, i) => {
    const cost = dayPrice(day, i + 10, o.base);
    const arrow = cost < o.base ? "\u{1F4C9}" : cost > o.base ? "\u{1F4C8}" : "";
    entries.push(
      button(`${o.label} \u2014 ${cost} ${emeraldWord(cost)} ${arrow}`.trim(), () => {
        if (!takeItem(player, "minecraft:emerald", cost)) {
          player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
          return;
        }
        giveItemOrDrop(player, o.id, o.count);
        player.playSound("random.orb");
        again();
      }, iconOf(o.id))
    );
  });
  entries.push(backEntry(() => openTraderMenu(player)));
  buildForm(player, "\u{1F33E} \u041A\u043E\u0440\u043C\u0430 \u0438 \u0441\u0435\u043C\u0435\u043D\u0430", body, entries);
}
function openTraderLots(player) {
  const lots = traderLots(player);
  const back = () => openTraderMenu(player);
  if (lots.length === 0) {
    buildForm(player, "\u{1F434} \u041A\u0443\u043F\u0438\u0442\u044C \u0441 \u043F\u043E\u0432\u043E\u0434\u043A\u0430", "\xA77\u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0432\u043E\u0434\u0438\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0440\u044F\u0434\u043E\u043C. \u0417\u0430\u0433\u043B\u044F\u043D\u0438 \u043F\u043E\u0437\u0436\u0435 \u0438\u043B\u0438 \u043F\u043E\u0437\u043E\u0432\u0438 \u0435\u0433\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439.", [backEntry(back)]);
    return;
  }
  const body = `\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a${countItem(player, "minecraft:emerald")}
\xA77\u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0432\u043E\u0434\u0438\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u043D\u0430 \u043F\u043E\u0432\u043E\u0434\u043A\u0435. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0440\u0430\u0441\u0447\u0451\u0442 \u0446\u0435\u043D\u044B.
\xA77\u041A\u0443\u043F\u043B\u0435\u043D\u043D\u0430\u044F \u043B\u043E\u0448\u0430\u0434\u044C \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u0432\u043E\u0435\u0439 \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442 \u0432\u0441\u0435 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430.`;
  const entries = [];
  for (const h of lots) {
    const price = priceBreakdown(h).total;
    entries.push(
      button(`\u{1F434} ${breedLabel(h)} \u2014 ${price} ${emeraldWord(price)}`, () => {
        const real = player.dimension.getEntities({ location: player.location, maxDistance: 24, families: ["horse"] }).find((e) => e.id === h.id);
        if (!real) {
          player.onScreenDisplay.setActionBar("\u{1F434} \u041B\u043E\u0448\u0430\u0434\u044C \u0443\u0436\u0435 \u0443\u0432\u0435\u043B\u0438.");
          openTraderLots(player);
          return;
        }
        showDeal(player, real, "buy", () => openTraderLots(player));
      }, iconOf("minecraft:leather"))
    );
  }
  entries.push(backEntry(back));
  buildForm(player, "\u{1F434} \u041A\u0443\u043F\u0438\u0442\u044C \u0441 \u043F\u043E\u0432\u043E\u0434\u043A\u0430", body, entries);
}
function openTraderMenu(player) {
  const day = dayAndIndex();
  const lots = traderLots(player);
  const body = `\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a${countItem(player, "minecraft:emerald")}
\xA77\u0426\u0435\u043D\u044B \u0434\u043D\u044F (\u0434\u0435\u043D\u044C ${day}) \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.` + (lots.length > 0 ? `
\xA77\u041D\u0430 \u043F\u043E\u0432\u043E\u0434\u043A\u0435 \u0443 \u041A\u043E\u043D\u043E\u0432\u043E\u0434\u0430: \xA7e${lots.length} \u043B\u043E\u0448.` : "") + `
${questSummary(player)}`;
  buildForm(player, "\u{1F9F3} \u0411\u0440\u043E\u0434\u044F\u0447\u0438\u0439 \u041A\u043E\u043D\u043E\u0432\u043E\u0434", body, [
    button(`\u{1F434} \u041A\u0443\u043F\u0438\u0442\u044C \u0441 \u043F\u043E\u0432\u043E\u0434\u043A\u0430 (${lots.length})`, () => openTraderLots(player), iconOf("minecraft:leather")),
    button("\u{1F95A} \u041F\u0440\u0438\u0437\u0432\u0430\u0442\u044C \u043F\u043E\u0440\u043E\u0434\u0443 (10)", () => openTraderBreeds(player), iconOf("hs:horse_scroll")),
    button("\u{1F33E} \u041A\u043E\u0440\u043C\u0430 \u0438 \u0441\u0435\u043C\u0435\u043D\u0430 (9)", () => openTraderGoods(player), iconOf("hs:oats")),
    button("\u{1F4B0} \u041F\u0440\u043E\u0434\u0430\u0442\u044C \u043B\u043E\u0448\u0430\u0434\u044C", () => openSellMenu(player), iconOf("minecraft:emerald")),
    button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442", () => openQuestMenu(player, () => openTraderMenu(player)), iconOf("hs:contract_book")),
    button("\u2716 \u0423\u0439\u0442\u0438", () => void 0)
  ]);
}
var FARRIER_SHOES = [
  ["hs:copper_horseshoe", 2],
  ["hs:iron_horseshoe", 4],
  ["hs:gold_horseshoe", 5],
  ["hs:diamond_horseshoe", 8],
  ["hs:netherite_horseshoe", 14],
  ["hs:winter_horseshoe", 6],
  ["hs:light_horseshoe", 6]
];
var FARRIER_SADDLES = [
  ["hs:saddle_race", 5],
  ["hs:saddle_battle", 6],
  ["hs:saddle_pack", 6],
  ["hs:saddle_royal", 10]
];
var FARRIER_ARMOR = [
  ["hs:copper_horse_armor", 6],
  ["hs:emerald_horse_armor", 12],
  ["hs:netherite_horse_armor", 18]
];
var FARRIER_TOOLS = [
  ["hs:whip", 3],
  ["hs:lasso", 4],
  ["hs:horse_scroll", 3],
  ["hs:saddle_lamp", 4]
];
function openFarrierList(player, title, emoji, list) {
  const again = () => openFarrierList(player, title, emoji, list);
  const body = `\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a${countItem(player, "minecraft:emerald")}
\xA77\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u0435\u0434\u043C\u0435\u0442, \u0447\u0442\u043E\u0431\u044B \u043A\u0443\u043F\u0438\u0442\u044C.`;
  const entries = [];
  for (const [id, cost] of list) {
    entries.push(
      button(`${emoji} ${itemRu(id)} \u2014 ${cost} ${emeraldWord(cost)}`, () => {
        if (!takeItem(player, "minecraft:emerald", cost)) {
          player.onScreenDisplay.setActionBar("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432.");
          return;
        }
        giveItemOrDrop(player, id, 1);
        player.playSound("random.orb");
        again();
      }, iconOf(id))
    );
  }
  entries.push(backEntry(() => openFarrierMenu(player)));
  buildForm(player, title, body, entries);
}
function openFarrierSell(player) {
  const again = () => openFarrierSell(player);
  const oats = countItem(player, "hs:oats");
  const leather = countItem(player, "minecraft:leather");
  const body = `\xA77\u0421\u0434\u0430\u0439 \u0440\u0435\u0441\u0443\u0440\u0441\u044B \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u044B.
\xA77\u041E\u0432\u0451\u0441: \xA7e${oats}/16 \xA77| \u041A\u043E\u0436\u0430: \xA7e${leather}/8`;
  buildForm(player, "\u{1F4E6} \u0421\u0434\u0430\u0442\u044C \u0440\u0435\u0441\u0443\u0440\u0441\u044B", body, [
    button(`\u{1F33E} \u0421\u0434\u0430\u0442\u044C 16 \u043E\u0432\u0441\u0430 \u2014 2 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430 (\u0443 \u0442\u0435\u0431\u044F: ${oats})`, () => {
      if (!takeItem(player, "hs:oats", 16)) {
        player.onScreenDisplay.setActionBar("\u{1F33E} \u041D\u0443\u0436\u043D\u043E 16 \u043E\u0432\u0441\u0430.");
        return;
      }
      giveItemOrDrop(player, "minecraft:emerald", 2);
      player.playSound("random.orb");
      again();
    }, iconOf("hs:oats")),
    button(`\u{1F7EB} \u0421\u0434\u0430\u0442\u044C 8 \u043A\u043E\u0436\u0438 \u2014 3 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0430 (\u0443 \u0442\u0435\u0431\u044F: ${leather})`, () => {
      if (!takeItem(player, "minecraft:leather", 8)) {
        player.onScreenDisplay.setActionBar("\u{1F7EB} \u041D\u0443\u0436\u043D\u043E 8 \u043A\u043E\u0436\u0438.");
        return;
      }
      giveItemOrDrop(player, "minecraft:emerald", 3);
      player.playSound("random.orb");
      again();
    }, iconOf("minecraft:leather")),
    backEntry(() => openFarrierMenu(player))
  ]);
}
function openFarrierMenu(player) {
  const body = `\xA77\u041F\u0440\u043E\u0434\u0430\u0451\u0442 \u043F\u043E\u0434\u043A\u043E\u0432\u044B, \u0441\u0451\u0434\u043B\u0430, \u0431\u0440\u043E\u043D\u044E \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B.
\xA77\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: \xA7a${countItem(player, "minecraft:emerald")}
` + questSummary(player);
  buildForm(player, "\u{1F528} \u041C\u0430\u0441\u0442\u0435\u0440-\u0428\u043E\u0440\u043D\u0438\u043A", body, [
    button(`\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u044B (${FARRIER_SHOES.length})`, () => openFarrierList(player, "\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u044B", "\u{1F97E}", FARRIER_SHOES), iconOf("hs_iron_horseshoe")),
    button(`\u{1F3C7} \u0421\u0451\u0434\u043B\u0430 (${FARRIER_SADDLES.length})`, () => openFarrierList(player, "\u{1F3C7} \u0421\u0451\u0434\u043B\u0430", "\u{1F3C7}", FARRIER_SADDLES), iconOf("hs:saddle_race")),
    button(`\u{1F6E1} \u041A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F (${FARRIER_ARMOR.length})`, () => openFarrierList(player, "\u{1F6E1} \u041A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F", "\u{1F6E1}", FARRIER_ARMOR), iconOf("hs_emerald_horse_armor")),
    button(`\u{1FAA2} \u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B (${FARRIER_TOOLS.length})`, () => openFarrierList(player, "\u{1FAA2} \u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B", "\u{1FAA2}", FARRIER_TOOLS), iconOf("hs:whip")),
    button("\u{1F4E6} \u0421\u0434\u0430\u0442\u044C \u0440\u0435\u0441\u0443\u0440\u0441\u044B", () => openFarrierSell(player), iconOf("hs:oats")),
    button("\u{1F4DC} \u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442", () => openQuestMenu(player, () => openFarrierMenu(player)), iconOf("hs:contract_book")),
    button("\u2716 \u0423\u0439\u0442\u0438", () => void 0)
  ]);
}
var compassTokens = /* @__PURE__ */ new Map();
function trackCompass(player, h) {
  const token = (compassTokens.get(player.id) ?? 0) + 1;
  compassTokens.set(player.id, token);
  let ticks = 0;
  const timer = system4.runInterval(() => {
    if (compassTokens.get(player.id) !== token || ticks++ > 20) {
      system4.clearRun(timer);
      return;
    }
    try {
      if (h.isValid === false || player.isValid === false) {
        system4.clearRun(timer);
        return;
      }
      if (h.dimension.id !== player.dimension.id) {
        player.onScreenDisplay.setActionBar(`\u{1F9ED} ${entityName(h)} \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0438.`);
        system4.clearRun(timer);
        return;
      }
      const d = distTo(player.location, h.location);
      player.onScreenDisplay.setActionBar(
        `\u{1F9ED} ${entityName(h)}: ${directionArrow(player.location, h.location)} ${directionWord(player.location, h.location)} \xB7 ${Math.round(d)} \u043C`
      );
    } catch {
      system4.clearRun(timer);
    }
  }, 10);
}
var SCROLL_PAGE = 12;
function scrollList(player, tab) {
  let list = [];
  try {
    list = player.dimension.getEntities({ location: player.location, maxDistance: 64, families: ["horse"] }).filter((h) => isTamed(h));
  } catch {
    list = [];
  }
  if (tab === "mine") list = list.filter((h) => h.getDynamicProperty(K.owner) === player.id);
  list.sort((a, b) => distTo(player.location, a.location) - distTo(player.location, b.location));
  return list;
}
function openScrollCard(player, h, tab, page) {
  if (!h || h.isValid === false) {
    openScroll(player, tab, page);
    return;
  }
  const back = () => openScroll(player, tab, page);
  const hp = healthOf(h);
  let d = 0;
  let dir = "";
  let arrow = "";
  try {
    d = distTo(player.location, h.location);
    dir = directionWord(player.location, h.location);
    arrow = directionArrow(player.location, h.location);
  } catch {
  }
  const owner = h.getDynamicProperty(K.owner);
  const owned = owner === player.id;
  const roleDef = roleDefOf(roleOf(h));
  const moodDef = MOOD_DEFS[moodOf(h)];
  const body = `\xA7l\u{1F40E} ${entityName(h)}\xA7r  \xA77${breedLabel(h)}
\xA77\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446: \xA7f${owned ? "\u0442\u044B" : playerName(owner)}
\xA77\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435: \xA7f${Math.round(d)} \u043C ${arrow} ${dir}
\xA77\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435: \xA7f${bar(hp.cur, hp.max, 10)} ${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}
\xA77\u0420\u043E\u043B\u044C: \xA7f${roleDef.emoji} ${roleDef.ru} \xA77| \u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435: \xA7f${moodDef.emoji} ${moodDef.ru}
\xA77\u0421\u0442\u0430\u0442\u0443\u0441: \xA7f${statusOf(h) || "\u0432 \u0441\u0442\u0440\u043E\u044E"}`;
  buildForm(player, "\u{1F434} \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043B\u043E\u0448\u0430\u0434\u0438", body, [
    button("\u{1F9ED} \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 (10 \u0441)", () => trackCompass(player, h)),
    button("\u{1F4CB} \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u0441\u043F\u043E\u0440\u0442", () => openHorseMenu(player, h), iconOf("hs:horse_scroll")),
    backEntry(back)
  ]);
}
function openScroll(player, tab, page) {
  const list = scrollList(player, tab);
  const total2 = list.length;
  const pages = Math.max(1, Math.ceil(total2 / SCROLL_PAGE));
  const p = Math.max(0, Math.min(pages - 1, page));
  const slice = list.slice(p * SCROLL_PAGE, p * SCROLL_PAGE + SCROLL_PAGE);
  const mineCount = tab === "mine" ? total2 : scrollList(player, "mine").length;
  const body = `\xA77\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E: \xA7e${total2 === 0 ? 0 : p * SCROLL_PAGE + 1}\u2013${p * SCROLL_PAGE + slice.length} \xA77\u0438\u0437 \xA7e${total2}` + (pages > 1 ? ` \xA77(\u0441\u0442\u0440. ${p + 1}/${pages})` : "") + "\n\xA77\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043B\u043E\u0448\u0430\u0434\u044C, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0441 \u043A\u043E\u043C\u043F\u0430\u0441\u043E\u043C \u0438 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043E\u043C.";
  const entries = [];
  entries.push(button(`${tab === "mine" ? "\u2713 " : ""}\u{1F464} \u041C\u043E\u0438 (${mineCount})`, () => openScroll(player, "mine", 0)));
  entries.push(button(`${tab === "all" ? "\u2713 " : ""}\u{1F30D} \u0412\u0441\u0435 \u0440\u044F\u0434\u043E\u043C (${scrollList(player, "all").length})`, () => openScroll(player, "all", 0)));
  entries.push({ kind: "divider" });
  if (slice.length === 0) {
    entries.push({ kind: "label", text: tab === "mine" ? "\xA77\u0423 \u0442\u0435\u0431\u044F \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u0440\u044F\u0434\u043E\u043C." : "\xA77\u0420\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439." });
  }
  for (const h of slice) {
    let d = 0;
    try {
      d = distTo(player.location, h.location);
    } catch {
      d = 0;
    }
    const st = statusOf(h);
    entries.push(
      button(
        `\u{1F434} ${entityName(h)} \u2014 ${breedLabel(h)}, ${Math.round(d)} \u043C${st ? ` \xB7 ${st}` : ""}`,
        () => openScrollCard(player, h, tab, p)
      )
    );
  }
  if (pages > 1) {
    entries.push({ kind: "divider" });
    if (p > 0) entries.push(button("\u25C0 \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", () => openScroll(player, tab, p - 1)));
    if (p + 1 < pages) entries.push(button("\u25B6 \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", () => openScroll(player, tab, p + 1)));
  }
  entries.push({ kind: "divider" });
  entries.push(button("\u2716 \u0417\u0430\u043A\u0440\u044B\u0442\u044C", () => void 0));
  buildForm(player, "\u{1F4DC} \u0421\u0432\u0438\u0442\u043E\u043A \u043B\u043E\u0448\u0430\u0434\u0435\u0439", body, entries);
}
function showScroll(player) {
  openScroll(player, "mine", 0);
}

// src/systems.ts
import { world as world11, system as system5 } from "@minecraft/server";

// src/structures.ts
import { world as world9, ItemStack as ItemStack3 } from "@minecraft/server";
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
import { world as world10, ItemStack as ItemStack4, BlockPermutation } from "@minecraft/server";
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
    b.dimension.spawnItem(new ItemStack4(seed, 1), { x: b.location.x + 0.5, y: b.location.y + 0.3, z: b.location.z + 0.5 });
  } catch {
  }
}
var ENCH_RU = {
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
        p.onScreenDisplay.setActionBar(`\u2692 \u0423 \u0431\u0440\u043E\u043D\u0438 \u0443\u0436\u0435 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C: ${ENCH_RU[id] ?? id} 3 \u0443\u0440.`);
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
    p.onScreenDisplay.setActionBar(`\u2692 \u0411\u0440\u043E\u043D\u044F \u0443\u0441\u0438\u043B\u0435\u043D\u0430: ${ENCH_RU[id] ?? id} ${ex ? ex.lvl : lvl} \u0443\u0440.`);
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
  system5.runInterval(() => safeTick("tickRiders", tickRiders), 10);
  system5.runInterval(() => {
    safeTick("tickLasso", tickLasso);
    safeTick("tickDowned", tickDowned);
    safeTick("tickFollow", tickFollow);
    safeTick("tickShoes", tickShoes);
  }, 10);
  system5.runInterval(() => safeTick("tickFlight", tickFlight), 2);
  system5.runInterval(() => safeTick("tickCarts", tickCarts), 2);
  system5.runInterval(() => safeTick("tickFoalFlight", tickFoalFlight), 5);
  system5.runInterval(() => safeTick("tickBehavior", tickBehavior), 10);
  system5.runInterval(() => safeTick("tickHerd", tickHerd), 60);
  system5.runInterval(() => safeTick("tickTraders", tickTraders), 10);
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
  world13.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.9.0 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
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
system7.afterEvents.scriptEventReceive.subscribe(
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
system7.runTimeout(() => {
  world13.sendMessage(
    "\xA77[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u043E \u043B\u043E\u0448\u0430\u0434\u0438 \u2014 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u0430\u0441\u043F\u043E\u0440\u0442. \u0425\u043B\u044B\u0441\u0442 \u043C\u0435\u043D\u044F\u0435\u0442 \u0430\u043B\u043B\u044E\u0440, \u043B\u0430\u0441\u0441\u043E \u043B\u043E\u0432\u0438\u0442 \u043C\u043E\u0431\u043E\u0432, \u0420\u043E\u0433 \u0437\u043E\u0432\u0451\u0442 \u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0430\u043A\u0443\u043D\u043E\u0432. \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0438 \u0428\u043E\u0440\u043D\u0438\u043A \u0434\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B. \u041F\u0435\u0433\u0430\u0441 \u0432\u0437\u043B\u0435\u0442\u0430\u0435\u0442 \u0441\u0430\u043C: \u0441\u044F\u0434\u044C \u0432\u0435\u0440\u0445\u043E\u043C \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432\u0432\u0435\u0440\u0445 (\u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043F\u0440\u044B\u0436\u043E\u043A \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435). \u041A\u0440\u0438\u043A\u043D\u0438 \u043A\u043B\u0438\u0447\u043A\u0443 \u043B\u043E\u0448\u0430\u0434\u0438 \u0432 \u0447\u0430\u0442 \u0440\u044F\u0434\u043E\u043C \u2014 \u043E\u043D\u0430 \u043F\u0440\u0438\u0431\u0435\u0436\u0438\u0442. \u0412 1.8 \u043B\u043E\u0448\u0430\u0434\u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0438 \u043C\u043E\u0437\u0433: \u0440\u043E\u043B\u0438, \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u0438 \u043F\u0430\u043C\u044F\u0442\u044C (\u0441\u043C\u043E\u0442\u0440\u0438 \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435), \u041A\u043E\u043D\u043E\u0432\u043E\u0434 \u0432\u043E\u0434\u0438\u0442 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u043D\u0430 \u043F\u043E\u0432\u043E\u0434\u043A\u0435, \u0430 \u0434\u0435\u0440\u0435\u0432\u0435\u043D\u0441\u043A\u0438\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B \u0437\u043E\u0432\u0451\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0451\u043D\u043D\u044B\u0445 \u043B\u043E\u0448\u0430\u0434\u0435\u0439 \u043A \u0434\u043E\u043C\u0443."
  );
}, 100);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvdWlfa2l0LnRzIiwgIi4uLy4uLy4uL3NyYy9kaWFnLnRzIiwgIi4uLy4uLy4uL3NyYy9hY2hpZXZlbWVudHMudHMiLCAiLi4vLi4vLi4vc3JjL2V4dHJhcy50cyIsICIuLi8uLi8uLi9zcmMvZmxpZ2h0LnRzIiwgIi4uLy4uLy4uL3NyYy9haS50cyIsICIuLi8uLi8uLi9zcmMvYmVoYXZpb3IudHMiLCAiLi4vLi4vLi4vc3JjL3N5c3RlbXMudHMiLCAiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMudHMiLCAiLi4vLi4vLi4vc3JjL3dvcmxkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IG9uSXRlbVVzZSwgb25JbnRlcmFjdEVudGl0eSB9IGZyb20gXCIuL2l0ZW1zXCI7XG5pbXBvcnQgeyBzdGFydFN5c3RlbXMsIG9uRGllLCBvbkh1cnQgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvbkJyZWFrQmxvY2ssIG9uSW50ZXJhY3RCbG9jayB9IGZyb20gXCIuL3dvcmxkXCI7XG5pbXBvcnQgeyBsb2dFcnJvciwgc2FmZUhhbmRsZXIsIHNlbmREaWFnIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHsgb25DaGF0Q2FsbCB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5cbmNvbnN0IFBSRUZJWCA9IFwiaHNcIjtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3NltcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwMEE3clx1MDQzQ1x1MDQzRVx1MDQzNCB2MS45LjAgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNELiBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQ6ICR7QlJFRURTLmxlbmd0aH0gKFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NTogJHtNWVRISUNBTF9CUkVFRFMubGVuZ3RofSkuYCk7XG59LCA0MCk7XG5cbnN0YXJ0U3lzdGVtcygpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5pdGVtVXNlLnN1YnNjcmliZShzYWZlSGFuZGxlcihcIml0ZW1Vc2VcIiwgKGV2OiBhbnkpID0+IG9uSXRlbVVzZShldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoRW50aXR5LnN1YnNjcmliZShcbiAgc2FmZUhhbmRsZXIoXCJwbGF5ZXJJbnRlcmFjdFdpdGhFbnRpdHlcIiwgKGV2OiBhbnkpID0+IG9uSW50ZXJhY3RFbnRpdHkoZXYpKSxcbik7XG5cbndvcmxkLmFmdGVyRXZlbnRzLmVudGl0eUh1cnQuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiZW50aXR5SHVydFwiLCAoZXY6IGFueSkgPT4gb25IdXJ0KGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlEaWUuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiZW50aXR5RGllXCIsIChldjogYW55KSA9PiBvbkRpZShldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVyQnJlYWtCbG9jay5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJwbGF5ZXJCcmVha0Jsb2NrXCIsIChldjogYW55KSA9PiBvbkJyZWFrQmxvY2soZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckludGVyYWN0V2l0aEJsb2NrLnN1YnNjcmliZShcbiAgc2FmZUhhbmRsZXIoXCJwbGF5ZXJJbnRlcmFjdFdpdGhCbG9ja1wiLCAoZXY6IGFueSkgPT4gb25JbnRlcmFjdEJsb2NrKGV2KSksXG4pO1xuXG5zeXN0ZW0uYWZ0ZXJFdmVudHMuc2NyaXB0RXZlbnRSZWNlaXZlLnN1YnNjcmliZShcbiAgKGV2ZW50OiBhbnkpID0+IHtcbiAgICB0cnkge1xuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9Omxpc3RgKSB7XG4gICAgICAgIGNvbnN0IGxpc3QgPSBCUkVFRFMubWFwKChiKSA9PiBgJHtiLmlkfSAoJHtiLm5hbWUucnV9KSR7Yi5teXRoaWNhbCA/IFwiIFx1MjcyOFwiIDogXCJcIn1gKS5qb2luKFwiLCBcIik7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2WyR7UFJFRklYfV0gXHUwMEE3ciR7bGlzdH1gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmJyZWVkYCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGJyZWVkID0gZ2V0QnJlZWQoZXZlbnQubWVzc2FnZS50cmltKCkpO1xuICAgICAgICBpZiAoIWJyZWVkKSB7XG4gICAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2NbJHtQUkVGSVh9XSBcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QjogJHtldmVudC5tZXNzYWdlfWApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7YnJlZWQuaWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiAke2JyZWVkLm5hbWUucnV9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpucGNgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgICAgY29uc3QgbnBjID0gZXZlbnQubWVzc2FnZS50cmltKCkgPT09IFwiZmFycmllclwiID8gXCJoczpmYXJyaWVyXCIgOiBcImhzOnRyYWRlclwiO1xuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkobnBjLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3YVske1BSRUZJWH1dIE5QQyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0Q6ICR7bnBjfWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06ZGlhZ2ApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAocGxheWVyICYmIHBsYXllci50eXBlSWQgPT09IFwibWluZWNyYWZ0OnBsYXllclwiKSBzZW5kRGlhZyhwbGF5ZXIpO1xuICAgICAgICBlbHNlIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W2hzOmRpYWddIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQzOFx1MDQ0OFx1MDQ0M1x1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDM2XHUwNDQzXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCIFx1MDQ0MVx1MDQzRVx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzRSAoY29udGVudCBsb2cpLmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06Y2FsbGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBvbkNoYXRDYWxsKHBsYXllciwgU3RyaW5nKGV2ZW50Lm1lc3NhZ2UgPz8gXCJcIikpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06aGVscGApIHtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoXG4gICAgICAgICAgXCJcdTAwQTc2W2hzXSBcdTAwQTdyL3NjcmlwdGV2ZW50IGhzOmxpc3QsIGhzOmJyZWVkIDxpZD4sIGhzOm5wYyB0cmFkZXJ8ZmFycmllciwgaHM6Y2FsbCA8XHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwPiwgaHM6c3RydWN0LCBoczpkaWFnLCBoczpoZWxwXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06c3RydWN0YCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAod29ybGQgYXMgYW55KS5zZXREeW5hbWljUHJvcGVydHkoXCJoczpzdHJ1Y3RfY2RcIiwgMCk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICBsb2dFcnJvcihcInN0cnVjdFwiLCBlKTtcbiAgICAgICAgfVxuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Nltoc10gXHUwMEE3clx1MDQxRlx1MDQzRVx1MDQzOFx1MDQ0MVx1MDQzQSBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzOVx1MDQzQVx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDQxICgke01hdGguZmxvb3IobG9jLngpfSwgJHtNYXRoLmZsb29yKGxvYy55KX0sICR7TWF0aC5mbG9vcihsb2Mueil9KS4uLmApO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKFwic2NyaXB0RXZlbnRcIiwgZSk7XG4gICAgfVxuICB9LFxuICB7IG5hbWVzcGFjZXM6IFtQUkVGSVhdIH0sXG4pO1xuXG5zeXN0ZW0ucnVuVGltZW91dCgoKSA9PiB7XG4gIHdvcmxkLnNlbmRNZXNzYWdlKFxuICAgIFwiXHUwMEE3N1tcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzOCBcdTA0M0RcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTIwMTQgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mi4gXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDAsIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0NDIgXHUwNDNDXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDMyLCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQyIFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0M0VcdTA0MzIuIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0MzggXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBIFx1MDQzNFx1MDQzMFx1MDQ0RVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NEIuIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0MzVcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDMwXHUwNDNDOiBcdTA0NDFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0NcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDMyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1IChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQ0Qlx1MDQzNlx1MDQzRVx1MDQzQSBcdTA0MzIgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDM0XHUwNDQzXHUwNDQ1XHUwNDM1KS4gXHUwNDFBXHUwNDQwXHUwNDM4XHUwNDNBXHUwNDNEXHUwNDM4IFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDMyIFx1MDQ0N1x1MDQzMFx1MDQ0MiBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzRVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzhcdTA0NDIuIFx1MDQxMiAxLjggXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0NcdTA0M0VcdTA0MzdcdTA0MzM6IFx1MDQ0MFx1MDQzRVx1MDQzQlx1MDQzOCwgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzOCBcdTA0M0ZcdTA0MzBcdTA0M0NcdTA0NEZcdTA0NDJcdTA0NEMgKFx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1KSwgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzNSwgXHUwNDMwIFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0IgXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDNBIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQ0My5cIixcbiAgKTtcbn0sIDEwMCk7XG4iLCAie1xuICBcImJyZWVkc1wiOiBbXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFyYWJpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFyYWJpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzIyLCAyNl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI4LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjldLFxuICAgICAgXCJzY2FsZVwiOiAwLjk2LFxuICAgICAgXCJzbG90c1wiOiA5LFxuICAgICAgXCJ3YXRlclwiOiAwLjcsXG4gICAgICBcInRhbWVcIjogWzMsIDVdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJtYW5ldXZlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IC0wLjAyLCBcInNhdFwiOiAxLjIsIFwidmFsXCI6IDAuOTUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFraGFsX3Rla2VcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0NDVcdTA0MzBcdTA0M0JcdTA0NDJcdTA0MzVcdTA0M0FcdTA0MzhcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFraGFsLVRla2VcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzIwLCAyNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAyLFxuICAgICAgXCJzbG90c1wiOiA5LFxuICAgICAgXCJ3YXRlclwiOiAwLjQ1LFxuICAgICAgXCJ0YW1lXCI6IFs0LCA2XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpzdWdhcl9jdWJlXCIsXG4gICAgICBcInBlcmtcIjogXCJzaGltbWVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wNCwgXCJzYXRcIjogMS42LCBcInZhbFwiOiAxLjkgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImZyaWVzaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI0XHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJGcmllc2lhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzAsIDM0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjQsIDAuMzBdLFxuICAgICAgXCJqdW1wXCI6IFswLjU1LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wOCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3dlZXRfY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJkYXJrX3Jlc2lzdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4xMiwgXCJ2YWxcIjogMC40MiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwic2hpcmVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjhcdTA0MzBcdTA0MzlcdTA0NDBcIiwgXCJlblwiOiBcIlNoaXJlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFs0NiwgNTJdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xMSwgMC4xNV0sXG4gICAgICBcImp1bXBcIjogWzAuNCwgMC41Ml0sXG4gICAgICBcInNjYWxlXCI6IDEuMjQsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAwLjgsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImJyZWFkXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMC45NSwgXCJ2YWxcIjogMC42MiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiY2x5ZGVzZGFsZVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxQVx1MDQzQlx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzOVx1MDQzQlwiLCBcImVuXCI6IFwiQ2x5ZGVzZGFsZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDAsIDQ0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTMsIDAuMTddLFxuICAgICAgXCJqdW1wXCI6IFswLjQyLCAwLjU1XSxcbiAgICAgIFwic2NhbGVcIjogMS4xOCxcbiAgICAgIFwic2xvdHNcIjogMjcsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiYXBwbGVcIixcbiAgICAgIFwicGVya1wiOiBcInJhbVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDEsIFwic2F0XCI6IDEuMzUsIFwidmFsXCI6IDEuMjUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcIm11c3RhbmdcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUNcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzNcIiwgXCJlblwiOiBcIk11c3RhbmdcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI3LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAwLjc1LFxuICAgICAgXCJ0YW1lXCI6IFs1LCA4XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfc2hlYWZcIixcbiAgICAgIFwicGVya1wiOiBcInBsYWluc1wiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDEsIFwic2F0XCI6IDAuNjUsIFwidmFsXCI6IDEuMDUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFwcGFsb29zYVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQzRlx1MDQzRlx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQzMFwiLCBcImVuXCI6IFwiQXBwYWxvb3NhXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNCwgMjhdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNSwgMC4zMV0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTIsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMiwgNF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJhZ2lsZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7XG4gICAgICAgIFwiaHVlXCI6IDAuMDgsXG4gICAgICAgIFwic2F0XCI6IDAuMjIsXG4gICAgICAgIFwidmFsXCI6IDIuNixcbiAgICAgICAgXCJwYXR0ZXJuXCI6IFwic3BvdHNcIixcbiAgICAgICAgXCJkZW5zaXR5XCI6IDAuMTYsXG4gICAgICAgIFwic3BvdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuNCwgXCJ2YWxcIjogMC4yOCB9XG4gICAgICB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiYW5kYWx1c2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiQW5kYWx1c2lhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjQsIDAuMzBdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuOF0sXG4gICAgICBcInNjYWxlXCI6IDEuMDQsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAwLjgsXG4gICAgICBcInRhbWVcIjogWzMsIDVdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOm9hdF9tYXNoXCIsXG4gICAgICBcInBlcmtcIjogXCJicmF2ZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wNywgXCJ2YWxcIjogMS43LCBcInBhdHRlcm5cIjogXCJkYXBwbGVcIiwgXCJkZW5zaXR5XCI6IDAuMzQgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImljZWxhbmRpY1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiSWNlbGFuZGljXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xOCwgMC4yNF0sXG4gICAgICBcImp1bXBcIjogWzAuNSwgMC42NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuNCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6Y2xvdmVyXCIsXG4gICAgICBcInBlcmtcIjogXCJ0b2x0XCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wNywgXCJzYXRcIjogMC45LCBcInZhbFwiOiAxLjc1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJoYWZsaW5nZXJcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjVcdTA0MzBcdTA0NDRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzNcdTA0MzVcdTA0NDBcIiwgXCJlblwiOiBcIkhhZmxpbmdlclwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjJdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuNzVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjkyLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAyXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJzdWdhclwiLFxuICAgICAgXCJwZXJrXCI6IFwibW91bnRhaW5cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMDUsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS4zNSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwidW5pY29yblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1wiLCBcImVuXCI6IFwiVW5pY29yblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzQsIDM4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjc1LCAwLjk1XSxcbiAgICAgIFwic2NhbGVcIjogMC45NSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2FwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJoZWFsX3JpZGVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDMsIFwidmFsXCI6IDMuMiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwicGVnYXN1c1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MVwiLCBcImVuXCI6IFwiUGVnYXN1c1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjgsIDMyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjg1LCAxLjA1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJnbGlkZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjA4LCBcInZhbFwiOiAyLjQgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImluZmVybmFsXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDE4XHUwNDNEXHUwNDQ0XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFwiLCBcImVuXCI6IFwiSW5mZXJuYWwgU3RlZWRcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCA0MF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI4LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjg1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wNSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuMSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2FwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJmaXJlXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAzLCBcInNhdFwiOiAxLjQsIFwidmFsXCI6IDAuNTUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBoYW50b21fc3RlZWRcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUJcdTA0NDNcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ0XHUwNDMwXHUwNDNEXHUwNDQyXHUwNDNFXHUwNDNDXCIsIFwiZW5cIjogXCJNb29ubGl0IFBoYW50b21cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI2LCAwLjMyXSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjg1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMC45LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJuaWdodFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC42LCBcInNhdFwiOiAwLjUsIFwidmFsXCI6IDEuMyB9XG4gICAgfVxuICBdXG59XG4iLCAiaW1wb3J0IGRhdGEgZnJvbSBcIi4vYnJlZWRzLmpzb25cIjtcblxuZXhwb3J0IGludGVyZmFjZSBCcmVlZCB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWU6IHsgcnU6IHN0cmluZzsgZW46IHN0cmluZyB9O1xuICBoZWFsdGg6IFtudW1iZXIsIG51bWJlcl07XG4gIHNwZWVkOiBbbnVtYmVyLCBudW1iZXJdO1xuICBqdW1wOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzY2FsZTogbnVtYmVyO1xuICBzbG90czogbnVtYmVyO1xuICB3YXRlcjogbnVtYmVyO1xuICB0YW1lOiBbbnVtYmVyLCBudW1iZXJdO1xuICBmYXZvcml0ZTogc3RyaW5nO1xuICBwZXJrOiBzdHJpbmc7XG4gIG15dGhpY2FsOiBib29sZWFuO1xuICBjb2F0OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbn1cblxuZXhwb3J0IGNvbnN0IE5BTUVTUEFDRSA9IFwiaHNcIjtcblxuZXhwb3J0IGNvbnN0IEJSRUVEUzogcmVhZG9ubHkgQnJlZWRbXSA9IGRhdGEuYnJlZWRzIGFzIHVua25vd24gYXMgQnJlZWRbXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkRW50aXR5SWQoYnJlZWQ6IEJyZWVkKTogc3RyaW5nIHtcbiAgcmV0dXJuIGAke05BTUVTUEFDRX06JHticmVlZC5pZH1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0QnJlZWQoaWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIEJSRUVEUy5maW5kKChiKSA9PiBiLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZE9mRW50aXR5KHR5cGVJZDogc3RyaW5nKTogQnJlZWQgfCB1bmRlZmluZWQge1xuICBpZiAoIXR5cGVJZC5zdGFydHNXaXRoKGAke05BTUVTUEFDRX06YCkpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiBnZXRCcmVlZCh0eXBlSWQuc2xpY2UoTkFNRVNQQUNFLmxlbmd0aCArIDEpKTtcbn1cblxuZXhwb3J0IGNvbnN0IE1ZVEhJQ0FMX0JSRUVEUzogcmVhZG9ubHkgQnJlZWRbXSA9IEJSRUVEUy5maWx0ZXIoKGIpID0+IGIubXl0aGljYWwpO1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IG9wZW5Ib3JzZU1lbnUsIG9wZW5UcmFkZXJNZW51LCBvcGVuRmFycmllck1lbnUsIHNob3dTY3JvbGwgfSBmcm9tIFwiLi91aVwiO1xuaW1wb3J0IHsgc2hvd0JvbmRDaGFuZ2UgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvcGVuUXVlc3RNZW51LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyBvcGVuTmFtZUJvb2tNZW51LCBvcGVuQ2FydE1lbnUsIGVxdWlwVmVsdHJhcCwgc3luY0hvcnNlVmlzdWFscyB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgZ3JhbnQsIHJlY29yZFRhbWVkQnJlZWQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHsgY3VyZUNvbGQsIGlzQ29sZCB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5pbXBvcnQgKiBhcyBBSSBmcm9tIFwiLi9haVwiO1xuXG5jb25zdCBCUkVFRElOR19GT09EUyA9IG5ldyBTZXQoW1wiaHM6b2F0X21hc2hcIiwgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCBcImhzOnN1Z2FyX2N1YmVcIiwgXCJoczpzd2VldF9jYXJyb3RcIiwgXCJoczpncmFpbl9taXhcIl0pO1xuXG5mdW5jdGlvbiBjb25zdW1lSGVsZChwbGF5ZXI6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICBjb25zdCBjdXIgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICBpZiAoY3VyICYmIGN1ci50eXBlSWQgPT09IGl0ZW1TdGFjay50eXBlSWQpIHtcbiAgICAgIGlmIChjdXIuYW1vdW50ID4gMSkge1xuICAgICAgICBjdXIuYW1vdW50IC09IDE7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgY3VyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGZhdm9yaXRlT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKGJyKSByZXR1cm4gYnIuZmF2b3JpdGU7XG4gIHJldHVybiBTLkJSRUVEX0ZPT0RbaC50eXBlSWRdID8/IFwibWluZWNyYWZ0OmFwcGxlXCI7XG59XG5cbmZ1bmN0aW9uIHRyeUJyZWVkKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGlmICghQlJFRURJTkdfRk9PRFMuaGFzKGl0ZW1JZCkpIHJldHVybiBmYWxzZTtcbiAgaWYgKFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG90aGVyID0gcGxheWVyLmRpbWVuc2lvblxuICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgaWYgKGUuaWQgPT09IGguaWQgfHwgUy5pc0JhYnkoZSkgfHwgIVMuaXNUYW1lZChlKSB8fCBlLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDptdWxlXCIgfHwgZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRvbmtleVwiKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCB0ID0gUy5nZXROdW0oZSwgXCJoczpicmVkX3JlYWR5XCIsIDApO1xuICAgICAgcmV0dXJuIG5vdyAtIHQgPCAyMDAwMCAmJiBub3cgLSB0ID4gMTAwMDtcbiAgICB9KTtcbiAgaWYgKG90aGVyKSB7XG4gICAgLy8gdmFuaWxsYS1zdHlsZSA1MC81MCBicmVlZCBpbmhlcml0YW5jZSB3aXRob3V0IGh5YnJpZHNcbiAgICBjb25zdCBhID0gYnJlZWRPZkVudGl0eShvdGhlci50eXBlSWQpO1xuICAgIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBsZXQgY2hpbGRUeXBlID0gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICBpZiAoYSB8fCBiKSB7XG4gICAgICBjb25zdCBwaWNrID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IGEgPz8gYiA6IGIgPz8gYTtcbiAgICAgIGlmIChwaWNrKSBjaGlsZFR5cGUgPSBgaHM6JHtwaWNrLmlkfWA7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHtcbiAgICAgIHg6IChoLmxvY2F0aW9uLnggKyBvdGhlci5sb2NhdGlvbi54KSAvIDIsXG4gICAgICB5OiBNYXRoLm1heChoLmxvY2F0aW9uLnksIG90aGVyLmxvY2F0aW9uLnkpLFxuICAgICAgejogKGgubG9jYXRpb24ueiArIG90aGVyLmxvY2F0aW9uLnopIC8gMixcbiAgICB9O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiYWJ5ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShjaGlsZFR5cGUsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBiYWJ5LnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzLCBgJHtTLmVudGl0eU5hbWUob3RoZXIpfSAoJHtTLmJyZWVkTGFiZWwob3RoZXIpfSkgKyAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSlgKTtcbiAgICAgIC8vIEZvYWxzIGZvbGxvdyB0aGVpciBtb3RoZXIgKHRoZSBob3JzZSB0aGF0IHdhcyBmZWQgZmlyc3QgLyBzZWNvbmQpLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYmFieS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgb3RoZXIuaWQpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNldE1vdGhlclwiLCBlKTtcbiAgICAgIH1cbiAgICAgIFMuYXNzaWduVHJhaXQoYmFieSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmJyZWF0aFwiKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0E6ICR7Uy5icmVlZExhYmVsKGJhYnkpfSFgKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJicmVlZGVyXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIG90aGVyLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgRGF0ZS5ub3coKSk7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzlFIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDNBIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MzZcdTA0MzUgXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGZlZWRIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtU3RhY2s6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBpZiAoZG93bmVkKSB7XG4gICAgaWYgKCFTLkZPT0RTW2lkXSAmJiBpZCAhPT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIpIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDIVwiKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWF4KDEsIGhwLmVmZmVjdGl2ZU1heCAvIDIpKTtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmRvd25lZCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdW5kZWZpbmVkKTtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCEgXHUwNDE2XHUwNDM4XHUwNDM3XHUwNDNEXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDMuYCk7XG4gICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzYXZlXCIpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIC8vIGN1cmUgem9tYmllIGhvcnNlXG4gIGlmIChoLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIgJiYgKGlkID09PSBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiB8fCBpZCA9PT0gXCJoczpvYXRfbWFzaFwiKSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvcmlnID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgIGNvbnN0IGN1cmVkID0gaC5kaW1lbnNpb24uc3Bhd25FbnRpdHkob3JpZywgbG9jKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGN1cmVkLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBTLm1hcmtUYW1lZChjdXJlZCk7XG4gICAgICBjdXJlZC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICAgIFMuc2V0TnVtKGN1cmVkLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgIGlmIChuYW1lVGFnKSBjdXJlZC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgIGgucmVtb3ZlKCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzOFx1MDQ0MVx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtTLmJyZWVkTGFiZWwoY3VyZWQpfSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICAvLyBIZXJicyBjdXJlIGEgY29sZCBhdCBvbmNlLlxuICBpZiAoaWQgPT09IFwiaHM6aGVyYl9idW5kbGVcIiAmJiBpc0NvbGQoaCkpIHtcbiAgICB0cnkge1xuICAgICAgY3VyZUNvbGQoaCwgXCJoZXJiXCIpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERjNGICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzJcdTA0NEJcdTA0M0JcdTA0MzVcdTA0NDdcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDNBXHUwNDNFXHUwNDNDIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMiFgKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBjb25zdCBmb29kID0gUy5GT09EU1tpZF07XG4gIGlmICghZm9vZCkgcmV0dXJuIGZhbHNlO1xuICAvLyBicmVlZGluZyAodGFtZWQgYWR1bHRzKVxuICBpZiAodHJ5QnJlZWQocGxheWVyLCBoLCBpZCkpIHtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIGZvb2QuaGVhbCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgKGZvb2Quc3RhbWluYSA/PyAxNSkpKTtcbiAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCkgKyAoZm9vZC50aGlyc3QgPz8gNikpKTtcbiAgICBpZiAoUy5pc0JhYnkoaCkpIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5mb2FsRmVkLCBTLmdldE51bShoLCBTLksuZm9hbEZlZCwgMCkgKyAxKTtcbiAgICB9XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIHF1ZXN0RXZlbnQocGxheWVyLCBcImZlZWRcIik7XG4gICAgaWYgKFMuaXNUYW1lZChoKSkge1xuICAgICAgcmVjb3JkVGFtZWRCcmVlZChwbGF5ZXIsIGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpPy5pZCk7XG4gICAgICBjb25zdCBmYXYgPSBmYXZvcml0ZU9mKGgpO1xuICAgICAgY29uc3Qgb2xkTGV2ZWwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgIGxldCBnYWluID0gZmF2ID09PSBpZCA/IGZvb2QuYm9uZCAqIDIgOiBmb29kLmJvbmQ7XG4gICAgICAvLyB2MS44IG1lbW9yeTogYSBmYXZvdXJpdGUgdHJlYXQgaXMgcmVtZW1iZXJlZCBhbmQgY2xlYXJzIGEgZ3J1ZGdlIGF0IG9uY2UuXG4gICAgICBpZiAoZmF2ID09PSBpZCkgQUkucmVjb3JkRmF2b3JpdGUoaCwgcGxheWVyLmlkKTtcbiAgICAgIC8vIFNhdmluZyBhIGhvcnNlIHdpdGhpbiA2MCBzZWNvbmRzIGFmdGVyIGEgZmFsbCBnaXZlcyBhIGJpZywgbGFzdGluZyBib29zdC5cbiAgICAgIGNvbnN0IGZlbGxBdCA9IFMuZ2V0TnVtKGgsIFMuSy5mZWxsQXQsIDApO1xuICAgICAgaWYgKGZlbGxBdCA+IDAgJiYgRGF0ZS5ub3coKSAtIGZlbGxBdCA8IDYwMDAwKSB7XG4gICAgICAgIEFJLnJlY29yZFNhdmVkKGgsIHBsYXllci5pZCk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5mZWxsQXQsIDApO1xuICAgICAgICBnYWluICs9IDEuNTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiAke1MuZW50aXR5TmFtZShoKX0gXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDNFXHUwNDNDXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDMwIFx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzUgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGISBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFLmApO1xuICAgICAgfVxuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIGdhaW4pKTtcbiAgICAgIGlmICghaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgICAgc2hvd0JvbmRDaGFuZ2UocGxheWVyLCBoLCBvbGRMZXZlbCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5taW4oNC45LCBTLmJvbmRPZihoKSArIGZvb2QuYm9uZCAqIChmYXZvcml0ZU9mKGgpID09PSBpZCA/IDIgOiAxKSAqIDAuNikpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuYnJlZWRMYWJlbChoKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQSBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0MzU6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfSAoXHUwNDQxXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQ0QylgKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JbnRlcmFjdEVudGl0eShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnBsYXllcjtcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0O1xuICBpZiAoIXBsYXllciB8fCAhdGFyZ2V0KSByZXR1cm47XG4gIHRyeSB7XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6dHJhZGVyXCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmZhcnJpZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmNhcnRcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuQ2FydE1lbnUocGxheWVyLCB0YXJnZXQpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFTLmlzSG9yc2VFbnRpdHkodGFyZ2V0KSkgcmV0dXJuO1xuICAgIFMuYXNzaWduVHJhaXQodGFyZ2V0KTtcbiAgICBpZiAocGxheWVyLmlzU25lYWtpbmcpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIHRhcmdldCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBoZWxkID0gZXYuaXRlbVN0YWNrO1xuICAgIGlmIChoZWxkKSB7XG4gICAgICBpZiAoU3RyaW5nKGhlbGQudHlwZUlkKS5zdGFydHNXaXRoKFwiaHM6dmVsdHJhcF9cIikpIHtcbiAgICAgICAgZXF1aXBWZWx0cmFwKHBsYXllciwgdGFyZ2V0LCBoZWxkLnR5cGVJZCwgKCkgPT4gY29uc3VtZUhlbGQocGxheWVyLCBoZWxkKSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGZlZWRIb3JzZShwbGF5ZXIsIHRhcmdldCwgaGVsZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiByZWxlYXNlTGFzc28ocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgbGV0IHJlbGVhc2VkID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICBpZiAoZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpID09PSBwbGF5ZXIuaWQpIHtcbiAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgcmVsZWFzZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKHJlbGVhc2VkKSB7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDFCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRS5cIik7XG4gIH1cbiAgcmV0dXJuIHJlbGVhc2VkO1xufVxuXG5mdW5jdGlvbiB1c2VMYXNzbyhwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBpZiAocmVsZWFzZUxhc3NvKHBsYXllcikpIHJldHVybjtcbiAgbGV0IGhpdHM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaGl0cyA9IHBsYXllci5nZXRFbnRpdGllc0Zyb21WaWV3RGlyZWN0aW9uKHsgbWF4RGlzdGFuY2U6IDE0IH0pO1xuICB9IGNhdGNoIHtcbiAgICBoaXRzID0gW107XG4gIH1cbiAgZm9yIChjb25zdCBoaXQgb2YgaGl0cykge1xuICAgIGNvbnN0IGUgPSBoaXQuZW50aXR5O1xuICAgIGlmICghZSB8fCBTLkxBU1NPX0RFTlkuaGFzKGUudHlwZUlkKSkgY29udGludWU7XG4gICAgaWYgKFMuSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKSkgcmV0dXJuO1xuICAgIGlmICghUy5MQVNTT19BTExPVy5pbmNsdWRlcyhlLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBlLmFkZFRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgcGxheWVyLmlkKTtcbiAgICAgIGlmIChTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhlLnR5cGVJZCkpIHF1ZXN0RXZlbnQocGxheWVyLCBcInpvbWJpZVwiKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDFGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDNEXHUwNDNFISBcdTA0MThcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQyNlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM1XHUwNDNEXHUwNDMwIChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM1XHUwNDUxIFx1MDQzRFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0NDJcdTA0NEMpLlwiKTtcbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG59XG5cbmZ1bmN0aW9uIGN5Y2xlR2FpdChwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGcgPSAoTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpICsgMSkgJSA0O1xuICBTLnNldE51bShoLCBTLksuZ2FpdCwgZyk7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tnXX1gKTtcbn1cblxuZnVuY3Rpb24gdHJ5UmFtKHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgaGVhdnkgPSBiciAmJiAoYnIucGVyayA9PT0gXCJyYW1cIiB8fCBici5pZCA9PT0gXCJhbmRhbHVzaWFuXCIpO1xuICBpZiAoIWhlYXZ5KSByZXR1cm47XG4gIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGxpc3QgPSBoLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICBjb25zdCBmeCA9IC1NYXRoLnNpbihyb3QpO1xuICBjb25zdCBmeiA9IE1hdGguY29zKHJvdCk7XG4gIGxldCBoaXQgPSBmYWxzZTtcbiAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICBpZiAoZS5pZCA9PT0gaC5pZCB8fCBlLmlkID09PSBwbGF5ZXIuaWQpIGNvbnRpbnVlO1xuICAgIGlmIChTLkhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCkgfHwgZS50eXBlSWQgPT09IFwiaHM6Y2FydFwiIHx8IGUudHlwZUlkID09PSBcImhzOmNhcnJpYWdlXCIgfHwgZS50eXBlSWQgPT09IFwiaHM6cGxvd1wiKSBjb250aW51ZTtcbiAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICBjb25zdCBkeiA9IGUubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICBjb25zdCBkb3QgPSBkeCAqIGZ4ICsgZHogKiBmejtcbiAgICBpZiAoZG90IDwgMC41KSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgZS5hcHBseUtub2NrYmFjayh7IHg6IChkeCAvIE1hdGgubWF4KDEsIGRvdCkpICogMS42ICsgZnggKiAxLjIsIHo6IChkeiAvIE1hdGgubWF4KDEsIGRvdCkpICogMS42ICsgZnogKiAxLjIgfSwgMC41KTtcbiAgICAgIGUuYXBwbHlEYW1hZ2UoNiwgeyBjYXVzZTogXCJlbnRpdHlBdHRhY2tcIiwgZGFtYWdpbmdFbnRpdHk6IHBsYXllciB9KTtcbiAgICAgIGhpdCA9IHRydWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgaWYgKGhpdCkge1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLnggKyBmeCAqIDEuNSwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56ICsgZnogKiAxLjUgfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hdHRhY2tcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdXNlSG9ybihwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBkaW0gPSBwbGF5ZXIuZGltZW5zaW9uO1xuICBsZXQgYm91bmQ6IGFueSB8IHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBib3VuZCA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA5NiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbiAgICAgIHJldHVybiBiciAmJiBici5teXRoaWNhbCAmJiBTLmlzVGFtZWQoZSk7XG4gICAgfSk7XG4gIH0gY2F0Y2gge1xuICAgIGJvdW5kID0gdW5kZWZpbmVkO1xuICB9XG4gIGlmIChib3VuZCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByb3QgPSBwbGF5ZXIuZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgYm91bmQudGVsZXBvcnQoeyB4OiBwbGF5ZXIubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAzLCB5OiBwbGF5ZXIubG9jYXRpb24ueSwgejogcGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMyB9KTtcbiAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGJvdW5kLmxvY2F0aW9uKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYWlkLmhvcm5cIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4ICR7Uy5lbnRpdHlOYW1lKGJvdW5kKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQyMFx1MDQzRVx1MDQzM1x1MDQzRVx1MDQzQyFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgYnIgPSBNWVRISUNBTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTVlUSElDQUxfQlJFRURTLmxlbmd0aCldO1xuICB0cnkge1xuICAgIGNvbnN0IHJvdCA9IHBsYXllci5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgY29uc3QgbG9jID0geyB4OiBwbGF5ZXIubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiA0LCB5OiBwbGF5ZXIubG9jYXRpb24ueSwgejogcGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogNCB9O1xuICAgIGNvbnN0IGUgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgbG9jKTtcbiAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgIFMubWFya1RhbWVkKGUpO1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgIFMuc2V0TnVtKGUsIFMuSy50cnVzdCwgMyk7XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFpZC5ob3JuXCIpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggXHUwNDIwXHUwNDNFXHUwNDMzIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzQjogJHtici5uYW1lLnJ1fSFgKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdXNlQ2FydChwbGF5ZXI6IGFueSwgaXRlbUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgZW50aXR5SWQgPSBpdGVtSWQgPT09IFwiaHM6Y2FydFwiID8gXCJoczpjYXJ0XCIgOiBpdGVtSWQgPT09IFwiaHM6Y2FycmlhZ2VcIiA/IFwiaHM6Y2FycmlhZ2VcIiA6IFwiaHM6cGxvd1wiO1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICBjb25zdCBjYXJ0ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShlbnRpdHlJZCwgeyB4OiBsb2MueCwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICBsZXQgaG9yc2UgPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgIGlmICghaG9yc2UgfHwgIVMuaXNIb3JzZUVudGl0eShob3JzZSkpIHtcbiAgICAgIGhvcnNlID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maW5kKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSk7XG4gICAgfVxuICAgIGlmIChob3JzZSkge1xuICAgICAgaG9yc2Uuc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiLCBjYXJ0LmlkKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGhvcnNlLmFkZFRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwiY2FydFRhZ1wiLCBlKTtcbiAgICAgIH1cbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURFREUgJHtTLmVudGl0eU5hbWUoY2FydCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LmApO1xuICAgICAgZ3JhbnQocGxheWVyLCBcImNhcnRcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAuIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RSBcdTA0MzggXHUwNDM4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH1cbiAgICBwbGF5ZXIucGxheVNvdW5kKFwiYmxvY2sud29vZC5wbGFjZVwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSXRlbVVzZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnNvdXJjZTtcbiAgY29uc3QgaXRlbVN0YWNrID0gZXYuaXRlbVN0YWNrO1xuICBpZiAoIXBsYXllciB8fCAhaXRlbVN0YWNrKSByZXR1cm47XG4gIGNvbnN0IGlkID0gaXRlbVN0YWNrLnR5cGVJZDtcbiAgdHJ5IHtcbiAgICBpZiAoaWQgPT09IFwiaHM6d2hpcFwiKSB7XG4gICAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgICBjb25zdCBoID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICAgIGlmIChoICYmIFMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICBjeWNsZUdhaXQocGxheWVyLCBoKTtcbiAgICAgICAgdHJ5UmFtKHBsYXllciwgaCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgICAuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICAgICAgICBpZiAobmVhcikgY3ljbGVHYWl0KHBsYXllciwgbmVhcik7XG4gICAgICAgIGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQy5cIik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpsYXNzb1wiKSB7XG4gICAgICB1c2VMYXNzbyhwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bXl0aGljX2hvcm5cIikge1xuICAgICAgdXNlSG9ybihwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6aG9yc2Vfc2Nyb2xsXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gc2hvd1Njcm9sbChwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNvbnRyYWN0X2Jvb2tcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bmFtZV9ib29rXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3Blbk5hbWVCb29rTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOnNhZGRsZV9sYW1wXCIpIHtcbiAgICAgIGNvbnN0IG5lYXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgICAgIGlmIChuZWFyKSB7XG4gICAgICAgIG5lYXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wLCB0cnVlKTtcbiAgICAgICAgc3luY0hvcnNlVmlzdWFscyhuZWFyKTtcbiAgICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0ExIFx1MDQyNFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0NTFcdTA0M0QgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzNTogJHtTLmVudGl0eU5hbWUobmVhcil9YCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENBMSBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6Y2FydFwiIHx8IGlkID09PSBcImhzOmNhcnJpYWdlXCIgfHwgaWQgPT09IFwiaHM6cGxvd1wiKSB7XG4gICAgICB1c2VDYXJ0KHBsYXllciwgaWQpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiaXRlbVVzZVwiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgeyBnZXRCcmVlZCB9O1xuIiwgImltcG9ydCB7IEVudGl0eSwgUGxheWVyLCB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBCcmVlZCwgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuZXhwb3J0IGNvbnN0IEsgPSB7XG4gIHRydXN0OiBcImhzOnRydXN0XCIsXG4gIHN0YW1pbmE6IFwiaHM6c3RhbWluYVwiLFxuICB0aGlyc3Q6IFwiaHM6dGhpcnN0XCIsXG4gIGdhaXQ6IFwiaHM6Z2FpdFwiLFxuICBkb3duZWQ6IFwiaHM6ZG93bmVkXCIsXG4gIGluZmVjdGVkOiBcImhzOmluZmVjdGVkXCIsXG4gIG9yaWc6IFwiaHM6b3JpZ1wiLFxuICB0YW1lZDogXCJoczp0YW1lZFwiLFxuICBwYXJlbnRzOiBcImhzOnBhcmVudHNcIixcbiAgbW9kZTogXCJoczptb2RlXCIsXG4gIG93bmVyOiBcImhzOm93bmVyXCIsXG4gIHNob2U6IFwiaHM6c2hvZVwiLFxuICBzaG9lRHVyYTogXCJoczpzaG9lX2R1cmFcIixcbiAgbGFtcDogXCJoczpsYW1wXCIsXG4gIHRldGhlcjogXCJoczp0ZXRoZXJcIixcbiAgbGFzc286IFwiaHM6bGFzc29cIixcbiAgbGFzc29CeTogXCJoczpsYXNzb19ieVwiLFxuICB0cmFpdDogXCJoczp0cmFpdFwiLFxuICBmb2FsRmVkOiBcImhzOmZvYWxfZmVkXCIsXG4gIHhwOiBcImhzOnhwX3NwZWVkXCIsXG4gIG5hbWU6IFwiaHM6bmFtZVwiLFxuICBwdWxsOiBcImhzOnB1bGxcIixcbiAgdmVsdHJhcDogXCJoczp2ZWx0cmFwXCIsXG4gIHF1ZXN0OiBcImhzOnF1ZXN0XCIsXG4gIGxhc3RRdWVzdDogXCJoczpsYXN0cXVlc3RcIixcbiAgbGFzdFBvczogXCJoczpsYXN0cG9zXCIsXG4gIGhvbWU6IFwiaHM6aG9tZVwiLFxuICBhY2g6IFwiaHM6YWNoXCIsXG4gIGJyZWVkczogXCJoczp0YW1lZF9icmVlZHNcIixcbiAgYXJtb3JFbmNoOiBcImhzOmFybW9yX2VuY2hcIixcbiAgYmFnczogXCJoczpiYWdzXCIsXG4gIGZvYWw6IFwiaHM6Zm9hbFwiLFxuICBoZXJkTGVhZGVyOiBcImhzOmhlcmRfbGVhZGVyXCIsXG4gIG1vdGhlcjogXCJoczptb3RoZXJcIixcbiAgcmVzdDogXCJoczpyZXN0XCIsXG4gIHdldDogXCJoczp3ZXRcIixcbiAgZmxpZ2h0OiBcImhzOmZsaWdodFwiLFxuICBmbHlCYXNlOiBcImhzOmZseV9iYXNlXCIsXG4gIGZseVN0OiBcImhzOmZseV9zdFwiLFxuICBjb2xkOiBcImhzOmNvbGRcIixcbiAgd2FybTogXCJoczp3YXJtXCIsXG4gIGNhbGw6IFwiaHM6Y2FsbFwiLFxuICAvLyB2MS44IEFJOiByb2xlcywgbW9vZCwgbWVtb3J5LCBwbGFjZXMsIGNvbW1hbmRzIGFuZCBnb2Fsc1xuICByb2xlOiBcImhzOnJvbGVcIixcbiAgbW9vZDogXCJoczptb29kXCIsXG4gIG1vb2RUOiBcImhzOm1vb2RfdFwiLFxuICBnb2FsOiBcImhzOmdvYWxcIixcbiAgZ29hbFVudGlsOiBcImhzOmdvYWxfdW50aWxcIixcbiAgZ29hbFg6IFwiaHM6Z29hbF94XCIsXG4gIGdvYWxZOiBcImhzOmdvYWxfeVwiLFxuICBnb2FsWjogXCJoczpnb2FsX3pcIixcbiAgbWVtOiBcImhzOm1lbVwiLFxuICBwbWVtOiBcImhzOnBtZW1cIixcbiAgcGxhY2VzOiBcImhzOnBsYWNlc1wiLFxuICBzZWVuOiBcImhzOnNlZW5cIixcbiAgZmVsbEF0OiBcImhzOmZlbGxfYXRcIixcbiAgbG92ZWRBdDogXCJoczpsb3ZlZF9hdFwiLFxuICBzbGVwdEF0OiBcImhzOnNsZXB0X2F0XCIsXG4gIHdhbGtlZEF0OiBcImhzOndhbGtlZF9hdFwiLFxuICBodXJ0QXQ6IFwiaHM6aHVydF9hdFwiLFxuICBmcmllbmRUOiBcImhzOmZyaWVuZF90XCIsXG4gIGNtZDogXCJoczpjbWRcIixcbiAgYmVsbDogXCJoczpiZWxsXCIsXG4gIHlpZWxkOiBcImhzOnlpZWxkXCIsXG4gIHRyYWRlcjogXCJoczp0cmFkZXJcIixcbiAgZm9hbE5hbm55OiBcImhzOmZvYWxfbmFubnlcIixcbiAgbGVhZENtZDogXCJoczpsZWFkX2NtZFwiLFxuICBwYXRBdDogXCJoczpwYXRfYXRcIixcbn0gYXMgY29uc3Q7XG5cbi8vIFNldHMgdGhlIGhvcnNlIGNvbW1hbmQgbW9kZSBhbmQga2VlcHMgdGhlIGhzX2ZvbGxvdyB0YWcgaW4gc3luYyBmb3IgZmFzdCBsb29rdXBzLlxuZXhwb3J0IGZ1bmN0aW9uIHNldE1vZGUoZTogRW50aXR5LCBtb2RlOiBcImZyZWVcIiB8IFwic3RheVwiIHwgXCJmb2xsb3dcIik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsubW9kZSwgbW9kZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgaWYgKG1vZGUgPT09IFwiZm9sbG93XCIpIGUuYWRkVGFnKFwiaHNfZm9sbG93XCIpO1xuICAgIGVsc2UgZS5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBjb25zdCBWRUxUUkFQUyA9IFtcbiAgXCJ3aGl0ZVwiLCBcIm9yYW5nZVwiLCBcIm1hZ2VudGFcIiwgXCJsaWdodF9ibHVlXCIsIFwieWVsbG93XCIsIFwibGltZVwiLCBcInBpbmtcIiwgXCJncmF5XCIsXG4gIFwibGlnaHRfZ3JheVwiLCBcImN5YW5cIiwgXCJwdXJwbGVcIiwgXCJibHVlXCIsIFwiYnJvd25cIiwgXCJncmVlblwiLCBcInJlZFwiLCBcImJsYWNrXCIsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgZnVuY3Rpb24gdmVsdHJhcEluZGV4KGl0ZW1JZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgaWYgKCFpdGVtSWQuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSByZXR1cm4gMDtcbiAgY29uc3QgYyA9IGl0ZW1JZC5zbGljZShcImhzOnZlbHRyYXBfXCIubGVuZ3RoKTtcbiAgY29uc3QgaSA9IFZFTFRSQVBTLmluZGV4T2YoYyBhcyAodHlwZW9mIFZFTFRSQVBTKVtudW1iZXJdKTtcbiAgcmV0dXJuIGkgPCAwID8gMCA6IGkgKyAxO1xufVxuXG5leHBvcnQgY29uc3QgSE9SU0VfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDpob3JzZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIixcbiAgLi4uQlJFRURTLm1hcCgoYikgPT4gYGhzOiR7Yi5pZH1gKSxcbl0pO1xuXG5leHBvcnQgY29uc3QgVkFOSUxMQV9IT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBaT01CSUVfVFlQRVMgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlcl92MlwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0FMTE9XID0gW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnNwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpjYXZlX3NwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpwaWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp2aW5kaWNhdG9yXCIsXG4gIFwibWluZWNyYWZ0OndpdGNoXCIsXG4gIFwibWluZWNyYWZ0OnNsaW1lXCIsXG4gIFwibWluZWNyYWZ0Om1hZ21hX2N1YmVcIixcbiAgXCJtaW5lY3JhZnQ6Y293XCIsXG4gIFwibWluZWNyYWZ0OnBpZ1wiLFxuICBcIm1pbmVjcmFmdDpzaGVlcFwiLFxuICBcIm1pbmVjcmFmdDpjaGlja2VuXCIsXG4gIFwibWluZWNyYWZ0OnJhYmJpdFwiLFxuICBcIm1pbmVjcmFmdDp2aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp3b2xmXCIsXG4gIFwibWluZWNyYWZ0OmNhdFwiLFxuICBcIm1pbmVjcmFmdDp0cmFkZXJfbGxhbWFcIixcbl07XG5cbmV4cG9ydCBjb25zdCBIT1NUSUxFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnN0cmF5XCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6ZXZvY2F0aW9uX2lsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y3JlZXBlclwiLFxuICBcIm1pbmVjcmFmdDpzcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y2F2ZV9zcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6d29sZlwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBMQVNTT19ERU5ZID0gbmV3IFNldChbXG4gIFwibWluZWNyYWZ0OndhcmRlblwiLFxuICBcIm1pbmVjcmFmdDppcm9uX2dvbGVtXCIsXG4gIFwibWluZWNyYWZ0OndpdGhlclwiLFxuICBcIm1pbmVjcmFmdDpjcmVlcGVyXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVybWFuXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVyX2RyYWdvblwiLFxuICBcIm1pbmVjcmFmdDpwbGF5ZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZWxkZXJfZ3VhcmRpYW5cIixcbl0pO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZvb2REZWYge1xuICBoZWFsOiBudW1iZXI7XG4gIGJvbmQ6IG51bWJlcjtcbiAgc3RhbWluYT86IG51bWJlcjtcbiAgdGhpcnN0PzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgRk9PRFM6IFJlY29yZDxzdHJpbmcsIEZvb2REZWY+ID0ge1xuICBcIm1pbmVjcmFmdDphcHBsZVwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMjUgfSxcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IHsgaGVhbDogNSwgYm9uZDogMC4zNSB9LFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogeyBoZWFsOiAzLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogeyBoZWFsOiAyLCBib25kOiAwLjE1IH0sXG4gIFwibWluZWNyYWZ0OnN1Z2FyXCI6IHsgaGVhbDogMSwgYm9uZDogMC4yIH0sXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogeyBoZWFsOiAyMCwgYm9uZDogMC40IH0sXG4gIFwiaHM6b2F0c1wiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMjUgfSxcbiAgXCJoczpjbG92ZXJcIjogeyBoZWFsOiA0LCBib25kOiAwLjMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRfc2hlYWZcIjogeyBoZWFsOiA4LCBib25kOiAwLjUgfSxcbiAgXCJoczpvYXRfbWFzaFwiOiB7IGhlYWw6IDEwLCBib25kOiAwLjcgfSxcbiAgXCJoczpzdWdhcl9jdWJlXCI6IHsgaGVhbDogMywgYm9uZDogMC41IH0sXG4gIC8vIHYxLjcgY3JvcHMgYW5kIGZlZWRzOiByeWUgPSBzYXRpZXR5LCBiYXJsZXkgPSB0cnVzdCwgc3VuZmxvd2VyID0gc3RhbWluYVxuICBcImhzOnJ5ZVwiOiB7IGhlYWw6IDYsIGJvbmQ6IDAuMiB9LFxuICBcImhzOmJhcmxleVwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuNSB9LFxuICBcImhzOnN1bmZsb3dlclwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMjUsIHN0YW1pbmE6IDMwIH0sXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuOCwgc3RhbWluYTogMjUgfSxcbiAgXCJoczpoZXJiX2J1bmRsZVwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMiB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEJSRUVEX0ZPT0Q6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0OmhvcnNlXCI6IFwibWluZWNyYWZ0OmFwcGxlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiOiBcIm1pbmVjcmFmdDp3aGVhdFwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCI6IFwibWluZWNyYWZ0OmNhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiOiBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOiBcIm1pbmVjcmFmdDpyb3R0ZW5fZmxlc2hcIixcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hvZURlZiB7XG4gIG5hbWU6IHN0cmluZztcbiAgYW1wOiBudW1iZXI7XG4gIGR1cmFiaWxpdHk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNIT0VTOiBSZWNvcmQ8c3RyaW5nLCBTaG9lRGVmPiA9IHtcbiAgXCJoczpjb3BwZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiAyNTAgfSxcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogNjAwIH0sXG4gIFwiaHM6Z29sZF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDE4MCB9LFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0M0NcdTA0MzBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAwIH0sXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMzIwMCB9LFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDUwMCB9LFxuICBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGFtcDogMywgZHVyYWJpbGl0eTogMTQwIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFJBSVRTID0gW1xuICB7IGlkOiBcImJyYXZlXCIsIHJ1OiBcIlx1MDQyMVx1MDQzQ1x1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdUREODFcIiB9LFxuICB7IGlkOiBcInNoeVwiLCBydTogXCJcdTA0MUZcdTA0NDNcdTA0MzNcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVEQzMwXCIgfSxcbiAgeyBpZDogXCJjYWxtXCIsIHJ1OiBcIlx1MDQyMVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0NcdURGM0ZcIiB9LFxuICB7IGlkOiBcImZhc3RcIiwgcnU6IFwiXHUwNDIwXHUwNDM1XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1MjZBMVwiIH0sXG4gIHsgaWQ6IFwic3R1YmJvcm5cIiwgcnU6IFwiXHUwNDIzXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRVx1REVBOFwiIH0sXG4gIHsgaWQ6IFwiZnJpZW5kbHlcIiwgcnU6IFwiXHUwNDE0XHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REM5QlwiIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgR0FJVF9OQU1FUyA9IFtcIlx1MDQyOFx1MDQzMFx1MDQzM1wiLCBcIlx1MDQyMFx1MDQ0Qlx1MDQ0MVx1MDQ0Q1wiLCBcIlx1MDQxM1x1MDQzMFx1MDQzQlx1MDQzRVx1MDQzRlwiLCBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQ0Q1x1MDQzNVx1MDQ0MFwiXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHRyYWl0T2YoZTogRW50aXR5KTogeyBpZDogc3RyaW5nOyBydTogc3RyaW5nOyBlbW9qaTogc3RyaW5nIH0ge1xuICBjb25zdCBpZCA9IChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiY2FsbVwiO1xuICByZXR1cm4gVFJBSVRTLmZpbmQoKHQpID0+IHQuaWQgPT09IGlkKSA/PyBUUkFJVFNbMl07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc3NpZ25UcmFpdChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQpICE9PSB1bmRlZmluZWQpIHJldHVybjtcbiAgY29uc3QgdCA9IFRSQUlUU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBUUkFJVFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCwgdC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGVudGl0eSBtYXkgbm90IGFsbG93IGR5bmFtaWMgcHJvcGVydGllc1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgZGVmOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCB2ID0gZS5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgcmV0dXJuIHR5cGVvZiB2ID09PSBcIm51bWJlclwiID8gdiA6IGRlZjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldE51bShlOiBFbnRpdHksIGtleTogc3RyaW5nLCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0hvcnNlRW50aXR5KGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICByZXR1cm4gSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQmFieShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfYmFieVwiKSAhPT0gdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVGFtZWQoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIGlmICghaXNIb3JzZUVudGl0eShlKSkgcmV0dXJuIGZhbHNlO1xuICB0cnkge1xuICAgIGlmIChlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppc190YW1lZFwiKSkgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiBlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkKSA9PT0gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1hcmtUYW1lZChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkLCB0cnVlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRPZihlOiBFbnRpdHkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5taW4oNSwgZ2V0TnVtKGUsIEsudHJ1c3QsIDApKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kTGV2ZWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguZmxvb3IoYm9uZE9mKGUpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRTdGFycyhsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGxldmVsKSk7XG4gIHJldHVybiBcIlx1MjYwNVwiLnJlcGVhdChuKSArIFwiXHUyNjA2XCIucmVwZWF0KDUgLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkTGFiZWwoZTogRW50aXR5KTogc3RyaW5nIHtcbiAgY29uc3QgYiA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICBpZiAoYikgcmV0dXJuIGIubmFtZS5ydTtcbiAgc3dpdGNoIChlLnR5cGVJZCkge1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6aG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6ZG9ua2V5XCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUVcdTA0NDFcdTA0NTFcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0Om11bGVcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQ1x1MDQ0M1x1MDQzQlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy1cdTA0NDFcdTA0M0FcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDJcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWREZWYoZTogRW50aXR5KTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlbnRpdHlOYW1lKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIHJldHVybiBlLm5hbWVUYWcgJiYgZS5uYW1lVGFnLmxlbmd0aCA+IDAgPyBlLm5hbWVUYWcgOiBicmVlZExhYmVsKGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGVhbHRoT2YoZTogRW50aXR5KTogeyBjdXI6IG51bWJlcjsgbWF4OiBudW1iZXIgfSB7XG4gIHRyeSB7XG4gICAgY29uc3QgaHAgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgaWYgKGhwKSByZXR1cm4geyBjdXI6IGhwLmN1cnJlbnRWYWx1ZSwgbWF4OiBocC5lZmZlY3RpdmVNYXggfTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHsgY3VyOiAxLCBtYXg6IDEgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhcih2YWx1ZTogbnVtYmVyLCBtYXg6IG51bWJlciwgd2lkdGggPSAxMCk6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbih3aWR0aCwgTWF0aC5yb3VuZCgodmFsdWUgLyBNYXRoLm1heCgxLCBtYXgpKSAqIHdpZHRoKSkpO1xuICByZXR1cm4gXCJcdTAwQTdhXCIgKyBcIlx1MjU4OFwiLnJlcGVhdChuKSArIFwiXHUwMEE3N1wiICsgXCJcdTI1OTFcIi5yZXBlYXQod2lkdGggLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG93bmVyT2YoZTogRW50aXR5KTogUGxheWVyIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShLLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNSaWRkZW4oZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmlkZXJzID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgIGlmIChyaWRlcnMgJiYgdHlwZW9mIHJpZGVycy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHJpZGVycy5nZXRSaWRlcnMoKS5sZW5ndGggPiAwO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByaWRlck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICB0cnkge1xuICAgICAgaWYgKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSkge1xuICAgICAgICBjb25zdCByYyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGVhYmxlXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAocmMgJiYgdHlwZW9mIHJjLmdldFJpZGVycyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgaWYgKHJjLmdldFJpZGVycygpLnNvbWUoKHIpID0+IHIuaWQgPT09IHAuaWQpKSByZXR1cm4gcDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCb25kRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpID8/IChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6aG9yc2VcIiA/IGdldEJyZWVkKFwiYXJhYmlhblwiKSA6IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGVlZEhvcml6b250YWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gZS5nZXRWZWxvY2l0eSgpO1xuICAgIHJldHVybiBNYXRoLnNxcnQodi54ICogdi54ICsgdi56ICogdi56KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5LCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RTdW1tYXJ5LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyBvcGVuQmFnc01lbnUsIGJhZ3NPZiwgY2xlYXJCYWdzIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyBncmFudCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgZmxpZ2h0U3RhbWluYSB9IGZyb20gXCIuL2ZsaWdodFwiO1xuaW1wb3J0IHsgR09BTF9SVSwgZ29hbE9mLCBpc0NvbGQgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuaW1wb3J0ICogYXMgQUkgZnJvbSBcIi4vYWlcIjtcbmltcG9ydCB7XG4gIGJhY2tFbnRyeSxcbiAgYnVpbGRGb3JtLFxuICBidXR0b24sXG4gIGNvbnRhaW5lck9mLFxuICBjb3VudEl0ZW0sXG4gIGRpcmVjdGlvbkFycm93LFxuICBkaXJlY3Rpb25Xb3JkLFxuICBkaXN0VG8sXG4gIGdpdmVJdGVtT3JEcm9wLFxuICBpY29uT2YsXG4gIGl0ZW1SdSxcbiAgdGFrZUl0ZW0sXG59IGZyb20gXCIuL3VpX2tpdFwiO1xuXG4vLyB2MS45IFVJOiBhY3Rpb24gbGlzdHMgaW5zdGVhZCBvZiBoYXJkLWNvZGVkIGluZGljZXMsIGNvbXBhY3QgcGFzc3BvcnQgd2l0aFxuLy8gcHJvZ3Jlc3MgYmFycywgc3BsaXQgdHJhZGVyIGFuZCBmYXJyaWVyIG1lbnVzLCBpbnRlcmFjdGl2ZSBob3JzZSBzY3JvbGwsXG4vLyBzYWZlIGl0ZW0gcmV0dXJuIGFuZCBubyBsb3N0IGl0ZW1zIG9uIHNhbGUuXG5cbmV4cG9ydCB7IGNvdW50SXRlbSwgdGFrZUl0ZW0gfSBmcm9tIFwiLi91aV9raXRcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBnaXZlSXRlbU9yRHJvcChwLCB0eXBlSWQsIGNvdW50KTtcbn1cblxuY29uc3QgUEFUX0NEID0gMjUwMDA7XG5cbmZ1bmN0aW9uIGJyZWVkUnUoaWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHN0cmluZyB7XG4gIGlmICghaWQpIHJldHVybiBcIj9cIjtcbiAgY29uc3QgYiA9IGdldEJyZWVkKGlkKTtcbiAgcmV0dXJuIGIgPyBiLm5hbWUucnUgOiBpZDtcbn1cblxuZnVuY3Rpb24gcGxheWVyTmFtZShpZDogc3RyaW5nIHwgdW5kZWZpbmVkKTogc3RyaW5nIHtcbiAgaWYgKCFpZCkgcmV0dXJuIFwiXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNBXCI7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwKSA9PiBwLmlkID09PSBpZCk/Lm5hbWUgPz8gXCJcdTA0MzhcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0FcIjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNBXCI7XG4gIH1cbn1cblxuZnVuY3Rpb24gYWdvKHQ6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IG1pbiA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoKERhdGUubm93KCkgLSB0KSAvIDYwMDAwKSk7XG4gIGlmIChtaW4gPCAxKSByZXR1cm4gXCJcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQ3XHUwNDQyXHUwNDNFXCI7XG4gIGlmIChtaW4gPCA2MCkgcmV0dXJuIGAke21pbn0gXHUwNDNDXHUwNDM4XHUwNDNEIFx1MDQzRFx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzNGA7XG4gIGNvbnN0IGggPSBNYXRoLmZsb29yKG1pbiAvIDYwKTtcbiAgaWYgKGggPCAyNCkgcmV0dXJuIGAke2h9IFx1MDQ0NyBcdTA0M0RcdTA0MzBcdTA0MzdcdTA0MzBcdTA0MzRgO1xuICByZXR1cm4gYCR7TWF0aC5mbG9vcihoIC8gMjQpfSBcdTA0MzRcdTA0M0QgXHUwNDNEXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDM0YDtcbn1cblxuZnVuY3Rpb24gZW1lcmFsZFdvcmQobjogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbSA9IG4gJSAxMDA7XG4gIGlmIChtID49IDExICYmIG0gPD0gMTQpIHJldHVybiBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiO1xuICBjb25zdCBrID0gbiAlIDEwO1xuICByZXR1cm4gayA9PT0gMSA/IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIgOiBrID49IDIgJiYgayA8PSA0ID8gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiA6IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCI7XG59XG5cbmZ1bmN0aW9uIHN0YXR1c09mKGg6IGFueSk6IHN0cmluZyB7XG4gIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIFwiXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIVwiO1xuICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWUpIHJldHVybiBcIlx1MDQzMiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDJcdTA0MzVcIjtcbiAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgaWYgKHJlc3QgPT09IDIpIHJldHVybiBcIlx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MlwiO1xuICBpZiAocmVzdCA9PT0gMSkgcmV0dXJuIFwiXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCI7XG4gIGlmIChpc0NvbGQoaCkpIHJldHVybiBcIlx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRFx1MDQzMFwiO1xuICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKG1vZGUgPT09IFwic3RheVwiKSByZXR1cm4gXCJcdTA0MzZcdTA0MzRcdTA0NTFcdTA0NDJcIjtcbiAgaWYgKG1vZGUgPT09IFwiZm9sbG93XCIpIHJldHVybiBcIlx1MDQzOFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIjtcbiAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIpKSByZXR1cm4gXCJcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRGXHUwNDM3XHUwNDM4XCI7XG4gIHJldHVybiBHT0FMX1JVW2dvYWxPZihoKV0gPz8gXCJcIjtcbn1cblxuZnVuY3Rpb24gYXJtb3JFbmNoVGV4dChoOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBFTkNIX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAgIHByb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwXCIsXG4gICAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICAgIGZlYXRoZXJfZmFsbGluZzogXCJcdTA0MURcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDFcdTA0M0VcdTA0M0NcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgICBwcm9qZWN0aWxlX3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0MzJcIixcbiAgICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gICAgdGhvcm5zOiBcIlx1MDQyOFx1MDQzOFx1MDQzRlx1MDQ0QlwiLFxuICAgIHVuYnJlYWtpbmc6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIH07XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikgfHwgYXJyLmxlbmd0aCA9PT0gMCkgcmV0dXJuIFwiXHUwNDNEXHUwNDM1XHUwNDQyXCI7XG4gICAgcmV0dXJuIGFyci5tYXAoKGU6IGFueSkgPT4gYCR7RU5DSF9SVVtlLmlkXSA/PyBlLmlkfSAke2UubHZsfWApLmpvaW4oXCIsIFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXHUwNDNEXHUwNDM1XHUwNDQyXCI7XG4gIH1cbn1cblxuLy8gLS0tLSBQYXNzcG9ydCAoaG9yc2UgbWVudSkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5Ib3JzZU1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBpZiAoIWgpIHJldHVybjtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICBjb25zdCBib25kID0gUy5ib25kT2YoaCk7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKTtcbiAgY29uc3QgZ2FpdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKTtcbiAgY29uc3Qgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgY29uc3QgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgY29uc3QgYm9vdCA9IFMuZ2V0TnVtKGgsIFMuSy54cCwgMCk7XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IG5hbWVQcm9wID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvd05hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gIGNvbnN0IGtsaWNoa2FMaW5lID0gbmFtZVByb3AgJiYgbmFtZVByb3AgIT09IHNob3dOYW1lID8gYFx1MDBBNzdcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzA6XHUwMEE3ZiAke25hbWVQcm9wfWAgOiBcIlwiO1xuICBjb25zdCBkb3duZWQgPSBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKTtcbiAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgY29uc3QgZmx5aW5nID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWU7XG4gIGNvbnN0IHN0YXRlUnUgPSBmbHlpbmcgPyBcIlx1RDgzRVx1REVCRCBcdTA0MTIgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyXHUwNDM1XCIgOiByZXN0ID09PSAyID8gXCJcdUQ4M0RcdURDQTQgXHUwNDIxXHUwNDNGXHUwNDM4XHUwNDQyXCIgOiByZXN0ID09PSAxID8gXCJcdUQ4M0RcdURFMzQgXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCIgOiBcIlx1MDQxMVx1MDQzRVx1MDQzNFx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCB3ZXQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksud2V0KSA9PT0gdHJ1ZSA/IFwiXHUwNDNDXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDRGXCIgOiBcIlx1MDQ0MVx1MDQ0M1x1MDQ0NVx1MDQzMFx1MDQ0RlwiO1xuICBjb25zdCBzaWNrID0gaXNDb2xkKGgpO1xuICBjb25zdCByb2xlRGVmID0gQUkucm9sZURlZk9mKEFJLnJvbGVPZihoKSk7XG4gIGNvbnN0IG1vb2REZWYgPSBBSS5NT09EX0RFRlNbQUkubW9vZE9mKGgpXTtcbiAgY29uc3QgZ29hbFJ1ID0gR09BTF9SVVtnb2FsT2YoaCldID8/IFwiXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCI7XG4gIGNvbnN0IGZseUxpbmUgPSBiciAmJiBici5wZXJrID09PSBcImdsaWRlXCIgPyBgXHVEODNFXHVERUJEIFx1MDQyMVx1MDQzOFx1MDQzQlx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDJcdTA0MzA6IFx1MDBBN2Yke2ZsaWdodFN0YW1pbmEoaCl9JSBcdTAwQTc3KFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiwgXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDM3IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzApYCA6IFwiXCI7XG5cbiAgY29uc3QgYm9keSA9IFtcbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke3Nob3dOYW1lfVx1MDBBN3IgIFx1MDBBNzcke1MuYnJlZWRMYWJlbChoKX0ke2JyICYmIGJyLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWAsXG4gICAga2xpY2hrYUxpbmUsXG4gICAgYCR7dHJhaXQuZW1vaml9ICR7dHJhaXQucnV9ICBcdTAwQTc3fCAgJHtyb2xlRGVmLmVtb2ppfSAke3JvbGVEZWYucnV9ICBcdTAwQTc3fCAgJHttb29kRGVmLmVtb2ppfSAke21vb2REZWYucnV9YCxcbiAgICBcIlwiLFxuICAgIGBcdTI3NjQgXHUwNDE3XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDRDXHUwNDM1ICAgJHtTLmJhcihocC5jdXIsIGhwLm1heCwgMTApfSBcdTAwQTdmJHtNYXRoLmNlaWwoaHAuY3VyKX0vJHtNYXRoLmNlaWwoaHAubWF4KX1gLFxuICAgIGBcdTI2QTEgXHUwNDIxXHUwNDM4XHUwNDNCXHUwNDRCICAgICAgICR7Uy5iYXIoc3QsIDEwMCwgMTApfSBcdTAwQTdmJHtNYXRoLnJvdW5kKHN0KX0lYCxcbiAgICBgXHVEODNEXHVEQ0E3IFx1MDQxNlx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzMCAgICAgICR7Uy5iYXIodGhpcnN0LCAxMDAsIDEwKX0gXHUwMEE3ZiR7TWF0aC5yb3VuZCh0aGlyc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDOTYgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1ICAgIFx1MDBBN2Yke1MuYm9uZFN0YXJzKGx2bCl9IFx1MDBBNzcoJHtib25kLnRvRml4ZWQoMSl9LzUpYCxcbiAgICBgXHVEODNDXHVERkM2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMCAgIFx1MDBBN2ZcdTA0NDNcdTA0NDAuICR7TWF0aC5mbG9vcihib290IC8gMTApICsgMX0gKCR7TWF0aC5mbG9vcihib290ICUgMTApfS8xMClgLFxuICAgIGBcdUQ4M0NcdURGQUYgXHUwNDIxXHUwNDM1XHUwNDM5XHUwNDQ3XHUwNDMwXHUwNDQxOiBcdTAwQTdmJHtnb2FsUnV9IFx1MDBBNzd8IFx1RDgzRFx1REVDRiBcdTAwQTdmJHtzdGF0ZVJ1fSBcdTAwQTc3fCBcdUQ4M0VcdUREN0UgXHUwMEE3ZiR7c2hvZSA/IHNob2UubmFtZSA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCxcbiAgICBgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRjogXHUwMEE3ZiR7TWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpID4gMCA/IFwiXHUwNDNEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDQyXCIgOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwifSBcdTAwQTc3fCBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiBcdTAwQTdmJHtiYWdzT2YoaCkubGVuZ3RofS8yNyBcdTAwQTc3fCBcdTA0MjhcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke3dldH1gLFxuICAgIHNpY2sgPyBcIlx1MDBBN2NcdUQ4M0VcdUREMjcgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDMwOiBcdTA0M0ZcdTA0NDNcdTA0NDdcdTA0M0VcdTA0M0EgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDJcdTA0NTFcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5XHUwNDNCXHUwNDNFL1x1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ1MVx1MDQ0MC5cIiA6IFwiXCIsXG4gICAgZG93bmVkID8gXCJcdTAwQTdjXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAhIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMuXCIgOiBcIlwiLFxuICAgIGZseUxpbmUsXG4gIF1cbiAgICAuZmlsdGVyKChsKSA9PiBsLmxlbmd0aCA+IDApXG4gICAgLmpvaW4oXCJcXG5cIik7XG5cbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDQ0IgXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiLCBib2R5LCBbXG4gICAgYnV0dG9uKFwiXHVEODNDXHVERkM3IFx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVwiLCAoKSA9PiBvcGVuQ29udHJvbE1lbnUocGxheWVyLCBoKSwgaWNvbk9mKFwiaHM6d2hpcFwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNFXHVEREYwIFx1MDQyMVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzggXHUwNDQzXHUwNDQ1XHUwNDNFXHUwNDM0XCIsICgpID0+IG9wZW5HZWFyTWVudShwbGF5ZXIsIGgpLCBpY29uT2YoXCJoczpzYWRkbGVfcmFjZVwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNFXHVEREUwIFx1MDQxQ1x1MDQzRVx1MDQzN1x1MDQzMyBcdTA0MzggXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXCIsICgpID0+IG9wZW5CcmFpbk1lbnUocGxheWVyLCBoKSwgaWNvbk9mKFwiaHM6aG9yc2Vfc2Nyb2xsXCIpKSxcbiAgICBidXR0b24oXCJcdTI3MEYgXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDXCIsICgpID0+IHJlbmFtZUhvcnNlKHBsYXllciwgaCkpLFxuICAgIGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSxcbiAgXSk7XG59XG5cbmZ1bmN0aW9uIHJlbmFtZUhvcnNlKHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgY3VyID0gKChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnIHx8IFMuYnJlZWRMYWJlbChoKSkpLnNsaWNlKDAsIDMyKTtcbiAgY29uc3QgbWYgPSBuZXcgTW9kYWxGb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHUyNzBGIFx1MDQxOFx1MDQzQ1x1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIilcbiAgICAudGV4dEZpZWxkKFwiXHUwNDE4XHUwNDNDXHUwNDRGIChcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0UgXHUyMDE0IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDKVwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBjdXIgfSlcbiAgICAuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICBsZXQgcHI6IGFueTtcbiAgdHJ5IHtcbiAgICBwciA9IG1mLnNob3cocGxheWVyKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIHByLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgIGlmICghciB8fCByLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3QgbmFtZSA9IFN0cmluZyhyLmZvcm1WYWx1ZXM/LlswXSA/PyBcIlwiKS50cmltKCkuc2xpY2UoMCwgMzIpO1xuICAgIGlmIChuYW1lLmxlbmd0aCA+IDApIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lLCBuYW1lKTtcbiAgICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MEYgXHUwNDE4XHUwNDNDXHUwNDRGIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRTogJHtuYW1lfWApO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBvcGVuSG9yc2VNZW51KHBsYXllciwgaCk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuSG9yc2VNZW51KHBsYXllciwgaCkpO1xuICAgIH1cbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuLy8gLS0tLSBDb250cm9sIHN1Ym1lbnUgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gb3BlbkNvbnRyb2xNZW51KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuQ29udHJvbE1lbnUocGxheWVyLCBoKTtcbiAgY29uc3QgZ2FpdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKTtcbiAgY29uc3QgbW9kZSA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcImZyZWVcIjtcbiAgY29uc3QgbW9kZVJ1ID0gbW9kZSA9PT0gXCJmb2xsb3dcIiA/IFwiXHUwNDE4XHUwNDM0XHUwNDQyXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRVx1MDQzQ1wiIDogbW9kZSA9PT0gXCJzdGF5XCIgPyBcIlx1MDQxNlx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzdcdTA0MzRcdTA0MzVcdTA0NDFcdTA0NENcIiA6IFwiXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVwiO1xuICBjb25zdCBib25kT2sgPSBTLmJvbmRMZXZlbChoKSA+PSA0O1xuICBjb25zdCByb2xlID0gQUkucm9sZU9mKGgpO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QzogXHUwMEE3ZiR7Uy5lbnRpdHlOYW1lKGgpfVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiBcdTAwQTdmJHtTLkdBSVRfTkFNRVNbZ2FpdF19IFx1MDBBNzd8IFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogXHUwMEE3ZiR7bW9kZVJ1fVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9XHUwMEE3Ny4gXHUwNDEyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEIgXHUwNDNDXHUwNDNFXHUwNDM2XHUwNDNEXHUwNDNFIFx1MDQ0MSA0IFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQzN1x1MDQzNC5gO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImhlYWRlclwiLCB0ZXh0OiBcIlx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MFwiIH0pO1xuICBmb3IgKGxldCBnID0gMDsgZyA8IFMuR0FJVF9OQU1FUy5sZW5ndGg7IGcrKykge1xuICAgIGVudHJpZXMucHVzaChcbiAgICAgIGJ1dHRvbihgJHtnID09PSBnYWl0ID8gXCJcdTI3MTMgXCIgOiBcIlwifSR7Uy5HQUlUX05BTUVTW2ddfWAsICgpID0+IHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIGcpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ119YCk7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9KSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaCh7IGtpbmQ6IFwiZGl2aWRlclwiIH0pO1xuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImhlYWRlclwiLCB0ZXh0OiBcIlx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFwiIH0pO1xuICBjb25zdCBtb2RlczogQXJyYXk8W1wiZm9sbG93XCIgfCBcInN0YXlcIiB8IFwiZnJlZVwiLCBzdHJpbmddPiA9IFtcbiAgICBbXCJmb2xsb3dcIiwgXCJcdTA0MjFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIl0sXG4gICAgW1wic3RheVwiLCBcIlx1MDQxNlx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0Q1wiXSxcbiAgICBbXCJmcmVlXCIsIFwiXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQxXHUwNDRDXCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtpZCwgcnVdIG9mIG1vZGVzKSB7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKGAke21vZGUgPT09IGlkID8gXCJcdTI3MTMgXCIgOiBcIlwifSR7cnV9YCwgKCkgPT4ge1xuICAgICAgICBTLnNldE1vZGUoaCwgaWQpO1xuICAgICAgICBpZiAoaWQgPT09IFwiZm9sbG93XCIpIEFJLmFkZENvbW1hbmQoaCwgXCJmb2xsb3dcIik7XG4gICAgICAgIGlmIChpZCA9PT0gXCJzdGF5XCIpIEFJLmFkZENvbW1hbmQoaCwgXCJzdGF5XCIpO1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURERUQgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiAke3J1fWApO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImRpdmlkZXJcIiB9KTtcbiAgZW50cmllcy5wdXNoKFxuICAgIGJ1dHRvbihcbiAgICAgIGJvbmRPayA/IFwiXHVEODNFXHVERDk4IFx1MDQxMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCXCIgOiBcIlx1RDgzRFx1REQxMiBcdTA0MTJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QiAoXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSA0KylcIixcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKCFib25kT2spIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REQxMiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IDQgXHUyMDE0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNDUsIHo6IDAgfSk7XG4gICAgICAgICAgaC5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIik7XG4gICAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS42LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgICAgZ3JhbnQocGxheWVyLCBcInJlYXJcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICksXG4gICk7XG4gIGlmIChyb2xlID09PSBcImxlYWRlclwiKSB7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKFwiXHVEODNEXHVEQ0UzIFx1MDQyMVx1MDQzRVx1MDQzN1x1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0QgXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0M0EgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDM1XCIsICgpID0+IHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLmxlYWRDbWQsIERhdGUubm93KCkgKyAyMDAwMCk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5yZXN0LCAwKTtcbiAgICAgICAgbGV0IG4gPSAwO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICAgICAgZm9yIChjb25zdCBvIG9mIGhvcnNlcykge1xuICAgICAgICAgICAgaWYgKG8uaWQgPT09IGguaWQgfHwgIVMuaXNUYW1lZChvKSB8fCBTLmlzUmlkZGVuKG8pIHx8IG8uaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgICAgICAgIG8uc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBoLmlkKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKG8sIFMuSy5yZXN0LCAwKTtcbiAgICAgICAgICAgIG4rKztcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNiwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRTMgXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDFcdTA0M0VcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEICgke259IFx1MDQzQlx1MDQzRVx1MDQ0OC4pIFx1MDQzOCBcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNBIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzNSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM4XHUwNDNCXHUwNDNBXHUwNDM1LmApO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goYmFja0VudHJ5KCgpID0+IG9wZW5Ib3JzZU1lbnUocGxheWVyLCBoKSkpO1xuICBidWlsZEZvcm0ocGxheWVyLCBgXHVEODNDXHVERkM3IFx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogJHtTLmVudGl0eU5hbWUoaCl9YCwgYm9keSwgZW50cmllcyk7XG59XG5cbi8vIC0tLS0gR2VhciBhbmQgY2FyZSBzdWJtZW51IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG9wZW5HZWFyTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGFnYWluID0gKCkgPT4gb3BlbkdlYXJNZW51KHBsYXllciwgaCk7XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGJhZ3NOID0gYmFnc09mKGgpLmxlbmd0aDtcbiAgY29uc3QgcGF0TGVmdCA9IE1hdGgubWF4KDAsIFBBVF9DRCAtIChEYXRlLm5vdygpIC0gUy5nZXROdW0oaCwgUy5LLnBhdEF0LCAwKSkpO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QzogXHUwMEE3ZiR7Uy5lbnRpdHlOYW1lKGgpfVxcbmAgK1xuICAgIGBcdTAwQTc3XHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMDogXHUwMEE3ZiR7c2hvZSA/IGAke3Nob2UubmFtZX0gKCR7Uy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBzaG9lLmR1cmFiaWxpdHkpfSlgIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIn1cXG5gICtcbiAgICBgXHUwMEE3N1x1RDgzRVx1RERFMyBcdTA0MTJcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0Y6IFx1MDBBN2Yke01hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnZlbHRyYXAsIDApKSA+IDAgPyBcIlx1MDQzRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0MlwiIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIn0gXHUwMEE3N3wgXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzODogXHUwMEE3ZiR7YmFnc059LzI3XFxuYCArXG4gICAgYFx1MDBBNzdcdTI3MjggXHUwNDExXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGOiBcdTAwQTdmJHthcm1vckVuY2hUZXh0KGgpfWA7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIGBcdUQ4M0VcdURERjAgXHUwNDIxXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzOCBcdTA0NDNcdTA0NDVcdTA0M0VcdTA0MzQ6ICR7Uy5lbnRpdHlOYW1lKGgpfWAsIGJvZHksIFtcbiAgICBidXR0b24oXG4gICAgICBwYXRMZWZ0ID4gMCA/IGBcdUQ4M0RcdURDOTYgXHUwNDFGXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDRDIChcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgJHtNYXRoLmNlaWwocGF0TGVmdCAvIDEwMDApfSBcdTA0NDEpYCA6IFwiXHVEODNEXHVEQzk2IFx1MDQxRlx1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBjb25zdCBsZWZ0ID0gUEFUX0NEIC0gKERhdGUubm93KCkgLSBTLmdldE51bShoLCBTLksucGF0QXQsIDApKTtcbiAgICAgICAgaWYgKGxlZnQgPiAwKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDM1XHUwNDQ5XHUwNDUxIFx1MDQzRVx1MDQ0Mlx1MDQzNFx1MDQ0Qlx1MDQ0NVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0VcdTA0NDIgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDM4IFx1MjAxNCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgJHtNYXRoLmNlaWwobGVmdCAvIDEwMDApfSBcdTA0NDEuYCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG9sZCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICBTLnNldE51bShoLCBTLksucGF0QXQsIERhdGUubm93KCkpO1xuICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgMC4xNSkpO1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgICBjb25zdCBubCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihubCAhPT0gb2xkID8gYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6ICR7Uy5ib25kU3RhcnMobmwpfWAgOiBcIlx1RDgzRFx1REM5NiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzNS5cIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICksXG4gICAgYnV0dG9uKFxuICAgICAgXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIChcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzNSlcIixcbiAgICAgICgpID0+IHtcbiAgICAgICAgY29uc3QgaW52ID0gY29udGFpbmVyT2YocGxheWVyKTtcbiAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgIGlmICghaGVsZCB8fCAhUy5TSE9FU1toZWxkLnR5cGVJZF0pIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOC5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIC8vIHYxLjk6IHRoZSBvbGQgaG9yc2VzaG9lIGdvZXMgYmFjayB0byB0aGUgcGxheWVyIGluc3RlYWQgb2YgdmFuaXNoaW5nLlxuICAgICAgICBjb25zdCBvbGRTaG9lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKG9sZFNob2UpIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgb2xkU2hvZSwgMSk7XG4gICAgICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgaGVsZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICB9XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCBoZWxkLnR5cGVJZCk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1toZWxkLnR5cGVJZF0uZHVyYWJpbGl0eSk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYW52aWxfdXNlXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6ICR7Uy5TSE9FU1toZWxkLnR5cGVJZF0ubmFtZX0ke29sZFNob2UgPyBcIiAoXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzNVx1MDQzRFx1MDQzMClcIiA6IFwiXCJ9YCk7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICAgaWNvbk9mKFwiaHM6aXJvbl9ob3JzZXNob2VcIiksXG4gICAgKSxcbiAgICBidXR0b24oXG4gICAgICBcIlx1RDgzRFx1REREMSBcdTA0MjFcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzXCIsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG9sZFNob2UgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoIW9sZFNob2UpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MURcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2VEdXJhLCB1bmRlZmluZWQpO1xuICAgICAgICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIG9sZFNob2UsIDEpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQ0MVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzMCBcdTA0MzggXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDMyXHUwNDQwXHUwNDMwXHUwNDQ5XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQzNS5cIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICksXG4gICAgYnV0dG9uKGBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4ICgke2JhZ3NOfS8yNylgLCAoKSA9PiBvcGVuQmFnc01lbnUocGxheWVyLCBoLCAoKSA9PiBvcGVuR2Vhck1lbnUocGxheWVyLCBoKSksIGljb25PZihcImhzOnNhZGRsZV9wYWNrXCIpKSxcbiAgICBiYWNrRW50cnkoKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIGgpKSxcbiAgXSk7XG59XG5cbi8vIC0tLS0gQnJhaW4gYW5kIGhlcmQgc3VibWVudSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG1lbW9yeUxpbmVzKGg6IGFueSk6IHN0cmluZ1tdIHtcbiAgY29uc3QgbWVtID0gQUkubWVtT2YoaCk7XG4gIGlmIChtZW0ubGVuZ3RoID09PSAwKSByZXR1cm4gW1wiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0M0RcdTA0MzhcdTA0NDdcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQ1x1MDQzRFx1MDQzOFx1MDQ0Mi5cIl07XG4gIHJldHVybiBtZW0uc2xpY2UoLTgpLm1hcCgoZSkgPT4gYFx1MDBBNzdcdTIwMjIgXHUwMEE3ZiR7cGxheWVyTmFtZShlLnApfSBcdTAwQTc3JHtBSS5NRU1fUlVbZS5rXSA/PyBlLmt9IFx1MDBBNzgoJHthZ28oZS50KX0pYCk7XG59XG5cbmZ1bmN0aW9uIG9wZW5CcmFpbk1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBhZ2FpbiA9ICgpID0+IG9wZW5CcmFpbk1lbnUocGxheWVyLCBoKTtcbiAgY29uc3QgY3VyID0gQUkucm9sZU9mKGgpO1xuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKTtcbiAgY29uc3QgbW9vZERlZiA9IEFJLk1PT0RfREVGU1tBSS5tb29kT2YoaCldO1xuICBjb25zdCBjbWRzID0gQUkuY29tbWFuZHNPZihoKTtcbiAgY29uc3QgcGFyZW50cyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlx1MjAxNFwiO1xuICBjb25zdCBib290ID0gUy5nZXROdW0oaCwgUy5LLnhwLCAwKTtcbiAgY29uc3QgbWVtID0gbWVtb3J5TGluZXMoaCkuam9pbihcIlxcblwiKTtcbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEM6IFx1MDBBN2Yke1MuZW50aXR5TmFtZShoKX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogXHUwMEE3ZiR7dHJhaXQuZW1vaml9ICR7dHJhaXQucnV9IFx1MDBBNzd8IFx1MDQxRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7bW9vZERlZi5lbW9qaX0gJHttb29kRGVmLnJ1fVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDRCOiBcdTAwQTdmJHtjbWRzLmxlbmd0aCA+IDAgPyBjbWRzLm1hcCgoYykgPT4gQUkuQ01EX1JVW2NdID8/IGMpLmpvaW4oXCIsIFwiKSA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDdcdTA0M0FcdTA0MzA6IFx1MDBBN2ZcdTA0NDNcdTA0NDAuICR7TWF0aC5mbG9vcihib290IC8gMTApICsgMX0gKCR7TWF0aC5mbG9vcihib290ICUgMTApfS8xMCkgXHUwMEE3N3wgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfVxcblxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDRDIChcdTAwQTdlJHtBSS5tZW1PZihoKS5sZW5ndGh9LzhcdTAwQTc3KTpcXG4ke21lbX1gO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImhlYWRlclwiLCB0ZXh0OiBcIlx1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QyBcdTA0MzIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDM1XCIgfSk7XG4gIGZvciAoY29uc3QgZCBvZiBBSS5ST0xFX0RFRlMpIHtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYCR7ZC5lbW9qaX0gJHtkLnJ1fSR7ZC5pZCA9PT0gY3VyID8gXCIgXHUyNzEzXCIgOiBcIlwifSBcdTIwMTQgJHtkLmRlc2N9YCwgKCkgPT4ge1xuICAgICAgICBBSS5zZXRSb2xlKGgsIGQuaWQpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERjk2IFx1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QzogJHtkLmVtb2ppfSAke2QucnV9YCk7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9KSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaChiYWNrRW50cnkoKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIGgpKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIGBcdUQ4M0VcdURERTAgXHUwNDFDXHUwNDNFXHUwNDM3XHUwNDMzIFx1MDQzOCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0Q6ICR7Uy5lbnRpdHlOYW1lKGgpfWAsIGJvZHksIGVudHJpZXMpO1xufVxuXG4vLyAtLS0tIE1hcmtldCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgUHJpY2VMaW5lVmlldyB7XG4gIHJ1OiBzdHJpbmc7XG4gIHY6IG51bWJlcjtcbiAgbm90ZT86IHN0cmluZztcbn1cblxuaW50ZXJmYWNlIFZhbHVhYmxlIHtcbiAgaWQ6IHN0cmluZztcbiAgbjogbnVtYmVyO1xufVxuXG5mdW5jdGlvbiBob3JzZVZhbHVhYmxlcyhoOiBhbnkpOiB7IGl0ZW1zOiBWYWx1YWJsZVtdOyBub3Rlczogc3RyaW5nW107IHRha2U6ICgpID0+IHZvaWQgfSB7XG4gIGNvbnN0IGl0ZW1zOiBWYWx1YWJsZVtdID0gW107XG4gIGNvbnN0IG5vdGVzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgYzogYW55O1xuICB0cnkge1xuICAgIGMgPSAoaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpIGFzIGFueSk/LmNvbnRhaW5lcjtcbiAgfSBjYXRjaCB7XG4gICAgYyA9IHVuZGVmaW5lZDtcbiAgfVxuICBpZiAoYykge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgICBpZiAoaXQpIGl0ZW1zLnB1c2goeyBpZDogaXQudHlwZUlkLCBuOiBpdC5hbW91bnQgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG4gIGNvbnN0IHNob2UgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoc2hvZSkgaXRlbXMucHVzaCh7IGlkOiBzaG9lLCBuOiAxIH0pO1xuICBjb25zdCB2dCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnZlbHRyYXAsIDApKTtcbiAgaWYgKHZ0ID4gMCAmJiB2dCA8PSBTLlZFTFRSQVBTLmxlbmd0aCkgaXRlbXMucHVzaCh7IGlkOiBgaHM6dmVsdHJhcF8ke1MuVkVMVFJBUFNbdnQgLSAxXX1gLCBuOiAxIH0pO1xuICBpZiAoYmFnc09mKGgpLmxlbmd0aCA+IDApIG5vdGVzLnB1c2goXCJcdTA0MzJcdTA0MzVcdTA0NDlcdTA0MzggXHUwNDM4XHUwNDM3IFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQVwiKTtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKHJhdyAmJiByYXcgIT09IFwiW11cIiAmJiByYXcgIT09IFwiXCIpIG5vdGVzLnB1c2goXCJcdTA0NDdcdTA0MzBcdTA0NDBcdTA0NEIgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM4XCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBjb25zdCB0YWtlID0gKCkgPT4ge1xuICAgIGlmIChjKSB7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaWYgKGMuZ2V0SXRlbShpKSkgYy5zZXRJdGVtKGksIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lRHVyYSwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy52ZWx0cmFwLCB1bmRlZmluZWQpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCwgdW5kZWZpbmVkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBjbGVhckJhZ3MoaCk7XG4gIH07XG4gIHJldHVybiB7IGl0ZW1zLCBub3RlcywgdGFrZSB9O1xufVxuXG5mdW5jdGlvbiBicmVha2Rvd25MaW5lcyhsaW5lczogUHJpY2VMaW5lVmlld1tdKTogc3RyaW5nIHtcbiAgcmV0dXJuIGxpbmVzXG4gICAgLm1hcCgobCkgPT4gYCR7bC52ID4gMCA/IFwiXHUwMEE3YStcIiA6IGwudiA8IDAgPyBcIlx1MDBBN2NcIiA6IFwiXHUwMEE3N1wifSR7bC52fSBcdTAwQTdmXHUyMDE0ICR7bC5ydX0ke2wubm90ZSA/IGAgXHUwMEE3YSgke2wubm90ZX0pYCA6IFwiXCJ9YClcbiAgICAuam9pbihcIlxcblwiKTtcbn1cblxuZnVuY3Rpb24gc2hvd0RlYWwocGxheWVyOiBhbnksIGg6IGFueSwgbW9kZTogXCJidXlcIiB8IFwic2VsbFwiLCBiYWNrOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gIGNvbnN0IHBiID0gQUkucHJpY2VCcmVha2Rvd24oaCk7XG4gIGNvbnN0IHRpdGxlID0gbW9kZSA9PT0gXCJidXlcIiA/IGBcdUQ4M0RcdURDMzQgXHUwNDFBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDOiAke1MuZW50aXR5TmFtZShoKX1gIDogYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEM6ICR7Uy5lbnRpdHlOYW1lKGgpfWA7XG4gIGxldCBleHRyYSA9IFwiXCI7XG4gIGlmIChtb2RlID09PSBcInNlbGxcIikge1xuICAgIGNvbnN0IHZhbCA9IGhvcnNlVmFsdWFibGVzKGgpO1xuICAgIGlmICh2YWwuaXRlbXMubGVuZ3RoID4gMCkge1xuICAgICAgZXh0cmEgPVxuICAgICAgICBgXFxuXHUwMEE3ZVx1MjZBMCBcdTA0MjEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEIgXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0MzU6XHUwMEE3ZiBgICtcbiAgICAgICAgdmFsLml0ZW1zLm1hcCgoaSkgPT4gYCR7aXRlbVJ1KGkuaWQpfSR7aS5uID4gMSA/IGAgeCR7aS5ufWAgOiBcIlwifWApLmpvaW4oXCIsIFwiKSArXG4gICAgICAgIFwiXFxuXCIgK1xuICAgICAgICAodmFsLm5vdGVzLmxlbmd0aCA+IDAgPyBgXHUwMEE3NyhcdTA0NDFcdTA0MzFcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NEZcdTA0NDJcdTA0NDFcdTA0NEY6ICR7dmFsLm5vdGVzLmpvaW4oXCIsIFwiKX0pXFxuYCA6IFwiXCIpICtcbiAgICAgICAgXCJcdTAwQTc3XHUwNDE1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzOFx1MDQzRFx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0QsIFx1MDQzQlx1MDQzOFx1MDQ0OFx1MDQzRFx1MDQzNVx1MDQzNSBcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNEXHUwNDMwIFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQ0RS5cIjtcbiAgICB9IGVsc2Uge1xuICAgICAgZXh0cmEgPSBcIlxcblx1MDBBNzdcdTA0MjEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0M0NcdTA0MzBcdTA0NDJcdTA0NEMuXCI7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGV4dHJhID0gXCJcXG5cdTAwQTc3XHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0MiBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMsIFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0MiwgXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM5LCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NDMsIFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRiwgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0MzBcdTA0M0NcdTA0NEZcdTA0NDJcdTA0NEMuXCI7XG4gIH1cbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzA6IFx1MDBBN2Yke1MuYnJlZWRMYWJlbChoKX1cXG5cdTAwQTc3XHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDRcdTA0MzBcdTA0M0FcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzBcdTA0M0M6XFxuJHticmVha2Rvd25MaW5lcyhwYi5saW5lcyl9XFxuXHUwMEE3N1x1MDQxOFx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzRTogXHUwMEE3YSR7cGIudG90YWx9ICR7ZW1lcmFsZFdvcmQocGIudG90YWwpfVxcbmAgK1xuICAgIChtb2RlID09PSBcImJ1eVwiID8gXCJcdTAwQTc3XHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzJcdTA0M0VcdTA0MzVcdTA0MzkgXHUwNDM4IFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYuXCIgOiBcIlx1MDBBNzdcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQzXHUwNDM5XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMC4gXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCIFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0MzJcdTA0NEJcdTA0MzRcdTA0MzBcdTA0M0RcdTA0NEIgXHUwNDQxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzLlwiKSArXG4gICAgZXh0cmE7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIHRpdGxlLCBib2R5LCBbXG4gICAgYnV0dG9uKFxuICAgICAgbW9kZSA9PT0gXCJidXlcIiA/IGBcdTI3MDUgXHUwNDFBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzMCAke3BiLnRvdGFsfSAke2VtZXJhbGRXb3JkKHBiLnRvdGFsKX1gIDogYFx1MjcwNSBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDMwICR7cGIudG90YWx9ICR7ZW1lcmFsZFdvcmQocGIudG90YWwpfWAsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHByaWNlID0gQUkucHJpY2VCcmVha2Rvd24oaCkudG90YWw7XG4gICAgICAgIGNvbnN0IG5hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgIGlmIChtb2RlID09PSBcInNlbGxcIikge1xuICAgICAgICAgIGNvbnN0IHZhbCA9IGhvcnNlVmFsdWFibGVzKGgpO1xuICAgICAgICAgIHZhbC50YWtlKCk7XG4gICAgICAgICAgZm9yIChjb25zdCBpdCBvZiB2YWwuaXRlbXMpIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgaXQuaWQsIGl0Lm4pO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLnJlbW92ZSgpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBwcmljZSk7XG4gICAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDBBQiR7bmFtZX1cdTAwQkIgXHUwNDM3XHUwNDMwICR7cHJpY2V9ICR7ZW1lcmFsZFdvcmQocHJpY2UpfS4gXHUwNDEyXHUwNDM1XHUwNDQ5XHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzNVx1MDQzRFx1MDQ0Qi5gKTtcbiAgICAgICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzZWxsX2JyZWVkXCIsIGJyID8gYnIuaWQgOiBcIlwiKTtcbiAgICAgICAgICBncmFudChwbGF5ZXIsIFwidHJhZGVyXCIpO1xuICAgICAgICAgIGJhY2soKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAoY291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSA8IHByaWNlKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBwcmljZSkpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIC8vIHYxLjk6IHRoZSBzYW1lIGVudGl0eSBiZWNvbWVzIHRoZSBwbGF5ZXIncyBob3JzZSwgbm90aGluZyBpcyBsb3N0LlxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLnRyaWdnZXJFdmVudChcImhzOm9uX3RhbWVcIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfbGVhZFwiKTtcbiAgICAgICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfaGVyZFwiKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyLCB1bmRlZmluZWQpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCB1bmRlZmluZWQpO1xuICAgICAgICAgIFMubWFya1RhbWVkKGgpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5tYXgoMSwgUy5ib25kT2YoaCkpKTtcbiAgICAgICAgICBBSS5zZXRNb29kKGgsIFwiY2FsbVwiKTtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHtcbiAgICAgICAgICAgICAgeDogaC5sb2NhdGlvbi54LFxuICAgICAgICAgICAgICB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsXG4gICAgICAgICAgICAgIHo6IGgubG9jYXRpb24ueixcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwMEFCJHtuYW1lfVx1MDBCQiBcdTA0MzdcdTA0MzAgJHtwcmljZX0gJHtlbWVyYWxkV29yZChwcmljZSl9IWApO1xuICAgICAgICAgIGJhY2soKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIGljb25PZihcIm1pbmVjcmFmdDplbWVyYWxkXCIpLFxuICAgICksXG4gICAgYmFja0VudHJ5KGJhY2spLFxuICBdKTtcbn1cblxuZnVuY3Rpb24gdHJhZGVyTG90cyhwbGF5ZXI6IGFueSk6IGFueVtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0cmFkZXIgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEyLCB0eXBlOiBcImhzOnRyYWRlclwiIH0pWzBdO1xuICAgIGlmICghdHJhZGVyKSByZXR1cm4gW107XG4gICAgcmV0dXJuIHBsYXllci5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB0cmFkZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAyMCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50cmFkZXIpID09PSB0cmFkZXIuaWQgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKVxuICAgICAgLnNsaWNlKDAsIDQpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gb3BlblNlbGxNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEyLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSAmJiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyKSA9PT0gdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgaG9yc2VzID0gW107XG4gIH1cbiAgY29uc3QgYmFjayA9ICgpID0+IG9wZW5UcmFkZXJNZW51KHBsYXllcik7XG4gIGlmIChob3JzZXMubGVuZ3RoID09PSAwKSB7XG4gICAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDQjAgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiLCBcIlx1MDBBNzdcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzNlx1MDQzOC5cIiwgW2JhY2tFbnRyeShiYWNrKV0pO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBsaXN0ID0gaG9yc2VzLnNsaWNlKDAsIDEyKTtcbiAgY29uc3QgYm9keSA9XG4gICAgXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQy5cXG5cIiArXG4gICAgXCJcdTAwQTc3XHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwOiBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzAgKyBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDdcdTA0M0FcdTA0MzAgKyBcdTA0MzRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgKyBcdTA0NDVcdTA0MzBcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzVcdTA0NDAgKyBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgKyBcdTA0M0FcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0RcdTA0MzRcdTA0NEIgKyBcdTA0MzFcdTA0M0VcdTA0M0RcdTA0NDNcdTA0NDEgXHUwNDM3XHUwNDMwIFx1MDQ0M1x1MDQ0NVx1MDQzRVx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMuXFxuXCIgK1xuICAgIFwiXHUwMEE3N1x1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzZcdTA0MzVcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM1XHUwNDNDIFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0MiBcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDUxXHUwNDNDIFx1MDQzMlx1MDQzNVx1MDQ0OVx1MDQzOCBcdTA0NDEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCBoID0gbGlzdFtpXTtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oXG4gICAgICAgIGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9ICgke1MuYnJlZWRMYWJlbChoKX0pIFx1MjAxNCAke0FJLnByaWNlQnJlYWtkb3duKGgpLnRvdGFsfSAke2VtZXJhbGRXb3JkKEFJLnByaWNlQnJlYWtkb3duKGgpLnRvdGFsKX1gLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVhbCA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgICAgICAuZmluZCgoZTogYW55KSA9PiBlLmlkID09PSBoLmlkKTtcbiAgICAgICAgICBpZiAoIXJlYWwpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzM0IFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDNEXHUwNDM1IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQy5cIik7XG4gICAgICAgICAgICBvcGVuU2VsbE1lbnUocGxheWVyKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgc2hvd0RlYWwocGxheWVyLCByZWFsLCBcInNlbGxcIiwgKCkgPT4gb3BlblNlbGxNZW51KHBsYXllcikpO1xuICAgICAgICB9LFxuICAgICAgICBpY29uT2YoXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSxcbiAgICAgICksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goYmFja0VudHJ5KGJhY2spKTtcbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDQjAgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuLy8gdjEuOTogbWFya2V0IHByaWNlcyBzdGlsbCBjaGFuZ2UgZXZlcnkgTWluZWNyYWZ0IGRheS5cbmZ1bmN0aW9uIGRheVByaWNlKGRheTogbnVtYmVyLCBpbmRleDogbnVtYmVyLCBiYXNlOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCBoID0gTWF0aC5hYnMoTWF0aC5zaW4oZGF5ICogMTIuOTg5OCArIGluZGV4ICogNzguMjMzKSAqIDQzNzU4LjU0NTMpICUgMTtcbiAgY29uc3QgbXVsdCA9IFswLjc1LCAwLjgsIDEsIDEuMTUsIDEuMjVdW01hdGguZmxvb3IoaCAqIDUpXTtcbiAgcmV0dXJuIE1hdGgubWF4KDEsIE1hdGgucm91bmQoYmFzZSAqIG11bHQpKTtcbn1cblxuY29uc3QgVFJBREVSX0JSRUVEUyA9IFtcbiAgXCJhcmFiaWFuXCIsIFwiYWtoYWxfdGVrZVwiLCBcImZyaWVzaWFuXCIsIFwic2hpcmVcIiwgXCJjbHlkZXNkYWxlXCIsXG4gIFwibXVzdGFuZ1wiLCBcImFwcGFsb29zYVwiLCBcImFuZGFsdXNpYW5cIiwgXCJpY2VsYW5kaWNcIiwgXCJoYWZsaW5nZXJcIixcbl07XG5cbmNvbnN0IFRSQURFUl9HT09EUzogQXJyYXk8eyBpZDogc3RyaW5nOyBiYXNlOiBudW1iZXI7IGNvdW50OiBudW1iZXI7IGxhYmVsOiBzdHJpbmcgfT4gPSBbXG4gIHsgaWQ6IFwiaHM6b2F0c1wiLCBiYXNlOiAxLCBjb3VudDogNCwgbGFiZWw6IFwiXHUwNDFFXHUwNDMyXHUwNDUxXHUwNDQxIHg0XCIgfSxcbiAgeyBpZDogXCJoczpjbG92ZXJcIiwgYmFzZTogMSwgY291bnQ6IDIsIGxhYmVsOiBcIlx1MDQxQVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MCB4MlwiIH0sXG4gIHsgaWQ6IFwiaHM6c3dlZXRfY2Fycm90XCIsIGJhc2U6IDIsIGNvdW50OiAyLCBsYWJlbDogXCJcdTA0MjFcdTA0M0JcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDIHgyXCIgfSxcbiAgeyBpZDogXCJoczpvYXRfbWFzaFwiLCBiYXNlOiAzLCBjb3VudDogMSwgbGFiZWw6IFwiXHUwNDFFXHUwNDMyXHUwNDQxXHUwNDRGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiIH0sXG4gIHsgaWQ6IFwiaHM6cnllX3NlZWRzXCIsIGJhc2U6IDEsIGNvdW50OiA0LCBsYWJlbDogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM2XHUwNDM4IHg0XCIgfSxcbiAgeyBpZDogXCJoczpiYXJsZXlfc2VlZHNcIiwgYmFzZTogMSwgY291bnQ6IDQsIGxhYmVsOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NEZcdTA0NDdcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEYgeDRcIiB9LFxuICB7IGlkOiBcImhzOnN1bmZsb3dlcl9zZWVkc1wiLCBiYXNlOiAyLCBjb3VudDogMiwgbGFiZWw6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQzRVx1MDQzQlx1MDQzRFx1MDQ0M1x1MDQ0NVx1MDQzMCB4MlwiIH0sXG4gIHsgaWQ6IFwiaHM6cnllXCIsIGJhc2U6IDEsIGNvdW50OiA0LCBsYWJlbDogXCJcdTA0MjBcdTA0M0VcdTA0MzZcdTA0NEMgeDRcIiB9LFxuICB7IGlkOiBcImhzOmJhcmxleVwiLCBiYXNlOiAxLCBjb3VudDogNCwgbGFiZWw6IFwiXHUwNDJGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRDIHg0XCIgfSxcbl07XG5cbi8vIEZpbmRzIGEgZnJlZSBzcG90IG5leHQgdG8gdGhlIHBsYXllciBzbyBhIHN1bW1vbmVkIGhvcnNlIG5ldmVyIHNwYXducyBpbiBhIHdhbGwuXG5mdW5jdGlvbiBzYWZlU3BvdChkaW06IGFueSwgbG9jOiBhbnkpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCB7XG4gIGNvbnN0IG9mZnNldHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgIFsyLCAwXSwgWzAsIDJdLCBbLTIsIDBdLCBbMCwgLTJdLCBbMiwgMl0sIFstMiwgMl0sIFsyLCAtMl0sIFstMiwgLTJdLCBbMSwgMF0sIFswLCAxXSwgWy0xLCAwXSwgWzAsIC0xXSxcbiAgXTtcbiAgY29uc3QgYnkgPSBNYXRoLmZsb29yKGxvYy55KTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBvZmZzZXRzKSB7XG4gICAgY29uc3QgYnggPSBNYXRoLmZsb29yKGxvYy54ICsgZHgpO1xuICAgIGNvbnN0IGJ6ID0gTWF0aC5mbG9vcihsb2MueiArIGR6KTtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5ID49IC0zOyBkeS0tKSB7XG4gICAgICBjb25zdCB5ID0gYnkgKyBkeTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGIxID0gZGltLmdldEJsb2NrKHsgeDogYngsIHksIHo6IGJ6IH0pO1xuICAgICAgICBjb25zdCBiMiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4LCB5OiB5ICsgMSwgejogYnogfSk7XG4gICAgICAgIGNvbnN0IGJlbG93ID0gZGltLmdldEJsb2NrKHsgeDogYngsIHk6IHkgLSAxLCB6OiBieiB9KTtcbiAgICAgICAgaWYgKCFiMSB8fCAhYjIgfHwgIWJlbG93KSBjb250aW51ZTtcbiAgICAgICAgaWYgKGIxLmlzU29saWQgfHwgYjIuaXNTb2xpZCB8fCAhYmVsb3cuaXNTb2xpZCkgY29udGludWU7XG4gICAgICAgIGlmIChiMS50eXBlSWQgPT09IFwibWluZWNyYWZ0OndhdGVyXCIgfHwgYjEudHlwZUlkID09PSBcIm1pbmVjcmFmdDpsYXZhXCIgfHwgYjIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpsYXZhXCIpIGNvbnRpbnVlO1xuICAgICAgICByZXR1cm4geyB4OiBieCArIDAuNSwgeSwgejogYnogKyAwLjUgfTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBjaHVuayBtYXkgbm90IGJlIGxvYWRlZFxuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBkYXlBbmRJbmRleCgpOiBudW1iZXIge1xuICB0cnkge1xuICAgIHJldHVybiB3b3JsZC5nZXREYXkoKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gb3BlblRyYWRlckJyZWVkcyhwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBkYXkgPSBkYXlBbmRJbmRleCgpO1xuICBjb25zdCBhZ2FpbiA9ICgpID0+IG9wZW5UcmFkZXJCcmVlZHMocGxheWVyKTtcbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogXHUwMEE3YSR7Y291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKX1cXG5gICtcbiAgICBcIlx1MDBBNzdcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDRGXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0MzIgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXHUwNDNDIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzNS4gXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzUgXHUwNDQzXHUwNDQyXHUwNDQwXHUwNDNFLlwiO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBUUkFERVJfQlJFRURTLmZvckVhY2goKGlkLCBpKSA9PiB7XG4gICAgY29uc3QgY29zdCA9IGRheVByaWNlKGRheSwgaSwgMTIpO1xuICAgIGNvbnN0IGFycm93ID0gY29zdCA8IDEyID8gXCJcdUQ4M0RcdURDQzlcIiA6IGNvc3QgPiAxMiA/IFwiXHVEODNEXHVEQ0M4XCIgOiBcIlwiO1xuICAgIGVudHJpZXMucHVzaChcbiAgICAgIGJ1dHRvbihgXHVEODNEXHVEQzM0ICR7YnJlZWRSdShpZCl9IFx1MjAxNCAke2Nvc3R9ICR7ZW1lcmFsZFdvcmQoY29zdCl9ICR7YXJyb3d9YC50cmltKCksICgpID0+IHtcbiAgICAgICAgaWYgKGNvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIikgPCBjb3N0KSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc3BvdCA9IHNhZmVTcG90KHBsYXllci5kaW1lbnNpb24sIHBsYXllci5sb2NhdGlvbik7XG4gICAgICAgIGlmICghc3BvdCkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgY29zdCkpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGUgPSBwbGF5ZXIuZGltZW5zaW9uLnNwYXduRW50aXR5KGBoczoke2lkfWAsIHNwb3QpO1xuICAgICAgICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7YnJlZWRSdShpZCl9XHUwMEJCIWApO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSksXG4gICAgKTtcbiAgfSk7XG4gIGVudHJpZXMucHVzaChiYWNrRW50cnkoKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSkpO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzRVx1REQ1QSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDQzXCIsIGJvZHksIGVudHJpZXMpO1xufVxuXG5mdW5jdGlvbiBvcGVuVHJhZGVyR29vZHMocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGF5ID0gZGF5QW5kSW5kZXgoKTtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuVHJhZGVyR29vZHMocGxheWVyKTtcbiAgY29uc3QgYm9keSA9IGBcdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2Eke2NvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIil9XFxuXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMCBcdTA0MzggXHUwNDQxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwLiBcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzNSBcdTA0NDNcdTA0NDJcdTA0NDBcdTA0M0UuYDtcbiAgY29uc3QgZW50cmllczogYW55W10gPSBbXTtcbiAgVFJBREVSX0dPT0RTLmZvckVhY2goKG8sIGkpID0+IHtcbiAgICBjb25zdCBjb3N0ID0gZGF5UHJpY2UoZGF5LCBpICsgMTAsIG8uYmFzZSk7XG4gICAgY29uc3QgYXJyb3cgPSBjb3N0IDwgby5iYXNlID8gXCJcdUQ4M0RcdURDQzlcIiA6IGNvc3QgPiBvLmJhc2UgPyBcIlx1RDgzRFx1RENDOFwiIDogXCJcIjtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYCR7by5sYWJlbH0gXHUyMDE0ICR7Y29zdH0gJHtlbWVyYWxkV29yZChjb3N0KX0gJHthcnJvd31gLnRyaW0oKSwgKCkgPT4ge1xuICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBjb3N0KSkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgby5pZCwgby5jb3VudCk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSwgaWNvbk9mKG8uaWQpKSxcbiAgICApO1xuICB9KTtcbiAgZW50cmllcy5wdXNoKGJhY2tFbnRyeSgoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNDXHVERjNFIFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMCBcdTA0MzggXHUwNDQxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwXCIsIGJvZHksIGVudHJpZXMpO1xufVxuXG5mdW5jdGlvbiBvcGVuVHJhZGVyTG90cyhwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBsb3RzID0gdHJhZGVyTG90cyhwbGF5ZXIpO1xuICBjb25zdCBiYWNrID0gKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKTtcbiAgaWYgKGxvdHMubGVuZ3RoID09PSAwKSB7XG4gICAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDMzQgXHUwNDFBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQ0MSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0M0FcdTA0MzBcIiwgXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQ0MVx1MDQzNVx1MDQzOVx1MDQ0N1x1MDQzMFx1MDQ0MSBcdTA0M0RcdTA0MzUgXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuIFx1MDQxN1x1MDQzMFx1MDQzM1x1MDQzQlx1MDQ0Rlx1MDQzRFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzdcdTA0MzZcdTA0MzUgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzOCBcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDNFXHUwNDM5LlwiLCBbYmFja0VudHJ5KGJhY2spXSk7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2Eke2NvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIil9XFxuYCArXG4gICAgXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzNS4gXHUwNDFEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDNcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzVcdTA0NDJcdTA0NEMgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQ0Qi5cXG5cIiArXG4gICAgXCJcdTAwQTc3XHUwNDFBXHUwNDQzXHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDM1XHUwNDM5IFx1MDQzOCBcdTA0NDFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDIgXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzOVx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzMC5cIjtcbiAgY29uc3QgZW50cmllczogYW55W10gPSBbXTtcbiAgZm9yIChjb25zdCBoIG9mIGxvdHMpIHtcbiAgICBjb25zdCBwcmljZSA9IEFJLnByaWNlQnJlYWtkb3duKGgpLnRvdGFsO1xuICAgIGVudHJpZXMucHVzaChcbiAgICAgIGJ1dHRvbihgXHVEODNEXHVEQzM0ICR7Uy5icmVlZExhYmVsKGgpfSBcdTIwMTQgJHtwcmljZX0gJHtlbWVyYWxkV29yZChwcmljZSl9YCwgKCkgPT4ge1xuICAgICAgICBjb25zdCByZWFsID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAyNCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5pZCA9PT0gaC5pZCk7XG4gICAgICAgIGlmICghcmVhbCkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzM0IFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDQzXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4LlwiKTtcbiAgICAgICAgICBvcGVuVHJhZGVyTG90cyhwbGF5ZXIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzaG93RGVhbChwbGF5ZXIsIHJlYWwsIFwiYnV5XCIsICgpID0+IG9wZW5UcmFkZXJMb3RzKHBsYXllcikpO1xuICAgICAgfSwgaWNvbk9mKFwibWluZWNyYWZ0OmxlYXRoZXJcIikpLFxuICAgICk7XG4gIH1cbiAgZW50cmllcy5wdXNoKGJhY2tFbnRyeShiYWNrKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0NDEgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDMwXCIsIGJvZHksIGVudHJpZXMpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlblRyYWRlck1lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGF5ID0gZGF5QW5kSW5kZXgoKTtcbiAgY29uc3QgbG90cyA9IHRyYWRlckxvdHMocGxheWVyKTtcbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogXHUwMEE3YSR7Y291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQyNlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0MzRcdTA0M0RcdTA0NEYgKFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQ0QyAke2RheX0pIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzUgXHUwNDQzXHUwNDQyXHUwNDQwXHUwNDNFLmAgK1xuICAgIChsb3RzLmxlbmd0aCA+IDAgPyBgXFxuXHUwMEE3N1x1MDQxRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0M0FcdTA0MzUgXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzMDogXHUwMEE3ZSR7bG90cy5sZW5ndGh9IFx1MDQzQlx1MDQzRVx1MDQ0OC5gIDogXCJcIikgK1xuICAgIGBcXG4ke3F1ZXN0U3VtbWFyeShwbGF5ZXIpfWA7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNFXHVEREYzIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcIiwgYm9keSwgW1xuICAgIGJ1dHRvbihgXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0NDEgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDMwICgke2xvdHMubGVuZ3RofSlgLCAoKSA9PiBvcGVuVHJhZGVyTG90cyhwbGF5ZXIpLCBpY29uT2YoXCJtaW5lY3JhZnQ6bGVhdGhlclwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNFXHVERDVBIFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NDMgKDEwKVwiLCAoKSA9PiBvcGVuVHJhZGVyQnJlZWRzKHBsYXllciksIGljb25PZihcImhzOmhvcnNlX3Njcm9sbFwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNDXHVERjNFIFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMCBcdTA0MzggXHUwNDQxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwICg5KVwiLCAoKSA9PiBvcGVuVHJhZGVyR29vZHMocGxheWVyKSwgaWNvbk9mKFwiaHM6b2F0c1wiKSksXG4gICAgYnV0dG9uKFwiXHVEODNEXHVEQ0IwIFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIiwgKCkgPT4gb3BlblNlbGxNZW51KHBsYXllciksIGljb25PZihcIm1pbmVjcmFmdDplbWVyYWxkXCIpKSxcbiAgICBidXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIsICgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyLCAoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpKSwgaWNvbk9mKFwiaHM6Y29udHJhY3RfYm9va1wiKSksXG4gICAgYnV0dG9uKFwiXHUyNzE2IFx1MDQyM1x1MDQzOVx1MDQ0Mlx1MDQzOFwiLCAoKSA9PiB1bmRlZmluZWQpLFxuICBdKTtcbn1cblxuLy8gLS0tLSBGYXJyaWVyIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuY29uc3QgRkFSUklFUl9TSE9FUzogQXJyYXk8W3N0cmluZywgbnVtYmVyXT4gPSBbXG4gIFtcImhzOmNvcHBlcl9ob3JzZXNob2VcIiwgMl0sXG4gIFtcImhzOmlyb25faG9yc2VzaG9lXCIsIDRdLFxuICBbXCJoczpnb2xkX2hvcnNlc2hvZVwiLCA1XSxcbiAgW1wiaHM6ZGlhbW9uZF9ob3JzZXNob2VcIiwgOF0sXG4gIFtcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIiwgMTRdLFxuICBbXCJoczp3aW50ZXJfaG9yc2VzaG9lXCIsIDZdLFxuICBbXCJoczpsaWdodF9ob3JzZXNob2VcIiwgNl0sXG5dO1xuXG5jb25zdCBGQVJSSUVSX1NBRERMRVM6IEFycmF5PFtzdHJpbmcsIG51bWJlcl0+ID0gW1xuICBbXCJoczpzYWRkbGVfcmFjZVwiLCA1XSxcbiAgW1wiaHM6c2FkZGxlX2JhdHRsZVwiLCA2XSxcbiAgW1wiaHM6c2FkZGxlX3BhY2tcIiwgNl0sXG4gIFtcImhzOnNhZGRsZV9yb3lhbFwiLCAxMF0sXG5dO1xuXG5jb25zdCBGQVJSSUVSX0FSTU9SOiBBcnJheTxbc3RyaW5nLCBudW1iZXJdPiA9IFtcbiAgW1wiaHM6Y29wcGVyX2hvcnNlX2FybW9yXCIsIDZdLFxuICBbXCJoczplbWVyYWxkX2hvcnNlX2FybW9yXCIsIDEyXSxcbiAgW1wiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCIsIDE4XSxcbl07XG5cbmNvbnN0IEZBUlJJRVJfVE9PTFM6IEFycmF5PFtzdHJpbmcsIG51bWJlcl0+ID0gW1xuICBbXCJoczp3aGlwXCIsIDNdLFxuICBbXCJoczpsYXNzb1wiLCA0XSxcbiAgW1wiaHM6aG9yc2Vfc2Nyb2xsXCIsIDNdLFxuICBbXCJoczpzYWRkbGVfbGFtcFwiLCA0XSxcbl07XG5cbmZ1bmN0aW9uIG9wZW5GYXJyaWVyTGlzdChwbGF5ZXI6IGFueSwgdGl0bGU6IHN0cmluZywgZW1vamk6IHN0cmluZywgbGlzdDogQXJyYXk8W3N0cmluZywgbnVtYmVyXT4pOiB2b2lkIHtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuRmFycmllckxpc3QocGxheWVyLCB0aXRsZSwgZW1vamksIGxpc3QpO1xuICBjb25zdCBib2R5ID0gYFx1MDBBNzdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogXHUwMEE3YSR7Y291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKX1cXG5cdTAwQTc3XHUwNDFEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMuYDtcbiAgY29uc3QgZW50cmllczogYW55W10gPSBbXTtcbiAgZm9yIChjb25zdCBbaWQsIGNvc3RdIG9mIGxpc3QpIHtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYCR7ZW1vaml9ICR7aXRlbVJ1KGlkKX0gXHUyMDE0ICR7Y29zdH0gJHtlbWVyYWxkV29yZChjb3N0KX1gLCAoKSA9PiB7XG4gICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIGNvc3QpKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZ2l2ZUl0ZW1PckRyb3AocGxheWVyLCBpZCwgMSk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSwgaWNvbk9mKGlkKSksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goYmFja0VudHJ5KCgpID0+IG9wZW5GYXJyaWVyTWVudShwbGF5ZXIpKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIHRpdGxlLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuZnVuY3Rpb24gb3BlbkZhcnJpZXJTZWxsKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGFnYWluID0gKCkgPT4gb3BlbkZhcnJpZXJTZWxsKHBsYXllcik7XG4gIGNvbnN0IG9hdHMgPSBjb3VudEl0ZW0ocGxheWVyLCBcImhzOm9hdHNcIik7XG4gIGNvbnN0IGxlYXRoZXIgPSBjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDpsZWF0aGVyXCIpO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQyMVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDNcdTA0NDBcdTA0NDFcdTA0NEIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0NEIuXFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MUVcdTA0MzJcdTA0NTFcdTA0NDE6IFx1MDBBN2Uke29hdHN9LzE2IFx1MDBBNzd8IFx1MDQxQVx1MDQzRVx1MDQzNlx1MDQzMDogXHUwMEE3ZSR7bGVhdGhlcn0vOGA7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQ0U2IFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDNcdTA0NDBcdTA0NDFcdTA0NEJcIiwgYm9keSwgW1xuICAgIGJ1dHRvbihgXHVEODNDXHVERjNFIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAgXHUyMDE0IDIgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDMwIChcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiAke29hdHN9KWAsICgpID0+IHtcbiAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcImhzOm9hdHNcIiwgMTYpKSB7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjNFIFx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMik7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIGFnYWluKCk7XG4gICAgfSwgaWNvbk9mKFwiaHM6b2F0c1wiKSksXG4gICAgYnV0dG9uKGBcdUQ4M0RcdURGRUIgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIDggXHUwNDNBXHUwNDNFXHUwNDM2XHUwNDM4IFx1MjAxNCAzIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMCAoXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogJHtsZWF0aGVyfSlgLCAoKSA9PiB7XG4gICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6bGVhdGhlclwiLCA4KSkge1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REZFQiBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgOCBcdTA0M0FcdTA0M0VcdTA0MzZcdTA0MzguXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgMyk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIGFnYWluKCk7XG4gICAgfSwgaWNvbk9mKFwibWluZWNyYWZ0OmxlYXRoZXJcIikpLFxuICAgIGJhY2tFbnRyeSgoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSksXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkZhcnJpZXJNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QiwgXHUwNDQxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwLCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEUgXHUwNDM4IFx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0M1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0Qi5cXG5cdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2Eke2NvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIil9XFxuYCArXG4gICAgcXVlc3RTdW1tYXJ5KHBsYXllcik7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVERDI4IFx1MDQxQ1x1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQ0MC1cdTA0MjhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcIiwgYm9keSwgW1xuICAgIGJ1dHRvbihgXHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QiAoJHtGQVJSSUVSX1NIT0VTLmxlbmd0aH0pYCwgKCkgPT4gb3BlbkZhcnJpZXJMaXN0KHBsYXllciwgXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRCXCIsIFwiXHVEODNFXHVERDdFXCIsIEZBUlJJRVJfU0hPRVMpLCBpY29uT2YoXCJoc19pcm9uX2hvcnNlc2hvZVwiKSksXG4gICAgYnV0dG9uKGBcdUQ4M0NcdURGQzcgXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwICgke0ZBUlJJRVJfU0FERExFUy5sZW5ndGh9KWAsICgpID0+IG9wZW5GYXJyaWVyTGlzdChwbGF5ZXIsIFwiXHVEODNDXHVERkM3IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMFwiLCBcIlx1RDgzQ1x1REZDN1wiLCBGQVJSSUVSX1NBRERMRVMpLCBpY29uT2YoXCJoczpzYWRkbGVfcmFjZVwiKSksXG4gICAgYnV0dG9uKGBcdUQ4M0RcdURFRTEgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiAoJHtGQVJSSUVSX0FSTU9SLmxlbmd0aH0pYCwgKCkgPT4gb3BlbkZhcnJpZXJMaXN0KHBsYXllciwgXCJcdUQ4M0RcdURFRTEgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RlwiLCBcIlx1RDgzRFx1REVFMVwiLCBGQVJSSUVSX0FSTU9SKSwgaWNvbk9mKFwiaHNfZW1lcmFsZF9ob3JzZV9hcm1vclwiKSksXG4gICAgYnV0dG9uKGBcdUQ4M0VcdURFQTIgXHUwNDE4XHUwNDNEXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCICgke0ZBUlJJRVJfVE9PTFMubGVuZ3RofSlgLCAoKSA9PiBvcGVuRmFycmllckxpc3QocGxheWVyLCBcIlx1RDgzRVx1REVBMiBcdTA0MThcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEJcIiwgXCJcdUQ4M0VcdURFQTJcIiwgRkFSUklFUl9UT09MUyksIGljb25PZihcImhzOndoaXBcIikpLFxuICAgIGJ1dHRvbihcIlx1RDgzRFx1RENFNiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQzXHUwNDQwXHUwNDQxXHUwNDRCXCIsICgpID0+IG9wZW5GYXJyaWVyU2VsbChwbGF5ZXIpLCBpY29uT2YoXCJoczpvYXRzXCIpKSxcbiAgICBidXR0b24oXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIsICgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyLCAoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSksIGljb25PZihcImhzOmNvbnRyYWN0X2Jvb2tcIikpLFxuICAgIGJ1dHRvbihcIlx1MjcxNiBcdTA0MjNcdTA0MzlcdTA0NDJcdTA0MzhcIiwgKCkgPT4gdW5kZWZpbmVkKSxcbiAgXSk7XG59XG5cbi8vIC0tLS0gSG9yc2Ugc2Nyb2xsICh2MS45OiB0YWJzLCBwYWdlcywgZGlzdGFuY2VzLCBjb21wYXNzKSAtLS0tLS0tLS0tLS0tLS1cblxuY29uc3QgY29tcGFzc1Rva2VucyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbmZ1bmN0aW9uIHRyYWNrQ29tcGFzcyhwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IHRva2VuID0gKGNvbXBhc3NUb2tlbnMuZ2V0KHBsYXllci5pZCkgPz8gMCkgKyAxO1xuICBjb21wYXNzVG9rZW5zLnNldChwbGF5ZXIuaWQsIHRva2VuKTtcbiAgbGV0IHRpY2tzID0gMDtcbiAgY29uc3QgdGltZXIgPSBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIGlmIChjb21wYXNzVG9rZW5zLmdldChwbGF5ZXIuaWQpICE9PSB0b2tlbiB8fCB0aWNrcysrID4gMjApIHtcbiAgICAgIHN5c3RlbS5jbGVhclJ1bih0aW1lcik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBpZiAoKGggYXMgYW55KS5pc1ZhbGlkID09PSBmYWxzZSB8fCAocGxheWVyIGFzIGFueSkuaXNWYWxpZCA9PT0gZmFsc2UpIHtcbiAgICAgICAgc3lzdGVtLmNsZWFyUnVuKHRpbWVyKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGguZGltZW5zaW9uLmlkICE9PSBwbGF5ZXIuZGltZW5zaW9uLmlkKSB7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURERUQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMiBcdTA0MzRcdTA0NDBcdTA0NDNcdTA0MzNcdTA0M0VcdTA0M0MgXHUwNDM4XHUwNDM3XHUwNDNDXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4LmApO1xuICAgICAgICBzeXN0ZW0uY2xlYXJSdW4odGltZXIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBkID0gZGlzdFRvKHBsYXllci5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcbiAgICAgICAgYFx1RDgzRVx1RERFRCAke1MuZW50aXR5TmFtZShoKX06ICR7ZGlyZWN0aW9uQXJyb3cocGxheWVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKX0gJHtkaXJlY3Rpb25Xb3JkKHBsYXllci5sb2NhdGlvbiwgaC5sb2NhdGlvbil9IFx1MDBCNyAke01hdGgucm91bmQoZCl9IFx1MDQzQ2AsXG4gICAgICApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgc3lzdGVtLmNsZWFyUnVuKHRpbWVyKTtcbiAgICB9XG4gIH0sIDEwKTtcbn1cblxuY29uc3QgU0NST0xMX1BBR0UgPSAxMjtcblxuZnVuY3Rpb24gc2Nyb2xsTGlzdChwbGF5ZXI6IGFueSwgdGFiOiBcIm1pbmVcIiB8IFwiYWxsXCIpOiBhbnlbXSB7XG4gIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGxpc3QgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNjQsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkpO1xuICB9IGNhdGNoIHtcbiAgICBsaXN0ID0gW107XG4gIH1cbiAgaWYgKHRhYiA9PT0gXCJtaW5lXCIpIGxpc3QgPSBsaXN0LmZpbHRlcigoaDogYW55KSA9PiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpID09PSBwbGF5ZXIuaWQpO1xuICBsaXN0LnNvcnQoKGE6IGFueSwgYjogYW55KSA9PiBkaXN0VG8ocGxheWVyLmxvY2F0aW9uLCBhLmxvY2F0aW9uKSAtIGRpc3RUbyhwbGF5ZXIubG9jYXRpb24sIGIubG9jYXRpb24pKTtcbiAgcmV0dXJuIGxpc3Q7XG59XG5cbmZ1bmN0aW9uIG9wZW5TY3JvbGxDYXJkKHBsYXllcjogYW55LCBoOiBhbnksIHRhYjogXCJtaW5lXCIgfCBcImFsbFwiLCBwYWdlOiBudW1iZXIpOiB2b2lkIHtcbiAgaWYgKCFoIHx8IChoIGFzIGFueSkuaXNWYWxpZCA9PT0gZmFsc2UpIHtcbiAgICBvcGVuU2Nyb2xsKHBsYXllciwgdGFiLCBwYWdlKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgYmFjayA9ICgpID0+IG9wZW5TY3JvbGwocGxheWVyLCB0YWIsIHBhZ2UpO1xuICBjb25zdCBocCA9IFMuaGVhbHRoT2YoaCk7XG4gIGxldCBkID0gMDtcbiAgbGV0IGRpciA9IFwiXCI7XG4gIGxldCBhcnJvdyA9IFwiXCI7XG4gIHRyeSB7XG4gICAgZCA9IGRpc3RUbyhwbGF5ZXIubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgIGRpciA9IGRpcmVjdGlvbldvcmQocGxheWVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgICBhcnJvdyA9IGRpcmVjdGlvbkFycm93KHBsYXllci5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGNvbnN0IG93bmVyID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IG93bmVkID0gb3duZXIgPT09IHBsYXllci5pZDtcbiAgY29uc3Qgcm9sZURlZiA9IEFJLnJvbGVEZWZPZihBSS5yb2xlT2YoaCkpO1xuICBjb25zdCBtb29kRGVmID0gQUkuTU9PRF9ERUZTW0FJLm1vb2RPZihoKV07XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTdsXHVEODNEXHVEQzBFICR7Uy5lbnRpdHlOYW1lKGgpfVx1MDBBN3IgIFx1MDBBNzcke1MuYnJlZWRMYWJlbChoKX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQxMlx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzNVx1MDQ0NjogXHUwMEE3ZiR7b3duZWQgPyBcIlx1MDQ0Mlx1MDQ0QlwiIDogcGxheWVyTmFtZShvd25lcil9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MjBcdTA0MzBcdTA0NDFcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0M0RcdTA0MzhcdTA0MzU6IFx1MDBBN2Yke01hdGgucm91bmQoZCl9IFx1MDQzQyAke2Fycm93fSAke2Rpcn1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQxN1x1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQ0Q1x1MDQzNTogXHUwMEE3ZiR7Uy5iYXIoaHAuY3VyLCBocC5tYXgsIDEwKX0gJHtNYXRoLmNlaWwoaHAuY3VyKX0vJHtNYXRoLmNlaWwoaHAubWF4KX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QzogXHUwMEE3ZiR7cm9sZURlZi5lbW9qaX0gJHtyb2xlRGVmLnJ1fSBcdTAwQTc3fCBcdTA0MURcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzU6IFx1MDBBN2Yke21vb2REZWYuZW1vaml9ICR7bW9vZERlZi5ydX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0M1x1MDQ0MTogXHUwMEE3ZiR7c3RhdHVzT2YoaCkgfHwgXCJcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDRFXCJ9YDtcbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDMzQgXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiLCBib2R5LCBbXG4gICAgYnV0dG9uKFwiXHVEODNFXHVEREVEIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgKDEwIFx1MDQ0MSlcIiwgKCkgPT4gdHJhY2tDb21wYXNzKHBsYXllciwgaCkpLFxuICAgIGJ1dHRvbihcIlx1RDgzRFx1RENDQiBcdTA0MUVcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXCIsICgpID0+IG9wZW5Ib3JzZU1lbnUocGxheWVyLCBoKSwgaWNvbk9mKFwiaHM6aG9yc2Vfc2Nyb2xsXCIpKSxcbiAgICBiYWNrRW50cnkoYmFjayksXG4gIF0pO1xufVxuXG5mdW5jdGlvbiBvcGVuU2Nyb2xsKHBsYXllcjogYW55LCB0YWI6IFwibWluZVwiIHwgXCJhbGxcIiwgcGFnZTogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGxpc3QgPSBzY3JvbGxMaXN0KHBsYXllciwgdGFiKTtcbiAgY29uc3QgdG90YWwgPSBsaXN0Lmxlbmd0aDtcbiAgY29uc3QgcGFnZXMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwodG90YWwgLyBTQ1JPTExfUEFHRSkpO1xuICBjb25zdCBwID0gTWF0aC5tYXgoMCwgTWF0aC5taW4ocGFnZXMgLSAxLCBwYWdlKSk7XG4gIGNvbnN0IHNsaWNlID0gbGlzdC5zbGljZShwICogU0NST0xMX1BBR0UsIHAgKiBTQ1JPTExfUEFHRSArIFNDUk9MTF9QQUdFKTtcbiAgY29uc3QgbWluZUNvdW50ID0gdGFiID09PSBcIm1pbmVcIiA/IHRvdGFsIDogc2Nyb2xsTGlzdChwbGF5ZXIsIFwibWluZVwiKS5sZW5ndGg7XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDNEXHUwNDNFOiBcdTAwQTdlJHt0b3RhbCA9PT0gMCA/IDAgOiBwICogU0NST0xMX1BBR0UgKyAxfVx1MjAxMyR7cCAqIFNDUk9MTF9QQUdFICsgc2xpY2UubGVuZ3RofSBcdTAwQTc3XHUwNDM4XHUwNDM3IFx1MDBBN2Uke3RvdGFsfWAgK1xuICAgIChwYWdlcyA+IDEgPyBgIFx1MDBBNzcoXHUwNDQxXHUwNDQyXHUwNDQwLiAke3AgKyAxfS8ke3BhZ2VzfSlgIDogXCJcIikgK1xuICAgIFwiXFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0NDEgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNFXHUwNDNDIFx1MDQzOCBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0M0VcdTA0M0MuXCI7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIGVudHJpZXMucHVzaChidXR0b24oYCR7dGFiID09PSBcIm1pbmVcIiA/IFwiXHUyNzEzIFwiIDogXCJcIn1cdUQ4M0RcdURDNjQgXHUwNDFDXHUwNDNFXHUwNDM4ICgke21pbmVDb3VudH0pYCwgKCkgPT4gb3BlblNjcm9sbChwbGF5ZXIsIFwibWluZVwiLCAwKSkpO1xuICBlbnRyaWVzLnB1c2goYnV0dG9uKGAke3RhYiA9PT0gXCJhbGxcIiA/IFwiXHUyNzEzIFwiIDogXCJcIn1cdUQ4M0NcdURGMEQgXHUwNDEyXHUwNDQxXHUwNDM1IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyAoJHtzY3JvbGxMaXN0KHBsYXllciwgXCJhbGxcIikubGVuZ3RofSlgLCAoKSA9PiBvcGVuU2Nyb2xsKHBsYXllciwgXCJhbGxcIiwgMCkpKTtcbiAgZW50cmllcy5wdXNoKHsga2luZDogXCJkaXZpZGVyXCIgfSk7XG4gIGlmIChzbGljZS5sZW5ndGggPT09IDApIHtcbiAgICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImxhYmVsXCIsIHRleHQ6IHRhYiA9PT0gXCJtaW5lXCIgPyBcIlx1MDBBNzdcdTA0MjMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIgOiBcIlx1MDBBNzdcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIgfSk7XG4gIH1cbiAgZm9yIChjb25zdCBoIG9mIHNsaWNlKSB7XG4gICAgbGV0IGQgPSAwO1xuICAgIHRyeSB7XG4gICAgICBkID0gZGlzdFRvKHBsYXllci5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBkID0gMDtcbiAgICB9XG4gICAgY29uc3Qgc3QgPSBzdGF0dXNPZihoKTtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oXG4gICAgICAgIGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MjAxNCAke1MuYnJlZWRMYWJlbChoKX0sICR7TWF0aC5yb3VuZChkKX0gXHUwNDNDJHtzdCA/IGAgXHUwMEI3ICR7c3R9YCA6IFwiXCJ9YCxcbiAgICAgICAgKCkgPT4gb3BlblNjcm9sbENhcmQocGxheWVyLCBoLCB0YWIsIHApLFxuICAgICAgKSxcbiAgICApO1xuICB9XG4gIGlmIChwYWdlcyA+IDEpIHtcbiAgICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImRpdmlkZXJcIiB9KTtcbiAgICBpZiAocCA+IDApIGVudHJpZXMucHVzaChidXR0b24oXCJcdTI1QzAgXHUwNDFGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDRCXHUwNDM0XHUwNDQzXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQzMFwiLCAoKSA9PiBvcGVuU2Nyb2xsKHBsYXllciwgdGFiLCBwIC0gMSkpKTtcbiAgICBpZiAocCArIDEgPCBwYWdlcykgZW50cmllcy5wdXNoKGJ1dHRvbihcIlx1MjVCNiBcdTA0MjFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0NDNcdTA0NEVcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDMwXCIsICgpID0+IG9wZW5TY3JvbGwocGxheWVyLCB0YWIsIHAgKyAxKSkpO1xuICB9XG4gIGVudHJpZXMucHVzaCh7IGtpbmQ6IFwiZGl2aWRlclwiIH0pO1xuICBlbnRyaWVzLnB1c2goYnV0dG9uKFwiXHUyNzE2IFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiLCAoKSA9PiB1bmRlZmluZWQpKTtcbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDREMgXHUwNDIxXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOVwiLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNob3dTY3JvbGwocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgb3BlblNjcm9sbChwbGF5ZXIsIFwibWluZVwiLCAwKTtcbn1cbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgQlJFRURTLCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgZ3JhbnQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7IGJhY2tFbnRyeSwgYnVpbGRGb3JtLCBidXR0b24sIGNvdW50SXRlbSwgZ2l2ZUl0ZW0sIGljb25PZiwgaXRlbVJ1LCB0YWtlSXRlbSB9IGZyb20gXCIuL3VpX2tpdFwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjdGl2ZVF1ZXN0IHtcbiAgaWQ6IHN0cmluZztcbiAgYnJlZWQ/OiBzdHJpbmc7XG4gIHByb2c6IG51bWJlcjtcbiAgZG9uZT86IGJvb2xlYW47XG4gIHRyPzogbnVtYmVyO1xuICB0ej86IG51bWJlcjtcbiAgdDA/OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBRdWVzdERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiAocTogQWN0aXZlUXVlc3QpID0+IHN0cmluZztcbiAgZGVzYzogKHE6IEFjdGl2ZVF1ZXN0KSA9PiBzdHJpbmc7XG4gIG5lZWQ6IG51bWJlcjtcbiAgZW1lcmFsZHM6IG51bWJlcjtcbiAgcmV3YXJkOiBbc3RyaW5nLCBudW1iZXJdW107XG59XG5cbmNvbnN0IE5PUk1BTF9CUkVFRFMgPSBbXG4gIFwiYXJhYmlhblwiLCBcImFraGFsX3Rla2VcIiwgXCJmcmllc2lhblwiLCBcInNoaXJlXCIsIFwiY2x5ZGVzZGFsZVwiLFxuICBcIm11c3RhbmdcIiwgXCJhcHBhbG9vc2FcIiwgXCJhbmRhbHVzaWFuXCIsIFwiaWNlbGFuZGljXCIsIFwiaGFmbGluZ2VyXCIsXG5dO1xuXG5jb25zdCBRVUVTVFM6IFF1ZXN0RGVmW10gPSBbXG4gIHtcbiAgICBpZDogXCJvYXRzXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDNEXHUwNDM1XHUwNDQxXHUwNDM4IDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDNFXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4IDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCAoXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDUxXHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDFcdTA0MzVcdTA0M0NcdTA0NEZcdTA0M0QgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwLCBcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0QikgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQzNVx1MDQ0MVx1MDQzOCBcdTA0MzVcdTA0MzNcdTA0M0UuXCIsXG4gICAgbmVlZDogMTYsXG4gICAgZW1lcmFsZHM6IDQsXG4gICAgcmV3YXJkOiBbW1wiaHM6c3VnYXJfY3ViZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJ6b21iaWVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0MzkgXHUwNDM3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4IFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRVwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDExXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0MzIgXHUwNDM3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LCBcdTA0M0FcdTA0MzBcdTA0MzRcdTA0MzBcdTA0MzJcdTA0NDBcdTA0MzAsIFx1MDQ0M1x1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Ri5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInJpZGVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzVcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIDQwMCBcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzJcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzOCBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0Mzg6IFx1MDQzRlx1MDQ0M1x1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0MzQgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXHUwNDNDIFx1MDQ0MVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDFcdTA0MzBcdTA0M0MuXCIsXG4gICAgbmVlZDogNDAwLFxuICAgIGVtZXJhbGRzOiA1LFxuICAgIHJld2FyZDogW1tcImhzOm9hdF9tYXNoXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInNlbGxfYnJlZWRcIixcbiAgICB0aXRsZTogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke2JyZWVkUnUocS5icmVlZCl9XHUwMEJCYCxcbiAgICBkZXNjOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzVcdTA0M0NcdTA0NDMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCIFx1MDBBQiR7YnJlZWRSdShxLmJyZWVkKX1cdTAwQkIuYCxcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA2LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsIDNdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcInNhdmVcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MjFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzggXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDM1XHUwNDUxIFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0M0VcdTA0MzNcdTA0MzguXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNSxcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcIm15dGhpY1wiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzOSBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDMwXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0MzVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzNcdTA0MzAsIFx1MDQzRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MVx1MDQzMCwgXHUwNDM4XHUwNDNEXHUwNDQ0XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0JcdTA0NDNcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ0XHUwNDMwXHUwNDNEXHUwNDQyXHUwNDNFXHUwNDNDXHUwNDMwLlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDEwLFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl0sIFtcImhzOm15dGhpY19ob3JuXCIsIDFdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcImZlZWQ1XCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5XCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzggNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDMyXHUwNDNBXHUwNDQzXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRGXHUwNDNDXHUwNDM4OiBcdTA0NEZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0UsIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QywgXHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQxLCBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDAsIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMC5cIixcbiAgICBuZWVkOiA1LFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOnN1Z2FyX2N1YmVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiY2FyYXZhblwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzBcdTA0M0QgXHUwNDM0XHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzOFwiLFxuICAgIGRlc2M6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4IFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQ0M1x1MDQ0RSBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0NDMgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRCBcdTA0M0EgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDM1IFggJHtNYXRoLnJvdW5kKHEudHIgPz8gMCl9LCBaICR7TWF0aC5yb3VuZChxLnR6ID8/IDApfS5gLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDgsXG4gICAgcmV3YXJkOiBbW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV0sIFtcImhzOm9hdF9tYXNoXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcImZvYWxcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDE2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBIFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDMzXHUwNDM1LiBcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0VcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM2XHUwNDM1LlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDYsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXV0sXG4gIH0sXG5dO1xuXG5mdW5jdGlvbiBzcGF3bkxvc3RGb2FsKHBsYXllcjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3Qgbm9ybWFsID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuICAgIGNvbnN0IGJyID0gbm9ybWFsW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIG5vcm1hbC5sZW5ndGgpXTtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMzIgKyBNYXRoLnJhbmRvbSgpICogMjA7XG4gICAgY29uc3QgbG9jID0gcGxheWVyLmxvY2F0aW9uO1xuICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKGxvYy54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeiA9IE1hdGguZmxvb3IobG9jLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICBsZXQgeSA9IE1hdGguZmxvb3IobG9jLnkpO1xuICAgIGNvbnN0IGRpbSA9IHBsYXllci5kaW1lbnNpb247XG4gICAgZm9yIChsZXQgZHkgPSAxMjsgZHkgPj0gLTEyOyBkeS0tKSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeCwgeTogTWF0aC5mbG9vcihsb2MueSkgKyBkeSwgeiB9KTtcbiAgICAgIGlmIChiICYmIGIuaXNTb2xpZCkge1xuICAgICAgICB5ID0gTWF0aC5mbG9vcihsb2MueSkgKyBkeSArIDE7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBmb2FsID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeDogeCArIDAuNSwgeSwgejogeiArIDAuNSB9KTtcbiAgICB0cnkge1xuICAgICAgZm9hbC50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZm9hbC5hZGRUYWcoXCJoc19sb3N0X2ZvYWxcIik7XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsLCBwbGF5ZXIuaWQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBmb2FsLm5hbWVUYWcgPSBcIlx1MDQxRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0FcIjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBjb25zdCBucyA9IHggPiBsb2MueCA/ICh6ID4gbG9jLnogPyBcIlx1MDQ0RVx1MDQzM1x1MDQzRS1cdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0FcIiA6IFwiXHUwNDQxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNFLVx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQVwiKSA6ICh6ID4gbG9jLnogPyBcIlx1MDQ0RVx1MDQzM1x1MDQzRS1cdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIiA6IFwiXHUwNDQxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNFLVx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiKTtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MTZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzMiAke01hdGgucm91bmQoZGlzdCl9IFx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0NSBcdTA0M0RcdTA0MzAgJHtuc30gKFggJHt4fSwgWiAke3p9KS5gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYnJlZWRSdShpZDogc3RyaW5nIHwgdW5kZWZpbmVkKTogc3RyaW5nIHtcbiAgaWYgKCFpZCkgcmV0dXJuIFwiP1wiO1xuICBjb25zdCBiID0gZ2V0QnJlZWQoaWQpO1xuICByZXR1cm4gYiA/IGIubmFtZS5ydSA6IGlkO1xufVxuXG5mdW5jdGlvbiBkZWZPZihpZDogc3RyaW5nKTogUXVlc3REZWYgfCB1bmRlZmluZWQge1xuICByZXR1cm4gUVVFU1RTLmZpbmQoKHEpID0+IHEuaWQgPT09IGlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFF1ZXN0KHBsYXllcjogYW55KTogQWN0aXZlUXVlc3QgfCB1bmRlZmluZWQge1xuICBjb25zdCByYXcgPSBwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5xdWVzdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIXJhdykgcmV0dXJuIHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBjb25zdCBxID0gSlNPTi5wYXJzZShyYXcpIGFzIEFjdGl2ZVF1ZXN0O1xuICAgIHJldHVybiBxICYmIHR5cGVvZiBxLmlkID09PSBcInN0cmluZ1wiID8gcSA6IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlUXVlc3QocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0IHwgdW5kZWZpbmVkKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksucXVlc3QsIHEgPyBKU09OLnN0cmluZ2lmeShxKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHFDb3VudChwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICByZXR1cm4gY291bnRJdGVtKHBsYXllciwgdHlwZUlkKTtcbn1cblxuZnVuY3Rpb24gcVRha2UocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIHJldHVybiB0YWtlSXRlbShwbGF5ZXIsIHR5cGVJZCwgY291bnQpO1xufVxuXG5mdW5jdGlvbiBxR2l2ZShwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgZ2l2ZUl0ZW0ocGxheWVyLCB0eXBlSWQsIGNvdW50KTtcbn1cblxuZnVuY3Rpb24gcHJvZ3Jlc3NPZihwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBudW1iZXIge1xuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIpIHJldHVybiBNYXRoLm1pbigxNiwgcUNvdW50KHBsYXllciwgXCJoczpvYXRzXCIpKTtcbiAgcmV0dXJuIE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEsIHEucHJvZyk7XG59XG5cbmZ1bmN0aW9uIGlzRG9uZShwbGF5ZXI6IGFueSwgcTogQWN0aXZlUXVlc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIHEuZG9uZSA9PT0gdHJ1ZSB8fCBwcm9ncmVzc09mKHBsYXllciwgcSkgPj0gKGRlZk9mKHEuaWQpPy5uZWVkID8/IDEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RFdmVudChwbGF5ZXI6IGFueSwga2luZDogc3RyaW5nLCBkYXRhPzogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHJldHVybjtcbiAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgY29uc3QgbWF0Y2ggPSBxLmlkID09PSBraW5kIHx8IChxLmlkID09PSBcImZlZWQ1XCIgJiYga2luZCA9PT0gXCJmZWVkXCIpO1xuICBpZiAobWF0Y2gpIHtcbiAgICBpZiAoa2luZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHtcbiAgICAgIGlmIChkYXRhICYmIHEuYnJlZWQgPT09IGRhdGEpIHtcbiAgICAgICAgcS5wcm9nID0gMTtcbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kID09PSBcImZlZWRcIikge1xuICAgICAgaWYgKCFxLmRvbmUpIHtcbiAgICAgICAgcS5wcm9nID0gTWF0aC5taW4oZGVmT2YocS5pZCk/Lm5lZWQgPz8gNSwgcS5wcm9nICsgMSk7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCAhPT0gXCJyaWRlXCIgJiYgIXEuZG9uZSkge1xuICAgICAgcS5wcm9nID0gMTtcbiAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgIH1cbiAgfVxuICBpZiAoY2hhbmdlZCkge1xuICAgIGNvbnN0IGRvbmUgPSBpc0RvbmUocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgcS5kb25lID0gdHJ1ZTtcbiAgICBzYXZlUXVlc3QocGxheWVyLCBxKTtcbiAgICBpZiAoZG9uZSkgbm90aWZ5RG9uZShwbGF5ZXIsIHEpO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5vdGlmeURvbmUocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MDUgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyIFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRDogJHtkID8gZC50aXRsZShxKSA6IHEuaWR9LiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDQzIWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja1F1ZXN0cygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGxldCBtb3VudGVkID0gZmFsc2U7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIikgYXMgYW55O1xuICAgICAgbW91bnRlZCA9ICEhKHIgJiYgci5lbnRpdHlSaWRpbmdPbik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtb3VudGVkID0gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHAubG9jYXRpb247XG4gICAgbGV0IGxhc3Q6IG51bWJlcltdIHwgdW5kZWZpbmVkO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBwLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFBvcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHJhdykgbGFzdCA9IHJhdy5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsYXN0ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBxID0gZ2V0UXVlc3QocCk7XG4gICAgaWYgKG1vdW50ZWQgJiYgbGFzdCAmJiBxICYmIHEuaWQgPT09IFwicmlkZVwiICYmICFxLmRvbmUpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKGxvYy54IC0gbGFzdFswXSkgKiogMiArIChsb2MueiAtIGxhc3RbMl0pICoqIDIpO1xuICAgICAgaWYgKGQgPiAwLjUgJiYgZCA8IDI1KSB7XG4gICAgICAgIHEucHJvZyA9IE1hdGgucm91bmQoKHEucHJvZyArIGQpICogMTApIC8gMTA7XG4gICAgICAgIGlmIChxLnByb2cgPj0gNDAwKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICB9XG4gICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG1vdW50ZWQgJiYgcSAmJiBxLmlkID09PSBcIm9hdHNcIiAmJiAhcS5kb25lKSB7XG4gICAgICAvLyBvYXRzIHByb2dyZXNzIGlzIGNvdW50ZWQgZnJvbSB0aGUgaW52ZW50b3J5IHdoZW4gbmVlZGVkXG4gICAgfVxuICAgIGlmIChtb3VudGVkICYmIHEgJiYgcS5pZCA9PT0gXCJjYXJhdmFuXCIgJiYgIXEuZG9uZSAmJiBxLnRyICE9PSB1bmRlZmluZWQgJiYgcS50eiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsb2MueCAtIHEudHIpICoqIDIgKyAobG9jLnogLSBxLnR6KSAqKiAyKTtcbiAgICAgIGlmIChkIDwgOCkge1xuICAgICAgICBsZXQgcHVsbDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGggPSAocC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueSk/LmVudGl0eVJpZGluZ09uO1xuICAgICAgICAgIHB1bGwgPSBoPy5nZXREeW5hbWljUHJvcGVydHkoUy5LLnB1bGwpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBwdWxsID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwdWxsKSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMlx1MDQ0QiBcdTA0M0RcdTA0MzAgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDM1ISBcdTA0MURcdTA0M0UgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHEgJiYgcS5pZCA9PT0gXCJmb2FsXCIgJiYgIXEuZG9uZSkge1xuICAgICAgbGV0IGZvYWw6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZvYWwgPSBwLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xvc3RfZm9hbFwiXSwgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IDkwIH0pXG4gICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwpID09PSBwLmlkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBmb2FsID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFmb2FsKSB7XG4gICAgICAgIGlmICghcS50MCB8fCBEYXRlLm5vdygpIC0gcS50MCA+IDMwMDAwKSB7XG4gICAgICAgICAgc3Bhd25Mb3N0Rm9hbChwKTtcbiAgICAgICAgICBxLnQwID0gRGF0ZS5ub3coKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZm9hbC5sb2NhdGlvbi54IC0gbG9jLng7XG4gICAgICAgIGNvbnN0IGR6ID0gZm9hbC5sb2NhdGlvbi56IC0gbG9jLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDM2KSB7XG4gICAgICAgICAgcS5kb25lID0gdHJ1ZTtcbiAgICAgICAgICBub3RpZnlEb25lKHAsIHEpO1xuICAgICAgICAgIHNhdmVRdWVzdChwLCBxKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RQb3MsIGAke2xvYy54fSwke2xvYy55fSwke2xvYy56fWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBxdWVzdFN1bW1hcnkocGxheWVyOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSByZXR1cm4gXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyOiBcdTAwQTdmXHUwNDNEXHUwNDM1XHUwNDQyIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMClcIjtcbiAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICBpZiAoIWQpIHJldHVybiBcIlwiO1xuICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICBjb25zdCBtYXJrID0gaXNEb25lKHBsYXllciwgcSkgPyBcIlx1MDBBN2FcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDNBIFx1MDQ0MVx1MDQzNFx1MDQzMFx1MDQ0N1x1MDQzNVwiIDogYFx1MDBBN2Uke01hdGguZmxvb3IocHJvZyl9LyR7ZC5uZWVkfWA7XG4gIHJldHVybiBgXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3ZiR7ZC50aXRsZShxKX0gXHUwMEE3Nygke21hcmt9XHUwMEE3NylgO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWNjZXB0UmFuZG9tUXVlc3QocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgbGV0IGxhc3QgPSBcIlwiO1xuICB0cnkge1xuICAgIGxhc3QgPSAocGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzdFF1ZXN0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiXCI7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSBcIlwiO1xuICB9XG4gIGNvbnN0IHBvb2wgPSBRVUVTVFMuZmlsdGVyKChxKSA9PiBxLmlkICE9PSBsYXN0KTtcbiAgY29uc3QgZCA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgY29uc3QgcTogQWN0aXZlUXVlc3QgPSB7IGlkOiBkLmlkLCBwcm9nOiAwIH07XG4gIGlmIChkLmlkID09PSBcInNlbGxfYnJlZWRcIikgcS5icmVlZCA9IE5PUk1BTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTk9STUFMX0JSRUVEUy5sZW5ndGgpXTtcbiAgaWYgKGQuaWQgPT09IFwiY2FyYXZhblwiKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDExMCArIE1hdGgucmFuZG9tKCkgKiA3MDtcbiAgICBxLnRyID0gTWF0aC5yb3VuZChwbGF5ZXIubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIHEudHogPSBNYXRoLnJvdW5kKHBsYXllci5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gIH1cbiAgaWYgKGQuaWQgPT09IFwiZm9hbFwiKSBxLnQwID0gRGF0ZS5ub3coKTtcbiAgc2F2ZVF1ZXN0KHBsYXllciwgcSk7XG4gIGlmIChkLmlkID09PSBcImZvYWxcIikgc3Bhd25Mb3N0Rm9hbChwbGF5ZXIpO1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCwgZC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogJHtkLnRpdGxlKHEpfWApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdHVybkluUXVlc3QocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzAuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCBkID0gZGVmT2YocS5pZCk7XG4gIGlmICghZCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIWlzRG9uZShwbGF5ZXIsIHEpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENEQyBcdTA0MTVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRTogJHtNYXRoLmZsb29yKHByb2dyZXNzT2YocGxheWVyLCBxKSl9LyR7ZC5uZWVkfWApO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAocS5pZCA9PT0gXCJvYXRzXCIgJiYgIXFUYWtlKHBsYXllciwgXCJoczpvYXRzXCIsIGQubmVlZCkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MDQzMiBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBxR2l2ZShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgZC5lbWVyYWxkcyk7XG4gIGZvciAoY29uc3QgW2lkLCBuXSBvZiBkLnJld2FyZCkgcUdpdmUocGxheWVyLCBpZCwgbik7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHVuZGVmaW5lZCk7XG4gIGlmIChxLmlkID09PSBcImZvYWxcIikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBmb2FsID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sb3N0X2ZvYWxcIl0sIGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiB9KVxuICAgICAgICAuZmluZCgoZTogYW55KSA9PiBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCkgPT09IHBsYXllci5pZCk7XG4gICAgICBpZiAoZm9hbCkge1xuICAgICAgICBmb2FsLnJlbW92ZVRhZyhcImhzX2xvc3RfZm9hbFwiKTtcbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwsIHVuZGVmaW5lZCk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgUy5zZXROdW0oZm9hbCwgUy5LLnRydXN0LCAyKTtcbiAgICAgICAgZm9hbC5uYW1lVGFnID0gXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0NTFcdTA0M0RcdTA0NEJcdTA0NDhcIjtcbiAgICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogZm9hbC5sb2NhdGlvbi54LCB5OiBmb2FsLmxvY2F0aW9uLnkgKyAxLCB6OiBmb2FsLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZ3JhbnQocGxheWVyLCBcImZvYWxfZm91bmRcIik7XG4gIH1cbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5sZXZlbHVwXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM2IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0M0QhIFx1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOC5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuUXVlc3RNZW51KHBsYXllcjogYW55LCBiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICBjb25zdCBhZ2FpbiA9ICgpID0+IG9wZW5RdWVzdE1lbnUocGxheWVyLCBiYWNrKTtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIGNvbnN0IHRhaWwgPSAoKSA9PiAoYmFjayA/IGJhY2tFbnRyeShiYWNrKSA6IGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSk7XG4gIGlmIChxKSB7XG4gICAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICAgIGlmIChkKSB7XG4gICAgICBjb25zdCBkb25lID0gaXNEb25lKHBsYXllciwgcSk7XG4gICAgICBjb25zdCBwcm9nID0gcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpO1xuICAgICAgY29uc3QgYm9keSA9XG4gICAgICAgIGBcdTAwQTdsJHtkLnRpdGxlKHEpfVxcblx1MDBBN3JcdTAwQTc3JHtkLmRlc2MocSl9XFxuXFxuYCArXG4gICAgICAgIGBcdTAwQTc3XHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQxOiAke2RvbmUgPyBcIlx1MDBBN2FcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0VcIiA6IGBcdTAwQTdlJHtNYXRoLmZsb29yKHByb2cpfS8ke2QubmVlZH1gfSAgJHtTLmJhcihNYXRoLm1pbihwcm9nLCBkLm5lZWQpLCBkLm5lZWQsIDEwKX1cXG5gICtcbiAgICAgICAgYFx1MDBBNzdcdTA0MURcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6IFx1MDBBN2Eke2QuZW1lcmFsZHN9IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlx1MDBBNzdgICtcbiAgICAgICAgKGQucmV3YXJkLmxlbmd0aCA+IDAgPyBcIiBcdTA0MzggXCIgKyBkLnJld2FyZC5tYXAoKFtpZCwgbl0pID0+IGAke2l0ZW1SdShpZCl9IHgke259YCkuam9pbihcIiwgXCIpIDogXCJcIik7XG4gICAgICBlbnRyaWVzLnB1c2goXG4gICAgICAgIGJ1dHRvbihcbiAgICAgICAgICBkb25lID8gXCJcdTI3MDUgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiIDogXCJcdTIzRjMgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgIHR1cm5JblF1ZXN0KHBsYXllcik7XG4gICAgICAgICAgICBhZ2FpbigpO1xuICAgICAgICAgIH0sXG4gICAgICAgICAgZG9uZSA/IGljb25PZihcIm1pbmVjcmFmdDplbWVyYWxkXCIpIDogdW5kZWZpbmVkLFxuICAgICAgICApLFxuICAgICAgKTtcbiAgICAgIGVudHJpZXMucHVzaChcbiAgICAgICAgYnV0dG9uKFwiXHUyMUE5IFx1MDQxRVx1MDQ0Mlx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQ0Q1x1MDQ0MVx1MDQ0RiBcdTA0M0VcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDMwXCIsICgpID0+IHtcbiAgICAgICAgICBzYXZlUXVlc3QocGxheWVyLCB1bmRlZmluZWQpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0M0VcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NTFcdTA0M0QuXCIpO1xuICAgICAgICAgIGFnYWluKCk7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIGVudHJpZXMucHVzaCh0YWlsKCkpO1xuICAgICAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiLCBib2R5LCBlbnRyaWVzKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cbiAgZW50cmllcy5wdXNoKFxuICAgIGJ1dHRvbihcbiAgICAgIFwiXHVEODNEXHVEQ0RDIFx1MDQxMlx1MDQzN1x1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXCIsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICAgaWNvbk9mKFwiaHM6Y29udHJhY3RfYm9va1wiKSxcbiAgICApLFxuICApO1xuICBlbnRyaWVzLnB1c2godGFpbCgpKTtcbiAgYnVpbGRGb3JtKFxuICAgIHBsYXllcixcbiAgICBcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NEIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDM4XCIsXG4gICAgXCJcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUyMDE0IFx1MDQzRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMDogXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIixcbiAgICBlbnRyaWVzLFxuICApO1xufVxuIiwgImltcG9ydCB7IHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBBY3Rpb25Gb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0IHsgbG9nRXJyb3IgfSBmcm9tIFwiLi9kaWFnXCI7XG5cbi8vIHYxLjkgc2hhcmVkIFVJIGtpdDogc2FmZSBpdGVtIGhlbHBlcnMgKG92ZXJmbG93IGRyb3BzIG9uIHRoZSBncm91bmQpLFxuLy8gYWN0aW9uIGxpc3RzIGluc3RlYWQgb2YgZnJhZ2lsZSBidXR0b24gaW5kaWNlcyBhbmQgYnVzeS1mb3JtIHJldHJ5LlxuXG5leHBvcnQgY29uc3QgSVRFTV9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiOiBcIlx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzOFwiLFxuICBcIm1pbmVjcmFmdDpjb2JibGVzdG9uZVwiOiBcIlx1MDQxMVx1MDQ0M1x1MDQzQlx1MDQ0Qlx1MDQzNlx1MDQzRFx1MDQzOFx1MDQzQVwiLFxuICBcIm1pbmVjcmFmdDphcHBsZVwiOiBcIlx1MDQyRlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVwiLFxuICBcIm1pbmVjcmFmdDpicmVhZFwiOiBcIlx1MDQyNVx1MDQzQlx1MDQzNVx1MDQzMVwiLFxuICBcIm1pbmVjcmFmdDp3aGVhdFwiOiBcIlx1MDQxRlx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQzMFwiLFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogXCJcdTA0MjFcdTA0M0RcdTA0M0VcdTA0M0YgXHUwNDQxXHUwNDM1XHUwNDNEXHUwNDMwXCIsXG4gIFwibWluZWNyYWZ0OmVtZXJhbGRcIjogXCJcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcIixcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IFwiXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM1IFx1MDQ0Rlx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVwiLFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IFwiXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogXCJcdTA0MUNcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJtaW5lY3JhZnQ6c3VnYXJcIjogXCJcdTA0MjFcdTA0MzBcdTA0NDVcdTA0MzBcdTA0NDBcIixcbiAgXCJtaW5lY3JhZnQ6bGVhdGhlclwiOiBcIlx1MDQxQVx1MDQzRVx1MDQzNlx1MDQzMFwiLFxuICBcIm1pbmVjcmFmdDpzYWRkbGVcIjogXCJcdTA0MjFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJoczpvYXRzXCI6IFwiXHUwNDFFXHUwNDMyXHUwNDUxXHUwNDQxXCIsXG4gIFwiaHM6b2F0X3NlZWRzXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMFwiLFxuICBcImhzOm9hdF9zaGVhZlwiOiBcIlx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0M0ZcIixcbiAgXCJoczpvYXRfbWFzaFwiOiBcIlx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzBcIixcbiAgXCJoczpjbG92ZXJcIjogXCJcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcIixcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogXCJcdTA0MjFcdTA0M0JcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwiaHM6c3VnYXJfY3ViZVwiOiBcIlx1MDQyMVx1MDQzMFx1MDQ0NVx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0NDNcdTA0MzFcdTA0MzhcdTA0M0FcIixcbiAgXCJoczpyeWVcIjogXCJcdTA0MjBcdTA0M0VcdTA0MzZcdTA0NENcIixcbiAgXCJoczpiYXJsZXlcIjogXCJcdTA0MkZcdTA0NDdcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NENcIixcbiAgXCJoczpzdW5mbG93ZXJcIjogXCJcdTA0MUZcdTA0M0VcdTA0MzRcdTA0NDFcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NDNcdTA0NDVcIixcbiAgXCJoczpyeWVfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM2XHUwNDM4XCIsXG4gIFwiaHM6YmFybGV5X3NlZWRzXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0Rlx1MDQ0N1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0RlwiLFxuICBcImhzOnN1bmZsb3dlcl9zZWVkc1wiOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0NDFcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NDNcdTA0NDVcdTA0MzBcIixcbiAgXCJoczpncmFpbl9taXhcIjogXCJcdTA0MTdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwXCIsXG4gIFwiaHM6aGVyYl9idW5kbGVcIjogXCJcdTA0MUZcdTA0NDNcdTA0NDdcdTA0M0VcdTA0M0EgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyXCIsXG4gIFwiaHM6d2hpcFwiOiBcIlx1MDQyNVx1MDQzQlx1MDQ0Qlx1MDQ0MVx1MDQ0MlwiLFxuICBcImhzOmxhc3NvXCI6IFwiXHUwNDFCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFXCIsXG4gIFwiaHM6bXl0aGljX2hvcm5cIjogXCJcdTA0MUNcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDQwXHUwNDNFXHUwNDMzXCIsXG4gIFwiaHM6aG9yc2Vfc2Nyb2xsXCI6IFwiXHUwNDIxXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOVwiLFxuICBcImhzOmNvbnRyYWN0X2Jvb2tcIjogXCJcdTA0MUFcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzAgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDMyXCIsXG4gIFwiaHM6bmFtZV9ib29rXCI6IFwiXHUwNDFBXHUwNDNEXHUwNDM4XHUwNDMzXHUwNDMwIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQzQVwiLFxuICBcImhzOnNhZGRsZV9sYW1wXCI6IFwiXHUwNDI0XHUwNDNFXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJoczpzYWRkbGVfcmFjZVwiOiBcIlx1MDQyMVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJoczpzYWRkbGVfYmF0dGxlXCI6IFwiXHUwNDExXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRVwiLFxuICBcImhzOnNhZGRsZV9wYWNrXCI6IFwiXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRVwiLFxuICBcImhzOnNhZGRsZV9yb3lhbFwiOiBcIlx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJoczpjb3BwZXJfaG9yc2VzaG9lXCI6IFwiXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFwiLFxuICBcImhzOmlyb25faG9yc2VzaG9lXCI6IFwiXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFwiLFxuICBcImhzOmdvbGRfaG9yc2VzaG9lXCI6IFwiXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFwiLFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IFwiXHUwNDEwXHUwNDNCXHUwNDNDXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFwiLFxuICBcImhzOm5ldGhlcml0ZV9ob3JzZXNob2VcIjogXCJcdTA0MURcdTA0MzVcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXCIsXG4gIFwiaHM6d2ludGVyX2hvcnNlc2hvZVwiOiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcIixcbiAgXCJoczpsaWdodF9ob3JzZXNob2VcIjogXCJcdTA0MUJcdTA0NTFcdTA0MzNcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXCIsXG4gIFwiaHM6Y29wcGVyX2hvcnNlX2FybW9yXCI6IFwiXHUwNDFDXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEZcIixcbiAgXCJoczplbWVyYWxkX2hvcnNlX2FybW9yXCI6IFwiXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEZcIixcbiAgXCJoczpuZXRoZXJpdGVfaG9yc2VfYXJtb3JcIjogXCJcdTA0MURcdTA0MzVcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RlwiLFxuICBcImhzOmNhcnRcIjogXCJcdTA0MTNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwXCIsXG4gIFwiaHM6Y2FycmlhZ2VcIjogXCJcdTA0MUZcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDM1XHUwNDQyXHUwNDMwXCIsXG4gIFwiaHM6cGxvd1wiOiBcIlx1MDQxRlx1MDQzQlx1MDQ0M1x1MDQzM1wiLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGl0ZW1SdSh0eXBlSWQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmIChJVEVNX1JVW3R5cGVJZF0pIHJldHVybiBJVEVNX1JVW3R5cGVJZF07XG4gIGlmICh0eXBlSWQuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSByZXR1cm4gXCJcdTA0MTJcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0ZcIjtcbiAgcmV0dXJuIHR5cGVJZC5yZXBsYWNlKFwibWluZWNyYWZ0OlwiLCBcIlwiKS5yZXBsYWNlKFwiaHM6XCIsIFwiXCIpO1xufVxuXG4vLyBSZXNvdXJjZS1wYWNrIGljb24gcGF0aCBmb3IgYSBrbm93biBpdGVtICh1bmRlZmluZWQgd2hlbiB0aGVyZSBpcyBubyBpY29uKS5cbmNvbnN0IElDT05fSURTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBcImhzOm9hdHNcIjogXCJoc19vYXRzXCIsXG4gIFwiaHM6b2F0X3NlZWRzXCI6IFwiaHNfb2F0X3NlZWRzXCIsXG4gIFwiaHM6b2F0X3NoZWFmXCI6IFwiaHNfb2F0X3NoZWFmXCIsXG4gIFwiaHM6b2F0X21hc2hcIjogXCJoc19vYXRfbWFzaFwiLFxuICBcImhzOmNsb3ZlclwiOiBcImhzX2Nsb3ZlclwiLFxuICBcImhzOnN3ZWV0X2NhcnJvdFwiOiBcImhzX3N3ZWV0X2NhcnJvdFwiLFxuICBcImhzOnN1Z2FyX2N1YmVcIjogXCJoc19zdWdhcl9jdWJlXCIsXG4gIFwiaHM6cnllXCI6IFwiaHNfcnllXCIsXG4gIFwiaHM6cnllX3NlZWRzXCI6IFwiaHNfcnllX3NlZWRzXCIsXG4gIFwiaHM6YmFybGV5XCI6IFwiaHNfYmFybGV5XCIsXG4gIFwiaHM6YmFybGV5X3NlZWRzXCI6IFwiaHNfYmFybGV5X3NlZWRzXCIsXG4gIFwiaHM6c3VuZmxvd2VyXCI6IFwiaHNfc3VuZmxvd2VyXCIsXG4gIFwiaHM6c3VuZmxvd2VyX3NlZWRzXCI6IFwiaHNfc3VuZmxvd2VyX3NlZWRzXCIsXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IFwiaHNfZ3JhaW5fbWl4XCIsXG4gIFwiaHM6aGVyYl9idW5kbGVcIjogXCJoc19oZXJiX2J1bmRsZVwiLFxuICBcImhzOndoaXBcIjogXCJoc193aGlwXCIsXG4gIFwiaHM6bGFzc29cIjogXCJoc19sYXNzb1wiLFxuICBcImhzOm15dGhpY19ob3JuXCI6IFwiaHNfbXl0aGljX2hvcm5cIixcbiAgXCJoczpob3JzZV9zY3JvbGxcIjogXCJoc19ob3JzZV9zY3JvbGxcIixcbiAgXCJoczpjb250cmFjdF9ib29rXCI6IFwiaHNfY29udHJhY3RfYm9va1wiLFxuICBcImhzOm5hbWVfYm9va1wiOiBcImhzX25hbWVfYm9va1wiLFxuICBcImhzOnNhZGRsZV9sYW1wXCI6IFwiaHNfc2FkZGxlX2xhbXBcIixcbiAgXCJoczpzYWRkbGVfcmFjZVwiOiBcImhzX3NhZGRsZV9yYWNlXCIsXG4gIFwiaHM6c2FkZGxlX2JhdHRsZVwiOiBcImhzX3NhZGRsZV9iYXR0bGVcIixcbiAgXCJoczpzYWRkbGVfcGFja1wiOiBcImhzX3NhZGRsZV9wYWNrXCIsXG4gIFwiaHM6c2FkZGxlX3JveWFsXCI6IFwiaHNfc2FkZGxlX3JveWFsXCIsXG4gIFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiOiBcImhzX2NvcHBlcl9ob3JzZXNob2VcIixcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiBcImhzX2lyb25faG9yc2VzaG9lXCIsXG4gIFwiaHM6Z29sZF9ob3JzZXNob2VcIjogXCJoc19nb2xkX2hvcnNlc2hvZVwiLFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IFwiaHNfZGlhbW9uZF9ob3JzZXNob2VcIixcbiAgXCJoczpuZXRoZXJpdGVfaG9yc2VzaG9lXCI6IFwiaHNfbmV0aGVyaXRlX2hvcnNlc2hvZVwiLFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogXCJoc193aW50ZXJfaG9yc2VzaG9lXCIsXG4gIFwiaHM6bGlnaHRfaG9yc2VzaG9lXCI6IFwiaHNfbGlnaHRfaG9yc2VzaG9lXCIsXG4gIFwiaHM6Y29wcGVyX2hvcnNlX2FybW9yXCI6IFwiaHNfY29wcGVyX2hvcnNlX2FybW9yXCIsXG4gIFwiaHM6ZW1lcmFsZF9ob3JzZV9hcm1vclwiOiBcImhzX2VtZXJhbGRfaG9yc2VfYXJtb3JcIixcbiAgXCJoczpuZXRoZXJpdGVfaG9yc2VfYXJtb3JcIjogXCJoc19uZXRoZXJpdGVfaG9yc2VfYXJtb3JcIixcbiAgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiOiBcImVtZXJhbGRcIixcbiAgXCJtaW5lY3JhZnQ6YXBwbGVcIjogXCJhcHBsZVwiLFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIjogXCJnb2xkZW5fYXBwbGVcIixcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiOiBcImdvbGRlbl9jYXJyb3RcIixcbiAgXCJtaW5lY3JhZnQ6Y2Fycm90XCI6IFwiY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IFwiYnJlYWRcIixcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogXCJ3aGVhdFwiLFxuICBcIm1pbmVjcmFmdDpsZWF0aGVyXCI6IFwibGVhdGhlclwiLFxuICBcIm1pbmVjcmFmdDpzYWRkbGVcIjogXCJzYWRkbGVcIixcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBpY29uT2YodHlwZUlkOiBzdHJpbmcpOiBzdHJpbmcgfCB1bmRlZmluZWQge1xuICBjb25zdCBpZCA9IElDT05fSURTW3R5cGVJZF07XG4gIHJldHVybiBpZCA/IGB0ZXh0dXJlcy9pdGVtcy8ke2lkfWAgOiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb250YWluZXJPZihwbGF5ZXI6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvdW50SXRlbShwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocGxheWVyKTtcbiAgaWYgKCFjKSByZXR1cm4gMDtcbiAgbGV0IG4gPSAwO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0ICYmIGl0LnR5cGVJZCA9PT0gdHlwZUlkKSBuICs9IGl0LmFtb3VudDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRha2VJdGVtKHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICBpZiAoY291bnRJdGVtKHBsYXllciwgdHlwZUlkKSA8IGNvdW50KSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGMgPSBjb250YWluZXJPZihwbGF5ZXIpO1xuICBpZiAoIWMpIHJldHVybiBmYWxzZTtcbiAgbGV0IGxlZnQgPSBjb3VudDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemUgJiYgbGVmdCA+IDA7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmICghaXQgfHwgaXQudHlwZUlkICE9PSB0eXBlSWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgfVxuICAgICAgbGVmdCAtPSB0YWtlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiBsZWZ0ID09PSAwO1xufVxuXG4vLyB2MS45OiBpZiB0aGUgaW52ZW50b3J5IGlzIGZ1bGwsIHRoZSBsZWZ0b3ZlciBpcyBkcm9wcGVkIGF0IHRoZSBwbGF5ZXInc1xuLy8gZmVldCBpbnN0ZWFkIG9mIGRpc2FwcGVhcmluZy5cbmV4cG9ydCBmdW5jdGlvbiBnaXZlSXRlbU9yRHJvcChwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBpZiAoY291bnQgPD0gMCkgcmV0dXJuO1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocGxheWVyKTtcbiAgbGV0IGxlZnRvdmVyOiBhbnkgPSB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgaWYgKGMpIGxlZnRvdmVyID0gYy5hZGRJdGVtKG5ldyBJdGVtU3RhY2sodHlwZUlkLCBjb3VudCkpO1xuICAgIGVsc2UgbGVmdG92ZXIgPSBuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpO1xuICB9IGNhdGNoIHtcbiAgICBsZWZ0b3ZlciA9IHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBsZWZ0ID0gdHlwZW9mIGxlZnRvdmVyPy5hbW91bnQgPT09IFwibnVtYmVyXCIgPyBsZWZ0b3Zlci5hbW91bnQgOiAwO1xuICBpZiAobGVmdCA+IDApIHtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3bkl0ZW0obmV3IEl0ZW1TdGFjayhsZWZ0b3Zlci50eXBlSWQgPz8gdHlwZUlkLCBsZWZ0KSwgcGxheWVyLmxvY2F0aW9uKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKFwiXHVEODNDXHVERjkyIFx1MDQxOFx1MDQzRFx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0QgXHUyMDE0IFx1MDQzQlx1MDQzOFx1MDQ0OFx1MDQzRFx1MDQzNVx1MDQzNSBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0NDBcdTA0M0VcdTA0NDhcdTA0MzVcdTA0M0RcdTA0M0UgXHUwNDNEXHUwNDMwIFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQ0RS5cIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQgPSAxKTogdm9pZCB7XG4gIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgdHlwZUlkLCBjb3VudCk7XG59XG5cbi8vIC0tLS0gRm9ybXMgd2l0aCBhY3Rpb24gbGlzdHMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCB0eXBlIFVpRW50cnkgPVxuICB8IHsga2luZDogXCJidXR0b25cIjsgbGFiZWw6IHN0cmluZzsgaWNvbj86IHN0cmluZzsgcnVuOiAoKSA9PiB2b2lkIH1cbiAgfCB7IGtpbmQ6IFwibGFiZWxcIjsgdGV4dDogc3RyaW5nIH1cbiAgfCB7IGtpbmQ6IFwiaGVhZGVyXCI7IHRleHQ6IHN0cmluZyB9XG4gIHwgeyBraW5kOiBcImRpdmlkZXJcIiB9O1xuXG5leHBvcnQgZnVuY3Rpb24gYnV0dG9uKGxhYmVsOiBzdHJpbmcsIHJ1bjogKCkgPT4gdm9pZCwgaWNvbj86IHN0cmluZyk6IFVpRW50cnkge1xuICByZXR1cm4geyBraW5kOiBcImJ1dHRvblwiLCBsYWJlbCwgcnVuLCBpY29uIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWNrRW50cnkocnVuOiAoKSA9PiB2b2lkKTogVWlFbnRyeSB7XG4gIHJldHVybiB7IGtpbmQ6IFwiYnV0dG9uXCIsIGxhYmVsOiBcIlx1MjE5MCBcdTA0MURcdTA0MzBcdTA0MzdcdTA0MzBcdTA0MzRcIiwgcnVuIH07XG59XG5cbi8vIFNob3dzIGEgZm9ybSBhbmQgcnVucyB0aGUgbWF0Y2hpbmcgYnV0dG9uIGZyb20gdGhlIGxpc3QgKG5vIGhhcmQtY29kZWRcbi8vIHNlbCA9PT0gTikuIEJ1c3kgZm9ybXMgcmV0cnkgYSBmZXcgdGltZXMsIGFsbCBlcnJvcnMgYXJlIGNhdWdodC5cbmV4cG9ydCBmdW5jdGlvbiBzaG93Rm9ybShwbGF5ZXI6IGFueSwgZm9ybTogYW55LCBvblNlbGVjdDogKHNlbDogbnVtYmVyKSA9PiB2b2lkKTogdm9pZCB7XG4gIGxldCBhdHRlbXB0cyA9IDA7XG4gIGNvbnN0IG9wZW4gPSAoKSA9PiB7XG4gICAgbGV0IHByOiBhbnk7XG4gICAgdHJ5IHtcbiAgICAgIHByID0gZm9ybS5zaG93KHBsYXllcik7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgbG9nRXJyb3IoXCJzaG93Rm9ybVwiLCBlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFwciB8fCB0eXBlb2YgcHIudGhlbiAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG4gICAgcHIudGhlbigocmVzOiBhbnkpID0+IHtcbiAgICAgIGlmICghcmVzIHx8IHJlcy5jYW5jZWxlZCkgcmV0dXJuO1xuICAgICAgY29uc3Qgc2VsID0gcmVzLnNlbGVjdGlvbjtcbiAgICAgIGlmICh0eXBlb2Ygc2VsICE9PSBcIm51bWJlclwiKSByZXR1cm47XG4gICAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBvblNlbGVjdChzZWwpO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgbG9nRXJyb3IoXCJmb3JtQWN0aW9uXCIsIGUpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KS5jYXRjaCgoZXJyOiBhbnkpID0+IHtcbiAgICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcoZXJyPy5uYW1lID8/IGVyciA/PyBcIlwiKTtcbiAgICAgIGlmIChuYW1lLmluY2x1ZGVzKFwiVXNlckJ1c3lcIikgJiYgYXR0ZW1wdHMgPCA4KSB7XG4gICAgICAgIGF0dGVtcHRzKys7XG4gICAgICAgIHN5c3RlbS5ydW5UaW1lb3V0KG9wZW4sIDEwKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfTtcbiAgb3BlbigpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRGb3JtKHBsYXllcjogYW55LCB0aXRsZTogc3RyaW5nLCBib2R5OiBzdHJpbmcsIGVudHJpZXM6IFVpRW50cnlbXSk6IHZvaWQge1xuICBjb25zdCBmb3JtID0gbmV3IEFjdGlvbkZvcm1EYXRhKCkudGl0bGUodGl0bGUpO1xuICBpZiAoYm9keSAmJiBib2R5Lmxlbmd0aCA+IDApIGZvcm0uYm9keShib2R5KTtcbiAgY29uc3QgYnV0dG9uczogQXJyYXk8eyBsYWJlbDogc3RyaW5nOyBydW46ICgpID0+IHZvaWQgfT4gPSBbXTtcbiAgZm9yIChjb25zdCBlIG9mIGVudHJpZXMpIHtcbiAgICBpZiAoZS5raW5kID09PSBcImJ1dHRvblwiKSB7XG4gICAgICBidXR0b25zLnB1c2goZSk7XG4gICAgICBpZiAoZS5pY29uKSBmb3JtLmJ1dHRvbihlLmxhYmVsLCBlLmljb24pO1xuICAgICAgZWxzZSBmb3JtLmJ1dHRvbihlLmxhYmVsKTtcbiAgICB9IGVsc2UgaWYgKGUua2luZCA9PT0gXCJsYWJlbFwiKSB7XG4gICAgICB0cnkge1xuICAgICAgICBmb3JtLmxhYmVsKGUudGV4dCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgZm9ybS5ib2R5KGBcXG4ke2UudGV4dH1gKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGUua2luZCA9PT0gXCJoZWFkZXJcIikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZm9ybS5oZWFkZXIoZS50ZXh0KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBmb3JtLmJvZHkoYFxcblx1MDBBN2wke2UudGV4dH1gKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZm9ybS5kaXZpZGVyKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG4gIHNob3dGb3JtKHBsYXllciwgZm9ybSwgKHNlbCkgPT4ge1xuICAgIGNvbnN0IGIgPSBidXR0b25zW3NlbF07XG4gICAgaWYgKGIpIGIucnVuKCk7XG4gIH0pO1xufVxuXG4vLyAtLS0tIERpcmVjdGlvbiBoZWxwZXJzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgZnVuY3Rpb24gZGlzdFRvKGE6IGFueSwgYjogYW55KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguc3FydCgoYS54IC0gYi54KSAqKiAyICsgKGEueSAtIGIueSkgKiogMiArIChhLnogLSBiLnopICoqIDIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGlyZWN0aW9uV29yZChmcm9tOiBhbnksIHRvOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBkeCA9IHRvLnggLSBmcm9tLng7XG4gIGNvbnN0IGR6ID0gdG8ueiAtIGZyb20uejtcbiAgY29uc3QgYW5nID0gKE1hdGguYXRhbjIoZHgsIC1keikgKiAxODApIC8gTWF0aC5QSTtcbiAgY29uc3QgaWR4ID0gTWF0aC5yb3VuZCgoKGFuZyArIDM2MCkgJSAzNjApIC8gNDUpICUgODtcbiAgcmV0dXJuIFtcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFwiLCBcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRS1cdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0FcIiwgXCJcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0FcIiwgXCJcdTA0NEVcdTA0MzNcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIsIFwiXHUwNDRFXHUwNDMzXCIsIFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiLCBcIlx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQzNFwiLCBcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRS1cdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIl1baWR4XTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRpcmVjdGlvbkFycm93KGZyb206IGFueSwgdG86IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IGR4ID0gdG8ueCAtIGZyb20ueDtcbiAgY29uc3QgZHogPSB0by56IC0gZnJvbS56O1xuICBjb25zdCBhbmcgPSAoTWF0aC5hdGFuMihkeCwgLWR6KSAqIDE4MCkgLyBNYXRoLlBJO1xuICBjb25zdCBpZHggPSBNYXRoLnJvdW5kKCgoYW5nICsgMzYwKSAlIDM2MCkgLyA0NSkgJSA4O1xuICByZXR1cm4gW1wiXHUyMTkxXCIsIFwiXHUyMTk3XCIsIFwiXHUyMTkyXCIsIFwiXHUyMTk4XCIsIFwiXHUyMTkzXCIsIFwiXHUyMTk5XCIsIFwiXHUyMTkwXCIsIFwiXHUyMTk2XCJdW2lkeF07XG59XG4iLCAiaW1wb3J0IHsgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcblxuLy8gRGlhZ25vc3RpY3M6IGV2ZXJ5IGNhdWdodCBlcnJvciBpcyBjb3VudGVkIGFuZCB3cml0dGVuIHRvIHRoZSBjb250ZW50IGxvZy5cbi8vIFRoZSBsYXN0IGVycm9ycyBjYW4gYmUgc2hvd24gdG8gYSBwbGF5ZXIgd2l0aCAvc2NyaXB0ZXZlbnQgaHM6ZGlhZy5cblxuY29uc3QgTUFYX1JFQ0VOVCA9IDQwO1xuY29uc3QgcmVjZW50OiBzdHJpbmdbXSA9IFtdO1xuY29uc3QgY291bnRzID0gbmV3IE1hcDxzdHJpbmcsIHsgbjogbnVtYmVyOyBsYXN0OiBudW1iZXIgfT4oKTtcbmxldCB0b3RhbCA9IDA7XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2dFcnJvcihjb250ZXh0OiBzdHJpbmcsIGVycjogdW5rbm93bik6IHZvaWQge1xuICB0b3RhbCsrO1xuICBsZXQgbXNnOiBzdHJpbmc7XG4gIGlmIChlcnIgaW5zdGFuY2VvZiBFcnJvcikgbXNnID0gYCR7ZXJyLm5hbWV9OiAke2Vyci5tZXNzYWdlfWA7XG4gIGVsc2Uge1xuICAgIHRyeSB7XG4gICAgICBtc2cgPSB0eXBlb2YgZXJyID09PSBcInN0cmluZ1wiID8gZXJyIDogSlNPTi5zdHJpbmdpZnkoZXJyKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIG1zZyA9IFN0cmluZyhlcnIpO1xuICAgIH1cbiAgfVxuICBpZiAoIW1zZykgbXNnID0gXCJ1bmtub3duIGVycm9yXCI7XG4gIGNvbnN0IGtleSA9IGAke2NvbnRleHR9fCR7bXNnfWA7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IHJlYyA9IGNvdW50cy5nZXQoa2V5KSA/PyB7IG46IDAsIGxhc3Q6IDAgfTtcbiAgcmVjLm4rKztcbiAgY291bnRzLnNldChrZXksIHJlYyk7XG4gIC8vIExvZyB0aGUgZmlyc3QgMyBoaXRzIGFuZCB0aGVuIGF0IG1vc3Qgb25lIGV2ZXJ5IDMwIHNlY29uZHMgcGVyIHVuaXF1ZSBlcnJvci5cbiAgaWYgKHJlYy5uIDw9IDMgfHwgbm93IC0gcmVjLmxhc3QgPiAzMDAwMCkge1xuICAgIHJlYy5sYXN0ID0gbm93O1xuICAgIGNvbnN0IGxpbmUgPSBgWyR7bmV3IERhdGUobm93KS50b0lTT1N0cmluZygpfV0gJHtjb250ZXh0fTogJHttc2d9YDtcbiAgICByZWNlbnQucHVzaChsaW5lKTtcbiAgICBpZiAocmVjZW50Lmxlbmd0aCA+IE1BWF9SRUNFTlQpIHJlY2VudC5zaGlmdCgpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBjID0gKGdsb2JhbFRoaXMgYXMgYW55KS5jb25zb2xlO1xuICAgICAgaWYgKGMgJiYgdHlwZW9mIGMud2FybiA9PT0gXCJmdW5jdGlvblwiKSBjLndhcm4oYFtoczpkaWFnXSAke2xpbmV9YCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBjb25zb2xlIGlzIG5vdCBhdmFpbGFibGUgb24gc29tZSBob3N0c1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZXJyb3JUb3RhbCgpOiBudW1iZXIge1xuICByZXR1cm4gdG90YWw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNlbnRFcnJvcnMobGltaXQgPSAxMCk6IHN0cmluZ1tdIHtcbiAgcmV0dXJuIHJlY2VudC5zbGljZSgtbGltaXQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2VuZERpYWcocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaW5lcyA9IHJlY2VudEVycm9ycygxMCk7XG4gICAgaWYgKGxpbmVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgcGxheWVyLnNlbmRNZXNzYWdlKGBcdTAwQTdhW2hzOmRpYWddIFx1MDBBN3JcdTA0MUVcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0VcdTA0M0EgXHUwNDNEXHUwNDM1XHUwNDQyLiBcdTA0MTJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQ1XHUwNDMyXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDNFOiAke3RvdGFsfS5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcGxheWVyLnNlbmRNZXNzYWdlKGBcdTAwQTc2W2hzOmRpYWddIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IChcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQ1XHUwNDMyXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDNFOiAke3RvdGFsfSk6XFxuXHUwMEE3NyR7bGluZXMuam9pbihcIlxcblx1MDBBNzdcIil9YCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcInNlbmREaWFnXCIsIGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYWZlSGFuZGxlcjxFPihjb250ZXh0OiBzdHJpbmcsIGhhbmRsZXI6IChldjogRSkgPT4gdm9pZCk6IChldjogRSkgPT4gdm9pZCB7XG4gIHJldHVybiAoZXY6IEUpID0+IHtcbiAgICB0cnkge1xuICAgICAgaGFuZGxlcihldik7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgbG9nRXJyb3IoY29udGV4dCwgZSk7XG4gICAgfVxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FmZVRpY2soY29udGV4dDogc3RyaW5nLCBmbjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICB0cnkge1xuICAgIGZuKCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihjb250ZXh0LCBlKTtcbiAgfVxufVxuXG5leHBvcnQgeyB3b3JsZCB9O1xuIiwgImltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYmFja0VudHJ5LCBidWlsZEZvcm0sIGJ1dHRvbiB9IGZyb20gXCIuL3VpX2tpdFwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjaERlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGRlc2M6IHN0cmluZztcbiAgeHA6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IEFDSElFVkVNRU5UUzogQWNoRGVmW10gPSBbXG4gIHsgaWQ6IFwiZmlyc3RfcmlkZVwiLCB0aXRsZTogXCJcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDM1XHUwNDM3XHUwNDM0XCIsIGRlc2M6IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiLCB4cDogMTUgfSxcbiAgeyBpZDogXCJ0aHVuZGVyXCIsIHRpdGxlOiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzQiBcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0MtXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRGXCIsIGRlc2M6IFwiXHUwNDFFXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDMwXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0MzAuXCIsIHhwOiA1MCB9LFxuICB7IGlkOiBcInRhbWVyXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQiBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4IDEwIFx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiLCB4cDogMTUwIH0sXG4gIHsgaWQ6IFwicmVhclwiLCB0aXRsZTogXCJcdTA0MURcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCIFx1MDQzMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzUuXCIsIHhwOiAyMCB9LFxuICB7IGlkOiBcImJyZWVkZXJcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQVwiLCBkZXNjOiBcIlx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzNFx1MDQzMlx1MDQ0M1x1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIsIHhwOiA0MCB9LFxuICB7IGlkOiBcImNhcnRcIiwgdGl0bGU6IFwiXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQ0MyBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiLCB4cDogMjUgfSxcbiAgeyBpZDogXCJmb2FsX2ZvdW5kXCIsIHRpdGxlOiBcIlx1MDQyMVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NEZcdTA0NDJcIiwgZGVzYzogXCJcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJ0cmFkZXJcIiwgdGl0bGU6IFwiXHUwNDIyXHUwNDNFXHUwNDQwXHUwNDMzXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQ2XCIsIGRlc2M6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzVcdTA0M0NcdTA0NDMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzLlwiLCB4cDogMzAgfSxcbiAgeyBpZDogXCJsZWdlbmRcIiwgdGl0bGU6IFwiXHUwNDFCXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDMwIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Ri5cIiwgeHA6IDEwMCB9LFxuXTtcblxuY29uc3QgTk9STUFMX0JSRUVEX0lEUyA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKS5tYXAoKGIpID0+IGIuaWQpO1xuXG5mdW5jdGlvbiBsb2FkKHBsYXllcjogYW55KTogUmVjb3JkPHN0cmluZywgYm9vbGVhbj4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFjaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4ge307XG4gICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmF3KTtcbiAgICByZXR1cm4gZGF0YSAmJiB0eXBlb2YgZGF0YSA9PT0gXCJvYmplY3RcIiA/IGRhdGEgOiB7fTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHt9O1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmUocGxheWVyOiBhbnksIGRhdGE6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYWNoLCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNBY2gocGxheWVyOiBhbnksIGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIGxvYWQocGxheWVyKVtpZF0gPT09IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBncmFudChwbGF5ZXI6IGFueSwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCB0eXBlb2YgcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG4gIGNvbnN0IGRlZiA9IEFDSElFVkVNRU5UUy5maW5kKChhKSA9PiBhLmlkID09PSBpZCk7XG4gIGlmICghZGVmKSByZXR1cm47XG4gIGNvbnN0IGRhdGEgPSBsb2FkKHBsYXllcik7XG4gIGlmIChkYXRhW2lkXSkgcmV0dXJuO1xuICBkYXRhW2lkXSA9IHRydWU7XG4gIHNhdmUocGxheWVyLCBkYXRhKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuYWRkRXhwZXJpZW5jZShkZWYueHApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiAke2RlZi50aXRsZX0gKCske2RlZi54cH0gXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDMwKWApO1xuICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKGlkICE9PSBcImxlZ2VuZFwiKSB7XG4gICAgY29uc3QgdG90YWwgPSBBQ0hJRVZFTUVOVFMuZmlsdGVyKChhKSA9PiBhLmlkICE9PSBcImxlZ2VuZFwiKS5ldmVyeSgoYSkgPT4gbG9hZChwbGF5ZXIpW2EuaWRdID09PSB0cnVlKTtcbiAgICBpZiAodG90YWwpIGdyYW50KHBsYXllciwgXCJsZWdlbmRcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdGFtZWRCcmVlZHMocGxheWVyOiBhbnkpOiBzdHJpbmdbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYnJlZWRzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkoYXJyKSA/IGFyci5maWx0ZXIoKHgpID0+IHR5cGVvZiB4ID09PSBcInN0cmluZ1wiKSA6IFtdO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFRhbWVkQnJlZWQocGxheWVyOiBhbnksIGJyZWVkSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBpZiAoIXBsYXllciB8fCAhYnJlZWRJZCkgcmV0dXJuO1xuICBpZiAoIU5PUk1BTF9CUkVFRF9JRFMuaW5jbHVkZXMoYnJlZWRJZCkpIHJldHVybjtcbiAgY29uc3QgbGlzdCA9IHRhbWVkQnJlZWRzKHBsYXllcik7XG4gIGlmIChsaXN0LmluY2x1ZGVzKGJyZWVkSWQpKSByZXR1cm47XG4gIGxpc3QucHVzaChicmVlZElkKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5icmVlZHMsIEpTT04uc3RyaW5naWZ5KGxpc3QpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKE5PUk1BTF9CUkVFRF9JRFMuZXZlcnkoKGlkKSA9PiBsaXN0LmluY2x1ZGVzKGlkKSkpIGdyYW50KHBsYXllciwgXCJ0YW1lclwiKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFJpZGUocGxheWVyOiBhbnksIGJyOiB7IGlkPzogc3RyaW5nOyBteXRoaWNhbD86IGJvb2xlYW4gfSB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBncmFudChwbGF5ZXIsIFwiZmlyc3RfcmlkZVwiKTtcbiAgaWYgKGJyICYmIGJyLm15dGhpY2FsKSBncmFudChwbGF5ZXIsIFwidGh1bmRlclwiKTtcbiAgaWYgKGJyICYmIGJyLmlkKSByZWNvcmRUYW1lZEJyZWVkKHBsYXllciwgYnIuaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyOiBhbnksIGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gIGNvbnN0IGRhdGEgPSBsb2FkKHBsYXllcik7XG4gIGNvbnN0IGxpbmVzID0gQUNISUVWRU1FTlRTLm1hcCgoYSkgPT4gYCR7ZGF0YVthLmlkXSA/IFwiXHUwMEE3YVx1MjcxNFwiIDogXCJcdTAwQTc3XHUyNzE2XCJ9IFx1MDBBN2Yke2EudGl0bGV9IFx1MDBBNzcoKyR7YS54cH0gXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDMwKVxcblx1MDBBNzcgICAke2EuZGVzY31gKTtcbiAgY29uc3QgZG9uZSA9IEFDSElFVkVNRU5UUy5maWx0ZXIoKGEpID0+IGRhdGFbYS5pZF0pLmxlbmd0aDtcbiAgY29uc3QgYm9keSA9IGBcdTAwQTc3XHUwNDEyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFOiBcdTAwQTdlJHtkb25lfS8ke0FDSElFVkVNRU5UUy5sZW5ndGh9ICAke1MuYmFyKGRvbmUsIEFDSElFVkVNRU5UUy5sZW5ndGgsIDEwKX1cXG5cXG4ke2xpbmVzLmpvaW4oXCJcXG5cIil9YDtcbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIsIGJvZHksIGJhY2sgPyBbYmFja0VudHJ5KGJhY2spXSA6IFtidXR0b24oXCJPS1wiLCAoKSA9PiB1bmRlZmluZWQpXSk7XG59XG4iLCAiaW1wb3J0IHsgd29ybGQsIHN5c3RlbSwgSXRlbVN0YWNrIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBvcGVuQWNoaWV2ZW1lbnRzTWVudSB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHtcbiAgYmFja0VudHJ5LFxuICBidWlsZEZvcm0sXG4gIGJ1dHRvbixcbiAgY29udGFpbmVyT2YsXG4gIGdpdmVJdGVtLFxuICBpY29uT2YsXG4gIGl0ZW1SdSxcbiAgc2hvd0Zvcm0sXG59IGZyb20gXCIuL3VpX2tpdFwiO1xuXG4vLyBLZWVwcyB2aXN1YWwgcHJvcGVydGllcyBvZiB0aGUgaG9yc2UgaW4gc3luYyB3aXRoIGl0cyBnZWFyIGZvciB0aGUgcmVzb3VyY2UgcGFjay5cbmV4cG9ydCBmdW5jdGlvbiBzeW5jSG9yc2VWaXN1YWxzKGg6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IHZ0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTYsIE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnZlbHRyYXAsIDApKSkpO1xuICAgIGlmIChoLmdldFByb3BlcnR5KFwiaHM6dmVsdHJhcFwiKSAhPT0gdnQpIGguc2V0UHJvcGVydHkoXCJoczp2ZWx0cmFwXCIsIHZ0KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBsYW1wID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhbXApID09PSB0cnVlO1xuICAgIGlmIChoLmdldFByb3BlcnR5KFwiaHM6bGFtcFwiKSAhPT0gbGFtcCkgaC5zZXRQcm9wZXJ0eShcImhzOmxhbXBcIiwgbGFtcCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgbGV0IGJhZ3MgPSBmYWxzZTtcbiAgICBjb25zdCBpbnY6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICBiYWdzID0gaW52Py5jb250YWluZXI/LmdldEl0ZW0/LigwKT8udHlwZUlkID09PSBcImhzOnNhZGRsZV9wYWNrXCI7XG4gICAgaWYgKGguZ2V0UHJvcGVydHkoXCJoczpiYWdzXCIpICE9PSBiYWdzKSBoLnNldFByb3BlcnR5KFwiaHM6YmFnc1wiLCBiYWdzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuLy8gLS0tLSBOYW1lIGJvb2sgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gbmFtZUhvcnNlKHBsYXllcjogYW55LCBoOiBhbnksIGFnYWluOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gIGNvbnN0IGN1ciA9ICgoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gKGgubmFtZVRhZyB8fCBTLmJyZWVkTGFiZWwoaCkpKS5zbGljZSgwLCAzMik7XG4gIGNvbnN0IG1mID0gbmV3IE1vZGFsRm9ybURhdGEoKVxuICAgIC50aXRsZShcIlx1MjcwRiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4XCIpXG4gICAgLnRleHRGaWVsZChcIlx1MDQxQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQzMCAoXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFIFx1MjAxNCBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDMwXHUwNDNBIFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QylcIiwgXCJcdTA0MURcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDA6IFx1MDQxMlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0MFwiLCB7IGRlZmF1bHRWYWx1ZTogY3VyIH0pXG4gICAgLnN1Ym1pdEJ1dHRvbihcIlx1MDQyMVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiKTtcbiAgbGV0IHByOiBhbnk7XG4gIHRyeSB7XG4gICAgcHIgPSBtZi5zaG93KHBsYXllcik7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBwci50aGVuKChyOiBhbnkpID0+IHtcbiAgICBpZiAoIXIgfHwgci5jYW5jZWxlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcoci5mb3JtVmFsdWVzPy5bMF0gPz8gXCJcIikudHJpbSgpLnNsaWNlKDAsIDMyKTtcbiAgICBpZiAobmFtZS5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lLCBuYW1lKTtcbiAgICAgICAgaC5uYW1lVGFnID0gbmFtZTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1RENENiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDMwOiAke25hbWV9YCk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgYWdhaW4oKTtcbiAgICB9KTtcbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5OYW1lQm9va01lbnUocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgYnVpbGRGb3JtKFxuICAgIHBsYXllcixcbiAgICBcIlx1RDgzRFx1RENENiBcdTA0MUFcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDNBXCIsXG4gICAgXCJcdTAwQTc3XHUwNDE0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0M0RcdTA0NEIgXHUwNDMyIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXFxuXHUwMEE3N1x1MDQxQVx1MDQ0MFx1MDQzOFx1MDQzQVx1MDQzRFx1MDQzOCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDMyIFx1MDQ0N1x1MDQzMFx1MDQ0MiBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzhcdTA0NDIuXCIsXG4gICAgW1xuICAgICAgYnV0dG9uKFxuICAgICAgICBcIlx1MjcwRiBcdTA0MTRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0NcIixcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgaG9yc2VzID0gW107XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IGggPSBob3JzZXMuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpID8/IGhvcnNlc1swXTtcbiAgICAgICAgICBpZiAoIWgpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQ0Q2IFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgbmFtZUhvcnNlKHBsYXllciwgaCwgKCkgPT4gb3Blbk5hbWVCb29rTWVudShwbGF5ZXIpKTtcbiAgICAgICAgfSxcbiAgICAgICAgaWNvbk9mKFwiaHM6bmFtZV9ib29rXCIpLFxuICAgICAgKSxcbiAgICAgIGJ1dHRvbihcIlx1RDgzQ1x1REZDNiBcdTA0MTRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEZcIiwgKCkgPT4gb3BlbkFjaGlldmVtZW50c01lbnUocGxheWVyLCAoKSA9PiBvcGVuTmFtZUJvb2tNZW51KHBsYXllcikpKSxcbiAgICAgIGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSxcbiAgICBdLFxuICApO1xufVxuXG4vLyAtLS0tIFZlbHRyYXAgKGJsYW5rZXQpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgZnVuY3Rpb24gZXF1aXBWZWx0cmFwKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nLCBjb25zdW1lOiAoKSA9PiB2b2lkKTogYm9vbGVhbiB7XG4gIGNvbnN0IGlkeCA9IFMudmVsdHJhcEluZGV4KGl0ZW1JZCk7XG4gIGlmIChpZHggPD0gMCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoIVMuaXNUYW1lZChoKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREUzIFx1MDQyMVx1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzMFx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzggXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlwiKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudmVsdHJhcCwgaWR4KTtcbiAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgY29uc3VtZSgpO1xuICB0cnkge1xuICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UubGVhdGhlclwiKTtcbiAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRiBcdTA0M0RcdTA0MzBcdTA0MzRcdTA0MzVcdTA0NDIgXHUwNDNEXHUwNDMwICR7Uy5lbnRpdHlOYW1lKGgpfS5gKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbi8vIC0tLS0gU2FkZGxlIGJhZ3MgKDI3IHNsb3RzKSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmludGVyZmFjZSBCYWdJdGVtIHtcbiAgaWQ6IHN0cmluZztcbiAgbjogbnVtYmVyO1xufVxuXG5jb25zdCBCQUdfU0xPVFMgPSAyNztcblxuZXhwb3J0IGZ1bmN0aW9uIGJhZ3NPZihoOiBhbnkpOiBCYWdJdGVtW10ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5iYWdzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBbXTtcbiAgICByZXR1cm4gYXJyLmZpbHRlcigoZSkgPT4gZSAmJiB0eXBlb2YgZS5pZCA9PT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgZS5uID09PSBcIm51bWJlclwiKS5zbGljZSgwLCBCQUdfU0xPVFMpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZUJhZ3MoaDogYW55LCBsaXN0OiBCYWdJdGVtW10pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncywgbGlzdC5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgwLCBCQUdfU0xPVFMpKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIFVzZWQgYnkgdGhlIG1hcmtldCB3aGVuIGEgaG9yc2UgaXMgc29sZDogaXRzIGJhZyBpdGVtcyBnbyBiYWNrIHRvIHRoZSBwbGF5ZXIuXG5leHBvcnQgZnVuY3Rpb24gY2xlYXJCYWdzKGg6IGFueSk6IEJhZ0l0ZW1bXSB7XG4gIGNvbnN0IGxpc3QgPSBiYWdzT2YoaCk7XG4gIHNhdmVCYWdzKGgsIFtdKTtcbiAgcmV0dXJuIGxpc3Q7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQmFnc01lbnUocGxheWVyOiBhbnksIGg6IGFueSwgYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgY29uc3QgbGlzdCA9IGJhZ3NPZihoKTtcbiAgY29uc3QgaGFzUGFjayA9ICgoKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgICAgcmV0dXJuIGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZCA9PT0gXCJoczpzYWRkbGVfcGFja1wiO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgfSkoKTtcbiAgaWYgKCFoYXNQYWNrICYmIGxpc3QubGVuZ3RoID09PSAwKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDFEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDRDIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MTJcdTA0NENcdTA0NEVcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDIDI3IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0NDFcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0EuXCIpO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBhZ2FpbiA9ICgpID0+IG9wZW5CYWdzTWVudShwbGF5ZXIsIGgsIGJhY2spO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QzogXHUwMEE3ZiR7Uy5lbnRpdHlOYW1lKGgpfVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDIxXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzN1x1MDQzMFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzRTogXHUwMEE3ZSR7bGlzdC5sZW5ndGh9LyR7QkFHX1NMT1RTfSAgJHtTLmJhcihsaXN0Lmxlbmd0aCwgQkFHX1NMT1RTLCAxMCl9XFxuYCArXG4gICAgXCJcdTAwQTc3XHUwNDFEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0MzdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDQzLiBcdTA0MUJcdTA0MzhcdTA0NDhcdTA0M0RcdTA0MzVcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzRVx1MDQzQyBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzUgXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCI7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGIgPSBsaXN0W2ldO1xuICAgIGVudHJpZXMucHVzaChcbiAgICAgIGJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShiLmlkKX0geCR7Yi5ufWAsICgpID0+IHtcbiAgICAgICAgY29uc3QgY3VyID0gYmFnc09mKGgpO1xuICAgICAgICBjb25zdCBlbnRyeSA9IGN1cltpXTtcbiAgICAgICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgICAgICBjdXIuc3BsaWNlKGksIDEpO1xuICAgICAgICBzYXZlQmFncyhoLCBjdXIpO1xuICAgICAgICBnaXZlSXRlbShwbGF5ZXIsIGVudHJ5LmlkLCBlbnRyeS5uKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LCBpY29uT2YoYi5pZCkpLFxuICAgICk7XG4gIH1cbiAgZW50cmllcy5wdXNoKFxuICAgIGJ1dHRvbihcbiAgICAgIFwiXHVEODNEXHVEQ0U1IFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOFwiLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBjb25zdCBjdXIgPSBiYWdzT2YoaCk7XG4gICAgICAgIGNvbnN0IGludiA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICBpZiAoIWhlbGQpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaGVsZC5tYXhBbW91bnQgPD0gMSkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxMiBcdTA0NDFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyIChcdTA0M0RcdTA0MzUgXHUwNDM4XHUwNDNEXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEUpLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgZXhpc3RpbmcgPSBjdXIuZmluZCgoZSkgPT4gZS5pZCA9PT0gaGVsZC50eXBlSWQgJiYgZS5uIDwgNjQpO1xuICAgICAgICBsZXQgcHV0ID0gaGVsZC5hbW91bnQ7XG4gICAgICAgIGlmIChleGlzdGluZykge1xuICAgICAgICAgIGNvbnN0IHNwYWNlID0gNjQgLSBleGlzdGluZy5uO1xuICAgICAgICAgIGNvbnN0IG1vdmUgPSBNYXRoLm1pbihzcGFjZSwgcHV0KTtcbiAgICAgICAgICBleGlzdGluZy5uICs9IG1vdmU7XG4gICAgICAgICAgcHV0IC09IG1vdmU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHB1dCA+IDApIHtcbiAgICAgICAgICBpZiAoY3VyLmxlbmd0aCA+PSBCQUdfU0xPVFMpIHtcbiAgICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NEIgKDI3IFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMikuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjdXIucHVzaCh7IGlkOiBoZWxkLnR5cGVJZCwgbjogcHV0IH0pO1xuICAgICAgICAgIHB1dCA9IDA7XG4gICAgICAgIH1cbiAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgYWdhaW4oKTtcbiAgICAgIH0sXG4gICAgICBpY29uT2YoXCJoczpzYWRkbGVfcGFja1wiKSxcbiAgICApLFxuICApO1xuICBpZiAoYmFjaykgZW50cmllcy5wdXNoKGJhY2tFbnRyeShiYWNrKSk7XG4gIGVsc2UgZW50cmllcy5wdXNoKGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIGBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiAke1MuZW50aXR5TmFtZShoKX1gLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuLy8gLS0tLSBDYXJnbyBjYXJ0IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5DYXJ0TWVudShwbGF5ZXI6IGFueSwgY2FydDogYW55LCBiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICBjb25zdCBjb21wOiBhbnkgPSBjYXJ0LmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIikgPz8gY2FydC5nZXRDb21wb25lbnQoXCJpbnZlbnRvcnlcIik7XG4gIGNvbnN0IGMgPSBjb21wPy5jb250YWluZXI7XG4gIGlmICghYykge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQyMyBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzggXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQ0M1x1MDQzQVx1MDQzMC5cIik7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHRvdGFsczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9O1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgaWYgKGl0KSB0b3RhbHNbaXQudHlwZUlkXSA9ICh0b3RhbHNbaXQudHlwZUlkXSA/PyAwKSArIGl0LmFtb3VudDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICBjb25zdCBpZHMgPSBPYmplY3Qua2V5cyh0b3RhbHMpLnNsaWNlKDAsIDIwKTtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuQ2FydE1lbnUocGxheWVyLCBjYXJ0LCBiYWNrKTtcbiAgY29uc3QgYm9keVRleHQgPVxuICAgIGBcdTAwQTc3XHUwNDEzXHUwNDQwXHUwNDQzXHUwNDM3OiBcdTAwQTdlJHtPYmplY3Qua2V5cyh0b3RhbHMpLmxlbmd0aH0gXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDMyXHUwMEE3NywgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFIFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMjogXHUwMEE3ZSR7Yy5lbXB0eVNsb3RzQ291bnQgPz8gXCI/XCJ9LzU0XFxuYCArXG4gICAgXCJcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM4IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDQzLiBcdTA0MTIgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM1IFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQ0M1x1MDQ0MiBcdTA0MzVcdTA0NDVcdTA0MzBcdTA0NDJcdTA0NEMgMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDBcdTA0MzAuXCI7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIGZvciAoY29uc3QgaWQgb2YgaWRzKSB7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKGBcdTA0MTdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEM6ICR7aXRlbVJ1KGlkKX0geCR7dG90YWxzW2lkXX1gLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGN1ciA9IE9iamVjdC5rZXlzKFxuICAgICAgICAgICgoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCB0OiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZTsgaSsrKSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICAgICAgICAgICAgaWYgKGl0KSB0W2l0LnR5cGVJZF0gPSAodFtpdC50eXBlSWRdID8/IDApICsgaXQuYW1vdW50O1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHQ7XG4gICAgICAgICAgfSkoKSxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKCFjdXIuaW5jbHVkZXMoaWQpKSByZXR1cm47XG4gICAgICAgIGxldCBsZWZ0ID0gNjQ7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICAgICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gaWQpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKGxlZnQsIGl0LmFtb3VudCk7XG4gICAgICAgICAgICBpZiAoaXQuYW1vdW50ID4gdGFrZSkge1xuICAgICAgICAgICAgICBpdC5hbW91bnQgLT0gdGFrZTtcbiAgICAgICAgICAgICAgYy5zZXRJdGVtKGksIGl0KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGVmdCAtPSB0YWtlO1xuICAgICAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBpZCwgdGFrZSk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LCBpY29uT2YoaWQpKSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaChcbiAgICBidXR0b24oXG4gICAgICBcIlx1RDgzRFx1RENFNSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzhcIixcbiAgICAgICgpID0+IHtcbiAgICAgICAgY29uc3QgaW52ID0gY29udGFpbmVyT2YocGxheWVyKTtcbiAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgIGlmICghaGVsZCkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQ0My5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChoZWxkLm1heEFtb3VudCA8PSAxKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQ0MyBcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDJcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBzdGFjayA9IG5ldyBJdGVtU3RhY2soaGVsZC50eXBlSWQsIGhlbGQuYW1vdW50KTtcbiAgICAgICAgY29uc3QgbGVmdG92ZXIgPSBjLmFkZEl0ZW0oc3RhY2spO1xuICAgICAgICBpZiAobGVmdG92ZXIpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MTIgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM1IFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzAuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpbnYuc2V0SXRlbShpZHgsIHVuZGVmaW5lZCk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSxcbiAgICApLFxuICApO1xuICBpZiAoYmFjaykgZW50cmllcy5wdXNoKGJhY2tFbnRyeShiYWNrKSk7XG4gIGVsc2UgZW50cmllcy5wdXNoKGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVERURFIFx1MDQxM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzBcIiwgYm9keVRleHQsIGVudHJpZXMpO1xufVxuXG5leHBvcnQgeyBzeXN0ZW0sIHdvcmxkLCBzaG93Rm9ybSB9O1xuIiwgImltcG9ydCB7IHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7IGFkZENvbW1hbmQgfSBmcm9tIFwiLi9haVwiO1xuXG4vLyB2MS42LjUgcGVnYXN1cyBmbGlnaHQgd2l0aG91dCBhbiBpdGVtOiBsb29rIHVwIChvciBkb3VibGUtdGFwIGp1bXAgd2hpbGVcbi8vIGFpcmJvcm5lKSB0byB0YWtlIG9mZjsgbG9vayBkb3duIG9yIHByZXNzIHNuZWFrIHRvIGxhbmQuIFN0ZWVyaW5nIHVzZXMgbG9va1xuLy8gYW5kIG1vdmVtZW50IGlucHV0LCB3aXRoIGFpciBzdGFtaW5hLCBoZWlnaHQgbGltaXQgYW5kIGEgc2FmZSBmb3JjZWQgZGVzY2VudC5cblxuY29uc3QgbW91bnRzID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbmNvbnN0IGp1bXBIZWxkID0gbmV3IE1hcDxzdHJpbmcsIGJvb2xlYW4+KCk7XG5jb25zdCBIT1ZFUl9NQVggPSAyNDtcblxuZnVuY3Rpb24gbW91bnRPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIik7XG4gICAgcmV0dXJuIHIgJiYgci5lbnRpdHlSaWRpbmdPbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBidXR0b25QcmVzc2VkKHA6IGFueSwgYnV0dG9uOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbmZvID0gKHAgYXMgYW55KS5pbnB1dEluZm87XG4gICAgaWYgKCFpbmZvIHx8IHR5cGVvZiBpbmZvLmdldEJ1dHRvblN0YXRlICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gU3RyaW5nKGluZm8uZ2V0QnV0dG9uU3RhdGUoYnV0dG9uKSkudG9Mb3dlckNhc2UoKSA9PT0gXCJwcmVzc2VkXCI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNGbHlpbmcoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gZW5kRmxpZ2h0KGg6IGFueSwgcGxheWVyPzogYW55LCBtc2c/OiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0LCB1bmRlZmluZWQpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCB1bmRlZmluZWQpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJmbGlnaHQuZW5kXCIsIGUpO1xuICB9XG4gIGlmIChwbGF5ZXIpIHtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgaWYgKG1zZykgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIobXNnKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzdGFydEZsaWdodChwbGF5ZXI6IGFueSwgaDogYW55KTogYm9vbGVhbiB7XG4gIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLmZseVN0LCAxMDApO1xuICBpZiAoc3QgPCAxNSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxQ1x1MDQzMFx1MDQzQlx1MDQzRSBcdTA0NDFcdTA0MzhcdTA0M0IgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0Mlx1MDQzMDogXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzUuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQsIHRydWUpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbHlCYXNlLCBNYXRoLmZsb29yKGgubG9jYXRpb24ueSkpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIGFkZENvbW1hbmQoaCwgXCJmbHlcIik7XG4gICAgbW91bnRzLnNldChwbGF5ZXIuaWQsIGguaWQpO1xuICAgIGguYXBwbHlJbXB1bHNlKHsgeDogMCwgeTogMC43NSwgejogMCB9KTtcbiAgICBwbGF5ZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDI0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUJEIFx1MDQxMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiEgXHUwNDIxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4LCBcdTA0M0FcdTA0NDNcdTA0MzRcdTA0MzAgXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLCBcdTA0MzggXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzMlx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQ1MVx1MDQzNC4gXHUwNDIxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzMlx1MDQzRFx1MDQzOFx1MDQzNyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDLlwiKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiZmxpZ2h0LnRha2VvZmZcIiwgZSk7XG4gICAgZW5kRmxpZ2h0KGgsIHBsYXllciwgXCJcdUQ4M0VcdURFQkQgXHUwNDFEXHUwNDM1IFx1MDQ0M1x1MDQzNFx1MDQzMFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDJcdTA0NEMuXCIpO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tGbGlnaHQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBsZXQgaDogYW55O1xuICAgIHRyeSB7XG4gICAgICBoID0gbW91bnRPZihwKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGggPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGNvbnN0IHRyYWNrZWQgPSBtb3VudHMuZ2V0KHAuaWQpO1xuICAgIGlmICh0cmFja2VkKSB7XG4gICAgICBpZiAoIWggfHwgaC5pZCAhPT0gdHJhY2tlZCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSB7XG4gICAgICAgIC8vIFJpZGVyIGxhbmRlZCBvciBkaXNtb3VudGVkIG1pZC1haXI6IHN0b3AgdGhlIGZsaWdodCBtb2RlLlxuICAgICAgICBsZXQgb2xkOiBhbnk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgb2xkID0gd29ybGQuZ2V0RW50aXR5KHRyYWNrZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBvbGQgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG9sZCAmJiBpc0ZseWluZyhvbGQpKSBlbmRGbGlnaHQob2xkLCBwLCBcIlx1RDgzRVx1REVCRCBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDIgXHUwNDM3XHUwNDMwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ4XHUwNDUxXHUwNDNELlwiKTtcbiAgICAgICAgbW91bnRzLmRlbGV0ZShwLmlkKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghaCB8fCAhUy5pc0hvcnNlRW50aXR5KGgpKSB7XG4gICAgICBqdW1wSGVsZC5kZWxldGUocC5pZCk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBsZXQgc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5mbHlTdCwgMTAwKSkpO1xuICAgIGlmICghaXNGbHlpbmcoaCkpIHtcbiAgICAgIC8vIFN0YW1pbmEgcmVjb3ZlcnMgd2hpbGUgcmlkaW5nIG9uIHRoZSBncm91bmQuXG4gICAgICBpZiAoc3QgPCAxMDApIFMuc2V0TnVtKGgsIFMuSy5mbHlTdCwgTWF0aC5taW4oMTAwLCBzdCArIDAuNikpO1xuICAgICAgLy8gSXRlbWxlc3MgdGFrZW9mZjogbG9vayB1cCwgb3IgZG91YmxlLXRhcCBqdW1wIGluIHRoZSBhaXIuXG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgaWYgKCFiciB8fCBici5wZXJrICE9PSBcImdsaWRlXCIgfHwgIVMuaXNUYW1lZChoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkge1xuICAgICAgICBqdW1wSGVsZC5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgbGV0IGp1bXAgPSBidXR0b25QcmVzc2VkKHAsIFwiSnVtcFwiKTtcbiAgICAgIGNvbnN0IHByZXZKdW1wID0ganVtcEhlbGQuZ2V0KHAuaWQpID09PSB0cnVlO1xuICAgICAganVtcEhlbGQuc2V0KHAuaWQsIGp1bXApO1xuICAgICAgaWYgKCFqdW1wIHx8IHByZXZKdW1wKSBjb250aW51ZTtcbiAgICAgIGxldCBvbkdyb3VuZCA9IGZhbHNlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgb25Hcm91bmQgPSAoaCBhcyBhbnkpLmlzT25Hcm91bmQgPT09IHRydWU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGxldCBsb29rVXAgPSBmYWxzZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxvb2tVcCA9IHAuZ2V0Vmlld0RpcmVjdGlvbigpLnkgPiAwLjU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgbG9va1VwID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAobG9va1VwIHx8ICFvbkdyb3VuZCkgc3RhcnRGbGlnaHQocCwgaCk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIGlmICghYnIgfHwgYnIucGVyayAhPT0gXCJnbGlkZVwiIHx8ICFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgIGVuZEZsaWdodChoLCBwLCBcIlx1RDgzRVx1REVCRCBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDNBXHUwNDQwXHUwNDMwXHUwNDQ5XHUwNDUxXHUwNDNELlwiKTtcbiAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgIGNvbnN0IGJhc2UgPSBTLmdldE51bShoLCBTLksuZmx5QmFzZSwgTWF0aC5mbG9vcihsb2MueSkpO1xuICAgICAgY29uc3QgbWF4WSA9IE1hdGgubWluKGJhc2UgKyBIT1ZFUl9NQVgsIDMwMCk7XG5cbiAgICAgIGxldCBmd2QgPSAwO1xuICAgICAgbGV0IHN0cmFmZSA9IDA7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBtdiA9IChwIGFzIGFueSkuaW5wdXRJbmZvPy5nZXRNb3ZlbWVudFZlY3Rvcj8uKCk7XG4gICAgICAgIGlmIChtdikge1xuICAgICAgICAgIGZ3ZCA9IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCBOdW1iZXIobXYueSkgfHwgMCkpO1xuICAgICAgICAgIHN0cmFmZSA9IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCBOdW1iZXIobXYueCkgfHwgMCkpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaW5wdXQgbWF5IGJlIHVuYXZhaWxhYmxlIG9uIHNvbWUgaG9zdHNcbiAgICAgIH1cbiAgICAgIGNvbnN0IGRpciA9IHAuZ2V0Vmlld0RpcmVjdGlvbigpO1xuICAgICAgLy8gTGFuZCB3aGVuIHRoZSByaWRlciBsb29rcyBkb3duIG9yIHByZXNzZXMgc25lYWsuXG4gICAgICBpZiAoZGlyLnkgPCAtMC42IHx8IGJ1dHRvblByZXNzZWQocCwgXCJTbmVha1wiKSkge1xuICAgICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxIFx1MDQzRlx1MDQzQlx1MDQzMFx1MDQzMlx1MDQzRFx1MDQzRSBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQ0RS5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgbGVuID0gTWF0aC5zcXJ0KGRpci54ICogZGlyLnggKyBkaXIueiAqIGRpci56KSB8fCAxO1xuICAgICAgY29uc3QgZnggPSBkaXIueCAvIGxlbjtcbiAgICAgIGNvbnN0IGZ6ID0gZGlyLnogLyBsZW47XG4gICAgICBjb25zdCByeCA9IC1mejtcbiAgICAgIGNvbnN0IHJ6ID0gZng7XG5cbiAgICAgIGNvbnN0IHNwZWVkID0gMC42O1xuICAgICAgbGV0IHZ4ID0gZnggKiBmd2QgKiBzcGVlZCArIHJ4ICogc3RyYWZlICogc3BlZWQgKiAwLjc7XG4gICAgICBsZXQgdnogPSBmeiAqIGZ3ZCAqIHNwZWVkICsgcnogKiBzdHJhZmUgKiBzcGVlZCAqIDAuNztcbiAgICAgIGxldCBjbGltYiA9IGZ3ZCAhPT0gMCA/IGRpci55ICogTWF0aC5hYnMoZndkKSAqIDAuNDUgOiBkaXIueSAqIDAuMTI7XG4gICAgICBpZiAoc3QgPD0gMCkge1xuICAgICAgICAvLyBObyBzdGFtaW5hOiBzbG93IGZvcmNlZCBkZXNjZW50LCBzdGVlcmluZyBpcyB3ZWFrLlxuICAgICAgICB2eCA9IGZ4ICogZndkICogMC4xODtcbiAgICAgICAgdnogPSBmeiAqIGZ3ZCAqIDAuMTg7XG4gICAgICAgIGNsaW1iID0gLTAuNDtcbiAgICAgIH1cbiAgICAgIGlmIChsb2MueSA+PSBtYXhZKSBjbGltYiA9IE1hdGgubWluKGNsaW1iLCAtMC4xKTtcbiAgICAgIGlmIChsb2MueSA8PSBiYXNlIC0gNDAgJiYgY2xpbWIgPCAwKSBjbGltYiA9IDA7XG5cbiAgICAgIGNvbnN0IGN1ciA9IGguZ2V0VmVsb2NpdHkoKTtcbiAgICAgIGguYXBwbHlJbXB1bHNlKHtcbiAgICAgICAgeDogTWF0aC5tYXgoLTAuOCwgTWF0aC5taW4oMC44LCB2eCAtIGN1ci54KSksXG4gICAgICAgIHk6IE1hdGgubWF4KC0wLjYsIE1hdGgubWluKDAuNiwgY2xpbWIgLSBjdXIueSkpLFxuICAgICAgICB6OiBNYXRoLm1heCgtMC44LCBNYXRoLm1pbigwLjgsIHZ6IC0gY3VyLnopKSxcbiAgICAgIH0pO1xuICAgICAgcC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcblxuICAgICAgaWYgKHN0ID4gMCkge1xuICAgICAgICBzdCA9IE1hdGgubWF4KDAsIHN0IC0gMC4yNSk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5mbHlTdCwgc3QpO1xuICAgICAgfVxuXG4gICAgICBsZXQgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uR3JvdW5kID0gKGggYXMgYW55KS5pc09uR3JvdW5kID09PSB0cnVlO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAob25Hcm91bmQgJiYgc3QgPD0gMCkge1xuICAgICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxIFx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQiBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDM1XHUwNDNDXHUwNDNCXHUwNDM4XHUwNDNCXHUwNDQxXHUwNDRGLiBcdTA0MUVcdTA0NDJcdTA0MzRcdTA0M0VcdTA0NDVcdTA0M0RcdTA0MzgsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLlwiKTtcbiAgICAgICAgbW91bnRzLmRlbGV0ZShwLmlkKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAob25Hcm91bmQgJiYgTWF0aC5hYnMoY2xpbWIpIDwgMC4wNSAmJiBiYXNlIC0gbG9jLnkgPiAxICYmIGZ3ZCA9PT0gMCkge1xuICAgICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDM1XHUwNDMzXHUwNDMwXHUwNDQxIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0Ri5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBhbHQgPSBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKGxvYy55IC0gYmFzZSkpO1xuICAgICAgY29uc3Qgd2FybiA9IHN0IDw9IDAgPyBcIiBcdTAwQTdjXHUyNkEwIFx1MDQyM1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQiBcdTIwMTQgXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGXCIgOiBsb2MueSA+PSBtYXhZID8gXCIgXHUwMEE3ZVx1MjFFNyBcdTA0MUZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzVcdTA0M0IgXHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDRCXCIgOiBcIlwiO1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyICAke1MuYmFyKHN0LCAxMDAsIDgpfSAke01hdGgucm91bmQoc3QpfSUgIFx1MDBBNzdcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0NDJcdTA0MzA6IFx1MDBBN2Yke2FsdH0gXHUwNDNDJHt3YXJufSBcdTAwQTc3XHUyMDE0IFx1MDQzMlx1MDQzRFx1MDQzOFx1MDQzNyA9IFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMGApO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKFwiZmxpZ2h0LnRpY2tcIiwgZSk7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmbGlnaHRTdGFtaW5hKGg6IGFueSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5mbHlTdCwgMTAwKSk7XG59XG4iLCAiaW1wb3J0IHsgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuLy8gdjEuOCBcIlx1MDQxQ1x1MDQzMFx1MDQ0MVx1MDQ0OFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0VcdTA0MzFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDE4XHUwNDE4XCI6IHJvbGVzLCBtb29kLCBsaW1pdGVkIG1lbW9yeSwgcGxhY2VzLFxuLy8gbGVhcm5lZCBjb21tYW5kcyBhbmQgdHJhbnNwYXJlbnQgbWFya2V0IHByaWNlcy4gVGhlIG1vdmVtZW50IGJyYWluIGl0c2VsZlxuLy8gbGl2ZXMgaW4gYmVoYXZpb3IudHMgYW5kIHVzZXMgdGhlc2UgaGVscGVycy5cblxuLy8gLS0tLSBSb2xlcyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IHR5cGUgUm9sZSA9IFwiXCIgfCBcImxlYWRlclwiIHwgXCJzZW50aW5lbFwiIHwgXCJuYW5ueVwiIHwgXCJzY291dFwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIFJvbGVEZWYge1xuICBpZDogUm9sZTtcbiAgcnU6IHN0cmluZztcbiAgZW1vamk6IHN0cmluZztcbiAgZGVzYzogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgUk9MRV9ERUZTOiBSb2xlRGVmW10gPSBbXG4gIHsgaWQ6IFwiXCIsIHJ1OiBcIlx1MDQxMVx1MDQzNVx1MDQzNyBcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzhcIiwgZW1vamk6IFwiXHUyNzk2XCIsIGRlc2M6IFwiXHUwNDFFXHUwNDMxXHUwNDRCXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIgfSxcbiAgeyBpZDogXCJsZWFkZXJcIiwgcnU6IFwiXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXCIsIGVtb2ppOiBcIlx1RDgzRFx1REMwRVwiLCBkZXNjOiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0QgXHUwNDM3XHUwNDMwIFx1MDQ0MVx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzQSBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzUgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzOFx1MDQzQlx1MDQzQVx1MDQzNS5cIiB9LFxuICB7IGlkOiBcInNlbnRpbmVsXCIsIHJ1OiBcIlx1MDQxNFx1MDQzRVx1MDQzN1x1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOVwiLCBlbW9qaTogXCJcdUQ4M0RcdUREMkRcIiwgZGVzYzogXCJcdTA0MjFcdTA0NDJcdTA0M0VcdTA0MzhcdTA0NDIgXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzNSBcdTA0M0RcdTA0MzAgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MDQzOCBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0NEJcdTA0M0MgXHUwNDQ3XHUwNDQzXHUwNDM1XHUwNDQyIFx1MDQzMlx1MDQ0MFx1MDQzMFx1MDQzM1x1MDQzRVx1MDQzMiAoXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQzXHUwNDQxIDE0KS5cIiB9LFxuICB7IGlkOiBcIm5hbm55XCIsIHJ1OiBcIlx1MDQxRFx1MDQ0Rlx1MDQzRFx1MDQ0Q1x1MDQzQVx1MDQzMFwiLCBlbW9qaTogXCJcdUQ4M0VcdURERjhcIiwgZGVzYzogXCJcdTA0MTRcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzhcdTA0NDIgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDRGXHUwNDQyIFx1MDQzMiA4IFx1MDQzMVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0NSBcdTA0MzggXHUwNDQzXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQ0NSBcdTA0MzIgXHUwNDMzXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDQzLlwiIH0sXG4gIHsgaWQ6IFwic2NvdXRcIiwgcnU6IFwiXHUwNDIwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDM1XHUwNDM0XHUwNDQ3XHUwNDM4XHUwNDNBXCIsIGVtb2ppOiBcIlx1RDgzRVx1RERFRFwiLCBkZXNjOiBcIlx1MDQxN1x1MDQzMFx1MDQzRlx1MDQzRVx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMsIFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMlx1MDQzRFx1MDQzOCBcdTA0MzggXHUwNDQzXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDM4XHUwNDRGIFx1MDQzOCBcdTA0MzRcdTA0MzVcdTA0M0JcdTA0MzhcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDRDXHUwNDRFIFx1MDQ0MSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0M0VcdTA0M0MuXCIgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiByb2xlT2YoaDogYW55KTogUm9sZSB7XG4gIGNvbnN0IHYgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucm9sZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICByZXR1cm4gUk9MRV9ERUZTLnNvbWUoKHIpID0+IHIuaWQgPT09IHYpID8gKHYgYXMgUm9sZSkgOiBcIlwiO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcm9sZURlZk9mKHJvbGU6IFJvbGUpOiBSb2xlRGVmIHtcbiAgcmV0dXJuIFJPTEVfREVGUy5maW5kKChyKSA9PiByLmlkID09PSByb2xlKSA/PyBST0xFX0RFRlNbMF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRSb2xlKGg6IGFueSwgcm9sZTogUm9sZSk6IHZvaWQge1xuICB0cnkge1xuICAgIGlmIChyb2xlID09PSBcIlwiKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucm9sZSwgdW5kZWZpbmVkKTtcbiAgICBlbHNlIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yb2xlLCByb2xlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuLy8gLS0tLSBNb29kIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IHR5cGUgTW9vZCA9IFwiaW5zcGlyZWRcIiB8IFwiY2FsbVwiIHwgXCJ0aXJlZFwiIHwgXCJzYWRcIjtcblxuZXhwb3J0IGNvbnN0IE1PT0RfREVGUzogUmVjb3JkPE1vb2QsIHsgcnU6IHN0cmluZzsgZW1vamk6IHN0cmluZyB9PiA9IHtcbiAgaW5zcGlyZWQ6IHsgcnU6IFwiXHUwNDEyXHUwNDNFXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDQ4XHUwNDM1XHUwNDMyXHUwNDNCXHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1MjcyOFwiIH0sXG4gIGNhbG06IHsgcnU6IFwiXHUwNDIxXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDM5XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzQ1x1REYzRlwiIH0sXG4gIHRpcmVkOiB7IHJ1OiBcIlx1MDQyM1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0RcdURFMzRcIiB9LFxuICBzYWQ6IHsgcnU6IFwiXHUwNDEzXHUwNDQwXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIC8gXHUwNDE3XHUwNDNCXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REUyMFwiIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gbW9vZE9mKGg6IGFueSk6IE1vb2Qge1xuICBjb25zdCB2ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vb2QpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgcmV0dXJuIHYgPT09IFwiaW5zcGlyZWRcIiB8fCB2ID09PSBcImNhbG1cIiB8fCB2ID09PSBcInRpcmVkXCIgfHwgdiA9PT0gXCJzYWRcIiA/IHYgOiBcImNhbG1cIjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldE1vb2QoaDogYW55LCBtb29kOiBNb29kKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb29kKSAhPT0gbW9vZCkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vb2QsIG1vb2QpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBjb2xkTm93KGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuY29sZCk7XG4gICAgcmV0dXJuIHR5cGVvZiB0ID09PSBcIm51bWJlclwiICYmIERhdGUubm93KCkgLSB0IDwgNjAwMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVNb29kKFxuICBoOiBhbnksXG4gIGN0eDogeyBuaWdodDogYm9vbGVhbjsgbmVhckZyaWVuZDogYm9vbGVhbjsgb3duZXJOZWFyOiBib29sZWFuIH0sXG4pOiBNb29kIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICBjb25zdCBocEZyYWMgPSBocC5jdXIgLyBNYXRoLm1heCgxLCBocC5tYXgpO1xuICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICBjb25zdCBodXJ0ID0gbm93IC0gUy5nZXROdW0oaCwgUy5LLmh1cnRBdCwgMCkgPCAxMjAwMDA7XG4gIGNvbnN0IGdydWRnZSA9IGFjdGl2ZUdydWRnZU9mKGgpID4gMC4xNTtcbiAgY29uc3QgY29sZCA9IGNvbGROb3coaCk7XG4gIGNvbnN0IGxvdmVkID0gbm93IC0gUy5nZXROdW0oaCwgUy5LLmxvdmVkQXQsIDApIDwgMTgwMDAwO1xuICBjb25zdCBzbGVwdCA9IG5vdyAtIFMuZ2V0TnVtKGgsIFMuSy5zbGVwdEF0LCAwKSA8IDYwMDAwMDtcbiAgY29uc3Qgd2Fsa2VkID0gbm93IC0gUy5nZXROdW0oaCwgUy5LLndhbGtlZEF0LCAwKSA8IDMwMDAwMDtcblxuICAvLyBTYWQgLyBhbmdyeTogcGFpbiwgaW5zdWx0LCBjb2xkLCBodW5nZXIsIHRoaXJzdCwgbG9uZWxpbmVzcy5cbiAgbGV0IHNhZCA9IDA7XG4gIGlmIChodXJ0KSBzYWQgKz0gMjU7XG4gIGlmIChncnVkZ2UpIHNhZCArPSAyMDtcbiAgaWYgKGNvbGQpIHNhZCArPSAxNTtcbiAgaWYgKGhwRnJhYyA8IDAuMzUpIHNhZCArPSAyMDtcbiAgaWYgKHRoaXJzdCA8IDI1KSBzYWQgKz0gMjA7XG4gIGlmIChTLmlzVGFtZWQoaCkgJiYgIWN0eC5vd25lck5lYXIgJiYgIWN0eC5uZWFyRnJpZW5kKSBzYWQgKz0gMTU7XG4gIGlmIChsb3ZlZCB8fCBzbGVwdCB8fCB3YWxrZWQpIHNhZCA9IE1hdGgubWF4KDAsIHNhZCAtIDQ1KTtcbiAgaWYgKHNhZCA+PSAzMCkgcmV0dXJuIFwic2FkXCI7XG5cbiAgLy8gVGlyZWQ6IG5pZ2h0IHdpdGhvdXQgcmVzdCwgbG93IHN0YW1pbmEsIGxvdyBoZWFsdGguXG4gIGxldCB0aXJlZCA9IDA7XG4gIGlmIChjdHgubmlnaHQgJiYgUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApID09PSAwKSB0aXJlZCArPSAyMDtcbiAgaWYgKHN0IDwgMjUpIHRpcmVkICs9IDI1O1xuICBpZiAoaHBGcmFjIDwgMC41KSB0aXJlZCArPSAxMDtcbiAgaWYgKGN0eC5uaWdodCkgdGlyZWQgKz0gNTtcbiAgaWYgKGxvdmVkIHx8IHNsZXB0KSB0aXJlZCA9IE1hdGgubWF4KDAsIHRpcmVkIC0gMjUpO1xuICBpZiAodGlyZWQgPj0gMjUpIHJldHVybiBcInRpcmVkXCI7XG5cbiAgLy8gSW5zcGlyZWQ6IHdlbGwgZmVkLCBoZWFsdGh5LCBsb3ZlZCBhbmQgaW4gZ29vZCBjb21wYW55IGR1cmluZyB0aGUgZGF5LlxuICBpZiAoXG4gICAgIWN0eC5uaWdodCAmJlxuICAgIGhwRnJhYyA+PSAwLjggJiZcbiAgICB0aGlyc3QgPj0gNjAgJiZcbiAgICAhY29sZCAmJlxuICAgICFodXJ0ICYmXG4gICAgc3QgPj0gNDAgJiZcbiAgICAobG92ZWQgfHwgY3R4Lm93bmVyTmVhciB8fCBjdHgubmVhckZyaWVuZClcbiAgKSB7XG4gICAgcmV0dXJuIFwiaW5zcGlyZWRcIjtcbiAgfVxuICByZXR1cm4gXCJjYWxtXCI7XG59XG5cbi8vIC0tLS0gTGltaXRlZCBtZW1vcnkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IE1FTV9NQVggPSA4O1xuY29uc3QgTUVNX1RUTCA9IDMgKiAyNCAqIDM2MDAgKiAxMDAwOyAvLyBldmVudHMgZmFkZSBhZnRlciAzIGRheXNcbmNvbnN0IEdSVURHRV9NUyA9IDEwICogNjAgKiAxMDAwOyAvLyBhbiBpbnN1bHQgZmFkZXMgaW4gYWJvdXQgMTAgbWludXRlc1xuY29uc3QgUE1FTV9NQVggPSA1O1xuY29uc3QgUE1FTV9UVEwgPSAxNCAqIDI0ICogMzYwMCAqIDEwMDA7XG5cbmV4cG9ydCBjb25zdCBNRU1fUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGZhdjogXCJcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzhcdTA0M0IoXHUwNDMwKSBcdTA0M0JcdTA0NEVcdTA0MzFcdTA0MzhcdTA0M0NcdTA0NEJcdTA0M0MgXHUwNDNCXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDQxXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDNDXCIsXG4gIHNhdmVkOiBcIlx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MShcdTA0M0JcdTA0MzApIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNSBcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEZcIixcbiAgaGl0OiBcIlx1MDQ0M1x1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQzQihcdTA0MzApXCIsXG4gIGxlZnQ6IFwiXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDNCKFx1MDQzMCkgXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQzNFx1MDQzRVx1MDQzNlx1MDQzNFx1MDQ1MVx1MDQzQ1wiLFxuICB0YW1lZDogXCJcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzhcdTA0M0IoXHUwNDMwKVwiLFxuICBwbGF5OiBcIlx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzQihcdTA0MzApXCIsXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIE1lbUV2ZW50IHtcbiAgazogc3RyaW5nO1xuICBwPzogc3RyaW5nO1xuICB0OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBQbWVtIHtcbiAgZmVkOiBudW1iZXI7XG4gIHNhdmVkOiBudW1iZXI7XG4gIGhpdFQ6IG51bWJlcjtcbiAgaGl0czogbnVtYmVyO1xuICBsZWZ0VDogbnVtYmVyO1xuICB0YW1lZDogYm9vbGVhbjtcbiAgbGFzdDogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWVtT2YoaDogYW55KTogTWVtRXZlbnRbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1lbSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgICByZXR1cm4gYXJyXG4gICAgICAuZmlsdGVyKChlOiBhbnkpID0+IGUgJiYgdHlwZW9mIGUuayA9PT0gXCJzdHJpbmdcIiAmJiB0eXBlb2YgZS50ID09PSBcIm51bWJlclwiICYmIG5vdyAtIGUudCA8IE1FTV9UVEwpXG4gICAgICAuc2xpY2UoLU1FTV9NQVgpIGFzIE1lbUV2ZW50W107XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlTWVtKGg6IGFueSwgbGlzdDogTWVtRXZlbnRbXSk6IHZvaWQge1xuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tZW0sIGxpc3QubGVuZ3RoID4gMCA/IEpTT04uc3RyaW5naWZ5KGxpc3Quc2xpY2UoLU1FTV9NQVgpKSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRNZW0oaDogYW55LCBraW5kOiBzdHJpbmcsIHBsYXllcklkPzogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IG1lbU9mKGgpO1xuICAgIGxpc3QucHVzaCh7IGs6IGtpbmQsIHA6IHBsYXllcklkLCB0OiBEYXRlLm5vdygpIH0pO1xuICAgIHNhdmVNZW0oaCwgbGlzdCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNNZW0oaDogYW55LCBraW5kOiBzdHJpbmcsIHBsYXllcklkPzogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiBtZW1PZihoKS5zb21lKChlKSA9PiBlLmsgPT09IGtpbmQgJiYgKHBsYXllcklkID09PSB1bmRlZmluZWQgfHwgZS5wID09PSBwbGF5ZXJJZCkpO1xufVxuXG5mdW5jdGlvbiBwbWVtT2YoaDogYW55KTogUmVjb3JkPHN0cmluZywgUG1lbT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wbWVtKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiB7fTtcbiAgICBjb25zdCBvYmogPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFvYmogfHwgdHlwZW9mIG9iaiAhPT0gXCJvYmplY3RcIikgcmV0dXJuIHt9O1xuICAgIHJldHVybiBvYmogYXMgUmVjb3JkPHN0cmluZywgUG1lbT47XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7fTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlUG1lbShoOiBhbnksIG1hcDogUmVjb3JkPHN0cmluZywgUG1lbT4pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgIGxldCBrZXlzID0gT2JqZWN0LmtleXMobWFwKS5maWx0ZXIoKGspID0+IG5vdyAtIChtYXBba10ubGFzdCA/PyAwKSA8IFBNRU1fVFRMKTtcbiAgICBpZiAoa2V5cy5sZW5ndGggPiBQTUVNX01BWCkge1xuICAgICAga2V5cy5zb3J0KChhLCBiKSA9PiAobWFwW2JdLmxhc3QgPz8gMCkgLSAobWFwW2FdLmxhc3QgPz8gMCkpO1xuICAgICAga2V5cyA9IGtleXMuc2xpY2UoMCwgUE1FTV9NQVgpO1xuICAgIH1cbiAgICBjb25zdCBvdXQ6IFJlY29yZDxzdHJpbmcsIFBtZW0+ID0ge307XG4gICAgZm9yIChjb25zdCBrIG9mIGtleXMpIG91dFtrXSA9IG1hcFtrXTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucG1lbSwga2V5cy5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkob3V0KSA6IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGJ1bXBQbWVtKGg6IGFueSwgcGxheWVySWQ6IHN0cmluZywgZm46IChlOiBQbWVtKSA9PiB2b2lkKTogdm9pZCB7XG4gIGNvbnN0IG1hcCA9IHBtZW1PZihoKTtcbiAgY29uc3QgZTogUG1lbSA9IG1hcFtwbGF5ZXJJZF0gPz8geyBmZWQ6IDAsIHNhdmVkOiAwLCBoaXRUOiAwLCBoaXRzOiAwLCBsZWZ0VDogMCwgdGFtZWQ6IGZhbHNlLCBsYXN0OiAwIH07XG4gIGZuKGUpO1xuICBlLmxhc3QgPSBEYXRlLm5vdygpO1xuICBtYXBbcGxheWVySWRdID0gZTtcbiAgc2F2ZVBtZW0oaCwgbWFwKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZEZhdm9yaXRlKGg6IGFueSwgcGxheWVySWQ6IHN0cmluZyk6IHZvaWQge1xuICByZWNvcmRNZW0oaCwgXCJmYXZcIiwgcGxheWVySWQpO1xuICBTLnNldE51bShoLCBTLksubG92ZWRBdCwgRGF0ZS5ub3coKSk7XG4gIGJ1bXBQbWVtKGgsIHBsYXllcklkLCAoZSkgPT4ge1xuICAgIGUuZmVkKys7XG4gICAgLy8gQSBmYXZvdXJpdGUgdHJlYXQgY2xlYXJzIHRoZSBncnVkZ2UgYXQgb25jZS5cbiAgICBlLmhpdHMgPSAwO1xuICAgIGUuaGl0VCA9IDA7XG4gIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkU2F2ZWQoaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gIHJlY29yZE1lbShoLCBcInNhdmVkXCIsIHBsYXllcklkKTtcbiAgUy5zZXROdW0oaCwgUy5LLmxvdmVkQXQsIERhdGUubm93KCkpO1xuICBidW1wUG1lbShoLCBwbGF5ZXJJZCwgKGUpID0+IHtcbiAgICBlLnNhdmVkKys7XG4gIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkSGl0KGg6IGFueSwgcGxheWVySWQ6IHN0cmluZyk6IHZvaWQge1xuICByZWNvcmRNZW0oaCwgXCJoaXRcIiwgcGxheWVySWQpO1xuICBTLnNldE51bShoLCBTLksuaHVydEF0LCBEYXRlLm5vdygpKTtcbiAgYnVtcFBtZW0oaCwgcGxheWVySWQsIChlKSA9PiB7XG4gICAgZS5oaXRzID0gTWF0aC5taW4oNSwgZS5oaXRzICsgMSk7XG4gICAgZS5oaXRUID0gRGF0ZS5ub3coKTtcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRMZWZ0KGg6IGFueSwgcGxheWVySWQ6IHN0cmluZyk6IHZvaWQge1xuICByZWNvcmRNZW0oaCwgXCJsZWZ0XCIsIHBsYXllcklkKTtcbiAgYnVtcFBtZW0oaCwgcGxheWVySWQsIChlKSA9PiB7XG4gICAgZS5sZWZ0VCA9IERhdGUubm93KCk7XG4gIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkVGFtZWQoaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gIHJlY29yZE1lbShoLCBcInRhbWVkXCIsIHBsYXllcklkKTtcbiAgYnVtcFBtZW0oaCwgcGxheWVySWQsIChlKSA9PiB7XG4gICAgZS50YW1lZCA9IHRydWU7XG4gIH0pO1xufVxuXG4vLyAwLi4xOiBob3cgc3Ryb25nIHRoZSBncnVkZ2UgYWdhaW5zdCBvbmUgcGxheWVyIGlzIHJpZ2h0IG5vdy5cbmV4cG9ydCBmdW5jdGlvbiBncnVkZ2VPZihoOiBhbnksIHBsYXllcklkOiBzdHJpbmcpOiBudW1iZXIge1xuICBjb25zdCBlID0gcG1lbU9mKGgpW3BsYXllcklkXTtcbiAgaWYgKCFlIHx8ICFlLmhpdFQgfHwgZS5oaXRzIDw9IDApIHJldHVybiAwO1xuICBjb25zdCBhZ2UgPSBEYXRlLm5vdygpIC0gZS5oaXRUO1xuICBpZiAoYWdlID4gR1JVREdFX01TKSByZXR1cm4gMDtcbiAgY29uc3QgZGVjYXkgPSAxIC0gYWdlIC8gR1JVREdFX01TO1xuICByZXR1cm4gTWF0aC5taW4oMSwgZS5oaXRzICogMC40KSAqIGRlY2F5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWN0aXZlR3J1ZGdlT2YoaDogYW55KTogbnVtYmVyIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgbGV0IGJlc3QgPSAwO1xuICBmb3IgKGNvbnN0IHBpZCBvZiBPYmplY3Qua2V5cyhwbWVtT2YoaCkpKSB7XG4gICAgY29uc3QgZSA9IHBtZW1PZihoKVtwaWRdO1xuICAgIGlmICghZSB8fCAhZS5oaXRUIHx8IGUuaGl0cyA8PSAwKSBjb250aW51ZTtcbiAgICBjb25zdCBhZ2UgPSBub3cgLSBlLmhpdFQ7XG4gICAgaWYgKGFnZSA+IEdSVURHRV9NUykgY29udGludWU7XG4gICAgYmVzdCA9IE1hdGgubWF4KGJlc3QsIE1hdGgubWluKDEsIGUuaGl0cyAqIDAuNCkgKiAoMSAtIGFnZSAvIEdSVURHRV9NUykpO1xuICB9XG4gIHJldHVybiBiZXN0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWVtU3VtbWFyeShoOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBtYXAgPSBwbWVtT2YoaCk7XG4gIGxldCBmZWQgPSAwO1xuICBsZXQgc2F2ZWQgPSAwO1xuICBsZXQgaGl0cyA9IDA7XG4gIGxldCBsZWZ0ID0gMDtcbiAgZm9yIChjb25zdCBwaWQgb2YgT2JqZWN0LmtleXMobWFwKSkge1xuICAgIGNvbnN0IGUgPSBtYXBbcGlkXTtcbiAgICBpZiAoIWUpIGNvbnRpbnVlO1xuICAgIGZlZCArPSBlLmZlZCA/PyAwO1xuICAgIHNhdmVkICs9IGUuc2F2ZWQgPz8gMDtcbiAgICBpZiAoZS5oaXRUICYmIG5vdyAtIGUuaGl0VCA8IEdSVURHRV9NUykgaGl0cyArPSBlLmhpdHMgPz8gMDtcbiAgICBpZiAoZS5sZWZ0VCAmJiBub3cgLSBlLmxlZnRUIDwgMzYwMDAwMCkgbGVmdCsrO1xuICB9XG4gIHJldHVybiBgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDM4XHUwNDNDXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzQ1x1MDQ0MVx1MDQ0Mlx1MDQzMiAke2ZlZH0sIFx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOSAke3NhdmVkfSwgXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDM0ICR7aGl0c30sIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0OFx1MDQzNVx1MDQzRCBcdTA0M0ZcdTA0M0VcdTA0MzQgXHUwNDM0XHUwNDNFXHUwNDM2XHUwNDM0XHUwNDUxXHUwNDNDICR7bGVmdH1gO1xufVxuXG4vLyAtLS0tIFBsYWNlcyAoc2NvdXQgbWVtb3J5LCBtYXggNSBwZXIgaG9yc2UpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5jb25zdCBQTEFDRV9NQVggPSA1O1xuY29uc3QgUExBQ0VfVFRMID0gMzAgKiA2MCAqIDEwMDA7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGxhY2Uge1xuICBrOiBzdHJpbmc7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB6OiBudW1iZXI7XG4gIHQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBsYWNlc09mKGg6IGFueSk6IFBsYWNlW10ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wbGFjZXMpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gICAgcmV0dXJuIGFyclxuICAgICAgLmZpbHRlcigocDogYW55KSA9PiBwICYmIHR5cGVvZiBwLmsgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIHAueCA9PT0gXCJudW1iZXJcIiAmJiBub3cgLSBwLnQgPCBQTEFDRV9UVEwpXG4gICAgICAuc2xpY2UoLVBMQUNFX01BWCkgYXMgUGxhY2VbXTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVQbGFjZXMoaDogYW55LCBsaXN0OiBQbGFjZVtdKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnBsYWNlcywgbGlzdC5sZW5ndGggPiAwID8gSlNPTi5zdHJpbmdpZnkobGlzdC5zbGljZSgtUExBQ0VfTUFYKSkgOiB1bmRlZmluZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVtZW1iZXJQbGFjZShoOiBhbnksIGtpbmQ6IHN0cmluZywgbG9jOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBwbGFjZXNPZihoKTtcbiAgICBjb25zdCBuZWFyID0gbGlzdC5maW5kKChwKSA9PiBwLmsgPT09IGtpbmQgJiYgTWF0aC5oeXBvdChwLnggLSBsb2MueCwgcC56IC0gbG9jLnopIDwgNik7XG4gICAgY29uc3QgZW50cnk6IFBsYWNlID0geyBrOiBraW5kLCB4OiBsb2MueCwgeTogbG9jLnksIHo6IGxvYy56LCB0OiBEYXRlLm5vdygpIH07XG4gICAgaWYgKG5lYXIpIHtcbiAgICAgIG5lYXIueCA9IGVudHJ5Lng7XG4gICAgICBuZWFyLnkgPSBlbnRyeS55O1xuICAgICAgbmVhci56ID0gZW50cnkuejtcbiAgICAgIG5lYXIudCA9IGVudHJ5LnQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIGxpc3QucHVzaChlbnRyeSk7XG4gICAgfVxuICAgIHdoaWxlIChsaXN0Lmxlbmd0aCA+IFBMQUNFX01BWCkgbGlzdC5zaGlmdCgpO1xuICAgIHNhdmVQbGFjZXMoaCwgbGlzdCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBuZWFyZXN0UGxhY2UoaDogYW55LCBraW5kOiBzdHJpbmcsIHJhZGl1cyA9IDQ4KTogUGxhY2UgfCB1bmRlZmluZWQge1xuICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICBsZXQgYmVzdDogUGxhY2UgfCB1bmRlZmluZWQ7XG4gIGxldCBiZXN0RCA9IHJhZGl1cztcbiAgZm9yIChjb25zdCBwIG9mIHBsYWNlc09mKGgpKSB7XG4gICAgaWYgKHAuayAhPT0ga2luZCkgY29udGludWU7XG4gICAgY29uc3QgZCA9IE1hdGguaHlwb3QocC54IC0gbG9jLngsIHAueiAtIGxvYy56KTtcbiAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICBiZXN0RCA9IGQ7XG4gICAgICBiZXN0ID0gcDtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGJlc3Q7XG59XG5cbi8vIEEgc2NvdXQgc2hhcmVzIHJlbWVtYmVyZWQgcGxhY2VzIHdpdGggdGhlIGhlcmQgYXJvdW5kIGl0LlxuZXhwb3J0IGZ1bmN0aW9uIHNoYXJlUGxhY2VzKGZyb206IGFueSwgZGltOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gcGxhY2VzT2YoZnJvbSk7XG4gICAgaWYgKGxpc3QubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3Qgb3RoZXJzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGZyb20ubG9jYXRpb24sIG1heERpc3RhbmNlOiAyNCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgIGZvciAoY29uc3QgbyBvZiBvdGhlcnMpIHtcbiAgICAgIGlmIChvLmlkID09PSBmcm9tLmlkKSBjb250aW51ZTtcbiAgICAgIGZvciAoY29uc3QgcCBvZiBsaXN0KSByZW1lbWJlclBsYWNlKG8sIHAuaywgeyB4OiBwLngsIHk6IHAueSwgejogcC56IH0pO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuLy8gLS0tLSBMZWFybmVkIGNvbW1hbmRzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGNvbnN0IENNRF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgZm9sbG93OiBcIlx1MDQxOFx1MDQzNFx1MDQ0Mlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIixcbiAgc3RheTogXCJcdTA0MjFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDQxXHUwNDRDXCIsXG4gIGNhbGw6IFwiXHUwNDFFXHUwNDQyXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDNBIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDNcIixcbiAgZmx5OiBcIlx1MDQxMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwXCIsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gY29tbWFuZHNPZihoOiBhbnkpOiBzdHJpbmdbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmNtZCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgcmV0dXJuIGFyci5maWx0ZXIoKGM6IGFueSkgPT4gdHlwZW9mIGMgPT09IFwic3RyaW5nXCIgJiYgQ01EX1JVW2NdKS5zbGljZSgwLCA4KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRDb21tYW5kKGg6IGFueSwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIUNNRF9SVVtpZF0pIHJldHVybjtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gY29tbWFuZHNPZihoKTtcbiAgICBpZiAobGlzdC5pbmNsdWRlcyhpZCkpIHJldHVybjtcbiAgICBsaXN0LnB1c2goaWQpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jbWQsIEpTT04uc3RyaW5naWZ5KGxpc3Quc2xpY2UoMCwgOCkpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuLy8gLS0tLSBNYXJrZXQgcHJpY2UgYnJlYWtkb3duIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGludGVyZmFjZSBQcmljZUxpbmUge1xuICBydTogc3RyaW5nO1xuICB2OiBudW1iZXI7XG4gIG5vdGU/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUHJpY2VSZXN1bHQge1xuICB0b3RhbDogbnVtYmVyO1xuICBsaW5lczogUHJpY2VMaW5lW107XG4gIGdyb29tZWQ6IGJvb2xlYW47XG59XG5cbmNvbnN0IFRSQUlUX1BSSUNFOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge1xuICBicmF2ZTogMixcbiAgZmFzdDogMixcbiAgZnJpZW5kbHk6IDIsXG4gIGNhbG06IDEsXG4gIHNoeTogMCxcbiAgc3R1YmJvcm46IC0xLFxufTtcblxuY29uc3QgTU9PRF9QUklDRTogUmVjb3JkPE1vb2QsIG51bWJlcj4gPSB7XG4gIGluc3BpcmVkOiAyLFxuICBjYWxtOiAwLFxuICB0aXJlZDogLTEsXG4gIHNhZDogLTIsXG59O1xuXG4vLyB2MS44OiB0cmFuc3BhcmVudCBwcmljZSA9IGJyZWVkICsgdHJhaW5pbmcgKyB0cnVzdCArIHRyYWl0ICsgbW9vZCArXG4vLyBjb21tYW5kcyArIGdyZWVuIGJvbnVzIGZvciBhIHdlbGwtZ3Jvb21lZCBob3JzZS5cbmV4cG9ydCBmdW5jdGlvbiBwcmljZUJyZWFrZG93bihoOiBhbnkpOiBQcmljZVJlc3VsdCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGNvbnN0IGxpbmVzOiBQcmljZUxpbmVbXSA9IFtdO1xuICBjb25zdCBiYXNlID0gYnIgPyAxMCArIE1hdGgucm91bmQoKGJyLmhlYWx0aFswXSArIGJyLmhlYWx0aFsxXSkgLyA4KSA6IDg7XG4gIGxpbmVzLnB1c2goeyBydTogYFx1MDQxRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMCBcdTAwQUIke2JyID8gYnIubmFtZS5ydSA6IFMuYnJlZWRMYWJlbChoKX1cdTAwQkJgLCB2OiBiYXNlIH0pO1xuXG4gIGNvbnN0IGx2bCA9IE1hdGgubWluKDYsIE1hdGguZmxvb3IoUy5nZXROdW0oaCwgUy5LLnhwLCAwKSAvIDEwKSk7XG4gIGxpbmVzLnB1c2goeyBydTogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDdcdTA0M0FcdTA0MzBcIiwgdjogbHZsIH0pO1xuXG4gIGNvbnN0IHRydXN0ID0gTWF0aC5yb3VuZChTLmJvbmRPZihoKSkgKiAyO1xuICBsaW5lcy5wdXNoKHsgcnU6IGBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9YCwgdjogdHJ1c3QgfSk7XG5cbiAgY29uc3QgdHIgPSBTLnRyYWl0T2YoaCk7XG4gIGNvbnN0IHRyYWl0ViA9IFRSQUlUX1BSSUNFW3RyLmlkXSA/PyAwO1xuICBsaW5lcy5wdXNoKHsgcnU6IGBcdTA0MjVcdTA0MzBcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzVcdTA0NDA6ICR7dHIucnV9YCwgdjogdHJhaXRWIH0pO1xuXG4gIGNvbnN0IG1vb2QgPSBtb29kT2YoaCk7XG4gIGNvbnN0IG1vb2RWID0gTU9PRF9QUklDRVttb29kXTtcbiAgbGluZXMucHVzaCh7IHJ1OiBgXHUwNDFEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiAke01PT0RfREVGU1ttb29kXS5ydX1gLCB2OiBtb29kViB9KTtcblxuICBjb25zdCBjbWRzID0gY29tbWFuZHNPZihoKTtcbiAgbGluZXMucHVzaCh7IHJ1OiBgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDRCOiAke2NtZHMubGVuZ3RoID4gMCA/IGNtZHMubWFwKChjKSA9PiBDTURfUlVbY10pLmpvaW4oXCIsIFwiKSA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCwgdjogY21kcy5sZW5ndGggfSk7XG5cbiAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICBjb25zdCBncm9vbWVkID1cbiAgICBocC5jdXIgPj0gaHAubWF4ICogMC45NSAmJlxuICAgICFjb2xkTm93KGgpICYmXG4gICAgaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgIT09IHRydWUgJiZcbiAgICAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikgJiZcbiAgICBTLmJvbmRPZihoKSA+PSAzICYmXG4gICAgKG1vb2QgPT09IFwiaW5zcGlyZWRcIiB8fCBtb29kID09PSBcImNhbG1cIik7XG4gIGxpbmVzLnB1c2goeyBydTogXCJcdTA0MjNcdTA0NDVcdTA0M0VcdTA0MzZcdTA0MzVcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIsIHY6IGdyb29tZWQgPyAzIDogMCwgbm90ZTogZ3Jvb21lZCA/IFwiXHUwNDM3XHUwNDM1XHUwNDNCXHUwNDUxXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMVx1MDQzRVx1MDQzRFx1MDQ0M1x1MDQ0MVwiIDogdW5kZWZpbmVkIH0pO1xuXG4gIGNvbnN0IHRvdGFsID0gTWF0aC5tYXgoMywgbGluZXMucmVkdWNlKChzLCBsKSA9PiBzICsgbC52LCAwKSk7XG4gIHJldHVybiB7IHRvdGFsLCBsaW5lcywgZ3Jvb21lZCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGxheWVyTmVhckdlbmVyaWMoaDogYW55LCBpZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHdvcmxkLmdldEFsbFBsYXllcnMoKS5zb21lKChwKSA9PiBwLmlkID09PSBpZCk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuIiwgImltcG9ydCB7IHN5c3RlbSwgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGJyZWVkT2ZFbnRpdHkgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHtcbiAgYWRkQ29tbWFuZCxcbiAgY29tcHV0ZU1vb2QsXG4gIGdydWRnZU9mLFxuICBoYXNNZW0sXG4gIG1vb2RPZixcbiAgbmVhcmVzdFBsYWNlLFxuICByZWNvcmRMZWZ0LFxuICByZWNvcmRUYW1lZCxcbiAgcmVtZW1iZXJQbGFjZSxcbiAgcm9sZU9mLFxuICBzZXRNb29kLFxuICBzaGFyZVBsYWNlcyxcbn0gZnJvbSBcIi4vYWlcIjtcblxuLy8gdjEuNiBoZXJkIGJlaGF2aW91cjogbGVhZGVyLCBtb3RoZXIsIGZlYXIsIHJlc3Qvc2xlZXAsIHdlYXRoZXIsIG93bmVyXG4vLyByZWNvZ25pdGlvbiBhbmQgc2VsZi1mZWVkaW5nLiBCbG9jayBzY2FucyBhcmUgY2FjaGVkIHBlciBob3JzZSBzbyB0aGUgc2FtZVxuLy8gYXJlYSBpcyBub3QgY2hlY2tlZCBhZ2FpbiBhbmQgYWdhaW4uXG5cbnR5cGUgV2VhdGhlciA9IFwiY2xlYXJcIiB8IFwicmFpblwiIHwgXCJ0aHVuZGVyXCI7XG5cbmNvbnN0IHdlYXRoZXJCeURpbSA9IG5ldyBNYXA8c3RyaW5nLCBXZWF0aGVyPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gaW5pdFdlYXRoZXIoKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKHdvcmxkLmFmdGVyRXZlbnRzIGFzIGFueSkud2VhdGhlckNoYW5nZT8uc3Vic2NyaWJlKChldjogYW55KSA9PiB7XG4gICAgICBjb25zdCBkaW0gPSBldj8uZGltZW5zaW9uO1xuICAgICAgaWYgKCFkaW0pIHJldHVybjtcbiAgICAgIGNvbnN0IHcgPSBTdHJpbmcoZXYubmV3V2VhdGhlciA/PyBcIlwiKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgd2VhdGhlckJ5RGltLnNldChkaW0uaWQsIHcuaW5jbHVkZXMoXCJ0aHVuZGVyXCIpID8gXCJ0aHVuZGVyXCIgOiB3LmluY2x1ZGVzKFwicmFpblwiKSA/IFwicmFpblwiIDogXCJjbGVhclwiKTtcbiAgICB9KTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiaW5pdFdlYXRoZXJcIiwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHdlYXRoZXJPZihkaW06IGFueSk6IFdlYXRoZXIge1xuICB0cnkge1xuICAgIHJldHVybiB3ZWF0aGVyQnlEaW0uZ2V0KGRpbS5pZCkgPz8gXCJjbGVhclwiO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJjbGVhclwiO1xuICB9XG59XG5cbi8vIC0tLS0gdjEuNzogd2ludGVyLCB0cmVlcywgY29sZCwgbmFtZSBjYWxsIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IExFQUZfQkxPQ0tTID0gW1xuICBcIm1pbmVjcmFmdDpvYWtfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmJpcmNoX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpzcHJ1Y2VfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0Omp1bmdsZV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6YWNhY2lhX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpkYXJrX29ha19sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6bWFuZ3JvdmVfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmNoZXJyeV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6YXphbGVhX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDphemFsZWFfbGVhdmVzX2Zsb3dlcmVkXCIsXG5dO1xuXG5jb25zdCBTTk9XX0JMT0NLUyA9IFtcbiAgXCJtaW5lY3JhZnQ6c25vd19sYXllclwiLFxuICBcIm1pbmVjcmFmdDpzbm93XCIsXG4gIFwibWluZWNyYWZ0OnBvd2Rlcl9zbm93XCIsXG4gIFwibWluZWNyYWZ0OmljZVwiLFxuICBcIm1pbmVjcmFmdDpwYWNrZWRfaWNlXCIsXG4gIFwibWluZWNyYWZ0OmJsdWVfaWNlXCIsXG4gIFwibWluZWNyYWZ0OmZyb3N0ZWRfaWNlXCIsXG5dO1xuXG5leHBvcnQgY29uc3QgV0FSTV9CTE9DS1MgPSBbXCJoczpzdGFsbFwiLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiLCBcIm1pbmVjcmFmdDpzb3VsX2NhbXBmaXJlXCJdO1xuXG4vLyBXaW50ZXIgaXMgZGV0ZWN0ZWQgYnkgbmVhcmJ5IHNub3cgYW5kIGljZSBibG9ja3MgKHRoZSBzdGFibGUgQVBJIGhhcyBubyBiaW9tZSBjYWxsKS5cbmV4cG9ydCBmdW5jdGlvbiBpc1dpbnRlckF0KGg6IGFueSk6IGJvb2xlYW4ge1xuICByZXR1cm4gY2FjaGVkRmluZChoLCBcInNub3dcIiwgU05PV19CTE9DS1MsIDMsIC0xLCAxKSAhPT0gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGFzV2ludGVyc2hvZShoOiBhbnkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpID09PSBcImhzOndpbnRlcl9ob3JzZXNob2VcIjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0NvbGQoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jb2xkKTtcbiAgICByZXR1cm4gdHlwZW9mIHQgPT09IFwibnVtYmVyXCIgJiYgRGF0ZS5ub3coKSAtIHQgPCA2MDAwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5mdW5jdGlvbiBub3RpZnlPd25lcihoOiBhbnksIHRleHQ6IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIW93bmVySWQpIHJldHVybjtcbiAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgIGlmICghbyB8fCAhby5kaW1lbnNpb24gfHwgby5kaW1lbnNpb24uaWQgIT09IGguZGltZW5zaW9uLmlkKSByZXR1cm47XG4gICAgY29uc3QgZCA9IE1hdGguc3FydCgoby5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54KSAqKiAyICsgKG8ubG9jYXRpb24ueiAtIGgubG9jYXRpb24ueikgKiogMik7XG4gICAgaWYgKGQgPD0gMjApIChvIGFzIGFueSkub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/Lih0ZXh0KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhdGNoQ29sZChoOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuY29sZCwgRGF0ZS5ub3coKSk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndhcm0sIDApO1xuICAgIC8vIHYxLjggbWVtb3J5OiBhbiBvd25lciB3aG8gbGVmdCB0aGUgaG9yc2UgaW4gdGhlIHJhaW4gaXMgcmVtZW1iZXJlZC5cbiAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKG93bmVySWQpIHtcbiAgICAgIGxldCBvd25lckZhciA9IHRydWU7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgICAgICBpZiAobyAmJiBvLmRpbWVuc2lvbiAmJiBvLmRpbWVuc2lvbi5pZCA9PT0gaC5kaW1lbnNpb24uaWQpIHtcbiAgICAgICAgICBvd25lckZhciA9IE1hdGguc3FydCgoby5sb2NhdGlvbi54IC0gaC5sb2NhdGlvbi54KSAqKiAyICsgKG8ubG9jYXRpb24ueiAtIGgubG9jYXRpb24ueikgKiogMikgPiAxNjtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG93bmVyRmFyID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmIChvd25lckZhcikgcmVjb3JkTGVmdChoLCBvd25lcklkKTtcbiAgICB9XG4gICAgbm90aWZ5T3duZXIoaCwgYFx1RDgzRVx1REQyNyAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDM0XHUwNDM4XHUwNDNCXHUwNDQxXHUwNDRGKFx1MDQzMFx1MDQ0MVx1MDQ0QykgXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQzNFx1MDQzRVx1MDQzNlx1MDQzNFx1MDQ1MVx1MDQzQyEgXHUwNDIxXHUwNDNFXHUwNDMzXHUwNDQwXHUwNDM1XHUwNDM5IFx1MDQzMiBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzlcdTA0M0JcdTA0MzUgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0M0ZcdTA0NDNcdTA0NDdcdTA0M0VcdTA0M0EgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyLmApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJjYXRjaENvbGRcIiwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGN1cmVDb2xkKGg6IGFueSwgaG93OiBcImhlcmJcIiB8IFwid2FybVwiKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmNvbGQsIHVuZGVmaW5lZCk7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndhcm0sIDApO1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4zLCB6OiBsb2MueiB9KTtcbiAgICBjb25zdCB3aHkgPSBob3cgPT09IFwiaGVyYlwiID8gXCJcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NEJcIiA6IFwiXHUwNDQyXHUwNDUxXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOVx1MDQzQlx1MDQzRVwiO1xuICAgIG5vdGlmeU93bmVyKGgsIGBcdUQ4M0RcdURDOUEgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzN1x1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMCEgXHUwNDFGXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDNFOiAke3doeX0uYCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImN1cmVDb2xkXCIsIGUpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGVzY2FwZVJlKHM6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBzLnJlcGxhY2UoL1suKis/XiR7fSgpfFtcXF1cXFxcXS9nLCBcIlxcXFwkJlwiKTtcbn1cblxuLy8gQSBob3JzZSBhbnN3ZXJzIHdoZW4gdGhlIHBsYXllciBjYWxscyBpdHMgbmFtZSBpbiBuZWFyYnkgY2hhdCAob3Igd2l0aFxuLy8gL3NjcmlwdGV2ZW50IGhzOmNhbGwgPG5hbWU+KS4gV29yZCBib3VuZHMga2VlcCBzaG9ydCBuYW1lcyBpbnNpZGUgb3RoZXJcbi8vIHdvcmRzIGZyb20gdHJpZ2dlcmluZyB0aGUgY2FsbC5cbmV4cG9ydCBmdW5jdGlvbiBvbkNoYXRDYWxsKHBsYXllcjogYW55LCBtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFwbGF5ZXIgfHwgdHlwZW9mIG1lc3NhZ2UgIT09IFwic3RyaW5nXCIpIHJldHVybjtcbiAgY29uc3QgdGV4dCA9IG1lc3NhZ2UudHJpbSgpLnRvTG93ZXJDYXNlKCk7XG4gIGlmICh0ZXh0Lmxlbmd0aCA8IDIpIHJldHVybjtcbiAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBob3JzZXMgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBsZXQgY2FsbGVkID0gMDtcbiAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgIGlmIChjYWxsZWQgPj0gNCkgYnJlYWs7XG4gICAgdHJ5IHtcbiAgICAgIGlmICghUy5pc1RhbWVkKGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJhdyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnIHx8IFwiXCIpO1xuICAgICAgY29uc3QgbmFtZSA9IHJhdy50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgICAgIGlmIChuYW1lLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcmUgPSBuZXcgUmVnRXhwKGAoXnxbXmEtelx1MDQzMC1cdTA0NEZcdTA0NTEwLTldKSR7ZXNjYXBlUmUobmFtZSl9KCR8W15hLXpcdTA0MzAtXHUwNDRGXHUwNDUxMC05XSlgLCBcImlcIik7XG4gICAgICBpZiAoIXJlLnRlc3QodGV4dCkpIGNvbnRpbnVlO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmNhbGwsIG5vdyArIDEyMDAwKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICAgIGFkZENvbW1hbmQoaCwgXCJjYWxsXCIpO1xuICAgICAgYnJhaW5zLmRlbGV0ZShoLmlkKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIGNhbGxlZCsrO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4oYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDQzXHUwNDQxXHUwNDNCXHUwNDRCXHUwNDQ4XHUwNDMwXHUwNDNCKFx1MDQzMCkgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzIFx1MDQzOCBcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzhcdTA0NDIhYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgaWYgKGNhbGxlZCA+IDApIHtcbiAgICB0cnkge1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0Q2hhdENhbGwoKTogdm9pZCB7XG4gIGNvbnN0IGhhbmRsZXIgPSAoZXY6IGFueSkgPT4ge1xuICAgIGNvbnN0IHNlbmRlciA9IGV2Py5zZW5kZXI7XG4gICAgY29uc3QgbXNnID0gU3RyaW5nKGV2Py5tZXNzYWdlID8/IFwiXCIpO1xuICAgIC8vIGJlZm9yZUV2ZW50cyBydW4gcmVhZC1vbmx5LCBzbyB0aGUgd29yayBpcyBtb3ZlZCB0byB0aGUgbmV4dCB0aWNrLlxuICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgb25DaGF0Q2FsbChzZW5kZXIsIG1zZyk7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwiY2hhdENhbGxcIiwgZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH07XG4gIHRyeSB7XG4gICAgY29uc3QgYWZ0ZXIgPSAod29ybGQgYXMgYW55KS5hZnRlckV2ZW50cz8uY2hhdFNlbmQ7XG4gICAgaWYgKGFmdGVyICYmIHR5cGVvZiBhZnRlci5zdWJzY3JpYmUgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgYWZ0ZXIuc3Vic2NyaWJlKGhhbmRsZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBiZWZvcmUgPSAod29ybGQgYXMgYW55KS5iZWZvcmVFdmVudHM/LmNoYXRTZW5kO1xuICAgIGlmIChiZWZvcmUgJiYgdHlwZW9mIGJlZm9yZS5zdWJzY3JpYmUgPT09IFwiZnVuY3Rpb25cIikgYmVmb3JlLnN1YnNjcmliZShoYW5kbGVyKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIC8vIGNoYXQgZXZlbnRzIGFyZSBub3QgaW4gdGhlIHN0YWJsZSAyLjAgdHlwZXM7IC9zY3JpcHRldmVudCBoczpjYWxsIHN0aWxsIHdvcmtzXG4gICAgbG9nRXJyb3IoXCJpbml0Q2hhdENhbGxcIiwgZSk7XG4gIH1cbn1cblxuY29uc3QgRk9BTF9GTFlfVEFHID0gXCJoc19mb2FsX2ZseVwiO1xuXG5mdW5jdGlvbiBzdGFydEZvYWxUYWtlb2ZmKGg6IGFueSwgbW9tOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGNvbnN0IG1sID0gbW9tLmxvY2F0aW9uO1xuICAgIGNvbnN0IGR4ID0gbWwueCAtIGxvYy54O1xuICAgIGNvbnN0IGR6ID0gbWwueiAtIGxvYy56O1xuICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeikgfHwgMTtcbiAgICBoLmFkZFRhZyhGT0FMX0ZMWV9UQUcpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBoLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIGguYXBwbHlJbXB1bHNlKHsgeDogKGR4IC8gbGVuKSAqIDAuMzUsIHk6IDAuNTUsIHo6IChkeiAvIGxlbikgKiAwLjM1IH0pO1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6aGVhcnRfcGFydGljbGVcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAwLjksIHo6IGxvYy56IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyBXaW5nZWQgZm9hbHMgbGVhcm4gdG8gZmx5OiB0aGV5IGhvcCBpbnRvIHRoZSBhaXIgd2hlbiB0aGUgbW90aGVyIGlzIGZseWluZ1xuLy8gYXdheSBhbmQgZ2xpZGUgYWZ0ZXIgaGVyLCB0aGVuIGxhbmQgcmlnaHQgYmVoaW5kIGhlci5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrRm9hbEZsaWdodCgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbRk9BTF9GTFlfVEFHXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbW9tSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmICghbW9tSWQgfHwgIVMuaXNCYWJ5KGgpKSB7XG4gICAgICAgICAgaC5yZW1vdmVUYWcoRk9BTF9GTFlfVEFHKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgbW9tOiBhbnk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgbW9tID0gd29ybGQuZ2V0RW50aXR5KG1vbUlkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgbW9tID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmICghbW9tIHx8ICFtb20uZGltZW5zaW9uIHx8IG1vbS5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkge1xuICAgICAgICAgIGgucmVtb3ZlVGFnKEZPQUxfRkxZX1RBRyk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgY29uc3QgbWwgPSBtb20ubG9jYXRpb247XG4gICAgICAgIGNvbnN0IGQzID0gTWF0aC5zcXJ0KChtbC54IC0gbG9jLngpICoqIDIgKyAobWwueSAtIGxvYy55KSAqKiAyICsgKG1sLnogLSBsb2MueikgKiogMik7XG4gICAgICAgIGlmIChkMyA8PSAyLjYgfHwgZDMgPiAyNikge1xuICAgICAgICAgIGgucmVtb3ZlVGFnKEZPQUxfRkxZX1RBRyk7XG4gICAgICAgICAgaC5jbGVhclZlbG9jaXR5KCk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgY29uc3QgZHggPSBtbC54IC0gbG9jLng7XG4gICAgICAgIGNvbnN0IGR6ID0gbWwueiAtIGxvYy56O1xuICAgICAgICBjb25zdCBsZW4gPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopIHx8IDE7XG4gICAgICAgIGNvbnN0IGxpZnQgPSBtbC55ID4gbG9jLnkgKyAwLjUgPyAwLjIgOiAtMC4xO1xuICAgICAgICBjb25zdCBjdXIgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICAgIGguYXBwbHlJbXB1bHNlKHtcbiAgICAgICAgICB4OiBNYXRoLm1heCgtMC4zLCBNYXRoLm1pbigwLjMsIChkeCAvIGxlbikgKiAwLjMgLSBjdXIueCkpLFxuICAgICAgICAgIHk6IE1hdGgubWF4KC0wLjMsIE1hdGgubWluKDAuMywgbGlmdCAtIGN1ci55KSksXG4gICAgICAgICAgejogTWF0aC5tYXgoLTAuMywgTWF0aC5taW4oMC4zLCAoZHogLyBsZW4pICogMC4zIC0gY3VyLnopKSxcbiAgICAgICAgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIC0tLS0gQ2FjaGVkIGJsb2NrIHNlYXJjaCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmludGVyZmFjZSBTY2FuRW50cnkge1xuICB0OiBudW1iZXI7XG4gIHE6IHN0cmluZztcbiAgcmVzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbn1cblxuY29uc3Qgc2NhbkNhY2hlID0gbmV3IE1hcDxzdHJpbmcsIFNjYW5FbnRyeT4oKTtcbmNvbnN0IFNDQU5fVFRMID0gNjAwMDtcblxuZXhwb3J0IGZ1bmN0aW9uIGNhY2hlZEZpbmQoXG4gIGg6IGFueSxcbiAga2luZDogc3RyaW5nLFxuICBpZHM6IHN0cmluZ1tdLFxuICByYWRpdXM6IG51bWJlcixcbiAgZHlNaW4gPSAtMixcbiAgZHlNYXggPSAyLFxuKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQge1xuICBsZXQga2V5OiBzdHJpbmc7XG4gIGxldCBxOiBzdHJpbmc7XG4gIGxldCBsb2M6IGFueTtcbiAgdHJ5IHtcbiAgICBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGtleSA9IGAke2guaWR9OiR7a2luZH1gO1xuICAgIHEgPSBgJHtNYXRoLmZsb29yKGxvYy54IC8gNCl9LCR7TWF0aC5mbG9vcihsb2MueSAvIDQpfSwke01hdGguZmxvb3IobG9jLnogLyA0KX1gO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IGhpdCA9IHNjYW5DYWNoZS5nZXQoa2V5KTtcbiAgaWYgKGhpdCAmJiBoaXQucSA9PT0gcSAmJiBub3cgLSBoaXQudCA8IFNDQU5fVFRMKSByZXR1cm4gaGl0LnJlcztcbiAgaWYgKHNjYW5DYWNoZS5zaXplID4gNzAwKSBzY2FuQ2FjaGUuY2xlYXIoKTtcbiAgbGV0IGJlc3Q6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkO1xuICBsZXQgYmVzdEQgPSBJbmZpbml0eTtcbiAgbGV0IGRpbTogYW55O1xuICB0cnkge1xuICAgIGRpbSA9IGguZGltZW5zaW9uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG4gIGNvbnN0IGJ4ID0gTWF0aC5mbG9vcihsb2MueCk7XG4gIGNvbnN0IGJ5ID0gTWF0aC5mbG9vcihsb2MueSk7XG4gIGNvbnN0IGJ6ID0gTWF0aC5mbG9vcihsb2Mueik7XG4gIGZvciAobGV0IGR4ID0gLXJhZGl1czsgZHggPD0gcmFkaXVzOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAtcmFkaXVzOyBkeiA8PSByYWRpdXM7IGR6KyspIHtcbiAgICAgIGNvbnN0IGQyID0gZHggKiBkeCArIGR6ICogZHo7XG4gICAgICBpZiAoZDIgPj0gYmVzdEQpIGNvbnRpbnVlO1xuICAgICAgZm9yIChsZXQgZHkgPSBkeU1pbjsgZHkgPD0gZHlNYXg7IGR5KyspIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogYnggKyBkeCwgeTogYnkgKyBkeSwgejogYnogKyBkeiB9KTtcbiAgICAgICAgICBpZiAoYiAmJiBpZHMuaW5jbHVkZXMoYi50eXBlSWQpKSB7XG4gICAgICAgICAgICBiZXN0RCA9IGQyO1xuICAgICAgICAgICAgYmVzdCA9IHsgeDogYnggKyBkeCArIDAuNSwgeTogYnkgKyBkeSwgejogYnogKyBkeiArIDAuNSB9O1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBjaHVuayBub3QgbG9hZGVkXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgc2NhbkNhY2hlLnNldChrZXksIHsgdDogbm93LCBxLCByZXM6IGJlc3QgfSk7XG4gIHJldHVybiBiZXN0O1xufVxuXG4vLyAtLS0tIE1vdmVtZW50IGhlbHBlcnMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5mdW5jdGlvbiBzdGVwVG93YXJkKGg6IGFueSwgdDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0sIHNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGNvbnN0IGR4ID0gdC54IC0gbG9jLng7XG4gICAgY29uc3QgZHogPSB0LnogLSBsb2MuejtcbiAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICBpZiAoZCA8IDAuNCkgcmV0dXJuO1xuICAgIGNvbnN0IHMgPSBNYXRoLm1pbihzcGVlZCwgZCk7XG4gICAgbGV0IGR5ID0gMDtcbiAgICBpZiAodC55ID4gbG9jLnkgKyAxLjEpIGR5ID0gMC41O1xuICAgIGVsc2UgaWYgKHQueSA8IGxvYy55IC0gMS4xKSBkeSA9IC0wLjU7XG4gICAgaC50ZWxlcG9ydCh7IHg6IGxvYy54ICsgKGR4IC8gZCkgKiBzLCB5OiBsb2MueSArIGR5LCB6OiBsb2MueiArIChkeiAvIGQpICogcyB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzTmlnaHROb3coKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9ICh3b3JsZCBhcyBhbnkpLmdldFRpbWVPZkRheSA/IHdvcmxkLmdldFRpbWVPZkRheSgpIDogMDtcbiAgICByZXR1cm4gdCA+IDEzMDAwICYmIHQgPCAyMzAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwYW5pYyhoOiBhbnksIGZyb206IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgbGV0IGR4ID0gbG9jLnggLSBmcm9tLng7XG4gICAgbGV0IGR6ID0gbG9jLnogLSBmcm9tLno7XG4gICAgbGV0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgIGlmIChkIDwgMC4xKSB7XG4gICAgICBjb25zdCBhID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgZHggPSBNYXRoLmNvcyhhKTtcbiAgICAgIGR6ID0gTWF0aC5zaW4oYSk7XG4gICAgICBkID0gMTtcbiAgICB9XG4gICAgaC5hcHBseUltcHVsc2UoeyB4OiAoZHggLyBkKSAqIDAuNTUsIHk6IDAuMjIsIHo6IChkeiAvIGQpICogMC41NSB9KTtcbiAgICBoLmFkZEVmZmVjdChcInNwZWVkXCIsIDYwLCB7IGFtcGxpZmllcjogMiwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgaC5hZGRUYWcoXCJoc19mbGVlXCIpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICBicmFpbnMuZGVsZXRlKGguaWQpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJwYW5pY1wiLCBlKTtcbiAgfVxufVxuXG4vLyAtLS0tIE93bmVyIHJlY29nbml0aW9uIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5jb25zdCBvd25lclNlZW4gPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuY29uc3Qgc3RyYW5nZXJXYXJuID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIHN0cmFuZ2VyV2FyblRpY2soaG9yc2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IGxhc3QgPSBzdHJhbmdlcldhcm4uZ2V0KGhvcnNlSWQpID8/IDA7XG4gIGlmIChub3cgLSBsYXN0IDwgNDAwMCkgcmV0dXJuIGZhbHNlO1xuICBzdHJhbmdlcldhcm4uc2V0KGhvcnNlSWQsIG5vdyk7XG4gIGlmIChzdHJhbmdlcldhcm4uc2l6ZSA+IDQwMCkgc3RyYW5nZXJXYXJuLmNsZWFyKCk7XG4gIHJldHVybiB0cnVlO1xufVxuXG4vLyAtLS0tIHYxLjg6IFV0aWxpdHkgQUkgYnJhaW4gd2l0aCBoeXN0ZXJlc2lzIGFuZCBMT0QgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuaW50ZXJmYWNlIEJyYWluIHtcbiAgZ29hbDogc3RyaW5nO1xuICB1bnRpbDogbnVtYmVyO1xuICBuZXh0VGhpbms6IG51bWJlcjtcbiAgdGFyZ2V0PzogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH07XG4gIHNjb3JlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDYW5kIHtcbiAgZ29hbDogc3RyaW5nO1xuICBzY29yZTogbnVtYmVyO1xuICB0YXJnZXQ/OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfTtcbn1cblxuY29uc3QgYnJhaW5zID0gbmV3IE1hcDxzdHJpbmcsIEJyYWluPigpO1xuY29uc3Qgc2VudGluZWxXYXJuQXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuY29uc3QgcHVzaEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbmNvbnN0IHBsYXlBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBzY291dEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbmNvbnN0IHNjb3V0VHVybiA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbi8vIExPRCAobGV2ZWwgb2YgZGV0YWlsKTogbmVhciBob3JzZXMgdGhpbmsgZXZlcnkgMS0xLjUgcywgbWlkZGxlIG9uZXMgZXZlcnlcbi8vIDMtNSBzLCBmYXIgb25lcyAoPiA2NCBibG9ja3MpIHNraXAgdGhlIGJyYWluIGFuZCBjYXRjaCB1cCBvbiByZXR1cm4uXG5jb25zdCBMT0RfTkVBUiA9IDMyO1xuY29uc3QgTE9EX01JRCA9IDY0O1xuY29uc3QgTE9DS19NSU4gPSA1MDAwO1xuY29uc3QgTE9DS19WQVIgPSA1MDAwO1xuY29uc3QgSFlTVEVSRVNJUyA9IDE1O1xuY29uc3QgVVJHRU5UID0gODU7XG5cbmV4cG9ydCBjb25zdCBHT0FMX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBpZGxlOiBcIlx1MDQzRVx1MDQ0Mlx1MDQzNFx1MDQ0Qlx1MDQ0NVx1MDQzMFx1MDQzNVx1MDQ0MlwiLFxuICB3YXRlcjogXCJcdTA0MzhcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNBIFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzNVwiLFxuICBmb29kOiBcIlx1MDQzOFx1MDQ0OVx1MDQzNVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcIixcbiAgc2FsdDogXCJcdTA0MzhcdTA0NDlcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDNFXHUwNDNCXHUwNDRDXCIsXG4gIHNsZWVwOiBcIlx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MiBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM4XHUwNDQ5XHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzRVx1MDQzRFwiLFxuICBoaWRlOiBcIlx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQ0N1x1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0VcdTA0NDIgXHUwNDMzXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDRCXCIsXG4gIGNhbGw6IFwiXHUwNDMxXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDQyIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0NDNcIixcbiAgaGVyZDogXCJcdTA0MzhcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQ0RSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0MzBcIixcbiAgZnJpZW5kOiBcIlx1MDQzM1x1MDQ0M1x1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0NDEgXHUwNDM0XHUwNDQwXHUwNDQzXHUwNDMzXHUwNDNFXHUwNDNDXCIsXG4gIHBsYXk6IFwiXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM1XHUwNDQyXCIsXG4gIHNlbnRpbmVsOiBcIlx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOFx1MDQ0MiBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXCIsXG4gIGxlYWRlcjogXCJcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEIFx1MDQzQSBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDMgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzNVwiLFxuICBuYW5ueTogXCJcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDFcdTA0M0NcdTA0MzBcdTA0NDJcdTA0NDBcdTA0MzhcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDM3XHUwNDMwIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ0Rlx1MDQ0Mlx1MDQzMFx1MDQzQ1x1MDQzOFwiLFxuICBzY291dDogXCJcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwXCIsXG4gIHlpZWxkOiBcIlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0NDNcIixcbiAgYmVsbDogXCJcdTA0MzhcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNBIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0M0ZcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDQzXCIsXG4gIGZpcmU6IFwiXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRVx1MDQ0MiBcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NEZcIixcbiAgYXZvaWQ6IFwiXHUwNDNFXHUwNDQyXHUwNDQ1XHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyIFx1MDQzRVx1MDQ0MiBcdTA0M0VcdTA0MzFcdTA0MzhcdTA0MzRcdTA0NDdcdTA0MzhcdTA0M0FcdTA0MzBcIixcbn07XG5cbmNvbnN0IFRIUkVBVF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgem9tYmllOiBcIlx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOFwiLFxuICBodXNrOiBcIlx1MDQyNVx1MDQzMFx1MDQ0MVx1MDQzQVwiLFxuICBkcm93bmVkOiBcIlx1MDQyM1x1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzOFx1MDQzQVwiLFxuICB6b21iaWVfdmlsbGFnZXI6IFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1wiLFxuICB6b21iaWVfdmlsbGFnZXJfdjI6IFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1wiLFxuICBza2VsZXRvbjogXCJcdTA0MjFcdTA0M0FcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDJcIixcbiAgc3RyYXk6IFwiXHUwNDE3XHUwNDM4XHUwNDNDXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDQwXCIsXG4gIHBpbGxhZ2VyOiBcIlx1MDQyMFx1MDQzMFx1MDQzN1x1MDQzMVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzOFx1MDQzQVwiLFxuICB2aW5kaWNhdG9yOiBcIlx1MDQxRlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVwiLFxuICBldm9jYXRpb25faWxsYWdlcjogXCJcdTA0MTdcdTA0MzBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcIixcbiAgY3JlZXBlcjogXCJcdTA0MUFcdTA0NDBcdTA0MzhcdTA0M0ZcdTA0MzVcdTA0NDBcIixcbiAgc3BpZGVyOiBcIlx1MDQxRlx1MDQzMFx1MDQ0M1x1MDQzQVwiLFxuICBjYXZlX3NwaWRlcjogXCJcdTA0MUZcdTA0MzVcdTA0NDlcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDMwXHUwNDQzXHUwNDNBXCIsXG4gIHdpdGNoOiBcIlx1MDQxMlx1MDQzNVx1MDQzNFx1MDQ0Q1x1MDQzQ1x1MDQzMFwiLFxuICB3b2xmOiBcIlx1MDQxMlx1MDQzRVx1MDQzQlx1MDQzQVwiLFxufTtcblxuZnVuY3Rpb24gZ29hbE9mKGg6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IGcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZ29hbCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICByZXR1cm4gZyAmJiBHT0FMX1JVW2ddID8gZyA6IFwiaWRsZVwiO1xufVxuXG5mdW5jdGlvbiBzZXRHb2FsUHJvcChoOiBhbnksIGdvYWw6IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZ29hbCkgIT09IGdvYWwpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5nb2FsLCBnb2FsKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gZGlzdDIoYTogYW55LCBiOiBhbnkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5zcXJ0KChhLnggLSBiLngpICoqIDIgKyAoYS56IC0gYi56KSAqKiAyKTtcbn1cblxuZnVuY3Rpb24gaGFzaFNpZGUoczogc3RyaW5nKTogbnVtYmVyIHtcbiAgbGV0IHN1bSA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcy5sZW5ndGg7IGkrKykgc3VtID0gKHN1bSArIHMuY2hhckNvZGVBdChpKSkgJSA3O1xuICByZXR1cm4gc3VtICUgMiA9PT0gMCA/IDEgOiAtMTtcbn1cblxuZnVuY3Rpb24gZmluZFRocmVhdChkaW06IGFueSwgbG9jOiBhbnksIHJhZGl1czogbnVtYmVyLCB0YW1lZDogYm9vbGVhbik6IGFueSB8IHVuZGVmaW5lZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbW9icyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiByYWRpdXMsIGZhbWlsaWVzOiBbXCJtb25zdGVyXCJdIH0pO1xuICAgIGxldCBiZXN0OiBhbnk7XG4gICAgbGV0IGJlc3REID0gSW5maW5pdHk7XG4gICAgZm9yIChjb25zdCBtIG9mIG1vYnMpIHtcbiAgICAgIGlmICghUy5IT1NUSUxFX1RZUEVTLmhhcyhtLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgICAgaWYgKG0udHlwZUlkID09PSBcIm1pbmVjcmFmdDp3b2xmXCIgJiYgdGFtZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZDIgPSAobS5sb2NhdGlvbi54IC0gbG9jLngpICoqIDIgKyAobS5sb2NhdGlvbi56IC0gbG9jLnopICoqIDI7XG4gICAgICBpZiAoZDIgPCBiZXN0RCkge1xuICAgICAgICBiZXN0RCA9IGQyO1xuICAgICAgICBiZXN0ID0gbTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gZmlyZU9mKGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGlmICgoaCBhcyBhbnkpLmlzT25GaXJlID09PSB0cnVlKSByZXR1cm4gdHJ1ZTtcbiAgICByZXR1cm4gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6b25maXJlXCIpICE9PSB1bmRlZmluZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5mdW5jdGlvbiBncm91bmRZKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgYnggPSBNYXRoLmZsb29yKHgpO1xuICBjb25zdCBieiA9IE1hdGguZmxvb3Ioeik7XG4gIGNvbnN0IGJ5ID0gTWF0aC5mbG9vcih5KTtcbiAgZm9yIChsZXQgZHkgPSA1OyBkeSA+PSAtNTsgZHktLSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogYngsIHk6IGJ5ICsgZHksIHo6IGJ6IH0pO1xuICAgICAgaWYgKGIgJiYgYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmICFiLnR5cGVJZC5pbmNsdWRlcyhcImxlYXZlc1wiKSkgcmV0dXJuIGJ5ICsgZHkgKyAxO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHk7XG59XG5cbmZ1bmN0aW9uIGdyb3VuZFBvaW50KGRpbTogYW55LCBwOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgcmV0dXJuIHsgeDogcC54LCB5OiBncm91bmRZKGRpbSwgcC54LCBwLnksIHAueiksIHo6IHAueiB9O1xufVxuXG5mdW5jdGlvbiBjbGVhclJlc3QoaDogYW55KTogdm9pZCB7XG4gIGlmIChNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSkgPiAwKSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgIHRyeSB7XG4gICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGNhdGNoVXAoaDogYW55LCBlbGFwc2VkTXM6IG51bWJlcik6IHZvaWQge1xuICAvLyBGYXIgYXdheSAoPiA2NCBibG9ja3MpIHRoZSBicmFpbiBkb2VzIG5vdCBydW47IG9uIHJldHVybiB0aGlyc3QgYW5kIHJlc3RcbiAgLy8gYXJlIHNldHRsZWQgYnkgdGhlIGVsYXBzZWQgdGltZS5cbiAgY29uc3QgbWludXRlcyA9IE1hdGgubWluKDYwLCBlbGFwc2VkTXMgLyA2MDAwMCk7XG4gIGNvbnN0IHRoaXJzdCA9IE1hdGgubWF4KDAsIFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCkgLSBtaW51dGVzICogMS41KTtcbiAgUy5zZXROdW0oaCwgUy5LLnRoaXJzdCwgdGhpcnN0KTtcbiAgUy5zZXROdW0oaCwgUy5LLnJlc3QsIDApO1xuICB0cnkge1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHVwZGF0ZU1vb2QoaDogYW55LCBkaW06IGFueSwgbmlnaHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgUy5zZXROdW0oaCwgUy5LLm1vb2RULCBEYXRlLm5vdygpKTtcbiAgbGV0IG5lYXJGcmllbmQgPSBmYWxzZTtcbiAgbGV0IG93bmVyTmVhciA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IG90aGVycyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTAsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICBuZWFyRnJpZW5kID0gb3RoZXJzLnNvbWUoKG86IGFueSkgPT4gby5pZCAhPT0gaC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKG93bmVySWQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgbyA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICAgIG93bmVyTmVhciA9ICEhbyAmJiBvLmRpbWVuc2lvbj8uaWQgPT09IGRpbS5pZCAmJiBkaXN0MihvLmxvY2F0aW9uLCBoLmxvY2F0aW9uKSA8IDEyO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIC8vIEEgd2FsayB3aXRoIGEgZnJpZW5kIGN1cmVzIHNhZG5lc3MuXG4gIGlmIChuZWFyRnJpZW5kICYmIFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4wNSkge1xuICAgIGNvbnN0IHQgPSBTLmdldE51bShoLCBTLksuZnJpZW5kVCwgMCkgKyAzMDAwO1xuICAgIGlmICh0ID49IDYwMDApIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy53YWxrZWRBdCwgRGF0ZS5ub3coKSk7XG4gICAgICBTLnNldE51bShoLCBTLksuZnJpZW5kVCwgMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5mcmllbmRULCB0KTtcbiAgICB9XG4gIH1cbiAgc2V0TW9vZChoLCBjb21wdXRlTW9vZChoLCB7IG5pZ2h0LCBuZWFyRnJpZW5kLCBvd25lck5lYXIgfSkpO1xufVxuXG5mdW5jdGlvbiByZWNvZ25pemVPd25lcihoOiBhbnksIGRpbTogYW55LCBub3c6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghb3duZXJJZCkgcmV0dXJuO1xuICBpZiAoIWhhc01lbShoLCBcInRhbWVkXCIsIG93bmVySWQpKSByZWNvcmRUYW1lZChoLCBvd25lcklkKTtcbiAgbGV0IG93bmVyOiBhbnk7XG4gIHRyeSB7XG4gICAgb3duZXIgPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gIH0gY2F0Y2gge1xuICAgIG93bmVyID0gdW5kZWZpbmVkO1xuICB9XG4gIGlmICghb3duZXIgfHwgIW93bmVyLmRpbWVuc2lvbiB8fCBvd25lci5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkgcmV0dXJuO1xuICBjb25zdCBkID0gZGlzdDIob3duZXIubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICBpZiAoZCA8IDYpIHtcbiAgICBjb25zdCBwcmV2ID0gb3duZXJTZWVuLmdldChoLmlkKTtcbiAgICBvd25lclNlZW4uc2V0KGguaWQsIG5vdyk7XG4gICAgaWYgKG93bmVyU2Vlbi5zaXplID4gNDAwKSBvd25lclNlZW4uY2xlYXIoKTtcbiAgICBpZiAocHJldiAhPT0gdW5kZWZpbmVkICYmIG5vdyAtIHByZXYgPiAxNTAwMCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgb3duZXIub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDNcdTA0MzdcdTA0M0RcdTA0MzBcdTA0M0IoXHUwNDMwKSBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEYhYCk7XG4gICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gb3duZXJFbnRpdHlPZihoOiBhbnksIGRpbTogYW55KTogYW55IHtcbiAgY29uc3QgaWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKCFpZCkgcmV0dXJuIHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KGlkKTtcbiAgICByZXR1cm4gbyAmJiBvLmRpbWVuc2lvbiAmJiBvLmRpbWVuc2lvbi5pZCA9PT0gZGltLmlkID8gbyA6IHVuZGVmaW5lZDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBmb3JtYXRpb25UYXJnZXQoaDogYW55LCBsZWFkZXI6IGFueSk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgLy8gRm9ybWF0aW9uOiB0aGUgbGVhZGVyIGlzIGluIGZyb250LCBmb2FscyBhbmQgdGhlIG5hbm55IHN0YXkgaW4gdGhlIGNlbnRyZSxcbiAgLy8gYnJhdmUgYWR1bHRzIHdhbGsgb24gdGhlIGZsYW5rcy5cbiAgY29uc3QgbGwgPSBsZWFkZXIubG9jYXRpb247XG4gIGxldCByb3QgPSAwO1xuICB0cnkge1xuICAgIHJvdCA9IChsZWFkZXIuZ2V0Um90YXRpb24oKS55ICogTWF0aC5QSSkgLyAxODA7XG4gIH0gY2F0Y2gge1xuICAgIHJvdCA9IDA7XG4gIH1cbiAgY29uc3QgZnggPSAtTWF0aC5zaW4ocm90KTtcbiAgY29uc3QgZnogPSBNYXRoLmNvcyhyb3QpO1xuICBjb25zdCByeCA9IC1mejtcbiAgY29uc3QgcnogPSBmeDtcbiAgY29uc3Qgc2lkZSA9IGhhc2hTaWRlKGguaWQpO1xuICBsZXQgYmFjayA9IDEuMjtcbiAgbGV0IGxhdCA9IDIuNCAqIHNpZGU7XG4gIGlmIChTLmlzQmFieShoKSkge1xuICAgIGJhY2sgPSAyLjY7XG4gICAgbGF0ID0gMC43ICogc2lkZTtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCByb2xlID0gcm9sZU9mKGgpO1xuICAgIGlmIChyb2xlID09PSBcIm5hbm55XCIpIHtcbiAgICAgIGJhY2sgPSAyLjI7XG4gICAgICBsYXQgPSAxLjQgKiBzaWRlO1xuICAgIH0gZWxzZSBpZiAocm9sZSA9PT0gXCJzZW50aW5lbFwiKSB7XG4gICAgICBiYWNrID0gMC41O1xuICAgICAgbGF0ID0gMy4yICogc2lkZTtcbiAgICB9IGVsc2UgaWYgKHJvbGUgPT09IFwibGVhZGVyXCIpIHtcbiAgICAgIGJhY2sgPSAwO1xuICAgICAgbGF0ID0gMDtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHsgeDogbGwueCAtIGZ4ICogYmFjayArIHJ4ICogbGF0LCB5OiBsbC55LCB6OiBsbC56IC0gZnogKiBiYWNrICsgcnogKiBsYXQgfTtcbn1cblxuZnVuY3Rpb24gZm9hbHNOZWFyKGRpbTogYW55LCBsb2M6IGFueSwgcmFkaXVzOiBudW1iZXIpOiBhbnlbXSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiByYWRpdXMsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KS5maWx0ZXIoKGU6IGFueSkgPT4gUy5pc0JhYnkoZSkpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gaGVyZENlbnRlck9mKGg6IGFueSwgZGltOiBhbnksIGxlYWRlcj86IGFueSk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgY29uc3QgYmFzZSA9IGxlYWRlciAmJiBsZWFkZXIuZGltZW5zaW9uICYmIGxlYWRlci5kaW1lbnNpb24uaWQgPT09IGRpbS5pZCA/IGxlYWRlci5sb2NhdGlvbiA6IGgubG9jYXRpb247XG4gIGxldCB4ID0gYmFzZS54O1xuICBsZXQgeSA9IGJhc2UueTtcbiAgbGV0IHogPSBiYXNlLno7XG4gIGxldCBuID0gMTtcbiAgdHJ5IHtcbiAgICBjb25zdCBuZWFyID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiAxNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgIGZvciAoY29uc3QgbyBvZiBuZWFyKSB7XG4gICAgICBpZiAoby5pZCA9PT0gaC5pZCB8fCBvLmhhc1RhZyhcImhzX2xlYWRcIikgfHwgUy5pc0JhYnkobykpIGNvbnRpbnVlO1xuICAgICAgeCArPSBvLmxvY2F0aW9uLng7XG4gICAgICB5ICs9IG8ubG9jYXRpb24ueTtcbiAgICAgIHogKz0gby5sb2NhdGlvbi56O1xuICAgICAgbisrO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHsgeDogeCAvIG4sIHk6IHkgLyBuLCB6OiB6IC8gbiB9O1xufVxuXG5mdW5jdGlvbiBzZW50aW5lbFBvc3QoaDogYW55LCBkaW06IGFueSwgbGVhZGVyOiBhbnkpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGlmICghbGVhZGVyIHx8ICFsZWFkZXIuZGltZW5zaW9uIHx8IGxlYWRlci5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkgcmV0dXJuIGgubG9jYXRpb247XG4gIGNvbnN0IGJhc2UgPSBsZWFkZXIubG9jYXRpb247XG4gIGNvbnN0IGFuZyA9ICgoTWF0aC5mbG9vcihEYXRlLm5vdygpIC8gODAwMCkgJSAxMikgKiAzMCAqIE1hdGguUEkpIC8gMTgwO1xuICBjb25zdCB4ID0gYmFzZS54ICsgTWF0aC5jb3MoYW5nKSAqIDQuNTtcbiAgY29uc3QgeiA9IGJhc2UueiArIE1hdGguc2luKGFuZykgKiA0LjU7XG4gIHJldHVybiB7IHgsIHk6IGdyb3VuZFkoZGltLCB4LCBiYXNlLnksIHopLCB6IH07XG59XG5cbmZ1bmN0aW9uIHR1cm5IZWFkKGg6IGFueSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB5YXcgPSBNYXRoLnNpbihub3cgLyAxNTAwKSAqIDcwO1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgaC50ZWxlcG9ydCh7IHg6IGxvYy54LCB5OiBsb2MueSwgejogbG9jLnogfSwgeyByb3RhdGlvbjogeyB4OiAwLCB5OiB5YXcgfSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gc2VudGluZWxXYXJuKGg6IGFueSwgbW9iOiBhbnksIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gIGlmIChub3cgLSAoc2VudGluZWxXYXJuQXQuZ2V0KGguaWQpID8/IDApIDwgNjAwMCkgcmV0dXJuO1xuICBzZW50aW5lbFdhcm5BdC5zZXQoaC5pZCwgbm93KTtcbiAgaWYgKHNlbnRpbmVsV2FybkF0LnNpemUgPiA0MDApIHNlbnRpbmVsV2FybkF0LmNsZWFyKCk7XG4gIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gIGNvbnN0IG1vYklkID0gU3RyaW5nKG1vYj8udHlwZUlkID8/IFwiXCIpLnJlcGxhY2UoXCJtaW5lY3JhZnQ6XCIsIFwiXCIpO1xuICBjb25zdCBtb2JSdSA9IFRIUkVBVF9SVVttb2JJZF0gPz8gbW9iSWQ7XG4gIHRyeSB7XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDIuNCwgejogbG9jLnogfSk7XG4gICAgaC5kaW1lbnNpb24ucGxheVNvdW5kKFwibW9iLmhvcnNlLmFuZ3J5XCIsIGxvYyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGZvciAoY29uc3QgcGwgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChwbC5kaW1lbnNpb24uaWQgIT09IGguZGltZW5zaW9uLmlkKSBjb250aW51ZTtcbiAgICAgIGlmIChkaXN0MihwbC5sb2NhdGlvbiwgbG9jKSA+IDIwKSBjb250aW51ZTtcbiAgICAgIHBsLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4oYFx1RDgzRFx1REQyRCBcdTA0MTRcdTA0M0VcdTA0MzdcdTA0M0VcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQ0N1x1MDQ0M1x1MDQzNVx1MDQ0MiBcdTA0M0VcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6ICR7bW9iUnV9IWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNjb3V0V29yayhoOiBhbnksIGRpbTogYW55LCBub3c6IG51bWJlcik6IHZvaWQge1xuICBpZiAobm93IC0gKHNjb3V0QXQuZ2V0KGguaWQpID8/IDApIDwgNzAwMCkgcmV0dXJuO1xuICBzY291dEF0LnNldChoLmlkLCBub3cpO1xuICBpZiAoc2NvdXRBdC5zaXplID4gNDAwKSBzY291dEF0LmNsZWFyKCk7XG4gIGNvbnN0IHR1cm4gPSAoc2NvdXRUdXJuLmdldChoLmlkKSA/PyAwKSAlIDM7XG4gIHNjb3V0VHVybi5zZXQoaC5pZCwgdHVybiArIDEpO1xuICBpZiAodHVybiA9PT0gMCkge1xuICAgIGNvbnN0IHdhdGVyID0gY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCAxMCk7XG4gICAgaWYgKHdhdGVyKSByZW1lbWJlclBsYWNlKGgsIFwid2F0ZXJcIiwgd2F0ZXIpO1xuICB9IGVsc2UgaWYgKHR1cm4gPT09IDEpIHtcbiAgICBjb25zdCB2aWxsYWdlID0gY2FjaGVkRmluZChoLCBcInZpbGxhZ2VcIiwgW1wibWluZWNyYWZ0OmJlbGxcIiwgXCJtaW5lY3JhZnQ6Y29tcG9zdGVyXCJdLCAxMCk7XG4gICAgaWYgKHZpbGxhZ2UpIHJlbWVtYmVyUGxhY2UoaCwgXCJ2aWxsYWdlXCIsIHZpbGxhZ2UpO1xuICB9IGVsc2Uge1xuICAgIGNvbnN0IHNoZWx0ZXIgPSBjYWNoZWRGaW5kKGgsIFwic2hlbHRlclwiLCBbXCJoczpzdGFsbFwiLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiLCBcIm1pbmVjcmFmdDpzb3VsX2NhbXBmaXJlXCJdLCAxMCk7XG4gICAgaWYgKHNoZWx0ZXIpIHJlbWVtYmVyUGxhY2UoaCwgXCJzaGVsdGVyXCIsIHNoZWx0ZXIpO1xuICB9XG4gIGNvbnN0IGhvbWUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaG9tZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoaG9tZSkge1xuICAgIGNvbnN0IGEgPSBob21lLnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICBpZiAoYS5sZW5ndGggPT09IDMgJiYgYS5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHJlbWVtYmVyUGxhY2UoaCwgXCJob21lXCIsIHsgeDogYVswXSwgeTogYVsxXSwgejogYVsyXSB9KTtcbiAgfVxuICBzaGFyZVBsYWNlcyhoLCBkaW0pO1xufVxuXG5mdW5jdGlvbiBicmFpblNldChoOiBhbnksIGdvYWw6IHN0cmluZywgc2NvcmU6IG51bWJlciwgdW50aWw6IG51bWJlciwgdGFyZ2V0OiBhbnksIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gIGJyYWlucy5zZXQoaC5pZCwgeyBnb2FsLCBzY29yZSwgdW50aWwsIG5leHRUaGluazogbm93ICsgMTAwMCwgdGFyZ2V0IH0pO1xuICBzZXRHb2FsUHJvcChoLCBnb2FsKTtcbn1cblxuZnVuY3Rpb24gdHJvdWdoQ29udGVzdChoOiBhbnksIGRpbTogYW55LCB0cm91Z2g6IGFueSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgbGV0IG90aGVyczogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBvdGhlcnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogdHJvdWdoLCBtYXhEaXN0YW5jZTogMywgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgcml2YWxzID0gb3RoZXJzLmZpbHRlcigobzogYW55KSA9PiBvLmlkICE9PSBoLmlkICYmICFvLmhhc1RhZyhcImhzX2xlYWRcIikgJiYgIW8uaGFzVGFnKFwiaHNfZG93bmVkXCIpKTtcbiAgaWYgKHJpdmFscy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgY29uc3QgcmFuayA9IChlOiBhbnkpOiBudW1iZXIgPT4ge1xuICAgIGlmIChTLmlzQmFieShlKSkgcmV0dXJuIDEwMDtcbiAgICBjb25zdCBocCA9IFMuaGVhbHRoT2YoZSk7XG4gICAgaWYgKGhwLmN1ciA8IGhwLm1heCAqIDAuNCkgcmV0dXJuIDkwO1xuICAgIGNvbnN0IHRyID0gUy50cmFpdE9mKGUpLmlkO1xuICAgIHJldHVybiB0ciA9PT0gXCJicmF2ZVwiIHx8IHRyID09PSBcInN0dWJib3JuXCIgPyAzIDogdHIgPT09IFwiZmFzdFwiID8gMiA6IHRyID09PSBcImNhbG1cIiA/IDEgOiAwO1xuICB9O1xuICBjb25zdCBteSA9IHJhbmsoaCk7XG4gIGNvbnN0IHRvcCA9IHJpdmFscy5yZWR1Y2UoKG0sIG8pID0+IE1hdGgubWF4KG0sIHJhbmsobykpLCAwKTtcbiAgaWYgKG15IDwgdG9wKSB7XG4gICAgLy8gRm9hbHMgYW5kIGluanVyZWQgaGVyZG1hdGVzIGFsd2F5cyB3aW47IGEgYm9sZCByaXZhbCBwdXNoZXMgdGhlIHdlYWtlciBvbmUgYXdheS5cbiAgICBpZiAodG9wIDwgMikgcmV0dXJuO1xuICAgIFMuc2V0TnVtKGgsIFMuSy55aWVsZCwgbm93ICsgNDAwMCk7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChub3cgLSAocHVzaEF0LmdldChoLmlkKSA/PyAwKSA+IDQwMDApIHtcbiAgICAgICAgcHVzaEF0LnNldChoLmlkLCBub3cpO1xuICAgICAgICBkaW0ucGxheVNvdW5kKFwibW9iLmhvcnNlLmFuZ3J5XCIsIGgubG9jYXRpb24pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBpZiAobXkgPj0gMiAmJiBteSA8IDkwKSB7XG4gICAgbGV0IHB1c2hlZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgbyBvZiByaXZhbHMpIHtcbiAgICAgIGNvbnN0IHIgPSByYW5rKG8pO1xuICAgICAgaWYgKHIgPj0gbXkgfHwgciA+PSA5MCkgY29udGludWU7XG4gICAgICBTLnNldE51bShvLCBTLksueWllbGQsIG5vdyArIDQwMDApO1xuICAgICAgYnJhaW5zLmRlbGV0ZShvLmlkKTtcbiAgICAgIHB1c2hlZCA9IHRydWU7XG4gICAgfVxuICAgIGlmIChwdXNoZWQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChub3cgLSAocHVzaEF0LmdldChoLmlkKSA/PyAwKSA+IDMwMDApIHtcbiAgICAgICAgICBwdXNoQXQuc2V0KGguaWQsIG5vdyk7XG4gICAgICAgICAgZGltLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbmdyeVwiLCBoLmxvY2F0aW9uKTtcbiAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS4zLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gZm9hbEJlaGF2aW9yKGg6IGFueSwgcDogYW55LCBkaW06IGFueSwgd2VhdGhlcjogV2VhdGhlciwgbmlnaHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgLy8gQSBuYW5ueSBrZWVwcyBmb2FscyB3aXRoaW4gOCBibG9ja3MgYW5kIGNhbG1zIHRoZW0gaW4gdGh1bmRlci5cbiAgbGV0IG5hbm55OiBhbnk7XG4gIGNvbnN0IG5hbm55SWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbE5hbm55KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmIChuYW5ueUlkKSB7XG4gICAgdHJ5IHtcbiAgICAgIG5hbm55ID0gd29ybGQuZ2V0RW50aXR5KG5hbm55SWQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbmFubnkgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmIChuYW5ueSAmJiAobmFubnkuZGltZW5zaW9uPy5pZCAhPT0gZGltLmlkIHx8IHJvbGVPZihuYW5ueSkgIT09IFwibmFubnlcIikpIG5hbm55ID0gdW5kZWZpbmVkO1xuICB9XG4gIGxldCBtb206IGFueTtcbiAgY29uc3QgbW9tSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmIChtb21JZCkge1xuICAgIHRyeSB7XG4gICAgICBtb20gPSB3b3JsZC5nZXRFbnRpdHkobW9tSWQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbW9tID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAobW9tICYmIG1vbS5kaW1lbnNpb24/LmlkICE9PSBkaW0uaWQpIG1vbSA9IHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBzdG9ybSA9IHdlYXRoZXIgPT09IFwidGh1bmRlclwiO1xuICBjb25zdCBtb21EID0gbW9tID8gZGlzdDIobW9tLmxvY2F0aW9uLCBoLmxvY2F0aW9uKSA6IEluZmluaXR5O1xuICBsZXQgdGFyZ2V0OiBhbnk7XG4gIGxldCBnb1RvTmFubnkgPSBmYWxzZTtcbiAgaWYgKG5hbm55ICYmIChzdG9ybSB8fCAhbW9tIHx8IG1vbUQgPiAxMikpIHtcbiAgICB0YXJnZXQgPSBuYW5ueS5sb2NhdGlvbjtcbiAgICBnb1RvTmFubnkgPSB0cnVlO1xuICB9IGVsc2UgaWYgKG1vbSkge1xuICAgIHRhcmdldCA9IG1vbS5sb2NhdGlvbjtcbiAgfVxuICBzZXRHb2FsUHJvcChoLCBnb1RvTmFubnkgPyBcImhlcmRcIiA6IFwiaWRsZVwiKTtcbiAgaWYgKHRhcmdldCkge1xuICAgIGNvbnN0IGQgPSBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pO1xuICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgaWYgKCFnb1RvTmFubnkgJiYgYnIgJiYgYnIucGVyayA9PT0gXCJnbGlkZVwiICYmICFoLmhhc1RhZyhGT0FMX0ZMWV9UQUcpICYmIG1vbSkge1xuICAgICAgY29uc3QgbW9tRmxpZXMgPSBtb20uZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mbGlnaHQpID09PSB0cnVlO1xuICAgICAgaWYgKGQgPiAzICYmIGQgPCAyNCAmJiAobW9tRmxpZXMgfHwgTWF0aC5yYW5kb20oKSA8IDAuMikpIHN0YXJ0Rm9hbFRha2VvZmYoaCwgbW9tKTtcbiAgICAgIGVsc2UgaWYgKGQgPiAzLjIgJiYgZCA8IDI4KSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC42NSk7XG4gICAgfSBlbHNlIGlmIChkID4gKGdvVG9OYW5ueSA/IDQuNSA6IDMuMikgJiYgZCA8IDMyKSB7XG4gICAgICBzdGVwVG93YXJkKGgsIHRhcmdldCwgZ29Ub05hbm55ID8gMC43IDogMC42NSk7XG4gICAgfVxuICAgIGlmIChuaWdodCAmJiBkIDwgNCkgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA2MCwgeyBhbXBsaWZpZXI6IDUsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIGlmIChnb1RvTmFubnkgJiYgc3Rvcm0gJiYgZCA8IDggJiYgTWF0aC5yYW5kb20oKSA8IDAuMDUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAwLjgsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgLy8gQSBuYW5ueSBjYWxtcyBhIHNjYXJlZCBmb2FsLlxuICBpZiAoZ29Ub05hbm55ICYmIGguaGFzVGFnKFwiaHNfZmxlZVwiKSkge1xuICAgIHRyeSB7XG4gICAgICBoLnJlbW92ZVRhZyhcImhzX2ZsZWVcIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgUy5zZXROdW0oaCwgUy5LLnNlZW4sIG5vdyk7XG59XG5cbmZ1bmN0aW9uIGV4ZWN1dGVTbGVlcChcbiAgaDogYW55LFxuICBkaW06IGFueSxcbiAgd2VhdGhlcjogV2VhdGhlcixcbiAgbmlnaHQ6IGJvb2xlYW4sXG4gIHRhcmdldDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQsXG4gIG5vdzogbnVtYmVyLFxuKTogdm9pZCB7XG4gIGxldCByZXN0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksucmVzdCwgMCkpO1xuICBjb25zdCBzaGVsdGVyZWQgPSAhIWNhY2hlZEZpbmQoaCwgXCJ3YXJtXCIsIFdBUk1fQkxPQ0tTLCA0KSB8fCAhIWNhY2hlZEZpbmQoaCwgXCJ0cmVlXCIsIExFQUZfQkxPQ0tTLCA0LCAxLCA4KTtcbiAgaWYgKHJlc3QgPT09IDApIHtcbiAgICBpZiAod2VhdGhlciAhPT0gXCJjbGVhclwiICYmICFzaGVsdGVyZWQgJiYgdGFyZ2V0KSB7XG4gICAgICBpZiAoZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDEuOCkge1xuICAgICAgICBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC43KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCB3YW50TmlnaHQgPSBuaWdodDtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgd2FudE5pZ2h0ID8gMiA6IDEpO1xuICAgIGlmICghd2FudE5pZ2h0KSBTLnNldE51bShoLCBTLksuZ29hbFVudGlsLCBub3cgKyA0NTAwMCk7XG4gICAgcmVzdCA9IHdhbnROaWdodCA/IDIgOiAxO1xuICB9XG4gIGNvbnN0IG5hcE92ZXIgPSByZXN0ID09PSAxICYmICFuaWdodCAmJiBub3cgPiBTLmdldE51bShoLCBTLksuZ29hbFVudGlsLCAwKSAmJiBTLmdldE51bShoLCBTLksuZ29hbFVudGlsLCAwKSA+IDA7XG4gIGNvbnN0IHdha2UgPVxuICAgIChuaWdodCAmJiByZXN0ID09PSAxKSB8fCAoIW5pZ2h0ICYmIHJlc3QgPT09IDIpIHx8IG5hcE92ZXIgfHwgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhc2hlbHRlcmVkKTtcbiAgaWYgKHdha2UpIHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgaWYgKHJlc3QgPT09IDIpIFMuc2V0TnVtKGgsIFMuSy5zbGVwdEF0LCBub3cpO1xuICAgIHRyeSB7XG4gICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICB0cnkge1xuICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgODAsIHsgYW1wbGlmaWVyOiByZXN0ID09PSAyID8gNiA6IDMsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAocmVzdCA9PT0gMiAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNikge1xuICAgIHRyeSB7XG4gICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS4zLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gaWRsZUJlaGF2aW9yKGg6IGFueSwgZGltOiBhbnksIHdlYXRoZXI6IFdlYXRoZXIsIG5pZ2h0OiBib29sZWFuKTogdm9pZCB7XG4gIGNvbnN0IHJlc3QgPSBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSk7XG4gIGlmIChyZXN0ID4gMCkgcmV0dXJuO1xuICBjb25zdCBpZGxlID0gUy5zcGVlZEhvcml6b250YWwoaCkgPCAwLjA2O1xuICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGxldCBvd25lckNsb3NlID0gZmFsc2U7XG4gIGlmIChvd25lcklkKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG8gPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICBpZiAobyAmJiBvLmRpbWVuc2lvbiAmJiBvLmRpbWVuc2lvbi5pZCA9PT0gZGltLmlkKSBvd25lckNsb3NlID0gZGlzdDIoby5sb2NhdGlvbiwgaC5sb2NhdGlvbikgPCA3O1xuICAgIH0gY2F0Y2gge1xuICAgICAgb3duZXJDbG9zZSA9IGZhbHNlO1xuICAgIH1cbiAgfVxuICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKGlkbGUgJiYgd2VhdGhlciA9PT0gXCJjbGVhclwiICYmICFvd25lckNsb3NlICYmIG1vZGUgIT09IFwiZm9sbG93XCIgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDYpIHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgbmlnaHQgPyAyIDogMSk7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChtb29kT2YoaCkgPT09IFwiaW5zcGlyZWRcIiAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNSkge1xuICAgIHRyeSB7XG4gICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjMpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYXBwbHlJbXB1bHNlKHsgeDogMCwgeTogMC4yNSwgejogMCB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYmVoYXZpb3JPZihoOiBhbnksIHA6IGFueSwgZGltOiBhbnksIHdlYXRoZXI6IFdlYXRoZXIsIG5pZ2h0OiBib29sZWFuLCBkaXN0OiBudW1iZXIpOiB2b2lkIHtcbiAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpIHx8IGguaGFzVGFnKFwiaHNfbGVhZFwiKSkgcmV0dXJuO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCB0YW1lZCA9IFMuaXNUYW1lZChoKTtcbiAgY29uc3QgcmlkZGVuID0gUy5pc1JpZGRlbihoKTtcbiAgY29uc3QgYmFieSA9IFMuaXNCYWJ5KGgpO1xuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKS5pZDtcblxuICAvLyBMT0QgY2F0Y2gtdXAgd2hlbiB0aGUgaG9yc2Ugd2FzIG91dCBvZiBzaW11bGF0aW9uIHJhbmdlLlxuICBjb25zdCBzZWVuID0gUy5nZXROdW0oaCwgUy5LLnNlZW4sIDApO1xuICBpZiAoc2VlbiA+IDAgJiYgbm93IC0gc2VlbiA+IDYwMDAwKSBjYXRjaFVwKGgsIG5vdyAtIHNlZW4pO1xuICBTLnNldE51bShoLCBTLksuc2Vlbiwgbm93KTtcblxuICBpZiAobm93IC0gUy5nZXROdW0oaCwgUy5LLm1vb2RULCAwKSA+IDMwMDApIHVwZGF0ZU1vb2QoaCwgZGltLCBuaWdodCk7XG4gIGlmICh0YW1lZCAmJiAhYmFieSkgcmVjb2duaXplT3duZXIoaCwgZGltLCBub3cpO1xuXG4gIGlmIChyaWRkZW4pIHJldHVybjtcbiAgaWYgKGJhYnkpIHtcbiAgICBmb2FsQmVoYXZpb3IoaCwgcCwgZGltLCB3ZWF0aGVyLCBuaWdodCk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgY29uc3QgY2FsbFVudGlsID0gUy5nZXROdW0oaCwgUy5LLmNhbGwsIDApO1xuICBjb25zdCBvd25lciA9IG93bmVyRW50aXR5T2YoaCwgZGltKTtcbiAgY29uc3QgdGhyZWF0ID0gZmluZFRocmVhdChkaW0sIGgubG9jYXRpb24sIDgsIHRhbWVkKTtcblxuICAvLyBJbnRlcnJ1cHQgbGV2ZWw6IGZpcmUgaXMgaGFuZGxlZCBhdCBvbmNlLlxuICBpZiAoZmlyZU9mKGgpKSB7XG4gICAgY29uc3Qgd2F0ZXIgPSBjYWNoZWRGaW5kKGgsIFwid2F0ZXJcIiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIl0sIDgpO1xuICAgIGlmICh3YXRlcikge1xuICAgICAgY29uc3QgZCA9IGRpc3QyKHdhdGVyLCBoLmxvY2F0aW9uKTtcbiAgICAgIGlmIChkID4gMS42KSBzdGVwVG93YXJkKGgsIHdhdGVyLCAwLjk1KTtcbiAgICAgIGVsc2Uge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIChoIGFzIGFueSkuZXh0aW5ndWlzaEZpcmU/Lih0cnVlKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgYnJhaW5TZXQoaCwgXCJmaXJlXCIsIDEwMCwgbm93ICsgMTUwMCwgd2F0ZXIsIG5vdyk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaWYgKHRocmVhdCkge1xuICAgIGNvbnN0IHN0b3JtID0gd2VhdGhlciA9PT0gXCJ0aHVuZGVyXCI7XG4gICAgaWYgKCh0cmFpdCA9PT0gXCJzaHlcIiB8fCAoIXRhbWVkICYmIHN0b3JtICYmIHRyYWl0ICE9PSBcImJyYXZlXCIgJiYgdHJhaXQgIT09IFwiY2FsbVwiKSkgJiYgTWF0aC5yYW5kb20oKSA8IDAuNzUpIHtcbiAgICAgIHBhbmljKGgsIHRocmVhdC5sb2NhdGlvbik7XG4gICAgICBicmFpblNldChoLCBcImlkbGVcIiwgNjAsIG5vdywgdW5kZWZpbmVkLCBub3cpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjbGVhclJlc3QoaCk7XG4gIH1cblxuICBpZiAoY2FsbFVudGlsID4gMCAmJiAoY2FsbFVudGlsIDw9IG5vdyB8fCAhb3duZXIpKSBTLnNldE51bShoLCBTLksuY2FsbCwgMCk7XG4gIGNvbnN0IGNhbGxUYXJnZXQgPSBvd25lciAmJiBjYWxsVW50aWwgPiBub3cgPyBvd25lci5sb2NhdGlvbiA6IHVuZGVmaW5lZDtcblxuICAvLyBHcnVkZ2U6IGEgaG9yc2UgbW92ZXMgYXdheSBmcm9tIHRoZSBwbGF5ZXIgd2hvIGh1cnQgaXQgKHVudGlsIHRoZSB0cmVhdFxuICAvLyBvciB0aW1lIGNsZWFycyB0aGUgaW5zdWx0KS5cbiAgY29uc3QgZ3IgPSBncnVkZ2VPZihoLCBwLmlkKTtcbiAgbGV0IGF2b2lkVGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbiAgaWYgKGdyID4gMC4xNSkge1xuICAgIGNvbnN0IGQgPSBkaXN0MihwLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgICBpZiAoZCA8IDYpIHtcbiAgICAgIGNvbnN0IGR4ID0gaC5sb2NhdGlvbi54IC0gcC5sb2NhdGlvbi54O1xuICAgICAgY29uc3QgZHogPSBoLmxvY2F0aW9uLnogLSBwLmxvY2F0aW9uLno7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopIHx8IDE7XG4gICAgICBhdm9pZFRhcmdldCA9IHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gbGVuKSAqIDQsIHk6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gbGVuKSAqIDQgfTtcbiAgICB9XG4gIH1cblxuICBsZXQgYiA9IGJyYWlucy5nZXQoaC5pZCk7XG4gIGlmICghYikge1xuICAgIGIgPSB7IGdvYWw6IFwiaWRsZVwiLCB1bnRpbDogMCwgbmV4dFRoaW5rOiAwLCBzY29yZTogMCB9O1xuICAgIGJyYWlucy5zZXQoaC5pZCwgYik7XG4gIH1cbiAgaWYgKGJyYWlucy5zaXplID4gOTAwKSBicmFpbnMuY2xlYXIoKTtcblxuICBsZXQgbGVhZGVyOiBhbnk7XG4gIGlmIChub3cgPj0gYi5uZXh0VGhpbmspIHtcbiAgICBjb25zdCByZXN0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksucmVzdCwgMCkpO1xuICAgIGNvbnN0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICAgIGNvbnN0IGhwRnJhYyA9IGhwLmN1ciAvIE1hdGgubWF4KDEsIGhwLm1heCk7XG4gICAgY29uc3Qgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgICBjb25zdCBtb29kID0gbW9vZE9mKGgpO1xuICAgIGNvbnN0IHJvbGUgPSB0YW1lZCA/IHJvbGVPZihoKSA6IFwiXCI7XG5cbiAgICBjb25zdCBsaWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmIChsaWQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxlYWRlciA9IHdvcmxkLmdldEVudGl0eShsaWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxlYWRlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmIChsZWFkZXIgJiYgKCFsZWFkZXIuZGltZW5zaW9uIHx8IGxlYWRlci5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkpIGxlYWRlciA9IHVuZGVmaW5lZDtcbiAgICAgIGlmIChsZWFkZXIgJiYgIVMuaXNUYW1lZChoKSAmJiAhbGVhZGVyLmhhc1RhZyhcImhzX2hlcmRcIikpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBsZWFkZXIuYWRkVGFnKFwiaHNfaGVyZFwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBjYW5kczogQ2FuZFtdID0gW107XG5cbiAgICAvLyAtLS0gVXJnZW50OiBjYWxsLCBiZWxsLCB5aWVsZCwgZ3J1ZGdlIC0tLVxuICAgIGlmIChjYWxsVGFyZ2V0ICYmIGRpc3QyKGNhbGxUYXJnZXQsIGgubG9jYXRpb24pID4gMi4yICYmIGRpc3QyKGNhbGxUYXJnZXQsIGgubG9jYXRpb24pIDwgNDgpIHtcbiAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcImNhbGxcIiwgc2NvcmU6IDk1LCB0YXJnZXQ6IGNhbGxUYXJnZXQgfSk7XG4gICAgfVxuICAgIGlmICh0YW1lZCAmJiBTLmdldE51bShoLCBTLksuYmVsbCwgMCkgPiBub3cpIHtcbiAgICAgIGNvbnN0IHQgPSB7IHg6IFMuZ2V0TnVtKGgsIFMuSy5nb2FsWCwgMCksIHk6IFMuZ2V0TnVtKGgsIFMuSy5nb2FsWSwgMCksIHo6IFMuZ2V0TnVtKGgsIFMuSy5nb2FsWiwgMCkgfTtcbiAgICAgIGlmIChkaXN0Mih0LCBoLmxvY2F0aW9uKSA+IDMpIGNhbmRzLnB1c2goeyBnb2FsOiBcImJlbGxcIiwgc2NvcmU6IDg2LCB0YXJnZXQ6IHQgfSk7XG4gICAgICBlbHNlIFMuc2V0TnVtKGgsIFMuSy5iZWxsLCAwKTtcbiAgICB9XG4gICAgaWYgKFMuZ2V0TnVtKGgsIFMuSy55aWVsZCwgMCkgPiBub3cpIGNhbmRzLnB1c2goeyBnb2FsOiBcInlpZWxkXCIsIHNjb3JlOiA5MiB9KTtcbiAgICBpZiAoYXZvaWRUYXJnZXQpIGNhbmRzLnB1c2goeyBnb2FsOiBcImF2b2lkXCIsIHNjb3JlOiA4MCArIGdyICogMTAsIHRhcmdldDogYXZvaWRUYXJnZXQgfSk7XG5cbiAgICAvLyAtLS0gUGh5c2lvbG9neTogd2F0ZXIsIGZvb2QsIHNhbHQsIHNsZWVwIC0tLVxuICAgIGlmIChyZXN0ID4gMCkge1xuICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwic2xlZXBcIiwgc2NvcmU6IDk0LCB0YXJnZXQ6IHVuZGVmaW5lZCB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXJzdCA8IDQ1KSB7XG4gICAgICAgIGNvbnN0IHdhdGVyID1cbiAgICAgICAgICBjYWNoZWRGaW5kKGgsIFwid2F0ZXJcIiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiwgXCJoczp3YXRlcl90cm91Z2hcIl0sIDgpID8/XG4gICAgICAgICAgbmVhcmVzdFBsYWNlKGgsIFwid2F0ZXJcIik7XG4gICAgICAgIGlmICh3YXRlcikgY2FuZHMucHVzaCh7IGdvYWw6IFwid2F0ZXJcIiwgc2NvcmU6IE1hdGgubWluKDk2LCA1MCArICg1MCAtIHRoaXJzdCkgKiAwLjkpLCB0YXJnZXQ6IHdhdGVyIH0pO1xuICAgICAgfVxuICAgICAgaWYgKGhwRnJhYyA8IDAuNzUgfHwgTWF0aC5yYW5kb20oKSA8IDAuMDUpIHtcbiAgICAgICAgY29uc3QgdHJvdWdoID0gY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgOCk7XG4gICAgICAgIGNvbnN0IGdyYXNzID1cbiAgICAgICAgICB0cm91Z2ggPz9cbiAgICAgICAgICBjYWNoZWRGaW5kKGgsIFwiZ3Jhc3NcIiwgW1wibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIsIFwibWluZWNyYWZ0OmdyYXNzXCIsIFwibWluZWNyYWZ0OnRhbGxfZ3Jhc3NcIiwgXCJtaW5lY3JhZnQ6ZmVyblwiXSwgNiwgLTEsIDApO1xuICAgICAgICBpZiAoZ3Jhc3MpIGNhbmRzLnB1c2goeyBnb2FsOiBcImZvb2RcIiwgc2NvcmU6IE1hdGgubWluKDk2LCA1NSArICgxIC0gaHBGcmFjKSAqIDQwKSwgdGFyZ2V0OiBncmFzcyB9KTtcbiAgICAgIH1cbiAgICAgIGlmIChzdCA8IDMwIHx8IG1vb2QgPT09IFwidGlyZWRcIikge1xuICAgICAgICBjb25zdCBzYWx0ID0gY2FjaGVkRmluZChoLCBcInNhbHRcIiwgW1wiaHM6c2FsdF9saWNrXCJdLCA2KTtcbiAgICAgICAgaWYgKHNhbHQpIGNhbmRzLnB1c2goeyBnb2FsOiBcInNhbHRcIiwgc2NvcmU6IDU3LCB0YXJnZXQ6IHNhbHQgfSk7XG4gICAgICB9XG4gICAgICBpZiAobmlnaHQgfHwgbW9vZCA9PT0gXCJ0aXJlZFwiIHx8IHN0IDwgMjUpIHtcbiAgICAgICAgbGV0IHNsZWVwVGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIikge1xuICAgICAgICAgIHNsZWVwVGFyZ2V0ID0gY2FjaGVkRmluZChoLCBcIndhcm1cIiwgV0FSTV9CTE9DS1MsIDgpID8/IGNhY2hlZEZpbmQoaCwgXCJ0cmVlXCIsIExFQUZfQkxPQ0tTLCA4LCAyLCAxMCk7XG4gICAgICAgIH1cbiAgICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwic2xlZXBcIiwgc2NvcmU6IG5pZ2h0ICYmIHJlc3QgPT09IDAgPyA2NCA6IG1vb2QgPT09IFwidGlyZWRcIiA/IDYyIDogNjAsIHRhcmdldDogc2xlZXBUYXJnZXQgfSk7XG4gICAgICB9XG4gICAgICBpZiAod2VhdGhlciA9PT0gXCJ0aHVuZGVyXCIgJiYgdHJhaXQgIT09IFwiYnJhdmVcIikge1xuICAgICAgICBjb25zdCB0cmVlID0gY2FjaGVkRmluZChoLCBcInRyZWVcIiwgTEVBRl9CTE9DS1MsIDgsIDMsIDEwKTtcbiAgICAgICAgaWYgKHRyZWUgJiYgZGlzdDIodHJlZSwgaC5sb2NhdGlvbikgPiAxLjgpIGNhbmRzLnB1c2goeyBnb2FsOiBcImhpZGVcIiwgc2NvcmU6IDcwLCB0YXJnZXQ6IHRyZWUgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gLS0tIFNvY2lhbDogaGVyZCBmb3JtYXRpb24gYW5kIHJvbGVzIC0tLVxuICAgIGNvbnN0IGxlYWRDbWRBY3RpdmUgPSBsZWFkZXIgPyBTLmdldE51bShsZWFkZXIsIFMuSy5sZWFkQ21kLCAwKSA+IG5vdyA6IGZhbHNlO1xuICAgIGlmICghdGFtZWQpIHtcbiAgICAgIGlmIChsZWFkZXIgJiYgcmVzdCA9PT0gMCAmJiByb2xlT2YobGVhZGVyKSAhPT0gXCJzZW50aW5lbFwiKSB7XG4gICAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcImhlcmRcIiwgc2NvcmU6IGRpc3QyKGxlYWRlci5sb2NhdGlvbiwgaC5sb2NhdGlvbikgPiAzLjUgPyA0NiA6IDE4LCB0YXJnZXQ6IGZvcm1hdGlvblRhcmdldChoLCBsZWFkZXIpIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobGVhZGVyICYmIGxlYWRDbWRBY3RpdmUpIHtcbiAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcImhlcmRcIiwgc2NvcmU6IDcwLCB0YXJnZXQ6IGZvcm1hdGlvblRhcmdldChoLCBsZWFkZXIpIH0pO1xuICAgIH0gZWxzZSBpZiAocm9sZSA9PT0gXCJsZWFkZXJcIikge1xuICAgICAgaWYgKFMuZ2V0TnVtKGgsIFMuSy5sZWFkQ21kLCAwKSA+IG5vdykge1xuICAgICAgICBjb25zdCBnb2FsVGFyZ2V0ID1cbiAgICAgICAgICBjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCAxNikgPz9cbiAgICAgICAgICBjYWNoZWRGaW5kKGgsIFwid2F0ZXJcIiwgW1wibWluZWNyYWZ0OndhdGVyXCIsIFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiwgXCJoczp3YXRlcl90cm91Z2hcIl0sIDE2KTtcbiAgICAgICAgaWYgKGdvYWxUYXJnZXQpIGNhbmRzLnB1c2goeyBnb2FsOiBcImxlYWRlclwiLCBzY29yZTogNzgsIHRhcmdldDogZ29hbFRhcmdldCB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcImxlYWRlclwiLCBzY29yZTogMjIsIHRhcmdldDogaGVyZENlbnRlck9mKGgsIGRpbSwgbGVhZGVyKSB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHJvbGUgPT09IFwic2VudGluZWxcIikge1xuICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwic2VudGluZWxcIiwgc2NvcmU6IDUwLCB0YXJnZXQ6IHNlbnRpbmVsUG9zdChoLCBkaW0sIGxlYWRlcikgfSk7XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSBcIm5hbm55XCIpIHtcbiAgICAgIGNvbnN0IGZvYWxzID0gZm9hbHNOZWFyKGRpbSwgaC5sb2NhdGlvbiwgMTIpO1xuICAgICAgbGV0IHN0cmF5OiBhbnk7XG4gICAgICBmb3IgKGNvbnN0IGYgb2YgZm9hbHMpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBmLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbE5hbm55LCBoLmlkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgZCA9IGRpc3QyKGYubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgICAgICBpZiAoZCA+IDUgJiYgKCFzdHJheSB8fCBkID4gZGlzdDIoc3RyYXkubG9jYXRpb24sIGgubG9jYXRpb24pKSkgc3RyYXkgPSBmO1xuICAgICAgfVxuICAgICAgaWYgKGZvYWxzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY2FuZHMucHVzaCh7XG4gICAgICAgICAgZ29hbDogXCJuYW5ueVwiLFxuICAgICAgICAgIHNjb3JlOiB3ZWF0aGVyID09PSBcInRodW5kZXJcIiA/IDgyIDogc3RyYXkgPyA1OCA6IDMwLFxuICAgICAgICAgIHRhcmdldDogc3RyYXkgPyBzdHJheS5sb2NhdGlvbiA6IGZvYWxzWzBdLmxvY2F0aW9uLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHJvbGUgPT09IFwic2NvdXRcIikge1xuICAgICAgc2NvdXRXb3JrKGgsIGRpbSwgbm93KTtcbiAgICAgIGNvbnN0IGFuZyA9ICgoTWF0aC5mbG9vcihub3cgLyA5MDAwKSAqIDM3ICsgKGguaWQuY2hhckNvZGVBdCgwKSB8fCAwKSkgJSAzNjApICogKE1hdGguUEkgLyAxODApO1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZ3JvdW5kUG9pbnQoZGltLCB7XG4gICAgICAgIHg6IGgubG9jYXRpb24ueCArIE1hdGguY29zKGFuZykgKiA3LFxuICAgICAgICB5OiBoLmxvY2F0aW9uLnksXG4gICAgICAgIHo6IGgubG9jYXRpb24ueiArIE1hdGguc2luKGFuZykgKiA3LFxuICAgICAgfSk7XG4gICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJzY291dFwiLCBzY29yZTogMjgsIHRhcmdldCB9KTtcbiAgICB9XG5cbiAgICAvLyAtLS0gRnJpZW5kLCBwbGF5LCBpZGxlIC0tLVxuICAgIGxldCBmcmllbmQ6IGFueTtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgb3RoZXJzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGgubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgbGV0IGJkID0gSW5maW5pdHk7XG4gICAgICBmb3IgKGNvbnN0IG8gb2Ygb3RoZXJzKSB7XG4gICAgICAgIGlmIChvLmlkID09PSBoLmlkIHx8IG8uaGFzVGFnKFwiaHNfbGVhZFwiKSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGQgPSBkaXN0MihvLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgICAgICAgaWYgKGQgPCBiZCkge1xuICAgICAgICAgIGJkID0gZDtcbiAgICAgICAgICBmcmllbmQgPSBvO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICBmcmllbmQgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmIChmcmllbmQpIHtcbiAgICAgIGlmIChkaXN0MihmcmllbmQubG9jYXRpb24sIGgubG9jYXRpb24pID4gNC41KSBjYW5kcy5wdXNoKHsgZ29hbDogXCJmcmllbmRcIiwgc2NvcmU6IDM2LCB0YXJnZXQ6IGZyaWVuZC5sb2NhdGlvbiB9KTtcbiAgICAgIGVsc2UgY2FuZHMucHVzaCh7IGdvYWw6IFwiZnJpZW5kXCIsIHNjb3JlOiAyMCwgdGFyZ2V0OiB1bmRlZmluZWQgfSk7XG4gICAgfVxuICAgIGlmIChcbiAgICAgIHJlc3QgPT09IDAgJiZcbiAgICAgIHdlYXRoZXIgPT09IFwiY2xlYXJcIiAmJlxuICAgICAgIW5pZ2h0ICYmXG4gICAgICAobW9vZCA9PT0gXCJpbnNwaXJlZFwiIHx8IG1vb2QgPT09IFwiY2FsbVwiKSAmJlxuICAgICAgbm93IC0gKHBsYXlBdC5nZXQoaC5pZCkgPz8gMCkgPiAxMjAwMCAmJlxuICAgICAgTWF0aC5yYW5kb20oKSA8IDAuMThcbiAgICApIHtcbiAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcInBsYXlcIiwgc2NvcmU6IDMwIH0pO1xuICAgIH1cbiAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJpZGxlXCIsIHNjb3JlOiAxMCB9KTtcblxuICAgIGNhbmRzLnNvcnQoKGEsIGMpID0+IGMuc2NvcmUgLSBhLnNjb3JlKTtcbiAgICBsZXQgYmVzdDogQ2FuZCA9IGNhbmRzWzBdID8/IHsgZ29hbDogXCJpZGxlXCIsIHNjb3JlOiAxMCB9O1xuXG4gICAgLy8gSHlzdGVyZXNpczogYSBzdGFydGVkIHRhc2sgaXMga2VwdCBmb3IgNS0xMCBzZWNvbmRzLCB1bmxlc3Mgc29tZXRoaW5nXG4gICAgLy8gdXJnZW50IGhhcHBlbnMgKHNjb3JlID49IDg1KSBvciB0aGUgbmV3IHRhc2sgaXMgbXVjaCBtb3JlIGltcG9ydGFudC5cbiAgICBpZiAobm93IDwgYi51bnRpbCkge1xuICAgICAgY29uc3QgY3VyID0gY2FuZHMuZmluZCgoYykgPT4gYy5nb2FsID09PSBiLmdvYWwpO1xuICAgICAgaWYgKGN1ciAmJiBiZXN0LnNjb3JlIDwgVVJHRU5UICYmIGJlc3Quc2NvcmUgPCBjdXIuc2NvcmUgKyBIWVNURVJFU0lTKSBiZXN0ID0gY3VyO1xuICAgIH1cbiAgICBpZiAoYmVzdC5nb2FsICE9PSBiLmdvYWwpIHtcbiAgICAgIGIuZ29hbCA9IGJlc3QuZ29hbDtcbiAgICAgIGIudW50aWwgPSBub3cgKyBMT0NLX01JTiArIE1hdGgucmFuZG9tKCkgKiBMT0NLX1ZBUjtcbiAgICAgIGlmIChiZXN0LmdvYWwgPT09IFwicGxheVwiKSBwbGF5QXQuc2V0KGguaWQsIG5vdyk7XG4gICAgfVxuICAgIGIuc2NvcmUgPSBiZXN0LnNjb3JlO1xuICAgIGIudGFyZ2V0ID0gYmVzdC50YXJnZXQ7XG4gICAgc2V0R29hbFByb3AoaCwgYi5nb2FsKTtcbiAgICBiLm5leHRUaGluayA9IG5vdyArIChkaXN0IDw9IExPRF9ORUFSID8gMTAwMCArIE1hdGgucmFuZG9tKCkgKiA1MDAgOiAzMDAwICsgTWF0aC5yYW5kb20oKSAqIDIwMDApO1xuICB9XG5cbiAgLy8gLS0tIEV4ZWN1dGUgdGhlIGNob3NlbiBnb2FsIC0tLVxuICBjb25zdCB0YXJnZXQgPSBiLnRhcmdldDtcbiAgc3dpdGNoIChiLmdvYWwpIHtcbiAgICBjYXNlIFwiYXZvaWRcIjpcbiAgICAgIGlmIChhdm9pZFRhcmdldCAmJiBkaXN0Mihhdm9pZFRhcmdldCwgaC5sb2NhdGlvbikgPiAwLjUpIHN0ZXBUb3dhcmQoaCwgYXZvaWRUYXJnZXQsIDAuNjUpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImNhbGxcIjpcbiAgICAgIGlmIChvd25lciAmJiBjYWxsVW50aWwgPiBub3cpIHtcbiAgICAgICAgaWYgKGRpc3QyKG93bmVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKSA+IDIuMikgc3RlcFRvd2FyZChoLCBvd25lci5sb2NhdGlvbiwgMC44NSk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiYmVsbFwiOiB7XG4gICAgICBpZiAoUy5nZXROdW0oaCwgUy5LLmJlbGwsIDApIDw9IG5vdykge1xuICAgICAgICBTLnNldE51bShoLCBTLksuYmVsbCwgMCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY29uc3QgdCA9IHsgeDogUy5nZXROdW0oaCwgUy5LLmdvYWxYLCAwKSwgeTogUy5nZXROdW0oaCwgUy5LLmdvYWxZLCAwKSwgejogUy5nZXROdW0oaCwgUy5LLmdvYWxaLCAwKSB9O1xuICAgICAgaWYgKGRpc3QyKHQsIGgubG9jYXRpb24pID4gMykgc3RlcFRvd2FyZChoLCB0LCAwLjc1KTtcbiAgICAgIGVsc2UgUy5zZXROdW0oaCwgUy5LLmJlbGwsIDApO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIGNhc2UgXCJ5aWVsZFwiOiB7XG4gICAgICBpZiAoUy5nZXROdW0oaCwgUy5LLnlpZWxkLCAwKSA8PSBub3cpIGJyZWFrO1xuICAgICAgY29uc3QgdHJvdWdoID0gY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgOCk7XG4gICAgICBpZiAodHJvdWdoKSB7XG4gICAgICAgIGNvbnN0IGR4ID0gaC5sb2NhdGlvbi54IC0gdHJvdWdoLng7XG4gICAgICAgIGNvbnN0IGR6ID0gaC5sb2NhdGlvbi56IC0gdHJvdWdoLno7XG4gICAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeikgfHwgMTtcbiAgICAgICAgc3RlcFRvd2FyZChoLCB7IHg6IHRyb3VnaC54ICsgKGR4IC8gbGVuKSAqIDMuMiwgeTogaC5sb2NhdGlvbi55LCB6OiB0cm91Z2gueiArIChkeiAvIGxlbikgKiAzLjIgfSwgMC42KTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlIFwid2F0ZXJcIjpcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgaWYgKGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAyLjIpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjYyKTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJmb29kXCI6XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGlmIChkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMi4wKSB7XG4gICAgICAgICAgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNTUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IHRyb3VnaCA9IGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDYpO1xuICAgICAgICAgIGlmICh0cm91Z2ggJiYgZGlzdDIodHJvdWdoLCBoLmxvY2F0aW9uKSA8IDMpIHRyb3VnaENvbnRlc3QoaCwgZGltLCB0cm91Z2gsIG5vdyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJzYWx0XCI6XG4gICAgICBpZiAodGFyZ2V0ICYmIGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAxLjgpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjU1KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJoaWRlXCI6XG4gICAgICBpZiAodGFyZ2V0ICYmIGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAxLjgpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImhlcmRcIjpcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgY29uc3QgZCA9IGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbik7XG4gICAgICAgIGlmIChkID4gMS4yKSBzdGVwVG93YXJkKGgsIHRhcmdldCwgZCA+IDEwID8gMC44NSA6IDAuNTgpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcInNsZWVwXCI6XG4gICAgICBleGVjdXRlU2xlZXAoaCwgZGltLCB3ZWF0aGVyLCBuaWdodCwgdGFyZ2V0LCBub3cpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImxlYWRlclwiOiB7XG4gICAgICBjb25zdCBjbWRVbnRpbCA9IFMuZ2V0TnVtKGgsIFMuSy5sZWFkQ21kLCAwKTtcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgY29uc3QgZCA9IGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbik7XG4gICAgICAgIGlmIChjbWRVbnRpbCA+IG5vdykge1xuICAgICAgICAgIGlmIChkID4gMi4yKSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC43Mik7XG4gICAgICAgIH0gZWxzZSBpZiAoZCA+IDYpIHtcbiAgICAgICAgICBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC41KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIGNhc2UgXCJzZW50aW5lbFwiOiB7XG4gICAgICBjb25zdCB0aCA9IGZpbmRUaHJlYXQoZGltLCBoLmxvY2F0aW9uLCAxNCwgdHJ1ZSk7XG4gICAgICBpZiAodGgpIHNlbnRpbmVsV2FybihoLCB0aCwgbm93KTtcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgaWYgKGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAxLjIpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjUpO1xuICAgICAgICBlbHNlIHR1cm5IZWFkKGgsIG5vdyk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgY2FzZSBcIm5hbm55XCI6XG4gICAgICBpZiAodGFyZ2V0ICYmIGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAzLjUpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjYpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcInNjb3V0XCI6XG4gICAgICBpZiAodGFyZ2V0ICYmIGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAxLjUpIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjUpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImZyaWVuZFwiOlxuICAgICAgaWYgKHRhcmdldCAmJiBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gNC41KSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC41KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJwbGF5XCI6XG4gICAgICBpZiAobm93IC0gKHBsYXlBdC5nZXQoaC5pZCkgPz8gMCkgPiAxODAwKSB7XG4gICAgICAgIHBsYXlBdC5zZXQoaC5pZCwgbm93KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBhID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICAgIGguYXBwbHlJbXB1bHNlKHsgeDogTWF0aC5jb3MoYSkgKiAwLjI1LCB5OiAwLjMsIHo6IE1hdGguc2luKGEpICogMC4yNSB9KTtcbiAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiaWRsZVwiOlxuICAgIGRlZmF1bHQ6XG4gICAgICBpZGxlQmVoYXZpb3IoaCwgZGltLCB3ZWF0aGVyLCBuaWdodCk7XG4gICAgICBicmVhaztcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja0JlaGF2aW9yKCk6IHZvaWQge1xuICBjb25zdCBuaWdodCA9IGlzTmlnaHROb3coKTtcbiAgY29uc3QgcGxheWVycyA9IHdvcmxkLmdldEFsbFBsYXllcnMoKTtcbiAgaWYgKHBsYXllcnMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gIGNvbnN0IHNlZW4gPSBuZXcgTWFwPHN0cmluZywgeyBoOiBhbnk7IGRpbTogYW55OyBwOiBhbnk7IGRpc3Q6IG51bWJlcjsgd2VhdGhlcjogV2VhdGhlciB9PigpO1xuICBmb3IgKGNvbnN0IHAgb2YgcGxheWVycykge1xuICAgIGxldCBkaW06IGFueTtcbiAgICB0cnkge1xuICAgICAgZGltID0gcC5kaW1lbnNpb247XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgY29uc3Qgd2VhdGhlciA9IHdlYXRoZXJPZihkaW0pO1xuICAgIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogTE9EX01JRCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgIGNvbnN0IGQgPSBkaXN0MihoLmxvY2F0aW9uLCBwLmxvY2F0aW9uKTtcbiAgICAgIGNvbnN0IHByZXYgPSBzZWVuLmdldChoLmlkKTtcbiAgICAgIGlmICghcHJldiB8fCBkIDwgcHJldi5kaXN0KSBzZWVuLnNldChoLmlkLCB7IGgsIGRpbSwgcCwgZGlzdDogZCwgd2VhdGhlciB9KTtcbiAgICB9XG4gIH1cbiAgZm9yIChjb25zdCBpdGVtIG9mIHNlZW4udmFsdWVzKCkpIHtcbiAgICBjb25zdCB7IGgsIGRpbSwgcCwgZGlzdCwgd2VhdGhlciB9ID0gaXRlbTtcbiAgICB0cnkge1xuICAgICAgLy8gUmFpbiBtYWtlcyB0aGUgY29hdCB3ZXQ7IGNsZWFyIHdlYXRoZXIgZHJpZXMgaXQuXG4gICAgICBjb25zdCB3ZXQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksud2V0KSA9PT0gdHJ1ZTtcbiAgICAgIGlmICh3ZWF0aGVyID09PSBcImNsZWFyXCIgJiYgd2V0KSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksud2V0LCBmYWxzZSk7XG4gICAgICBlbHNlIGlmICh3ZWF0aGVyICE9PSBcImNsZWFyXCIgJiYgIXdldCkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndldCwgdHJ1ZSk7XG4gICAgICAvLyBXaW50ZXI6IHNub3cgYW5kIGljZSBzbG93IGhvcnNlcyBkb3duICh3aW50ZXIgaG9yc2VzaG9lcyBoZWxwKS5cbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICBpZiAoIWguaGFzVGFnKFwiaHNfbGVhZFwiKSkge1xuICAgICAgICBpZiAoKCFiciB8fCBici5wZXJrICE9PSBcImZpcmVcIikgJiYgIWhhc1dpbnRlcnNob2UoaCkgJiYgaXNXaW50ZXJBdChoKSkge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy8gUmFpbiBhbmQgdGh1bmRlciBjYW4gZ2l2ZSBhbiBhZHVsdCBob3JzZSBhIGNvbGQuXG4gICAgICAgIGlmICh3ZWF0aGVyICE9PSBcImNsZWFyXCIgJiYgIVMuaXNCYWJ5KGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSAmJiAhaXNDb2xkKGgpKSB7XG4gICAgICAgICAgaWYgKCghYnIgfHwgYnIucGVyayAhPT0gXCJmaXJlXCIpICYmIE1hdGgucmFuZG9tKCkgPCAwLjAwNikgY2F0Y2hDb2xkKGgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBiZWhhdmlvck9mKGgsIHAsIGRpbSwgd2VhdGhlciwgbmlnaHQsIGRpc3QpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKFwiYmVoYXZpb3JcIiwgZSk7XG4gICAgfVxuICB9XG59XG5cbi8vIC0tLS0gSGVyZCBsZWFkZXJzaGlwIHRyYW5zZmVyIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrSGVyZCgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgY29uc3QgbWVtYmVyczogYW55W10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgaWYgKFMuaXNUYW1lZChoKSB8fCBTLmlzQmFieShoKSB8fCBoLmhhc1RhZyhcImhzX2xlYWRcIikpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbGlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmICghbGlkKSBjb250aW51ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmICghaC5oYXNUYWcoXCJoc19oZXJkXCIpKSBoLmFkZFRhZyhcImhzX2hlcmRcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBtZW1iZXJzLnB1c2goaCk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBtZW1iZXJzKSB7XG4gICAgICBjb25zdCBsaWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgbGV0IGxlYWRlcjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGVhZGVyID0gbGlkID8gd29ybGQuZ2V0RW50aXR5KGxpZCkgOiB1bmRlZmluZWQ7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgbGVhZGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgY29uc3QgbGVhZGVyR29uZSA9ICFsZWFkZXIgfHwgKGxlYWRlci5kaW1lbnNpb24gJiYgbGVhZGVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKTtcbiAgICAgIGxldCB3ZWFrID0gbGVhZGVyR29uZTtcbiAgICAgIGlmIChsZWFkZXIgJiYgIXdlYWspIHtcbiAgICAgICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGxlYWRlcik7XG4gICAgICAgIGNvbnN0IHN0ID0gUy5nZXROdW0obGVhZGVyLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgICAgICAgY29uc3QgZCA9IGRpc3QyKGxlYWRlci5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgICAgIHdlYWsgPVxuICAgICAgICAgIGhwLmN1ciA8IGhwLm1heCAqIDAuNCB8fFxuICAgICAgICAgIHN0IDwgMTUgfHxcbiAgICAgICAgICBTLmlzVGFtZWQobGVhZGVyKSB8fFxuICAgICAgICAgIFMuaXNSaWRkZW4obGVhZGVyKSB8fFxuICAgICAgICAgIGQgPiAzNjtcbiAgICAgIH1cbiAgICAgIGlmICghd2VhaykgY29udGludWU7XG4gICAgICBjb25zdCBwZWVycyA9IG1lbWJlcnMuZmlsdGVyKFxuICAgICAgICAobSkgPT4gKG0uZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID09PSBsaWQgJiYgIVMuaXNCYWJ5KG0pLFxuICAgICAgKTtcbiAgICAgIGlmIChwZWVycy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGxldCBiZXN0OiBhbnk7XG4gICAgICBsZXQgYmVzdFNjb3JlID0gLTE7XG4gICAgICBmb3IgKGNvbnN0IG0gb2YgcGVlcnMpIHtcbiAgICAgICAgaWYgKG0uaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKG0pO1xuICAgICAgICBjb25zdCBmcmFjID0gaHAuY3VyIC8gTWF0aC5tYXgoMSwgaHAubWF4KTtcbiAgICAgICAgY29uc3QgdHIgPSBTLnRyYWl0T2YobSkuaWQ7XG4gICAgICAgIGNvbnN0IHNjb3JlID0gZnJhYyArICh0ciA9PT0gXCJicmF2ZVwiID8gMC41IDogdHIgPT09IFwiZmFzdFwiID8gMC4yIDogdHIgPT09IFwic2h5XCIgPyAtMC4zIDogMCk7XG4gICAgICAgIGlmIChzY29yZSA+IGJlc3RTY29yZSkge1xuICAgICAgICAgIGJlc3RTY29yZSA9IHNjb3JlO1xuICAgICAgICAgIGJlc3QgPSBtO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoIWJlc3QgfHwgYmVzdC5pZCA9PT0gbGlkKSBjb250aW51ZTtcbiAgICAgIGZvciAoY29uc3QgbSBvZiBwZWVycykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG0uc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBiZXN0LmlkKTtcbiAgICAgICAgICBtLmFkZFRhZyhcImhzX2hlcmRcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoIWJlc3QuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lKSkgYmVzdC5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgICAgYmVzdC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7XG4gICAgICAgICAgeDogYmVzdC5sb2NhdGlvbi54LFxuICAgICAgICAgIHk6IGJlc3QubG9jYXRpb24ueSArIDEuNixcbiAgICAgICAgICB6OiBiZXN0LmxvY2F0aW9uLnosXG4gICAgICAgIH0pO1xuICAgICAgICBiZXN0LmRpbWVuc2lvbi5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiLCBiZXN0LmxvY2F0aW9uKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuLy8gLS0tLSBWaWxsYWdlIGJlbGwgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuLy8gQSB2aWxsYWdlIGJlbGwgY2FsbHMgdGFtZWQgaG9yc2VzOiB0aGV5IGdldCBhbGVydCBhbmQgY29tZSBjbG9zZXIgdG8gdGhlaXJcbi8vIGhvbWUgdHJvdWdoIG9yIHRoZSBuZWFyZXN0IGhpdGNoaW5nIHBvc3QuXG5leHBvcnQgZnVuY3Rpb24gb25CZWxsUmluZyhwOiBhbnksIGI6IGFueSk6IHZvaWQge1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhvcnNlcyA9IGIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiAzMiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICBob3JzZXMgPSBbXTtcbiAgfVxuICBsZXQgbiA9IDA7XG4gIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICBpZiAoIVMuaXNUYW1lZChoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSB8fCBoLmhhc1RhZyhcImhzX2xlYWRcIikpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBsZXQgdGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IGhvbWUgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaG9tZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKGhvbWUpIHtcbiAgICAgICAgY29uc3QgYSA9IGhvbWUuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgICAgICBpZiAoYS5sZW5ndGggPT09IDMgJiYgYS5ldmVyeSgodikgPT4gIU51bWJlci5pc05hTih2KSkpIHRhcmdldCA9IHsgeDogYVswXSwgeTogYVsxXSwgejogYVsyXSB9O1xuICAgICAgfVxuICAgICAgaWYgKCF0YXJnZXQpIHtcbiAgICAgICAgY29uc3QgcG9zdCA9IGNhY2hlZEZpbmQoaCwgXCJoaXRjaFwiLCBbXCJoczpoaXRjaGluZ19wb3N0XCIsIFwiaHM6ZmVlZF90cm91Z2hcIl0sIDEwKTtcbiAgICAgICAgaWYgKHBvc3QpIHRhcmdldCA9IHBvc3Q7XG4gICAgICB9XG4gICAgICBpZiAoIXRhcmdldCkgdGFyZ2V0ID0geyB4OiBiLmxvY2F0aW9uLnggKyAwLjUsIHk6IGIubG9jYXRpb24ueSArIDEsIHo6IGIubG9jYXRpb24ueiArIDAuNSB9O1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmdvYWxYLCB0YXJnZXQueCk7XG4gICAgICBTLnNldE51bShoLCBTLksuZ29hbFksIHRhcmdldC55KTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5nb2FsWiwgdGFyZ2V0LnopO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmJlbGwsIG5vdyArIDE1MDAwKTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5yZXN0LCAwKTtcbiAgICAgIGJyYWlucy5kZWxldGUoaC5pZCk7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIG4rKztcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGlmIChuID4gMCkge1xuICAgICAgYi5kaW1lbnNpb24ucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIiwgYi5sb2NhdGlvbik7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4oYFx1RDgzRFx1REQxNCBcdTA0MUFcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0I6ICR7bn0gXHUwNDNCXHUwNDNFXHUwNDQ4LiBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzZcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDM4IFx1MDQzOFx1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0M0EgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzguYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihcIlx1RDgzRFx1REQxNCBcdTA0MUFcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0IgXHUwNDM3XHUwNDMyXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDQyLCBcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyLlwiKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCB7IGdvYWxPZiB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IEJSRUVEUywgTVlUSElDQUxfQlJFRURTLCBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBxdWVzdEV2ZW50LCB0aWNrUXVlc3RzIH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyB0aWNrU3RydWN0dXJlcyB9IGZyb20gXCIuL3N0cnVjdHVyZXNcIjtcbmltcG9ydCB7IHRpY2tDcm9wcyB9IGZyb20gXCIuL3dvcmxkXCI7XG5pbXBvcnQgeyBzeW5jSG9yc2VWaXN1YWxzIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyByZWNvcmRSaWRlLCByZWNvcmRUYW1lZEJyZWVkIH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciwgc2FmZVRpY2sgfSBmcm9tIFwiLi9kaWFnXCI7XG5pbXBvcnQge1xuICBjYWNoZWRGaW5kLFxuICBjdXJlQ29sZCxcbiAgaGFzV2ludGVyc2hvZSxcbiAgaW5pdENoYXRDYWxsLFxuICBpbml0V2VhdGhlcixcbiAgaXNDb2xkLFxuICBpc1dpbnRlckF0LFxuICBwYW5pYyxcbiAgdGlja0JlaGF2aW9yLFxuICB0aWNrRm9hbEZsaWdodCxcbiAgdGlja0hlcmQsXG4gIHdlYXRoZXJPZixcbiAgc3RyYW5nZXJXYXJuVGljayxcbiAgV0FSTV9CTE9DS1MsXG59IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5pbXBvcnQgKiBhcyBBSSBmcm9tIFwiLi9haVwiO1xuaW1wb3J0IHsgdGlja0ZsaWdodCB9IGZyb20gXCIuL2ZsaWdodFwiO1xuXG5jb25zdCBHQUlUX0RSQUlOID0gWzAsIDAuNSwgMC45LCAxLjVdO1xuXG5mdW5jdGlvbiBtb3VudE9mKHA6IGFueSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgciA9IHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKTtcbiAgICByZXR1cm4gciAmJiByLmVudGl0eVJpZGluZ09uO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5lYXJieUhvcnNlcyhkaW06IGFueSwgbG9jOiBhbnksIGRpc3Q6IG51bWJlcik6IGFueVtdIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGxvYywgbWF4RGlzdGFuY2U6IGRpc3QsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIGlzTmlnaHQoKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgdCA9ICh3b3JsZCBhcyBhbnkpLmdldFRpbWVPZkRheSA/IHdvcmxkLmdldFRpbWVPZkRheSgpIDogMDtcbiAgICByZXR1cm4gdCA+IDEzMDAwICYmIHQgPCAyMzAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRvcFNvbGlkKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogbnVtYmVyIHtcbiAgZm9yIChsZXQgZHkgPSAxNDsgZHkgPj0gLTE0OyBkeS0tKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkgKyBkeSksIHo6IE1hdGguZmxvb3IoeikgfSk7XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuICAgICAgaWYgKGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGF2YVwiKSByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNodW5rIG1heSBub3QgYmUgbG9hZGVkXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLmZsb29yKHkpO1xufVxuXG5mdW5jdGlvbiBhcHBseUhvcnNlRWZmZWN0cyhoOiBhbnksIGdhaXQ6IG51bWJlciwgc3RhbWluYTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzcGVlZFwiKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoc3RhbWluYSA8PSAwIHx8IGdhaXQgPD0gMCkge1xuICAgIGlmIChzdGFtaW5hIDw9IDApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGFtcCA9IE1hdGgubWluKDMsIGdhaXQgLSAxICsgKHNob2UgJiYgc2hvZS5hbXAgPj0gMiA/IDEgOiAwKSk7XG4gIHRyeSB7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IGFtcCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHRyZWFkUGVya3MoaDogYW55LCByaWRlcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gIGlmICghYnIpIHJldHVybjtcbiAgY29uc3QgZGltID0gaC5kaW1lbnNpb247XG4gIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gIHRyeSB7XG4gICAgc3dpdGNoIChici5wZXJrKSB7XG4gICAgICBjYXNlIFwiaGVhbF9yaWRlclwiOlxuICAgICAgICBpZiAocmlkZXIpIHJpZGVyLmFkZEVmZmVjdChcInJlZ2VuZXJhdGlvblwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMTUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGxvYyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcImdsaWRlXCI6XG4gICAgICAgIGlmIChyaWRlcikge1xuICAgICAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIGlmIChTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMikgcmlkZXIuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwiZmlyZVwiOiB7XG4gICAgICAgIGlmIChyaWRlcikgcmlkZXIuYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4yKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCBsb2MpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGJlbG93ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCksIHk6IE1hdGguZmxvb3IobG9jLnkgLSAwLjUpLCB6OiBNYXRoLmZsb29yKGxvYy56KSB9KTtcbiAgICAgICAgICBpZiAoYmVsb3cgJiYgKGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bGF2YVwiIHx8IGJlbG93LnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Zmxvd2luZ19sYXZhXCIpKSB7XG4gICAgICAgICAgICBjb25zdCB2ID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGxvYy54ICsgdi54ICogMC4wNSwgeTogbG9jLnkgKyAwLjEyLCB6OiBsb2MueiArIHYueiAqIDAuMDUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJuaWdodFwiOlxuICAgICAgICBpZiAoaXNOaWdodCgpKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJzaGltbWVyXCI6XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4xKSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gYXBwbHlTYWRkbGVBbmRMYW1wKGg6IGFueSwgcmlkZXI6IGFueSwgYnI6IGFueSk6IHZvaWQge1xuICBpZiAoYnIgJiYgYnIubXl0aGljYWwpIHF1ZXN0RXZlbnQocmlkZXIsIFwibXl0aGljXCIpO1xuICB0cnkge1xuICAgIGNvbnN0IGludjogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IHNhZGRsZUlkOiBzdHJpbmcgfCB1bmRlZmluZWQgPSBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQ7XG4gICAgaWYgKHNhZGRsZUlkID09PSBcImhzOnNhZGRsZV9yYWNlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBlbHNlIGlmIChzYWRkbGVJZCA9PT0gXCJoczpzYWRkbGVfYmF0dGxlXCIpIHtcbiAgICAgIHJpZGVyLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFtcCkgPT09IHRydWUpIHtcbiAgICBjb25zdCBuaWdodCA9IGlzTmlnaHQoKTtcbiAgICBpZiAobmlnaHQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJpZGVyLmFkZEVmZmVjdChcIm5pZ2h0X3Zpc2lvblwiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpiYXNpY19mbGFtZV9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS45LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tSaWRlcnMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICBsZXQgZ2FpdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKSkpO1xuICAgIGxldCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApO1xuICAgIGNvbnN0IHRyYWl0ID0gUy50cmFpdE9mKGgpLmlkO1xuICAgIGNvbnN0IG1vdmluZyA9IFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4wODtcbiAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIC8vIHYxLjggbW9vZDogaW5zcGlyZWQgaG9yc2VzIGFyZSBhIGJpdCBmYXN0ZXIgYW5kIHJlY292ZXIgYmV0dGVyO1xuICAgIC8vIHRpcmVkIGFuZCBzYWQgaG9yc2VzIGFyZSBzbG93ZXIgYW5kIHJlbHVjdGFudCB0byBzcGVlZCB1cC5cbiAgICBjb25zdCBtb29kID0gQUkubW9vZE9mKGgpO1xuICAgIGlmIChtb3ZpbmcgJiYgZ2FpdCA+IDApIHtcbiAgICAgIGxldCBkcmFpbiA9IEdBSVRfRFJBSU5bZ2FpdF07XG4gICAgICBpZiAodHJhaXQgPT09IFwiZmFzdFwiKSBkcmFpbiAqPSAxLjI7XG4gICAgICBpZiAodHJhaXQgPT09IFwiY2FsbVwiKSBkcmFpbiAqPSAwLjk7XG4gICAgICBpZiAobW9vZCA9PT0gXCJpbnNwaXJlZFwiKSBkcmFpbiAqPSAwLjk7XG4gICAgICBpZiAobW9vZCA9PT0gXCJzYWRcIikgZHJhaW4gKj0gMS4xNTtcbiAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcInRvbHRcIiAmJiBnYWl0ID09PSAxKSBkcmFpbiAqPSAwLjY7XG4gICAgICBzdCAtPSBkcmFpbjtcbiAgICB9IGVsc2Uge1xuICAgICAgbGV0IHJlZ2VuID0gMS42ICogKGJyICYmIGJyLnBlcmsgPT09IFwibW91bnRhaW5cIiA/IDEuMiA6IDEpO1xuICAgICAgaWYgKHdlYXRoZXJPZihoLmRpbWVuc2lvbikgIT09IFwiY2xlYXJcIikgcmVnZW4gKj0gMC42NTtcbiAgICAgIC8vIEEgc2ljayBob3JzZSByZXN0cyB3b3JzZTogc3RhbWluYSBjb21lcyBiYWNrIHNsb3dlci5cbiAgICAgIGlmIChpc0NvbGQoaCkpIHJlZ2VuICo9IDAuNTtcbiAgICAgIGlmIChtb29kID09PSBcImluc3BpcmVkXCIpIHJlZ2VuICo9IDEuMTtcbiAgICAgIHN0ICs9IHJlZ2VuO1xuICAgIH1cbiAgICBzdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgc3QpKTtcbiAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgc3QpO1xuICAgIGlmIChzdCA8PSAwKSBnYWl0ID0gMDtcbiAgICBhcHBseUhvcnNlRWZmZWN0cyhoLCBnYWl0LCBzdCk7XG4gICAgLy8gV2ludGVyIHNub3cgYW5kIGljZSBtYWtlIGEgaG9yc2Ugc2xvd2VyOyB3aW50ZXIgaG9yc2VzaG9lcyBoZWxwLlxuICAgIGlmICghaGFzV2ludGVyc2hvZShoKSAmJiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZmlyZVwiKSAmJiBpc1dpbnRlckF0KGgpKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGlmICgobW9vZCA9PT0gXCJ0aXJlZFwiIHx8IG1vb2QgPT09IFwic2FkXCIpICYmIChtb3ZpbmcgfHwgZ2FpdCA+IDApKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDQwLCB7IGFtcGxpZmllcjogbW9vZCA9PT0gXCJzYWRcIiA/IDEgOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG1vb2QgPT09IFwiaW5zcGlyZWRcIiAmJiAhbW92aW5nICYmIE1hdGgucmFuZG9tKCkgPCAwLjA1KSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgdHJlYWRQZXJrcyhoLCBwKTtcbiAgICBhcHBseVNhZGRsZUFuZExhbXAoaCwgcCwgYnIpO1xuICAgIC8vIFRhbWVkIGhvcnNlcyBvYmV5IG9ubHkgdGhlaXIgb3duZXI7IGEgc3RyYW5nZXIgZ2V0cyBubyByZWFsIHNwZWVkLlxuICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoUy5pc1RhbWVkKGgpICYmIG93bmVySWQgJiYgb3duZXJJZCAhPT0gcC5pZCkge1xuICAgICAgaWYgKHN0cmFuZ2VyV2FyblRpY2soaC5pZCkpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNEXHUwNDM1IFx1MDQ0MVx1MDQzQlx1MDQ0M1x1MDQ0OFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDdcdTA0NDNcdTA0MzZcdTA0M0VcdTA0MzNcdTA0M0U6IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDM0XHUwNDQwXHUwNDQzXHUwNDMzXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMC5gKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGgucmVtb3ZlRWZmZWN0KFwic3BlZWRcIik7XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgMjAsIHsgYW1wbGlmaWVyOiAxLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKFMuaXNUYW1lZChoKSAmJiBvd25lcklkID09PSBwLmlkICYmIE1hdGgucmFuZG9tKCkgPCAwLjA0KSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgcmVjb3JkUmlkZShwLCBicik7XG4gICAgcmVjb3JkVGFtZWRCcmVlZChwLCBicj8uaWQpO1xuICAgIHN5bmNIb3JzZVZpc3VhbHMoaCk7XG4gICAgLy8gQXJtb3IgZW5jaGFudG1lbnRzIGhlbHAgdGhlIHJpZGVyLlxuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBjb25zdCBsaXN0ID0gcmF3ID8gSlNPTi5wYXJzZShyYXcpIDogW107XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShsaXN0KSkge1xuICAgICAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgICAgIGlmIChlLmlkID09PSBcInByb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcInByb2plY3RpbGVfcHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwiYmxhc3RfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcInJlc2lzdGFuY2VcIiwgNDAsIHsgYW1wbGlmaWVyOiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBOdW1iZXIoZS5sdmwpIC0gMSkpLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGUuaWQgPT09IFwiZmlyZV9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgIHAuYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZlYXRoZXJfZmFsbGluZ1wiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMwRSAke1MuR0FJVF9OQU1FU1tnYWl0XX0gIFx1MDBBN2Yke1MuYmFyKHN0LCAxMDAsIDgpfSBcdTAwQTc3XHUwNDEyXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0xhc3NvKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGlzdCA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xhc3NvZWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsaXN0ID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICBjb25zdCBwaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgcCA9IHBpZCA/IHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwbCkgPT4gcGwuaWQgPT09IHBpZCkgOiB1bmRlZmluZWQ7XG4gICAgICBpZiAoIXApIHtcbiAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXNzb0J5LCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZS5sb2NhdGlvbi54IC0gcC5sb2NhdGlvbi54O1xuICAgICAgICBjb25zdCBkeiA9IGUubG9jYXRpb24ueiAtIHAubG9jYXRpb24uejtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgIGlmIChkaXN0ID4gMjIpIHtcbiAgICAgICAgICBlLnJlbW92ZVRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRpc3QgPiAyLjIpIHtcbiAgICAgICAgICBlLnRlbGVwb3J0KHsgeDogcC5sb2NhdGlvbi54ICsgKGR4IC8gZGlzdCkgKiAxLjgsIHk6IHAubG9jYXRpb24ueSwgejogcC5sb2NhdGlvbi56ICsgKGR6IC8gZGlzdCkgKiAxLjggfSk7XG4gICAgICAgICAgZS5jbGVhclZlbG9jaXR5KCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0Rvd25lZCgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19kb3duZWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsaXN0ID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgICBjb25zdCB1bnRpbCA9IFMuZ2V0TnVtKGgsIFMuSy5kb3duZWQsIDApO1xuICAgICAgaWYgKERhdGUubm93KCkgPiB1bnRpbCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICAgICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCkgPT09IHRydWUpIHtcbiAgICAgICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgICAgIGNvbnN0IG9yaWcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgICAgICBjb25zdCBuYW1lVGFnID0gaC5uYW1lVGFnO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCB6aCA9IGRpbS5zcGF3bkVudGl0eShcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIiwgbG9jKTtcbiAgICAgICAgICAgIGlmIChvcmlnKSB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIG9yaWcpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdHJ1ZSk7XG4gICAgICAgICAgICB6aC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCBmYWxzZSk7XG4gICAgICAgICAgICBTLnNldE51bSh6aCwgUy5LLnRydXN0LCB0cnVzdCk7XG4gICAgICAgICAgICBpZiAobmFtZVRhZykgemgubmFtZVRhZyA9IG5hbWVUYWc7XG4gICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICAgICAgZGltLnBsYXlTb3VuZChcIm1vYi56b21iaWUuaW5mZWN0XCIsIGxvYyk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMTAwMCk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGguYXBwbHlEYW1hZ2UoMTAwMCk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICBjb25zdCBsZWZ0ID0gTWF0aC5jZWlsKCh1bnRpbCAtIERhdGUubm93KCkpIC8gMTAwMCk7XG4gICAgICAgIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICAgICAgICBpZiAocC5kaW1lbnNpb24uaWQgIT09IGguZGltZW5zaW9uLmlkKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBkeCA9IHAubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IHAubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgICAgICBpZiAoZHggKiBkeCArIGR6ICogZHogPCAxMDApIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyQjUwICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7bGVmdH0gXHUwNDQxLiBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzgsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzghYCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1pvbWJpZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBsZXQgbW9iczogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbW9icyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjQsIGZhbWlsaWVzOiBbXCJtb25zdGVyXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGxldCBoYW5kbGVkID0gMDtcbiAgICBmb3IgKGNvbnN0IHogb2YgbW9icykge1xuICAgICAgaWYgKCFTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyh6LnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgICAgaWYgKGhhbmRsZWQrKyA+PSA4KSBicmVhaztcbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC40NSkgY29udGludWU7XG4gICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaG9yc2VzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHoubG9jYXRpb24sIG1heERpc3RhbmNlOiA5LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkgY29udGludWU7XG4gICAgICBjb25zdCBoID0gaG9yc2VzWzBdO1xuICAgICAgaWYgKGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguYXBwbHlEYW1hZ2UoMiwgeyBjYXVzZTogXCJlbnRpdHlBdHRhY2tcIiwgZGFtYWdpbmdFbnRpdHk6IHogfSk7XG4gICAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAgIGlmIChiciAmJiBici5wZXJrID09PSBcImZpcmVcIikgY29udGludWU7XG4gICAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmNyaXRpY2FsX2hpdF9lbWl0dGVyXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNjYW5CbG9jayhkaW06IGFueSwgbG9jOiBhbnksIGlkczogc3RyaW5nW10sIHJhZGl1czogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGZvciAobGV0IGR4ID0gLXJhZGl1czsgZHggPD0gcmFkaXVzOyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAtcmFkaXVzOyBkeiA8PSByYWRpdXM7IGR6KyspIHtcbiAgICAgIGZvciAobGV0IGR5ID0gMDsgZHkgPD0gMjsgZHkrKykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKGxvYy54ICsgZHgpLCB5OiBNYXRoLmZsb29yKGxvYy55ICsgZHkpLCB6OiBNYXRoLmZsb29yKGxvYy56ICsgZHopIH0pO1xuICAgICAgICAgIGlmIChiICYmIGlkcy5pbmNsdWRlcyhiLnR5cGVJZCkpIHJldHVybiB0cnVlO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIHRpY2tDYXJlKCk6IHZvaWQge1xuICBjb25zdCBkb25lID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBob3JzZXMgPSBuZWFyYnlIb3JzZXMoZGltLCBwLmxvY2F0aW9uLCAzNik7XG4gICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgaWYgKFMuaXNCYWJ5KGgpKSBjb250aW51ZTtcbiAgICAgIC8vIFByb2Nlc3MgZXZlcnkgaG9yc2Ugb25jZSwgZXZlbiB3aGVuIHNldmVyYWwgcGxheWVycyBzdGFuZCBuZWFyYnkuXG4gICAgICBpZiAoZG9uZS5oYXMoaC5pZCkpIGNvbnRpbnVlO1xuICAgICAgZG9uZS5hZGQoaC5pZCk7XG4gICAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgICAgc3luY0hvcnNlVmlzdWFscyhoKTtcbiAgICAgIC8vIHYxLjc6IGNvbGQgaXMgY3VyZWQgYnkgYSB3YXJtIHN0YWJsZSAoc3RhbGwgb3IgY2FtcGZpcmUpIG9yIGJ5IGhlcmJzLlxuICAgICAgaWYgKGlzQ29sZChoKSkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgMTIwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGlmIChjYWNoZWRGaW5kKGgsIFwid2FybVwiLCBXQVJNX0JMT0NLUywgNCkpIHtcbiAgICAgICAgICBjb25zdCB3ID0gUy5nZXROdW0oaCwgUy5LLndhcm0sIDApICsgMTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksud2FybSwgdyk7XG4gICAgICAgICAgaWYgKHcgPj0gMykgY3VyZUNvbGQoaCwgXCJ3YXJtXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKFMuZ2V0TnVtKGgsIFMuSy53YXJtLCAwKSA+IDApIHtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksud2FybSwgMCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoUy5nZXROdW0oaCwgUy5LLndhcm0sIDApICE9PSAwKSB7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy53YXJtLCAwKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGJyID0gYnJlZWRPZkVudGl0eShoLnR5cGVJZCk7XG4gICAgICAvLyBFbmNoYW50ZWQgaG9yc2UgYXJtb3IgZ2l2ZXMgdGhlIGhvcnNlIGEgc21hbGwgYmxlc3NpbmcuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByYXdFbmNoID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBlbmNoTGlzdCA9IHJhd0VuY2ggPyBKU09OLnBhcnNlKHJhd0VuY2gpIDogW107XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGVuY2hMaXN0KSkge1xuICAgICAgICAgIGZvciAoY29uc3QgZSBvZiBlbmNoTGlzdCkge1xuICAgICAgICAgICAgaWYgKGUuaWQgPT09IFwicHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwicHJvamVjdGlsZV9wcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJibGFzdF9wcm90ZWN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDEyMCwgeyBhbXBsaWZpZXI6IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIE51bWJlcihlLmx2bCkgLSAxKSksIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZpcmVfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwiZmlyZV9yZXNpc3RhbmNlXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZlYXRoZXJfZmFsbGluZ1wiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgLy8gSG9tZSBzdGFibGU6IGEgaG9yc2Ugd2l0aCBhIGhvbWUgcmV0dXJucyB0byBpdHMgZmVlZCB0cm91Z2guXG4gICAgICBjb25zdCBob21lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChob21lICYmIFMuaXNUYW1lZChoKSAmJiAhUy5pc1JpZGRlbihoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAgY29uc3QgaHAgPSBob21lLnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgaWYgKGhwLmxlbmd0aCA9PT0gMyAmJiBocC5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHtcbiAgICAgICAgICBjb25zdCBkeCA9IGhwWzBdICsgMC41IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gaHBbMl0gKyAwLjUgLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgaWYgKGQgPiA5KSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiAxLjIsIHk6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiAxLjIgfSk7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyB0aGlyc3QgKGNhY2hlZCBibG9jayBzZWFyY2gpXG4gICAgICBsZXQgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgICAgIGNvbnN0IG5lYXJXYXRlciA9ICEhY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCAzKTtcbiAgICAgIGlmIChuZWFyV2F0ZXIpIHRoaXJzdCA9IE1hdGgubWluKDEwMCwgdGhpcnN0ICsgMjUpO1xuICAgICAgZWxzZSB0aGlyc3QgPSBNYXRoLm1heCgwLCB0aGlyc3QgLSAyKTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50aGlyc3QsIHRoaXJzdCk7XG4gICAgICBpZiAodGhpcnN0IDwgMjApIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDgwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyB0cm91Z2hzXG4gICAgICBpZiAoY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgMykpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgICAgICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIDIpKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDEwKSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoY2FjaGVkRmluZChoLCBcInNhbHRcIiwgW1wiaHM6c2FsdF9saWNrXCJdLCA0KSkge1xuICAgICAgICBTLnNldE51bShoLCBTLksuc3RhbWluYSwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKSArIDgpKTtcbiAgICAgIH1cbiAgICAgIC8vIHRldGhlciB0byBoaXRjaGluZyBwb3N0XG4gICAgICBjb25zdCB0ZXRoZXIgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudGV0aGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAodGV0aGVyKSB7XG4gICAgICAgIGlmIChTLmlzUmlkZGVuKGgpKSB7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlciwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBwYXJ0cyA9IHRldGhlci5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCA9PT0gMyAmJiBwYXJ0cy5ldmVyeSgobikgPT4gIU51bWJlci5pc05hTihuKSkpIHtcbiAgICAgICAgICAgIGNvbnN0IGR4ID0gaC5sb2NhdGlvbi54IC0gcGFydHNbMF07XG4gICAgICAgICAgICBjb25zdCBkeiA9IGgubG9jYXRpb24ueiAtIHBhcnRzWzJdO1xuICAgICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgICBpZiAoZCA+IDYpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogcGFydHNbMF0gKyAoZHggLyBkKSAqIDMsIHk6IHBhcnRzWzFdLCB6OiBwYXJ0c1syXSArIChkeiAvIGQpICogMyB9KTtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIEZvbGxvdyBtb2RlIGlzIGhhbmRsZWQgYnkgdGlja0ZvbGxvdyAodGFnIGhzX2ZvbGxvdyksIG9uY2UgcGVyIGhvcnNlLlxuICAgICAgaWYgKCFicikgY29udGludWU7XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tDYXJ0cygpOiB2b2lkIHtcbiAgLy8gSG9yc2VzIHRoYXQgcHVsbCBhIGNhcnQgYXJlIHRhZ2dlZCBoc19wdWxsaW5nLCBzbyBvbmUgbG9va3VwIHBlclxuICAvLyBkaW1lbnNpb24gcmVwbGFjZXMgdGhlIG9sZCBwZXItcGxheWVyIHJhZGl1cyBzY2FuIGV2ZXJ5IDIgdGlja3MuXG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBwdWxsaW5nOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBwdWxsaW5nID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfcHVsbGluZ1wiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgcHVsbGluZykge1xuICAgICAgY29uc3QgcHVsbElkID0gaC5nZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmICghcHVsbElkKSB7XG4gICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfcHVsbGluZ1wiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBsZXQgY2FydDogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgY2FydCA9IHdvcmxkLmdldEVudGl0eShwdWxsSWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNhcnQgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIWNhcnQgfHwgY2FydC5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoXCJoczpwdWxsXCIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgcm90ID0gaC5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgICAgIGNvbnN0IGJ4ID0gaC5sb2NhdGlvbi54IC0gTWF0aC5zaW4ocm90KSAqIDIuNjtcbiAgICAgICAgY29uc3QgYnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMi42O1xuICAgICAgICBjYXJ0LnRlbGVwb3J0KHsgeDogYngsIHk6IGgubG9jYXRpb24ueSwgejogYnogfSwgeyByb3RhdGlvbjogeyB4OiAwLCB5OiBoLmdldFJvdGF0aW9uKCkueSB9IH0pO1xuICAgICAgICBpZiAoY2FydC50eXBlSWQgPT09IFwiaHM6cGxvd1wiICYmIFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4xKSB7XG4gICAgICAgICAgZm9yIChsZXQgayA9IDE7IGsgPD0gMjsgaysrKSB7XG4gICAgICAgICAgICBjb25zdCBmeCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiBrO1xuICAgICAgICAgICAgY29uc3QgZnogPSBoLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGJwID0geyB4OiBNYXRoLmZsb29yKGZ4KSwgeTogTWF0aC5mbG9vcihoLmxvY2F0aW9uLnkpLCB6OiBNYXRoLmZsb29yKGZ6KSB9O1xuICAgICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayhicCk7XG4gICAgICAgICAgICBpZiAoYiAmJiAoYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX2Jsb2NrXCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRpcnRcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6Z3Jhc3NfcGF0aFwiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0X3dpdGhfcm9vdHNcIikpIHtcbiAgICAgICAgICAgICAgZGltLnNldEJsb2NrVHlwZShicCwgXCJtaW5lY3JhZnQ6ZmFybWxhbmRcIik7XG4gICAgICAgICAgICAgIGNvbnN0IGFib3ZlID0gZGltLmdldEJsb2NrKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSk7XG4gICAgICAgICAgICAgIGlmIChhYm92ZSAmJiBhYm92ZS50eXBlSWQgIT09IFwibWluZWNyYWZ0OmFpclwiKSBkaW0uc2V0QmxvY2tUeXBlKHsgeDogYnAueCwgeTogYnAueSArIDEsIHo6IGJwLnogfSwgXCJtaW5lY3JhZnQ6YWlyXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyB2MS44IGxpdmluZyBtYXJrZXQ6IHRoZSBXYW5kZXJpbmcgVHJhZGVyIHJlYWxseSBsZWFkcyAyLTMgaG9yc2VzIG9uIGEgbGVhZC5cbmZ1bmN0aW9uIHRpY2tUcmFkZXJzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgdHJhZGVyczogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgdHJhZGVycyA9IGRpbS5nZXRFbnRpdGllcyh7IHR5cGU6IFwiaHM6dHJhZGVyXCIgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0cmFkZXJzID0gW107XG4gICAgfVxuICAgIGZvciAoY29uc3QgdHIgb2YgdHJhZGVycykge1xuICAgICAgbGV0IG5lYXI6IGFueVtdID0gW107XG4gICAgICB0cnkge1xuICAgICAgICBuZWFyID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHRyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBuZWFyID0gW107XG4gICAgICB9XG4gICAgICBjb25zdCBsb3QgPSBuZWFyLmZpbHRlcigoaDogYW55KSA9PiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyKSA9PT0gdHIuaWQpO1xuICAgICAgaWYgKGxvdC5sZW5ndGggPCAyICYmIERhdGUubm93KCkgLSBTLmdldE51bSh0ciwgXCJoczpsb3RfdFwiLCAwKSA+IDgwMDApIHtcbiAgICAgICAgUy5zZXROdW0odHIsIFwiaHM6bG90X3RcIiwgRGF0ZS5ub3coKSk7XG4gICAgICAgIGNvbnN0IHBvb2wgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgICAgIGNvbnN0IG5lZWQgPSAyICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMikgLSBsb3QubGVuZ3RoO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG5lZWQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IGJyID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IGxvdC5sZW5ndGggKyBpO1xuICAgICAgICAgIGNvbnN0IGxvYyA9IHsgeDogdHIubG9jYXRpb24ueCArIChpZHggLSAxKSAqIDIgKyAxLjUsIHk6IHRyLmxvY2F0aW9uLnksIHo6IHRyLmxvY2F0aW9uLnogKyAyIH07XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IGggPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgbG9jKTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIGgudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fYWR1bHRcIik7XG4gICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBTLmFzc2lnblRyYWl0KGgpO1xuICAgICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCAxICsgTWF0aC5yb3VuZChNYXRoLnJhbmRvbSgpICogMjApIC8gMTApO1xuICAgICAgICAgICAgQUkuc2V0TW9vZChoLCBcImNhbG1cIik7XG4gICAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyLCB0ci5pZCk7XG4gICAgICAgICAgICBoLmFkZFRhZyhcImhzX2xlYWRcIik7XG4gICAgICAgICAgICBsb3QucHVzaChoKTtcbiAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICBsb2dFcnJvcihcInRyYWRlckxvdFwiLCBlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIFRoZSBsb3QgZm9sbG93cyB0aGUgdHJhZGVyIG9uIGEgdmlydHVhbCBsZWFkOiBiZWhpbmQgYW5kIHRvIHRoZSBzaWRlcy5cbiAgICAgIGxldCByb3QgPSAwO1xuICAgICAgdHJ5IHtcbiAgICAgICAgcm90ID0gKHRyLmdldFJvdGF0aW9uKCkueSAqIE1hdGguUEkpIC8gMTgwO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJvdCA9IDA7XG4gICAgICB9XG4gICAgICBjb25zdCBmeCA9IC1NYXRoLnNpbihyb3QpO1xuICAgICAgY29uc3QgZnogPSBNYXRoLmNvcyhyb3QpO1xuICAgICAgY29uc3QgcnggPSAtZno7XG4gICAgICBjb25zdCByeiA9IGZ4O1xuICAgICAgbGV0IGkgPSAwO1xuICAgICAgZm9yIChjb25zdCBoIG9mIGxvdCkge1xuICAgICAgICBpKys7XG4gICAgICAgIGNvbnN0IHNpZGUgPSBpICUgMiA9PT0gMCA/IDEgOiAtMTtcbiAgICAgICAgY29uc3QgYmFjayA9IDEuNyArIChpID4gMiA/IDEuMyA6IDApO1xuICAgICAgICBjb25zdCB0eCA9IHRyLmxvY2F0aW9uLnggLSBmeCAqIGJhY2sgKyByeCAqIHNpZGUgKiAxLjM1O1xuICAgICAgICBjb25zdCB0eiA9IHRyLmxvY2F0aW9uLnogLSBmeiAqIGJhY2sgKyByeiAqIHNpZGUgKiAxLjM1O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gdHggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSB0eiAtIGgubG9jYXRpb24uejtcbiAgICAgICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgICAgICBpZiAoZCA+IDAuNykge1xuICAgICAgICAgICAgY29uc3QgcyA9IE1hdGgubWluKDAuMjQsIGQpO1xuICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogcywgeTogaC5sb2NhdGlvbi55LCB6OiBoLmxvY2F0aW9uLnogKyAoZHogLyBkKSAqIHMgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICAvLyBGcmVlIGxvdCBob3JzZXMgd2hvc2UgdHJhZGVyIGlzIGdvbmUuXG4gICAgbGV0IGxlYWRzOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsZWFkcyA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX2xlYWRcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBsZWFkcyA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGVhZHMpIHtcbiAgICAgIGNvbnN0IHRpZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50cmFkZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGxldCB0cjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgdHIgPSB0aWQgPyB3b3JsZC5nZXRFbnRpdHkodGlkKSA6IHVuZGVmaW5lZDtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICB0ciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmICghdHIgfHwgIXRyLmRpbWVuc2lvbiB8fCB0ci5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfbGVhZFwiKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyLCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0cnlTcGF3bkhlcmQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuMTIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGV4aXN0aW5nID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgNDgpLmZpbHRlcigoaCkgPT4gIVMuaXNUYW1lZChoKSk7XG4gICAgaWYgKGV4aXN0aW5nLmxlbmd0aCA+PSAxMCkgY29udGludWU7XG4gICAgY29uc3QgcG9vbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICBjb25zdCBiciA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjAgKyBNYXRoLnJhbmRvbSgpICogMTI7XG4gICAgY29uc3QgeCA9IHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeiA9IHAubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3Q7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMiwgeik7XG4gICAgY29uc3QgY291bnQgPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMyk7XG4gICAgbGV0IGxlYWRlcklkOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeDogeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDUsIHksIHo6IHogKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1IH0pO1xuICAgICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgICAgICBpZiAoaSA9PT0gMCkge1xuICAgICAgICAgIGxlYWRlcklkID0gZS5pZDtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgZS5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChsZWFkZXJJZCkge1xuICAgICAgICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBsZWFkZXJJZCk7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGUuYWRkVGFnKFwiaHNfaGVyZFwiKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNwYXduSGVyZFwiLCBlKTtcbiAgICAgIH1cbiAgICB9XG4gICAgLy8gQSBmb2FsIHN0YXlzIGNsb3NlIHRvIGl0cyBtb3RoZXIgaW4gdGhlIGhlcmQuXG4gICAgaWYgKGxlYWRlcklkICYmIE1hdGgucmFuZG9tKCkgPCAwLjYpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGZvYWwgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgeyB4LCB5LCB6IH0pO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGZvYWwudHJpZ2dlckV2ZW50KFwibWluZWNyYWZ0OmVudGl0eV9ib3JuXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyLCBsZWFkZXJJZCk7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBsZWFkZXJJZCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZm9hbC5hZGRUYWcoXCJoc19oZXJkXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNwYXduRm9hbFwiLCBlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSHVydChldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGggPSBldi5odXJ0RW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShoKSkgcmV0dXJuO1xuICBTLmFzc2lnblRyYWl0KGgpO1xuICBjb25zdCBkbWcgPSBldi5kYW1hZ2VTb3VyY2U7XG4gIGNvbnN0IGF0dGFja2VyID0gZG1nPy5kYW1hZ2luZ0VudGl0eTtcbiAgLy8gU2h5IGhvcnNlcyBib2x0IGF3YXkgZnJvbSB3aG9ldmVyIGh1cnQgdGhlbS5cbiAgaWYgKGF0dGFja2VyICYmIFMudHJhaXRPZihoKS5pZCA9PT0gXCJzaHlcIiAmJiAhUy5pc1RhbWVkKGgpICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSAmJiBNYXRoLnJhbmRvbSgpIDwgMC43KSB7XG4gICAgcGFuaWMoaCwgYXR0YWNrZXIubG9jYXRpb24pO1xuICB9XG4gIGlmIChhdHRhY2tlciAmJiBhdHRhY2tlci50eXBlSWQgPT09IFwibWluZWNyYWZ0OnBsYXllclwiKSB7XG4gICAgQUkucmVjb3JkSGl0KGgsIGF0dGFja2VyLmlkKTtcbiAgfVxuICBjb25zdCBjYXVzZSA9IFN0cmluZyhkbWc/LmNhdXNlID8/IFwiXCIpLnRvTG93ZXJDYXNlKCk7XG4gIGlmIChjYXVzZSA9PT0gXCJmYWxsXCIgfHwgY2F1c2UgPT09IFwiZmFsbGRhbWFnZVwiIHx8IGNhdXNlID09PSBcImZhbGxfZGFtYWdlXCIpIHtcbiAgICBTLnNldE51bShoLCBTLksuZmVsbEF0LCBEYXRlLm5vdygpKTtcbiAgfVxuICBpZiAoYXR0YWNrZXIgJiYgYXR0YWNrZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIiAmJiBTLmlzVGFtZWQoaCkpIHtcbiAgICBjb25zdCBjdXIgPSBTLmJvbmRPZihoKTtcbiAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWF4KDAsIGN1ciAtIDAuNSkpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwID0gYXR0YWNrZXIgYXMgYW55O1xuICAgICAgaWYgKHAub25TY3JlZW5EaXNwbGF5ICYmIE1hdGguZmxvb3IoY3VyKSA+IE1hdGguZmxvb3IoUy5ib25kT2YoaCkpKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzk0IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzdcdTA0MzhcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEM6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfWApO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkRpZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRlYWQgPSBldi5kZWFkRW50aXR5O1xuICBpZiAoIVMuaXNIb3JzZUVudGl0eShkZWFkKSkgcmV0dXJuO1xuICBpZiAoZGVhZC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHJldHVybjtcbiAgaWYgKFMuaXNCYWJ5KGRlYWQpKSByZXR1cm47XG4gIGlmICghUy5pc1RhbWVkKGRlYWQpKSByZXR1cm47XG4gIGNvbnN0IHNyYyA9IGV2LmRhbWFnZVNvdXJjZTtcbiAgY29uc3Qga2lsbGVyID0gc3JjPy5kYW1hZ2luZ0VudGl0eTtcbiAgY29uc3QgYnlab21iaWUgPSAhIWtpbGxlciAmJiBTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhraWxsZXIudHlwZUlkKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBkZWFkLmxvY2F0aW9uO1xuICAgIGNvbnN0IGRpbSA9IGRlYWQuZGltZW5zaW9uO1xuICAgIGNvbnN0IHJlcGwgPSBkaW0uc3Bhd25FbnRpdHkoZGVhZC50eXBlSWQsIGxvYyk7XG4gICAgdHJ5IHtcbiAgICAgIHJlcGwudHJpZ2dlckV2ZW50KFwiaHM6c3Bhd25fdGFtZV9hZHVsdFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBTLm1hcmtUYW1lZChyZXBsKTtcbiAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgIGNvbnN0IGtleXMgPSBbUy5LLnRydXN0LCBTLksudHJhaXQsIFMuSy5wYXJlbnRzLCBTLksuc2hvZSwgUy5LLnNob2VEdXJhLCBTLksub3JpZywgUy5LLm1vZGVdO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IHYgPSBkZWFkLmdldER5bmFtaWNQcm9wZXJ0eShrZXkpO1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KGtleSwgdiBhcyBhbnkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZGVhZC5uYW1lVGFnKSByZXBsLm5hbWVUYWcgPSBkZWFkLm5hbWVUYWc7XG4gICAgaWYgKGJ5Wm9tYmllKSB7XG4gICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgaWYgKCFyZXBsLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3JpZykpIHtcbiAgICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcsIGRlYWQudHlwZUlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgUy5zZXROdW0ocmVwbCwgUy5LLmRvd25lZCwgRGF0ZS5ub3coKSArIDYwMDAwKTtcbiAgICByZXBsLmFkZFRhZyhcImhzX2Rvd25lZFwiKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IHJlcGwuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKDEpO1xuICAgICAgcmVwbC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCAyMDAsIHsgYW1wbGlmaWVyOiAxMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuZGVhdGhcIiwgbG9jKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja0ZvbGxvdygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19mb2xsb3dcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSB8fCBTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChtb2RlICE9PSBcImZvbGxvd1wiIHx8ICFTLmlzVGFtZWQoaCkpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKFMuaXNSaWRkZW4oaCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFvd25lcklkKSBjb250aW51ZTtcbiAgICAgIGxldCBvd25lcjogYW55O1xuICAgICAgdHJ5IHtcbiAgICAgICAgb3duZXIgPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb3duZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIW93bmVyIHx8IG93bmVyLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGR4ID0gb3duZXIubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICAgIGNvbnN0IGR6ID0gb3duZXIubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgaWYgKGQgPiA1ICYmIGQgPCA0MCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBkKSAqIDAuNywgeTogb3duZXIubG9jYXRpb24ueSA+IGgubG9jYXRpb24ueSArIDEuMiA/IG93bmVyLmxvY2F0aW9uLnkgOiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMC43IH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrU2hvZXMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBoID0gbW91bnRPZihwKTtcbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkgY29udGludWU7XG4gICAgY29uc3Qgc2hvZUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXNob2VJZCB8fCAhUy5TSE9FU1tzaG9lSWRdKSBjb250aW51ZTtcbiAgICBpZiAoUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjE1KSB7XG4gICAgICBsZXQgZHVyYSA9IFMuZ2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1tzaG9lSWRdLmR1cmFiaWxpdHkpO1xuICAgICAgZHVyYSAtPSAxO1xuICAgICAgaWYgKGR1cmEgPD0gMCkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2VEdXJhLCB1bmRlZmluZWQpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REQyOCBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDM4XHUwNDM3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDMwXHUwNDQxXHUwNDRDIFx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0M0NcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMhXCIpO1xuICAgICAgICAgIHAucGxheVNvdW5kKFwicmFuZG9tLmJyZWFrXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnNob2VEdXJhLCBkdXJhKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN0YXJ0U3lzdGVtcygpOiB2b2lkIHtcbiAgaW5pdFdlYXRoZXIoKTtcbiAgaW5pdENoYXRDYWxsKCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1JpZGVyc1wiLCB0aWNrUmlkZXJzKSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgc2FmZVRpY2soXCJ0aWNrTGFzc29cIiwgdGlja0xhc3NvKTtcbiAgICBzYWZlVGljayhcInRpY2tEb3duZWRcIiwgdGlja0Rvd25lZCk7XG4gICAgc2FmZVRpY2soXCJ0aWNrRm9sbG93XCIsIHRpY2tGb2xsb3cpO1xuICAgIHNhZmVUaWNrKFwidGlja1Nob2VzXCIsIHRpY2tTaG9lcyk7XG4gIH0sIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrRmxpZ2h0XCIsIHRpY2tGbGlnaHQpLCAyKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQ2FydHNcIiwgdGlja0NhcnRzKSwgMik7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0ZvYWxGbGlnaHRcIiwgdGlja0ZvYWxGbGlnaHQpLCA1KTtcblxuICAvLyB2MS44OiB0aGUgYnJhaW4gcnVucyBldmVyeSAxMCB0aWNrcyB3aXRoIGl0cyBvd24gTE9EIGFuZCBoeXN0ZXJlc2lzLlxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrQmVoYXZpb3JcIiwgdGlja0JlaGF2aW9yKSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tIZXJkXCIsIHRpY2tIZXJkKSwgNjApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tUcmFkZXJzXCIsIHRpY2tUcmFkZXJzKSwgMTApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tab21iaWVzXCIsIHRpY2tab21iaWVzKSwgMjApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiB7XG4gICAgc2FmZVRpY2soXCJ0aWNrQ2FyZVwiLCB0aWNrQ2FyZSk7XG4gICAgc2FmZVRpY2soXCJ0cnlTcGF3bkhlcmRcIiwgdHJ5U3Bhd25IZXJkKTtcbiAgfSwgMTAwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrUXVlc3RzXCIsIHRpY2tRdWVzdHMpLCAyMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0Nyb3BzXCIsIHRpY2tDcm9wcyksIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1N0cnVjdHVyZXNcIiwgdGlja1N0cnVjdHVyZXMpLCAyMDApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2hvd0JvbmRDaGFuZ2UocDogYW55LCBoOiBhbnksIG9sZExldmVsOiBudW1iZXIpOiB2b2lkIHtcbiAgY29uc3QgbHZsID0gUy5ib25kTGV2ZWwoaCk7XG4gIGlmIChsdmwgIT09IG9sZExldmVsKSB7XG4gICAgY29uc3QgdHh0ID0gbHZsID4gb2xkTGV2ZWwgPyBgXHVEODNEXHVEQzk2IFx1MDQxNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSBcdTA0MzJcdTA0NEJcdTA0NDBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0M0U6ICR7Uy5ib25kU3RhcnMobHZsKX1gIDogYFx1RDgzRFx1REM5NCBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YDtcbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKHR4dCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IHsgTVlUSElDQUxfQlJFRURTIH07XG4iLCAiaW1wb3J0IHsgd29ybGQsIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgQlJFRURTIH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5cbmNvbnN0IFNUUlVDVF9DRCA9IFwiaHM6c3RydWN0X2NkXCI7XG5jb25zdCBOT1JNQUwgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG5cbmZ1bmN0aW9uIHB1dChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgdHlwZTogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZGltLnNldEJsb2NrVHlwZSh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSksIHo6IE1hdGguZmxvb3IoeikgfSwgdHlwZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGNodW5rIGlzIG5vdCBsb2FkZWRcbiAgfVxufVxuXG5mdW5jdGlvbiB0b3BTb2xpZChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IG51bWJlciB7XG4gIGZvciAobGV0IGR5ID0gMTA7IGR5ID49IC0xMjsgZHktLSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5ICsgZHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgIGlmIChiLmlzU29saWQgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OndhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmZsb3dpbmdfd2F0ZXJcIiAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6bGVhdmVzXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0Om9ha19sZWF2ZXNcIikge1xuICAgICAgICByZXR1cm4gTWF0aC5mbG9vcih5ICsgZHkpICsgMTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gTWF0aC5mbG9vcih5KTtcbn1cblxuZnVuY3Rpb24gZmluZFNpdGUoZGltOiBhbnksIHB4OiBudW1iZXIsIHB5OiBudW1iZXIsIHB6OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZCB7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyBhdHRlbXB0IDwgNjsgYXR0ZW1wdCsrKSB7XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDI4ICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHB4ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeiA9IE1hdGguZmxvb3IocHogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICBjb25zdCB5ID0gdG9wU29saWQoZGltLCB4LCBweSArIDMsIHopO1xuICAgIGxldCBvayA9IHRydWU7XG4gICAgbGV0IHN1bSA9IDA7XG4gICAgbGV0IG4gPSAwO1xuICAgIGZvciAobGV0IGR4ID0gLTQ7IGR4IDw9IDQgJiYgb2s7IGR4ICs9IDIpIHtcbiAgICAgIGZvciAobGV0IGR6ID0gLTQ7IGR6IDw9IDQgJiYgb2s7IGR6ICs9IDIpIHtcbiAgICAgICAgY29uc3QgZ3kgPSB0b3BTb2xpZChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeik7XG4gICAgICAgIGlmIChNYXRoLmFicyhneSAtIHkpID4gMSkgb2sgPSBmYWxzZTtcbiAgICAgICAgc3VtICs9IGd5O1xuICAgICAgICBuKys7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghb2sgfHwgbiA9PT0gMCkgY29udGludWU7XG4gICAgY29uc3QgZ3kgPSBNYXRoLmZsb29yKHN1bSAvIG4pO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBncm91bmQgPSBkaW0uZ2V0QmxvY2soeyB4LCB5OiBneSAtIDEsIHogfSk7XG4gICAgICBpZiAoIWdyb3VuZCkgY29udGludWU7XG4gICAgICBjb25zdCB0OiBzdHJpbmcgPSBncm91bmQudHlwZUlkO1xuICAgICAgaWYgKHQuaW5jbHVkZXMoXCJ3YXRlclwiKSB8fCB0LmluY2x1ZGVzKFwibGF2YVwiKSB8fCB0LmluY2x1ZGVzKFwibGVhdmVzXCIpIHx8IHQgPT09IFwibWluZWNyYWZ0OmljZVwiIHx8IHQgPT09IFwibWluZWNyYWZ0OnBhY2tlZF9pY2VcIikgY29udGludWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgcmV0dXJuIHsgeCwgeTogZ3ksIHogfTtcbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBjaGVzdChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgbG9vdDogW3N0cmluZywgbnVtYmVyXVtdKTogdm9pZCB7XG4gIHB1dChkaW0sIHgsIHksIHosIFwibWluZWNyYWZ0OmNoZXN0XCIpO1xuICBsZXQgcGxhY2VkID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgYmxrOiBhbnkgPSBkaW0uZ2V0QmxvY2soeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgIGNvbnN0IGNvbXAgPSBibGs/LmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIikgPz8gYmxrPy5nZXRDb21wb25lbnQoXCJpbnZlbnRvcnlcIik7XG4gICAgY29uc3QgY29udGFpbmVyID0gY29tcD8uY29udGFpbmVyO1xuICAgIGlmIChjb250YWluZXIpIHtcbiAgICAgIGZvciAoY29uc3QgW2lkLCBuXSBvZiBsb290KSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29udGFpbmVyLmFkZEl0ZW0obmV3IEl0ZW1TdGFjayhpZCwgbikpO1xuICAgICAgICAgIHBsYWNlZCA9IHRydWU7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoIXBsYWNlZCkge1xuICAgIGZvciAoY29uc3QgW2lkLCBuXSBvZiBsb290KSB7XG4gICAgICB0cnkge1xuICAgICAgICBkaW0uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2soaWQsIG4pLCB7IHg6IHggKyAwLjUsIHk6IHkgKyAxLjIsIHo6IHogKyAwLjUgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHNwYXduKGRpbTogYW55LCB0eXBlSWQ6IHN0cmluZywgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgYmFieSA9IGZhbHNlKTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBlID0gZGltLnNwYXduRW50aXR5KHR5cGVJZCwgeyB4OiB4ICsgMC41LCB5LCB6OiB6ICsgMC41IH0pO1xuICAgIGlmIChiYWJ5KSB7XG4gICAgICB0cnkge1xuICAgICAgICBlLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICB9XG4gICAgcmV0dXJuIGU7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRWaWxsYWdlU3RhYmxlKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiKTtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSAzOyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiArIDUsIGR5ID09PSAzID8gXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiIDogXCJtaW5lY3JhZnQ6b2FrX3BsYW5rc1wiKTtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDU7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSArIDQsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX3NsYWJcIik7XG4gIH1cbiAgZm9yIChjb25zdCBkeCBvZiBbMCwgNCwgOF0pIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHosIGR5ID09PSAzID8gXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiIDogXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA0LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA0LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyA0LCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgNiwgeSArIDEsIHogKyA0LCBcImhzOndhdGVyX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDgsIHkgKyAxLCB6ICsgMiwgXCJoczpzYWRkbGVfcmFja1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgMSwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBjaGVzdChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDQsIFtcbiAgICBbXCJoczpvYXRzXCIsIDhdLFxuICAgIFtcIm1pbmVjcmFmdDpzYWRkbGVcIiwgMV0sXG4gICAgW1wibWluZWNyYWZ0OmFwcGxlXCIsIDRdLFxuICAgIFtcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLFxuICAgIFtcIm1pbmVjcmFmdDpsZWFkXCIsIDFdLFxuICBdKTtcbiAgc3Bhd24oZGltLCBcImhzOmZhcnJpZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkV2lsZFBhZGRvY2soZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSAxMDsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gMTA7IGR6KyspIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSBkeCA9PT0gMCB8fCBkeiA9PT0gMCB8fCBkeCA9PT0gMTAgfHwgZHogPT09IDEwO1xuICAgICAgaWYgKCFlZGdlKSBjb250aW51ZTtcbiAgICAgIGlmIChkeCA+PSA1ICYmIGR4IDw9IDYgJiYgZHogPT09IDApIHtcbiAgICAgICAgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwiaHM6cGFkZG9ja19nYXRlXCIpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4wOCkgY29udGludWU7XG4gICAgICBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpvYWtfZmVuY2VcIik7XG4gICAgfVxuICB9XG4gIHB1dChkaW0sIHggKyAyLCB5LCB6ICsgNSwgXCJoczp3YXRlcl90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA4LCB5LCB6ICsgNSwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHksIHogLSAxLCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIGNvbnN0IGJyID0gTk9STUFMW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE5PUk1BTC5sZW5ndGgpXTtcbiAgY29uc3QgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICBsZXQgbGVhZGVySWQ6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCBoID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgMiArIGkgKiAzLCB5ICsgMSwgeiArIDMgKyAoaSAlIDIpICogMyk7XG4gICAgaWYgKGggJiYgaSA9PT0gMCkge1xuICAgICAgbGVhZGVySWQgPSBoLmlkO1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5uYW1lVGFnID0gXCJcdTA0MTJcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0FcIjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGggJiYgbGVhZGVySWQpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBsZWFkZXJJZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIGhvcnNlcy5wdXNoKGgpO1xuICB9XG4gIGNvbnN0IGZvYWwgPSBzcGF3bihkaW0sIGBoczoke2JyLmlkfWAsIHggKyA1LCB5ICsgMSwgeiArIDcsIHRydWUpO1xuICBpZiAoZm9hbCAmJiBsZWFkZXJJZCkge1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksubW90aGVyLCBsZWFkZXJJZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBYmFuZG9uZWRSYW5jaChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDY7IGR6KyspIHtcbiAgICAgIGlmICgoZHggKyBkeikgJSAyID09PSAwKSBwdXQoZGltLCB4ICsgZHgsIHksIHogKyBkeiwgTWF0aC5yYW5kb20oKSA8IDAuMjUgPyBcIm1pbmVjcmFmdDpjb2Fyc2VfZGlydFwiIDogXCJtaW5lY3JhZnQ6c3BydWNlX3BsYW5rc1wiKTtcbiAgICB9XG4gIH1cbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA2OyBkeisrKSB7XG4gICAgICBpZiAoZHggIT09IDAgJiYgZHggIT09IDggJiYgZHogIT09IDAgJiYgZHogIT09IDYpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSBjb250aW51ZTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6c3BydWNlX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMSwgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNywgeSArIDEsIHogKyA1LCBcImhzOnN0YWxsXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyA1LCBcImhzOnNhZGRsZV9yYWNrXCIpO1xuICBwdXQoZGltLCB4ICsgMywgeSArIDEsIHogKyAyLCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBjaGVzdChkaW0sIHggKyA1LCB5ICsgMSwgeiArIDIsIFtcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpnb2xkX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJoczpjb250cmFjdF9ib29rXCIsIDFdLFxuICAgIFtcImhzOm9hdF9zZWVkc1wiLCAzXSxcbiAgICBbXCJtaW5lY3JhZnQ6YnJlYWRcIiwgMl0sXG4gIF0pO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyAxLCBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkTm9tYWRDYW1wKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIC8vIHR3byB3b29sIHRlbnRzXG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMTsgZHogPD0gNDsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp3aGl0ZV93b29sXCIpO1xuICB9XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIDEsIFwibWluZWNyYWZ0OndoaXRlX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gMTsgZHggPD0gMzsgZHgrKykgZm9yIChsZXQgZHogPSAxOyBkeiA8PSA0OyBkeisrKSBpZiAoZHggPT09IDIpIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6cmVkX3dvb2xcIik7XG4gIGZvciAobGV0IGR4ID0gNTsgZHggPD0gNzsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDp5ZWxsb3dfd29vbFwiKTtcbiAgfVxuICBmb3IgKGxldCBkeCA9IDU7IGR4IDw9IDc7IGR4KyspIGZvciAobGV0IGR6ID0gMjsgZHogPD0gNTsgZHorKykgaWYgKGR4ID09PSA2KSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0Om9yYW5nZV93b29sXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDEsIHogKyAzLCBcIm1pbmVjcmFmdDpjYW1wZmlyZVwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNSwgXCJtaW5lY3JhZnQ6b2FrX2xvZ1wiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6LCBcImhzOmhpdGNoaW5nX3Bvc3RcIik7XG4gIHB1dChkaW0sIHggKyAyLCB5ICsgMSwgeiArIDYsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIGNoZXN0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgMSwgW1xuICAgIFtcImhzOm9hdF9tYXNoXCIsIDFdLFxuICAgIFtcImhzOnN1Z2FyX2N1YmVcIiwgMl0sXG4gICAgW1wiaHM6b2F0c1wiLCA0XSxcbiAgICBbXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCAyXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCArIDMsIHkgKyAxLCB6ICsgMyk7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkRGF3blNhbmN0dWFyeShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9ibG9ja1wiKTtcbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzAsIDBdLCBbOCwgMF0sIFswLCA4XSwgWzgsIDhdXSkge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gNDsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X3BpbGxhclwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA1LCB6ICsgZHosIFwibWluZWNyYWZ0Omdsb3dzdG9uZVwiKTtcbiAgfVxuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbNCwgMF0sIFs0LCA4XSwgWzAsIDRdLCBbOCwgNF1dKSB7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfcGlsbGFyXCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyBkeiwgXCJtaW5lY3JhZnQ6Z2xvd3N0b25lXCIpO1xuICB9XG4gIGNvbnN0IGZsb3dlcnM6IFtudW1iZXIsIG51bWJlciwgc3RyaW5nXVtdID0gW1xuICAgIFsxLCAxLCBcIm1pbmVjcmFmdDpwb3BweVwiXSwgWzcsIDEsIFwibWluZWNyYWZ0OmRhbmRlbGlvblwiXSwgWzEsIDcsIFwibWluZWNyYWZ0OmNvcm5mbG93ZXJcIl0sIFs3LCA3LCBcIm1pbmVjcmFmdDpsaWx5X29mX3RoZV92YWxsZXlcIl0sXG4gICAgWzQsIDQsIFwibWluZWNyYWZ0OnBpbmtfdHVsaXBcIl0sIFsyLCA0LCBcIm1pbmVjcmFmdDphenVyZV9ibHVldFwiXSwgWzYsIDQsIFwibWluZWNyYWZ0Om94ZXllX2RhaXN5XCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtkeCwgZHosIGZdIG9mIGZsb3dlcnMpIHtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIGYpO1xuICB9XG4gIGNvbnN0IGJyID0gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gXCJ1bmljb3JuXCIgOiBcInBlZ2FzdXNcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyA0KTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRBc2hBbHRhcihkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gODsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0OmJsYWNrc3RvbmVcIik7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1swLCAwXSwgWzgsIDBdLCBbMCwgOF0sIFs4LCA4XV0pIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgZHosIFwibWluZWNyYWZ0OnBvbGlzaGVkX2Jhc2FsdFwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0OnNocm9vbWxpZ2h0XCIpO1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6bWFnbWFcIik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzQsIDRdLCBbMywgNF0sIFs1LCA0XSwgWzQsIDNdLCBbNCwgNV1dKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OmdpbGRlZF9ibGFja3N0b25lXCIpO1xuICBwdXQoZGltLCB4ICsgNCwgeSArIDIsIHogKyA0LCBcIm1pbmVjcmFmdDpzaHJvb21saWdodFwiKTtcbiAgY29uc3QgYnIgPSBCUkVFRFMuZmluZCgoYikgPT4gYi5pZCA9PT0gKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBcImluZmVybmFsXCIgOiBcInBoYW50b21fc3RlZWRcIikpO1xuICBpZiAoYnIpIHtcbiAgICBjb25zdCBlID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNCwgeSArIDEsIHogKyAyKTtcbiAgICBpZiAoZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS5uYW1lVGFnID0gYnIubmFtZS5ydTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgY2hlc3QoZGltLCB4ICsgMSwgeSArIDEsIHogKyA3LCBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAxXSwgW1wibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIiwgMl1dKTtcbn1cblxuY29uc3QgQlVJTERFUlM6IHsgbmFtZTogc3RyaW5nOyB3ZWlnaHQ6IG51bWJlcjsgYnVpbGQ6IChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcikgPT4gdm9pZCB9W10gPSBbXG4gIHsgbmFtZTogXCJcdTA0MTRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDRFXHUwNDQ4XHUwNDNEXHUwNDRGXCIsIHdlaWdodDogMjQsIGJ1aWxkOiBidWlsZFZpbGxhZ2VTdGFibGUgfSxcbiAgeyBuYW1lOiBcIlx1MDQxNFx1MDQzOFx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0M0RcIiwgd2VpZ2h0OiAyNCwgYnVpbGQ6IGJ1aWxkV2lsZFBhZGRvY2sgfSxcbiAgeyBuYW1lOiBcIlx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NDdcdTA0M0VcIiwgd2VpZ2h0OiAyMCwgYnVpbGQ6IGJ1aWxkQWJhbmRvbmVkUmFuY2ggfSxcbiAgeyBuYW1lOiBcIlx1MDQxQVx1MDQzRVx1MDQ0N1x1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzBcdTA0MzNcdTA0MzVcdTA0NDBcdTA0NENcIiwgd2VpZ2h0OiAxNCwgYnVpbGQ6IGJ1aWxkTm9tYWRDYW1wIH0sXG4gIHsgbmFtZTogXCJcdTA0MjFcdTA0MzJcdTA0NEZcdTA0NDJcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwXCIsIHdlaWdodDogOSwgYnVpbGQ6IGJ1aWxkRGF3blNhbmN0dWFyeSB9LFxuICB7IG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQzRlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzMFwiLCB3ZWlnaHQ6IDksIGJ1aWxkOiBidWlsZEFzaEFsdGFyIH0sXG5dO1xuXG5mdW5jdGlvbiBwaWNrQnVpbGRlcigpOiAodHlwZW9mIEJVSUxERVJTKVtudW1iZXJdIHtcbiAgY29uc3QgdG90YWwgPSBCVUlMREVSUy5yZWR1Y2UoKHMsIGIpID0+IHMgKyBiLndlaWdodCwgMCk7XG4gIGxldCByID0gTWF0aC5yYW5kb20oKSAqIHRvdGFsO1xuICBmb3IgKGNvbnN0IGIgb2YgQlVJTERFUlMpIHtcbiAgICByIC09IGIud2VpZ2h0O1xuICAgIGlmIChyIDw9IDApIHJldHVybiBiO1xuICB9XG4gIHJldHVybiBCVUlMREVSU1swXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tTdHJ1Y3R1cmVzKCk6IHZvaWQge1xuICBjb25zdCBwbGF5ZXJzID0gd29ybGQuZ2V0QWxsUGxheWVycygpO1xuICBpZiAocGxheWVycy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAvLyBXYW5kZXJpbmcgdHJhZGVyIHNob3dzIHVwIG5vdyBhbmQgdGhlbiBuZWFyIGEgcGxheWVyLlxuICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMjUpIHtcbiAgICBjb25zdCBwID0gcGxheWVyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwbGF5ZXJzLmxlbmd0aCldO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICAgIGNvbnN0IG5lYXIgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgwLCB0eXBlOiBcImhzOnRyYWRlclwiIH0pO1xuICAgICAgaWYgKG5lYXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBkaXN0ID0gMjQgKyBNYXRoLnJhbmRvbSgpICogMTA7XG4gICAgICAgIGNvbnN0IHggPSBNYXRoLmZsb29yKHAubG9jYXRpb24ueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgICAgICBjb25zdCB6ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0KTtcbiAgICAgICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcC5sb2NhdGlvbi55ICsgMywgeik7XG4gICAgICAgIHNwYXduKGRpbSwgXCJoczp0cmFkZXJcIiwgeCwgeSwgeik7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVEREYzIFx1MDQxRFx1MDQzNVx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ1MVx1MDQzQVx1MDQ0MyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDM5IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNC5cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cblxuICBsZXQgbGFzdCA9IDA7XG4gIHRyeSB7XG4gICAgbGFzdCA9ICh3b3JsZC5nZXREeW5hbWljUHJvcGVydHkoU1RSVUNUX0NEKSBhcyBudW1iZXIgfCB1bmRlZmluZWQpID8/IDA7XG4gIH0gY2F0Y2gge1xuICAgIGxhc3QgPSAwO1xuICB9XG4gIGlmIChEYXRlLm5vdygpIC0gbGFzdCA8IDE1MDAwMCkgcmV0dXJuO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNikgcmV0dXJuO1xuXG4gIGNvbnN0IHAgPSBwbGF5ZXJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBsYXllcnMubGVuZ3RoKV07XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChkaW0uaWQgIT09IFwibWluZWNyYWZ0Om92ZXJ3b3JsZFwiKSByZXR1cm47XG4gIGNvbnN0IHNpdGUgPSBmaW5kU2l0ZShkaW0sIHAubG9jYXRpb24ueCwgcC5sb2NhdGlvbi55LCBwLmxvY2F0aW9uLnopO1xuICBpZiAoIXNpdGUpIHJldHVybjtcbiAgY29uc3QgYnVpbGRlciA9IHBpY2tCdWlsZGVyKCk7XG4gIHRyeSB7XG4gICAgYnVpbGRlci5idWlsZChkaW0sIHNpdGUueCwgc2l0ZS55LCBzaXRlLnopO1xuICAgIHdvcmxkLnNldER5bmFtaWNQcm9wZXJ0eShTVFJVQ1RfQ0QsIERhdGUubm93KCkpO1xuICAgIGZvciAoY29uc3QgcGwgb2YgcGxheWVycykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKHBsLmRpbWVuc2lvbi5pZCAhPT0gZGltLmlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZHggPSBwbC5sb2NhdGlvbi54IC0gc2l0ZS54O1xuICAgICAgICBjb25zdCBkeiA9IHBsLmxvY2F0aW9uLnogLSBzaXRlLno7XG4gICAgICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA8IDExMCAqIDExMCkge1xuICAgICAgICAgIHBsLnNlbmRNZXNzYWdlKGBcdTAwQTc2W1x1MDQyMlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIxXHUwNDUxXHUwNDM0XHUwNDNCXHUwNDMwXSBcdTAwQTdyXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDNBXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzOFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2J1aWxkZXIubmFtZX0gXHUwMEE3cigke3NpdGUueH0sICR7c2l0ZS55fSwgJHtzaXRlLnp9KS5gKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgSXRlbVN0YWNrLCBCbG9ja1Blcm11dGF0aW9uIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBhZGRDb21tYW5kIH0gZnJvbSBcIi4vYWlcIjtcbmltcG9ydCB7IG9uQmVsbFJpbmcgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuXG5jb25zdCBDUk9QUzogUmVjb3JkPHN0cmluZywgeyBzdGFnZXM6IG51bWJlciB9PiA9IHtcbiAgXCJoczpvYXRfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxuICBcImhzOmNsb3Zlcl9wbGFudFwiOiB7IHN0YWdlczogMyB9LFxuICBcImhzOnN3ZWV0X2NhcnJvdF9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6cnllX2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbiAgXCJoczpiYXJsZXlfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxuICBcImhzOnN1bmZsb3dlcl9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG59O1xuXG4vLyBDcm9wcyBncm93IHN0YWdlIGJ5IHN0YWdlLiBUaGUgc3RhZ2UgaXMgc3RvcmVkIGluIHRoZSBibG9jayBzdGF0ZSBoczpncm93dGguXG4vLyB2MS42OiB0aGUgYXJlYSBpcyBzY2FubmVkIGluIDQgc2xpY2VzIChvbmUgc2xpY2UgcGVyIGNhbGwpLCBzbyBlYWNoIHRpY2tcbi8vIGNoZWNrcyBhYm91dCA0eCBmZXdlciBibG9ja3Mgd2hpbGUgdGhlIHdob2xlIGZpZWxkIHN0aWxsIGdyb3dzLlxubGV0IGNyb3BTbGljZSA9IDA7XG5leHBvcnQgZnVuY3Rpb24gdGlja0Nyb3BzKCk6IHZvaWQge1xuICBjb25zdCBzbGljZSA9IGNyb3BTbGljZTtcbiAgY3JvcFNsaWNlID0gKGNyb3BTbGljZSArIDEpICUgNDtcbiAgZm9yIChjb25zdCBwIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIGNvbnN0IGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIGNvbnN0IGJ4ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLngpO1xuICAgIGNvbnN0IGJ5ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnkpO1xuICAgIGNvbnN0IGJ6ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnopO1xuICAgIGZvciAobGV0IGR4ID0gLTg7IGR4IDw9IDg7IGR4KyspIHtcbiAgICAgIGlmICgoKGR4ICsgOCkgJiAzKSAhPT0gc2xpY2UpIGNvbnRpbnVlO1xuICAgICAgZm9yIChsZXQgZHogPSAtODsgZHogPD0gODsgZHorKykge1xuICAgICAgICBmb3IgKGxldCBkeSA9IC0xOyBkeSA8PSAyOyBkeSsrKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0pO1xuICAgICAgICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IGluZm8gPSBDUk9QU1tiLnR5cGVJZF07XG4gICAgICAgICAgICBpZiAoIWluZm8pIGNvbnRpbnVlO1xuICAgICAgICAgICAgbGV0IHN0OiBhbnk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBzdCA9IGIucGVybXV0YXRpb24uZ2V0U3RhdGUoXCJoczpncm93dGhcIiBhcyBhbnkpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHR5cGVvZiBzdCAhPT0gXCJudW1iZXJcIiB8fCBzdCA+PSBpbmZvLnN0YWdlcyAtIDEpIGNvbnRpbnVlO1xuICAgICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjIyKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IG5leHQgPSBzdCArIDE7XG4gICAgICAgICAgICBkaW0uc2V0QmxvY2tQZXJtdXRhdGlvbih7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSwgQmxvY2tQZXJtdXRhdGlvbi5yZXNvbHZlKGIudHlwZUlkLCB7IFwiaHM6Z3Jvd3RoXCI6IG5leHQgfSBhcyBhbnkpKTtcbiAgICAgICAgICAgIGlmIChuZXh0ID09PSBpbmZvLnN0YWdlcyAtIDEgJiYgTWF0aC5yYW5kb20oKSA8IDAuNSkge1xuICAgICAgICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGJ4ICsgZHggKyAwLjUsIHk6IGJ5ICsgZHkgKyAwLjYsIHo6IGJ6ICsgZHogKyAwLjUgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuLy8gdjEuNzogZ3Jhc3MgY2FuIGdpdmUgc2VlZHMgb2YgYW55IGZpZWxkIGNyb3AgKG9hdHMsIHJ5ZSwgYmFybGV5LCBzdW5mbG93ZXIpLlxuY29uc3QgR1JBU1NfRFJPUFM6IFtzdHJpbmcsIG51bWJlcl1bXSA9IFtcbiAgW1wiaHM6b2F0X3NlZWRzXCIsIDAuMTBdLFxuICBbXCJoczpyeWVfc2VlZHNcIiwgMC4wNl0sXG4gIFtcImhzOmJhcmxleV9zZWVkc1wiLCAwLjA2XSxcbiAgW1wiaHM6c3VuZmxvd2VyX3NlZWRzXCIsIDAuMDRdLFxuXTtcblxuY29uc3QgR1JBU1NfQkxPQ0tTID0gbmV3IFNldChbXG4gIFwibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIsXG4gIFwibWluZWNyYWZ0OmdyYXNzXCIsXG4gIFwibWluZWNyYWZ0OnRhbGxfZ3Jhc3NcIixcbiAgXCJtaW5lY3JhZnQ6ZmVyblwiLFxuICBcIm1pbmVjcmFmdDpsYXJnZV9mZXJuXCIsXG5dKTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9uQnJlYWtCbG9jayhldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGIgPSBldi5ibG9jaztcbiAgaWYgKCFiKSByZXR1cm47XG4gIGlmICghR1JBU1NfQkxPQ0tTLmhhcyhiLnR5cGVJZCkpIHJldHVybjtcbiAgbGV0IHRvdGFsID0gMDtcbiAgZm9yIChjb25zdCBbLCBjaGFuY2VdIG9mIEdSQVNTX0RST1BTKSB0b3RhbCArPSBjaGFuY2U7XG4gIHRvdGFsID0gTWF0aC5taW4oMSwgdG90YWwpO1xuICBpZiAoTWF0aC5yYW5kb20oKSA+IHRvdGFsKSByZXR1cm47XG4gIGxldCByb2xsID0gTWF0aC5yYW5kb20oKSAqIHRvdGFsO1xuICBsZXQgc2VlZCA9IEdSQVNTX0RST1BTWzBdWzBdO1xuICBmb3IgKGNvbnN0IFtpZCwgY2hhbmNlXSBvZiBHUkFTU19EUk9QUykge1xuICAgIGlmIChyb2xsIDwgY2hhbmNlKSB7XG4gICAgICBzZWVkID0gaWQ7XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgcm9sbCAtPSBjaGFuY2U7XG4gIH1cbiAgdHJ5IHtcbiAgICBiLmRpbWVuc2lvbi5zcGF3bkl0ZW0obmV3IEl0ZW1TdGFjayhzZWVkLCAxKSwgeyB4OiBiLmxvY2F0aW9uLnggKyAwLjUsIHk6IGIubG9jYXRpb24ueSArIDAuMywgejogYi5sb2NhdGlvbi56ICsgMC41IH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5jb25zdCBFTkNIX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBwcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMFwiLFxuICBmaXJlX3Byb3RlY3Rpb246IFwiXHUwNDFFXHUwNDMzXHUwNDNEXHUwNDM1XHUwNDQzXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIGZlYXRoZXJfZmFsbGluZzogXCJcdTA0MURcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDFcdTA0M0VcdTA0M0NcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgcHJvamVjdGlsZV9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDQxXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDMyXCIsXG4gIGJsYXN0X3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0MzJcIixcbiAgdGhvcm5zOiBcIlx1MDQyOFx1MDQzOFx1MDQzRlx1MDQ0QlwiLFxuICB1bmJyZWFraW5nOiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxufTtcblxuZnVuY3Rpb24gYXBwbHlBbnZpbEVuY2hhbnQocDogYW55LCBiOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik/LmNvbnRhaW5lcjtcbiAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgpO1xuICAgIGlmICghaGVsZCkgcmV0dXJuO1xuICAgIGNvbnN0IGVuY2hDb21wOiBhbnkgPSBoZWxkLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDplbmNoYW50YWJsZVwiKTtcbiAgICBjb25zdCBsaXN0OiBhbnlbXSA9IGVuY2hDb21wICYmIHR5cGVvZiBlbmNoQ29tcC5nZXRFbmNoYW50bWVudHMgPT09IFwiZnVuY3Rpb25cIiA/IGVuY2hDb21wLmdldEVuY2hhbnRtZW50cygpIDogW107XG4gICAgaWYgKGxpc3QubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgaG9yc2VzID0gYi5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSk7XG4gICAgY29uc3QgaCA9IGhvcnNlcy5maW5kKChlOiBhbnkpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGhpOiBhbnkgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgICAgIHJldHVybiAhIWhpPy5jb250YWluZXI/LmdldEl0ZW0/LigxKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG4gICAgaWYgKCFoKSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTI2OTIgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDMyIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzNSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDQxIFx1MDQzRFx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzNVx1MDQzOS5cIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHBpY2sgPSBsaXN0WzBdO1xuICAgIGNvbnN0IGlkID0gU3RyaW5nKHBpY2s/LnR5cGU/LmlkID8/IHBpY2s/LmlkID8/IFwicHJvdGVjdGlvblwiKTtcbiAgICBjb25zdCBsdmwgPSBNYXRoLm1heCgxLCBNYXRoLm1pbigzLCBOdW1iZXIocGljaz8ubGV2ZWwgPz8gMSkpKTtcbiAgICBsZXQgY3VyOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYXJtb3JFbmNoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAocmF3KSB7XG4gICAgICAgIGNvbnN0IGEgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGEpKSBjdXIgPSBhO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgY3VyID0gW107XG4gICAgfVxuICAgIGNvbnN0IGV4ID0gY3VyLmZpbmQoKGU6IGFueSkgPT4gZS5pZCA9PT0gaWQpO1xuICAgIGlmIChleCkge1xuICAgICAgaWYgKGV4Lmx2bCA+PSAzKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNjkyIFx1MDQyMyBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQ0M1x1MDQzQzogJHtFTkNIX1JVW2lkXSA/PyBpZH0gMyBcdTA0NDNcdTA0NDAuYCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGV4Lmx2bCA9IE1hdGgubWluKDMsIGV4Lmx2bCArIDEpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAoY3VyLmxlbmd0aCA+PSAzKSB7XG4gICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MjY5MiBcdTA0MjMgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM4IFx1MDQ0M1x1MDQzNlx1MDQzNSAzIFx1MDQzN1x1MDQzMFx1MDQ0N1x1MDQzMFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Ri5cIik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGN1ci5wdXNoKHsgaWQsIGx2bCB9KTtcbiAgICB9XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCwgSlNPTi5zdHJpbmdpZnkoY3VyKSk7XG4gICAgaWYgKGhlbGQuYW1vdW50ID4gMSkge1xuICAgICAgaGVsZC5hbW91bnQgLT0gMTtcbiAgICAgIGludi5zZXRJdGVtKHAuc2VsZWN0ZWRTbG90SW5kZXgsIGhlbGQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpbnYuc2V0SXRlbShwLnNlbGVjdGVkU2xvdEluZGV4LCB1bmRlZmluZWQpO1xuICAgIH1cbiAgICBwLnBsYXlTb3VuZChcInJhbmRvbS5hbnZpbF91c2VcIik7XG4gICAgYi5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI2OTIgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGIFx1MDQ0M1x1MDQ0MVx1MDQzOFx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtFTkNIX1JVW2lkXSA/PyBpZH0gJHtleCA/IGV4Lmx2bCA6IGx2bH0gXHUwNDQzXHUwNDQwLmApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JbnRlcmFjdEJsb2NrKGV2OiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgcCA9IGV2LnBsYXllcjtcbiAgY29uc3QgYiA9IGV2LmJsb2NrO1xuICBpZiAoIXAgfHwgIWIpIHJldHVybjtcbiAgaWYgKFN0cmluZyhiLnR5cGVJZCkuaW5jbHVkZXMoXCJhbnZpbFwiKSkge1xuICAgIGFwcGx5QW52aWxFbmNoYW50KHAsIGIpO1xuICAgIHJldHVybjtcbiAgfVxuICAvLyB2MS44OiBhIHZpbGxhZ2UgYmVsbCBnYXRoZXJzIHRhbWVkIGhvcnNlcyBuZWFyIHRoZWlyIGhvbWUgb3IgaGl0Y2ggcG9zdC5cbiAgaWYgKGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpiZWxsXCIpIHtcbiAgICB0cnkge1xuICAgICAgb25CZWxsUmluZyhwLCBiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGIudHlwZUlkID09PSBcImhzOmZlZWRfdHJvdWdoXCIpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaG9yc2VzID0gYi5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IGIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpICYmICFTLmlzQmFieShoKSk7XG4gICAgICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGRTAgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQ0MyBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBob21lID0gYCR7Yi5sb2NhdGlvbi54fSwke2IubG9jYXRpb24ueSArIDF9LCR7Yi5sb2NhdGlvbi56fWA7XG4gICAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lLCBob21lKTtcbiAgICAgICAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSA9PT0gXCJmb2xsb3dcIiB8fCAhaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpKSBTLnNldE1vZGUoaCwgXCJzdGF5XCIpO1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIH1cbiAgICAgIHAucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkUwIFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzMCBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDNFXHUwNDNDIFx1MDQzNFx1MDQzQlx1MDQ0RiAke2hvcnNlcy5sZW5ndGh9IFx1MDQzQlx1MDQzRVx1MDQ0OC4gXHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQ0MVx1MDQzMFx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxXHUwNDRFXHUwNDM0XHUwNDMwLmApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBpZiAoYi50eXBlSWQgIT09IFwiaHM6aGl0Y2hpbmdfcG9zdFwiKSByZXR1cm47XG4gIHRyeSB7XG4gICAgY29uc3QgaG9yc2VzID0gYi5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNSwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhUy5pc1JpZGRlbihoKSk7XG4gICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICBpZiAoIWgpIHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REMzNCBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQ0Rlx1MDQzN1x1MDQzOC5cIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIFMuc2V0TW9kZShoLCBcInN0YXlcIik7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlciwgYCR7Yi5sb2NhdGlvbi54fSwke2IubG9jYXRpb24ueSArIDF9LCR7Yi5sb2NhdGlvbi56fWApO1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuMywgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIGFkZENvbW1hbmQoaCwgXCJzdGF5XCIpO1xuICAgIHAucGxheVNvdW5kKFwibW9iLmhvcnNlLmxlYXRoZXJcIik7XG4gICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQ0Rlx1MDQzN1x1MDQzMFx1MDQzRFx1MDQzMCBcdTA0M0EgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDNEXHUwNDM1LmApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsU0FBQUEsU0FBTyxVQUFBQyxlQUFjOzs7QUNBOUI7QUFBQSxFQUNFLFFBQVU7QUFBQSxJQUNSO0FBQUEsTUFDRSxJQUFNO0FBQUEsTUFDTixNQUFRLEVBQUUsSUFBTSxvREFBWSxJQUFNLFVBQVU7QUFBQSxNQUM1QyxRQUFVLENBQUMsSUFBSSxFQUFFO0FBQUEsTUFDakIsT0FBUyxDQUFDLE1BQU0sSUFBSTtBQUFBLE1BQ3BCLE1BQVEsQ0FBQyxLQUFLLEdBQUc7QUFBQSxNQUNqQixPQUFTO0FBQUEsTUFDVCxPQUFTO0FBQUEsTUFDVCxPQUFTO0FBQUEsTUFDVCxNQUFRLENBQUMsR0FBRyxDQUFDO0FBQUEsTUFDYixVQUFZO0FBQUEsTUFDWixNQUFRO0FBQUEsTUFDUixVQUFZO0FBQUEsTUFDWixNQUFRLEVBQUUsS0FBTyxPQUFPLEtBQU8sS0FBSyxLQUFPLEtBQUs7QUFBQSxJQUNsRDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQU07QUFBQSxNQUNOLE1BQVEsRUFBRSxJQUFNLGtGQUFpQixJQUFNLGFBQWE7QUFBQSxNQUNwRCxRQUFVLENBQUMsSUFBSSxFQUFFO0FBQUEsTUFDakIsT0FBUyxDQUFDLEtBQU0sSUFBSTtBQUFBLE1BQ3BCLE1BQVEsQ0FBQyxLQUFLLEdBQUc7QUFBQSxNQUNqQixPQUFTO0FBQUEsTUFDVCxPQUFTO0FBQUEsTUFDVCxPQUFTO0FBQUEsTUFDVCxNQUFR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RUFDN0Msd0JBQXdCO0FBQUEsRUFDeEIseUJBQXlCO0FBQUEsRUFDekIsbUJBQW1CO0FBQUEsRUFDbkIsbUJBQW1CO0FBQUEsRUFDbkIsbUJBQW1CO0FBQUEsRUFDbkIsdUJBQXVCO0FBQUEsRUFDdkIscUJBQXFCO0FBQUEsRUFDckIsMEJBQTBCO0FBQUEsRUFDMUIsMkJBQTJCO0FBQUEsRUFDM0Isb0JBQW9CO0FBQUEsRUFDcEIsbUJBQW1CO0FBQUEsRUFDbkIscUJBQXFCO0FBQUEsRUFDckIsb0JBQW9CO0FBQUEsRUFDcEIsV0FBVztBQUFBLEVBQ1gsZ0JBQWdCO0FBQUEsRUFDaEIsZ0JBQWdCO0FBQUEsRUFDaEIsZUFBZTtBQUFBLEVBQ2YsYUFBYTtBQUFBLEVBQ2IsbUJBQW1CO0FBQUEsRUFDbkIsaUJBQWlCO0FBQUEsRUFDakIsVUFBVTtBQUFBLEVBQ1YsYUFBYTtBQUFBLEVBQ2IsZ0JBQWdCO0FBQUEsRUFDaEIsZ0JBQWdCO0FBQUEsRUFDaEIsbUJBQW1CO0FBQUEsRUFDbkIsc0JBQXNCO0FBQUEsRUFDdEIsZ0JBQWdCO0FBQUEsRUFDaEIsa0JBQWtCO0FBQUEsRUFDbEIsV0FBVztBQUFBLEVBQ1gsWUFBWTtBQUFBLEVBQ1osa0JBQWtCO0FBQUEsRUFDbEIsbUJBQW1CO0FBQUEsRUFDbkIsb0JBQW9CO0FBQUEsRUFDcEIsZ0JBQWdCO0FBQUEsRUFDaEIsa0JBQWtCO0FBQUEsRUFDbEIsa0JBQWtCO0FBQUEsRUFDbEIsb0JBQW9CO0FBQUEsRUFDcEIsa0JBQWtCO0FBQUEsRUFDbEIsbUJBQW1CO0FBQUEsRUFDbkIsdUJBQXVCO0FBQUEsRUFDdkIscUJBQXFCO0FBQUEsRUFDckIscUJBQXFCO0FBQUEsRUFDckIsd0JBQXdCO0FBQUEsRUFDeEIsMEJBQTBCO0FBQUEsRUFDMUIsdUJBQXVCO0FBQUEsRUFDdkIsc0JBQXNCO0FBQUEsRUFDdEIseUJBQXlCO0FBQUEsRUFDekIsMEJBQTBCO0FBQUEsRUFDMUIsNEJBQTRCO0FBQUEsRUFDNUIsV0FBVztBQUFBLEVBQ1gsZUFBZTtBQUFBLEVBQ2YsV0FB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QUFNLElBQUksQ0FBQyxDQUFDLE1BQU07QUFBQSxNQUN0STtBQUFBLElBQ0YsU0FBUyxHQUFHO0FBQ1YsZUFBUyxlQUFlLENBQUM7QUFBQSxJQUMzQjtBQUFBLEVBQ0Y7QUFBQSxFQUNBLEVBQUUsWUFBWSxDQUFDLE1BQU0sRUFBRTtBQUN6QjtBQUVBRCxRQUFPLFdBQVcsTUFBTTtBQUN0QixFQUFBQyxRQUFNO0FBQUEsSUFDSjtBQUFBLEVBQ0Y7QUFDRixHQUFHLEdBQUc7IiwKICAibmFtZXMiOiBbIndvcmxkIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAid29ybGQiLCAic3lzdGVtIiwgIk1vZGFsRm9ybURhdGEiLCAid29ybGQiLCAid29ybGQiLCAidG90YWwiLCAid29ybGQiLCAicSIsICJ3b3JsZCIsICJzeXN0ZW0iLCAiSXRlbVN0YWNrIiwgInN5c3RlbSIsICJwdXQiLCAiSXRlbVN0YWNrIiwgIndvcmxkIiwgIndvcmxkIiwgInRvdGFsIiwgImJ1dHRvbiIsICJ3b3JsZCIsICJiciIsICJzeXN0ZW0iLCAid29ybGQiLCAid29ybGQiLCAic3lzdGVtIiwgInRhcmdldCIsICJicmVlZFJ1IiwgIndvcmxkIiwgIkVOQ0hfUlUiLCAiTW9kYWxGb3JtRGF0YSIsICJzeXN0ZW0iLCAidG90YWwiLCAid29ybGQiLCAic3lzdGVtIiwgIndvcmxkIiwgIkl0ZW1TdGFjayIsICJneSIsICJJdGVtU3RhY2siLCAidG90YWwiLCAid29ybGQiLCAicCIsICJkaW0iLCAid29ybGQiLCAiSXRlbVN0YWNrIiwgIndvcmxkIiwgInRvdGFsIiwgIkl0ZW1TdGFjayIsICJoIiwgIm1vdW50T2YiLCAid29ybGQiLCAidG9wU29saWQiLCAid29ybGQiLCAiaSIsICJ0b3BTb2xpZCIsICJtb3VudE9mIiwgInN5c3RlbSIsICJzeXN0ZW0iLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIl0KfQo=
