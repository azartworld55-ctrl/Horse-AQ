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
  // v1.9.1: own icons in RP (tools/gen_ui_icons.py) so every UI icon path
  // exists in packs/resource_pack/textures/items/.
  "minecraft:emerald": "ui_emerald",
  "minecraft:apple": "ui_apple",
  "minecraft:golden_apple": "ui_golden_apple",
  "minecraft:golden_carrot": "ui_golden_carrot",
  "minecraft:carrot": "ui_carrot",
  "minecraft:bread": "ui_bread",
  "minecraft:wheat": "ui_wheat",
  "minecraft:leather": "ui_leather",
  "minecraft:saddle": "ui_saddle"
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
  for (const b of bagsOf(h)) items.push({ id: b.id, n: b.n });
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
    button(`\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u044B (${FARRIER_SHOES.length})`, () => openFarrierList(player, "\u{1F97E} \u041F\u043E\u0434\u043A\u043E\u0432\u044B", "\u{1F97E}", FARRIER_SHOES), iconOf("hs:iron_horseshoe")),
    button(`\u{1F3C7} \u0421\u0451\u0434\u043B\u0430 (${FARRIER_SADDLES.length})`, () => openFarrierList(player, "\u{1F3C7} \u0421\u0451\u0434\u043B\u0430", "\u{1F3C7}", FARRIER_SADDLES), iconOf("hs:saddle_race")),
    button(`\u{1F6E1} \u041A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F (${FARRIER_ARMOR.length})`, () => openFarrierList(player, "\u{1F6E1} \u041A\u043E\u043D\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F", "\u{1F6E1}", FARRIER_ARMOR), iconOf("hs:emerald_horse_armor")),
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
  world13.sendMessage(`\xA76[\u0422\u0430\u0431\u0443\u043D\u044B \u0438 \u0421\u0451\u0434\u043B\u0430] \xA7r\u043C\u043E\u0434 v1.9.1 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D. \u041F\u043E\u0440\u043E\u0434: ${BREEDS.length} (\u043C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0445: ${MYTHICAL_BREEDS.length}).`);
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vc3JjL21haW4udHMiLCAiLi4vLi4vLi4vc3JjL2JyZWVkcy5qc29uIiwgIi4uLy4uLy4uL3NyYy9icmVlZHMudHMiLCAiLi4vLi4vLi4vc3JjL2l0ZW1zLnRzIiwgIi4uLy4uLy4uL3NyYy9zdGF0ZS50cyIsICIuLi8uLi8uLi9zcmMvdWkudHMiLCAiLi4vLi4vLi4vc3JjL3F1ZXN0cy50cyIsICIuLi8uLi8uLi9zcmMvdWlfa2l0LnRzIiwgIi4uLy4uLy4uL3NyYy9kaWFnLnRzIiwgIi4uLy4uLy4uL3NyYy9hY2hpZXZlbWVudHMudHMiLCAiLi4vLi4vLi4vc3JjL2V4dHJhcy50cyIsICIuLi8uLi8uLi9zcmMvZmxpZ2h0LnRzIiwgIi4uLy4uLy4uL3NyYy9haS50cyIsICIuLi8uLi8uLi9zcmMvYmVoYXZpb3IudHMiLCAiLi4vLi4vLi4vc3JjL3N5c3RlbXMudHMiLCAiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMudHMiLCAiLi4vLi4vLi4vc3JjL3dvcmxkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IG9uSXRlbVVzZSwgb25JbnRlcmFjdEVudGl0eSB9IGZyb20gXCIuL2l0ZW1zXCI7XG5pbXBvcnQgeyBzdGFydFN5c3RlbXMsIG9uRGllLCBvbkh1cnQgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvbkJyZWFrQmxvY2ssIG9uSW50ZXJhY3RCbG9jayB9IGZyb20gXCIuL3dvcmxkXCI7XG5pbXBvcnQgeyBsb2dFcnJvciwgc2FmZUhhbmRsZXIsIHNlbmREaWFnIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHsgb25DaGF0Q2FsbCB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5cbmNvbnN0IFBSRUZJWCA9IFwiaHNcIjtcblxuc3lzdGVtLnJ1blRpbWVvdXQoKCkgPT4ge1xuICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3NltcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwMEE3clx1MDQzQ1x1MDQzRVx1MDQzNCB2MS45LjEgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNELiBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzQ6ICR7QlJFRURTLmxlbmd0aH0gKFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NTogJHtNWVRISUNBTF9CUkVFRFMubGVuZ3RofSkuYCk7XG59LCA0MCk7XG5cbnN0YXJ0U3lzdGVtcygpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5pdGVtVXNlLnN1YnNjcmliZShzYWZlSGFuZGxlcihcIml0ZW1Vc2VcIiwgKGV2OiBhbnkpID0+IG9uSXRlbVVzZShldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVySW50ZXJhY3RXaXRoRW50aXR5LnN1YnNjcmliZShcbiAgc2FmZUhhbmRsZXIoXCJwbGF5ZXJJbnRlcmFjdFdpdGhFbnRpdHlcIiwgKGV2OiBhbnkpID0+IG9uSW50ZXJhY3RFbnRpdHkoZXYpKSxcbik7XG5cbndvcmxkLmFmdGVyRXZlbnRzLmVudGl0eUh1cnQuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiZW50aXR5SHVydFwiLCAoZXY6IGFueSkgPT4gb25IdXJ0KGV2KSkpO1xuXG53b3JsZC5hZnRlckV2ZW50cy5lbnRpdHlEaWUuc3Vic2NyaWJlKHNhZmVIYW5kbGVyKFwiZW50aXR5RGllXCIsIChldjogYW55KSA9PiBvbkRpZShldikpKTtcblxud29ybGQuYWZ0ZXJFdmVudHMucGxheWVyQnJlYWtCbG9jay5zdWJzY3JpYmUoc2FmZUhhbmRsZXIoXCJwbGF5ZXJCcmVha0Jsb2NrXCIsIChldjogYW55KSA9PiBvbkJyZWFrQmxvY2soZXYpKSk7XG5cbndvcmxkLmFmdGVyRXZlbnRzLnBsYXllckludGVyYWN0V2l0aEJsb2NrLnN1YnNjcmliZShcbiAgc2FmZUhhbmRsZXIoXCJwbGF5ZXJJbnRlcmFjdFdpdGhCbG9ja1wiLCAoZXY6IGFueSkgPT4gb25JbnRlcmFjdEJsb2NrKGV2KSksXG4pO1xuXG5zeXN0ZW0uYWZ0ZXJFdmVudHMuc2NyaXB0RXZlbnRSZWNlaXZlLnN1YnNjcmliZShcbiAgKGV2ZW50OiBhbnkpID0+IHtcbiAgICB0cnkge1xuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9Omxpc3RgKSB7XG4gICAgICAgIGNvbnN0IGxpc3QgPSBCUkVFRFMubWFwKChiKSA9PiBgJHtiLmlkfSAoJHtiLm5hbWUucnV9KSR7Yi5teXRoaWNhbCA/IFwiIFx1MjcyOFwiIDogXCJcIn1gKS5qb2luKFwiLCBcIik7XG4gICAgICAgIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2WyR7UFJFRklYfV0gXHUwMEE3ciR7bGlzdH1gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGV2ZW50LmlkID09PSBgJHtQUkVGSVh9OmJyZWVkYCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGJyZWVkID0gZ2V0QnJlZWQoZXZlbnQubWVzc2FnZS50cmltKCkpO1xuICAgICAgICBpZiAoIWJyZWVkKSB7XG4gICAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2NbJHtQUkVGSVh9XSBcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QjogJHtldmVudC5tZXNzYWdlfWApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkoYGhzOiR7YnJlZWQuaWR9YCwgeyB4OiBsb2MueCArIDIsIHk6IGxvYy55LCB6OiBsb2MueiB9KTtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoYFx1MDBBN2FbJHtQUkVGSVh9XSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiAke2JyZWVkLm5hbWUucnV9YCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5pZCA9PT0gYCR7UFJFRklYfTpucGNgKSB7XG4gICAgICAgIGNvbnN0IHBsYXllciA9IGV2ZW50LnNvdXJjZUVudGl0eTtcbiAgICAgICAgaWYgKCFwbGF5ZXIgfHwgcGxheWVyLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIpIHJldHVybjtcbiAgICAgICAgY29uc3QgbnBjID0gZXZlbnQubWVzc2FnZS50cmltKCkgPT09IFwiZmFycmllclwiID8gXCJoczpmYXJyaWVyXCIgOiBcImhzOnRyYWRlclwiO1xuICAgICAgICBjb25zdCBsb2MgPSBwbGF5ZXIubG9jYXRpb247XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25FbnRpdHkobnBjLCB7IHg6IGxvYy54ICsgMiwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3YVske1BSRUZJWH1dIE5QQyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0Q6ICR7bnBjfWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06ZGlhZ2ApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAocGxheWVyICYmIHBsYXllci50eXBlSWQgPT09IFwibWluZWNyYWZ0OnBsYXllclwiKSBzZW5kRGlhZyhwbGF5ZXIpO1xuICAgICAgICBlbHNlIHdvcmxkLnNlbmRNZXNzYWdlKGBcdTAwQTc2W2hzOmRpYWddIFx1MDBBN3JcdTA0MUZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQzOFx1MDQ0OFx1MDQ0M1x1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDM2XHUwNDQzXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCIFx1MDQ0MVx1MDQzRVx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzRSAoY29udGVudCBsb2cpLmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06Y2FsbGApIHtcbiAgICAgICAgY29uc3QgcGxheWVyID0gZXZlbnQuc291cmNlRW50aXR5O1xuICAgICAgICBpZiAoIXBsYXllciB8fCBwbGF5ZXIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikgcmV0dXJuO1xuICAgICAgICBvbkNoYXRDYWxsKHBsYXllciwgU3RyaW5nKGV2ZW50Lm1lc3NhZ2UgPz8gXCJcIikpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06aGVscGApIHtcbiAgICAgICAgd29ybGQuc2VuZE1lc3NhZ2UoXG4gICAgICAgICAgXCJcdTAwQTc2W2hzXSBcdTAwQTdyL3NjcmlwdGV2ZW50IGhzOmxpc3QsIGhzOmJyZWVkIDxpZD4sIGhzOm5wYyB0cmFkZXJ8ZmFycmllciwgaHM6Y2FsbCA8XHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwPiwgaHM6c3RydWN0LCBoczpkaWFnLCBoczpoZWxwXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoZXZlbnQuaWQgPT09IGAke1BSRUZJWH06c3RydWN0YCkge1xuICAgICAgICBjb25zdCBwbGF5ZXIgPSBldmVudC5zb3VyY2VFbnRpdHk7XG4gICAgICAgIGlmICghcGxheWVyIHx8IHBsYXllci50eXBlSWQgIT09IFwibWluZWNyYWZ0OnBsYXllclwiKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAod29ybGQgYXMgYW55KS5zZXREeW5hbWljUHJvcGVydHkoXCJoczpzdHJ1Y3RfY2RcIiwgMCk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICBsb2dFcnJvcihcInN0cnVjdFwiLCBlKTtcbiAgICAgICAgfVxuICAgICAgICB3b3JsZC5zZW5kTWVzc2FnZShgXHUwMEE3Nltoc10gXHUwMEE3clx1MDQxRlx1MDQzRVx1MDQzOFx1MDQ0MVx1MDQzQSBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzOVx1MDQzQVx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDQxICgke01hdGguZmxvb3IobG9jLngpfSwgJHtNYXRoLmZsb29yKGxvYy55KX0sICR7TWF0aC5mbG9vcihsb2Mueil9KS4uLmApO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKFwic2NyaXB0RXZlbnRcIiwgZSk7XG4gICAgfVxuICB9LFxuICB7IG5hbWVzcGFjZXM6IFtQUkVGSVhdIH0sXG4pO1xuXG5zeXN0ZW0ucnVuVGltZW91dCgoKSA9PiB7XG4gIHdvcmxkLnNlbmRNZXNzYWdlKFxuICAgIFwiXHUwMEE3N1tcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzOCBcdTA0M0RcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTIwMTQgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mi4gXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0NEVcdTA0NDAsIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRSBcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0NDIgXHUwNDNDXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDMyLCBcdTA0MjBcdTA0M0VcdTA0MzMgXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQyIFx1MDQzQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQ0NSBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0RcdTA0M0VcdTA0MzIuIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0MzggXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBIFx1MDQzNFx1MDQzMFx1MDQ0RVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0NEIuIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0MzVcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDMwXHUwNDNDOiBcdTA0NDFcdTA0NEZcdTA0MzRcdTA0NEMgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0NcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDMyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1IChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDMwXHUwNDM2XHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQ0Qlx1MDQzNlx1MDQzRVx1MDQzQSBcdTA0MzIgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDM0XHUwNDQzXHUwNDQ1XHUwNDM1KS4gXHUwNDFBXHUwNDQwXHUwNDM4XHUwNDNBXHUwNDNEXHUwNDM4IFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDMyIFx1MDQ0N1x1MDQzMFx1MDQ0MiBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzRVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzhcdTA0NDIuIFx1MDQxMiAxLjggXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0NcdTA0M0VcdTA0MzdcdTA0MzM6IFx1MDQ0MFx1MDQzRVx1MDQzQlx1MDQzOCwgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzOCBcdTA0M0ZcdTA0MzBcdTA0M0NcdTA0NEZcdTA0NDJcdTA0NEMgKFx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1KSwgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0IFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzNSwgXHUwNDMwIFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0IgXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDNBIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQ0My5cIixcbiAgKTtcbn0sIDEwMCk7XG4iLCAie1xuICBcImJyZWVkc1wiOiBbXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFyYWJpYW5cIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFyYWJpYW5cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzIyLCAyNl0sXG4gICAgICBcInNwZWVkXCI6IFswLjI4LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjldLFxuICAgICAgXCJzY2FsZVwiOiAwLjk2LFxuICAgICAgXCJzbG90c1wiOiA5LFxuICAgICAgXCJ3YXRlclwiOiAwLjcsXG4gICAgICBcInRhbWVcIjogWzMsIDVdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImFwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJtYW5ldXZlclwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IC0wLjAyLCBcInNhdFwiOiAxLjIsIFwidmFsXCI6IDAuOTUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFraGFsX3Rla2VcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MTBcdTA0NDVcdTA0MzBcdTA0M0JcdTA0NDJcdTA0MzVcdTA0M0FcdTA0MzhcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEZcIiwgXCJlblwiOiBcIkFraGFsLVRla2VcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzIwLCAyNF0sXG4gICAgICBcInNwZWVkXCI6IFswLjMwLCAwLjM2XSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAyLFxuICAgICAgXCJzbG90c1wiOiA5LFxuICAgICAgXCJ3YXRlclwiOiAwLjQ1LFxuICAgICAgXCJ0YW1lXCI6IFs0LCA2XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpzdWdhcl9jdWJlXCIsXG4gICAgICBcInBlcmtcIjogXCJzaGltbWVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wNCwgXCJzYXRcIjogMS42LCBcInZhbFwiOiAxLjkgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImZyaWVzaWFuXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDI0XHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGXCIsIFwiZW5cIjogXCJGcmllc2lhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzAsIDM0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjQsIDAuMzBdLFxuICAgICAgXCJqdW1wXCI6IFswLjU1LCAwLjc1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wOCxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbNCwgNl0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6c3dlZXRfY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJkYXJrX3Jlc2lzdFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4xMiwgXCJ2YWxcIjogMC40MiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwic2hpcmVcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjhcdTA0MzBcdTA0MzlcdTA0NDBcIiwgXCJlblwiOiBcIlNoaXJlXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFs0NiwgNTJdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xMSwgMC4xNV0sXG4gICAgICBcImp1bXBcIjogWzAuNCwgMC41Ml0sXG4gICAgICBcInNjYWxlXCI6IDEuMjQsXG4gICAgICBcInNsb3RzXCI6IDI3LFxuICAgICAgXCJ3YXRlclwiOiAwLjgsXG4gICAgICBcInRhbWVcIjogWzEsIDNdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImJyZWFkXCIsXG4gICAgICBcInBlcmtcIjogXCJyYW1cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMiwgXCJzYXRcIjogMC45NSwgXCJ2YWxcIjogMC42MiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiY2x5ZGVzZGFsZVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxQVx1MDQzQlx1MDQzMFx1MDQzOVx1MDQzNFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzOVx1MDQzQlwiLCBcImVuXCI6IFwiQ2x5ZGVzZGFsZVwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbNDAsIDQ0XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTMsIDAuMTddLFxuICAgICAgXCJqdW1wXCI6IFswLjQyLCAwLjU1XSxcbiAgICAgIFwic2NhbGVcIjogMS4xOCxcbiAgICAgIFwic2xvdHNcIjogMjcsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiYXBwbGVcIixcbiAgICAgIFwicGVya1wiOiBcInJhbVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDEsIFwic2F0XCI6IDEuMzUsIFwidmFsXCI6IDEuMjUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcIm11c3RhbmdcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUNcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzNcIiwgXCJlblwiOiBcIk11c3RhbmdcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI3LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC42LCAwLjhdLFxuICAgICAgXCJzY2FsZVwiOiAxLjAsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAwLjc1LFxuICAgICAgXCJ0YW1lXCI6IFs1LCA4XSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJoczpvYXRfc2hlYWZcIixcbiAgICAgIFwicGVya1wiOiBcInBsYWluc1wiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMDEsIFwic2F0XCI6IDAuNjUsIFwidmFsXCI6IDEuMDUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImFwcGFsb29zYVwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQzRlx1MDQzRlx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQzMFwiLCBcImVuXCI6IFwiQXBwYWxvb3NhXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNCwgMjhdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4yNSwgMC4zMV0sXG4gICAgICBcImp1bXBcIjogWzAuNywgMC45NV0sXG4gICAgICBcInNjYWxlXCI6IDEuMCxcbiAgICAgIFwic2xvdHNcIjogMTIsXG4gICAgICBcIndhdGVyXCI6IDEuMCxcbiAgICAgIFwidGFtZVwiOiBbMiwgNF0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJhZ2lsZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7XG4gICAgICAgIFwiaHVlXCI6IDAuMDgsXG4gICAgICAgIFwic2F0XCI6IDAuMjIsXG4gICAgICAgIFwidmFsXCI6IDIuNixcbiAgICAgICAgXCJwYXR0ZXJuXCI6IFwic3BvdHNcIixcbiAgICAgICAgXCJkZW5zaXR5XCI6IDAuMTYsXG4gICAgICAgIFwic3BvdFwiOiB7IFwiaHVlXCI6IDAuMDcsIFwic2F0XCI6IDAuNCwgXCJ2YWxcIjogMC4yOCB9XG4gICAgICB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwiYW5kYWx1c2lhblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ0M1x1MDQzN1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiQW5kYWx1c2lhblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMjQsIDAuMzBdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuOF0sXG4gICAgICBcInNjYWxlXCI6IDEuMDQsXG4gICAgICBcInNsb3RzXCI6IDEyLFxuICAgICAgXCJ3YXRlclwiOiAwLjgsXG4gICAgICBcInRhbWVcIjogWzMsIDVdLFxuICAgICAgXCJmYXZvcml0ZVwiOiBcImhzOm9hdF9tYXNoXCIsXG4gICAgICBcInBlcmtcIjogXCJicmF2ZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiBmYWxzZSxcbiAgICAgIFwiY29hdFwiOiB7IFwiaHVlXCI6IDAuMCwgXCJzYXRcIjogMC4wNywgXCJ2YWxcIjogMS43LCBcInBhdHRlcm5cIjogXCJkYXBwbGVcIiwgXCJkZW5zaXR5XCI6IDAuMzQgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImljZWxhbmRpY1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxOFx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RlwiLCBcImVuXCI6IFwiSWNlbGFuZGljXCIgfSxcbiAgICAgIFwiaGVhbHRoXCI6IFsyNiwgMzBdLFxuICAgICAgXCJzcGVlZFwiOiBbMC4xOCwgMC4yNF0sXG4gICAgICBcImp1bXBcIjogWzAuNSwgMC42NV0sXG4gICAgICBcInNjYWxlXCI6IDAuOSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuNCxcbiAgICAgIFwidGFtZVwiOiBbMSwgM10sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiaHM6Y2xvdmVyXCIsXG4gICAgICBcInBlcmtcIjogXCJ0b2x0XCIsXG4gICAgICBcIm15dGhpY2FsXCI6IGZhbHNlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wNywgXCJzYXRcIjogMC45LCBcInZhbFwiOiAxLjc1IH1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwiaWRcIjogXCJoYWZsaW5nZXJcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MjVcdTA0MzBcdTA0NDRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzNcdTA0MzVcdTA0NDBcIiwgXCJlblwiOiBcIkhhZmxpbmdlclwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjYsIDMwXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMTgsIDAuMjJdLFxuICAgICAgXCJqdW1wXCI6IFswLjYsIDAuNzVdLFxuICAgICAgXCJzY2FsZVwiOiAwLjkyLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAyXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJzdWdhclwiLFxuICAgICAgXCJwZXJrXCI6IFwibW91bnRhaW5cIixcbiAgICAgIFwibXl0aGljYWxcIjogZmFsc2UsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAtMC4wMDUsIFwic2F0XCI6IDEuNiwgXCJ2YWxcIjogMS4zNSB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwidW5pY29yblwiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1wiLCBcImVuXCI6IFwiVW5pY29yblwiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMzQsIDM4XSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjc1LCAwLjk1XSxcbiAgICAgIFwic2NhbGVcIjogMC45NSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDEuMSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2FwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJoZWFsX3JpZGVyXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAsIFwic2F0XCI6IDAuMDMsIFwidmFsXCI6IDMuMiB9XG4gICAgfSxcbiAgICB7XG4gICAgICBcImlkXCI6IFwicGVnYXN1c1wiLFxuICAgICAgXCJuYW1lXCI6IHsgXCJydVwiOiBcIlx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MVwiLCBcImVuXCI6IFwiUGVnYXN1c1wiIH0sXG4gICAgICBcImhlYWx0aFwiOiBbMjgsIDMyXSxcbiAgICAgIFwic3BlZWRcIjogWzAuMzAsIDAuMzZdLFxuICAgICAgXCJqdW1wXCI6IFswLjg1LCAxLjA1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMS4wLFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJnbGlkZVwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC4wLCBcInNhdFwiOiAwLjA4LCBcInZhbFwiOiAyLjQgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcImluZmVybmFsXCIsXG4gICAgICBcIm5hbWVcIjogeyBcInJ1XCI6IFwiXHUwNDE4XHUwNDNEXHUwNDQ0XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFwiLCBcImVuXCI6IFwiSW5mZXJuYWwgU3RlZWRcIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzM0LCA0MF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI4LCAwLjM0XSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjg1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wNSxcbiAgICAgIFwic2xvdHNcIjogMTUsXG4gICAgICBcIndhdGVyXCI6IDAuMSxcbiAgICAgIFwidGFtZVwiOiBbMSwgMV0sXG4gICAgICBcImZhdm9yaXRlXCI6IFwiZ29sZGVuX2FwcGxlXCIsXG4gICAgICBcInBlcmtcIjogXCJmaXJlXCIsXG4gICAgICBcIm15dGhpY2FsXCI6IHRydWUsXG4gICAgICBcImNvYXRcIjogeyBcImh1ZVwiOiAwLjAzLCBcInNhdFwiOiAxLjQsIFwidmFsXCI6IDAuNTUgfVxuICAgIH0sXG4gICAge1xuICAgICAgXCJpZFwiOiBcInBoYW50b21fc3RlZWRcIixcbiAgICAgIFwibmFtZVwiOiB7IFwicnVcIjogXCJcdTA0MUJcdTA0NDNcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ0XHUwNDMwXHUwNDNEXHUwNDQyXHUwNDNFXHUwNDNDXCIsIFwiZW5cIjogXCJNb29ubGl0IFBoYW50b21cIiB9LFxuICAgICAgXCJoZWFsdGhcIjogWzI2LCAzMF0sXG4gICAgICBcInNwZWVkXCI6IFswLjI2LCAwLjMyXSxcbiAgICAgIFwianVtcFwiOiBbMC43LCAwLjg1XSxcbiAgICAgIFwic2NhbGVcIjogMS4wLFxuICAgICAgXCJzbG90c1wiOiAxNSxcbiAgICAgIFwid2F0ZXJcIjogMC45LFxuICAgICAgXCJ0YW1lXCI6IFsxLCAxXSxcbiAgICAgIFwiZmF2b3JpdGVcIjogXCJnb2xkZW5fY2Fycm90XCIsXG4gICAgICBcInBlcmtcIjogXCJuaWdodFwiLFxuICAgICAgXCJteXRoaWNhbFwiOiB0cnVlLFxuICAgICAgXCJjb2F0XCI6IHsgXCJodWVcIjogMC42LCBcInNhdFwiOiAwLjUsIFwidmFsXCI6IDEuMyB9XG4gICAgfVxuICBdXG59XG4iLCAiaW1wb3J0IGRhdGEgZnJvbSBcIi4vYnJlZWRzLmpzb25cIjtcblxuZXhwb3J0IGludGVyZmFjZSBCcmVlZCB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWU6IHsgcnU6IHN0cmluZzsgZW46IHN0cmluZyB9O1xuICBoZWFsdGg6IFtudW1iZXIsIG51bWJlcl07XG4gIHNwZWVkOiBbbnVtYmVyLCBudW1iZXJdO1xuICBqdW1wOiBbbnVtYmVyLCBudW1iZXJdO1xuICBzY2FsZTogbnVtYmVyO1xuICBzbG90czogbnVtYmVyO1xuICB3YXRlcjogbnVtYmVyO1xuICB0YW1lOiBbbnVtYmVyLCBudW1iZXJdO1xuICBmYXZvcml0ZTogc3RyaW5nO1xuICBwZXJrOiBzdHJpbmc7XG4gIG15dGhpY2FsOiBib29sZWFuO1xuICBjb2F0OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbn1cblxuZXhwb3J0IGNvbnN0IE5BTUVTUEFDRSA9IFwiaHNcIjtcblxuZXhwb3J0IGNvbnN0IEJSRUVEUzogcmVhZG9ubHkgQnJlZWRbXSA9IGRhdGEuYnJlZWRzIGFzIHVua25vd24gYXMgQnJlZWRbXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkRW50aXR5SWQoYnJlZWQ6IEJyZWVkKTogc3RyaW5nIHtcbiAgcmV0dXJuIGAke05BTUVTUEFDRX06JHticmVlZC5pZH1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0QnJlZWQoaWQ6IHN0cmluZyk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIEJSRUVEUy5maW5kKChiKSA9PiBiLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBicmVlZE9mRW50aXR5KHR5cGVJZDogc3RyaW5nKTogQnJlZWQgfCB1bmRlZmluZWQge1xuICBpZiAoIXR5cGVJZC5zdGFydHNXaXRoKGAke05BTUVTUEFDRX06YCkpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiBnZXRCcmVlZCh0eXBlSWQuc2xpY2UoTkFNRVNQQUNFLmxlbmd0aCArIDEpKTtcbn1cblxuZXhwb3J0IGNvbnN0IE1ZVEhJQ0FMX0JSRUVEUzogcmVhZG9ubHkgQnJlZWRbXSA9IEJSRUVEUy5maWx0ZXIoKGIpID0+IGIubXl0aGljYWwpO1xuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0gfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IG9wZW5Ib3JzZU1lbnUsIG9wZW5UcmFkZXJNZW51LCBvcGVuRmFycmllck1lbnUsIHNob3dTY3JvbGwgfSBmcm9tIFwiLi91aVwiO1xuaW1wb3J0IHsgc2hvd0JvbmRDaGFuZ2UgfSBmcm9tIFwiLi9zeXN0ZW1zXCI7XG5pbXBvcnQgeyBvcGVuUXVlc3RNZW51LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyBvcGVuTmFtZUJvb2tNZW51LCBvcGVuQ2FydE1lbnUsIGVxdWlwVmVsdHJhcCwgc3luY0hvcnNlVmlzdWFscyB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgZ3JhbnQsIHJlY29yZFRhbWVkQnJlZWQgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHsgY3VyZUNvbGQsIGlzQ29sZCB9IGZyb20gXCIuL2JlaGF2aW9yXCI7XG5pbXBvcnQgKiBhcyBBSSBmcm9tIFwiLi9haVwiO1xuXG5jb25zdCBCUkVFRElOR19GT09EUyA9IG5ldyBTZXQoW1wiaHM6b2F0X21hc2hcIiwgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCBcImhzOnN1Z2FyX2N1YmVcIiwgXCJoczpzd2VldF9jYXJyb3RcIiwgXCJoczpncmFpbl9taXhcIl0pO1xuXG5mdW5jdGlvbiBjb25zdW1lSGVsZChwbGF5ZXI6IGFueSwgaXRlbVN0YWNrOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnYgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICBjb25zdCBjdXIgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICBpZiAoY3VyICYmIGN1ci50eXBlSWQgPT09IGl0ZW1TdGFjay50eXBlSWQpIHtcbiAgICAgIGlmIChjdXIuYW1vdW50ID4gMSkge1xuICAgICAgICBjdXIuYW1vdW50IC09IDE7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgY3VyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGZhdm9yaXRlT2YoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgaWYgKGJyKSByZXR1cm4gYnIuZmF2b3JpdGU7XG4gIHJldHVybiBTLkJSRUVEX0ZPT0RbaC50eXBlSWRdID8/IFwibWluZWNyYWZ0OmFwcGxlXCI7XG59XG5cbmZ1bmN0aW9uIHRyeUJyZWVkKHBsYXllcjogYW55LCBoOiBhbnksIGl0ZW1JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGlmICghQlJFRURJTkdfRk9PRFMuaGFzKGl0ZW1JZCkpIHJldHVybiBmYWxzZTtcbiAgaWYgKFMuaXNCYWJ5KGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm4gZmFsc2U7XG4gIGlmICghUy5pc1RhbWVkKGgpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IG90aGVyID0gcGxheWVyLmRpbWVuc2lvblxuICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgaWYgKGUuaWQgPT09IGguaWQgfHwgUy5pc0JhYnkoZSkgfHwgIVMuaXNUYW1lZChlKSB8fCBlLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKGUudHlwZUlkID09PSBcIm1pbmVjcmFmdDptdWxlXCIgfHwgZS50eXBlSWQgPT09IFwibWluZWNyYWZ0OmRvbmtleVwiKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCB0ID0gUy5nZXROdW0oZSwgXCJoczpicmVkX3JlYWR5XCIsIDApO1xuICAgICAgcmV0dXJuIG5vdyAtIHQgPCAyMDAwMCAmJiBub3cgLSB0ID4gMTAwMDtcbiAgICB9KTtcbiAgaWYgKG90aGVyKSB7XG4gICAgLy8gdmFuaWxsYS1zdHlsZSA1MC81MCBicmVlZCBpbmhlcml0YW5jZSB3aXRob3V0IGh5YnJpZHNcbiAgICBjb25zdCBhID0gYnJlZWRPZkVudGl0eShvdGhlci50eXBlSWQpO1xuICAgIGNvbnN0IGIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBsZXQgY2hpbGRUeXBlID0gXCJtaW5lY3JhZnQ6aG9yc2VcIjtcbiAgICBpZiAoYSB8fCBiKSB7XG4gICAgICBjb25zdCBwaWNrID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IGEgPz8gYiA6IGIgPz8gYTtcbiAgICAgIGlmIChwaWNrKSBjaGlsZFR5cGUgPSBgaHM6JHtwaWNrLmlkfWA7XG4gICAgfVxuICAgIGNvbnN0IGxvYyA9IHtcbiAgICAgIHg6IChoLmxvY2F0aW9uLnggKyBvdGhlci5sb2NhdGlvbi54KSAvIDIsXG4gICAgICB5OiBNYXRoLm1heChoLmxvY2F0aW9uLnksIG90aGVyLmxvY2F0aW9uLnkpLFxuICAgICAgejogKGgubG9jYXRpb24ueiArIG90aGVyLmxvY2F0aW9uLnopIC8gMixcbiAgICB9O1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiYWJ5ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShjaGlsZFR5cGUsIGxvYyk7XG4gICAgICB0cnkge1xuICAgICAgICBiYWJ5LnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGJhYnkuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wYXJlbnRzLCBgJHtTLmVudGl0eU5hbWUob3RoZXIpfSAoJHtTLmJyZWVkTGFiZWwob3RoZXIpfSkgKyAke1MuZW50aXR5TmFtZShoKX0gKCR7Uy5icmVlZExhYmVsKGgpfSlgKTtcbiAgICAgIC8vIEZvYWxzIGZvbGxvdyB0aGVpciBtb3RoZXIgKHRoZSBob3JzZSB0aGF0IHdhcyBmZWQgZmlyc3QgLyBzZWNvbmQpLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYmFieS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgb3RoZXIuaWQpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcInNldE1vdGhlclwiLCBlKTtcbiAgICAgIH1cbiAgICAgIFMuYXNzaWduVHJhaXQoYmFieSk7XG4gICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmJyZWF0aFwiKTtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0IFx1MDQyMFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0E6ICR7Uy5icmVlZExhYmVsKGJhYnkpfSFgKTtcbiAgICAgIGdyYW50KHBsYXllciwgXCJicmVlZGVyXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIG90aGVyLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBoLnNldER5bmFtaWNQcm9wZXJ0eShcImhzOmJyZWRfcmVhZHlcIiwgRGF0ZS5ub3coKSk7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVEQzlFIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDNBIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MzZcdTA0MzUgXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGZlZWRIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtU3RhY2s6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBpZCA9IGl0ZW1TdGFjay50eXBlSWQ7XG4gIGNvbnN0IGRvd25lZCA9IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpO1xuICBpZiAoZG93bmVkKSB7XG4gICAgaWYgKCFTLkZPT0RTW2lkXSAmJiBpZCAhPT0gXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIpIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEgXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDIVwiKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgIGlmIChocCkgaHAuc2V0Q3VycmVudFZhbHVlKE1hdGgubWF4KDEsIGhwLmVmZmVjdGl2ZU1heCAvIDIpKTtcbiAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZG93bmVkXCIpO1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmRvd25lZCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5pbmZlY3RlZCwgdW5kZWZpbmVkKTtcbiAgICAgIGgucmVtb3ZlRWZmZWN0KFwic2xvd25lc3NcIik7XG4gICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDOTYgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzMCEgXHUwNDE2XHUwNDM4XHUwNDM3XHUwNDNEXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDMuYCk7XG4gICAgICBxdWVzdEV2ZW50KHBsYXllciwgXCJzYXZlXCIpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIC8vIGN1cmUgem9tYmllIGhvcnNlXG4gIGlmIChoLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIgJiYgKGlkID09PSBcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiB8fCBpZCA9PT0gXCJoczpvYXRfbWFzaFwiKSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvcmlnID0gKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwibWluZWNyYWZ0OmhvcnNlXCI7XG4gICAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgIGNvbnN0IHRydXN0ID0gUy5nZXROdW0oaCwgUy5LLnRydXN0LCAxKTtcbiAgICAgIGNvbnN0IGN1cmVkID0gaC5kaW1lbnNpb24uc3Bhd25FbnRpdHkob3JpZywgbG9jKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGN1cmVkLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgICBTLm1hcmtUYW1lZChjdXJlZCk7XG4gICAgICBjdXJlZC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICAgIFMuc2V0TnVtKGN1cmVkLCBTLksudHJ1c3QsIHRydXN0KTtcbiAgICAgIGlmIChuYW1lVGFnKSBjdXJlZC5uYW1lVGFnID0gbmFtZVRhZztcbiAgICAgIGgucmVtb3ZlKCk7XG4gICAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgICBwbGF5ZXIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAxLjIsIHo6IGxvYy56IH0pO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjcyOCBcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzgtXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzOFx1MDQ0MVx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMDogJHtTLmJyZWVkTGFiZWwoY3VyZWQpfSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICAvLyBIZXJicyBjdXJlIGEgY29sZCBhdCBvbmNlLlxuICBpZiAoaWQgPT09IFwiaHM6aGVyYl9idW5kbGVcIiAmJiBpc0NvbGQoaCkpIHtcbiAgICB0cnkge1xuICAgICAgY3VyZUNvbGQoaCwgXCJoZXJiXCIpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERjNGICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzJcdTA0NEJcdTA0M0JcdTA0MzVcdTA0NDdcdTA0MzhcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDNBXHUwNDNFXHUwNDNDIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMiFgKTtcbiAgICAgIGNvbnN1bWVIZWxkKHBsYXllciwgaXRlbVN0YWNrKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBjb25zdCBmb29kID0gUy5GT09EU1tpZF07XG4gIGlmICghZm9vZCkgcmV0dXJuIGZhbHNlO1xuICAvLyBicmVlZGluZyAodGFtZWQgYWR1bHRzKVxuICBpZiAodHJ5QnJlZWQocGxheWVyLCBoLCBpZCkpIHtcbiAgICBjb25zdW1lSGVsZChwbGF5ZXIsIGl0ZW1TdGFjayk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBocDogYW55ID0gaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aGVhbHRoXCIpO1xuICAgIGlmIChocCAmJiBocC5jdXJyZW50VmFsdWUgPCBocC5lZmZlY3RpdmVNYXgpIGhwLnNldEN1cnJlbnRWYWx1ZShNYXRoLm1pbihocC5lZmZlY3RpdmVNYXgsIGhwLmN1cnJlbnRWYWx1ZSArIGZvb2QuaGVhbCkpO1xuICAgIFMuc2V0TnVtKGgsIFMuSy5zdGFtaW5hLCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy5zdGFtaW5hLCAxMDApICsgKGZvb2Quc3RhbWluYSA/PyAxNSkpKTtcbiAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCBNYXRoLm1pbigxMDAsIFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCkgKyAoZm9vZC50aGlyc3QgPz8gNikpKTtcbiAgICBpZiAoUy5pc0JhYnkoaCkpIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5mb2FsRmVkLCBTLmdldE51bShoLCBTLksuZm9hbEZlZCwgMCkgKyAxKTtcbiAgICB9XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5lYXRcIik7XG4gICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgIHF1ZXN0RXZlbnQocGxheWVyLCBcImZlZWRcIik7XG4gICAgaWYgKFMuaXNUYW1lZChoKSkge1xuICAgICAgcmVjb3JkVGFtZWRCcmVlZChwbGF5ZXIsIGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpPy5pZCk7XG4gICAgICBjb25zdCBmYXYgPSBmYXZvcml0ZU9mKGgpO1xuICAgICAgY29uc3Qgb2xkTGV2ZWwgPSBTLmJvbmRMZXZlbChoKTtcbiAgICAgIGxldCBnYWluID0gZmF2ID09PSBpZCA/IGZvb2QuYm9uZCAqIDIgOiBmb29kLmJvbmQ7XG4gICAgICAvLyB2MS44IG1lbW9yeTogYSBmYXZvdXJpdGUgdHJlYXQgaXMgcmVtZW1iZXJlZCBhbmQgY2xlYXJzIGEgZ3J1ZGdlIGF0IG9uY2UuXG4gICAgICBpZiAoZmF2ID09PSBpZCkgQUkucmVjb3JkRmF2b3JpdGUoaCwgcGxheWVyLmlkKTtcbiAgICAgIC8vIFNhdmluZyBhIGhvcnNlIHdpdGhpbiA2MCBzZWNvbmRzIGFmdGVyIGEgZmFsbCBnaXZlcyBhIGJpZywgbGFzdGluZyBib29zdC5cbiAgICAgIGNvbnN0IGZlbGxBdCA9IFMuZ2V0TnVtKGgsIFMuSy5mZWxsQXQsIDApO1xuICAgICAgaWYgKGZlbGxBdCA+IDAgJiYgRGF0ZS5ub3coKSAtIGZlbGxBdCA8IDYwMDAwKSB7XG4gICAgICAgIEFJLnJlY29yZFNhdmVkKGgsIHBsYXllci5pZCk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5mZWxsQXQsIDApO1xuICAgICAgICBnYWluICs9IDEuNTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiAke1MuZW50aXR5TmFtZShoKX0gXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDNFXHUwNDNDXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDMwIFx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzUgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGISBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFLmApO1xuICAgICAgfVxuICAgICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1pbig1LCBTLmJvbmRPZihoKSArIGdhaW4pKTtcbiAgICAgIGlmICghaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgICAgc2hvd0JvbmRDaGFuZ2UocGxheWVyLCBoLCBvbGRMZXZlbCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgTWF0aC5taW4oNC45LCBTLmJvbmRPZihoKSArIGZvb2QuYm9uZCAqIChmYXZvcml0ZU9mKGgpID09PSBpZCA/IDIgOiAxKSAqIDAuNikpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCAke1MuYnJlZWRMYWJlbChoKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQSBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0MzU6ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfSAoXHUwNDQxXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQ0QylgKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb25JbnRlcmFjdEVudGl0eShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnBsYXllcjtcbiAgY29uc3QgdGFyZ2V0ID0gZXYudGFyZ2V0O1xuICBpZiAoIXBsYXllciB8fCAhdGFyZ2V0KSByZXR1cm47XG4gIHRyeSB7XG4gICAgaWYgKHRhcmdldC50eXBlSWQgPT09IFwiaHM6dHJhZGVyXCIpIHtcbiAgICAgIGlmICghcGxheWVyLmlzU25lYWtpbmcpIHN5c3RlbS5ydW4oKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmZhcnJpZXJcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0YXJnZXQudHlwZUlkID09PSBcImhzOmNhcnRcIikge1xuICAgICAgaWYgKCFwbGF5ZXIuaXNTbmVha2luZykgc3lzdGVtLnJ1bigoKSA9PiBvcGVuQ2FydE1lbnUocGxheWVyLCB0YXJnZXQpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFTLmlzSG9yc2VFbnRpdHkodGFyZ2V0KSkgcmV0dXJuO1xuICAgIFMuYXNzaWduVHJhaXQodGFyZ2V0KTtcbiAgICBpZiAocGxheWVyLmlzU25lYWtpbmcpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIHRhcmdldCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBoZWxkID0gZXYuaXRlbVN0YWNrO1xuICAgIGlmIChoZWxkKSB7XG4gICAgICBpZiAoU3RyaW5nKGhlbGQudHlwZUlkKS5zdGFydHNXaXRoKFwiaHM6dmVsdHJhcF9cIikpIHtcbiAgICAgICAgZXF1aXBWZWx0cmFwKHBsYXllciwgdGFyZ2V0LCBoZWxkLnR5cGVJZCwgKCkgPT4gY29uc3VtZUhlbGQocGxheWVyLCBoZWxkKSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGZlZWRIb3JzZShwbGF5ZXIsIHRhcmdldCwgaGVsZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiByZWxlYXNlTGFzc28ocGxheWVyOiBhbnkpOiBib29sZWFuIHtcbiAgbGV0IHJlbGVhc2VkID0gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIGZvciAoY29uc3QgZSBvZiBsaXN0KSB7XG4gICAgICBpZiAoZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpID09PSBwbGF5ZXIuaWQpIHtcbiAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgcmVsZWFzZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKHJlbGVhc2VkKSB7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDFCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRS5cIik7XG4gIH1cbiAgcmV0dXJuIHJlbGVhc2VkO1xufVxuXG5mdW5jdGlvbiB1c2VMYXNzbyhwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBpZiAocmVsZWFzZUxhc3NvKHBsYXllcikpIHJldHVybjtcbiAgbGV0IGhpdHM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaGl0cyA9IHBsYXllci5nZXRFbnRpdGllc0Zyb21WaWV3RGlyZWN0aW9uKHsgbWF4RGlzdGFuY2U6IDE0IH0pO1xuICB9IGNhdGNoIHtcbiAgICBoaXRzID0gW107XG4gIH1cbiAgZm9yIChjb25zdCBoaXQgb2YgaGl0cykge1xuICAgIGNvbnN0IGUgPSBoaXQuZW50aXR5O1xuICAgIGlmICghZSB8fCBTLkxBU1NPX0RFTlkuaGFzKGUudHlwZUlkKSkgY29udGludWU7XG4gICAgaWYgKFMuSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKSkgcmV0dXJuO1xuICAgIGlmICghUy5MQVNTT19BTExPVy5pbmNsdWRlcyhlLnR5cGVJZCkpIGNvbnRpbnVlO1xuICAgIHRyeSB7XG4gICAgICBlLmFkZFRhZyhcImhzX2xhc3NvZWRcIik7XG4gICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgcGxheWVyLmlkKTtcbiAgICAgIGlmIChTLlpPTUJJRV9UWVBFUy5pbmNsdWRlcyhlLnR5cGVJZCkpIHF1ZXN0RXZlbnQocGxheWVyLCBcInpvbWJpZVwiKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYm93XCIpO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDFGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDNEXHUwNDNFISBcdTA0MThcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzkgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDNFIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNFXHVERUEyIFx1MDQyNlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM1XHUwNDNEXHUwNDMwIChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM1XHUwNDUxIFx1MDQzRFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzlcdTA0M0NcdTA0MzBcdTA0NDJcdTA0NEMpLlwiKTtcbiAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5ib3dcIik7XG59XG5cbmZ1bmN0aW9uIGN5Y2xlR2FpdChwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGcgPSAoTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZ2FpdCwgMSkpICsgMSkgJSA0O1xuICBTLnNldE51bShoLCBTLksuZ2FpdCwgZyk7XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uY2xpY2tcIik7XG4gIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0NcdURGQzcgXHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiAke1MuR0FJVF9OQU1FU1tnXX1gKTtcbn1cblxuZnVuY3Rpb24gdHJ5UmFtKHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgaGVhdnkgPSBiciAmJiAoYnIucGVyayA9PT0gXCJyYW1cIiB8fCBici5pZCA9PT0gXCJhbmRhbHVzaWFuXCIpO1xuICBpZiAoIWhlYXZ5KSByZXR1cm47XG4gIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGxpc3QgPSBoLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogNSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICBjb25zdCBmeCA9IC1NYXRoLnNpbihyb3QpO1xuICBjb25zdCBmeiA9IE1hdGguY29zKHJvdCk7XG4gIGxldCBoaXQgPSBmYWxzZTtcbiAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICBpZiAoZS5pZCA9PT0gaC5pZCB8fCBlLmlkID09PSBwbGF5ZXIuaWQpIGNvbnRpbnVlO1xuICAgIGlmIChTLkhPUlNFX1RZUEVTLmhhcyhlLnR5cGVJZCkgfHwgZS50eXBlSWQgPT09IFwiaHM6Y2FydFwiIHx8IGUudHlwZUlkID09PSBcImhzOmNhcnJpYWdlXCIgfHwgZS50eXBlSWQgPT09IFwiaHM6cGxvd1wiKSBjb250aW51ZTtcbiAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueDtcbiAgICBjb25zdCBkeiA9IGUubG9jYXRpb24ueiAtIGgubG9jYXRpb24uejtcbiAgICBjb25zdCBkb3QgPSBkeCAqIGZ4ICsgZHogKiBmejtcbiAgICBpZiAoZG90IDwgMC41KSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgZS5hcHBseUtub2NrYmFjayh7IHg6IChkeCAvIE1hdGgubWF4KDEsIGRvdCkpICogMS42ICsgZnggKiAxLjIsIHo6IChkeiAvIE1hdGgubWF4KDEsIGRvdCkpICogMS42ICsgZnogKiAxLjIgfSwgMC41KTtcbiAgICAgIGUuYXBwbHlEYW1hZ2UoNiwgeyBjYXVzZTogXCJlbnRpdHlBdHRhY2tcIiwgZGFtYWdpbmdFbnRpdHk6IHBsYXllciB9KTtcbiAgICAgIGhpdCA9IHRydWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgaWYgKGhpdCkge1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6Y3JpdGljYWxfaGl0X2VtaXR0ZXJcIiwgeyB4OiBoLmxvY2F0aW9uLnggKyBmeCAqIDEuNSwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56ICsgZnogKiAxLjUgfSk7XG4gICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hdHRhY2tcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gdXNlSG9ybihwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBkaW0gPSBwbGF5ZXIuZGltZW5zaW9uO1xuICBsZXQgYm91bmQ6IGFueSB8IHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBib3VuZCA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA5NiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pLmZpbmQoKGU6IGFueSkgPT4ge1xuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGUudHlwZUlkKTtcbiAgICAgIHJldHVybiBiciAmJiBici5teXRoaWNhbCAmJiBTLmlzVGFtZWQoZSk7XG4gICAgfSk7XG4gIH0gY2F0Y2gge1xuICAgIGJvdW5kID0gdW5kZWZpbmVkO1xuICB9XG4gIGlmIChib3VuZCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByb3QgPSBwbGF5ZXIuZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgYm91bmQudGVsZXBvcnQoeyB4OiBwbGF5ZXIubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAzLCB5OiBwbGF5ZXIubG9jYXRpb24ueSwgejogcGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogMyB9KTtcbiAgICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIGJvdW5kLmxvY2F0aW9uKTtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYWlkLmhvcm5cIik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzI4ICR7Uy5lbnRpdHlOYW1lKGJvdW5kKX0gXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQyMFx1MDQzRVx1MDQzM1x1MDQzRVx1MDQzQyFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgYnIgPSBNWVRISUNBTF9CUkVFRFNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogTVlUSElDQUxfQlJFRURTLmxlbmd0aCldO1xuICB0cnkge1xuICAgIGNvbnN0IHJvdCA9IHBsYXllci5nZXRSb3RhdGlvbigpLnkgKiAoTWF0aC5QSSAvIDE4MCk7XG4gICAgY29uc3QgbG9jID0geyB4OiBwbGF5ZXIubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiA0LCB5OiBwbGF5ZXIubG9jYXRpb24ueSwgejogcGxheWVyLmxvY2F0aW9uLnogKyBNYXRoLmNvcyhyb3QpICogNCB9O1xuICAgIGNvbnN0IGUgPSBkaW0uc3Bhd25FbnRpdHkoYGhzOiR7YnIuaWR9YCwgbG9jKTtcbiAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgIFMubWFya1RhbWVkKGUpO1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgdHJ1ZSk7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyLCBwbGF5ZXIuaWQpO1xuICAgIFMuc2V0TnVtKGUsIFMuSy50cnVzdCwgMyk7XG4gICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFpZC5ob3JuXCIpO1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MjggXHUwNDIwXHUwNDNFXHUwNDMzIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzMFx1MDQzQjogJHtici5uYW1lLnJ1fSFgKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gdXNlQ2FydChwbGF5ZXI6IGFueSwgaXRlbUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgZW50aXR5SWQgPSBpdGVtSWQgPT09IFwiaHM6Y2FydFwiID8gXCJoczpjYXJ0XCIgOiBpdGVtSWQgPT09IFwiaHM6Y2FycmlhZ2VcIiA/IFwiaHM6Y2FycmlhZ2VcIiA6IFwiaHM6cGxvd1wiO1xuICB0cnkge1xuICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICBjb25zdCBjYXJ0ID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShlbnRpdHlJZCwgeyB4OiBsb2MueCwgeTogbG9jLnksIHo6IGxvYy56IH0pO1xuICAgIGNvbnN0IHJpZGluZyA9IHBsYXllci5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICBsZXQgaG9yc2UgPSByaWRpbmc/LmVudGl0eVJpZGluZ09uO1xuICAgIGlmICghaG9yc2UgfHwgIVMuaXNIb3JzZUVudGl0eShob3JzZSkpIHtcbiAgICAgIGhvcnNlID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogOCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAgIC5maW5kKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSk7XG4gICAgfVxuICAgIGlmIChob3JzZSkge1xuICAgICAgaG9yc2Uuc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiLCBjYXJ0LmlkKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGhvcnNlLmFkZFRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGxvZ0Vycm9yKFwiY2FydFRhZ1wiLCBlKTtcbiAgICAgIH1cbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURFREUgJHtTLmVudGl0eU5hbWUoY2FydCl9IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0EgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LmApO1xuICAgICAgZ3JhbnQocGxheWVyLCBcImNhcnRcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAuIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RSBcdTA0MzggXHUwNDM4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzAsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzVcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMuXCIpO1xuICAgIH1cbiAgICBwbGF5ZXIucGxheVNvdW5kKFwiYmxvY2sud29vZC5wbGFjZVwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSXRlbVVzZShldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHBsYXllciA9IGV2LnNvdXJjZTtcbiAgY29uc3QgaXRlbVN0YWNrID0gZXYuaXRlbVN0YWNrO1xuICBpZiAoIXBsYXllciB8fCAhaXRlbVN0YWNrKSByZXR1cm47XG4gIGNvbnN0IGlkID0gaXRlbVN0YWNrLnR5cGVJZDtcbiAgdHJ5IHtcbiAgICBpZiAoaWQgPT09IFwiaHM6d2hpcFwiKSB7XG4gICAgICBjb25zdCByaWRpbmcgPSBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnk7XG4gICAgICBjb25zdCBoID0gcmlkaW5nPy5lbnRpdHlSaWRpbmdPbjtcbiAgICAgIGlmIChoICYmIFMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICBjeWNsZUdhaXQocGxheWVyLCBoKTtcbiAgICAgICAgdHJ5UmFtKHBsYXllciwgaCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZWFyID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA2LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgICAuZmluZCgoZTogYW55KSA9PiBTLmlzVGFtZWQoZSkpO1xuICAgICAgICBpZiAobmVhcikgY3ljbGVHYWl0KHBsYXllciwgbmVhcik7XG4gICAgICAgIGVsc2UgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdURFQTIgXHUwNDI1XHUwNDNCXHUwNDRCXHUwNDQxXHUwNDQyIFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDEgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQy5cIik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpZCA9PT0gXCJoczpsYXNzb1wiKSB7XG4gICAgICB1c2VMYXNzbyhwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bXl0aGljX2hvcm5cIikge1xuICAgICAgdXNlSG9ybihwbGF5ZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6aG9yc2Vfc2Nyb2xsXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gc2hvd1Njcm9sbChwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOmNvbnRyYWN0X2Jvb2tcIikge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6bmFtZV9ib29rXCIpIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4gb3Blbk5hbWVCb29rTWVudShwbGF5ZXIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlkID09PSBcImhzOnNhZGRsZV9sYW1wXCIpIHtcbiAgICAgIGNvbnN0IG5lYXIgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiA4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKTtcbiAgICAgIGlmIChuZWFyKSB7XG4gICAgICAgIG5lYXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wLCB0cnVlKTtcbiAgICAgICAgc3luY0hvcnNlVmlzdWFscyhuZWFyKTtcbiAgICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0ExIFx1MDQyNFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0NTFcdTA0M0QgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzNTogJHtTLmVudGl0eU5hbWUobmVhcil9YCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENBMSBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaWQgPT09IFwiaHM6Y2FydFwiIHx8IGlkID09PSBcImhzOmNhcnJpYWdlXCIgfHwgaWQgPT09IFwiaHM6cGxvd1wiKSB7XG4gICAgICB1c2VDYXJ0KHBsYXllciwgaWQpO1xuICAgICAgY29uc3VtZUhlbGQocGxheWVyLCBpdGVtU3RhY2spO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiaXRlbVVzZVwiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgeyBnZXRCcmVlZCB9O1xuIiwgImltcG9ydCB7IEVudGl0eSwgUGxheWVyLCB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQlJFRURTLCBCcmVlZCwgYnJlZWRPZkVudGl0eSwgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcblxuZXhwb3J0IGNvbnN0IEsgPSB7XG4gIHRydXN0OiBcImhzOnRydXN0XCIsXG4gIHN0YW1pbmE6IFwiaHM6c3RhbWluYVwiLFxuICB0aGlyc3Q6IFwiaHM6dGhpcnN0XCIsXG4gIGdhaXQ6IFwiaHM6Z2FpdFwiLFxuICBkb3duZWQ6IFwiaHM6ZG93bmVkXCIsXG4gIGluZmVjdGVkOiBcImhzOmluZmVjdGVkXCIsXG4gIG9yaWc6IFwiaHM6b3JpZ1wiLFxuICB0YW1lZDogXCJoczp0YW1lZFwiLFxuICBwYXJlbnRzOiBcImhzOnBhcmVudHNcIixcbiAgbW9kZTogXCJoczptb2RlXCIsXG4gIG93bmVyOiBcImhzOm93bmVyXCIsXG4gIHNob2U6IFwiaHM6c2hvZVwiLFxuICBzaG9lRHVyYTogXCJoczpzaG9lX2R1cmFcIixcbiAgbGFtcDogXCJoczpsYW1wXCIsXG4gIHRldGhlcjogXCJoczp0ZXRoZXJcIixcbiAgbGFzc286IFwiaHM6bGFzc29cIixcbiAgbGFzc29CeTogXCJoczpsYXNzb19ieVwiLFxuICB0cmFpdDogXCJoczp0cmFpdFwiLFxuICBmb2FsRmVkOiBcImhzOmZvYWxfZmVkXCIsXG4gIHhwOiBcImhzOnhwX3NwZWVkXCIsXG4gIG5hbWU6IFwiaHM6bmFtZVwiLFxuICBwdWxsOiBcImhzOnB1bGxcIixcbiAgdmVsdHJhcDogXCJoczp2ZWx0cmFwXCIsXG4gIHF1ZXN0OiBcImhzOnF1ZXN0XCIsXG4gIGxhc3RRdWVzdDogXCJoczpsYXN0cXVlc3RcIixcbiAgbGFzdFBvczogXCJoczpsYXN0cG9zXCIsXG4gIGhvbWU6IFwiaHM6aG9tZVwiLFxuICBhY2g6IFwiaHM6YWNoXCIsXG4gIGJyZWVkczogXCJoczp0YW1lZF9icmVlZHNcIixcbiAgYXJtb3JFbmNoOiBcImhzOmFybW9yX2VuY2hcIixcbiAgYmFnczogXCJoczpiYWdzXCIsXG4gIGZvYWw6IFwiaHM6Zm9hbFwiLFxuICBoZXJkTGVhZGVyOiBcImhzOmhlcmRfbGVhZGVyXCIsXG4gIG1vdGhlcjogXCJoczptb3RoZXJcIixcbiAgcmVzdDogXCJoczpyZXN0XCIsXG4gIHdldDogXCJoczp3ZXRcIixcbiAgZmxpZ2h0OiBcImhzOmZsaWdodFwiLFxuICBmbHlCYXNlOiBcImhzOmZseV9iYXNlXCIsXG4gIGZseVN0OiBcImhzOmZseV9zdFwiLFxuICBjb2xkOiBcImhzOmNvbGRcIixcbiAgd2FybTogXCJoczp3YXJtXCIsXG4gIGNhbGw6IFwiaHM6Y2FsbFwiLFxuICAvLyB2MS44IEFJOiByb2xlcywgbW9vZCwgbWVtb3J5LCBwbGFjZXMsIGNvbW1hbmRzIGFuZCBnb2Fsc1xuICByb2xlOiBcImhzOnJvbGVcIixcbiAgbW9vZDogXCJoczptb29kXCIsXG4gIG1vb2RUOiBcImhzOm1vb2RfdFwiLFxuICBnb2FsOiBcImhzOmdvYWxcIixcbiAgZ29hbFVudGlsOiBcImhzOmdvYWxfdW50aWxcIixcbiAgZ29hbFg6IFwiaHM6Z29hbF94XCIsXG4gIGdvYWxZOiBcImhzOmdvYWxfeVwiLFxuICBnb2FsWjogXCJoczpnb2FsX3pcIixcbiAgbWVtOiBcImhzOm1lbVwiLFxuICBwbWVtOiBcImhzOnBtZW1cIixcbiAgcGxhY2VzOiBcImhzOnBsYWNlc1wiLFxuICBzZWVuOiBcImhzOnNlZW5cIixcbiAgZmVsbEF0OiBcImhzOmZlbGxfYXRcIixcbiAgbG92ZWRBdDogXCJoczpsb3ZlZF9hdFwiLFxuICBzbGVwdEF0OiBcImhzOnNsZXB0X2F0XCIsXG4gIHdhbGtlZEF0OiBcImhzOndhbGtlZF9hdFwiLFxuICBodXJ0QXQ6IFwiaHM6aHVydF9hdFwiLFxuICBmcmllbmRUOiBcImhzOmZyaWVuZF90XCIsXG4gIGNtZDogXCJoczpjbWRcIixcbiAgYmVsbDogXCJoczpiZWxsXCIsXG4gIHlpZWxkOiBcImhzOnlpZWxkXCIsXG4gIHRyYWRlcjogXCJoczp0cmFkZXJcIixcbiAgZm9hbE5hbm55OiBcImhzOmZvYWxfbmFubnlcIixcbiAgbGVhZENtZDogXCJoczpsZWFkX2NtZFwiLFxuICBwYXRBdDogXCJoczpwYXRfYXRcIixcbn0gYXMgY29uc3Q7XG5cbi8vIFNldHMgdGhlIGhvcnNlIGNvbW1hbmQgbW9kZSBhbmQga2VlcHMgdGhlIGhzX2ZvbGxvdyB0YWcgaW4gc3luYyBmb3IgZmFzdCBsb29rdXBzLlxuZXhwb3J0IGZ1bmN0aW9uIHNldE1vZGUoZTogRW50aXR5LCBtb2RlOiBcImZyZWVcIiB8IFwic3RheVwiIHwgXCJmb2xsb3dcIik6IHZvaWQge1xuICB0cnkge1xuICAgIGUuc2V0RHluYW1pY1Byb3BlcnR5KEsubW9kZSwgbW9kZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgaWYgKG1vZGUgPT09IFwiZm9sbG93XCIpIGUuYWRkVGFnKFwiaHNfZm9sbG93XCIpO1xuICAgIGVsc2UgZS5yZW1vdmVUYWcoXCJoc19mb2xsb3dcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBjb25zdCBWRUxUUkFQUyA9IFtcbiAgXCJ3aGl0ZVwiLCBcIm9yYW5nZVwiLCBcIm1hZ2VudGFcIiwgXCJsaWdodF9ibHVlXCIsIFwieWVsbG93XCIsIFwibGltZVwiLCBcInBpbmtcIiwgXCJncmF5XCIsXG4gIFwibGlnaHRfZ3JheVwiLCBcImN5YW5cIiwgXCJwdXJwbGVcIiwgXCJibHVlXCIsIFwiYnJvd25cIiwgXCJncmVlblwiLCBcInJlZFwiLCBcImJsYWNrXCIsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgZnVuY3Rpb24gdmVsdHJhcEluZGV4KGl0ZW1JZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgaWYgKCFpdGVtSWQuc3RhcnRzV2l0aChcImhzOnZlbHRyYXBfXCIpKSByZXR1cm4gMDtcbiAgY29uc3QgYyA9IGl0ZW1JZC5zbGljZShcImhzOnZlbHRyYXBfXCIubGVuZ3RoKTtcbiAgY29uc3QgaSA9IFZFTFRSQVBTLmluZGV4T2YoYyBhcyAodHlwZW9mIFZFTFRSQVBTKVtudW1iZXJdKTtcbiAgcmV0dXJuIGkgPCAwID8gMCA6IGkgKyAxO1xufVxuXG5leHBvcnQgY29uc3QgSE9SU0VfVFlQRVMgPSBuZXcgU2V0PHN0cmluZz4oW1xuICBcIm1pbmVjcmFmdDpob3JzZVwiLFxuICBcIm1pbmVjcmFmdDpkb25rZXlcIixcbiAgXCJtaW5lY3JhZnQ6bXVsZVwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfaG9yc2VcIixcbiAgLi4uQlJFRURTLm1hcCgoYikgPT4gYGhzOiR7Yi5pZH1gKSxcbl0pO1xuXG5leHBvcnQgY29uc3QgVkFOSUxMQV9IT1JTRV9UWVBFUyA9IG5ldyBTZXQ8c3RyaW5nPihbXG4gIFwibWluZWNyYWZ0OmhvcnNlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uX2hvcnNlXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBaT01CSUVfVFlQRVMgPSBbXG4gIFwibWluZWNyYWZ0OnpvbWJpZVwiLFxuICBcIm1pbmVjcmFmdDpodXNrXCIsXG4gIFwibWluZWNyYWZ0OmRyb3duZWRcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV92aWxsYWdlcl92MlwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IExBU1NPX0FMTE9XID0gW1xuICBcIm1pbmVjcmFmdDp6b21iaWVcIixcbiAgXCJtaW5lY3JhZnQ6aHVza1wiLFxuICBcIm1pbmVjcmFmdDpkcm93bmVkXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnNwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpjYXZlX3NwaWRlclwiLFxuICBcIm1pbmVjcmFmdDpwaWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp2aW5kaWNhdG9yXCIsXG4gIFwibWluZWNyYWZ0OndpdGNoXCIsXG4gIFwibWluZWNyYWZ0OnNsaW1lXCIsXG4gIFwibWluZWNyYWZ0Om1hZ21hX2N1YmVcIixcbiAgXCJtaW5lY3JhZnQ6Y293XCIsXG4gIFwibWluZWNyYWZ0OnBpZ1wiLFxuICBcIm1pbmVjcmFmdDpzaGVlcFwiLFxuICBcIm1pbmVjcmFmdDpjaGlja2VuXCIsXG4gIFwibWluZWNyYWZ0OnJhYmJpdFwiLFxuICBcIm1pbmVjcmFmdDp2aWxsYWdlclwiLFxuICBcIm1pbmVjcmFmdDp3b2xmXCIsXG4gIFwibWluZWNyYWZ0OmNhdFwiLFxuICBcIm1pbmVjcmFmdDp0cmFkZXJfbGxhbWFcIixcbl07XG5cbmV4cG9ydCBjb25zdCBIT1NUSUxFX1RZUEVTID0gbmV3IFNldDxzdHJpbmc+KFtcbiAgXCJtaW5lY3JhZnQ6em9tYmllXCIsXG4gIFwibWluZWNyYWZ0Omh1c2tcIixcbiAgXCJtaW5lY3JhZnQ6ZHJvd25lZFwiLFxuICBcIm1pbmVjcmFmdDp6b21iaWVfdmlsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6em9tYmllX3ZpbGxhZ2VyX3YyXCIsXG4gIFwibWluZWNyYWZ0OnNrZWxldG9uXCIsXG4gIFwibWluZWNyYWZ0OnN0cmF5XCIsXG4gIFwibWluZWNyYWZ0OnBpbGxhZ2VyXCIsXG4gIFwibWluZWNyYWZ0OnZpbmRpY2F0b3JcIixcbiAgXCJtaW5lY3JhZnQ6ZXZvY2F0aW9uX2lsbGFnZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y3JlZXBlclwiLFxuICBcIm1pbmVjcmFmdDpzcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6Y2F2ZV9zcGlkZXJcIixcbiAgXCJtaW5lY3JhZnQ6d2l0Y2hcIixcbiAgXCJtaW5lY3JhZnQ6d29sZlwiLFxuXSk7XG5cbmV4cG9ydCBjb25zdCBMQVNTT19ERU5ZID0gbmV3IFNldChbXG4gIFwibWluZWNyYWZ0OndhcmRlblwiLFxuICBcIm1pbmVjcmFmdDppcm9uX2dvbGVtXCIsXG4gIFwibWluZWNyYWZ0OndpdGhlclwiLFxuICBcIm1pbmVjcmFmdDpjcmVlcGVyXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVybWFuXCIsXG4gIFwibWluZWNyYWZ0OmVuZGVyX2RyYWdvblwiLFxuICBcIm1pbmVjcmFmdDpwbGF5ZXJcIixcbiAgXCJtaW5lY3JhZnQ6ZWxkZXJfZ3VhcmRpYW5cIixcbl0pO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZvb2REZWYge1xuICBoZWFsOiBudW1iZXI7XG4gIGJvbmQ6IG51bWJlcjtcbiAgc3RhbWluYT86IG51bWJlcjtcbiAgdGhpcnN0PzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgRk9PRFM6IFJlY29yZDxzdHJpbmcsIEZvb2REZWY+ID0ge1xuICBcIm1pbmVjcmFmdDphcHBsZVwiOiB7IGhlYWw6IDQsIGJvbmQ6IDAuMjUgfSxcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuNSB9LFxuICBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCI6IHsgaGVhbDogNSwgYm9uZDogMC4zNSB9LFxuICBcIm1pbmVjcmFmdDpjYXJyb3RcIjogeyBoZWFsOiAzLCBib25kOiAwLjIgfSxcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogeyBoZWFsOiAyLCBib25kOiAwLjE1IH0sXG4gIFwibWluZWNyYWZ0OnN1Z2FyXCI6IHsgaGVhbDogMSwgYm9uZDogMC4yIH0sXG4gIFwibWluZWNyYWZ0OmJyZWFkXCI6IHsgaGVhbDogNCwgYm9uZDogMC4yNSB9LFxuICBcIm1pbmVjcmFmdDpoYXlfYmxvY2tcIjogeyBoZWFsOiAyMCwgYm9uZDogMC40IH0sXG4gIFwiaHM6b2F0c1wiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuMjUgfSxcbiAgXCJoczpjbG92ZXJcIjogeyBoZWFsOiA0LCBib25kOiAwLjMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogeyBoZWFsOiA1LCBib25kOiAwLjQgfSxcbiAgXCJoczpvYXRfc2hlYWZcIjogeyBoZWFsOiA4LCBib25kOiAwLjUgfSxcbiAgXCJoczpvYXRfbWFzaFwiOiB7IGhlYWw6IDEwLCBib25kOiAwLjcgfSxcbiAgXCJoczpzdWdhcl9jdWJlXCI6IHsgaGVhbDogMywgYm9uZDogMC41IH0sXG4gIC8vIHYxLjcgY3JvcHMgYW5kIGZlZWRzOiByeWUgPSBzYXRpZXR5LCBiYXJsZXkgPSB0cnVzdCwgc3VuZmxvd2VyID0gc3RhbWluYVxuICBcImhzOnJ5ZVwiOiB7IGhlYWw6IDYsIGJvbmQ6IDAuMiB9LFxuICBcImhzOmJhcmxleVwiOiB7IGhlYWw6IDMsIGJvbmQ6IDAuNSB9LFxuICBcImhzOnN1bmZsb3dlclwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMjUsIHN0YW1pbmE6IDMwIH0sXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IHsgaGVhbDogMTIsIGJvbmQ6IDAuOCwgc3RhbWluYTogMjUgfSxcbiAgXCJoczpoZXJiX2J1bmRsZVwiOiB7IGhlYWw6IDIsIGJvbmQ6IDAuMiB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEJSRUVEX0ZPT0Q6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0OmhvcnNlXCI6IFwibWluZWNyYWZ0OmFwcGxlXCIsXG4gIFwibWluZWNyYWZ0OmRvbmtleVwiOiBcIm1pbmVjcmFmdDp3aGVhdFwiLFxuICBcIm1pbmVjcmFmdDptdWxlXCI6IFwibWluZWNyYWZ0OmNhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDpza2VsZXRvbl9ob3JzZVwiOiBcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOiBcIm1pbmVjcmFmdDpyb3R0ZW5fZmxlc2hcIixcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hvZURlZiB7XG4gIG5hbWU6IHN0cmluZztcbiAgYW1wOiBudW1iZXI7XG4gIGR1cmFiaWxpdHk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNIT0VTOiBSZWNvcmQ8c3RyaW5nLCBTaG9lRGVmPiA9IHtcbiAgXCJoczpjb3BwZXJfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAxLCBkdXJhYmlsaXR5OiAyNTAgfSxcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDE2XHUwNDM1XHUwNDNCXHUwNDM1XHUwNDM3XHUwNDNEXHUwNDMwXHUwNDRGXCIsIGFtcDogMSwgZHVyYWJpbGl0eTogNjAwIH0sXG4gIFwiaHM6Z29sZF9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RlwiLCBhbXA6IDIsIGR1cmFiaWxpdHk6IDE4MCB9LFxuICBcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCI6IHsgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0M0NcdTA0MzBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NEZcIiwgYW1wOiAyLCBkdXJhYmlsaXR5OiAxODAwIH0sXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGXCIsIGFtcDogMiwgZHVyYWJpbGl0eTogMzIwMCB9LFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogeyBuYW1lOiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RlwiLCBhbXA6IDEsIGR1cmFiaWxpdHk6IDUwMCB9LFxuICBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiOiB7IG5hbWU6IFwiXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGXCIsIGFtcDogMywgZHVyYWJpbGl0eTogMTQwIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFJBSVRTID0gW1xuICB7IGlkOiBcImJyYXZlXCIsIHJ1OiBcIlx1MDQyMVx1MDQzQ1x1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0VcdUREODFcIiB9LFxuICB7IGlkOiBcInNoeVwiLCBydTogXCJcdTA0MUZcdTA0NDNcdTA0MzNcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVEQzMwXCIgfSxcbiAgeyBpZDogXCJjYWxtXCIsIHJ1OiBcIlx1MDQyMVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0NcdURGM0ZcIiB9LFxuICB7IGlkOiBcImZhc3RcIiwgcnU6IFwiXHUwNDIwXHUwNDM1XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1MjZBMVwiIH0sXG4gIHsgaWQ6IFwic3R1YmJvcm5cIiwgcnU6IFwiXHUwNDIzXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRVx1REVBOFwiIH0sXG4gIHsgaWQ6IFwiZnJpZW5kbHlcIiwgcnU6IFwiXHUwNDE0XHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNEXHUwNDMwXHUwNDRGXCIsIGVtb2ppOiBcIlx1RDgzRFx1REM5QlwiIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgR0FJVF9OQU1FUyA9IFtcIlx1MDQyOFx1MDQzMFx1MDQzM1wiLCBcIlx1MDQyMFx1MDQ0Qlx1MDQ0MVx1MDQ0Q1wiLCBcIlx1MDQxM1x1MDQzMFx1MDQzQlx1MDQzRVx1MDQzRlwiLCBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQ0Q1x1MDQzNVx1MDQ0MFwiXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHRyYWl0T2YoZTogRW50aXR5KTogeyBpZDogc3RyaW5nOyBydTogc3RyaW5nOyBlbW9qaTogc3RyaW5nIH0ge1xuICBjb25zdCBpZCA9IChlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRyYWl0KSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IFwiY2FsbVwiO1xuICByZXR1cm4gVFJBSVRTLmZpbmQoKHQpID0+IHQuaWQgPT09IGlkKSA/PyBUUkFJVFNbMl07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc3NpZ25UcmFpdChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgaWYgKGUuZ2V0RHluYW1pY1Byb3BlcnR5KEsudHJhaXQpICE9PSB1bmRlZmluZWQpIHJldHVybjtcbiAgY29uc3QgdCA9IFRSQUlUU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBUUkFJVFMubGVuZ3RoKV07XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoSy50cmFpdCwgdC5pZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGVudGl0eSBtYXkgbm90IGFsbG93IGR5bmFtaWMgcHJvcGVydGllc1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXROdW0oZTogRW50aXR5LCBrZXk6IHN0cmluZywgZGVmOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCB2ID0gZS5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgcmV0dXJuIHR5cGVvZiB2ID09PSBcIm51bWJlclwiID8gdiA6IGRlZjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldE51bShlOiBFbnRpdHksIGtleTogc3RyaW5nLCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgZS5zZXREeW5hbWljUHJvcGVydHkoa2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0hvcnNlRW50aXR5KGU6IEVudGl0eSk6IGJvb2xlYW4ge1xuICByZXR1cm4gSE9SU0VfVFlQRVMuaGFzKGUudHlwZUlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQmFieShlOiBFbnRpdHkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aXNfYmFieVwiKSAhPT0gdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVGFtZWQoZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIGlmICghaXNIb3JzZUVudGl0eShlKSkgcmV0dXJuIGZhbHNlO1xuICB0cnkge1xuICAgIGlmIChlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppc190YW1lZFwiKSkgcmV0dXJuIHRydWU7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiBlLmdldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkKSA9PT0gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1hcmtUYW1lZChlOiBFbnRpdHkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShLLnRhbWVkLCB0cnVlKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRPZihlOiBFbnRpdHkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5taW4oNSwgZ2V0TnVtKGUsIEsudHJ1c3QsIDApKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBib25kTGV2ZWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguZmxvb3IoYm9uZE9mKGUpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvbmRTdGFycyhsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDUsIGxldmVsKSk7XG4gIHJldHVybiBcIlx1MjYwNVwiLnJlcGVhdChuKSArIFwiXHUyNjA2XCIucmVwZWF0KDUgLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyZWVkTGFiZWwoZTogRW50aXR5KTogc3RyaW5nIHtcbiAgY29uc3QgYiA9IGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpO1xuICBpZiAoYikgcmV0dXJuIGIubmFtZS5ydTtcbiAgc3dpdGNoIChlLnR5cGVJZCkge1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6aG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6ZG9ua2V5XCI6XG4gICAgICByZXR1cm4gXCJcdTA0MUVcdTA0NDFcdTA0NTFcdTA0M0JcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0Om11bGVcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQ1x1MDQ0M1x1MDQzQlwiO1xuICAgIGNhc2UgXCJtaW5lY3JhZnQ6c2tlbGV0b25faG9yc2VcIjpcbiAgICAgIHJldHVybiBcIlx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy1cdTA0NDFcdTA0M0FcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDJcIjtcbiAgICBjYXNlIFwibWluZWNyYWZ0OnpvbWJpZV9ob3JzZVwiOlxuICAgICAgcmV0dXJuIFwiXHUwNDE3XHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4LVx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gXCJcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJlZWREZWYoZTogRW50aXR5KTogQnJlZWQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gYnJlZWRPZkVudGl0eShlLnR5cGVJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlbnRpdHlOYW1lKGU6IEVudGl0eSk6IHN0cmluZyB7XG4gIHJldHVybiBlLm5hbWVUYWcgJiYgZS5uYW1lVGFnLmxlbmd0aCA+IDAgPyBlLm5hbWVUYWcgOiBicmVlZExhYmVsKGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaGVhbHRoT2YoZTogRW50aXR5KTogeyBjdXI6IG51bWJlcjsgbWF4OiBudW1iZXIgfSB7XG4gIHRyeSB7XG4gICAgY29uc3QgaHAgPSBlLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgaWYgKGhwKSByZXR1cm4geyBjdXI6IGhwLmN1cnJlbnRWYWx1ZSwgbWF4OiBocC5lZmZlY3RpdmVNYXggfTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcmV0dXJuIHsgY3VyOiAxLCBtYXg6IDEgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhcih2YWx1ZTogbnVtYmVyLCBtYXg6IG51bWJlciwgd2lkdGggPSAxMCk6IHN0cmluZyB7XG4gIGNvbnN0IG4gPSBNYXRoLm1heCgwLCBNYXRoLm1pbih3aWR0aCwgTWF0aC5yb3VuZCgodmFsdWUgLyBNYXRoLm1heCgxLCBtYXgpKSAqIHdpZHRoKSkpO1xuICByZXR1cm4gXCJcdTAwQTdhXCIgKyBcIlx1MjU4OFwiLnJlcGVhdChuKSArIFwiXHUwMEE3N1wiICsgXCJcdTI1OTFcIi5yZXBlYXQod2lkdGggLSBuKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG93bmVyT2YoZTogRW50aXR5KTogUGxheWVyIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgaWQgPSBlLmdldER5bmFtaWNQcm9wZXJ0eShLLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNSaWRkZW4oZTogRW50aXR5KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmlkZXJzID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgIGlmIChyaWRlcnMgJiYgdHlwZW9mIHJpZGVycy5nZXRSaWRlcnMgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHJpZGVycy5nZXRSaWRlcnMoKS5sZW5ndGggPiAwO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByaWRlck9mKGU6IEVudGl0eSk6IFBsYXllciB8IHVuZGVmaW5lZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICB0cnkge1xuICAgICAgaWYgKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSkge1xuICAgICAgICBjb25zdCByYyA9IGUuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGVhYmxlXCIpIGFzIHVua25vd24gYXMgeyBnZXRSaWRlcnM/OiAoKSA9PiBFbnRpdHlbXSB9IHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAocmMgJiYgdHlwZW9mIHJjLmdldFJpZGVycyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgaWYgKHJjLmdldFJpZGVycygpLnNvbWUoKHIpID0+IHIuaWQgPT09IHAuaWQpKSByZXR1cm4gcDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCb25kRGVmKGU6IEVudGl0eSk6IEJyZWVkIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGJyZWVkT2ZFbnRpdHkoZS50eXBlSWQpID8/IChlLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6aG9yc2VcIiA/IGdldEJyZWVkKFwiYXJhYmlhblwiKSA6IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGVlZEhvcml6b250YWwoZTogRW50aXR5KTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gZS5nZXRWZWxvY2l0eSgpO1xuICAgIHJldHVybiBNYXRoLnNxcnQodi54ICogdi54ICsgdi56ICogdi56KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIDA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBNb2RhbEZvcm1EYXRhIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyLXVpXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5LCBnZXRCcmVlZCB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgb3BlblF1ZXN0TWVudSwgcXVlc3RTdW1tYXJ5LCBxdWVzdEV2ZW50IH0gZnJvbSBcIi4vcXVlc3RzXCI7XG5pbXBvcnQgeyBvcGVuQmFnc01lbnUsIGJhZ3NPZiwgY2xlYXJCYWdzIH0gZnJvbSBcIi4vZXh0cmFzXCI7XG5pbXBvcnQgeyBncmFudCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgZmxpZ2h0U3RhbWluYSB9IGZyb20gXCIuL2ZsaWdodFwiO1xuaW1wb3J0IHsgR09BTF9SVSwgZ29hbE9mLCBpc0NvbGQgfSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuaW1wb3J0ICogYXMgQUkgZnJvbSBcIi4vYWlcIjtcbmltcG9ydCB7XG4gIGJhY2tFbnRyeSxcbiAgYnVpbGRGb3JtLFxuICBidXR0b24sXG4gIGNvbnRhaW5lck9mLFxuICBjb3VudEl0ZW0sXG4gIGRpcmVjdGlvbkFycm93LFxuICBkaXJlY3Rpb25Xb3JkLFxuICBkaXN0VG8sXG4gIGdpdmVJdGVtT3JEcm9wLFxuICBpY29uT2YsXG4gIGl0ZW1SdSxcbiAgdGFrZUl0ZW0sXG59IGZyb20gXCIuL3VpX2tpdFwiO1xuXG4vLyB2MS45IFVJOiBhY3Rpb24gbGlzdHMgaW5zdGVhZCBvZiBoYXJkLWNvZGVkIGluZGljZXMsIGNvbXBhY3QgcGFzc3BvcnQgd2l0aFxuLy8gcHJvZ3Jlc3MgYmFycywgc3BsaXQgdHJhZGVyIGFuZCBmYXJyaWVyIG1lbnVzLCBpbnRlcmFjdGl2ZSBob3JzZSBzY3JvbGwsXG4vLyBzYWZlIGl0ZW0gcmV0dXJuIGFuZCBubyBsb3N0IGl0ZW1zIG9uIHNhbGUuXG5cbmV4cG9ydCB7IGNvdW50SXRlbSwgdGFrZUl0ZW0gfSBmcm9tIFwiLi91aV9raXRcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGdpdmVJdGVtKHA6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBnaXZlSXRlbU9yRHJvcChwLCB0eXBlSWQsIGNvdW50KTtcbn1cblxuY29uc3QgUEFUX0NEID0gMjUwMDA7XG5cbmZ1bmN0aW9uIGJyZWVkUnUoaWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHN0cmluZyB7XG4gIGlmICghaWQpIHJldHVybiBcIj9cIjtcbiAgY29uc3QgYiA9IGdldEJyZWVkKGlkKTtcbiAgcmV0dXJuIGIgPyBiLm5hbWUucnUgOiBpZDtcbn1cblxuZnVuY3Rpb24gcGxheWVyTmFtZShpZDogc3RyaW5nIHwgdW5kZWZpbmVkKTogc3RyaW5nIHtcbiAgaWYgKCFpZCkgcmV0dXJuIFwiXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNBXCI7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHdvcmxkLmdldEFsbFBsYXllcnMoKS5maW5kKChwKSA9PiBwLmlkID09PSBpZCk/Lm5hbWUgPz8gXCJcdTA0MzhcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0FcIjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNBXCI7XG4gIH1cbn1cblxuZnVuY3Rpb24gYWdvKHQ6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IG1pbiA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoKERhdGUubm93KCkgLSB0KSAvIDYwMDAwKSk7XG4gIGlmIChtaW4gPCAxKSByZXR1cm4gXCJcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQ3XHUwNDQyXHUwNDNFXCI7XG4gIGlmIChtaW4gPCA2MCkgcmV0dXJuIGAke21pbn0gXHUwNDNDXHUwNDM4XHUwNDNEIFx1MDQzRFx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzNGA7XG4gIGNvbnN0IGggPSBNYXRoLmZsb29yKG1pbiAvIDYwKTtcbiAgaWYgKGggPCAyNCkgcmV0dXJuIGAke2h9IFx1MDQ0NyBcdTA0M0RcdTA0MzBcdTA0MzdcdTA0MzBcdTA0MzRgO1xuICByZXR1cm4gYCR7TWF0aC5mbG9vcihoIC8gMjQpfSBcdTA0MzRcdTA0M0QgXHUwNDNEXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDM0YDtcbn1cblxuZnVuY3Rpb24gZW1lcmFsZFdvcmQobjogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbSA9IG4gJSAxMDA7XG4gIGlmIChtID49IDExICYmIG0gPD0gMTQpIHJldHVybiBcIlx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMlwiO1xuICBjb25zdCBrID0gbiAlIDEwO1xuICByZXR1cm4gayA9PT0gMSA/IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIgOiBrID49IDIgJiYgayA8PSA0ID8gXCJcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzBcIiA6IFwiXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyXCI7XG59XG5cbmZ1bmN0aW9uIHN0YXR1c09mKGg6IGFueSk6IHN0cmluZyB7XG4gIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgcmV0dXJuIFwiXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIVwiO1xuICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWUpIHJldHVybiBcIlx1MDQzMiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDJcdTA0MzVcIjtcbiAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgaWYgKHJlc3QgPT09IDIpIHJldHVybiBcIlx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MlwiO1xuICBpZiAocmVzdCA9PT0gMSkgcmV0dXJuIFwiXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCI7XG4gIGlmIChpc0NvbGQoaCkpIHJldHVybiBcIlx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRFx1MDQzMFwiO1xuICBjb25zdCBtb2RlID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vZGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKG1vZGUgPT09IFwic3RheVwiKSByZXR1cm4gXCJcdTA0MzZcdTA0MzRcdTA0NTFcdTA0NDJcIjtcbiAgaWYgKG1vZGUgPT09IFwiZm9sbG93XCIpIHJldHVybiBcIlx1MDQzOFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIjtcbiAgaWYgKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIpKSByZXR1cm4gXCJcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDRGXHUwNDM3XHUwNDM4XCI7XG4gIHJldHVybiBHT0FMX1JVW2dvYWxPZihoKV0gPz8gXCJcIjtcbn1cblxuZnVuY3Rpb24gYXJtb3JFbmNoVGV4dChoOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBFTkNIX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAgIHByb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwXCIsXG4gICAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICAgIGZlYXRoZXJfZmFsbGluZzogXCJcdTA0MURcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDFcdTA0M0VcdTA0M0NcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgICBwcm9qZWN0aWxlX3Byb3RlY3Rpb246IFwiXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0MzJcIixcbiAgICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gICAgdGhvcm5zOiBcIlx1MDQyOFx1MDQzOFx1MDQzRlx1MDQ0QlwiLFxuICAgIHVuYnJlYWtpbmc6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIH07XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gXCJcdTA0M0RcdTA0MzVcdTA0NDJcIjtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikgfHwgYXJyLmxlbmd0aCA9PT0gMCkgcmV0dXJuIFwiXHUwNDNEXHUwNDM1XHUwNDQyXCI7XG4gICAgcmV0dXJuIGFyci5tYXAoKGU6IGFueSkgPT4gYCR7RU5DSF9SVVtlLmlkXSA/PyBlLmlkfSAke2UubHZsfWApLmpvaW4oXCIsIFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXHUwNDNEXHUwNDM1XHUwNDQyXCI7XG4gIH1cbn1cblxuLy8gLS0tLSBQYXNzcG9ydCAoaG9yc2UgbWVudSkgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5Ib3JzZU1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBpZiAoIWgpIHJldHVybjtcbiAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICBjb25zdCBib25kID0gUy5ib25kT2YoaCk7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKTtcbiAgY29uc3QgZ2FpdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKTtcbiAgY29uc3Qgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgY29uc3QgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgY29uc3QgYm9vdCA9IFMuZ2V0TnVtKGgsIFMuSy54cCwgMCk7XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IG5hbWVQcm9wID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgY29uc3Qgc2hvd05hbWUgPSBTLmVudGl0eU5hbWUoaCk7XG4gIGNvbnN0IGtsaWNoa2FMaW5lID0gbmFtZVByb3AgJiYgbmFtZVByb3AgIT09IHNob3dOYW1lID8gYFx1MDBBNzdcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzA6XHUwMEE3ZiAke25hbWVQcm9wfWAgOiBcIlwiO1xuICBjb25zdCBkb3duZWQgPSBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKTtcbiAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgY29uc3QgZmx5aW5nID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCkgPT09IHRydWU7XG4gIGNvbnN0IHN0YXRlUnUgPSBmbHlpbmcgPyBcIlx1RDgzRVx1REVCRCBcdTA0MTIgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyXHUwNDM1XCIgOiByZXN0ID09PSAyID8gXCJcdUQ4M0RcdURDQTQgXHUwNDIxXHUwNDNGXHUwNDM4XHUwNDQyXCIgOiByZXN0ID09PSAxID8gXCJcdUQ4M0RcdURFMzQgXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCIgOiBcIlx1MDQxMVx1MDQzRVx1MDQzNFx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzNVx1MDQ0MlwiO1xuICBjb25zdCB3ZXQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksud2V0KSA9PT0gdHJ1ZSA/IFwiXHUwNDNDXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDRGXCIgOiBcIlx1MDQ0MVx1MDQ0M1x1MDQ0NVx1MDQzMFx1MDQ0RlwiO1xuICBjb25zdCBzaWNrID0gaXNDb2xkKGgpO1xuICBjb25zdCByb2xlRGVmID0gQUkucm9sZURlZk9mKEFJLnJvbGVPZihoKSk7XG4gIGNvbnN0IG1vb2REZWYgPSBBSS5NT09EX0RFRlNbQUkubW9vZE9mKGgpXTtcbiAgY29uc3QgZ29hbFJ1ID0gR09BTF9SVVtnb2FsT2YoaCldID8/IFwiXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwXHUwNDM1XHUwNDQyXCI7XG4gIGNvbnN0IGZseUxpbmUgPSBiciAmJiBici5wZXJrID09PSBcImdsaWRlXCIgPyBgXHVEODNFXHVERUJEIFx1MDQyMVx1MDQzOFx1MDQzQlx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NTFcdTA0NDJcdTA0MzA6IFx1MDBBN2Yke2ZsaWdodFN0YW1pbmEoaCl9JSBcdTAwQTc3KFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUyMDE0IFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQ1MVx1MDQ0MiwgXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDM3IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzApYCA6IFwiXCI7XG5cbiAgY29uc3QgYm9keSA9IFtcbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke3Nob3dOYW1lfVx1MDBBN3IgIFx1MDBBNzcke1MuYnJlZWRMYWJlbChoKX0ke2JyICYmIGJyLm15dGhpY2FsID8gXCIgXHUyNzI4XCIgOiBcIlwifWAsXG4gICAga2xpY2hrYUxpbmUsXG4gICAgYCR7dHJhaXQuZW1vaml9ICR7dHJhaXQucnV9ICBcdTAwQTc3fCAgJHtyb2xlRGVmLmVtb2ppfSAke3JvbGVEZWYucnV9ICBcdTAwQTc3fCAgJHttb29kRGVmLmVtb2ppfSAke21vb2REZWYucnV9YCxcbiAgICBcIlwiLFxuICAgIGBcdTI3NjQgXHUwNDE3XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDRDXHUwNDM1ICAgJHtTLmJhcihocC5jdXIsIGhwLm1heCwgMTApfSBcdTAwQTdmJHtNYXRoLmNlaWwoaHAuY3VyKX0vJHtNYXRoLmNlaWwoaHAubWF4KX1gLFxuICAgIGBcdTI2QTEgXHUwNDIxXHUwNDM4XHUwNDNCXHUwNDRCICAgICAgICR7Uy5iYXIoc3QsIDEwMCwgMTApfSBcdTAwQTdmJHtNYXRoLnJvdW5kKHN0KX0lYCxcbiAgICBgXHVEODNEXHVEQ0E3IFx1MDQxNlx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzMCAgICAgICR7Uy5iYXIodGhpcnN0LCAxMDAsIDEwKX0gXHUwMEE3ZiR7TWF0aC5yb3VuZCh0aGlyc3QpfSVgLFxuICAgIGBcdUQ4M0RcdURDOTYgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1ICAgIFx1MDBBN2Yke1MuYm9uZFN0YXJzKGx2bCl9IFx1MDBBNzcoJHtib25kLnRvRml4ZWQoMSl9LzUpYCxcbiAgICBgXHVEODNDXHVERkM2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzQVx1MDQzMCAgIFx1MDBBN2ZcdTA0NDNcdTA0NDAuICR7TWF0aC5mbG9vcihib290IC8gMTApICsgMX0gKCR7TWF0aC5mbG9vcihib290ICUgMTApfS8xMClgLFxuICAgIGBcdUQ4M0NcdURGQUYgXHUwNDIxXHUwNDM1XHUwNDM5XHUwNDQ3XHUwNDMwXHUwNDQxOiBcdTAwQTdmJHtnb2FsUnV9IFx1MDBBNzd8IFx1RDgzRFx1REVDRiBcdTAwQTdmJHtzdGF0ZVJ1fSBcdTAwQTc3fCBcdUQ4M0VcdUREN0UgXHUwMEE3ZiR7c2hvZSA/IHNob2UubmFtZSA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9YCxcbiAgICBgXHVEODNFXHVEREUzIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRjogXHUwMEE3ZiR7TWF0aC5yb3VuZChTLmdldE51bShoLCBTLksudmVsdHJhcCwgMCkpID4gMCA/IFwiXHUwNDNEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDQyXCIgOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwifSBcdTAwQTc3fCBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4OiBcdTAwQTdmJHtiYWdzT2YoaCkubGVuZ3RofS8yNyBcdTAwQTc3fCBcdTA0MjhcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0NEM6IFx1MDBBN2Yke3dldH1gLFxuICAgIHNpY2sgPyBcIlx1MDBBN2NcdUQ4M0VcdUREMjcgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDMwOiBcdTA0M0ZcdTA0NDNcdTA0NDdcdTA0M0VcdTA0M0EgXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDJcdTA0NTFcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5XHUwNDNCXHUwNDNFL1x1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ1MVx1MDQ0MC5cIiA6IFwiXCIsXG4gICAgZG93bmVkID8gXCJcdTAwQTdjXHUyQjUwIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAhIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0MzVcdTA0NTEsIFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMuXCIgOiBcIlwiLFxuICAgIGZseUxpbmUsXG4gIF1cbiAgICAuZmlsdGVyKChsKSA9PiBsLmxlbmd0aCA+IDApXG4gICAgLmpvaW4oXCJcXG5cIik7XG5cbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0RcdURDQ0IgXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiLCBib2R5LCBbXG4gICAgYnV0dG9uKFwiXHVEODNDXHVERkM3IFx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVwiLCAoKSA9PiBvcGVuQ29udHJvbE1lbnUocGxheWVyLCBoKSwgaWNvbk9mKFwiaHM6d2hpcFwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNFXHVEREYwIFx1MDQyMVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzggXHUwNDQzXHUwNDQ1XHUwNDNFXHUwNDM0XCIsICgpID0+IG9wZW5HZWFyTWVudShwbGF5ZXIsIGgpLCBpY29uT2YoXCJoczpzYWRkbGVfcmFjZVwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNFXHVEREUwIFx1MDQxQ1x1MDQzRVx1MDQzN1x1MDQzMyBcdTA0MzggXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXCIsICgpID0+IG9wZW5CcmFpbk1lbnUocGxheWVyLCBoKSwgaWNvbk9mKFwiaHM6aG9yc2Vfc2Nyb2xsXCIpKSxcbiAgICBidXR0b24oXCJcdTI3MEYgXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDXCIsICgpID0+IHJlbmFtZUhvcnNlKHBsYXllciwgaCkpLFxuICAgIGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSxcbiAgXSk7XG59XG5cbmZ1bmN0aW9uIHJlbmFtZUhvcnNlKHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgY3VyID0gKChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyAoaC5uYW1lVGFnIHx8IFMuYnJlZWRMYWJlbChoKSkpLnNsaWNlKDAsIDMyKTtcbiAgY29uc3QgbWYgPSBuZXcgTW9kYWxGb3JtRGF0YSgpXG4gICAgLnRpdGxlKFwiXHUyNzBGIFx1MDQxOFx1MDQzQ1x1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIilcbiAgICAudGV4dEZpZWxkKFwiXHUwNDE4XHUwNDNDXHUwNDRGIChcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0UgXHUyMDE0IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDKVwiLCBcIlx1MDQxRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MDogXHUwNDEyXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQwXCIsIHsgZGVmYXVsdFZhbHVlOiBjdXIgfSlcbiAgICAuc3VibWl0QnV0dG9uKFwiXHUwNDIxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDXCIpO1xuICBsZXQgcHI6IGFueTtcbiAgdHJ5IHtcbiAgICBwciA9IG1mLnNob3cocGxheWVyKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIHByLnRoZW4oKHI6IGFueSkgPT4ge1xuICAgIGlmICghciB8fCByLmNhbmNlbGVkKSByZXR1cm47XG4gICAgY29uc3QgbmFtZSA9IFN0cmluZyhyLmZvcm1WYWx1ZXM/LlswXSA/PyBcIlwiKS50cmltKCkuc2xpY2UoMCwgMzIpO1xuICAgIGlmIChuYW1lLmxlbmd0aCA+IDApIHtcbiAgICAgIHN5c3RlbS5ydW4oKCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lLCBuYW1lKTtcbiAgICAgICAgICBoLm5hbWVUYWcgPSBuYW1lO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdTI3MEYgXHUwNDE4XHUwNDNDXHUwNDRGIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRTogJHtuYW1lfWApO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBvcGVuSG9yc2VNZW51KHBsYXllciwgaCk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiBvcGVuSG9yc2VNZW51KHBsYXllciwgaCkpO1xuICAgIH1cbiAgfSkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbn1cblxuLy8gLS0tLSBDb250cm9sIHN1Ym1lbnUgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gb3BlbkNvbnRyb2xNZW51KHBsYXllcjogYW55LCBoOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuQ29udHJvbE1lbnUocGxheWVyLCBoKTtcbiAgY29uc3QgZ2FpdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLmdhaXQsIDEpKTtcbiAgY29uc3QgbW9kZSA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcImZyZWVcIjtcbiAgY29uc3QgbW9kZVJ1ID0gbW9kZSA9PT0gXCJmb2xsb3dcIiA/IFwiXHUwNDE4XHUwNDM0XHUwNDQyXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRVx1MDQzQ1wiIDogbW9kZSA9PT0gXCJzdGF5XCIgPyBcIlx1MDQxNlx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzdcdTA0MzRcdTA0MzVcdTA0NDFcdTA0NENcIiA6IFwiXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVwiO1xuICBjb25zdCBib25kT2sgPSBTLmJvbmRMZXZlbChoKSA+PSA0O1xuICBjb25zdCByb2xlID0gQUkucm9sZU9mKGgpO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QzogXHUwMEE3ZiR7Uy5lbnRpdHlOYW1lKGgpfVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDEwXHUwNDNCXHUwNDNCXHUwNDRFXHUwNDQwOiBcdTAwQTdmJHtTLkdBSVRfTkFNRVNbZ2FpdF19IFx1MDBBNzd8IFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMDogXHUwMEE3ZiR7bW9kZVJ1fVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHtTLmJvbmRTdGFycyhTLmJvbmRMZXZlbChoKSl9XHUwMEE3Ny4gXHUwNDEyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0NEJcdTA0MzFcdTA0NEIgXHUwNDNDXHUwNDNFXHUwNDM2XHUwNDNEXHUwNDNFIFx1MDQ0MSA0IFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQzN1x1MDQzNC5gO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImhlYWRlclwiLCB0ZXh0OiBcIlx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MFwiIH0pO1xuICBmb3IgKGxldCBnID0gMDsgZyA8IFMuR0FJVF9OQU1FUy5sZW5ndGg7IGcrKykge1xuICAgIGVudHJpZXMucHVzaChcbiAgICAgIGJ1dHRvbihgJHtnID09PSBnYWl0ID8gXCJcdTI3MTMgXCIgOiBcIlwifSR7Uy5HQUlUX05BTUVTW2ddfWAsICgpID0+IHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLmdhaXQsIGcpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM3IFx1MDQxMFx1MDQzQlx1MDQzQlx1MDQ0RVx1MDQ0MDogJHtTLkdBSVRfTkFNRVNbZ119YCk7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9KSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaCh7IGtpbmQ6IFwiZGl2aWRlclwiIH0pO1xuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImhlYWRlclwiLCB0ZXh0OiBcIlx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFwiIH0pO1xuICBjb25zdCBtb2RlczogQXJyYXk8W1wiZm9sbG93XCIgfCBcInN0YXlcIiB8IFwiZnJlZVwiLCBzdHJpbmddPiA9IFtcbiAgICBbXCJmb2xsb3dcIiwgXCJcdTA0MjFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0VcdTA0M0NcIl0sXG4gICAgW1wic3RheVwiLCBcIlx1MDQxNlx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0Q1wiXSxcbiAgICBbXCJmcmVlXCIsIFwiXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQxXHUwNDRDXCJdLFxuICBdO1xuICBmb3IgKGNvbnN0IFtpZCwgcnVdIG9mIG1vZGVzKSB7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKGAke21vZGUgPT09IGlkID8gXCJcdTI3MTMgXCIgOiBcIlwifSR7cnV9YCwgKCkgPT4ge1xuICAgICAgICBTLnNldE1vZGUoaCwgaWQpO1xuICAgICAgICBpZiAoaWQgPT09IFwiZm9sbG93XCIpIEFJLmFkZENvbW1hbmQoaCwgXCJmb2xsb3dcIik7XG4gICAgICAgIGlmIChpZCA9PT0gXCJzdGF5XCIpIEFJLmFkZENvbW1hbmQoaCwgXCJzdGF5XCIpO1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0VcdURERUQgXHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwOiAke3J1fWApO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImRpdmlkZXJcIiB9KTtcbiAgZW50cmllcy5wdXNoKFxuICAgIGJ1dHRvbihcbiAgICAgIGJvbmRPayA/IFwiXHVEODNFXHVERDk4IFx1MDQxMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDRCXHUwNDMxXHUwNDRCXCIgOiBcIlx1RDgzRFx1REQxMiBcdTA0MTJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QiAoXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIFx1MDQzNFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzNSA0KylcIixcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKCFib25kT2spIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REQxMiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IDQgXHUyMDE0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNDUsIHo6IDAgfSk7XG4gICAgICAgICAgaC5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIik7XG4gICAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS42LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICAgICAgZ3JhbnQocGxheWVyLCBcInJlYXJcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICksXG4gICk7XG4gIGlmIChyb2xlID09PSBcImxlYWRlclwiKSB7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKFwiXHVEODNEXHVEQ0UzIFx1MDQyMVx1MDQzRVx1MDQzN1x1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0QgXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0M0EgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDM1XCIsICgpID0+IHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLmxlYWRDbWQsIERhdGUubm93KCkgKyAyMDAwMCk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5yZXN0LCAwKTtcbiAgICAgICAgbGV0IG4gPSAwO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb24uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICAgICAgZm9yIChjb25zdCBvIG9mIGhvcnNlcykge1xuICAgICAgICAgICAgaWYgKG8uaWQgPT09IGguaWQgfHwgIVMuaXNUYW1lZChvKSB8fCBTLmlzUmlkZGVuKG8pIHx8IG8uaGFzVGFnKFwiaHNfZG93bmVkXCIpKSBjb250aW51ZTtcbiAgICAgICAgICAgIG8uc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyLCBoLmlkKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKG8sIFMuSy5yZXN0LCAwKTtcbiAgICAgICAgICAgIG4rKztcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNiwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRTMgXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDFcdTA0M0VcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEICgke259IFx1MDQzQlx1MDQzRVx1MDQ0OC4pIFx1MDQzOCBcdTA0MzJcdTA0MzVcdTA0MzRcdTA0NTFcdTA0NDIgXHUwNDNBIFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzNSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM4XHUwNDNCXHUwNDNBXHUwNDM1LmApO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goYmFja0VudHJ5KCgpID0+IG9wZW5Ib3JzZU1lbnUocGxheWVyLCBoKSkpO1xuICBidWlsZEZvcm0ocGxheWVyLCBgXHVEODNDXHVERkM3IFx1MDQyM1x1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogJHtTLmVudGl0eU5hbWUoaCl9YCwgYm9keSwgZW50cmllcyk7XG59XG5cbi8vIC0tLS0gR2VhciBhbmQgY2FyZSBzdWJtZW51IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG9wZW5HZWFyTWVudShwbGF5ZXI6IGFueSwgaDogYW55KTogdm9pZCB7XG4gIGNvbnN0IGFnYWluID0gKCkgPT4gb3BlbkdlYXJNZW51KHBsYXllciwgaCk7XG4gIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNob2UgPSBzaG9lSWQgPyBTLlNIT0VTW3Nob2VJZF0gOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGJhZ3NOID0gYmFnc09mKGgpLmxlbmd0aDtcbiAgY29uc3QgcGF0TGVmdCA9IE1hdGgubWF4KDAsIFBBVF9DRCAtIChEYXRlLm5vdygpIC0gUy5nZXROdW0oaCwgUy5LLnBhdEF0LCAwKSkpO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QzogXHUwMEE3ZiR7Uy5lbnRpdHlOYW1lKGgpfVxcbmAgK1xuICAgIGBcdTAwQTc3XHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMDogXHUwMEE3ZiR7c2hvZSA/IGAke3Nob2UubmFtZX0gKCR7Uy5nZXROdW0oaCwgUy5LLnNob2VEdXJhLCBzaG9lLmR1cmFiaWxpdHkpfSlgIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIn1cXG5gICtcbiAgICBgXHUwMEE3N1x1RDgzRVx1RERFMyBcdTA0MTJcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0Y6IFx1MDBBN2Yke01hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnZlbHRyYXAsIDApKSA+IDAgPyBcIlx1MDQzRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0MlwiIDogXCJcdTA0M0RcdTA0MzVcdTA0NDJcIn0gXHUwMEE3N3wgXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzODogXHUwMEE3ZiR7YmFnc059LzI3XFxuYCArXG4gICAgYFx1MDBBNzdcdTI3MjggXHUwNDExXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGOiBcdTAwQTdmJHthcm1vckVuY2hUZXh0KGgpfWA7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIGBcdUQ4M0VcdURERjAgXHUwNDIxXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzOCBcdTA0NDNcdTA0NDVcdTA0M0VcdTA0MzQ6ICR7Uy5lbnRpdHlOYW1lKGgpfWAsIGJvZHksIFtcbiAgICBidXR0b24oXG4gICAgICBwYXRMZWZ0ID4gMCA/IGBcdUQ4M0RcdURDOTYgXHUwNDFGXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDRDIChcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgJHtNYXRoLmNlaWwocGF0TGVmdCAvIDEwMDApfSBcdTA0NDEpYCA6IFwiXHVEODNEXHVEQzk2IFx1MDQxRlx1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0Q1wiLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBjb25zdCBsZWZ0ID0gUEFUX0NEIC0gKERhdGUubm93KCkgLSBTLmdldE51bShoLCBTLksucGF0QXQsIDApKTtcbiAgICAgICAgaWYgKGxlZnQgPiAwKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDM1XHUwNDQ5XHUwNDUxIFx1MDQzRVx1MDQ0Mlx1MDQzNFx1MDQ0Qlx1MDQ0NVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0VcdTA0NDIgXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDM4IFx1MjAxNCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgJHtNYXRoLmNlaWwobGVmdCAvIDEwMDApfSBcdTA0NDEuYCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG9sZCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICBTLnNldE51bShoLCBTLksucGF0QXQsIERhdGUubm93KCkpO1xuICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWluKDUsIFMuYm9uZE9mKGgpICsgMC4xNSkpO1xuICAgICAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIpO1xuICAgICAgICBjb25zdCBubCA9IFMuYm9uZExldmVsKGgpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihubCAhPT0gb2xkID8gYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzU6ICR7Uy5ib25kU3RhcnMobmwpfWAgOiBcIlx1RDgzRFx1REM5NiBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzNS5cIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICksXG4gICAgYnV0dG9uKFxuICAgICAgXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIChcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzAgXHUwNDMyIFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzNSlcIixcbiAgICAgICgpID0+IHtcbiAgICAgICAgY29uc3QgaW52ID0gY29udGFpbmVyT2YocGxheWVyKTtcbiAgICAgICAgY29uc3QgaWR4ID0gcGxheWVyLnNlbGVjdGVkU2xvdEluZGV4O1xuICAgICAgICBjb25zdCBoZWxkID0gaW52Py5nZXRJdGVtKGlkeCk7XG4gICAgICAgIGlmICghaGVsZCB8fCAhUy5TSE9FU1toZWxkLnR5cGVJZF0pIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOC5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIC8vIHYxLjk6IHRoZSBvbGQgaG9yc2VzaG9lIGdvZXMgYmFjayB0byB0aGUgcGxheWVyIGluc3RlYWQgb2YgdmFuaXNoaW5nLlxuICAgICAgICBjb25zdCBvbGRTaG9lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKG9sZFNob2UpIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgb2xkU2hvZSwgMSk7XG4gICAgICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgICAgICBoZWxkLmFtb3VudCAtPSAxO1xuICAgICAgICAgIGludi5zZXRJdGVtKGlkeCwgaGVsZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICB9XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lLCBoZWxkLnR5cGVJZCk7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgUy5TSE9FU1toZWxkLnR5cGVJZF0uZHVyYWJpbGl0eSk7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20uYW52aWxfdXNlXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERDdFIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzA6ICR7Uy5TSE9FU1toZWxkLnR5cGVJZF0ubmFtZX0ke29sZFNob2UgPyBcIiAoXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzNVx1MDQzRFx1MDQzMClcIiA6IFwiXCJ9YCk7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICAgaWNvbk9mKFwiaHM6aXJvbl9ob3JzZXNob2VcIiksXG4gICAgKSxcbiAgICBidXR0b24oXG4gICAgICBcIlx1RDgzRFx1REREMSBcdTA0MjFcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzXCIsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG9sZFNob2UgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoIW9sZFNob2UpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REQ3RSBcdTA0MURcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSwgdW5kZWZpbmVkKTtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2VEdXJhLCB1bmRlZmluZWQpO1xuICAgICAgICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIG9sZFNob2UsIDEpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmFudmlsX3VzZVwiKTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0VcdUREN0UgXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQ0MVx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzMCBcdTA0MzggXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDMyXHUwNDQwXHUwNDMwXHUwNDQ5XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQzNS5cIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICksXG4gICAgYnV0dG9uKGBcdUQ4M0NcdURGOTIgXHUwNDIxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4ICgke2JhZ3NOfS8yNylgLCAoKSA9PiBvcGVuQmFnc01lbnUocGxheWVyLCBoLCAoKSA9PiBvcGVuR2Vhck1lbnUocGxheWVyLCBoKSksIGljb25PZihcImhzOnNhZGRsZV9wYWNrXCIpKSxcbiAgICBiYWNrRW50cnkoKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIGgpKSxcbiAgXSk7XG59XG5cbi8vIC0tLS0gQnJhaW4gYW5kIGhlcmQgc3VibWVudSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG1lbW9yeUxpbmVzKGg6IGFueSk6IHN0cmluZ1tdIHtcbiAgY29uc3QgbWVtID0gQUkubWVtT2YoaCk7XG4gIGlmIChtZW0ubGVuZ3RoID09PSAwKSByZXR1cm4gW1wiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0M0RcdTA0MzhcdTA0NDdcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQ1x1MDQzRFx1MDQzOFx1MDQ0Mi5cIl07XG4gIHJldHVybiBtZW0uc2xpY2UoLTgpLm1hcCgoZSkgPT4gYFx1MDBBNzdcdTIwMjIgXHUwMEE3ZiR7cGxheWVyTmFtZShlLnApfSBcdTAwQTc3JHtBSS5NRU1fUlVbZS5rXSA/PyBlLmt9IFx1MDBBNzgoJHthZ28oZS50KX0pYCk7XG59XG5cbmZ1bmN0aW9uIG9wZW5CcmFpbk1lbnUocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCBhZ2FpbiA9ICgpID0+IG9wZW5CcmFpbk1lbnUocGxheWVyLCBoKTtcbiAgY29uc3QgY3VyID0gQUkucm9sZU9mKGgpO1xuICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKTtcbiAgY29uc3QgbW9vZERlZiA9IEFJLk1PT0RfREVGU1tBSS5tb29kT2YoaCldO1xuICBjb25zdCBjbWRzID0gQUkuY29tbWFuZHNPZihoKTtcbiAgY29uc3QgcGFyZW50cyA9IChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGFyZW50cykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlx1MjAxNFwiO1xuICBjb25zdCBib290ID0gUy5nZXROdW0oaCwgUy5LLnhwLCAwKTtcbiAgY29uc3QgbWVtID0gbWVtb3J5TGluZXMoaCkuam9pbihcIlxcblwiKTtcbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEM6IFx1MDBBN2Yke1MuZW50aXR5TmFtZShoKX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQyNVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzNVx1MDQ0MDogXHUwMEE3ZiR7dHJhaXQuZW1vaml9ICR7dHJhaXQucnV9IFx1MDBBNzd8IFx1MDQxRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogXHUwMEE3ZiR7bW9vZERlZi5lbW9qaX0gJHttb29kRGVmLnJ1fVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDFBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDRCOiBcdTAwQTdmJHtjbWRzLmxlbmd0aCA+IDAgPyBjbWRzLm1hcCgoYykgPT4gQUkuQ01EX1JVW2NdID8/IGMpLmpvaW4oXCIsIFwiKSA6IFwiXHUwNDNEXHUwNDM1XHUwNDQyXCJ9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MUZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDdcdTA0M0FcdTA0MzA6IFx1MDBBN2ZcdTA0NDNcdTA0NDAuICR7TWF0aC5mbG9vcihib290IC8gMTApICsgMX0gKCR7TWF0aC5mbG9vcihib290ICUgMTApfS8xMCkgXHUwMEE3N3wgXHUwNDIwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM4OiBcdTAwQTdmJHtwYXJlbnRzfVxcblxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDRDIChcdTAwQTdlJHtBSS5tZW1PZihoKS5sZW5ndGh9LzhcdTAwQTc3KTpcXG4ke21lbX1gO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImhlYWRlclwiLCB0ZXh0OiBcIlx1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QyBcdTA0MzIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDM1XCIgfSk7XG4gIGZvciAoY29uc3QgZCBvZiBBSS5ST0xFX0RFRlMpIHtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYCR7ZC5lbW9qaX0gJHtkLnJ1fSR7ZC5pZCA9PT0gY3VyID8gXCIgXHUyNzEzXCIgOiBcIlwifSBcdTIwMTQgJHtkLmRlc2N9YCwgKCkgPT4ge1xuICAgICAgICBBSS5zZXRSb2xlKGgsIGQuaWQpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERjk2IFx1MDQyMFx1MDQzRVx1MDQzQlx1MDQ0QzogJHtkLmVtb2ppfSAke2QucnV9YCk7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9KSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaChiYWNrRW50cnkoKCkgPT4gb3BlbkhvcnNlTWVudShwbGF5ZXIsIGgpKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIGBcdUQ4M0VcdURERTAgXHUwNDFDXHUwNDNFXHUwNDM3XHUwNDMzIFx1MDQzOCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0Q6ICR7Uy5lbnRpdHlOYW1lKGgpfWAsIGJvZHksIGVudHJpZXMpO1xufVxuXG4vLyAtLS0tIE1hcmtldCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgUHJpY2VMaW5lVmlldyB7XG4gIHJ1OiBzdHJpbmc7XG4gIHY6IG51bWJlcjtcbiAgbm90ZT86IHN0cmluZztcbn1cblxuaW50ZXJmYWNlIFZhbHVhYmxlIHtcbiAgaWQ6IHN0cmluZztcbiAgbjogbnVtYmVyO1xufVxuXG5mdW5jdGlvbiBob3JzZVZhbHVhYmxlcyhoOiBhbnkpOiB7IGl0ZW1zOiBWYWx1YWJsZVtdOyBub3Rlczogc3RyaW5nW107IHRha2U6ICgpID0+IHZvaWQgfSB7XG4gIGNvbnN0IGl0ZW1zOiBWYWx1YWJsZVtdID0gW107XG4gIGNvbnN0IG5vdGVzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgYzogYW55O1xuICB0cnkge1xuICAgIGMgPSAoaC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpIGFzIGFueSk/LmNvbnRhaW5lcjtcbiAgfSBjYXRjaCB7XG4gICAgYyA9IHVuZGVmaW5lZDtcbiAgfVxuICBpZiAoYykge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplOyBpKyspIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgICBpZiAoaXQpIGl0ZW1zLnB1c2goeyBpZDogaXQudHlwZUlkLCBuOiBpdC5hbW91bnQgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG4gIGNvbnN0IHNob2UgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoc2hvZSkgaXRlbXMucHVzaCh7IGlkOiBzaG9lLCBuOiAxIH0pO1xuICBjb25zdCB2dCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnZlbHRyYXAsIDApKTtcbiAgaWYgKHZ0ID4gMCAmJiB2dCA8PSBTLlZFTFRSQVBTLmxlbmd0aCkgaXRlbXMucHVzaCh7IGlkOiBgaHM6dmVsdHJhcF8ke1MuVkVMVFJBUFNbdnQgLSAxXX1gLCBuOiAxIH0pO1xuICAvLyB2MS45LjE6IGJhZyBpdGVtcyBhcmUgcmVhbCByZXR1cm5lZCBzdGFja3MsIG5vdCBhIG5vdGUgKG5vIGl0ZW0gbG9zcyBvbiBzYWxlKS5cbiAgZm9yIChjb25zdCBiIG9mIGJhZ3NPZihoKSkgaXRlbXMucHVzaCh7IGlkOiBiLmlkLCBuOiBiLm4gfSk7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmIChyYXcgJiYgcmF3ICE9PSBcIltdXCIgJiYgcmF3ICE9PSBcIlwiKSBub3Rlcy5wdXNoKFwiXHUwNDQ3XHUwNDMwXHUwNDQwXHUwNDRCIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOFwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgY29uc3QgdGFrZSA9ICgpID0+IHtcbiAgICBpZiAoYykge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGlmIChjLmdldEl0ZW0oaSkpIGMuc2V0SXRlbShpLCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UsIHVuZGVmaW5lZCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZUR1cmEsIHVuZGVmaW5lZCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudmVsdHJhcCwgdW5kZWZpbmVkKTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gsIHVuZGVmaW5lZCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgY2xlYXJCYWdzKGgpO1xuICB9O1xuICByZXR1cm4geyBpdGVtcywgbm90ZXMsIHRha2UgfTtcbn1cblxuZnVuY3Rpb24gYnJlYWtkb3duTGluZXMobGluZXM6IFByaWNlTGluZVZpZXdbXSk6IHN0cmluZyB7XG4gIHJldHVybiBsaW5lc1xuICAgIC5tYXAoKGwpID0+IGAke2wudiA+IDAgPyBcIlx1MDBBN2ErXCIgOiBsLnYgPCAwID8gXCJcdTAwQTdjXCIgOiBcIlx1MDBBNzdcIn0ke2wudn0gXHUwMEE3Zlx1MjAxNCAke2wucnV9JHtsLm5vdGUgPyBgIFx1MDBBN2EoJHtsLm5vdGV9KWAgOiBcIlwifWApXG4gICAgLmpvaW4oXCJcXG5cIik7XG59XG5cbmZ1bmN0aW9uIHNob3dEZWFsKHBsYXllcjogYW55LCBoOiBhbnksIG1vZGU6IFwiYnV5XCIgfCBcInNlbGxcIiwgYmFjazogKCkgPT4gdm9pZCk6IHZvaWQge1xuICBjb25zdCBwYiA9IEFJLnByaWNlQnJlYWtkb3duKGgpO1xuICBjb25zdCB0aXRsZSA9IG1vZGUgPT09IFwiYnV5XCIgPyBgXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QzogJHtTLmVudGl0eU5hbWUoaCl9YCA6IGBcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDOiAke1MuZW50aXR5TmFtZShoKX1gO1xuICBsZXQgZXh0cmEgPSBcIlwiO1xuICBpZiAobW9kZSA9PT0gXCJzZWxsXCIpIHtcbiAgICBjb25zdCB2YWwgPSBob3JzZVZhbHVhYmxlcyhoKTtcbiAgICBpZiAodmFsLml0ZW1zLmxlbmd0aCA+IDApIHtcbiAgICAgIGV4dHJhID1cbiAgICAgICAgYFxcblx1MDBBN2VcdTI2QTAgXHUwNDIxIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0MzFcdTA0NDNcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDQxXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzJcdTA0M0VcdTA0MzdcdTA0MzJcdTA0NDBcdTA0MzBcdTA0NDlcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDM1Olx1MDBBN2YgYCArXG4gICAgICAgIHZhbC5pdGVtcy5tYXAoKGkpID0+IGAke2l0ZW1SdShpLmlkKX0ke2kubiA+IDEgPyBgIHgke2kubn1gIDogXCJcIn1gKS5qb2luKFwiLCBcIikgK1xuICAgICAgICBcIlxcblwiICtcbiAgICAgICAgKHZhbC5ub3Rlcy5sZW5ndGggPiAwID8gYFx1MDBBNzcoXHUwNDQxXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDRGXHUwNDQyXHUwNDQxXHUwNDRGOiAke3ZhbC5ub3Rlcy5qb2luKFwiLCBcIil9KVxcbmAgOiBcIlwiKSArXG4gICAgICAgIFwiXHUwMEE3N1x1MDQxNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0MzhcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNELCBcdTA0M0JcdTA0MzhcdTA0NDhcdTA0M0RcdTA0MzVcdTA0MzUgXHUwNDQzXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCI7XG4gICAgfSBlbHNlIHtcbiAgICAgIGV4dHJhID0gXCJcXG5cdTAwQTc3XHUwNDIxIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDdcdTA0MzVcdTA0MzNcdTA0M0UgXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDNDXHUwNDMwXHUwNDQyXHUwNDRDLlwiO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBleHRyYSA9IFwiXFxuXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDIgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzLCBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDIsIFx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzOSwgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDQzLCBcdTA0MzJcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0YsIFx1MDQzQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDNGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDRDLlwiO1xuICB9XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDFGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwOiBcdTAwQTdmJHtTLmJyZWVkTGFiZWwoaCl9XFxuXHUwMEE3N1x1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQ0XHUwNDMwXHUwNDNBXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDMwXHUwNDNDOlxcbiR7YnJlYWtkb3duTGluZXMocGIubGluZXMpfVxcblx1MDBBNzdcdTA0MThcdTA0NDJcdTA0M0VcdTA0MzNcdTA0M0U6IFx1MDBBN2Eke3BiLnRvdGFsfSAke2VtZXJhbGRXb3JkKHBiLnRvdGFsKX1cXG5gICtcbiAgICAobW9kZSA9PT0gXCJidXlcIiA/IFwiXHUwMEE3N1x1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDM1XHUwNDM5IFx1MDQzOCBcdTA0MzFcdTA0NDNcdTA0MzRcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDNCXHUwNDQzXHUwNDQ4XHUwNDMwXHUwNDQyXHUwNDRDXHUwNDQxXHUwNDRGLlwiIDogXCJcdTAwQTc3XHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQ0M1x1MDQzOVx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0M0RcdTA0MzBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAuIFx1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQ0QiBcdTA0MzFcdTA0NDNcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDMyXHUwNDRCXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDRCIFx1MDQ0MVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0My5cIikgK1xuICAgIGV4dHJhO1xuICBidWlsZEZvcm0ocGxheWVyLCB0aXRsZSwgYm9keSwgW1xuICAgIGJ1dHRvbihcbiAgICAgIG1vZGUgPT09IFwiYnV5XCIgPyBgXHUyNzA1IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MzdcdTA0MzAgJHtwYi50b3RhbH0gJHtlbWVyYWxkV29yZChwYi50b3RhbCl9YCA6IGBcdTI3MDUgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzMCAke3BiLnRvdGFsfSAke2VtZXJhbGRXb3JkKHBiLnRvdGFsKX1gLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBjb25zdCBwcmljZSA9IEFJLnByaWNlQnJlYWtkb3duKGgpLnRvdGFsO1xuICAgICAgICBjb25zdCBuYW1lID0gUy5lbnRpdHlOYW1lKGgpO1xuICAgICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgICBpZiAobW9kZSA9PT0gXCJzZWxsXCIpIHtcbiAgICAgICAgICBjb25zdCB2YWwgPSBob3JzZVZhbHVhYmxlcyhoKTtcbiAgICAgICAgICB2YWwudGFrZSgpO1xuICAgICAgICAgIGZvciAoY29uc3QgaXQgb2YgdmFsLml0ZW1zKSBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIGl0LmlkLCBpdC5uKTtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5yZW1vdmUoKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgcHJpY2UpO1xuICAgICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ub3JiXCIpO1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTAwQUIke25hbWV9XHUwMEJCIFx1MDQzN1x1MDQzMCAke3ByaWNlfSAke2VtZXJhbGRXb3JkKHByaWNlKX0uIFx1MDQxMlx1MDQzNVx1MDQ0OVx1MDQzOCBcdTA0MzJcdTA0M0VcdTA0MzdcdTA0MzJcdTA0NDBcdTA0MzBcdTA0NDlcdTA0MzVcdTA0M0RcdTA0NEIuYCk7XG4gICAgICAgICAgcXVlc3RFdmVudChwbGF5ZXIsIFwic2VsbF9icmVlZFwiLCBiciA/IGJyLmlkIDogXCJcIik7XG4gICAgICAgICAgZ3JhbnQocGxheWVyLCBcInRyYWRlclwiKTtcbiAgICAgICAgICBiYWNrKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaWYgKGNvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIikgPCBwcmljZSkge1xuICAgICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgcHJpY2UpKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyB2MS45OiB0aGUgc2FtZSBlbnRpdHkgYmVjb21lcyB0aGUgcGxheWVyJ3MgaG9yc2UsIG5vdGhpbmcgaXMgbG9zdC5cbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC50cmlnZ2VyRXZlbnQoXCJoczpvbl90YW1lXCIpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2xlYWRcIik7XG4gICAgICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2hlcmRcIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRyYWRlciwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBTLm1hcmtUYW1lZChoKTtcbiAgICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lciwgcGxheWVyLmlkKTtcbiAgICAgICAgICBTLnNldE51bShoLCBTLksudHJ1c3QsIE1hdGgubWF4KDEsIFMuYm9uZE9mKGgpKSk7XG4gICAgICAgICAgQUkuc2V0TW9vZChoLCBcImNhbG1cIik7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7XG4gICAgICAgICAgICAgIHg6IGgubG9jYXRpb24ueCxcbiAgICAgICAgICAgICAgeTogaC5sb2NhdGlvbi55ICsgMS40LFxuICAgICAgICAgICAgICB6OiBoLmxvY2F0aW9uLnosXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIik7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUFcdTA0NDNcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDBBQiR7bmFtZX1cdTAwQkIgXHUwNDM3XHUwNDMwICR7cHJpY2V9ICR7ZW1lcmFsZFdvcmQocHJpY2UpfSFgKTtcbiAgICAgICAgICBiYWNrKCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBpY29uT2YoXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSxcbiAgICApLFxuICAgIGJhY2tFbnRyeShiYWNrKSxcbiAgXSk7XG59XG5cbmZ1bmN0aW9uIHRyYWRlckxvdHMocGxheWVyOiBhbnkpOiBhbnlbXSB7XG4gIHRyeSB7XG4gICAgY29uc3QgdHJhZGVyID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiwgdHlwZTogXCJoczp0cmFkZXJcIiB9KVswXTtcbiAgICBpZiAoIXRyYWRlcikgcmV0dXJuIFtdO1xuICAgIHJldHVybiBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogdHJhZGVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjAsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyKSA9PT0gdHJhZGVyLmlkICYmICFoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSlcbiAgICAgIC5zbGljZSgwLCA0KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIG9wZW5TZWxsTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICB0cnkge1xuICAgIGhvcnNlcyA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAxMiwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pXG4gICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikgJiYgaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRyYWRlcikgPT09IHVuZGVmaW5lZCk7XG4gIH0gY2F0Y2gge1xuICAgIGhvcnNlcyA9IFtdO1xuICB9XG4gIGNvbnN0IGJhY2sgPSAoKSA9PiBvcGVuVHJhZGVyTWVudShwbGF5ZXIpO1xuICBpZiAoaG9yc2VzLmxlbmd0aCA9PT0gMCkge1xuICAgIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQ0IwIFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIiwgXCJcdTAwQTc3XHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzZcdTA0MzguXCIsIFtiYWNrRW50cnkoYmFjayldKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgbGlzdCA9IGhvcnNlcy5zbGljZSgwLCAxMik7XG4gIGNvbnN0IGJvZHkgPVxuICAgIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXFxuXCIgK1xuICAgIFwiXHUwMEE3N1x1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMDogXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwICsgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDNBXHUwNDMwICsgXHUwNDM0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1ICsgXHUwNDQ1XHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM1XHUwNDQwICsgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1ICsgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDRCICsgXHUwNDMxXHUwNDNFXHUwNDNEXHUwNDQzXHUwNDQxIFx1MDQzN1x1MDQzMCBcdTA0NDNcdTA0NDVcdTA0M0VcdTA0MzZcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLlxcblwiICtcbiAgICBcIlx1MDBBNzdcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzQgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM2XHUwNDM1XHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzQyBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0NTFcdTA0NDIgXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQ1MVx1MDQzQyBcdTA0MzJcdTA0MzVcdTA0NDlcdTA0MzggXHUwNDQxIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIjtcbiAgY29uc3QgZW50cmllczogYW55W10gPSBbXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgaCA9IGxpc3RbaV07XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKFxuICAgICAgICBgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSAoJHtTLmJyZWVkTGFiZWwoaCl9KSBcdTIwMTQgJHtBSS5wcmljZUJyZWFrZG93bihoKS50b3RhbH0gJHtlbWVyYWxkV29yZChBSS5wcmljZUJyZWFrZG93bihoKS50b3RhbCl9YCxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHJlYWwgPSBwbGF5ZXIuZGltZW5zaW9uXG4gICAgICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTIsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5pZCA9PT0gaC5pZCk7XG4gICAgICAgICAgaWYgKCFyZWFsKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REMzNCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQzRFx1MDQzNSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MuXCIpO1xuICAgICAgICAgICAgb3BlblNlbGxNZW51KHBsYXllcik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIHNob3dEZWFsKHBsYXllciwgcmVhbCwgXCJzZWxsXCIsICgpID0+IG9wZW5TZWxsTWVudShwbGF5ZXIpKTtcbiAgICAgICAgfSxcbiAgICAgICAgaWNvbk9mKFwibWluZWNyYWZ0OmVtZXJhbGRcIiksXG4gICAgICApLFxuICAgICk7XG4gIH1cbiAgZW50cmllcy5wdXNoKGJhY2tFbnRyeShiYWNrKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQ0IwIFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIiwgYm9keSwgZW50cmllcyk7XG59XG5cbi8vIHYxLjk6IG1hcmtldCBwcmljZXMgc3RpbGwgY2hhbmdlIGV2ZXJ5IE1pbmVjcmFmdCBkYXkuXG5mdW5jdGlvbiBkYXlQcmljZShkYXk6IG51bWJlciwgaW5kZXg6IG51bWJlciwgYmFzZTogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgaCA9IE1hdGguYWJzKE1hdGguc2luKGRheSAqIDEyLjk4OTggKyBpbmRleCAqIDc4LjIzMykgKiA0Mzc1OC41NDUzKSAlIDE7XG4gIGNvbnN0IG11bHQgPSBbMC43NSwgMC44LCAxLCAxLjE1LCAxLjI1XVtNYXRoLmZsb29yKGggKiA1KV07XG4gIHJldHVybiBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKGJhc2UgKiBtdWx0KSk7XG59XG5cbmNvbnN0IFRSQURFUl9CUkVFRFMgPSBbXG4gIFwiYXJhYmlhblwiLCBcImFraGFsX3Rla2VcIiwgXCJmcmllc2lhblwiLCBcInNoaXJlXCIsIFwiY2x5ZGVzZGFsZVwiLFxuICBcIm11c3RhbmdcIiwgXCJhcHBhbG9vc2FcIiwgXCJhbmRhbHVzaWFuXCIsIFwiaWNlbGFuZGljXCIsIFwiaGFmbGluZ2VyXCIsXG5dO1xuXG5jb25zdCBUUkFERVJfR09PRFM6IEFycmF5PHsgaWQ6IHN0cmluZzsgYmFzZTogbnVtYmVyOyBjb3VudDogbnVtYmVyOyBsYWJlbDogc3RyaW5nIH0+ID0gW1xuICB7IGlkOiBcImhzOm9hdHNcIiwgYmFzZTogMSwgY291bnQ6IDQsIGxhYmVsOiBcIlx1MDQxRVx1MDQzMlx1MDQ1MVx1MDQ0MSB4NFwiIH0sXG4gIHsgaWQ6IFwiaHM6Y2xvdmVyXCIsIGJhc2U6IDEsIGNvdW50OiAyLCBsYWJlbDogXCJcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDAgeDJcIiB9LFxuICB7IGlkOiBcImhzOnN3ZWV0X2NhcnJvdFwiLCBiYXNlOiAyLCBjb3VudDogMiwgbGFiZWw6IFwiXHUwNDIxXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QyB4MlwiIH0sXG4gIHsgaWQ6IFwiaHM6b2F0X21hc2hcIiwgYmFzZTogMywgY291bnQ6IDEsIGxhYmVsOiBcIlx1MDQxRVx1MDQzMlx1MDQ0MVx1MDQ0Rlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzBcIiB9LFxuICB7IGlkOiBcImhzOnJ5ZV9zZWVkc1wiLCBiYXNlOiAxLCBjb3VudDogNCwgbGFiZWw6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNlx1MDQzOCB4NFwiIH0sXG4gIHsgaWQ6IFwiaHM6YmFybGV5X3NlZWRzXCIsIGJhc2U6IDEsIGNvdW50OiA0LCBsYWJlbDogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDRGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGIHg0XCIgfSxcbiAgeyBpZDogXCJoczpzdW5mbG93ZXJfc2VlZHNcIiwgYmFzZTogMiwgY291bnQ6IDIsIGxhYmVsOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0NDFcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NDNcdTA0NDVcdTA0MzAgeDJcIiB9LFxuICB7IGlkOiBcImhzOnJ5ZVwiLCBiYXNlOiAxLCBjb3VudDogNCwgbGFiZWw6IFwiXHUwNDIwXHUwNDNFXHUwNDM2XHUwNDRDIHg0XCIgfSxcbiAgeyBpZDogXCJoczpiYXJsZXlcIiwgYmFzZTogMSwgY291bnQ6IDQsIGxhYmVsOiBcIlx1MDQyRlx1MDQ0N1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0QyB4NFwiIH0sXG5dO1xuXG4vLyBGaW5kcyBhIGZyZWUgc3BvdCBuZXh0IHRvIHRoZSBwbGF5ZXIgc28gYSBzdW1tb25lZCBob3JzZSBuZXZlciBzcGF3bnMgaW4gYSB3YWxsLlxuZnVuY3Rpb24gc2FmZVNwb3QoZGltOiBhbnksIGxvYzogYW55KTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQge1xuICBjb25zdCBvZmZzZXRzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICBbMiwgMF0sIFswLCAyXSwgWy0yLCAwXSwgWzAsIC0yXSwgWzIsIDJdLCBbLTIsIDJdLCBbMiwgLTJdLCBbLTIsIC0yXSwgWzEsIDBdLCBbMCwgMV0sIFstMSwgMF0sIFswLCAtMV0sXG4gIF07XG4gIGNvbnN0IGJ5ID0gTWF0aC5mbG9vcihsb2MueSk7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2Ygb2Zmc2V0cykge1xuICAgIGNvbnN0IGJ4ID0gTWF0aC5mbG9vcihsb2MueCArIGR4KTtcbiAgICBjb25zdCBieiA9IE1hdGguZmxvb3IobG9jLnogKyBkeik7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA+PSAtMzsgZHktLSkge1xuICAgICAgY29uc3QgeSA9IGJ5ICsgZHk7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBiMSA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4LCB5LCB6OiBieiB9KTtcbiAgICAgICAgY29uc3QgYjIgPSBkaW0uZ2V0QmxvY2soeyB4OiBieCwgeTogeSArIDEsIHo6IGJ6IH0pO1xuICAgICAgICBjb25zdCBiZWxvdyA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4LCB5OiB5IC0gMSwgejogYnogfSk7XG4gICAgICAgIGlmICghYjEgfHwgIWIyIHx8ICFiZWxvdykgY29udGludWU7XG4gICAgICAgIGlmIChiMS5pc1NvbGlkIHx8IGIyLmlzU29saWQgfHwgIWJlbG93LmlzU29saWQpIGNvbnRpbnVlO1xuICAgICAgICBpZiAoYjEudHlwZUlkID09PSBcIm1pbmVjcmFmdDp3YXRlclwiIHx8IGIxLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bGF2YVwiIHx8IGIyLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6bGF2YVwiKSBjb250aW51ZTtcbiAgICAgICAgcmV0dXJuIHsgeDogYnggKyAwLjUsIHksIHo6IGJ6ICsgMC41IH07XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gY2h1bmsgbWF5IG5vdCBiZSBsb2FkZWRcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gZGF5QW5kSW5kZXgoKTogbnVtYmVyIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gd29ybGQuZ2V0RGF5KCk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAwO1xuICB9XG59XG5cbmZ1bmN0aW9uIG9wZW5UcmFkZXJCcmVlZHMocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgZGF5ID0gZGF5QW5kSW5kZXgoKTtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuVHJhZGVyQnJlZWRzKHBsYXllcik7XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2Eke2NvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIil9XFxuYCArXG4gICAgXCJcdTAwQTc3XHUwNDFCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDMyIFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVx1MDQzQyBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzUuIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDM1IFx1MDQ0M1x1MDQ0Mlx1MDQ0MFx1MDQzRS5cIjtcbiAgY29uc3QgZW50cmllczogYW55W10gPSBbXTtcbiAgVFJBREVSX0JSRUVEUy5mb3JFYWNoKChpZCwgaSkgPT4ge1xuICAgIGNvbnN0IGNvc3QgPSBkYXlQcmljZShkYXksIGksIDEyKTtcbiAgICBjb25zdCBhcnJvdyA9IGNvc3QgPCAxMiA/IFwiXHVEODNEXHVEQ0M5XCIgOiBjb3N0ID4gMTIgPyBcIlx1RDgzRFx1RENDOFwiIDogXCJcIjtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYFx1RDgzRFx1REMzNCAke2JyZWVkUnUoaWQpfSBcdTIwMTQgJHtjb3N0fSAke2VtZXJhbGRXb3JkKGNvc3QpfSAke2Fycm93fWAudHJpbSgpLCAoKSA9PiB7XG4gICAgICAgIGlmIChjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpIDwgY29zdCkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHNwb3QgPSBzYWZlU3BvdChwbGF5ZXIuZGltZW5zaW9uLCBwbGF5ZXIubG9jYXRpb24pO1xuICAgICAgICBpZiAoIXNwb3QpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REMzNCBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmICghdGFrZUl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIGNvc3QpKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBlID0gcGxheWVyLmRpbWVuc2lvbi5zcGF3bkVudGl0eShgaHM6JHtpZH1gLCBzcG90KTtcbiAgICAgICAgICBTLmFzc2lnblRyYWl0KGUpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REMzNCBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke2JyZWVkUnUoaWQpfVx1MDBCQiFgKTtcbiAgICAgICAgYWdhaW4oKTtcbiAgICAgIH0pLFxuICAgICk7XG4gIH0pO1xuICBlbnRyaWVzLnB1c2goYmFja0VudHJ5KCgpID0+IG9wZW5UcmFkZXJNZW51KHBsYXllcikpKTtcbiAgYnVpbGRGb3JtKHBsYXllciwgXCJcdUQ4M0VcdURENUEgXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0M1wiLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuZnVuY3Rpb24gb3BlblRyYWRlckdvb2RzKHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRheSA9IGRheUFuZEluZGV4KCk7XG4gIGNvbnN0IGFnYWluID0gKCkgPT4gb3BlblRyYWRlckdvb2RzKHBsYXllcik7XG4gIGNvbnN0IGJvZHkgPSBgXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhJHtjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpfVxcblx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAgXHUwNDM4IFx1MDQ0MVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMC4gXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzUgXHUwNDQzXHUwNDQyXHUwNDQwXHUwNDNFLmA7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIFRSQURFUl9HT09EUy5mb3JFYWNoKChvLCBpKSA9PiB7XG4gICAgY29uc3QgY29zdCA9IGRheVByaWNlKGRheSwgaSArIDEwLCBvLmJhc2UpO1xuICAgIGNvbnN0IGFycm93ID0gY29zdCA8IG8uYmFzZSA/IFwiXHVEODNEXHVEQ0M5XCIgOiBjb3N0ID4gby5iYXNlID8gXCJcdUQ4M0RcdURDQzhcIiA6IFwiXCI7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKGAke28ubGFiZWx9IFx1MjAxNCAke2Nvc3R9ICR7ZW1lcmFsZFdvcmQoY29zdCl9ICR7YXJyb3d9YC50cmltKCksICgpID0+IHtcbiAgICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIiwgY29zdCkpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzIuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIG8uaWQsIG8uY291bnQpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgYWdhaW4oKTtcbiAgICAgIH0sIGljb25PZihvLmlkKSksXG4gICAgKTtcbiAgfSk7XG4gIGVudHJpZXMucHVzaChiYWNrRW50cnkoKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSkpO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzQ1x1REYzRSBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAgXHUwNDM4IFx1MDQ0MVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMFwiLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuZnVuY3Rpb24gb3BlblRyYWRlckxvdHMocGxheWVyOiBhbnkpOiB2b2lkIHtcbiAgY29uc3QgbG90cyA9IHRyYWRlckxvdHMocGxheWVyKTtcbiAgY29uc3QgYmFjayA9ICgpID0+IG9wZW5UcmFkZXJNZW51KHBsYXllcik7XG4gIGlmIChsb3RzLmxlbmd0aCA9PT0gMCkge1xuICAgIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0NDEgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDMwXCIsIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0NDFcdTA0MzVcdTA0MzlcdTA0NDdcdTA0MzBcdTA0NDEgXHUwNDNEXHUwNDM1IFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLiBcdTA0MTdcdTA0MzBcdTA0MzNcdTA0M0JcdTA0NEZcdTA0M0RcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM3XHUwNDM2XHUwNDM1IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQzRVx1MDQzOS5cIiwgW2JhY2tFbnRyeShiYWNrKV0pO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhJHtjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpfVxcbmAgK1xuICAgIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNCBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0M0FcdTA0MzUuIFx1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQzXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDM1XHUwNDQyXHUwNDRDIFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0MiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEIuXFxuXCIgK1xuICAgIFwiXHUwMEE3N1x1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMlx1MDQzRVx1MDQzNVx1MDQzOSBcdTA0MzggXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyIFx1MDQzMlx1MDQ0MVx1MDQzNSBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzlcdTA0NDFcdTA0NDJcdTA0MzJcdTA0MzAuXCI7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIGZvciAoY29uc3QgaCBvZiBsb3RzKSB7XG4gICAgY29uc3QgcHJpY2UgPSBBSS5wcmljZUJyZWFrZG93bihoKS50b3RhbDtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYFx1RDgzRFx1REMzNCAke1MuYnJlZWRMYWJlbChoKX0gXHUyMDE0ICR7cHJpY2V9ICR7ZW1lcmFsZFdvcmQocHJpY2UpfWAsICgpID0+IHtcbiAgICAgICAgY29uc3QgcmVhbCA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjQsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAgIC5maW5kKChlOiBhbnkpID0+IGUuaWQgPT09IGguaWQpO1xuICAgICAgICBpZiAoIXJlYWwpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REMzNCBcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQ0M1x1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOC5cIik7XG4gICAgICAgICAgb3BlblRyYWRlckxvdHMocGxheWVyKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgc2hvd0RlYWwocGxheWVyLCByZWFsLCBcImJ1eVwiLCAoKSA9PiBvcGVuVHJhZGVyTG90cyhwbGF5ZXIpKTtcbiAgICAgIH0sIGljb25PZihcIm1pbmVjcmFmdDpsZWF0aGVyXCIpKSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaChiYWNrRW50cnkoYmFjaykpO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzRFx1REMzNCBcdTA0MUFcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDQxIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzMFwiLCBib2R5LCBlbnRyaWVzKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5UcmFkZXJNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGNvbnN0IGRheSA9IGRheUFuZEluZGV4KCk7XG4gIGNvbnN0IGxvdHMgPSB0cmFkZXJMb3RzKHBsYXllcik7XG4gIGNvbnN0IGJvZHkgPVxuICAgIGBcdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2Eke2NvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIil9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNEXHUwNDRGIChcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMgJHtkYXl9KSBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDM1IFx1MDQ0M1x1MDQ0Mlx1MDQ0MFx1MDQzRS5gICtcbiAgICAobG90cy5sZW5ndGggPiAwID8gYFxcblx1MDBBNzdcdTA0MURcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDM1IFx1MDQ0MyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzA6IFx1MDBBN2Uke2xvdHMubGVuZ3RofSBcdTA0M0JcdTA0M0VcdTA0NDguYCA6IFwiXCIpICtcbiAgICBgXFxuJHtxdWVzdFN1bW1hcnkocGxheWVyKX1gO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzRVx1RERGMyBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDdcdTA0MzhcdTA0MzkgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XCIsIGJvZHksIFtcbiAgICBidXR0b24oYFx1RDgzRFx1REMzNCBcdTA0MUFcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDQxIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzMCAoJHtsb3RzLmxlbmd0aH0pYCwgKCkgPT4gb3BlblRyYWRlckxvdHMocGxheWVyKSwgaWNvbk9mKFwibWluZWNyYWZ0OmxlYXRoZXJcIikpLFxuICAgIGJ1dHRvbihcIlx1RDgzRVx1REQ1QSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDQzICgxMClcIiwgKCkgPT4gb3BlblRyYWRlckJyZWVkcyhwbGF5ZXIpLCBpY29uT2YoXCJoczpob3JzZV9zY3JvbGxcIikpLFxuICAgIGJ1dHRvbihcIlx1RDgzQ1x1REYzRSBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzAgXHUwNDM4IFx1MDQ0MVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCAoOSlcIiwgKCkgPT4gb3BlblRyYWRlckdvb2RzKHBsYXllciksIGljb25PZihcImhzOm9hdHNcIikpLFxuICAgIGJ1dHRvbihcIlx1RDgzRFx1RENCMCBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDXCIsICgpID0+IG9wZW5TZWxsTWVudShwbGF5ZXIpLCBpY29uT2YoXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSksXG4gICAgYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiLCAoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllciwgKCkgPT4gb3BlblRyYWRlck1lbnUocGxheWVyKSksIGljb25PZihcImhzOmNvbnRyYWN0X2Jvb2tcIikpLFxuICAgIGJ1dHRvbihcIlx1MjcxNiBcdTA0MjNcdTA0MzlcdTA0NDJcdTA0MzhcIiwgKCkgPT4gdW5kZWZpbmVkKSxcbiAgXSk7XG59XG5cbi8vIC0tLS0gRmFycmllciAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IEZBUlJJRVJfU0hPRVM6IEFycmF5PFtzdHJpbmcsIG51bWJlcl0+ID0gW1xuICBbXCJoczpjb3BwZXJfaG9yc2VzaG9lXCIsIDJdLFxuICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCA0XSxcbiAgW1wiaHM6Z29sZF9ob3JzZXNob2VcIiwgNV0sXG4gIFtcImhzOmRpYW1vbmRfaG9yc2VzaG9lXCIsIDhdLFxuICBbXCJoczpuZXRoZXJpdGVfaG9yc2VzaG9lXCIsIDE0XSxcbiAgW1wiaHM6d2ludGVyX2hvcnNlc2hvZVwiLCA2XSxcbiAgW1wiaHM6bGlnaHRfaG9yc2VzaG9lXCIsIDZdLFxuXTtcblxuY29uc3QgRkFSUklFUl9TQURETEVTOiBBcnJheTxbc3RyaW5nLCBudW1iZXJdPiA9IFtcbiAgW1wiaHM6c2FkZGxlX3JhY2VcIiwgNV0sXG4gIFtcImhzOnNhZGRsZV9iYXR0bGVcIiwgNl0sXG4gIFtcImhzOnNhZGRsZV9wYWNrXCIsIDZdLFxuICBbXCJoczpzYWRkbGVfcm95YWxcIiwgMTBdLFxuXTtcblxuY29uc3QgRkFSUklFUl9BUk1PUjogQXJyYXk8W3N0cmluZywgbnVtYmVyXT4gPSBbXG4gIFtcImhzOmNvcHBlcl9ob3JzZV9hcm1vclwiLCA2XSxcbiAgW1wiaHM6ZW1lcmFsZF9ob3JzZV9hcm1vclwiLCAxMl0sXG4gIFtcImhzOm5ldGhlcml0ZV9ob3JzZV9hcm1vclwiLCAxOF0sXG5dO1xuXG5jb25zdCBGQVJSSUVSX1RPT0xTOiBBcnJheTxbc3RyaW5nLCBudW1iZXJdPiA9IFtcbiAgW1wiaHM6d2hpcFwiLCAzXSxcbiAgW1wiaHM6bGFzc29cIiwgNF0sXG4gIFtcImhzOmhvcnNlX3Njcm9sbFwiLCAzXSxcbiAgW1wiaHM6c2FkZGxlX2xhbXBcIiwgNF0sXG5dO1xuXG5mdW5jdGlvbiBvcGVuRmFycmllckxpc3QocGxheWVyOiBhbnksIHRpdGxlOiBzdHJpbmcsIGVtb2ppOiBzdHJpbmcsIGxpc3Q6IEFycmF5PFtzdHJpbmcsIG51bWJlcl0+KTogdm9pZCB7XG4gIGNvbnN0IGFnYWluID0gKCkgPT4gb3BlbkZhcnJpZXJMaXN0KHBsYXllciwgdGl0bGUsIGVtb2ppLCBsaXN0KTtcbiAgY29uc3QgYm9keSA9IGBcdTAwQTc3XHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6IFx1MDBBN2Eke2NvdW50SXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmVtZXJhbGRcIil9XFxuXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDLmA7XG4gIGNvbnN0IGVudHJpZXM6IGFueVtdID0gW107XG4gIGZvciAoY29uc3QgW2lkLCBjb3N0XSBvZiBsaXN0KSB7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKGAke2Vtb2ppfSAke2l0ZW1SdShpZCl9IFx1MjAxNCAke2Nvc3R9ICR7ZW1lcmFsZFdvcmQoY29zdCl9YCwgKCkgPT4ge1xuICAgICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiLCBjb3N0KSkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUwNDFEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMi5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGdpdmVJdGVtT3JEcm9wKHBsYXllciwgaWQsIDEpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgICAgYWdhaW4oKTtcbiAgICAgIH0sIGljb25PZihpZCkpLFxuICAgICk7XG4gIH1cbiAgZW50cmllcy5wdXNoKGJhY2tFbnRyeSgoKSA9PiBvcGVuRmFycmllck1lbnUocGxheWVyKSkpO1xuICBidWlsZEZvcm0ocGxheWVyLCB0aXRsZSwgYm9keSwgZW50cmllcyk7XG59XG5cbmZ1bmN0aW9uIG9wZW5GYXJyaWVyU2VsbChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBhZ2FpbiA9ICgpID0+IG9wZW5GYXJyaWVyU2VsbChwbGF5ZXIpO1xuICBjb25zdCBvYXRzID0gY291bnRJdGVtKHBsYXllciwgXCJoczpvYXRzXCIpO1xuICBjb25zdCBsZWF0aGVyID0gY291bnRJdGVtKHBsYXllciwgXCJtaW5lY3JhZnQ6bGVhdGhlclwiKTtcbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MjFcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQzXHUwNDQwXHUwNDQxXHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0NDdcdTA0MzggXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDRCLlxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDFFXHUwNDMyXHUwNDUxXHUwNDQxOiBcdTAwQTdlJHtvYXRzfS8xNiBcdTAwQTc3fCBcdTA0MUFcdTA0M0VcdTA0MzZcdTA0MzA6IFx1MDBBN2Uke2xlYXRoZXJ9LzhgO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzRFx1RENFNiBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQzXHUwNDQwXHUwNDQxXHUwNDRCXCIsIGJvZHksIFtcbiAgICBidXR0b24oYFx1RDgzQ1x1REYzRSBcdTA0MjFcdTA0MzRcdTA0MzBcdTA0NDJcdTA0NEMgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwIFx1MjAxNCAyIFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzMCAoXHUwNDQzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RjogJHtvYXRzfSlgLCAoKSA9PiB7XG4gICAgICBpZiAoIXRha2VJdGVtKHBsYXllciwgXCJoczpvYXRzXCIsIDE2KSkge1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REYzRSBcdTA0MURcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgMTYgXHUwNDNFXHUwNDMyXHUwNDQxXHUwNDMwLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZ2l2ZUl0ZW1PckRyb3AocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDIpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICBhZ2FpbigpO1xuICAgIH0sIGljb25PZihcImhzOm9hdHNcIikpLFxuICAgIGJ1dHRvbihgXHVEODNEXHVERkVCIFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyA4IFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzOCBcdTIwMTQgMyBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0MzAgKFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0NEY6ICR7bGVhdGhlcn0pYCwgKCkgPT4ge1xuICAgICAgaWYgKCF0YWtlSXRlbShwbGF5ZXIsIFwibWluZWNyYWZ0OmxlYXRoZXJcIiwgOCkpIHtcbiAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURGRUIgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDggXHUwNDNBXHUwNDNFXHUwNDM2XHUwNDM4LlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZ2l2ZUl0ZW1PckRyb3AocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIDMpO1xuICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICBhZ2FpbigpO1xuICAgIH0sIGljb25PZihcIm1pbmVjcmFmdDpsZWF0aGVyXCIpKSxcbiAgICBiYWNrRW50cnkoKCkgPT4gb3BlbkZhcnJpZXJNZW51KHBsYXllcikpLFxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5GYXJyaWVyTWVudShwbGF5ZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIsIFx1MDQ0MVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMCwgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRFIFx1MDQzOCBcdTA0MzhcdTA0M0RcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIuXFxuXHUwMEE3N1x1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMiBcdTA0NDMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGOiBcdTAwQTdhJHtjb3VudEl0ZW0ocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIpfVxcbmAgK1xuICAgIHF1ZXN0U3VtbWFyeShwbGF5ZXIpO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzRFx1REQyOCBcdTA0MUNcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzVcdTA0NDAtXHUwNDI4XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDM4XHUwNDNBXCIsIGJvZHksIFtcbiAgICBidXR0b24oYFx1RDgzRVx1REQ3RSBcdTA0MUZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEIgKCR7RkFSUklFUl9TSE9FUy5sZW5ndGh9KWAsICgpID0+IG9wZW5GYXJyaWVyTGlzdChwbGF5ZXIsIFwiXHVEODNFXHVERDdFIFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QlwiLCBcIlx1RDgzRVx1REQ3RVwiLCBGQVJSSUVSX1NIT0VTKSwgaWNvbk9mKFwiaHM6aXJvbl9ob3JzZXNob2VcIikpLFxuICAgIGJ1dHRvbihgXHVEODNDXHVERkM3IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMCAoJHtGQVJSSUVSX1NBRERMRVMubGVuZ3RofSlgLCAoKSA9PiBvcGVuRmFycmllckxpc3QocGxheWVyLCBcIlx1RDgzQ1x1REZDNyBcdTA0MjFcdTA0NTFcdTA0MzRcdTA0M0JcdTA0MzBcIiwgXCJcdUQ4M0NcdURGQzdcIiwgRkFSUklFUl9TQURETEVTKSwgaWNvbk9mKFwiaHM6c2FkZGxlX3JhY2VcIikpLFxuICAgIGJ1dHRvbihgXHVEODNEXHVERUUxIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEYgKCR7RkFSUklFUl9BUk1PUi5sZW5ndGh9KWAsICgpID0+IG9wZW5GYXJyaWVyTGlzdChwbGF5ZXIsIFwiXHVEODNEXHVERUUxIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEZcIiwgXCJcdUQ4M0RcdURFRTFcIiwgRkFSUklFUl9BUk1PUiksIGljb25PZihcImhzOmVtZXJhbGRfaG9yc2VfYXJtb3JcIikpLFxuICAgIGJ1dHRvbihgXHVEODNFXHVERUEyIFx1MDQxOFx1MDQzRFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0M1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0QiAoJHtGQVJSSUVSX1RPT0xTLmxlbmd0aH0pYCwgKCkgPT4gb3BlbkZhcnJpZXJMaXN0KHBsYXllciwgXCJcdUQ4M0VcdURFQTIgXHUwNDE4XHUwNDNEXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCXCIsIFwiXHVEODNFXHVERUEyXCIsIEZBUlJJRVJfVE9PTFMpLCBpY29uT2YoXCJoczp3aGlwXCIpKSxcbiAgICBidXR0b24oXCJcdUQ4M0RcdURDRTYgXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0M1x1MDQ0MFx1MDQ0MVx1MDQ0QlwiLCAoKSA9PiBvcGVuRmFycmllclNlbGwocGxheWVyKSwgaWNvbk9mKFwiaHM6b2F0c1wiKSksXG4gICAgYnV0dG9uKFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiLCAoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllciwgKCkgPT4gb3BlbkZhcnJpZXJNZW51KHBsYXllcikpLCBpY29uT2YoXCJoczpjb250cmFjdF9ib29rXCIpKSxcbiAgICBidXR0b24oXCJcdTI3MTYgXHUwNDIzXHUwNDM5XHUwNDQyXHUwNDM4XCIsICgpID0+IHVuZGVmaW5lZCksXG4gIF0pO1xufVxuXG4vLyAtLS0tIEhvcnNlIHNjcm9sbCAodjEuOTogdGFicywgcGFnZXMsIGRpc3RhbmNlcywgY29tcGFzcykgLS0tLS0tLS0tLS0tLS0tXG5cbmNvbnN0IGNvbXBhc3NUb2tlbnMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG5mdW5jdGlvbiB0cmFja0NvbXBhc3MocGxheWVyOiBhbnksIGg6IGFueSk6IHZvaWQge1xuICBjb25zdCB0b2tlbiA9IChjb21wYXNzVG9rZW5zLmdldChwbGF5ZXIuaWQpID8/IDApICsgMTtcbiAgY29tcGFzc1Rva2Vucy5zZXQocGxheWVyLmlkLCB0b2tlbik7XG4gIGxldCB0aWNrcyA9IDA7XG4gIGNvbnN0IHRpbWVyID0gc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHtcbiAgICBpZiAoY29tcGFzc1Rva2Vucy5nZXQocGxheWVyLmlkKSAhPT0gdG9rZW4gfHwgdGlja3MrKyA+IDIwKSB7XG4gICAgICBzeXN0ZW0uY2xlYXJSdW4odGltZXIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgaWYgKChoIGFzIGFueSkuaXNWYWxpZCA9PT0gZmFsc2UgfHwgKHBsYXllciBhcyBhbnkpLmlzVmFsaWQgPT09IGZhbHNlKSB7XG4gICAgICAgIHN5c3RlbS5jbGVhclJ1bih0aW1lcik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChoLmRpbWVuc2lvbi5pZCAhPT0gcGxheWVyLmRpbWVuc2lvbi5pZCkge1xuICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVEREVEICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzIgXHUwNDM0XHUwNDQwXHUwNDQzXHUwNDMzXHUwNDNFXHUwNDNDIFx1MDQzOFx1MDQzN1x1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC5gKTtcbiAgICAgICAgc3lzdGVtLmNsZWFyUnVuKHRpbWVyKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgZCA9IGRpc3RUbyhwbGF5ZXIubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXG4gICAgICAgIGBcdUQ4M0VcdURERUQgJHtTLmVudGl0eU5hbWUoaCl9OiAke2RpcmVjdGlvbkFycm93KHBsYXllci5sb2NhdGlvbiwgaC5sb2NhdGlvbil9ICR7ZGlyZWN0aW9uV29yZChwbGF5ZXIubG9jYXRpb24sIGgubG9jYXRpb24pfSBcdTAwQjcgJHtNYXRoLnJvdW5kKGQpfSBcdTA0M0NgLFxuICAgICAgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHN5c3RlbS5jbGVhclJ1bih0aW1lcik7XG4gICAgfVxuICB9LCAxMCk7XG59XG5cbmNvbnN0IFNDUk9MTF9QQUdFID0gMTI7XG5cbmZ1bmN0aW9uIHNjcm9sbExpc3QocGxheWVyOiBhbnksIHRhYjogXCJtaW5lXCIgfCBcImFsbFwiKTogYW55W10ge1xuICBsZXQgbGlzdDogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBsaXN0ID0gcGxheWVyLmRpbWVuc2lvblxuICAgICAgLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDY0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSlcbiAgICAgIC5maWx0ZXIoKGg6IGFueSkgPT4gUy5pc1RhbWVkKGgpKTtcbiAgfSBjYXRjaCB7XG4gICAgbGlzdCA9IFtdO1xuICB9XG4gIGlmICh0YWIgPT09IFwibWluZVwiKSBsaXN0ID0gbGlzdC5maWx0ZXIoKGg6IGFueSkgPT4gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSA9PT0gcGxheWVyLmlkKTtcbiAgbGlzdC5zb3J0KChhOiBhbnksIGI6IGFueSkgPT4gZGlzdFRvKHBsYXllci5sb2NhdGlvbiwgYS5sb2NhdGlvbikgLSBkaXN0VG8ocGxheWVyLmxvY2F0aW9uLCBiLmxvY2F0aW9uKSk7XG4gIHJldHVybiBsaXN0O1xufVxuXG5mdW5jdGlvbiBvcGVuU2Nyb2xsQ2FyZChwbGF5ZXI6IGFueSwgaDogYW55LCB0YWI6IFwibWluZVwiIHwgXCJhbGxcIiwgcGFnZTogbnVtYmVyKTogdm9pZCB7XG4gIGlmICghaCB8fCAoaCBhcyBhbnkpLmlzVmFsaWQgPT09IGZhbHNlKSB7XG4gICAgb3BlblNjcm9sbChwbGF5ZXIsIHRhYiwgcGFnZSk7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IGJhY2sgPSAoKSA9PiBvcGVuU2Nyb2xsKHBsYXllciwgdGFiLCBwYWdlKTtcbiAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGgpO1xuICBsZXQgZCA9IDA7XG4gIGxldCBkaXIgPSBcIlwiO1xuICBsZXQgYXJyb3cgPSBcIlwiO1xuICB0cnkge1xuICAgIGQgPSBkaXN0VG8ocGxheWVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgICBkaXIgPSBkaXJlY3Rpb25Xb3JkKHBsYXllci5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgYXJyb3cgPSBkaXJlY3Rpb25BcnJvdyhwbGF5ZXIubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBjb25zdCBvd25lciA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBjb25zdCBvd25lZCA9IG93bmVyID09PSBwbGF5ZXIuaWQ7XG4gIGNvbnN0IHJvbGVEZWYgPSBBSS5yb2xlRGVmT2YoQUkucm9sZU9mKGgpKTtcbiAgY29uc3QgbW9vZERlZiA9IEFJLk1PT0RfREVGU1tBSS5tb29kT2YoaCldO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3bFx1RDgzRFx1REMwRSAke1MuZW50aXR5TmFtZShoKX1cdTAwQTdyICBcdTAwQTc3JHtTLmJyZWVkTGFiZWwoaCl9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MTJcdTA0M0JcdTA0MzBcdTA0MzRcdTA0MzVcdTA0M0JcdTA0MzVcdTA0NDY6IFx1MDBBN2Yke293bmVkID8gXCJcdTA0NDJcdTA0NEJcIiA6IHBsYXllck5hbWUob3duZXIpfVxcbmAgK1xuICAgIGBcdTAwQTc3XHUwNDIwXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHtNYXRoLnJvdW5kKGQpfSBcdTA0M0MgJHthcnJvd30gJHtkaXJ9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MTdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NENcdTA0MzU6IFx1MDBBN2Yke1MuYmFyKGhwLmN1ciwgaHAubWF4LCAxMCl9ICR7TWF0aC5jZWlsKGhwLmN1cil9LyR7TWF0aC5jZWlsKGhwLm1heCl9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MjBcdTA0M0VcdTA0M0JcdTA0NEM6IFx1MDBBN2Yke3JvbGVEZWYuZW1vaml9ICR7cm9sZURlZi5ydX0gXHUwMEE3N3wgXHUwNDFEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1OiBcdTAwQTdmJHttb29kRGVmLmVtb2ppfSAke21vb2REZWYucnV9XFxuYCArXG4gICAgYFx1MDBBNzdcdTA0MjFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NDNcdTA0NDE6IFx1MDBBN2Yke3N0YXR1c09mKGgpIHx8IFwiXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQ0RVwifWA7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQzM0IFx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzMCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzhcIiwgYm9keSwgW1xuICAgIGJ1dHRvbihcIlx1RDgzRVx1RERFRCBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1ICgxMCBcdTA0NDEpXCIsICgpID0+IHRyYWNrQ29tcGFzcyhwbGF5ZXIsIGgpKSxcbiAgICBidXR0b24oXCJcdUQ4M0RcdURDQ0IgXHUwNDFFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MlwiLCAoKSA9PiBvcGVuSG9yc2VNZW51KHBsYXllciwgaCksIGljb25PZihcImhzOmhvcnNlX3Njcm9sbFwiKSksXG4gICAgYmFja0VudHJ5KGJhY2spLFxuICBdKTtcbn1cblxuZnVuY3Rpb24gb3BlblNjcm9sbChwbGF5ZXI6IGFueSwgdGFiOiBcIm1pbmVcIiB8IFwiYWxsXCIsIHBhZ2U6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBsaXN0ID0gc2Nyb2xsTGlzdChwbGF5ZXIsIHRhYik7XG4gIGNvbnN0IHRvdGFsID0gbGlzdC5sZW5ndGg7XG4gIGNvbnN0IHBhZ2VzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHRvdGFsIC8gU0NST0xMX1BBR0UpKTtcbiAgY29uc3QgcCA9IE1hdGgubWF4KDAsIE1hdGgubWluKHBhZ2VzIC0gMSwgcGFnZSkpO1xuICBjb25zdCBzbGljZSA9IGxpc3Quc2xpY2UocCAqIFNDUk9MTF9QQUdFLCBwICogU0NST0xMX1BBR0UgKyBTQ1JPTExfUEFHRSk7XG4gIGNvbnN0IG1pbmVDb3VudCA9IHRhYiA9PT0gXCJtaW5lXCIgPyB0b3RhbCA6IHNjcm9sbExpc3QocGxheWVyLCBcIm1pbmVcIikubGVuZ3RoO1xuICBjb25zdCBib2R5ID1cbiAgICBgXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzRFx1MDQzRTogXHUwMEE3ZSR7dG90YWwgPT09IDAgPyAwIDogcCAqIFNDUk9MTF9QQUdFICsgMX1cdTIwMTMke3AgKiBTQ1JPTExfUEFHRSArIHNsaWNlLmxlbmd0aH0gXHUwMEE3N1x1MDQzOFx1MDQzNyBcdTAwQTdlJHt0b3RhbH1gICtcbiAgICAocGFnZXMgPiAxID8gYCBcdTAwQTc3KFx1MDQ0MVx1MDQ0Mlx1MDQ0MC4gJHtwICsgMX0vJHtwYWdlc30pYCA6IFwiXCIpICtcbiAgICBcIlxcblx1MDBBNzdcdTA0MURcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDQxIFx1MDQzQVx1MDQzRVx1MDQzQ1x1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDNFXHUwNDNDLlwiO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBlbnRyaWVzLnB1c2goYnV0dG9uKGAke3RhYiA9PT0gXCJtaW5lXCIgPyBcIlx1MjcxMyBcIiA6IFwiXCJ9XHVEODNEXHVEQzY0IFx1MDQxQ1x1MDQzRVx1MDQzOCAoJHttaW5lQ291bnR9KWAsICgpID0+IG9wZW5TY3JvbGwocGxheWVyLCBcIm1pbmVcIiwgMCkpKTtcbiAgZW50cmllcy5wdXNoKGJ1dHRvbihgJHt0YWIgPT09IFwiYWxsXCIgPyBcIlx1MjcxMyBcIiA6IFwiXCJ9XHVEODNDXHVERjBEIFx1MDQxMlx1MDQ0MVx1MDQzNSBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgKCR7c2Nyb2xsTGlzdChwbGF5ZXIsIFwiYWxsXCIpLmxlbmd0aH0pYCwgKCkgPT4gb3BlblNjcm9sbChwbGF5ZXIsIFwiYWxsXCIsIDApKSk7XG4gIGVudHJpZXMucHVzaCh7IGtpbmQ6IFwiZGl2aWRlclwiIH0pO1xuICBpZiAoc2xpY2UubGVuZ3RoID09PSAwKSB7XG4gICAgZW50cmllcy5wdXNoKHsga2luZDogXCJsYWJlbFwiLCB0ZXh0OiB0YWIgPT09IFwibWluZVwiID8gXCJcdTAwQTc3XHUwNDIzIFx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0MzAgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDLlwiIDogXCJcdTAwQTc3XHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiIH0pO1xuICB9XG4gIGZvciAoY29uc3QgaCBvZiBzbGljZSkge1xuICAgIGxldCBkID0gMDtcbiAgICB0cnkge1xuICAgICAgZCA9IGRpc3RUbyhwbGF5ZXIubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgZCA9IDA7XG4gICAgfVxuICAgIGNvbnN0IHN0ID0gc3RhdHVzT2YoaCk7XG4gICAgZW50cmllcy5wdXNoKFxuICAgICAgYnV0dG9uKFxuICAgICAgICBgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTIwMTQgJHtTLmJyZWVkTGFiZWwoaCl9LCAke01hdGgucm91bmQoZCl9IFx1MDQzQyR7c3QgPyBgIFx1MDBCNyAke3N0fWAgOiBcIlwifWAsXG4gICAgICAgICgpID0+IG9wZW5TY3JvbGxDYXJkKHBsYXllciwgaCwgdGFiLCBwKSxcbiAgICAgICksXG4gICAgKTtcbiAgfVxuICBpZiAocGFnZXMgPiAxKSB7XG4gICAgZW50cmllcy5wdXNoKHsga2luZDogXCJkaXZpZGVyXCIgfSk7XG4gICAgaWYgKHAgPiAwKSBlbnRyaWVzLnB1c2goYnV0dG9uKFwiXHUyNUMwIFx1MDQxRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQ0Qlx1MDQzNFx1MDQ0M1x1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDZcdTA0MzBcIiwgKCkgPT4gb3BlblNjcm9sbChwbGF5ZXIsIHRhYiwgcCAtIDEpKSk7XG4gICAgaWYgKHAgKyAxIDwgcGFnZXMpIGVudHJpZXMucHVzaChidXR0b24oXCJcdTI1QjYgXHUwNDIxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQzMFwiLCAoKSA9PiBvcGVuU2Nyb2xsKHBsYXllciwgdGFiLCBwICsgMSkpKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goeyBraW5kOiBcImRpdmlkZXJcIiB9KTtcbiAgZW50cmllcy5wdXNoKGJ1dHRvbihcIlx1MjcxNiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NENcIiwgKCkgPT4gdW5kZWZpbmVkKSk7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQ0RDIFx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIiwgYm9keSwgZW50cmllcyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzaG93U2Nyb2xsKHBsYXllcjogYW55KTogdm9pZCB7XG4gIG9wZW5TY3JvbGwocGxheWVyLCBcIm1pbmVcIiwgMCk7XG59XG4iLCAiaW1wb3J0IHsgd29ybGQgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUywgZ2V0QnJlZWQgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCB7IGdyYW50IH0gZnJvbSBcIi4vYWNoaWV2ZW1lbnRzXCI7XG5pbXBvcnQgeyBiYWNrRW50cnksIGJ1aWxkRm9ybSwgYnV0dG9uLCBjb3VudEl0ZW0sIGdpdmVJdGVtLCBpY29uT2YsIGl0ZW1SdSwgdGFrZUl0ZW0gfSBmcm9tIFwiLi91aV9raXRcIjtcblxuZXhwb3J0IGludGVyZmFjZSBBY3RpdmVRdWVzdCB7XG4gIGlkOiBzdHJpbmc7XG4gIGJyZWVkPzogc3RyaW5nO1xuICBwcm9nOiBudW1iZXI7XG4gIGRvbmU/OiBib29sZWFuO1xuICB0cj86IG51bWJlcjtcbiAgdHo/OiBudW1iZXI7XG4gIHQwPzogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUXVlc3REZWYge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogKHE6IEFjdGl2ZVF1ZXN0KSA9PiBzdHJpbmc7XG4gIGRlc2M6IChxOiBBY3RpdmVRdWVzdCkgPT4gc3RyaW5nO1xuICBuZWVkOiBudW1iZXI7XG4gIGVtZXJhbGRzOiBudW1iZXI7XG4gIHJld2FyZDogW3N0cmluZywgbnVtYmVyXVtdO1xufVxuXG5jb25zdCBOT1JNQUxfQlJFRURTID0gW1xuICBcImFyYWJpYW5cIiwgXCJha2hhbF90ZWtlXCIsIFwiZnJpZXNpYW5cIiwgXCJzaGlyZVwiLCBcImNseWRlc2RhbGVcIixcbiAgXCJtdXN0YW5nXCIsIFwiYXBwYWxvb3NhXCIsIFwiYW5kYWx1c2lhblwiLCBcImljZWxhbmRpY1wiLCBcImhhZmxpbmdlclwiLFxuXTtcblxuY29uc3QgUVVFU1RTOiBRdWVzdERlZltdID0gW1xuICB7XG4gICAgaWQ6IFwib2F0c1wiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQzNVx1MDQ0MVx1MDQzOCAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQyMVx1MDQzRVx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCAxNiBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzAgKFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ1MVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQxXHUwNDM1XHUwNDNDXHUwNDRGXHUwNDNEIFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCwgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NEIpIFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzVcdTA0NDFcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFLlwiLFxuICAgIG5lZWQ6IDE2LFxuICAgIGVtZXJhbGRzOiA0LFxuICAgIHJld2FyZDogW1tcImhzOnN1Z2FyX2N1YmVcIiwgMl1dLFxuICB9LFxuICB7XG4gICAgaWQ6IFwiem9tYmllXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDM5IFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOCBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0VcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NDFcdTA0M0UgXHUwNDMyIFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOCwgXHUwNDNBXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDMyXHUwNDQwXHUwNDMwLCBcdTA0NDNcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEYuXCIsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJyaWRlXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyA0MDAgXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDMyXCIsXG4gICAgZGVzYzogKCkgPT4gXCJcdTA0MjFcdTA0M0FcdTA0MzBcdTA0NDdcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0NEVcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4OiBcdTA0M0ZcdTA0NDNcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRVx1MDQzQyBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxXHUwNDMwXHUwNDNDLlwiLFxuICAgIG5lZWQ6IDQwMCxcbiAgICBlbWVyYWxkczogNSxcbiAgICByZXdhcmQ6IFtbXCJoczpvYXRfbWFzaFwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJzZWxsX2JyZWVkXCIsXG4gICAgdGl0bGU6IChxKSA9PiBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NEIgXHUwMEFCJHticmVlZFJ1KHEuYnJlZWQpfVx1MDBCQmAsXG4gICAgZGVzYzogKHEpID0+IGBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM1XHUwNDNDXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MyBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QiBcdTAwQUIke2JyZWVkUnUocS5icmVlZCl9XHUwMEJCLmAsXG4gICAgbmVlZDogMSxcbiAgICBlbWVyYWxkczogNixcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiLCAzXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJzYXZlXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDIxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDM4IFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NENcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCBcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzAgXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDM4LlwiLFxuICAgIG5lZWQ6IDEsXG4gICAgZW1lcmFsZHM6IDUsXG4gICAgcmV3YXJkOiBbW1wibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJteXRoaWNcIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUVcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzBcdTA0MzkgXHUwNDNDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQ0M1x1MDQzRFx1MDQzMFwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDIxXHUwNDRGXHUwNDM0XHUwNDRDIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwLCBcdTA0M0ZcdTA0MzVcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzAsIFx1MDQzOFx1MDQzRFx1MDQ0NFx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQ1x1MDQzMC5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiAxMCxcbiAgICByZXdhcmQ6IFtbXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCIsIDJdLCBbXCJoczpteXRoaWNfaG9yblwiLCAxXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJmZWVkNVwiLFxuICAgIHRpdGxlOiAoKSA9PiBcIlx1MDQxRFx1MDQzMFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzOCA1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOVwiLFxuICAgIGRlc2M6ICgpID0+IFwiXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4IDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5IFx1MDQzMlx1MDQzQVx1MDQ0M1x1MDQ0MVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Rlx1MDQzQ1x1MDQzODogXHUwNDRGXHUwNDMxXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFLCBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEMsIFx1MDQzRVx1MDQzMlx1MDQ1MVx1MDQ0MSwgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwLCBcdTA0M0NcdTA0MzVcdTA0NDhcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzAuXCIsXG4gICAgbmVlZDogNSxcbiAgICBlbWVyYWxkczogNCxcbiAgICByZXdhcmQ6IFtbXCJoczpzdWdhcl9jdWJlXCIsIDJdXSxcbiAgfSxcbiAge1xuICAgIGlkOiBcImNhcmF2YW5cIixcbiAgICB0aXRsZTogKCkgPT4gXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEIFx1MDQzNFx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzhcIixcbiAgICBkZXNjOiAocSkgPT4gYFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOCBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0M0VcdTA0MzJcdTA0NDNcdTA0NEUgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDQzIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzBcdTA0M0QgXHUwNDNBIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzNSBYICR7TWF0aC5yb3VuZChxLnRyID8/IDApfSwgWiAke01hdGgucm91bmQocS50eiA/PyAwKX0uYCxcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA4LFxuICAgIHJld2FyZDogW1tcImhzOmlyb25faG9yc2VzaG9lXCIsIDFdLCBbXCJoczpvYXRfbWFzaFwiLCAyXV0sXG4gIH0sXG4gIHtcbiAgICBpZDogXCJmb2FsXCIsXG4gICAgdGl0bGU6ICgpID0+IFwiXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzBcIixcbiAgICBkZXNjOiAoKSA9PiBcIlx1MDQxNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0JcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzNS4gXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzNVx1MDQzM1x1MDQzRSBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNFXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzNS5cIixcbiAgICBuZWVkOiAxLFxuICAgIGVtZXJhbGRzOiA2LFxuICAgIHJld2FyZDogW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMl1dLFxuICB9LFxuXTtcblxuZnVuY3Rpb24gc3Bhd25Mb3N0Rm9hbChwbGF5ZXI6IGFueSk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IG5vcm1hbCA9IEJSRUVEUy5maWx0ZXIoKGIpID0+ICFiLm15dGhpY2FsKTtcbiAgICBjb25zdCBiciA9IG5vcm1hbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBub3JtYWwubGVuZ3RoKV07XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDMyICsgTWF0aC5yYW5kb20oKSAqIDIwO1xuICAgIGNvbnN0IGxvYyA9IHBsYXllci5sb2NhdGlvbjtcbiAgICBjb25zdCB4ID0gTWF0aC5mbG9vcihsb2MueCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKGxvYy56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gICAgbGV0IHkgPSBNYXRoLmZsb29yKGxvYy55KTtcbiAgICBjb25zdCBkaW0gPSBwbGF5ZXIuZGltZW5zaW9uO1xuICAgIGZvciAobGV0IGR5ID0gMTI7IGR5ID49IC0xMjsgZHktLSkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHgsIHk6IE1hdGguZmxvb3IobG9jLnkpICsgZHksIHogfSk7XG4gICAgICBpZiAoYiAmJiBiLmlzU29saWQpIHtcbiAgICAgICAgeSA9IE1hdGguZmxvb3IobG9jLnkpICsgZHkgKyAxO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgZm9hbCA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHg6IHggKyAwLjUsIHksIHo6IHogKyAwLjUgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGZvYWwudHJpZ2dlckV2ZW50KFwibWluZWNyYWZ0OmVudGl0eV9ib3JuXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGZvYWwuYWRkVGFnKFwiaHNfbG9zdF9mb2FsXCIpO1xuICAgIHRyeSB7XG4gICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZm9hbCwgcGxheWVyLmlkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgZm9hbC5uYW1lVGFnID0gXCJcdTA0MUZcdTA0M0VcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBXCI7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgY29uc3QgbnMgPSB4ID4gbG9jLnggPyAoeiA+IGxvYy56ID8gXCJcdTA0NEVcdTA0MzNcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIgOiBcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRS1cdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0FcIikgOiAoeiA+IGxvYy56ID8gXCJcdTA0NEVcdTA0MzNcdTA0M0UtXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XCIgOiBcIlx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRS1cdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIik7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgXHUwNDE2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNFXHUwNDNBIFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0MzIgJHtNYXRoLnJvdW5kKGRpc3QpfSBcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDUgXHUwNDNEXHUwNDMwICR7bnN9IChYICR7eH0sIFogJHt6fSkuYCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGJyZWVkUnUoaWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHN0cmluZyB7XG4gIGlmICghaWQpIHJldHVybiBcIj9cIjtcbiAgY29uc3QgYiA9IGdldEJyZWVkKGlkKTtcbiAgcmV0dXJuIGIgPyBiLm5hbWUucnUgOiBpZDtcbn1cblxuZnVuY3Rpb24gZGVmT2YoaWQ6IHN0cmluZyk6IFF1ZXN0RGVmIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIFFVRVNUUy5maW5kKChxKSA9PiBxLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRRdWVzdChwbGF5ZXI6IGFueSk6IEFjdGl2ZVF1ZXN0IHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgcmF3ID0gcGxheWVyLmdldER5bmFtaWNQcm9wZXJ0eShTLksucXVlc3QpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKCFyYXcpIHJldHVybiB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgY29uc3QgcSA9IEpTT04ucGFyc2UocmF3KSBhcyBBY3RpdmVRdWVzdDtcbiAgICByZXR1cm4gcSAmJiB0eXBlb2YgcS5pZCA9PT0gXCJzdHJpbmdcIiA/IHEgOiB1bmRlZmluZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZVF1ZXN0KHBsYXllcjogYW55LCBxOiBBY3RpdmVRdWVzdCB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLnF1ZXN0LCBxID8gSlNPTi5zdHJpbmdpZnkocSkgOiB1bmRlZmluZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBxQ291bnQocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgcmV0dXJuIGNvdW50SXRlbShwbGF5ZXIsIHR5cGVJZCk7XG59XG5cbmZ1bmN0aW9uIHFUYWtlKHBsYXllcjogYW55LCB0eXBlSWQ6IHN0cmluZywgY291bnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICByZXR1cm4gdGFrZUl0ZW0ocGxheWVyLCB0eXBlSWQsIGNvdW50KTtcbn1cblxuZnVuY3Rpb24gcUdpdmUocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gIGdpdmVJdGVtKHBsYXllciwgdHlwZUlkLCBjb3VudCk7XG59XG5cbmZ1bmN0aW9uIHByb2dyZXNzT2YocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogbnVtYmVyIHtcbiAgaWYgKHEuaWQgPT09IFwib2F0c1wiKSByZXR1cm4gTWF0aC5taW4oMTYsIHFDb3VudChwbGF5ZXIsIFwiaHM6b2F0c1wiKSk7XG4gIHJldHVybiBNYXRoLm1pbihkZWZPZihxLmlkKT8ubmVlZCA/PyAxLCBxLnByb2cpO1xufVxuXG5mdW5jdGlvbiBpc0RvbmUocGxheWVyOiBhbnksIHE6IEFjdGl2ZVF1ZXN0KTogYm9vbGVhbiB7XG4gIHJldHVybiBxLmRvbmUgPT09IHRydWUgfHwgcHJvZ3Jlc3NPZihwbGF5ZXIsIHEpID49IChkZWZPZihxLmlkKT8ubmVlZCA/PyAxKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHF1ZXN0RXZlbnQocGxheWVyOiBhbnksIGtpbmQ6IHN0cmluZywgZGF0YT86IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBxID0gZ2V0UXVlc3QocGxheWVyKTtcbiAgaWYgKCFxKSByZXR1cm47XG4gIGxldCBjaGFuZ2VkID0gZmFsc2U7XG4gIGNvbnN0IG1hdGNoID0gcS5pZCA9PT0ga2luZCB8fCAocS5pZCA9PT0gXCJmZWVkNVwiICYmIGtpbmQgPT09IFwiZmVlZFwiKTtcbiAgaWYgKG1hdGNoKSB7XG4gICAgaWYgKGtpbmQgPT09IFwic2VsbF9icmVlZFwiKSB7XG4gICAgICBpZiAoZGF0YSAmJiBxLmJyZWVkID09PSBkYXRhKSB7XG4gICAgICAgIHEucHJvZyA9IDE7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gXCJmZWVkXCIpIHtcbiAgICAgIGlmICghcS5kb25lKSB7XG4gICAgICAgIHEucHJvZyA9IE1hdGgubWluKGRlZk9mKHEuaWQpPy5uZWVkID8/IDUsIHEucHJvZyArIDEpO1xuICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgIT09IFwicmlkZVwiICYmICFxLmRvbmUpIHtcbiAgICAgIHEucHJvZyA9IDE7XG4gICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICB9XG4gIH1cbiAgaWYgKGNoYW5nZWQpIHtcbiAgICBjb25zdCBkb25lID0gaXNEb25lKHBsYXllciwgcSk7XG4gICAgaWYgKGRvbmUpIHEuZG9uZSA9IHRydWU7XG4gICAgc2F2ZVF1ZXN0KHBsYXllciwgcSk7XG4gICAgaWYgKGRvbmUpIG5vdGlmeURvbmUocGxheWVyLCBxKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBub3RpZnlEb25lKHBsYXllcjogYW55LCBxOiBBY3RpdmVRdWVzdCk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNzA1IFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MiBcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0Q6ICR7ZCA/IGQudGl0bGUocSkgOiBxLmlkfS4gXHUwNDIxXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQzNVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NDMgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQ0MyFgKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tRdWVzdHMoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBsZXQgbW91bnRlZCA9IGZhbHNlO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpIGFzIGFueTtcbiAgICAgIG1vdW50ZWQgPSAhIShyICYmIHIuZW50aXR5UmlkaW5nT24pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbW91bnRlZCA9IGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBsb2MgPSBwLmxvY2F0aW9uO1xuICAgIGxldCBsYXN0OiBudW1iZXJbXSB8IHVuZGVmaW5lZDtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gcC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RQb3MpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChyYXcpIGxhc3QgPSByYXcuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGFzdCA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgY29uc3QgcSA9IGdldFF1ZXN0KHApO1xuICAgIGlmIChtb3VudGVkICYmIGxhc3QgJiYgcSAmJiBxLmlkID09PSBcInJpZGVcIiAmJiAhcS5kb25lKSB7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KChsb2MueCAtIGxhc3RbMF0pICoqIDIgKyAobG9jLnogLSBsYXN0WzJdKSAqKiAyKTtcbiAgICAgIGlmIChkID4gMC41ICYmIGQgPCAyNSkge1xuICAgICAgICBxLnByb2cgPSBNYXRoLnJvdW5kKChxLnByb2cgKyBkKSAqIDEwKSAvIDEwO1xuICAgICAgICBpZiAocS5wcm9nID49IDQwMCkge1xuICAgICAgICAgIHEuZG9uZSA9IHRydWU7XG4gICAgICAgICAgbm90aWZ5RG9uZShwLCBxKTtcbiAgICAgICAgfVxuICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChtb3VudGVkICYmIHEgJiYgcS5pZCA9PT0gXCJvYXRzXCIgJiYgIXEuZG9uZSkge1xuICAgICAgLy8gb2F0cyBwcm9ncmVzcyBpcyBjb3VudGVkIGZyb20gdGhlIGludmVudG9yeSB3aGVuIG5lZWRlZFxuICAgIH1cbiAgICBpZiAobW91bnRlZCAmJiBxICYmIHEuaWQgPT09IFwiY2FyYXZhblwiICYmICFxLmRvbmUgJiYgcS50ciAhPT0gdW5kZWZpbmVkICYmIHEudHogIT09IHVuZGVmaW5lZCkge1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgobG9jLnggLSBxLnRyKSAqKiAyICsgKGxvYy56IC0gcS50eikgKiogMik7XG4gICAgICBpZiAoZCA8IDgpIHtcbiAgICAgICAgbGV0IHB1bGw6IGFueTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBoID0gKHAuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OnJpZGluZ1wiKSBhcyBhbnkpPy5lbnRpdHlSaWRpbmdPbjtcbiAgICAgICAgICBwdWxsID0gaD8uZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wdWxsKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgcHVsbCA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAocHVsbCkge1xuICAgICAgICAgIHEuZG9uZSA9IHRydWU7XG4gICAgICAgICAgbm90aWZ5RG9uZShwLCBxKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MjJcdTA0NEIgXHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzNSEgXHUwNDFEXHUwNDNFIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzguXCIpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChxICYmIHEuaWQgPT09IFwiZm9hbFwiICYmICFxLmRvbmUpIHtcbiAgICAgIGxldCBmb2FsOiBhbnk7XG4gICAgICB0cnkge1xuICAgICAgICBmb2FsID0gcC5kaW1lbnNpb25cbiAgICAgICAgICAuZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sb3N0X2ZvYWxcIl0sIGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiA5MCB9KVxuICAgICAgICAgIC5maW5kKChlOiBhbnkpID0+IGUuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsKSA9PT0gcC5pZCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgZm9hbCA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGlmICghZm9hbCkge1xuICAgICAgICBpZiAoIXEudDAgfHwgRGF0ZS5ub3coKSAtIHEudDAgPiAzMDAwMCkge1xuICAgICAgICAgIHNwYXduTG9zdEZvYWwocCk7XG4gICAgICAgICAgcS50MCA9IERhdGUubm93KCk7XG4gICAgICAgICAgc2F2ZVF1ZXN0KHAsIHEpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkeCA9IGZvYWwubG9jYXRpb24ueCAtIGxvYy54O1xuICAgICAgICBjb25zdCBkeiA9IGZvYWwubG9jYXRpb24ueiAtIGxvYy56O1xuICAgICAgICBpZiAoZHggKiBkeCArIGR6ICogZHogPCAzNikge1xuICAgICAgICAgIHEuZG9uZSA9IHRydWU7XG4gICAgICAgICAgbm90aWZ5RG9uZShwLCBxKTtcbiAgICAgICAgICBzYXZlUXVlc3QocCwgcSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHAuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UG9zLCBgJHtsb2MueH0sJHtsb2MueX0sJHtsb2Muen1gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVlc3RTdW1tYXJ5KHBsYXllcjogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgcSA9IGdldFF1ZXN0KHBsYXllcik7XG4gIGlmICghcSkgcmV0dXJuIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MjogXHUwMEE3Zlx1MDQzRFx1MDQzNVx1MDQ0MiAoXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzApXCI7XG4gIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgaWYgKCFkKSByZXR1cm4gXCJcIjtcbiAgY29uc3QgcHJvZyA9IHByb2dyZXNzT2YocGxheWVyLCBxKTtcbiAgY29uc3QgbWFyayA9IGlzRG9uZShwbGF5ZXIsIHEpID8gXCJcdTAwQTdhXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyIFx1MDQzQSBcdTA0NDFcdTA0MzRcdTA0MzBcdTA0NDdcdTA0MzVcIiA6IGBcdTAwQTdlJHtNYXRoLmZsb29yKHByb2cpfS8ke2QubmVlZH1gO1xuICByZXR1cm4gYFx1MDBBNzdcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDI6IFx1MDBBN2Yke2QudGl0bGUocSl9IFx1MDBBNzcoJHttYXJrfVx1MDBBNzcpYDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFjY2VwdFJhbmRvbVF1ZXN0KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGxldCBsYXN0ID0gXCJcIjtcbiAgdHJ5IHtcbiAgICBsYXN0ID0gKHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3RRdWVzdCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA/PyBcIlwiO1xuICB9IGNhdGNoIHtcbiAgICBsYXN0ID0gXCJcIjtcbiAgfVxuICBjb25zdCBwb29sID0gUVVFU1RTLmZpbHRlcigocSkgPT4gcS5pZCAhPT0gbGFzdCk7XG4gIGNvbnN0IGQgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gIGNvbnN0IHE6IEFjdGl2ZVF1ZXN0ID0geyBpZDogZC5pZCwgcHJvZzogMCB9O1xuICBpZiAoZC5pZCA9PT0gXCJzZWxsX2JyZWVkXCIpIHEuYnJlZWQgPSBOT1JNQUxfQlJFRURTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIE5PUk1BTF9CUkVFRFMubGVuZ3RoKV07XG4gIGlmIChkLmlkID09PSBcImNhcmF2YW5cIikge1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAxMTAgKyBNYXRoLnJhbmRvbSgpICogNzA7XG4gICAgcS50ciA9IE1hdGgucm91bmQocGxheWVyLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICBxLnR6ID0gTWF0aC5yb3VuZChwbGF5ZXIubG9jYXRpb24ueiArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QpO1xuICB9XG4gIGlmIChkLmlkID09PSBcImZvYWxcIikgcS50MCA9IERhdGUubm93KCk7XG4gIHNhdmVRdWVzdChwbGF5ZXIsIHEpO1xuICBpZiAoZC5pZCA9PT0gXCJmb2FsXCIpIHNwYXduTG9zdEZvYWwocGxheWVyKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYXN0UXVlc3QsIGQuaWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmNsaWNrXCIpO1xuICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQ0RDIFx1MDQxRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDI6ICR7ZC50aXRsZShxKX1gKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHR1cm5JblF1ZXN0KHBsYXllcjogYW55KTogYm9vbGVhbiB7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBpZiAoIXEpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MjMgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDMwLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgY29uc3QgZCA9IGRlZk9mKHEuaWQpO1xuICBpZiAoIWQpIHJldHVybiBmYWxzZTtcbiAgaWYgKCFpc0RvbmUocGxheWVyLCBxKSkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDREMgXHUwNDE1XHUwNDQ5XHUwNDUxIFx1MDQzRFx1MDQzNSBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0U6ICR7TWF0aC5mbG9vcihwcm9ncmVzc09mKHBsYXllciwgcSkpfS8ke2QubmVlZH1gKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgaWYgKHEuaWQgPT09IFwib2F0c1wiICYmICFxVGFrZShwbGF5ZXIsIFwiaHM6b2F0c1wiLCBkLm5lZWQpKSB7XG4gICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDREMgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDE2IFx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzMCBcdTA0MzIgXHUwNDM4XHUwNDNEXHUwNDMyXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM1LlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcUdpdmUocGxheWVyLCBcIm1pbmVjcmFmdDplbWVyYWxkXCIsIGQuZW1lcmFsZHMpO1xuICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgZC5yZXdhcmQpIHFHaXZlKHBsYXllciwgaWQsIG4pO1xuICBzYXZlUXVlc3QocGxheWVyLCB1bmRlZmluZWQpO1xuICBpZiAocS5pZCA9PT0gXCJmb2FsXCIpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZm9hbCA9IHBsYXllci5kaW1lbnNpb25cbiAgICAgICAgLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfbG9zdF9mb2FsXCJdLCBsb2NhdGlvbjogcGxheWVyLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTIgfSlcbiAgICAgICAgLmZpbmQoKGU6IGFueSkgPT4gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWwpID09PSBwbGF5ZXIuaWQpO1xuICAgICAgaWYgKGZvYWwpIHtcbiAgICAgICAgZm9hbC5yZW1vdmVUYWcoXCJoc19sb3N0X2ZvYWxcIik7XG4gICAgICAgIGZvYWwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5mb2FsLCB1bmRlZmluZWQpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksudGFtZWQsIHRydWUpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIsIHBsYXllci5pZCk7XG4gICAgICAgIFMuc2V0TnVtKGZvYWwsIFMuSy50cnVzdCwgMik7XG4gICAgICAgIGZvYWwubmFtZVRhZyA9IFwiXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDUxXHUwNDNEXHUwNDRCXHUwNDQ4XCI7XG4gICAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGZvYWwubG9jYXRpb24ueCwgeTogZm9hbC5sb2NhdGlvbi55ICsgMSwgejogZm9hbC5sb2NhdGlvbi56IH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGdyYW50KHBsYXllciwgXCJmb2FsX2ZvdW5kXCIpO1xuICB9XG4gIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ubGV2ZWx1cFwiKTtcbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZDNiBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDQxXHUwNDM0XHUwNDMwXHUwNDNEISBcdTA0MURcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6ICR7ZC5lbWVyYWxkc30gXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzguYCk7XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlblF1ZXN0TWVudShwbGF5ZXI6IGFueSwgYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuUXVlc3RNZW51KHBsYXllciwgYmFjayk7XG4gIGNvbnN0IHEgPSBnZXRRdWVzdChwbGF5ZXIpO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBjb25zdCB0YWlsID0gKCkgPT4gKGJhY2sgPyBiYWNrRW50cnkoYmFjaykgOiBidXR0b24oXCJcdTI3MTYgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIsICgpID0+IHVuZGVmaW5lZCkpO1xuICBpZiAocSkge1xuICAgIGNvbnN0IGQgPSBkZWZPZihxLmlkKTtcbiAgICBpZiAoZCkge1xuICAgICAgY29uc3QgZG9uZSA9IGlzRG9uZShwbGF5ZXIsIHEpO1xuICAgICAgY29uc3QgcHJvZyA9IHByb2dyZXNzT2YocGxheWVyLCBxKTtcbiAgICAgIGNvbnN0IGJvZHkgPVxuICAgICAgICBgXHUwMEE3bCR7ZC50aXRsZShxKX1cXG5cdTAwQTdyXHUwMEE3NyR7ZC5kZXNjKHEpfVxcblxcbmAgK1xuICAgICAgICBgXHUwMEE3N1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0MTogJHtkb25lID8gXCJcdTAwQTdhXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFXCIgOiBgXHUwMEE3ZSR7TWF0aC5mbG9vcihwcm9nKX0vJHtkLm5lZWR9YH0gICR7Uy5iYXIoTWF0aC5taW4ocHJvZywgZC5uZWVkKSwgZC5uZWVkLCAxMCl9XFxuYCArXG4gICAgICAgIGBcdTAwQTc3XHUwNDFEXHUwNDMwXHUwNDMzXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDMwOiBcdTAwQTdhJHtkLmVtZXJhbGRzfSBcdTA0MzhcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0VcdTA0MzJcdTAwQTc3YCArXG4gICAgICAgIChkLnJld2FyZC5sZW5ndGggPiAwID8gXCIgXHUwNDM4IFwiICsgZC5yZXdhcmQubWFwKChbaWQsIG5dKSA9PiBgJHtpdGVtUnUoaWQpfSB4JHtufWApLmpvaW4oXCIsIFwiKSA6IFwiXCIpO1xuICAgICAgZW50cmllcy5wdXNoKFxuICAgICAgICBidXR0b24oXG4gICAgICAgICAgZG9uZSA/IFwiXHUyNzA1IFx1MDQyMVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDJcIiA6IFwiXHUyM0YzIFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbiAgICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgICB0dXJuSW5RdWVzdChwbGF5ZXIpO1xuICAgICAgICAgICAgYWdhaW4oKTtcbiAgICAgICAgICB9LFxuICAgICAgICAgIGRvbmUgPyBpY29uT2YoXCJtaW5lY3JhZnQ6ZW1lcmFsZFwiKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgKSxcbiAgICAgICk7XG4gICAgICBlbnRyaWVzLnB1c2goXG4gICAgICAgIGJ1dHRvbihcIlx1MjFBOSBcdTA0MUVcdTA0NDJcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYgXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzMFwiLCAoKSA9PiB7XG4gICAgICAgICAgc2F2ZVF1ZXN0KHBsYXllciwgdW5kZWZpbmVkKTtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENEQyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0FcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDUxXHUwNDNELlwiKTtcbiAgICAgICAgICBhZ2FpbigpO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICBlbnRyaWVzLnB1c2godGFpbCgpKTtcbiAgICAgIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNEXHVEQ0RDIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0QiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0MzhcIiwgYm9keSwgZW50cmllcyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9XG4gIGVudHJpZXMucHVzaChcbiAgICBidXR0b24oXG4gICAgICBcIlx1RDgzRFx1RENEQyBcdTA0MTJcdTA0MzdcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0MlwiLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBhY2NlcHRSYW5kb21RdWVzdChwbGF5ZXIpO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSxcbiAgICAgIGljb25PZihcImhzOmNvbnRyYWN0X2Jvb2tcIiksXG4gICAgKSxcbiAgKTtcbiAgZW50cmllcy5wdXNoKHRhaWwoKSk7XG4gIGJ1aWxkRm9ybShcbiAgICBwbGF5ZXIsXG4gICAgXCJcdUQ4M0RcdURDREMgXHUwNDFBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQzOFwiLFxuICAgIFwiXHUwMEE3N1x1MDQxQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0MzVcdTA0NDIuIFx1MDQxMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0M0VcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MjAxNCBcdTA0M0RcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzA6IFx1MDQzOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkuXCIsXG4gICAgZW50cmllcyxcbiAgKTtcbn1cbiIsICJpbXBvcnQgeyBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgQWN0aW9uRm9ybURhdGEgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXItdWlcIjtcbmltcG9ydCB7IGxvZ0Vycm9yIH0gZnJvbSBcIi4vZGlhZ1wiO1xuXG4vLyB2MS45IHNoYXJlZCBVSSBraXQ6IHNhZmUgaXRlbSBoZWxwZXJzIChvdmVyZmxvdyBkcm9wcyBvbiB0aGUgZ3JvdW5kKSxcbi8vIGFjdGlvbiBsaXN0cyBpbnN0ZWFkIG9mIGZyYWdpbGUgYnV0dG9uIGluZGljZXMgYW5kIGJ1c3ktZm9ybSByZXRyeS5cblxuZXhwb3J0IGNvbnN0IElURU1fUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIFwibWluZWNyYWZ0Om9ha19wbGFua3NcIjogXCJcdTA0MTRcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzhcIixcbiAgXCJtaW5lY3JhZnQ6Y29iYmxlc3RvbmVcIjogXCJcdTA0MTFcdTA0NDNcdTA0M0JcdTA0NEJcdTA0MzZcdTA0M0RcdTA0MzhcdTA0M0FcIixcbiAgXCJtaW5lY3JhZnQ6YXBwbGVcIjogXCJcdTA0MkZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6YnJlYWRcIjogXCJcdTA0MjVcdTA0M0JcdTA0MzVcdTA0MzFcIixcbiAgXCJtaW5lY3JhZnQ6d2hlYXRcIjogXCJcdTA0MUZcdTA0NDhcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NDZcdTA0MzBcIixcbiAgXCJtaW5lY3JhZnQ6aGF5X2Jsb2NrXCI6IFwiXHUwNDIxXHUwNDNEXHUwNDNFXHUwNDNGIFx1MDQ0MVx1MDQzNVx1MDQzRFx1MDQzMFwiLFxuICBcIm1pbmVjcmFmdDplbWVyYWxkXCI6IFwiXHUwNDE4XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDQwXHUwNDQzXHUwNDM0XCIsXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9hcHBsZVwiOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzNSBcdTA0NEZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0M0VcIixcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2NhcnJvdFwiOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NENcIixcbiAgXCJtaW5lY3JhZnQ6Y2Fycm90XCI6IFwiXHUwNDFDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDXCIsXG4gIFwibWluZWNyYWZ0OnN1Z2FyXCI6IFwiXHUwNDIxXHUwNDMwXHUwNDQ1XHUwNDMwXHUwNDQwXCIsXG4gIFwibWluZWNyYWZ0OmxlYXRoZXJcIjogXCJcdTA0MUFcdTA0M0VcdTA0MzZcdTA0MzBcIixcbiAgXCJtaW5lY3JhZnQ6c2FkZGxlXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXCIsXG4gIFwiaHM6b2F0c1wiOiBcIlx1MDQxRVx1MDQzMlx1MDQ1MVx1MDQ0MVwiLFxuICBcImhzOm9hdF9zZWVkc1wiOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0VcdTA0MzJcdTA0NDFcdTA0MzBcIixcbiAgXCJoczpvYXRfc2hlYWZcIjogXCJcdTA0MUVcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDNGXCIsXG4gIFwiaHM6b2F0X21hc2hcIjogXCJcdTA0MUVcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDM1XHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDNBXHUwNDMwXCIsXG4gIFwiaHM6Y2xvdmVyXCI6IFwiXHUwNDFBXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXCIsXG4gIFwiaHM6c3dlZXRfY2Fycm90XCI6IFwiXHUwNDIxXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0Q1wiLFxuICBcImhzOnN1Z2FyX2N1YmVcIjogXCJcdTA0MjFcdTA0MzBcdTA0NDVcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDNBXCIsXG4gIFwiaHM6cnllXCI6IFwiXHUwNDIwXHUwNDNFXHUwNDM2XHUwNDRDXCIsXG4gIFwiaHM6YmFybGV5XCI6IFwiXHUwNDJGXHUwNDQ3XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRDXCIsXG4gIFwiaHM6c3VuZmxvd2VyXCI6IFwiXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDQxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDQ1XCIsXG4gIFwiaHM6cnllX3NlZWRzXCI6IFwiXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNlx1MDQzOFwiLFxuICBcImhzOmJhcmxleV9zZWVkc1wiOiBcIlx1MDQyMVx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NEZcdTA0NDdcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NEZcIixcbiAgXCJoczpzdW5mbG93ZXJfc2VlZHNcIjogXCJcdTA0MjFcdTA0MzVcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDQxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDQ1XHUwNDMwXCIsXG4gIFwiaHM6Z3JhaW5fbWl4XCI6IFwiXHUwNDE3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQzRFx1MDQzQVx1MDQzMFwiLFxuICBcImhzOmhlcmJfYnVuZGxlXCI6IFwiXHUwNDFGXHUwNDQzXHUwNDQ3XHUwNDNFXHUwNDNBIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMlwiLFxuICBcImhzOndoaXBcIjogXCJcdTA0MjVcdTA0M0JcdTA0NEJcdTA0NDFcdTA0NDJcIixcbiAgXCJoczpsYXNzb1wiOiBcIlx1MDQxQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzRVwiLFxuICBcImhzOm15dGhpY19ob3JuXCI6IFwiXHUwNDFDXHUwNDM4XHUwNDQ0XHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQ0MFx1MDQzRVx1MDQzM1wiLFxuICBcImhzOmhvcnNlX3Njcm9sbFwiOiBcIlx1MDQyMVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQzRVx1MDQzQSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzlcIixcbiAgXCJoczpjb250cmFjdF9ib29rXCI6IFwiXHUwNDFBXHUwNDNEXHUwNDM4XHUwNDMzXHUwNDMwIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzRVx1MDQzMlwiLFxuICBcImhzOm5hbWVfYm9va1wiOiBcIlx1MDQxQVx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzhcdTA0NDdcdTA0MzVcdTA0M0FcIixcbiAgXCJoczpzYWRkbGVfbGFtcFwiOiBcIlx1MDQyNFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXCIsXG4gIFwiaHM6c2FkZGxlX3JhY2VcIjogXCJcdTA0MjFcdTA0M0FcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXCIsXG4gIFwiaHM6c2FkZGxlX2JhdHRsZVwiOiBcIlx1MDQxMVx1MDQzRVx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJoczpzYWRkbGVfcGFja1wiOiBcIlx1MDQxMlx1MDQ0Q1x1MDQ0RVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0M0VcIixcbiAgXCJoczpzYWRkbGVfcm95YWxcIjogXCJcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzJcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDM1XHUwNDM0XHUwNDNCXHUwNDNFXCIsXG4gIFwiaHM6Y29wcGVyX2hvcnNlc2hvZVwiOiBcIlx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcIixcbiAgXCJoczppcm9uX2hvcnNlc2hvZVwiOiBcIlx1MDQxNlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcIixcbiAgXCJoczpnb2xkX2hvcnNlc2hvZVwiOiBcIlx1MDQxN1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcIixcbiAgXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiOiBcIlx1MDQxMFx1MDQzQlx1MDQzQ1x1MDQzMFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcIixcbiAgXCJoczpuZXRoZXJpdGVfaG9yc2VzaG9lXCI6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFwiLFxuICBcImhzOndpbnRlcl9ob3JzZXNob2VcIjogXCJcdTA0MTdcdTA0MzhcdTA0M0NcdTA0M0RcdTA0NEZcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXCIsXG4gIFwiaHM6bGlnaHRfaG9yc2VzaG9lXCI6IFwiXHUwNDFCXHUwNDUxXHUwNDMzXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFwiLFxuICBcImhzOmNvcHBlcl9ob3JzZV9hcm1vclwiOiBcIlx1MDQxQ1x1MDQzNVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGXCIsXG4gIFwiaHM6ZW1lcmFsZF9ob3JzZV9hcm1vclwiOiBcIlx1MDQxOFx1MDQzN1x1MDQ0M1x1MDQzQ1x1MDQ0MFx1MDQ0M1x1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGXCIsXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCI6IFwiXHUwNDFEXHUwNDM1XHUwNDM3XHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEZcIixcbiAgXCJoczpjYXJ0XCI6IFwiXHUwNDEzXHUwNDQwXHUwNDQzXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzMFwiLFxuICBcImhzOmNhcnJpYWdlXCI6IFwiXHUwNDFGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwXHUwNDM2XHUwNDM4XHUwNDQwXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzMFwiLFxuICBcImhzOnBsb3dcIjogXCJcdTA0MUZcdTA0M0JcdTA0NDNcdTA0MzNcIixcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBpdGVtUnUodHlwZUlkOiBzdHJpbmcpOiBzdHJpbmcge1xuICBpZiAoSVRFTV9SVVt0eXBlSWRdKSByZXR1cm4gSVRFTV9SVVt0eXBlSWRdO1xuICBpZiAodHlwZUlkLnN0YXJ0c1dpdGgoXCJoczp2ZWx0cmFwX1wiKSkgcmV0dXJuIFwiXHUwNDEyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNGXCI7XG4gIHJldHVybiB0eXBlSWQucmVwbGFjZShcIm1pbmVjcmFmdDpcIiwgXCJcIikucmVwbGFjZShcImhzOlwiLCBcIlwiKTtcbn1cblxuLy8gUmVzb3VyY2UtcGFjayBpY29uIHBhdGggZm9yIGEga25vd24gaXRlbSAodW5kZWZpbmVkIHdoZW4gdGhlcmUgaXMgbm8gaWNvbikuXG5jb25zdCBJQ09OX0lEUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgXCJoczpvYXRzXCI6IFwiaHNfb2F0c1wiLFxuICBcImhzOm9hdF9zZWVkc1wiOiBcImhzX29hdF9zZWVkc1wiLFxuICBcImhzOm9hdF9zaGVhZlwiOiBcImhzX29hdF9zaGVhZlwiLFxuICBcImhzOm9hdF9tYXNoXCI6IFwiaHNfb2F0X21hc2hcIixcbiAgXCJoczpjbG92ZXJcIjogXCJoc19jbG92ZXJcIixcbiAgXCJoczpzd2VldF9jYXJyb3RcIjogXCJoc19zd2VldF9jYXJyb3RcIixcbiAgXCJoczpzdWdhcl9jdWJlXCI6IFwiaHNfc3VnYXJfY3ViZVwiLFxuICBcImhzOnJ5ZVwiOiBcImhzX3J5ZVwiLFxuICBcImhzOnJ5ZV9zZWVkc1wiOiBcImhzX3J5ZV9zZWVkc1wiLFxuICBcImhzOmJhcmxleVwiOiBcImhzX2JhcmxleVwiLFxuICBcImhzOmJhcmxleV9zZWVkc1wiOiBcImhzX2JhcmxleV9zZWVkc1wiLFxuICBcImhzOnN1bmZsb3dlclwiOiBcImhzX3N1bmZsb3dlclwiLFxuICBcImhzOnN1bmZsb3dlcl9zZWVkc1wiOiBcImhzX3N1bmZsb3dlcl9zZWVkc1wiLFxuICBcImhzOmdyYWluX21peFwiOiBcImhzX2dyYWluX21peFwiLFxuICBcImhzOmhlcmJfYnVuZGxlXCI6IFwiaHNfaGVyYl9idW5kbGVcIixcbiAgXCJoczp3aGlwXCI6IFwiaHNfd2hpcFwiLFxuICBcImhzOmxhc3NvXCI6IFwiaHNfbGFzc29cIixcbiAgXCJoczpteXRoaWNfaG9yblwiOiBcImhzX215dGhpY19ob3JuXCIsXG4gIFwiaHM6aG9yc2Vfc2Nyb2xsXCI6IFwiaHNfaG9yc2Vfc2Nyb2xsXCIsXG4gIFwiaHM6Y29udHJhY3RfYm9va1wiOiBcImhzX2NvbnRyYWN0X2Jvb2tcIixcbiAgXCJoczpuYW1lX2Jvb2tcIjogXCJoc19uYW1lX2Jvb2tcIixcbiAgXCJoczpzYWRkbGVfbGFtcFwiOiBcImhzX3NhZGRsZV9sYW1wXCIsXG4gIFwiaHM6c2FkZGxlX3JhY2VcIjogXCJoc19zYWRkbGVfcmFjZVwiLFxuICBcImhzOnNhZGRsZV9iYXR0bGVcIjogXCJoc19zYWRkbGVfYmF0dGxlXCIsXG4gIFwiaHM6c2FkZGxlX3BhY2tcIjogXCJoc19zYWRkbGVfcGFja1wiLFxuICBcImhzOnNhZGRsZV9yb3lhbFwiOiBcImhzX3NhZGRsZV9yb3lhbFwiLFxuICBcImhzOmNvcHBlcl9ob3JzZXNob2VcIjogXCJoc19jb3BwZXJfaG9yc2VzaG9lXCIsXG4gIFwiaHM6aXJvbl9ob3JzZXNob2VcIjogXCJoc19pcm9uX2hvcnNlc2hvZVwiLFxuICBcImhzOmdvbGRfaG9yc2VzaG9lXCI6IFwiaHNfZ29sZF9ob3JzZXNob2VcIixcbiAgXCJoczpkaWFtb25kX2hvcnNlc2hvZVwiOiBcImhzX2RpYW1vbmRfaG9yc2VzaG9lXCIsXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlc2hvZVwiOiBcImhzX25ldGhlcml0ZV9ob3JzZXNob2VcIixcbiAgXCJoczp3aW50ZXJfaG9yc2VzaG9lXCI6IFwiaHNfd2ludGVyX2hvcnNlc2hvZVwiLFxuICBcImhzOmxpZ2h0X2hvcnNlc2hvZVwiOiBcImhzX2xpZ2h0X2hvcnNlc2hvZVwiLFxuICBcImhzOmNvcHBlcl9ob3JzZV9hcm1vclwiOiBcImhzX2NvcHBlcl9ob3JzZV9hcm1vclwiLFxuICBcImhzOmVtZXJhbGRfaG9yc2VfYXJtb3JcIjogXCJoc19lbWVyYWxkX2hvcnNlX2FybW9yXCIsXG4gIFwiaHM6bmV0aGVyaXRlX2hvcnNlX2FybW9yXCI6IFwiaHNfbmV0aGVyaXRlX2hvcnNlX2FybW9yXCIsXG4gIC8vIHYxLjkuMTogb3duIGljb25zIGluIFJQICh0b29scy9nZW5fdWlfaWNvbnMucHkpIHNvIGV2ZXJ5IFVJIGljb24gcGF0aFxuICAvLyBleGlzdHMgaW4gcGFja3MvcmVzb3VyY2VfcGFjay90ZXh0dXJlcy9pdGVtcy8uXG4gIFwibWluZWNyYWZ0OmVtZXJhbGRcIjogXCJ1aV9lbWVyYWxkXCIsXG4gIFwibWluZWNyYWZ0OmFwcGxlXCI6IFwidWlfYXBwbGVcIixcbiAgXCJtaW5lY3JhZnQ6Z29sZGVuX2FwcGxlXCI6IFwidWlfZ29sZGVuX2FwcGxlXCIsXG4gIFwibWluZWNyYWZ0OmdvbGRlbl9jYXJyb3RcIjogXCJ1aV9nb2xkZW5fY2Fycm90XCIsXG4gIFwibWluZWNyYWZ0OmNhcnJvdFwiOiBcInVpX2NhcnJvdFwiLFxuICBcIm1pbmVjcmFmdDpicmVhZFwiOiBcInVpX2JyZWFkXCIsXG4gIFwibWluZWNyYWZ0OndoZWF0XCI6IFwidWlfd2hlYXRcIixcbiAgXCJtaW5lY3JhZnQ6bGVhdGhlclwiOiBcInVpX2xlYXRoZXJcIixcbiAgXCJtaW5lY3JhZnQ6c2FkZGxlXCI6IFwidWlfc2FkZGxlXCIsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gaWNvbk9mKHR5cGVJZDogc3RyaW5nKTogc3RyaW5nIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgaWQgPSBJQ09OX0lEU1t0eXBlSWRdO1xuICByZXR1cm4gaWQgPyBgdGV4dHVyZXMvaXRlbXMvJHtpZH1gIDogdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29udGFpbmVyT2YocGxheWVyOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIHJldHVybiBwbGF5ZXIuZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKT8uY29udGFpbmVyO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudEl0ZW0ocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgY29uc3QgYyA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gIGlmICghYykgcmV0dXJuIDA7XG4gIGxldCBuID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCAmJiBpdC50eXBlSWQgPT09IHR5cGVJZCkgbiArPSBpdC5hbW91bnQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0YWtlSXRlbShwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50OiBudW1iZXIpOiBib29sZWFuIHtcbiAgaWYgKGNvdW50SXRlbShwbGF5ZXIsIHR5cGVJZCkgPCBjb3VudCkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBjID0gY29udGFpbmVyT2YocGxheWVyKTtcbiAgaWYgKCFjKSByZXR1cm4gZmFsc2U7XG4gIGxldCBsZWZ0ID0gY291bnQ7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgYy5zaXplICYmIGxlZnQgPiAwOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaXQgPSBjLmdldEl0ZW0oaSk7XG4gICAgICBpZiAoIWl0IHx8IGl0LnR5cGVJZCAhPT0gdHlwZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgIH1cbiAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICByZXR1cm4gbGVmdCA9PT0gMDtcbn1cblxuLy8gdjEuOTogaWYgdGhlIGludmVudG9yeSBpcyBmdWxsLCB0aGUgbGVmdG92ZXIgaXMgZHJvcHBlZCBhdCB0aGUgcGxheWVyJ3Ncbi8vIGZlZXQgaW5zdGVhZCBvZiBkaXNhcHBlYXJpbmcuXG5leHBvcnQgZnVuY3Rpb24gZ2l2ZUl0ZW1PckRyb3AocGxheWVyOiBhbnksIHR5cGVJZDogc3RyaW5nLCBjb3VudCA9IDEpOiB2b2lkIHtcbiAgaWYgKGNvdW50IDw9IDApIHJldHVybjtcbiAgY29uc3QgYyA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gIGxldCBsZWZ0b3ZlcjogYW55ID0gdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGlmIChjKSBsZWZ0b3ZlciA9IGMuYWRkSXRlbShuZXcgSXRlbVN0YWNrKHR5cGVJZCwgY291bnQpKTtcbiAgICBlbHNlIGxlZnRvdmVyID0gbmV3IEl0ZW1TdGFjayh0eXBlSWQsIGNvdW50KTtcbiAgfSBjYXRjaCB7XG4gICAgbGVmdG92ZXIgPSB1bmRlZmluZWQ7XG4gIH1cbiAgY29uc3QgbGVmdCA9IHR5cGVvZiBsZWZ0b3Zlcj8uYW1vdW50ID09PSBcIm51bWJlclwiID8gbGVmdG92ZXIuYW1vdW50IDogMDtcbiAgaWYgKGxlZnQgPiAwKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5kaW1lbnNpb24uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2sobGVmdG92ZXIudHlwZUlkID8/IHR5cGVJZCwgbGVmdCksIHBsYXllci5sb2NhdGlvbik7XG4gICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5Py5zZXRBY3Rpb25CYXI/LihcIlx1RDgzQ1x1REY5MiBcdTA0MThcdTA0M0RcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNEIFx1MjAxNCBcdTA0M0JcdTA0MzhcdTA0NDhcdTA0M0RcdTA0MzVcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDNFIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnaXZlSXRlbShwbGF5ZXI6IGFueSwgdHlwZUlkOiBzdHJpbmcsIGNvdW50ID0gMSk6IHZvaWQge1xuICBnaXZlSXRlbU9yRHJvcChwbGF5ZXIsIHR5cGVJZCwgY291bnQpO1xufVxuXG4vLyAtLS0tIEZvcm1zIHdpdGggYWN0aW9uIGxpc3RzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgdHlwZSBVaUVudHJ5ID1cbiAgfCB7IGtpbmQ6IFwiYnV0dG9uXCI7IGxhYmVsOiBzdHJpbmc7IGljb24/OiBzdHJpbmc7IHJ1bjogKCkgPT4gdm9pZCB9XG4gIHwgeyBraW5kOiBcImxhYmVsXCI7IHRleHQ6IHN0cmluZyB9XG4gIHwgeyBraW5kOiBcImhlYWRlclwiOyB0ZXh0OiBzdHJpbmcgfVxuICB8IHsga2luZDogXCJkaXZpZGVyXCIgfTtcblxuZXhwb3J0IGZ1bmN0aW9uIGJ1dHRvbihsYWJlbDogc3RyaW5nLCBydW46ICgpID0+IHZvaWQsIGljb24/OiBzdHJpbmcpOiBVaUVudHJ5IHtcbiAgcmV0dXJuIHsga2luZDogXCJidXR0b25cIiwgbGFiZWwsIHJ1biwgaWNvbiB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFja0VudHJ5KHJ1bjogKCkgPT4gdm9pZCk6IFVpRW50cnkge1xuICByZXR1cm4geyBraW5kOiBcImJ1dHRvblwiLCBsYWJlbDogXCJcdTIxOTAgXHUwNDFEXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDM0XCIsIHJ1biB9O1xufVxuXG4vLyBTaG93cyBhIGZvcm0gYW5kIHJ1bnMgdGhlIG1hdGNoaW5nIGJ1dHRvbiBmcm9tIHRoZSBsaXN0IChubyBoYXJkLWNvZGVkXG4vLyBzZWwgPT09IE4pLiBCdXN5IGZvcm1zIHJldHJ5IGEgZmV3IHRpbWVzLCBhbGwgZXJyb3JzIGFyZSBjYXVnaHQuXG5leHBvcnQgZnVuY3Rpb24gc2hvd0Zvcm0ocGxheWVyOiBhbnksIGZvcm06IGFueSwgb25TZWxlY3Q6IChzZWw6IG51bWJlcikgPT4gdm9pZCk6IHZvaWQge1xuICBsZXQgYXR0ZW1wdHMgPSAwO1xuICBjb25zdCBvcGVuID0gKCkgPT4ge1xuICAgIGxldCBwcjogYW55O1xuICAgIHRyeSB7XG4gICAgICBwciA9IGZvcm0uc2hvdyhwbGF5ZXIpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKFwic2hvd0Zvcm1cIiwgZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghcHIgfHwgdHlwZW9mIHByLnRoZW4gIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuICAgIHByLnRoZW4oKHJlczogYW55KSA9PiB7XG4gICAgICBpZiAoIXJlcyB8fCByZXMuY2FuY2VsZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHNlbCA9IHJlcy5zZWxlY3Rpb247XG4gICAgICBpZiAodHlwZW9mIHNlbCAhPT0gXCJudW1iZXJcIikgcmV0dXJuO1xuICAgICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgb25TZWxlY3Qoc2VsKTtcbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgIGxvZ0Vycm9yKFwiZm9ybUFjdGlvblwiLCBlKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSkuY2F0Y2goKGVycjogYW55KSA9PiB7XG4gICAgICBjb25zdCBuYW1lID0gU3RyaW5nKGVycj8ubmFtZSA/PyBlcnIgPz8gXCJcIik7XG4gICAgICBpZiAobmFtZS5pbmNsdWRlcyhcIlVzZXJCdXN5XCIpICYmIGF0dGVtcHRzIDwgOCkge1xuICAgICAgICBhdHRlbXB0cysrO1xuICAgICAgICBzeXN0ZW0ucnVuVGltZW91dChvcGVuLCAxMCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH07XG4gIG9wZW4oKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRm9ybShwbGF5ZXI6IGFueSwgdGl0bGU6IHN0cmluZywgYm9keTogc3RyaW5nLCBlbnRyaWVzOiBVaUVudHJ5W10pOiB2b2lkIHtcbiAgY29uc3QgZm9ybSA9IG5ldyBBY3Rpb25Gb3JtRGF0YSgpLnRpdGxlKHRpdGxlKTtcbiAgaWYgKGJvZHkgJiYgYm9keS5sZW5ndGggPiAwKSBmb3JtLmJvZHkoYm9keSk7XG4gIGNvbnN0IGJ1dHRvbnM6IEFycmF5PHsgbGFiZWw6IHN0cmluZzsgcnVuOiAoKSA9PiB2b2lkIH0+ID0gW107XG4gIGZvciAoY29uc3QgZSBvZiBlbnRyaWVzKSB7XG4gICAgaWYgKGUua2luZCA9PT0gXCJidXR0b25cIikge1xuICAgICAgYnV0dG9ucy5wdXNoKGUpO1xuICAgICAgaWYgKGUuaWNvbikgZm9ybS5idXR0b24oZS5sYWJlbCwgZS5pY29uKTtcbiAgICAgIGVsc2UgZm9ybS5idXR0b24oZS5sYWJlbCk7XG4gICAgfSBlbHNlIGlmIChlLmtpbmQgPT09IFwibGFiZWxcIikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZm9ybS5sYWJlbChlLnRleHQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGZvcm0uYm9keShgXFxuJHtlLnRleHR9YCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChlLmtpbmQgPT09IFwiaGVhZGVyXCIpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZvcm0uaGVhZGVyKGUudGV4dCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgZm9ybS5ib2R5KGBcXG5cdTAwQTdsJHtlLnRleHR9YCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZvcm0uZGl2aWRlcigpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBzaG93Rm9ybShwbGF5ZXIsIGZvcm0sIChzZWwpID0+IHtcbiAgICBjb25zdCBiID0gYnV0dG9uc1tzZWxdO1xuICAgIGlmIChiKSBiLnJ1bigpO1xuICB9KTtcbn1cblxuLy8gLS0tLSBEaXJlY3Rpb24gaGVscGVycyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIGRpc3RUbyhhOiBhbnksIGI6IGFueSk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLnNxcnQoKGEueCAtIGIueCkgKiogMiArIChhLnkgLSBiLnkpICoqIDIgKyAoYS56IC0gYi56KSAqKiAyKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRpcmVjdGlvbldvcmQoZnJvbTogYW55LCB0bzogYW55KTogc3RyaW5nIHtcbiAgY29uc3QgZHggPSB0by54IC0gZnJvbS54O1xuICBjb25zdCBkeiA9IHRvLnogLSBmcm9tLno7XG4gIGNvbnN0IGFuZyA9IChNYXRoLmF0YW4yKGR4LCAtZHopICogMTgwKSAvIE1hdGguUEk7XG4gIGNvbnN0IGlkeCA9IE1hdGgucm91bmQoKChhbmcgKyAzNjApICUgMzYwKSAvIDQ1KSAlIDg7XG4gIHJldHVybiBbXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcIiwgXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIsIFwiXHUwNDMyXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBXCIsIFwiXHUwNDRFXHUwNDMzXHUwNDNFLVx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQVwiLCBcIlx1MDQ0RVx1MDQzM1wiLCBcIlx1MDQ0RVx1MDQzM1x1MDQzRS1cdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIiwgXCJcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzRcIiwgXCJcdTA0NDFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0UtXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XCJdW2lkeF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkaXJlY3Rpb25BcnJvdyhmcm9tOiBhbnksIHRvOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBkeCA9IHRvLnggLSBmcm9tLng7XG4gIGNvbnN0IGR6ID0gdG8ueiAtIGZyb20uejtcbiAgY29uc3QgYW5nID0gKE1hdGguYXRhbjIoZHgsIC1keikgKiAxODApIC8gTWF0aC5QSTtcbiAgY29uc3QgaWR4ID0gTWF0aC5yb3VuZCgoKGFuZyArIDM2MCkgJSAzNjApIC8gNDUpICUgODtcbiAgcmV0dXJuIFtcIlx1MjE5MVwiLCBcIlx1MjE5N1wiLCBcIlx1MjE5MlwiLCBcIlx1MjE5OFwiLCBcIlx1MjE5M1wiLCBcIlx1MjE5OVwiLCBcIlx1MjE5MFwiLCBcIlx1MjE5NlwiXVtpZHhdO1xufVxuIiwgImltcG9ydCB7IHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5cbi8vIERpYWdub3N0aWNzOiBldmVyeSBjYXVnaHQgZXJyb3IgaXMgY291bnRlZCBhbmQgd3JpdHRlbiB0byB0aGUgY29udGVudCBsb2cuXG4vLyBUaGUgbGFzdCBlcnJvcnMgY2FuIGJlIHNob3duIHRvIGEgcGxheWVyIHdpdGggL3NjcmlwdGV2ZW50IGhzOmRpYWcuXG5cbmNvbnN0IE1BWF9SRUNFTlQgPSA0MDtcbmNvbnN0IHJlY2VudDogc3RyaW5nW10gPSBbXTtcbmNvbnN0IGNvdW50cyA9IG5ldyBNYXA8c3RyaW5nLCB7IG46IG51bWJlcjsgbGFzdDogbnVtYmVyIH0+KCk7XG5sZXQgdG90YWwgPSAwO1xuXG5leHBvcnQgZnVuY3Rpb24gbG9nRXJyb3IoY29udGV4dDogc3RyaW5nLCBlcnI6IHVua25vd24pOiB2b2lkIHtcbiAgdG90YWwrKztcbiAgbGV0IG1zZzogc3RyaW5nO1xuICBpZiAoZXJyIGluc3RhbmNlb2YgRXJyb3IpIG1zZyA9IGAke2Vyci5uYW1lfTogJHtlcnIubWVzc2FnZX1gO1xuICBlbHNlIHtcbiAgICB0cnkge1xuICAgICAgbXNnID0gdHlwZW9mIGVyciA9PT0gXCJzdHJpbmdcIiA/IGVyciA6IEpTT04uc3RyaW5naWZ5KGVycik7XG4gICAgfSBjYXRjaCB7XG4gICAgICBtc2cgPSBTdHJpbmcoZXJyKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFtc2cpIG1zZyA9IFwidW5rbm93biBlcnJvclwiO1xuICBjb25zdCBrZXkgPSBgJHtjb250ZXh0fXwke21zZ31gO1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCByZWMgPSBjb3VudHMuZ2V0KGtleSkgPz8geyBuOiAwLCBsYXN0OiAwIH07XG4gIHJlYy5uKys7XG4gIGNvdW50cy5zZXQoa2V5LCByZWMpO1xuICAvLyBMb2cgdGhlIGZpcnN0IDMgaGl0cyBhbmQgdGhlbiBhdCBtb3N0IG9uZSBldmVyeSAzMCBzZWNvbmRzIHBlciB1bmlxdWUgZXJyb3IuXG4gIGlmIChyZWMubiA8PSAzIHx8IG5vdyAtIHJlYy5sYXN0ID4gMzAwMDApIHtcbiAgICByZWMubGFzdCA9IG5vdztcbiAgICBjb25zdCBsaW5lID0gYFske25ldyBEYXRlKG5vdykudG9JU09TdHJpbmcoKX1dICR7Y29udGV4dH06ICR7bXNnfWA7XG4gICAgcmVjZW50LnB1c2gobGluZSk7XG4gICAgaWYgKHJlY2VudC5sZW5ndGggPiBNQVhfUkVDRU5UKSByZWNlbnQuc2hpZnQoKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYyA9IChnbG9iYWxUaGlzIGFzIGFueSkuY29uc29sZTtcbiAgICAgIGlmIChjICYmIHR5cGVvZiBjLndhcm4gPT09IFwiZnVuY3Rpb25cIikgYy53YXJuKGBbaHM6ZGlhZ10gJHtsaW5lfWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gY29uc29sZSBpcyBub3QgYXZhaWxhYmxlIG9uIHNvbWUgaG9zdHNcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVycm9yVG90YWwoKTogbnVtYmVyIHtcbiAgcmV0dXJuIHRvdGFsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjZW50RXJyb3JzKGxpbWl0ID0gMTApOiBzdHJpbmdbXSB7XG4gIHJldHVybiByZWNlbnQuc2xpY2UoLWxpbWl0KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlbmREaWFnKHBsYXllcjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGluZXMgPSByZWNlbnRFcnJvcnMoMTApO1xuICAgIGlmIChsaW5lcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3YVtoczpkaWFnXSBcdTAwQTdyXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNFXHUwNDNBIFx1MDQzRFx1MDQzNVx1MDQ0Mi4gXHUwNDEyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0uYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHBsYXllci5zZW5kTWVzc2FnZShgXHUwMEE3NltoczpkaWFnXSBcdTAwQTdyXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCAoXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzMlx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzRTogJHt0b3RhbH0pOlxcblx1MDBBNzcke2xpbmVzLmpvaW4oXCJcXG5cdTAwQTc3XCIpfWApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJzZW5kRGlhZ1wiLCBlKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2FmZUhhbmRsZXI8RT4oY29udGV4dDogc3RyaW5nLCBoYW5kbGVyOiAoZXY6IEUpID0+IHZvaWQpOiAoZXY6IEUpID0+IHZvaWQge1xuICByZXR1cm4gKGV2OiBFKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGhhbmRsZXIoZXYpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxvZ0Vycm9yKGNvbnRleHQsIGUpO1xuICAgIH1cbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhZmVUaWNrKGNvbnRleHQ6IHN0cmluZywgZm46ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBmbigpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoY29udGV4dCwgZSk7XG4gIH1cbn1cblxuZXhwb3J0IHsgd29ybGQgfTtcbiIsICJpbXBvcnQgeyBCUkVFRFMgfSBmcm9tIFwiLi9icmVlZHNcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IGJhY2tFbnRyeSwgYnVpbGRGb3JtLCBidXR0b24gfSBmcm9tIFwiLi91aV9raXRcIjtcblxuZXhwb3J0IGludGVyZmFjZSBBY2hEZWYge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBkZXNjOiBzdHJpbmc7XG4gIHhwOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBBQ0hJRVZFTUVOVFM6IEFjaERlZltdID0gW1xuICB7IGlkOiBcImZpcnN0X3JpZGVcIiwgdGl0bGU6IFwiXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzN1x1MDQzMFx1MDQzNVx1MDQzN1x1MDQzNFwiLCBkZXNjOiBcIlx1MDQyMVx1MDQ0Rlx1MDQzNFx1MDQ0QyBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy5cIiwgeHA6IDE1IH0sXG4gIHsgaWQ6IFwidGh1bmRlclwiLCB0aXRsZTogXCJcdTA0MUVcdTA0NDFcdTA0MzVcdTA0MzRcdTA0M0JcdTA0MzBcdTA0M0IgXHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNDLVx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RlwiLCBkZXNjOiBcIlx1MDQxRVx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzMFx1MDQzOSBcdTA0M0NcdTA0MzhcdTA0NDRcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNBXHUwNDQzXHUwNDNEXHUwNDMwLlwiLCB4cDogNTAgfSxcbiAgeyBpZDogXCJ0YW1lclwiLCB0aXRsZTogXCJcdTA0MUZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0MzhcdTA0M0IgXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0QlwiLCBkZXNjOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzOCAxMCBcdTA0M0VcdTA0MzFcdTA0NEJcdTA0NDdcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM0IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOS5cIiwgeHA6IDE1MCB9LFxuICB7IGlkOiBcInJlYXJcIiwgdGl0bGU6IFwiXHUwNDFEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QlwiLCBkZXNjOiBcIlx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzQ1x1MDQzOCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQ0Qlx1MDQzMVx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDM1LlwiLCB4cDogMjAgfSxcbiAgeyBpZDogXCJicmVlZGVyXCIsIHRpdGxlOiBcIlx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0VcdTA0M0FcIiwgZGVzYzogXCJcdTA0MUZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0NDdcdTA0MzggXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDUxXHUwNDNEXHUwNDNBXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzRcdTA0MzJcdTA0NDNcdTA0NDUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM1XHUwNDM5LlwiLCB4cDogNDAgfSxcbiAgeyBpZDogXCJjYXJ0XCIsIHRpdGxlOiBcIlx1MDQxQVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzRFwiLCBkZXNjOiBcIlx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzNVx1MDQzRlx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0FcdTA0NDMgXHUwNDNBIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIiwgeHA6IDI1IH0sXG4gIHsgaWQ6IFwiZm9hbF9mb3VuZFwiLCB0aXRsZTogXCJcdTA0MjFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDM2XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDRGXHUwNDQyXCIsIGRlc2M6IFwiXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NTFcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQ0My5cIiwgeHA6IDMwIH0sXG4gIHsgaWQ6IFwidHJhZGVyXCIsIHRpdGxlOiBcIlx1MDQyMlx1MDQzRVx1MDQ0MFx1MDQzM1x1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0NlwiLCBkZXNjOiBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzMFx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDExXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ3XHUwNDM1XHUwNDNDXHUwNDQzIFx1MDQxQVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0My5cIiwgeHA6IDMwIH0sXG4gIHsgaWQ6IFwibGVnZW5kXCIsIHRpdGxlOiBcIlx1MDQxQlx1MDQzNVx1MDQzM1x1MDQzNVx1MDQzRFx1MDQzNFx1MDQzMCBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NEVcdTA0NDhcdTA0M0RcdTA0MzhcIiwgZGVzYzogXCJcdTA0MjFcdTA0M0VcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYuXCIsIHhwOiAxMDAgfSxcbl07XG5cbmNvbnN0IE5PUk1BTF9CUkVFRF9JRFMgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCkubWFwKChiKSA9PiBiLmlkKTtcblxuZnVuY3Rpb24gbG9hZChwbGF5ZXI6IGFueSk6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBwbGF5ZXIuZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIHt9O1xuICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgcmV0dXJuIGRhdGEgJiYgdHlwZW9mIGRhdGEgPT09IFwib2JqZWN0XCIgPyBkYXRhIDoge307XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7fTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlKHBsYXllcjogYW55LCBkYXRhOiBSZWNvcmQ8c3RyaW5nLCBib29sZWFuPik6IHZvaWQge1xuICB0cnkge1xuICAgIHBsYXllci5zZXREeW5hbWljUHJvcGVydHkoUy5LLmFjaCwgSlNPTi5zdHJpbmdpZnkoZGF0YSkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGFzQWNoKHBsYXllcjogYW55LCBpZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiBsb2FkKHBsYXllcilbaWRdID09PSB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ3JhbnQocGxheWVyOiBhbnksIGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFwbGF5ZXIgfHwgdHlwZW9mIHBsYXllci5nZXREeW5hbWljUHJvcGVydHkgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuICBjb25zdCBkZWYgPSBBQ0hJRVZFTUVOVFMuZmluZCgoYSkgPT4gYS5pZCA9PT0gaWQpO1xuICBpZiAoIWRlZikgcmV0dXJuO1xuICBjb25zdCBkYXRhID0gbG9hZChwbGF5ZXIpO1xuICBpZiAoZGF0YVtpZF0pIHJldHVybjtcbiAgZGF0YVtpZF0gPSB0cnVlO1xuICBzYXZlKHBsYXllciwgZGF0YSk7XG4gIHRyeSB7XG4gICAgcGxheWVyLmFkZEV4cGVyaWVuY2UoZGVmLnhwKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgdHJ5IHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNDXHVERkM2IFx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogJHtkZWYudGl0bGV9ICgrJHtkZWYueHB9IFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzMClgKTtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLmxldmVsdXBcIik7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChpZCAhPT0gXCJsZWdlbmRcIikge1xuICAgIGNvbnN0IHRvdGFsID0gQUNISUVWRU1FTlRTLmZpbHRlcigoYSkgPT4gYS5pZCAhPT0gXCJsZWdlbmRcIikuZXZlcnkoKGEpID0+IGxvYWQocGxheWVyKVthLmlkXSA9PT0gdHJ1ZSk7XG4gICAgaWYgKHRvdGFsKSBncmFudChwbGF5ZXIsIFwibGVnZW5kXCIpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRhbWVkQnJlZWRzKHBsYXllcjogYW55KTogc3RyaW5nW10ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHBsYXllci5nZXREeW5hbWljUHJvcGVydHkoUy5LLmJyZWVkcykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIHJldHVybiBBcnJheS5pc0FycmF5KGFycikgPyBhcnIuZmlsdGVyKCh4KSA9PiB0eXBlb2YgeCA9PT0gXCJzdHJpbmdcIikgOiBbXTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRUYW1lZEJyZWVkKHBsYXllcjogYW55LCBicmVlZElkOiBzdHJpbmcgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgaWYgKCFwbGF5ZXIgfHwgIWJyZWVkSWQpIHJldHVybjtcbiAgaWYgKCFOT1JNQUxfQlJFRURfSURTLmluY2x1ZGVzKGJyZWVkSWQpKSByZXR1cm47XG4gIGNvbnN0IGxpc3QgPSB0YW1lZEJyZWVkcyhwbGF5ZXIpO1xuICBpZiAobGlzdC5pbmNsdWRlcyhicmVlZElkKSkgcmV0dXJuO1xuICBsaXN0LnB1c2goYnJlZWRJZCk7XG4gIHRyeSB7XG4gICAgcGxheWVyLnNldER5bmFtaWNQcm9wZXJ0eShTLksuYnJlZWRzLCBKU09OLnN0cmluZ2lmeShsaXN0KSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIGlmIChOT1JNQUxfQlJFRURfSURTLmV2ZXJ5KChpZCkgPT4gbGlzdC5pbmNsdWRlcyhpZCkpKSBncmFudChwbGF5ZXIsIFwidGFtZXJcIik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRSaWRlKHBsYXllcjogYW55LCBicjogeyBpZD86IHN0cmluZzsgbXl0aGljYWw/OiBib29sZWFuIH0gfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgZ3JhbnQocGxheWVyLCBcImZpcnN0X3JpZGVcIik7XG4gIGlmIChiciAmJiBici5teXRoaWNhbCkgZ3JhbnQocGxheWVyLCBcInRodW5kZXJcIik7XG4gIGlmIChiciAmJiBici5pZCkgcmVjb3JkVGFtZWRCcmVlZChwbGF5ZXIsIGJyLmlkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wZW5BY2hpZXZlbWVudHNNZW51KHBsYXllcjogYW55LCBiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICBjb25zdCBkYXRhID0gbG9hZChwbGF5ZXIpO1xuICBjb25zdCBsaW5lcyA9IEFDSElFVkVNRU5UUy5tYXAoKGEpID0+IGAke2RhdGFbYS5pZF0gPyBcIlx1MDBBN2FcdTI3MTRcIiA6IFwiXHUwMEE3N1x1MjcxNlwifSBcdTAwQTdmJHthLnRpdGxlfSBcdTAwQTc3KCske2EueHB9IFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzMClcXG5cdTAwQTc3ICAgJHthLmRlc2N9YCk7XG4gIGNvbnN0IGRvbmUgPSBBQ0hJRVZFTUVOVFMuZmlsdGVyKChhKSA9PiBkYXRhW2EuaWRdKS5sZW5ndGg7XG4gIGNvbnN0IGJvZHkgPSBgXHUwMEE3N1x1MDQxMlx1MDQ0Qlx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRTogXHUwMEE3ZSR7ZG9uZX0vJHtBQ0hJRVZFTUVOVFMubGVuZ3RofSAgJHtTLmJhcihkb25lLCBBQ0hJRVZFTUVOVFMubGVuZ3RoLCAxMCl9XFxuXFxuJHtsaW5lcy5qb2luKFwiXFxuXCIpfWA7XG4gIGJ1aWxkRm9ybShwbGF5ZXIsIFwiXHVEODNDXHVERkM2IFx1MDQxNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RlwiLCBib2R5LCBiYWNrID8gW2JhY2tFbnRyeShiYWNrKV0gOiBbYnV0dG9uKFwiT0tcIiwgKCkgPT4gdW5kZWZpbmVkKV0pO1xufVxuIiwgImltcG9ydCB7IHdvcmxkLCBzeXN0ZW0sIEl0ZW1TdGFjayB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0IHsgTW9kYWxGb3JtRGF0YSB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlci11aVwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgb3BlbkFjaGlldmVtZW50c01lbnUgfSBmcm9tIFwiLi9hY2hpZXZlbWVudHNcIjtcbmltcG9ydCB7XG4gIGJhY2tFbnRyeSxcbiAgYnVpbGRGb3JtLFxuICBidXR0b24sXG4gIGNvbnRhaW5lck9mLFxuICBnaXZlSXRlbSxcbiAgaWNvbk9mLFxuICBpdGVtUnUsXG4gIHNob3dGb3JtLFxufSBmcm9tIFwiLi91aV9raXRcIjtcblxuLy8gS2VlcHMgdmlzdWFsIHByb3BlcnRpZXMgb2YgdGhlIGhvcnNlIGluIHN5bmMgd2l0aCBpdHMgZ2VhciBmb3IgdGhlIHJlc291cmNlIHBhY2suXG5leHBvcnQgZnVuY3Rpb24gc3luY0hvcnNlVmlzdWFscyhoOiBhbnkpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2dCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDE2LCBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy52ZWx0cmFwLCAwKSkpKTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOnZlbHRyYXBcIikgIT09IHZ0KSBoLnNldFByb3BlcnR5KFwiaHM6dmVsdHJhcFwiLCB2dCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHRyeSB7XG4gICAgY29uc3QgbGFtcCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5sYW1wKSA9PT0gdHJ1ZTtcbiAgICBpZiAoaC5nZXRQcm9wZXJ0eShcImhzOmxhbXBcIikgIT09IGxhbXApIGguc2V0UHJvcGVydHkoXCJoczpsYW1wXCIsIGxhbXApO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIGxldCBiYWdzID0gZmFsc2U7XG4gICAgY29uc3QgaW52OiBhbnkgPSBoLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDppbnZlbnRvcnlcIik7XG4gICAgYmFncyA9IGludj8uY29udGFpbmVyPy5nZXRJdGVtPy4oMCk/LnR5cGVJZCA9PT0gXCJoczpzYWRkbGVfcGFja1wiO1xuICAgIGlmIChoLmdldFByb3BlcnR5KFwiaHM6YmFnc1wiKSAhPT0gYmFncykgaC5zZXRQcm9wZXJ0eShcImhzOmJhZ3NcIiwgYmFncyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTmFtZSBib29rIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmZ1bmN0aW9uIG5hbWVIb3JzZShwbGF5ZXI6IGFueSwgaDogYW55LCBhZ2FpbjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICBjb25zdCBjdXIgPSAoKGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5uYW1lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/IChoLm5hbWVUYWcgfHwgUy5icmVlZExhYmVsKGgpKSkuc2xpY2UoMCwgMzIpO1xuICBjb25zdCBtZiA9IG5ldyBNb2RhbEZvcm1EYXRhKClcbiAgICAudGl0bGUoXCJcdTI3MEYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOFwiKVxuICAgIC50ZXh0RmllbGQoXCJcdTA0MUFcdTA0M0JcdTA0MzhcdTA0NDdcdTA0M0FcdTA0MzAgKFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRSBcdTIwMTQgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0NEMpXCIsIFwiXHUwNDFEXHUwNDMwXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQwOiBcdTA0MTJcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcIiwgeyBkZWZhdWx0VmFsdWU6IGN1ciB9KVxuICAgIC5zdWJtaXRCdXR0b24oXCJcdTA0MjFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDJcdTA0NENcIik7XG4gIGxldCBwcjogYW55O1xuICB0cnkge1xuICAgIHByID0gbWYuc2hvdyhwbGF5ZXIpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgcHIudGhlbigocjogYW55KSA9PiB7XG4gICAgaWYgKCFyIHx8IHIuY2FuY2VsZWQpIHJldHVybjtcbiAgICBjb25zdCBuYW1lID0gU3RyaW5nKHIuZm9ybVZhbHVlcz8uWzBdID8/IFwiXCIpLnRyaW0oKS5zbGljZSgwLCAzMik7XG4gICAgaWYgKG5hbWUubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgc3lzdGVtLnJ1bigoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSwgbmFtZSk7XG4gICAgICAgIGgubmFtZVRhZyA9IG5hbWU7XG4gICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDRDYgXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzMDogJHtuYW1lfWApO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLm9yYlwiKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIGFnYWluKCk7XG4gICAgfSk7XG4gIH0pLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuTmFtZUJvb2tNZW51KHBsYXllcjogYW55KTogdm9pZCB7XG4gIGJ1aWxkRm9ybShcbiAgICBwbGF5ZXIsXG4gICAgXCJcdUQ4M0RcdURDRDYgXHUwNDFBXHUwNDNEXHUwNDM4XHUwNDMzXHUwNDMwIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQzQVwiLFxuICAgIFwiXHUwMEE3N1x1MDQxNFx1MDQzMFx1MDQzOSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0My4gXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0NDBcdTA0M0VcdTA0MzRcdTA0M0VcdTA0NDFcdTA0M0JcdTA0M0VcdTA0MzJcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDNEXHUwNDRCIFx1MDQzMiBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4Llxcblx1MDBBNzdcdTA0MUFcdTA0NDBcdTA0MzhcdTA0M0FcdTA0M0RcdTA0MzggXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzIFx1MDQzMiBcdTA0NDdcdTA0MzBcdTA0NDIgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MjAxNCBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDMxXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDQyLlwiLFxuICAgIFtcbiAgICAgIGJ1dHRvbihcbiAgICAgICAgXCJcdTI3MEYgXHUwNDE0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDXCIsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBob3JzZXMgPSBwbGF5ZXIuZGltZW5zaW9uLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHBsYXllci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDgsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIGhvcnNlcyA9IFtdO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBoID0gaG9yc2VzLmZpbmQoKGU6IGFueSkgPT4gUy5pc1RhbWVkKGUpKSA/PyBob3JzZXNbMF07XG4gICAgICAgICAgaWYgKCFoKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1RENENiBcdTA0MjBcdTA0NEZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOC5cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIG5hbWVIb3JzZShwbGF5ZXIsIGgsICgpID0+IG9wZW5OYW1lQm9va01lbnUocGxheWVyKSk7XG4gICAgICAgIH0sXG4gICAgICAgIGljb25PZihcImhzOm5hbWVfYm9va1wiKSxcbiAgICAgICksXG4gICAgICBidXR0b24oXCJcdUQ4M0NcdURGQzYgXHUwNDE0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIsICgpID0+IG9wZW5BY2hpZXZlbWVudHNNZW51KHBsYXllciwgKCkgPT4gb3Blbk5hbWVCb29rTWVudShwbGF5ZXIpKSksXG4gICAgICBidXR0b24oXCJcdTI3MTYgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIsICgpID0+IHVuZGVmaW5lZCksXG4gICAgXSxcbiAgKTtcbn1cblxuLy8gLS0tLSBWZWx0cmFwIChibGFua2V0KSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZXhwb3J0IGZ1bmN0aW9uIGVxdWlwVmVsdHJhcChwbGF5ZXI6IGFueSwgaDogYW55LCBpdGVtSWQ6IHN0cmluZywgY29uc3VtZTogKCkgPT4gdm9pZCk6IGJvb2xlYW4ge1xuICBjb25zdCBpZHggPSBTLnZlbHRyYXBJbmRleChpdGVtSWQpO1xuICBpZiAoaWR4IDw9IDApIHJldHVybiBmYWxzZTtcbiAgaWYgKCFTLmlzVGFtZWQoaCkpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1RERFMyBcdTA0MjFcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Qy5cIik7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnZlbHRyYXAsIGlkeCk7XG4gIHN5bmNIb3JzZVZpc3VhbHMoaCk7XG4gIGNvbnN1bWUoKTtcbiAgdHJ5IHtcbiAgICBwbGF5ZXIucGxheVNvdW5kKFwibW9iLmhvcnNlLmxlYXRoZXJcIik7XG4gICAgcGxheWVyLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjUsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRVx1RERFMyBcdTA0MTJcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0YgXHUwNDNEXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDQyIFx1MDQzRFx1MDQzMCAke1MuZW50aXR5TmFtZShoKX0uYCk7XG4gIHJldHVybiB0cnVlO1xufVxuXG4vLyAtLS0tIFNhZGRsZSBiYWdzICgyNyBzbG90cykgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgQmFnSXRlbSB7XG4gIGlkOiBzdHJpbmc7XG4gIG46IG51bWJlcjtcbn1cblxuY29uc3QgQkFHX1NMT1RTID0gMjc7XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWdzT2YoaDogYW55KTogQmFnSXRlbVtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuYmFncykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgY29uc3QgYXJyID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSByZXR1cm4gW107XG4gICAgcmV0dXJuIGFyci5maWx0ZXIoKGUpID0+IGUgJiYgdHlwZW9mIGUuaWQgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIGUubiA9PT0gXCJudW1iZXJcIikuc2xpY2UoMCwgQkFHX1NMT1RTKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhdmVCYWdzKGg6IGFueSwgbGlzdDogQmFnSXRlbVtdKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmJhZ3MsIGxpc3QubGVuZ3RoID4gMCA/IEpTT04uc3RyaW5naWZ5KGxpc3Quc2xpY2UoMCwgQkFHX1NMT1RTKSkgOiB1bmRlZmluZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG4vLyBVc2VkIGJ5IHRoZSBtYXJrZXQgd2hlbiBhIGhvcnNlIGlzIHNvbGQ6IGl0cyBiYWcgaXRlbXMgZ28gYmFjayB0byB0aGUgcGxheWVyLlxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyQmFncyhoOiBhbnkpOiBCYWdJdGVtW10ge1xuICBjb25zdCBsaXN0ID0gYmFnc09mKGgpO1xuICBzYXZlQmFncyhoLCBbXSk7XG4gIHJldHVybiBsaXN0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gb3BlbkJhZ3NNZW51KHBsYXllcjogYW55LCBoOiBhbnksIGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gIGNvbnN0IGxpc3QgPSBiYWdzT2YoaCk7XG4gIGNvbnN0IGhhc1BhY2sgPSAoKCkgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpbnY6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICAgIHJldHVybiBpbnY/LmNvbnRhaW5lcj8uZ2V0SXRlbT8uKDApPy50eXBlSWQgPT09IFwiaHM6c2FkZGxlX3BhY2tcIjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH0pKCk7XG4gIGlmICghaGFzUGFjayAmJiBsaXN0Lmxlbmd0aCA9PT0gMCkge1xuICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERjkyIFx1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzggXHUwNDEyXHUwNDRDXHUwNDRFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzNVx1MDQzNFx1MDQzQlx1MDQzRSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0QyAyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNBLlwiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgYWdhaW4gPSAoKSA9PiBvcGVuQmFnc01lbnUocGxheWVyLCBoLCBiYWNrKTtcbiAgY29uc3QgYm9keSA9XG4gICAgYFx1MDBBNzdcdTA0MUJcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0NEM6IFx1MDBBN2Yke1MuZW50aXR5TmFtZShoKX1cXG5gICtcbiAgICBgXHUwMEE3N1x1MDQyMVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0MzdcdTA0MzBcdTA0M0RcdTA0NEZcdTA0NDJcdTA0M0U6IFx1MDBBN2Uke2xpc3QubGVuZ3RofS8ke0JBR19TTE9UU30gICR7Uy5iYXIobGlzdC5sZW5ndGgsIEJBR19TTE9UUywgMTApfVxcbmAgK1xuICAgIFwiXHUwMEE3N1x1MDQxRFx1MDQzMFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDM3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQ0My4gXHUwNDFCXHUwNDM4XHUwNDQ4XHUwNDNEXHUwNDM1XHUwNDM1IFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0M0VcdTA0M0MgXHUwNDM4XHUwNDNEXHUwNDMyXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM1IFx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDM1XHUwNDNDXHUwNDNCXHUwNDRFLlwiO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCBiID0gbGlzdFtpXTtcbiAgICBlbnRyaWVzLnB1c2goXG4gICAgICBidXR0b24oYFx1MDQxN1x1MDQzMFx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QzogJHtpdGVtUnUoYi5pZCl9IHgke2Iubn1gLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGN1ciA9IGJhZ3NPZihoKTtcbiAgICAgICAgY29uc3QgZW50cnkgPSBjdXJbaV07XG4gICAgICAgIGlmICghZW50cnkpIHJldHVybjtcbiAgICAgICAgY3VyLnNwbGljZShpLCAxKTtcbiAgICAgICAgc2F2ZUJhZ3MoaCwgY3VyKTtcbiAgICAgICAgZ2l2ZUl0ZW0ocGxheWVyLCBlbnRyeS5pZCwgZW50cnkubik7XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSwgaWNvbk9mKGIuaWQpKSxcbiAgICApO1xuICB9XG4gIGVudHJpZXMucHVzaChcbiAgICBidXR0b24oXG4gICAgICBcIlx1RDgzRFx1RENFNSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0MzhcIixcbiAgICAgICgpID0+IHtcbiAgICAgICAgY29uc3QgY3VyID0gYmFnc09mKGgpO1xuICAgICAgICBjb25zdCBpbnYgPSBjb250YWluZXJPZihwbGF5ZXIpO1xuICAgICAgICBjb25zdCBpZHggPSBwbGF5ZXIuc2VsZWN0ZWRTbG90SW5kZXg7XG4gICAgICAgIGNvbnN0IGhlbGQgPSBpbnY/LmdldEl0ZW0oaWR4KTtcbiAgICAgICAgaWYgKCFoZWxkKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0NcdURGOTIgXHUwNDEyXHUwNDNFXHUwNDM3XHUwNDRDXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQzLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGhlbGQubWF4QW1vdW50IDw9IDEpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MTIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNBXHUwNDM4IFx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQ0M1x1MDQ0MiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNGXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMiAoXHUwNDNEXHUwNDM1IFx1MDQzOFx1MDQzRFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0M1x1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0QiBcdTA0MzggXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRFKS5cIik7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGV4aXN0aW5nID0gY3VyLmZpbmQoKGUpID0+IGUuaWQgPT09IGhlbGQudHlwZUlkICYmIGUubiA8IDY0KTtcbiAgICAgICAgbGV0IHB1dCA9IGhlbGQuYW1vdW50O1xuICAgICAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgICAgICBjb25zdCBzcGFjZSA9IDY0IC0gZXhpc3RpbmcubjtcbiAgICAgICAgICBjb25zdCBtb3ZlID0gTWF0aC5taW4oc3BhY2UsIHB1dCk7XG4gICAgICAgICAgZXhpc3RpbmcubiArPSBtb3ZlO1xuICAgICAgICAgIHB1dCAtPSBtb3ZlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwdXQgPiAwKSB7XG4gICAgICAgICAgaWYgKGN1ci5sZW5ndGggPj0gQkFHX1NMT1RTKSB7XG4gICAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzQ1x1REY5MiBcdTA0MjFcdTA0NDNcdTA0M0NcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDRCICgyNyBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzIpLlwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY3VyLnB1c2goeyBpZDogaGVsZC50eXBlSWQsIG46IHB1dCB9KTtcbiAgICAgICAgICBwdXQgPSAwO1xuICAgICAgICB9XG4gICAgICAgIHNhdmVCYWdzKGgsIGN1cik7XG4gICAgICAgIGludi5zZXRJdGVtKGlkeCwgdW5kZWZpbmVkKTtcbiAgICAgICAgcGxheWVyLnBsYXlTb3VuZChcInJhbmRvbS5wb3BcIik7XG4gICAgICAgIGFnYWluKCk7XG4gICAgICB9LFxuICAgICAgaWNvbk9mKFwiaHM6c2FkZGxlX3BhY2tcIiksXG4gICAgKSxcbiAgKTtcbiAgaWYgKGJhY2spIGVudHJpZXMucHVzaChiYWNrRW50cnkoYmFjaykpO1xuICBlbHNlIGVudHJpZXMucHVzaChidXR0b24oXCJcdTI3MTYgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIsICgpID0+IHVuZGVmaW5lZCkpO1xuICBidWlsZEZvcm0ocGxheWVyLCBgXHVEODNDXHVERjkyIFx1MDQyMVx1MDQ0M1x1MDQzQ1x1MDQzQVx1MDQzODogJHtTLmVudGl0eU5hbWUoaCl9YCwgYm9keSwgZW50cmllcyk7XG59XG5cbi8vIC0tLS0gQ2FyZ28gY2FydCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBmdW5jdGlvbiBvcGVuQ2FydE1lbnUocGxheWVyOiBhbnksIGNhcnQ6IGFueSwgYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgY29uc3QgY29tcDogYW55ID0gY2FydC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpID8/IGNhcnQuZ2V0Q29tcG9uZW50KFwiaW52ZW50b3J5XCIpO1xuICBjb25zdCBjID0gY29tcD8uY29udGFpbmVyO1xuICBpZiAoIWMpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MjMgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM4IFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0NDNcdTA0M0RcdTA0MzRcdTA0NDNcdTA0M0FcdTA0MzAuXCIpO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCB0b3RhbHM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBpdCA9IGMuZ2V0SXRlbShpKTtcbiAgICAgIGlmIChpdCkgdG90YWxzW2l0LnR5cGVJZF0gPSAodG90YWxzW2l0LnR5cGVJZF0gPz8gMCkgKyBpdC5hbW91bnQ7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgY29uc3QgaWRzID0gT2JqZWN0LmtleXModG90YWxzKS5zbGljZSgwLCAyMCk7XG4gIGNvbnN0IGFnYWluID0gKCkgPT4gb3BlbkNhcnRNZW51KHBsYXllciwgY2FydCwgYmFjayk7XG4gIGNvbnN0IGJvZHlUZXh0ID1cbiAgICBgXHUwMEE3N1x1MDQxM1x1MDQ0MFx1MDQ0M1x1MDQzNzogXHUwMEE3ZSR7T2JqZWN0LmtleXModG90YWxzKS5sZW5ndGh9IFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzRVx1MDQzMlx1MDBBNzcsIFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRSBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzI6IFx1MDBBN2Uke2MuZW1wdHlTbG90c0NvdW50ID8/IFwiP1wifS81NFxcbmAgK1xuICAgIFwiXHUwMEE3N1x1MDQxRlx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzNlx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQ0M1x1MDQzQVx1MDQzOCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4IFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRlx1MDQzQVx1MDQ0My4gXHUwNDEyIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzNSBcdTA0M0NcdTA0M0VcdTA0MzNcdTA0NDNcdTA0NDIgXHUwNDM1XHUwNDQ1XHUwNDMwXHUwNDQyXHUwNDRDIDIgXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwXHUwNDM2XHUwNDM4XHUwNDQwXHUwNDMwLlwiO1xuICBjb25zdCBlbnRyaWVzOiBhbnlbXSA9IFtdO1xuICBmb3IgKGNvbnN0IGlkIG9mIGlkcykge1xuICAgIGVudHJpZXMucHVzaChcbiAgICAgIGJ1dHRvbihgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDOiAke2l0ZW1SdShpZCl9IHgke3RvdGFsc1tpZF19YCwgKCkgPT4ge1xuICAgICAgICBjb25zdCBjdXIgPSBPYmplY3Qua2V5cyhcbiAgICAgICAgICAoKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgdDogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9O1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjLnNpemU7IGkrKykge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgICAgICAgICAgIGlmIChpdCkgdFtpdC50eXBlSWRdID0gKHRbaXQudHlwZUlkXSA/PyAwKSArIGl0LmFtb3VudDtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB0O1xuICAgICAgICAgIH0pKCksXG4gICAgICAgICk7XG4gICAgICAgIGlmICghY3VyLmluY2x1ZGVzKGlkKSkgcmV0dXJuO1xuICAgICAgICBsZXQgbGVmdCA9IDY0O1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGMuc2l6ZSAmJiBsZWZ0ID4gMDsgaSsrKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IGl0ID0gYy5nZXRJdGVtKGkpO1xuICAgICAgICAgICAgaWYgKCFpdCB8fCBpdC50eXBlSWQgIT09IGlkKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihsZWZ0LCBpdC5hbW91bnQpO1xuICAgICAgICAgICAgaWYgKGl0LmFtb3VudCA+IHRha2UpIHtcbiAgICAgICAgICAgICAgaXQuYW1vdW50IC09IHRha2U7XG4gICAgICAgICAgICAgIGMuc2V0SXRlbShpLCBpdCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBjLnNldEl0ZW0oaSwgdW5kZWZpbmVkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGxlZnQgLT0gdGFrZTtcbiAgICAgICAgICAgIGdpdmVJdGVtKHBsYXllciwgaWQsIHRha2UpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHBsYXllci5wbGF5U291bmQoXCJyYW5kb20ucG9wXCIpO1xuICAgICAgICBhZ2FpbigpO1xuICAgICAgfSwgaWNvbk9mKGlkKSksXG4gICAgKTtcbiAgfVxuICBlbnRyaWVzLnB1c2goXG4gICAgYnV0dG9uKFxuICAgICAgXCJcdUQ4M0RcdURDRTUgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQ1x1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDQzXHUwNDNBXHUwNDM4XCIsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGludiA9IGNvbnRhaW5lck9mKHBsYXllcik7XG4gICAgICAgIGNvbnN0IGlkeCA9IHBsYXllci5zZWxlY3RlZFNsb3RJbmRleDtcbiAgICAgICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShpZHgpO1xuICAgICAgICBpZiAoIWhlbGQpIHtcbiAgICAgICAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRFx1REVERSBcdTA0MTJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDMuXCIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaGVsZC5tYXhBbW91bnQgPD0gMSkge1xuICAgICAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNEXHVERURFIFx1MDQxMiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0MzVcdTA0MzNcdTA0NDMgXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc3RhY2sgPSBuZXcgSXRlbVN0YWNrKGhlbGQudHlwZUlkLCBoZWxkLmFtb3VudCk7XG4gICAgICAgIGNvbnN0IGxlZnRvdmVyID0gYy5hZGRJdGVtKHN0YWNrKTtcbiAgICAgICAgaWYgKGxlZnRvdmVyKSB7XG4gICAgICAgICAgcGxheWVyLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURFREUgXHUwNDEyIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzNSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwLlwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaW52LnNldEl0ZW0oaWR4LCB1bmRlZmluZWQpO1xuICAgICAgICBwbGF5ZXIucGxheVNvdW5kKFwicmFuZG9tLnBvcFwiKTtcbiAgICAgICAgYWdhaW4oKTtcbiAgICAgIH0sXG4gICAgKSxcbiAgKTtcbiAgaWYgKGJhY2spIGVudHJpZXMucHVzaChiYWNrRW50cnkoYmFjaykpO1xuICBlbHNlIGVudHJpZXMucHVzaChidXR0b24oXCJcdTI3MTYgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDXCIsICgpID0+IHVuZGVmaW5lZCkpO1xuICBidWlsZEZvcm0ocGxheWVyLCBcIlx1RDgzRFx1REVERSBcdTA0MTNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDMzXHUwNDMwXCIsIGJvZHlUZXh0LCBlbnRyaWVzKTtcbn1cblxuZXhwb3J0IHsgc3lzdGVtLCB3b3JsZCwgc2hvd0Zvcm0gfTtcbiIsICJpbXBvcnQgeyB3b3JsZCB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IgfSBmcm9tIFwiLi9kaWFnXCI7XG5pbXBvcnQgeyBhZGRDb21tYW5kIH0gZnJvbSBcIi4vYWlcIjtcblxuLy8gdjEuNi41IHBlZ2FzdXMgZmxpZ2h0IHdpdGhvdXQgYW4gaXRlbTogbG9vayB1cCAob3IgZG91YmxlLXRhcCBqdW1wIHdoaWxlXG4vLyBhaXJib3JuZSkgdG8gdGFrZSBvZmY7IGxvb2sgZG93biBvciBwcmVzcyBzbmVhayB0byBsYW5kLiBTdGVlcmluZyB1c2VzIGxvb2tcbi8vIGFuZCBtb3ZlbWVudCBpbnB1dCwgd2l0aCBhaXIgc3RhbWluYSwgaGVpZ2h0IGxpbWl0IGFuZCBhIHNhZmUgZm9yY2VkIGRlc2NlbnQuXG5cbmNvbnN0IG1vdW50cyA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KCk7XG5jb25zdCBqdW1wSGVsZCA9IG5ldyBNYXA8c3RyaW5nLCBib29sZWFuPigpO1xuY29uc3QgSE9WRVJfTUFYID0gMjQ7XG5cbmZ1bmN0aW9uIG1vdW50T2YocDogYW55KTogYW55IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6cmlkaW5nXCIpO1xuICAgIHJldHVybiByICYmIHIuZW50aXR5UmlkaW5nT247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gYnV0dG9uUHJlc3NlZChwOiBhbnksIGJ1dHRvbjogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgY29uc3QgaW5mbyA9IChwIGFzIGFueSkuaW5wdXRJbmZvO1xuICAgIGlmICghaW5mbyB8fCB0eXBlb2YgaW5mby5nZXRCdXR0b25TdGF0ZSAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZmFsc2U7XG4gICAgcmV0dXJuIFN0cmluZyhpbmZvLmdldEJ1dHRvblN0YXRlKGJ1dHRvbikpLnRvTG93ZXJDYXNlKCkgPT09IFwicHJlc3NlZFwiO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzRmx5aW5nKGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0KSA9PT0gdHJ1ZTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmZ1bmN0aW9uIGVuZEZsaWdodChoOiBhbnksIHBsYXllcj86IGFueSwgbXNnPzogc3RyaW5nKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZsaWdodCwgdW5kZWZpbmVkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmx5QmFzZSwgdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiZmxpZ2h0LmVuZFwiLCBlKTtcbiAgfVxuICBpZiAocGxheWVyKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIGlmIChtc2cpIHBsYXllci5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKG1zZyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc3RhcnRGbGlnaHQocGxheWVyOiBhbnksIGg6IGFueSk6IGJvb2xlYW4ge1xuICBjb25zdCBzdCA9IFMuZ2V0TnVtKGgsIFMuSy5mbHlTdCwgMTAwKTtcbiAgaWYgKHN0IDwgMTUpIHtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MUNcdTA0MzBcdTA0M0JcdTA0M0UgXHUwNDQxXHUwNDM4XHUwNDNCIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0MzJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDJcdTA0MzA6IFx1MDQzRVx1MDQ0Mlx1MDQzNFx1MDQzRVx1MDQ0NVx1MDQzRFx1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDM1XHUwNDNDXHUwNDNCXHUwNDM1LlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0LCB0cnVlKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZmx5QmFzZSwgTWF0aC5mbG9vcihoLmxvY2F0aW9uLnkpKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICBhZGRDb21tYW5kKGgsIFwiZmx5XCIpO1xuICAgIG1vdW50cy5zZXQocGxheWVyLmlkLCBoLmlkKTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuNzUsIHo6IDAgfSk7XG4gICAgcGxheWVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAyNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBwbGF5ZXIub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1REVCRCBcdTA0MTJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIhIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCwgXHUwNDNBXHUwNDQzXHUwNDM0XHUwNDMwIFx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QywgXHUwNDM4IFx1MDQzNlx1MDQzQ1x1MDQzOCBcdTA0MzJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0NTFcdTA0MzQuIFx1MDQyMVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Rlx1MDQzNFx1MDQ0QywgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImZsaWdodC50YWtlb2ZmXCIsIGUpO1xuICAgIGVuZEZsaWdodChoLCBwbGF5ZXIsIFwiXHVEODNFXHVERUJEIFx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDM3XHUwNDNCXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRDLlwiKTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrRmxpZ2h0KCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgbGV0IGg6IGFueTtcbiAgICB0cnkge1xuICAgICAgaCA9IG1vdW50T2YocCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBoID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCB0cmFja2VkID0gbW91bnRzLmdldChwLmlkKTtcbiAgICBpZiAodHJhY2tlZCkge1xuICAgICAgaWYgKCFoIHx8IGguaWQgIT09IHRyYWNrZWQgfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAgICAvLyBSaWRlciBsYW5kZWQgb3IgZGlzbW91bnRlZCBtaWQtYWlyOiBzdG9wIHRoZSBmbGlnaHQgbW9kZS5cbiAgICAgICAgbGV0IG9sZDogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG9sZCA9IHdvcmxkLmdldEVudGl0eSh0cmFja2VkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgb2xkID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIGlmIChvbGQgJiYgaXNGbHlpbmcob2xkKSkgZW5kRmxpZ2h0KG9sZCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0OFx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIWggfHwgIVMuaXNIb3JzZUVudGl0eShoKSkge1xuICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgbGV0IHN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpKTtcbiAgICBpZiAoIWlzRmx5aW5nKGgpKSB7XG4gICAgICAvLyBTdGFtaW5hIHJlY292ZXJzIHdoaWxlIHJpZGluZyBvbiB0aGUgZ3JvdW5kLlxuICAgICAgaWYgKHN0IDwgMTAwKSBTLnNldE51bShoLCBTLksuZmx5U3QsIE1hdGgubWluKDEwMCwgc3QgKyAwLjYpKTtcbiAgICAgIC8vIEl0ZW1sZXNzIHRha2VvZmY6IGxvb2sgdXAsIG9yIGRvdWJsZS10YXAganVtcCBpbiB0aGUgYWlyLlxuICAgICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAgIGlmICghYnIgfHwgYnIucGVyayAhPT0gXCJnbGlkZVwiIHx8ICFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikpIHtcbiAgICAgICAganVtcEhlbGQuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGxldCBqdW1wID0gYnV0dG9uUHJlc3NlZChwLCBcIkp1bXBcIik7XG4gICAgICBjb25zdCBwcmV2SnVtcCA9IGp1bXBIZWxkLmdldChwLmlkKSA9PT0gdHJ1ZTtcbiAgICAgIGp1bXBIZWxkLnNldChwLmlkLCBqdW1wKTtcbiAgICAgIGlmICghanVtcCB8fCBwcmV2SnVtcCkgY29udGludWU7XG4gICAgICBsZXQgb25Hcm91bmQgPSBmYWxzZTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uR3JvdW5kID0gKGggYXMgYW55KS5pc09uR3JvdW5kID09PSB0cnVlO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBsZXQgbG9va1VwID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBsb29rVXAgPSBwLmdldFZpZXdEaXJlY3Rpb24oKS55ID4gMC41O1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxvb2tVcCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKGxvb2tVcCB8fCAhb25Hcm91bmQpIHN0YXJ0RmxpZ2h0KHAsIGgpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICBpZiAoIWJyIHx8IGJyLnBlcmsgIT09IFwiZ2xpZGVcIiB8fCAhUy5pc1RhbWVkKGgpIHx8IGguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICBlbmRGbGlnaHQoaCwgcCwgXCJcdUQ4M0VcdURFQkQgXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQ1MVx1MDQzRC5cIik7XG4gICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICBjb25zdCBiYXNlID0gUy5nZXROdW0oaCwgUy5LLmZseUJhc2UsIE1hdGguZmxvb3IobG9jLnkpKTtcbiAgICAgIGNvbnN0IG1heFkgPSBNYXRoLm1pbihiYXNlICsgSE9WRVJfTUFYLCAzMDApO1xuXG4gICAgICBsZXQgZndkID0gMDtcbiAgICAgIGxldCBzdHJhZmUgPSAwO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbXYgPSAocCBhcyBhbnkpLmlucHV0SW5mbz8uZ2V0TW92ZW1lbnRWZWN0b3I/LigpO1xuICAgICAgICBpZiAobXYpIHtcbiAgICAgICAgICBmd2QgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LnkpIHx8IDApKTtcbiAgICAgICAgICBzdHJhZmUgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgTnVtYmVyKG12LngpIHx8IDApKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlucHV0IG1heSBiZSB1bmF2YWlsYWJsZSBvbiBzb21lIGhvc3RzXG4gICAgICB9XG4gICAgICBjb25zdCBkaXIgPSBwLmdldFZpZXdEaXJlY3Rpb24oKTtcbiAgICAgIC8vIExhbmQgd2hlbiB0aGUgcmlkZXIgbG9va3MgZG93biBvciBwcmVzc2VzIHNuZWFrLlxuICAgICAgaWYgKGRpci55IDwgLTAuNiB8fCBidXR0b25QcmVzc2VkKHAsIFwiU25lYWtcIikpIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0NEUuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguc3FydChkaXIueCAqIGRpci54ICsgZGlyLnogKiBkaXIueikgfHwgMTtcbiAgICAgIGNvbnN0IGZ4ID0gZGlyLnggLyBsZW47XG4gICAgICBjb25zdCBmeiA9IGRpci56IC8gbGVuO1xuICAgICAgY29uc3QgcnggPSAtZno7XG4gICAgICBjb25zdCByeiA9IGZ4O1xuXG4gICAgICBjb25zdCBzcGVlZCA9IDAuNjtcbiAgICAgIGxldCB2eCA9IGZ4ICogZndkICogc3BlZWQgKyByeCAqIHN0cmFmZSAqIHNwZWVkICogMC43O1xuICAgICAgbGV0IHZ6ID0gZnogKiBmd2QgKiBzcGVlZCArIHJ6ICogc3RyYWZlICogc3BlZWQgKiAwLjc7XG4gICAgICBsZXQgY2xpbWIgPSBmd2QgIT09IDAgPyBkaXIueSAqIE1hdGguYWJzKGZ3ZCkgKiAwLjQ1IDogZGlyLnkgKiAwLjEyO1xuICAgICAgaWYgKHN0IDw9IDApIHtcbiAgICAgICAgLy8gTm8gc3RhbWluYTogc2xvdyBmb3JjZWQgZGVzY2VudCwgc3RlZXJpbmcgaXMgd2Vhay5cbiAgICAgICAgdnggPSBmeCAqIGZ3ZCAqIDAuMTg7XG4gICAgICAgIHZ6ID0gZnogKiBmd2QgKiAwLjE4O1xuICAgICAgICBjbGltYiA9IC0wLjQ7XG4gICAgICB9XG4gICAgICBpZiAobG9jLnkgPj0gbWF4WSkgY2xpbWIgPSBNYXRoLm1pbihjbGltYiwgLTAuMSk7XG4gICAgICBpZiAobG9jLnkgPD0gYmFzZSAtIDQwICYmIGNsaW1iIDwgMCkgY2xpbWIgPSAwO1xuXG4gICAgICBjb25zdCBjdXIgPSBoLmdldFZlbG9jaXR5KCk7XG4gICAgICBoLmFwcGx5SW1wdWxzZSh7XG4gICAgICAgIHg6IE1hdGgubWF4KC0wLjgsIE1hdGgubWluKDAuOCwgdnggLSBjdXIueCkpLFxuICAgICAgICB5OiBNYXRoLm1heCgtMC42LCBNYXRoLm1pbigwLjYsIGNsaW1iIC0gY3VyLnkpKSxcbiAgICAgICAgejogTWF0aC5tYXgoLTAuOCwgTWF0aC5taW4oMC44LCB2eiAtIGN1ci56KSksXG4gICAgICB9KTtcbiAgICAgIHAuYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDYwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG5cbiAgICAgIGlmIChzdCA+IDApIHtcbiAgICAgICAgc3QgPSBNYXRoLm1heCgwLCBzdCAtIDAuMjUpO1xuICAgICAgICBTLnNldE51bShoLCBTLksuZmx5U3QsIHN0KTtcbiAgICAgIH1cblxuICAgICAgbGV0IG9uR3JvdW5kID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBvbkdyb3VuZCA9IChoIGFzIGFueSkuaXNPbkdyb3VuZCA9PT0gdHJ1ZTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvbkdyb3VuZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIHN0IDw9IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzNVx1MDQzQ1x1MDQzQlx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0Ri4gXHUwNDFFXHUwNDQyXHUwNDM0XHUwNDNFXHUwNDQ1XHUwNDNEXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzMlx1MDQzN1x1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0Qy5cIik7XG4gICAgICAgIG1vdW50cy5kZWxldGUocC5pZCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKG9uR3JvdW5kICYmIE1hdGguYWJzKGNsaW1iKSA8IDAuMDUgJiYgYmFzZSAtIGxvYy55ID4gMSAmJiBmd2QgPT09IDApIHtcbiAgICAgICAgZW5kRmxpZ2h0KGgsIHAsIFwiXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzNVx1MDQzM1x1MDQzMFx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0MzVcdTA0M0NcdTA0M0JcdTA0MzhcdTA0M0JcdTA0NDFcdTA0NEYuXCIpO1xuICAgICAgICBtb3VudHMuZGVsZXRlKHAuaWQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChsb2MueSAtIGJhc2UpKTtcbiAgICAgIGNvbnN0IHdhcm4gPSBzdCA8PSAwID8gXCIgXHUwMEE3Y1x1MjZBMCBcdTA0MjNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgXHUyMDE0IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RlwiIDogbG9jLnkgPj0gbWF4WSA/IFwiIFx1MDBBN2VcdTIxRTcgXHUwNDFGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDM1XHUwNDNCIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQ0QlwiIDogXCJcIjtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNFXHVERUJEIFx1MDQxRlx1MDQzRVx1MDQzQlx1MDQ1MVx1MDQ0MiAgJHtTLmJhcihzdCwgMTAwLCA4KX0gJHtNYXRoLnJvdW5kKHN0KX0lICBcdTAwQTc3XHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDMwOiBcdTAwQTdmJHthbHR9IFx1MDQzQyR7d2Fybn0gXHUwMEE3N1x1MjAxNCBcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzcgPSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzBgKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcImZsaWdodC50aWNrXCIsIGUpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZmxpZ2h0U3RhbWluYShoOiBhbnkpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksuZmx5U3QsIDEwMCkpO1xufVxuIiwgImltcG9ydCB7IHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5cbi8vIHYxLjggXCJcdTA0MUNcdTA0MzBcdTA0NDFcdTA0NDhcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQxOFx1MDQxOFwiOiByb2xlcywgbW9vZCwgbGltaXRlZCBtZW1vcnksIHBsYWNlcyxcbi8vIGxlYXJuZWQgY29tbWFuZHMgYW5kIHRyYW5zcGFyZW50IG1hcmtldCBwcmljZXMuIFRoZSBtb3ZlbWVudCBicmFpbiBpdHNlbGZcbi8vIGxpdmVzIGluIGJlaGF2aW9yLnRzIGFuZCB1c2VzIHRoZXNlIGhlbHBlcnMuXG5cbi8vIC0tLS0gUm9sZXMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCB0eXBlIFJvbGUgPSBcIlwiIHwgXCJsZWFkZXJcIiB8IFwic2VudGluZWxcIiB8IFwibmFubnlcIiB8IFwic2NvdXRcIjtcblxuZXhwb3J0IGludGVyZmFjZSBSb2xlRGVmIHtcbiAgaWQ6IFJvbGU7XG4gIHJ1OiBzdHJpbmc7XG4gIGVtb2ppOiBzdHJpbmc7XG4gIGRlc2M6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFJPTEVfREVGUzogUm9sZURlZltdID0gW1xuICB7IGlkOiBcIlwiLCBydTogXCJcdTA0MTFcdTA0MzVcdTA0MzcgXHUwNDQwXHUwNDNFXHUwNDNCXHUwNDM4XCIsIGVtb2ppOiBcIlx1Mjc5NlwiLCBkZXNjOiBcIlx1MDQxRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4LlwiIH0sXG4gIHsgaWQ6IFwibGVhZGVyXCIsIHJ1OiBcIlx1MDQxMlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQVwiLCBlbW9qaTogXCJcdUQ4M0RcdURDMEVcIiwgZGVzYzogXCJcdTA0MjFcdTA0M0VcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEIFx1MDQzN1x1MDQzMCBcdTA0NDFcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0M0EgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDM1IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzhcdTA0M0JcdTA0M0FcdTA0MzUuXCIgfSxcbiAgeyBpZDogXCJzZW50aW5lbFwiLCBydTogXCJcdTA0MTRcdTA0M0VcdTA0MzdcdTA0M0VcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzlcIiwgZW1vamk6IFwiXHVEODNEXHVERDJEXCIsIGRlc2M6IFwiXHUwNDIxXHUwNDQyXHUwNDNFXHUwNDM4XHUwNDQyIFx1MDQzMiBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDMwIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDRCXHUwNDNDIFx1MDQ0N1x1MDQ0M1x1MDQzNVx1MDQ0MiBcdTA0MzJcdTA0NDBcdTA0MzBcdTA0MzNcdTA0M0VcdTA0MzIgKFx1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0M1x1MDQ0MSAxNCkuXCIgfSxcbiAgeyBpZDogXCJuYW5ueVwiLCBydTogXCJcdTA0MURcdTA0NEZcdTA0M0RcdTA0NENcdTA0M0FcdTA0MzBcIiwgZW1vamk6IFwiXHVEODNFXHVEREY4XCIsIGRlc2M6IFwiXHUwNDE0XHUwNDM1XHUwNDQwXHUwNDM2XHUwNDM4XHUwNDQyIFx1MDQzNlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ0Rlx1MDQ0MiBcdTA0MzIgOCBcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0MzBcdTA0NDUgXHUwNDM4IFx1MDQ0M1x1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzhcdTA0NDUgXHUwNDMyIFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzN1x1MDQ0My5cIiB9LFxuICB7IGlkOiBcInNjb3V0XCIsIHJ1OiBcIlx1MDQyMFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQzNVx1MDQzNFx1MDQ0N1x1MDQzOFx1MDQzQVwiLCBlbW9qaTogXCJcdUQ4M0VcdURERURcIiwgZGVzYzogXCJcdTA0MTdcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDQzLCBcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzJcdTA0M0RcdTA0MzggXHUwNDM4IFx1MDQ0M1x1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQzOFx1MDQ0RiBcdTA0MzggXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzMFx1MDQzQ1x1MDQ0Rlx1MDQ0Mlx1MDQ0Q1x1MDQ0RSBcdTA0NDEgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDNFXHUwNDNDLlwiIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gcm9sZU9mKGg6IGFueSk6IFJvbGUge1xuICBjb25zdCB2ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnJvbGUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgcmV0dXJuIFJPTEVfREVGUy5zb21lKChyKSA9PiByLmlkID09PSB2KSA/ICh2IGFzIFJvbGUpIDogXCJcIjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJvbGVEZWZPZihyb2xlOiBSb2xlKTogUm9sZURlZiB7XG4gIHJldHVybiBST0xFX0RFRlMuZmluZCgocikgPT4gci5pZCA9PT0gcm9sZSkgPz8gUk9MRV9ERUZTWzBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0Um9sZShoOiBhbnksIHJvbGU6IFJvbGUpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAocm9sZSA9PT0gXCJcIikgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJvbGUsIHVuZGVmaW5lZCk7XG4gICAgZWxzZSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucm9sZSwgcm9sZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTW9vZCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCB0eXBlIE1vb2QgPSBcImluc3BpcmVkXCIgfCBcImNhbG1cIiB8IFwidGlyZWRcIiB8IFwic2FkXCI7XG5cbmV4cG9ydCBjb25zdCBNT09EX0RFRlM6IFJlY29yZDxNb29kLCB7IHJ1OiBzdHJpbmc7IGVtb2ppOiBzdHJpbmcgfT4gPSB7XG4gIGluc3BpcmVkOiB7IHJ1OiBcIlx1MDQxMlx1MDQzRVx1MDQzRVx1MDQzNFx1MDQ0M1x1MDQ0OFx1MDQzNVx1MDQzMlx1MDQzQlx1MDQ1MVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdTI3MjhcIiB9LFxuICBjYWxtOiB7IHJ1OiBcIlx1MDQyMVx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0NcdURGM0ZcIiB9LFxuICB0aXJlZDogeyBydTogXCJcdTA0MjNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NEZcIiwgZW1vamk6IFwiXHVEODNEXHVERTM0XCIgfSxcbiAgc2FkOiB7IHJ1OiBcIlx1MDQxM1x1MDQ0MFx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRFx1MDQzMFx1MDQ0RiAvIFx1MDQxN1x1MDQzQlx1MDQzMFx1MDQ0RlwiLCBlbW9qaTogXCJcdUQ4M0RcdURFMjBcIiB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG1vb2RPZihoOiBhbnkpOiBNb29kIHtcbiAgY29uc3QgdiA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb29kKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIHJldHVybiB2ID09PSBcImluc3BpcmVkXCIgfHwgdiA9PT0gXCJjYWxtXCIgfHwgdiA9PT0gXCJ0aXJlZFwiIHx8IHYgPT09IFwic2FkXCIgPyB2IDogXCJjYWxtXCI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRNb29kKGg6IGFueSwgbW9vZDogTW9vZCk6IHZvaWQge1xuICB0cnkge1xuICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9vZCkgIT09IG1vb2QpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb29kLCBtb29kKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZnVuY3Rpb24gY29sZE5vdyhoOiBhbnkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmNvbGQpO1xuICAgIHJldHVybiB0eXBlb2YgdCA9PT0gXCJudW1iZXJcIiAmJiBEYXRlLm5vdygpIC0gdCA8IDYwMDAwMDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlTW9vZChcbiAgaDogYW55LFxuICBjdHg6IHsgbmlnaHQ6IGJvb2xlYW47IG5lYXJGcmllbmQ6IGJvb2xlYW47IG93bmVyTmVhcjogYm9vbGVhbiB9LFxuKTogTW9vZCB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgY29uc3QgaHBGcmFjID0gaHAuY3VyIC8gTWF0aC5tYXgoMSwgaHAubWF4KTtcbiAgY29uc3QgdGhpcnN0ID0gUy5nZXROdW0oaCwgUy5LLnRoaXJzdCwgMTAwKTtcbiAgY29uc3Qgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgY29uc3QgaHVydCA9IG5vdyAtIFMuZ2V0TnVtKGgsIFMuSy5odXJ0QXQsIDApIDwgMTIwMDAwO1xuICBjb25zdCBncnVkZ2UgPSBhY3RpdmVHcnVkZ2VPZihoKSA+IDAuMTU7XG4gIGNvbnN0IGNvbGQgPSBjb2xkTm93KGgpO1xuICBjb25zdCBsb3ZlZCA9IG5vdyAtIFMuZ2V0TnVtKGgsIFMuSy5sb3ZlZEF0LCAwKSA8IDE4MDAwMDtcbiAgY29uc3Qgc2xlcHQgPSBub3cgLSBTLmdldE51bShoLCBTLksuc2xlcHRBdCwgMCkgPCA2MDAwMDA7XG4gIGNvbnN0IHdhbGtlZCA9IG5vdyAtIFMuZ2V0TnVtKGgsIFMuSy53YWxrZWRBdCwgMCkgPCAzMDAwMDA7XG5cbiAgLy8gU2FkIC8gYW5ncnk6IHBhaW4sIGluc3VsdCwgY29sZCwgaHVuZ2VyLCB0aGlyc3QsIGxvbmVsaW5lc3MuXG4gIGxldCBzYWQgPSAwO1xuICBpZiAoaHVydCkgc2FkICs9IDI1O1xuICBpZiAoZ3J1ZGdlKSBzYWQgKz0gMjA7XG4gIGlmIChjb2xkKSBzYWQgKz0gMTU7XG4gIGlmIChocEZyYWMgPCAwLjM1KSBzYWQgKz0gMjA7XG4gIGlmICh0aGlyc3QgPCAyNSkgc2FkICs9IDIwO1xuICBpZiAoUy5pc1RhbWVkKGgpICYmICFjdHgub3duZXJOZWFyICYmICFjdHgubmVhckZyaWVuZCkgc2FkICs9IDE1O1xuICBpZiAobG92ZWQgfHwgc2xlcHQgfHwgd2Fsa2VkKSBzYWQgPSBNYXRoLm1heCgwLCBzYWQgLSA0NSk7XG4gIGlmIChzYWQgPj0gMzApIHJldHVybiBcInNhZFwiO1xuXG4gIC8vIFRpcmVkOiBuaWdodCB3aXRob3V0IHJlc3QsIGxvdyBzdGFtaW5hLCBsb3cgaGVhbHRoLlxuICBsZXQgdGlyZWQgPSAwO1xuICBpZiAoY3R4Lm5pZ2h0ICYmIFMuZ2V0TnVtKGgsIFMuSy5yZXN0LCAwKSA9PT0gMCkgdGlyZWQgKz0gMjA7XG4gIGlmIChzdCA8IDI1KSB0aXJlZCArPSAyNTtcbiAgaWYgKGhwRnJhYyA8IDAuNSkgdGlyZWQgKz0gMTA7XG4gIGlmIChjdHgubmlnaHQpIHRpcmVkICs9IDU7XG4gIGlmIChsb3ZlZCB8fCBzbGVwdCkgdGlyZWQgPSBNYXRoLm1heCgwLCB0aXJlZCAtIDI1KTtcbiAgaWYgKHRpcmVkID49IDI1KSByZXR1cm4gXCJ0aXJlZFwiO1xuXG4gIC8vIEluc3BpcmVkOiB3ZWxsIGZlZCwgaGVhbHRoeSwgbG92ZWQgYW5kIGluIGdvb2QgY29tcGFueSBkdXJpbmcgdGhlIGRheS5cbiAgaWYgKFxuICAgICFjdHgubmlnaHQgJiZcbiAgICBocEZyYWMgPj0gMC44ICYmXG4gICAgdGhpcnN0ID49IDYwICYmXG4gICAgIWNvbGQgJiZcbiAgICAhaHVydCAmJlxuICAgIHN0ID49IDQwICYmXG4gICAgKGxvdmVkIHx8IGN0eC5vd25lck5lYXIgfHwgY3R4Lm5lYXJGcmllbmQpXG4gICkge1xuICAgIHJldHVybiBcImluc3BpcmVkXCI7XG4gIH1cbiAgcmV0dXJuIFwiY2FsbVwiO1xufVxuXG4vLyAtLS0tIExpbWl0ZWQgbWVtb3J5IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5jb25zdCBNRU1fTUFYID0gODtcbmNvbnN0IE1FTV9UVEwgPSAzICogMjQgKiAzNjAwICogMTAwMDsgLy8gZXZlbnRzIGZhZGUgYWZ0ZXIgMyBkYXlzXG5jb25zdCBHUlVER0VfTVMgPSAxMCAqIDYwICogMTAwMDsgLy8gYW4gaW5zdWx0IGZhZGVzIGluIGFib3V0IDEwIG1pbnV0ZXNcbmNvbnN0IFBNRU1fTUFYID0gNTtcbmNvbnN0IFBNRU1fVFRMID0gMTQgKiAyNCAqIDM2MDAgKiAxMDAwO1xuXG5leHBvcnQgY29uc3QgTUVNX1JVOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBmYXY6IFwiXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4XHUwNDNCKFx1MDQzMCkgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDM4XHUwNDNDXHUwNDRCXHUwNDNDIFx1MDQzQlx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzQ1x1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzRVx1MDQzQ1wiLFxuICBzYXZlZDogXCJcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDEoXHUwNDNCXHUwNDMwKSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzUgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGXCIsXG4gIGhpdDogXCJcdTA0NDNcdTA0MzRcdTA0MzBcdTA0NDBcdTA0MzhcdTA0M0IoXHUwNDMwKVwiLFxuICBsZWZ0OiBcIlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzOFx1MDQzQihcdTA0MzApIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0NTFcdTA0M0NcIixcbiAgdGFtZWQ6IFwiXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDM4XHUwNDNCKFx1MDQzMClcIixcbiAgcGxheTogXCJcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzBcdTA0M0IoXHUwNDMwKVwiLFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBNZW1FdmVudCB7XG4gIGs6IHN0cmluZztcbiAgcD86IHN0cmluZztcbiAgdDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUG1lbSB7XG4gIGZlZDogbnVtYmVyO1xuICBzYXZlZDogbnVtYmVyO1xuICBoaXRUOiBudW1iZXI7XG4gIGhpdHM6IG51bWJlcjtcbiAgbGVmdFQ6IG51bWJlcjtcbiAgdGFtZWQ6IGJvb2xlYW47XG4gIGxhc3Q6IG51bWJlcjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1lbU9mKGg6IGFueSk6IE1lbUV2ZW50W10ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tZW0pIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gICAgcmV0dXJuIGFyclxuICAgICAgLmZpbHRlcigoZTogYW55KSA9PiBlICYmIHR5cGVvZiBlLmsgPT09IFwic3RyaW5nXCIgJiYgdHlwZW9mIGUudCA9PT0gXCJudW1iZXJcIiAmJiBub3cgLSBlLnQgPCBNRU1fVFRMKVxuICAgICAgLnNsaWNlKC1NRU1fTUFYKSBhcyBNZW1FdmVudFtdO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZU1lbShoOiBhbnksIGxpc3Q6IE1lbUV2ZW50W10pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksubWVtLCBsaXN0Lmxlbmd0aCA+IDAgPyBKU09OLnN0cmluZ2lmeShsaXN0LnNsaWNlKC1NRU1fTUFYKSkgOiB1bmRlZmluZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkTWVtKGg6IGFueSwga2luZDogc3RyaW5nLCBwbGF5ZXJJZD86IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IGxpc3QgPSBtZW1PZihoKTtcbiAgICBsaXN0LnB1c2goeyBrOiBraW5kLCBwOiBwbGF5ZXJJZCwgdDogRGF0ZS5ub3coKSB9KTtcbiAgICBzYXZlTWVtKGgsIGxpc3QpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGFzTWVtKGg6IGFueSwga2luZDogc3RyaW5nLCBwbGF5ZXJJZD86IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gbWVtT2YoaCkuc29tZSgoZSkgPT4gZS5rID09PSBraW5kICYmIChwbGF5ZXJJZCA9PT0gdW5kZWZpbmVkIHx8IGUucCA9PT0gcGxheWVySWQpKTtcbn1cblxuZnVuY3Rpb24gcG1lbU9mKGg6IGFueSk6IFJlY29yZDxzdHJpbmcsIFBtZW0+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucG1lbSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmICghcmF3KSByZXR1cm4ge307XG4gICAgY29uc3Qgb2JqID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09IFwib2JqZWN0XCIpIHJldHVybiB7fTtcbiAgICByZXR1cm4gb2JqIGFzIFJlY29yZDxzdHJpbmcsIFBtZW0+O1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4ge307XG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZVBtZW0oaDogYW55LCBtYXA6IFJlY29yZDxzdHJpbmcsIFBtZW0+KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgICBsZXQga2V5cyA9IE9iamVjdC5rZXlzKG1hcCkuZmlsdGVyKChrKSA9PiBub3cgLSAobWFwW2tdLmxhc3QgPz8gMCkgPCBQTUVNX1RUTCk7XG4gICAgaWYgKGtleXMubGVuZ3RoID4gUE1FTV9NQVgpIHtcbiAgICAgIGtleXMuc29ydCgoYSwgYikgPT4gKG1hcFtiXS5sYXN0ID8/IDApIC0gKG1hcFthXS5sYXN0ID8/IDApKTtcbiAgICAgIGtleXMgPSBrZXlzLnNsaWNlKDAsIFBNRU1fTUFYKTtcbiAgICB9XG4gICAgY29uc3Qgb3V0OiBSZWNvcmQ8c3RyaW5nLCBQbWVtPiA9IHt9O1xuICAgIGZvciAoY29uc3QgayBvZiBrZXlzKSBvdXRba10gPSBtYXBba107XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnBtZW0sIGtleXMubGVuZ3RoID4gMCA/IEpTT04uc3RyaW5naWZ5KG91dCkgOiB1bmRlZmluZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiBidW1wUG1lbShoOiBhbnksIHBsYXllcklkOiBzdHJpbmcsIGZuOiAoZTogUG1lbSkgPT4gdm9pZCk6IHZvaWQge1xuICBjb25zdCBtYXAgPSBwbWVtT2YoaCk7XG4gIGNvbnN0IGU6IFBtZW0gPSBtYXBbcGxheWVySWRdID8/IHsgZmVkOiAwLCBzYXZlZDogMCwgaGl0VDogMCwgaGl0czogMCwgbGVmdFQ6IDAsIHRhbWVkOiBmYWxzZSwgbGFzdDogMCB9O1xuICBmbihlKTtcbiAgZS5sYXN0ID0gRGF0ZS5ub3coKTtcbiAgbWFwW3BsYXllcklkXSA9IGU7XG4gIHNhdmVQbWVtKGgsIG1hcCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvcmRGYXZvcml0ZShoOiBhbnksIHBsYXllcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgcmVjb3JkTWVtKGgsIFwiZmF2XCIsIHBsYXllcklkKTtcbiAgUy5zZXROdW0oaCwgUy5LLmxvdmVkQXQsIERhdGUubm93KCkpO1xuICBidW1wUG1lbShoLCBwbGF5ZXJJZCwgKGUpID0+IHtcbiAgICBlLmZlZCsrO1xuICAgIC8vIEEgZmF2b3VyaXRlIHRyZWF0IGNsZWFycyB0aGUgZ3J1ZGdlIGF0IG9uY2UuXG4gICAgZS5oaXRzID0gMDtcbiAgICBlLmhpdFQgPSAwO1xuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFNhdmVkKGg6IGFueSwgcGxheWVySWQ6IHN0cmluZyk6IHZvaWQge1xuICByZWNvcmRNZW0oaCwgXCJzYXZlZFwiLCBwbGF5ZXJJZCk7XG4gIFMuc2V0TnVtKGgsIFMuSy5sb3ZlZEF0LCBEYXRlLm5vdygpKTtcbiAgYnVtcFBtZW0oaCwgcGxheWVySWQsIChlKSA9PiB7XG4gICAgZS5zYXZlZCsrO1xuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZEhpdChoOiBhbnksIHBsYXllcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgcmVjb3JkTWVtKGgsIFwiaGl0XCIsIHBsYXllcklkKTtcbiAgUy5zZXROdW0oaCwgUy5LLmh1cnRBdCwgRGF0ZS5ub3coKSk7XG4gIGJ1bXBQbWVtKGgsIHBsYXllcklkLCAoZSkgPT4ge1xuICAgIGUuaGl0cyA9IE1hdGgubWluKDUsIGUuaGl0cyArIDEpO1xuICAgIGUuaGl0VCA9IERhdGUubm93KCk7XG4gIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkTGVmdChoOiBhbnksIHBsYXllcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgcmVjb3JkTWVtKGgsIFwibGVmdFwiLCBwbGF5ZXJJZCk7XG4gIGJ1bXBQbWVtKGgsIHBsYXllcklkLCAoZSkgPT4ge1xuICAgIGUubGVmdFQgPSBEYXRlLm5vdygpO1xuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29yZFRhbWVkKGg6IGFueSwgcGxheWVySWQ6IHN0cmluZyk6IHZvaWQge1xuICByZWNvcmRNZW0oaCwgXCJ0YW1lZFwiLCBwbGF5ZXJJZCk7XG4gIGJ1bXBQbWVtKGgsIHBsYXllcklkLCAoZSkgPT4ge1xuICAgIGUudGFtZWQgPSB0cnVlO1xuICB9KTtcbn1cblxuLy8gMC4uMTogaG93IHN0cm9uZyB0aGUgZ3J1ZGdlIGFnYWluc3Qgb25lIHBsYXllciBpcyByaWdodCBub3cuXG5leHBvcnQgZnVuY3Rpb24gZ3J1ZGdlT2YoaDogYW55LCBwbGF5ZXJJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgY29uc3QgZSA9IHBtZW1PZihoKVtwbGF5ZXJJZF07XG4gIGlmICghZSB8fCAhZS5oaXRUIHx8IGUuaGl0cyA8PSAwKSByZXR1cm4gMDtcbiAgY29uc3QgYWdlID0gRGF0ZS5ub3coKSAtIGUuaGl0VDtcbiAgaWYgKGFnZSA+IEdSVURHRV9NUykgcmV0dXJuIDA7XG4gIGNvbnN0IGRlY2F5ID0gMSAtIGFnZSAvIEdSVURHRV9NUztcbiAgcmV0dXJuIE1hdGgubWluKDEsIGUuaGl0cyAqIDAuNCkgKiBkZWNheTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFjdGl2ZUdydWRnZU9mKGg6IGFueSk6IG51bWJlciB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGxldCBiZXN0ID0gMDtcbiAgZm9yIChjb25zdCBwaWQgb2YgT2JqZWN0LmtleXMocG1lbU9mKGgpKSkge1xuICAgIGNvbnN0IGUgPSBwbWVtT2YoaClbcGlkXTtcbiAgICBpZiAoIWUgfHwgIWUuaGl0VCB8fCBlLmhpdHMgPD0gMCkgY29udGludWU7XG4gICAgY29uc3QgYWdlID0gbm93IC0gZS5oaXRUO1xuICAgIGlmIChhZ2UgPiBHUlVER0VfTVMpIGNvbnRpbnVlO1xuICAgIGJlc3QgPSBNYXRoLm1heChiZXN0LCBNYXRoLm1pbigxLCBlLmhpdHMgKiAwLjQpICogKDEgLSBhZ2UgLyBHUlVER0VfTVMpKTtcbiAgfVxuICByZXR1cm4gYmVzdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1lbVN1bW1hcnkoaDogYW55KTogc3RyaW5nIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgbWFwID0gcG1lbU9mKGgpO1xuICBsZXQgZmVkID0gMDtcbiAgbGV0IHNhdmVkID0gMDtcbiAgbGV0IGhpdHMgPSAwO1xuICBsZXQgbGVmdCA9IDA7XG4gIGZvciAoY29uc3QgcGlkIG9mIE9iamVjdC5rZXlzKG1hcCkpIHtcbiAgICBjb25zdCBlID0gbWFwW3BpZF07XG4gICAgaWYgKCFlKSBjb250aW51ZTtcbiAgICBmZWQgKz0gZS5mZWQgPz8gMDtcbiAgICBzYXZlZCArPSBlLnNhdmVkID8/IDA7XG4gICAgaWYgKGUuaGl0VCAmJiBub3cgLSBlLmhpdFQgPCBHUlVER0VfTVMpIGhpdHMgKz0gZS5oaXRzID8/IDA7XG4gICAgaWYgKGUubGVmdFQgJiYgbm93IC0gZS5sZWZ0VCA8IDM2MDAwMDApIGxlZnQrKztcbiAgfVxuICByZXR1cm4gYFx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzOFx1MDQzQ1x1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0MzBcdTA0M0FcdTA0M0VcdTA0M0NcdTA0NDFcdTA0NDJcdTA0MzIgJHtmZWR9LCBcdTA0NDFcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzkgJHtzYXZlZH0sIFx1MDQzRVx1MDQzMVx1MDQzOFx1MDQzNCAke2hpdHN9LCBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0NDhcdTA0MzVcdTA0M0QgXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQzNFx1MDQzRVx1MDQzNlx1MDQzNFx1MDQ1MVx1MDQzQyAke2xlZnR9YDtcbn1cblxuLy8gLS0tLSBQbGFjZXMgKHNjb3V0IG1lbW9yeSwgbWF4IDUgcGVyIGhvcnNlKSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuY29uc3QgUExBQ0VfTUFYID0gNTtcbmNvbnN0IFBMQUNFX1RUTCA9IDMwICogNjAgKiAxMDAwO1xuXG5leHBvcnQgaW50ZXJmYWNlIFBsYWNlIHtcbiAgazogc3RyaW5nO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgejogbnVtYmVyO1xuICB0OiBudW1iZXI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwbGFjZXNPZihoOiBhbnkpOiBQbGFjZVtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksucGxhY2VzKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFyYXcpIHJldHVybiBbXTtcbiAgICBjb25zdCBhcnIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBbXTtcbiAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgIHJldHVybiBhcnJcbiAgICAgIC5maWx0ZXIoKHA6IGFueSkgPT4gcCAmJiB0eXBlb2YgcC5rID09PSBcInN0cmluZ1wiICYmIHR5cGVvZiBwLnggPT09IFwibnVtYmVyXCIgJiYgbm93IC0gcC50IDwgUExBQ0VfVFRMKVxuICAgICAgLnNsaWNlKC1QTEFDRV9NQVgpIGFzIFBsYWNlW107XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzYXZlUGxhY2VzKGg6IGFueSwgbGlzdDogUGxhY2VbXSk6IHZvaWQge1xuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5wbGFjZXMsIGxpc3QubGVuZ3RoID4gMCA/IEpTT04uc3RyaW5naWZ5KGxpc3Quc2xpY2UoLVBMQUNFX01BWCkpIDogdW5kZWZpbmVkKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbWVtYmVyUGxhY2UoaDogYW55LCBraW5kOiBzdHJpbmcsIGxvYzogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gcGxhY2VzT2YoaCk7XG4gICAgY29uc3QgbmVhciA9IGxpc3QuZmluZCgocCkgPT4gcC5rID09PSBraW5kICYmIE1hdGguaHlwb3QocC54IC0gbG9jLngsIHAueiAtIGxvYy56KSA8IDYpO1xuICAgIGNvbnN0IGVudHJ5OiBQbGFjZSA9IHsgazoga2luZCwgeDogbG9jLngsIHk6IGxvYy55LCB6OiBsb2MueiwgdDogRGF0ZS5ub3coKSB9O1xuICAgIGlmIChuZWFyKSB7XG4gICAgICBuZWFyLnggPSBlbnRyeS54O1xuICAgICAgbmVhci55ID0gZW50cnkueTtcbiAgICAgIG5lYXIueiA9IGVudHJ5Lno7XG4gICAgICBuZWFyLnQgPSBlbnRyeS50O1xuICAgIH0gZWxzZSB7XG4gICAgICBsaXN0LnB1c2goZW50cnkpO1xuICAgIH1cbiAgICB3aGlsZSAobGlzdC5sZW5ndGggPiBQTEFDRV9NQVgpIGxpc3Quc2hpZnQoKTtcbiAgICBzYXZlUGxhY2VzKGgsIGxpc3QpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gbmVhcmVzdFBsYWNlKGg6IGFueSwga2luZDogc3RyaW5nLCByYWRpdXMgPSA0OCk6IFBsYWNlIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgbGV0IGJlc3Q6IFBsYWNlIHwgdW5kZWZpbmVkO1xuICBsZXQgYmVzdEQgPSByYWRpdXM7XG4gIGZvciAoY29uc3QgcCBvZiBwbGFjZXNPZihoKSkge1xuICAgIGlmIChwLmsgIT09IGtpbmQpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHAueCAtIGxvYy54LCBwLnogLSBsb2Mueik7XG4gICAgaWYgKGQgPCBiZXN0RCkge1xuICAgICAgYmVzdEQgPSBkO1xuICAgICAgYmVzdCA9IHA7XG4gICAgfVxuICB9XG4gIHJldHVybiBiZXN0O1xufVxuXG4vLyBBIHNjb3V0IHNoYXJlcyByZW1lbWJlcmVkIHBsYWNlcyB3aXRoIHRoZSBoZXJkIGFyb3VuZCBpdC5cbmV4cG9ydCBmdW5jdGlvbiBzaGFyZVBsYWNlcyhmcm9tOiBhbnksIGRpbTogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IHBsYWNlc09mKGZyb20pO1xuICAgIGlmIChsaXN0Lmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IG90aGVycyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBmcm9tLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMjQsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICBmb3IgKGNvbnN0IG8gb2Ygb3RoZXJzKSB7XG4gICAgICBpZiAoby5pZCA9PT0gZnJvbS5pZCkgY29udGludWU7XG4gICAgICBmb3IgKGNvbnN0IHAgb2YgbGlzdCkgcmVtZW1iZXJQbGFjZShvLCBwLmssIHsgeDogcC54LCB5OiBwLnksIHo6IHAueiB9KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTGVhcm5lZCBjb21tYW5kcyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBjb25zdCBDTURfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGZvbGxvdzogXCJcdTA0MThcdTA0MzRcdTA0NDJcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDNDXCIsXG4gIHN0YXk6IFwiXHUwNDIxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiLFxuICBjYWxsOiBcIlx1MDQxRVx1MDQ0Mlx1MDQzQVx1MDQzQlx1MDQzOFx1MDQzQSBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzXCIsXG4gIGZseTogXCJcdTA0MTJcdTA0MzdcdTA0M0JcdTA0NTFcdTA0NDIgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMFwiLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNvbW1hbmRzT2YoaDogYW55KTogc3RyaW5nW10ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jbWQpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGFyciA9IEpTT04ucGFyc2UocmF3KTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoYXJyKSkgcmV0dXJuIFtdO1xuICAgIHJldHVybiBhcnIuZmlsdGVyKChjOiBhbnkpID0+IHR5cGVvZiBjID09PSBcInN0cmluZ1wiICYmIENNRF9SVVtjXSkuc2xpY2UoMCwgOCk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkQ29tbWFuZChoOiBhbnksIGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFDTURfUlVbaWRdKSByZXR1cm47XG4gIHRyeSB7XG4gICAgY29uc3QgbGlzdCA9IGNvbW1hbmRzT2YoaCk7XG4gICAgaWYgKGxpc3QuaW5jbHVkZXMoaWQpKSByZXR1cm47XG4gICAgbGlzdC5wdXNoKGlkKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuY21kLCBKU09OLnN0cmluZ2lmeShsaXN0LnNsaWNlKDAsIDgpKSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbi8vIC0tLS0gTWFya2V0IHByaWNlIGJyZWFrZG93biAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmV4cG9ydCBpbnRlcmZhY2UgUHJpY2VMaW5lIHtcbiAgcnU6IHN0cmluZztcbiAgdjogbnVtYmVyO1xuICBub3RlPzogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFByaWNlUmVzdWx0IHtcbiAgdG90YWw6IG51bWJlcjtcbiAgbGluZXM6IFByaWNlTGluZVtdO1xuICBncm9vbWVkOiBib29sZWFuO1xufVxuXG5jb25zdCBUUkFJVF9QUklDRTogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgYnJhdmU6IDIsXG4gIGZhc3Q6IDIsXG4gIGZyaWVuZGx5OiAyLFxuICBjYWxtOiAxLFxuICBzaHk6IDAsXG4gIHN0dWJib3JuOiAtMSxcbn07XG5cbmNvbnN0IE1PT0RfUFJJQ0U6IFJlY29yZDxNb29kLCBudW1iZXI+ID0ge1xuICBpbnNwaXJlZDogMixcbiAgY2FsbTogMCxcbiAgdGlyZWQ6IC0xLFxuICBzYWQ6IC0yLFxufTtcblxuLy8gdjEuODogdHJhbnNwYXJlbnQgcHJpY2UgPSBicmVlZCArIHRyYWluaW5nICsgdHJ1c3QgKyB0cmFpdCArIG1vb2QgK1xuLy8gY29tbWFuZHMgKyBncmVlbiBib251cyBmb3IgYSB3ZWxsLWdyb29tZWQgaG9yc2UuXG5leHBvcnQgZnVuY3Rpb24gcHJpY2VCcmVha2Rvd24oaDogYW55KTogUHJpY2VSZXN1bHQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBjb25zdCBsaW5lczogUHJpY2VMaW5lW10gPSBbXTtcbiAgY29uc3QgYmFzZSA9IGJyID8gMTAgKyBNYXRoLnJvdW5kKChici5oZWFsdGhbMF0gKyBici5oZWFsdGhbMV0pIC8gOCkgOiA4O1xuICBsaW5lcy5wdXNoKHsgcnU6IGBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzAgXHUwMEFCJHticiA/IGJyLm5hbWUucnUgOiBTLmJyZWVkTGFiZWwoaCl9XHUwMEJCYCwgdjogYmFzZSB9KTtcblxuICBjb25zdCBsdmwgPSBNYXRoLm1pbig2LCBNYXRoLmZsb29yKFMuZ2V0TnVtKGgsIFMuSy54cCwgMCkgLyAxMCkpO1xuICBsaW5lcy5wdXNoKHsgcnU6IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDNBXHUwNDMwXCIsIHY6IGx2bCB9KTtcblxuICBjb25zdCB0cnVzdCA9IE1hdGgucm91bmQoUy5ib25kT2YoaCkpICogMjtcbiAgbGluZXMucHVzaCh7IHJ1OiBgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1ICR7Uy5ib25kU3RhcnMoUy5ib25kTGV2ZWwoaCkpfWAsIHY6IHRydXN0IH0pO1xuXG4gIGNvbnN0IHRyID0gUy50cmFpdE9mKGgpO1xuICBjb25zdCB0cmFpdFYgPSBUUkFJVF9QUklDRVt0ci5pZF0gPz8gMDtcbiAgbGluZXMucHVzaCh7IHJ1OiBgXHUwNDI1XHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM1XHUwNDQwOiAke3RyLnJ1fWAsIHY6IHRyYWl0ViB9KTtcblxuICBjb25zdCBtb29kID0gbW9vZE9mKGgpO1xuICBjb25zdCBtb29kViA9IE1PT0RfUFJJQ0VbbW9vZF07XG4gIGxpbmVzLnB1c2goeyBydTogYFx1MDQxRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNTogJHtNT09EX0RFRlNbbW9vZF0ucnV9YCwgdjogbW9vZFYgfSk7XG5cbiAgY29uc3QgY21kcyA9IGNvbW1hbmRzT2YoaCk7XG4gIGxpbmVzLnB1c2goeyBydTogYFx1MDQxQVx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0QjogJHtjbWRzLmxlbmd0aCA+IDAgPyBjbWRzLm1hcCgoYykgPT4gQ01EX1JVW2NdKS5qb2luKFwiLCBcIikgOiBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwifWAsIHY6IGNtZHMubGVuZ3RoIH0pO1xuXG4gIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgY29uc3QgZ3Jvb21lZCA9XG4gICAgaHAuY3VyID49IGhwLm1heCAqIDAuOTUgJiZcbiAgICAhY29sZE5vdyhoKSAmJlxuICAgIGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy53ZXQpICE9PSB0cnVlICYmXG4gICAgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpICYmXG4gICAgUy5ib25kT2YoaCkgPj0gMyAmJlxuICAgIChtb29kID09PSBcImluc3BpcmVkXCIgfHwgbW9vZCA9PT0gXCJjYWxtXCIpO1xuICBsaW5lcy5wdXNoKHsgcnU6IFwiXHUwNDIzXHUwNDQ1XHUwNDNFXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQ0Q1wiLCB2OiBncm9vbWVkID8gMyA6IDAsIG5vdGU6IGdyb29tZWQgPyBcIlx1MDQzN1x1MDQzNVx1MDQzQlx1MDQ1MVx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MzFcdTA0M0VcdTA0M0RcdTA0NDNcdTA0NDFcIiA6IHVuZGVmaW5lZCB9KTtcblxuICBjb25zdCB0b3RhbCA9IE1hdGgubWF4KDMsIGxpbmVzLnJlZHVjZSgocywgbCkgPT4gcyArIGwudiwgMCkpO1xuICByZXR1cm4geyB0b3RhbCwgbGluZXMsIGdyb29tZWQgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBsYXllck5lYXJHZW5lcmljKGg6IGFueSwgaWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuc29tZSgocCkgPT4gcC5pZCA9PT0gaWQpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBzeXN0ZW0sIHdvcmxkIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgKiBhcyBTIGZyb20gXCIuL3N0YXRlXCI7XG5pbXBvcnQgeyBicmVlZE9mRW50aXR5IH0gZnJvbSBcIi4vYnJlZWRzXCI7XG5pbXBvcnQgeyBsb2dFcnJvciB9IGZyb20gXCIuL2RpYWdcIjtcbmltcG9ydCB7XG4gIGFkZENvbW1hbmQsXG4gIGNvbXB1dGVNb29kLFxuICBncnVkZ2VPZixcbiAgaGFzTWVtLFxuICBtb29kT2YsXG4gIG5lYXJlc3RQbGFjZSxcbiAgcmVjb3JkTGVmdCxcbiAgcmVjb3JkVGFtZWQsXG4gIHJlbWVtYmVyUGxhY2UsXG4gIHJvbGVPZixcbiAgc2V0TW9vZCxcbiAgc2hhcmVQbGFjZXMsXG59IGZyb20gXCIuL2FpXCI7XG5cbi8vIHYxLjYgaGVyZCBiZWhhdmlvdXI6IGxlYWRlciwgbW90aGVyLCBmZWFyLCByZXN0L3NsZWVwLCB3ZWF0aGVyLCBvd25lclxuLy8gcmVjb2duaXRpb24gYW5kIHNlbGYtZmVlZGluZy4gQmxvY2sgc2NhbnMgYXJlIGNhY2hlZCBwZXIgaG9yc2Ugc28gdGhlIHNhbWVcbi8vIGFyZWEgaXMgbm90IGNoZWNrZWQgYWdhaW4gYW5kIGFnYWluLlxuXG50eXBlIFdlYXRoZXIgPSBcImNsZWFyXCIgfCBcInJhaW5cIiB8IFwidGh1bmRlclwiO1xuXG5jb25zdCB3ZWF0aGVyQnlEaW0gPSBuZXcgTWFwPHN0cmluZywgV2VhdGhlcj4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGluaXRXZWF0aGVyKCk6IHZvaWQge1xuICB0cnkge1xuICAgICh3b3JsZC5hZnRlckV2ZW50cyBhcyBhbnkpLndlYXRoZXJDaGFuZ2U/LnN1YnNjcmliZSgoZXY6IGFueSkgPT4ge1xuICAgICAgY29uc3QgZGltID0gZXY/LmRpbWVuc2lvbjtcbiAgICAgIGlmICghZGltKSByZXR1cm47XG4gICAgICBjb25zdCB3ID0gU3RyaW5nKGV2Lm5ld1dlYXRoZXIgPz8gXCJcIikudG9Mb3dlckNhc2UoKTtcbiAgICAgIHdlYXRoZXJCeURpbS5zZXQoZGltLmlkLCB3LmluY2x1ZGVzKFwidGh1bmRlclwiKSA/IFwidGh1bmRlclwiIDogdy5pbmNsdWRlcyhcInJhaW5cIikgPyBcInJhaW5cIiA6IFwiY2xlYXJcIik7XG4gICAgfSk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBsb2dFcnJvcihcImluaXRXZWF0aGVyXCIsIGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB3ZWF0aGVyT2YoZGltOiBhbnkpOiBXZWF0aGVyIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gd2VhdGhlckJ5RGltLmdldChkaW0uaWQpID8/IFwiY2xlYXJcIjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiY2xlYXJcIjtcbiAgfVxufVxuXG4vLyAtLS0tIHYxLjc6IHdpbnRlciwgdHJlZXMsIGNvbGQsIG5hbWUgY2FsbCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5jb25zdCBMRUFGX0JMT0NLUyA9IFtcbiAgXCJtaW5lY3JhZnQ6b2FrX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpiaXJjaF9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6c3BydWNlX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpqdW5nbGVfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmFjYWNpYV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6ZGFya19vYWtfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0Om1hbmdyb3ZlX2xlYXZlc1wiLFxuICBcIm1pbmVjcmFmdDpjaGVycnlfbGVhdmVzXCIsXG4gIFwibWluZWNyYWZ0OmF6YWxlYV9sZWF2ZXNcIixcbiAgXCJtaW5lY3JhZnQ6YXphbGVhX2xlYXZlc19mbG93ZXJlZFwiLFxuXTtcblxuY29uc3QgU05PV19CTE9DS1MgPSBbXG4gIFwibWluZWNyYWZ0OnNub3dfbGF5ZXJcIixcbiAgXCJtaW5lY3JhZnQ6c25vd1wiLFxuICBcIm1pbmVjcmFmdDpwb3dkZXJfc25vd1wiLFxuICBcIm1pbmVjcmFmdDppY2VcIixcbiAgXCJtaW5lY3JhZnQ6cGFja2VkX2ljZVwiLFxuICBcIm1pbmVjcmFmdDpibHVlX2ljZVwiLFxuICBcIm1pbmVjcmFmdDpmcm9zdGVkX2ljZVwiLFxuXTtcblxuZXhwb3J0IGNvbnN0IFdBUk1fQkxPQ0tTID0gW1wiaHM6c3RhbGxcIiwgXCJtaW5lY3JhZnQ6Y2FtcGZpcmVcIiwgXCJtaW5lY3JhZnQ6c291bF9jYW1wZmlyZVwiXTtcblxuLy8gV2ludGVyIGlzIGRldGVjdGVkIGJ5IG5lYXJieSBzbm93IGFuZCBpY2UgYmxvY2tzICh0aGUgc3RhYmxlIEFQSSBoYXMgbm8gYmlvbWUgY2FsbCkuXG5leHBvcnQgZnVuY3Rpb24gaXNXaW50ZXJBdChoOiBhbnkpOiBib29sZWFuIHtcbiAgcmV0dXJuIGNhY2hlZEZpbmQoaCwgXCJzbm93XCIsIFNOT1dfQkxPQ0tTLCAzLCAtMSwgMSkgIT09IHVuZGVmaW5lZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhc1dpbnRlcnNob2UoaDogYW55KTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSA9PT0gXCJoczp3aW50ZXJfaG9yc2VzaG9lXCI7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNDb2xkKGg6IGFueSk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuY29sZCk7XG4gICAgcmV0dXJuIHR5cGVvZiB0ID09PSBcIm51bWJlclwiICYmIERhdGUubm93KCkgLSB0IDwgNjAwMDAwO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gbm90aWZ5T3duZXIoaDogYW55LCB0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFvd25lcklkKSByZXR1cm47XG4gICAgY29uc3QgbyA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICBpZiAoIW8gfHwgIW8uZGltZW5zaW9uIHx8IG8uZGltZW5zaW9uLmlkICE9PSBoLmRpbWVuc2lvbi5pZCkgcmV0dXJuO1xuICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoKG8ubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueCkgKiogMiArIChvLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLnopICoqIDIpO1xuICAgIGlmIChkIDw9IDIwKSAobyBhcyBhbnkpLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4odGV4dCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYXRjaENvbGQoaDogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmNvbGQsIERhdGUubm93KCkpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy53YXJtLCAwKTtcbiAgICAvLyB2MS44IG1lbW9yeTogYW4gb3duZXIgd2hvIGxlZnQgdGhlIGhvcnNlIGluIHRoZSByYWluIGlzIHJlbWVtYmVyZWQuXG4gICAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGlmIChvd25lcklkKSB7XG4gICAgICBsZXQgb3duZXJGYXIgPSB0cnVlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgbyA9IHdvcmxkLmdldEVudGl0eShvd25lcklkKTtcbiAgICAgICAgaWYgKG8gJiYgby5kaW1lbnNpb24gJiYgby5kaW1lbnNpb24uaWQgPT09IGguZGltZW5zaW9uLmlkKSB7XG4gICAgICAgICAgb3duZXJGYXIgPSBNYXRoLnNxcnQoKG8ubG9jYXRpb24ueCAtIGgubG9jYXRpb24ueCkgKiogMiArIChvLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLnopICoqIDIpID4gMTY7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBvd25lckZhciA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAob3duZXJGYXIpIHJlY29yZExlZnQoaCwgb3duZXJJZCk7XG4gICAgfVxuICAgIG5vdGlmeU93bmVyKGgsIGBcdUQ4M0VcdUREMjcgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzNFx1MDQzOFx1MDQzQlx1MDQ0MVx1MDQ0RihcdTA0MzBcdTA0NDFcdTA0NEMpIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0NTFcdTA0M0MhIFx1MDQyMVx1MDQzRVx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQzOSBcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5XHUwNDNCXHUwNDM1IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzRcdTA0MzBcdTA0MzkgXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDNFXHUwNDNBIFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzMi5gKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwiY2F0Y2hDb2xkXCIsIGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjdXJlQ29sZChoOiBhbnksIGhvdzogXCJoZXJiXCIgfCBcIndhcm1cIik6IHZvaWQge1xuICB0cnkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jb2xkLCB1bmRlZmluZWQpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy53YXJtLCAwKTtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGxvYy54LCB5OiBsb2MueSArIDEuMywgejogbG9jLnogfSk7XG4gICAgY29uc3Qgd2h5ID0gaG93ID09PSBcImhlcmJcIiA/IFwiXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDRCXCIgOiBcIlx1MDQ0Mlx1MDQ1MVx1MDQzRlx1MDQzQlx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzlcdTA0M0JcdTA0M0VcIjtcbiAgICBub3RpZnlPd25lcihoLCBgXHVEODNEXHVEQzlBICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0MzdcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzAhIFx1MDQxRlx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzQlx1MDQzRTogJHt3aHl9LmApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgbG9nRXJyb3IoXCJjdXJlQ29sZFwiLCBlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBlc2NhcGVSZShzOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gcy5yZXBsYWNlKC9bLiorP14ke30oKXxbXFxdXFxcXF0vZywgXCJcXFxcJCZcIik7XG59XG5cbi8vIEEgaG9yc2UgYW5zd2VycyB3aGVuIHRoZSBwbGF5ZXIgY2FsbHMgaXRzIG5hbWUgaW4gbmVhcmJ5IGNoYXQgKG9yIHdpdGhcbi8vIC9zY3JpcHRldmVudCBoczpjYWxsIDxuYW1lPikuIFdvcmQgYm91bmRzIGtlZXAgc2hvcnQgbmFtZXMgaW5zaWRlIG90aGVyXG4vLyB3b3JkcyBmcm9tIHRyaWdnZXJpbmcgdGhlIGNhbGwuXG5leHBvcnQgZnVuY3Rpb24gb25DaGF0Q2FsbChwbGF5ZXI6IGFueSwgbWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gIGlmICghcGxheWVyIHx8IHR5cGVvZiBtZXNzYWdlICE9PSBcInN0cmluZ1wiKSByZXR1cm47XG4gIGNvbnN0IHRleHQgPSBtZXNzYWdlLnRyaW0oKS50b0xvd2VyQ2FzZSgpO1xuICBpZiAodGV4dC5sZW5ndGggPCAyKSByZXR1cm47XG4gIGxldCBob3JzZXM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgaG9yc2VzID0gcGxheWVyLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBwbGF5ZXIubG9jYXRpb24sIG1heERpc3RhbmNlOiAyNCwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgbGV0IGNhbGxlZCA9IDA7XG4gIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICBpZiAoY2FsbGVkID49IDQpIGJyZWFrO1xuICAgIHRyeSB7XG4gICAgICBpZiAoIVMuaXNUYW1lZChoKSB8fCBoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICBjb25zdCByYXcgPSAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm5hbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZCkgPz8gKGgubmFtZVRhZyB8fCBcIlwiKTtcbiAgICAgIGNvbnN0IG5hbWUgPSByYXcudHJpbSgpLnRvTG93ZXJDYXNlKCk7XG4gICAgICBpZiAobmFtZS5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJlID0gbmV3IFJlZ0V4cChgKF58W15hLXpcdTA0MzAtXHUwNDRGXHUwNDUxMC05XSkke2VzY2FwZVJlKG5hbWUpfSgkfFteYS16XHUwNDMwLVx1MDQ0Rlx1MDQ1MTAtOV0pYCwgXCJpXCIpO1xuICAgICAgaWYgKCFyZS50ZXN0KHRleHQpKSBjb250aW51ZTtcbiAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5jYWxsLCBub3cgKyAxMjAwMCk7XG4gICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgICBhZGRDb21tYW5kKGgsIFwiY2FsbFwiKTtcbiAgICAgIGJyYWlucy5kZWxldGUoaC5pZCk7XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICBjYWxsZWQrKztcbiAgICAgIHBsYXllci5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQ0M1x1MDQ0MVx1MDQzQlx1MDQ0Qlx1MDQ0OFx1MDQzMFx1MDQzQihcdTA0MzApIFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0MzggXHUwNDMxXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDQyIWApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIGlmIChjYWxsZWQgPiAwKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsYXllci5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW1iaWVudFwiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5pdENoYXRDYWxsKCk6IHZvaWQge1xuICBjb25zdCBoYW5kbGVyID0gKGV2OiBhbnkpID0+IHtcbiAgICBjb25zdCBzZW5kZXIgPSBldj8uc2VuZGVyO1xuICAgIGNvbnN0IG1zZyA9IFN0cmluZyhldj8ubWVzc2FnZSA/PyBcIlwiKTtcbiAgICAvLyBiZWZvcmVFdmVudHMgcnVuIHJlYWQtb25seSwgc28gdGhlIHdvcmsgaXMgbW92ZWQgdG8gdGhlIG5leHQgdGljay5cbiAgICBzeXN0ZW0ucnVuKCgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9uQ2hhdENhbGwoc2VuZGVyLCBtc2cpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBsb2dFcnJvcihcImNoYXRDYWxsXCIsIGUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuICB0cnkge1xuICAgIGNvbnN0IGFmdGVyID0gKHdvcmxkIGFzIGFueSkuYWZ0ZXJFdmVudHM/LmNoYXRTZW5kO1xuICAgIGlmIChhZnRlciAmJiB0eXBlb2YgYWZ0ZXIuc3Vic2NyaWJlID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgIGFmdGVyLnN1YnNjcmliZShoYW5kbGVyKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYmVmb3JlID0gKHdvcmxkIGFzIGFueSkuYmVmb3JlRXZlbnRzPy5jaGF0U2VuZDtcbiAgICBpZiAoYmVmb3JlICYmIHR5cGVvZiBiZWZvcmUuc3Vic2NyaWJlID09PSBcImZ1bmN0aW9uXCIpIGJlZm9yZS5zdWJzY3JpYmUoaGFuZGxlcik7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICAvLyBjaGF0IGV2ZW50cyBhcmUgbm90IGluIHRoZSBzdGFibGUgMi4wIHR5cGVzOyAvc2NyaXB0ZXZlbnQgaHM6Y2FsbCBzdGlsbCB3b3Jrc1xuICAgIGxvZ0Vycm9yKFwiaW5pdENoYXRDYWxsXCIsIGUpO1xuICB9XG59XG5cbmNvbnN0IEZPQUxfRkxZX1RBRyA9IFwiaHNfZm9hbF9mbHlcIjtcblxuZnVuY3Rpb24gc3RhcnRGb2FsVGFrZW9mZihoOiBhbnksIG1vbTogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBjb25zdCBtbCA9IG1vbS5sb2NhdGlvbjtcbiAgICBjb25zdCBkeCA9IG1sLnggLSBsb2MueDtcbiAgICBjb25zdCBkeiA9IG1sLnogLSBsb2MuejtcbiAgICBjb25zdCBsZW4gPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopIHx8IDE7XG4gICAgaC5hZGRUYWcoRk9BTF9GTFlfVEFHKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgaC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IChkeCAvIGxlbikgKiAwLjM1LCB5OiAwLjU1LCB6OiAoZHogLyBsZW4pICogMC4zNSB9KTtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OmhlYXJ0X3BhcnRpY2xlXCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMC45LCB6OiBsb2MueiB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuLy8gV2luZ2VkIGZvYWxzIGxlYXJuIHRvIGZseTogdGhleSBob3AgaW50byB0aGUgYWlyIHdoZW4gdGhlIG1vdGhlciBpcyBmbHlpbmdcbi8vIGF3YXkgYW5kIGdsaWRlIGFmdGVyIGhlciwgdGhlbiBsYW5kIHJpZ2h0IGJlaGluZCBoZXIuXG5leHBvcnQgZnVuY3Rpb24gdGlja0ZvYWxGbGlnaHQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW0ZPQUxfRkxZX1RBR10gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IG1vbUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoIW1vbUlkIHx8ICFTLmlzQmFieShoKSkge1xuICAgICAgICAgIGgucmVtb3ZlVGFnKEZPQUxfRkxZX1RBRyk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IG1vbTogYW55O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIG1vbSA9IHdvcmxkLmdldEVudGl0eShtb21JZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIG1vbSA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIW1vbSB8fCAhbW9tLmRpbWVuc2lvbiB8fCBtb20uZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHtcbiAgICAgICAgICBoLnJlbW92ZVRhZyhGT0FMX0ZMWV9UQUcpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGxvYyA9IGgubG9jYXRpb247XG4gICAgICAgIGNvbnN0IG1sID0gbW9tLmxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkMyA9IE1hdGguc3FydCgobWwueCAtIGxvYy54KSAqKiAyICsgKG1sLnkgLSBsb2MueSkgKiogMiArIChtbC56IC0gbG9jLnopICoqIDIpO1xuICAgICAgICBpZiAoZDMgPD0gMi42IHx8IGQzID4gMjYpIHtcbiAgICAgICAgICBoLnJlbW92ZVRhZyhGT0FMX0ZMWV9UQUcpO1xuICAgICAgICAgIGguY2xlYXJWZWxvY2l0eSgpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGguYWRkRWZmZWN0KFwic2xvd19mYWxsaW5nXCIsIDIwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgIGNvbnN0IGR4ID0gbWwueCAtIGxvYy54O1xuICAgICAgICBjb25zdCBkeiA9IG1sLnogLSBsb2MuejtcbiAgICAgICAgY29uc3QgbGVuID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KSB8fCAxO1xuICAgICAgICBjb25zdCBsaWZ0ID0gbWwueSA+IGxvYy55ICsgMC41ID8gMC4yIDogLTAuMTtcbiAgICAgICAgY29uc3QgY3VyID0gaC5nZXRWZWxvY2l0eSgpO1xuICAgICAgICBoLmFwcGx5SW1wdWxzZSh7XG4gICAgICAgICAgeDogTWF0aC5tYXgoLTAuMywgTWF0aC5taW4oMC4zLCAoZHggLyBsZW4pICogMC4zIC0gY3VyLngpKSxcbiAgICAgICAgICB5OiBNYXRoLm1heCgtMC4zLCBNYXRoLm1pbigwLjMsIGxpZnQgLSBjdXIueSkpLFxuICAgICAgICAgIHo6IE1hdGgubWF4KC0wLjMsIE1hdGgubWluKDAuMywgKGR6IC8gbGVuKSAqIDAuMyAtIGN1ci56KSksXG4gICAgICAgIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG4vLyAtLS0tIENhY2hlZCBibG9jayBzZWFyY2ggLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5pbnRlcmZhY2UgU2NhbkVudHJ5IHtcbiAgdDogbnVtYmVyO1xuICBxOiBzdHJpbmc7XG4gIHJlczogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG59XG5cbmNvbnN0IHNjYW5DYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCBTY2FuRW50cnk+KCk7XG5jb25zdCBTQ0FOX1RUTCA9IDYwMDA7XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWNoZWRGaW5kKFxuICBoOiBhbnksXG4gIGtpbmQ6IHN0cmluZyxcbiAgaWRzOiBzdHJpbmdbXSxcbiAgcmFkaXVzOiBudW1iZXIsXG4gIGR5TWluID0gLTIsXG4gIGR5TWF4ID0gMixcbik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkIHtcbiAgbGV0IGtleTogc3RyaW5nO1xuICBsZXQgcTogc3RyaW5nO1xuICBsZXQgbG9jOiBhbnk7XG4gIHRyeSB7XG4gICAgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBrZXkgPSBgJHtoLmlkfToke2tpbmR9YDtcbiAgICBxID0gYCR7TWF0aC5mbG9vcihsb2MueCAvIDQpfSwke01hdGguZmxvb3IobG9jLnkgLyA0KX0sJHtNYXRoLmZsb29yKGxvYy56IC8gNCl9YDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBoaXQgPSBzY2FuQ2FjaGUuZ2V0KGtleSk7XG4gIGlmIChoaXQgJiYgaGl0LnEgPT09IHEgJiYgbm93IC0gaGl0LnQgPCBTQ0FOX1RUTCkgcmV0dXJuIGhpdC5yZXM7XG4gIGlmIChzY2FuQ2FjaGUuc2l6ZSA+IDcwMCkgc2NhbkNhY2hlLmNsZWFyKCk7XG4gIGxldCBiZXN0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB8IHVuZGVmaW5lZDtcbiAgbGV0IGJlc3REID0gSW5maW5pdHk7XG4gIGxldCBkaW06IGFueTtcbiAgdHJ5IHtcbiAgICBkaW0gPSBoLmRpbWVuc2lvbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBjb25zdCBieCA9IE1hdGguZmxvb3IobG9jLngpO1xuICBjb25zdCBieSA9IE1hdGguZmxvb3IobG9jLnkpO1xuICBjb25zdCBieiA9IE1hdGguZmxvb3IobG9jLnopO1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBjb25zdCBkMiA9IGR4ICogZHggKyBkeiAqIGR6O1xuICAgICAgaWYgKGQyID49IGJlc3REKSBjb250aW51ZTtcbiAgICAgIGZvciAobGV0IGR5ID0gZHlNaW47IGR5IDw9IGR5TWF4OyBkeSsrKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4ICsgZHgsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogfSk7XG4gICAgICAgICAgaWYgKGIgJiYgaWRzLmluY2x1ZGVzKGIudHlwZUlkKSkge1xuICAgICAgICAgICAgYmVzdEQgPSBkMjtcbiAgICAgICAgICAgIGJlc3QgPSB7IHg6IGJ4ICsgZHggKyAwLjUsIHk6IGJ5ICsgZHksIHo6IGJ6ICsgZHogKyAwLjUgfTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gY2h1bmsgbm90IGxvYWRlZFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHNjYW5DYWNoZS5zZXQoa2V5LCB7IHQ6IG5vdywgcSwgcmVzOiBiZXN0IH0pO1xuICByZXR1cm4gYmVzdDtcbn1cblxuLy8gLS0tLSBNb3ZlbWVudCBoZWxwZXJzIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuZnVuY3Rpb24gc3RlcFRvd2FyZChoOiBhbnksIHQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9LCBzcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICBjb25zdCBkeCA9IHQueCAtIGxvYy54O1xuICAgIGNvbnN0IGR6ID0gdC56IC0gbG9jLno7XG4gICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgaWYgKGQgPCAwLjQpIHJldHVybjtcbiAgICBjb25zdCBzID0gTWF0aC5taW4oc3BlZWQsIGQpO1xuICAgIGxldCBkeSA9IDA7XG4gICAgaWYgKHQueSA+IGxvYy55ICsgMS4xKSBkeSA9IDAuNTtcbiAgICBlbHNlIGlmICh0LnkgPCBsb2MueSAtIDEuMSkgZHkgPSAtMC41O1xuICAgIGgudGVsZXBvcnQoeyB4OiBsb2MueCArIChkeCAvIGQpICogcywgeTogbG9jLnkgKyBkeSwgejogbG9jLnogKyAoZHogLyBkKSAqIHMgfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc05pZ2h0Tm93KCk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHQgPSAod29ybGQgYXMgYW55KS5nZXRUaW1lT2ZEYXkgPyB3b3JsZC5nZXRUaW1lT2ZEYXkoKSA6IDA7XG4gICAgcmV0dXJuIHQgPiAxMzAwMCAmJiB0IDwgMjMwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFuaWMoaDogYW55LCBmcm9tOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGxldCBkeCA9IGxvYy54IC0gZnJvbS54O1xuICAgIGxldCBkeiA9IGxvYy56IC0gZnJvbS56O1xuICAgIGxldCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICBpZiAoZCA8IDAuMSkge1xuICAgICAgY29uc3QgYSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGR4ID0gTWF0aC5jb3MoYSk7XG4gICAgICBkeiA9IE1hdGguc2luKGEpO1xuICAgICAgZCA9IDE7XG4gICAgfVxuICAgIGguYXBwbHlJbXB1bHNlKHsgeDogKGR4IC8gZCkgKiAwLjU1LCB5OiAwLjIyLCB6OiAoZHogLyBkKSAqIDAuNTUgfSk7XG4gICAgaC5hZGRFZmZlY3QoXCJzcGVlZFwiLCA2MCwgeyBhbXBsaWZpZXI6IDIsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIGguYWRkVGFnKFwiaHNfZmxlZVwiKTtcbiAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksucmVzdCwgMCk7XG4gICAgYnJhaW5zLmRlbGV0ZShoLmlkKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGxvZ0Vycm9yKFwicGFuaWNcIiwgZSk7XG4gIH1cbn1cblxuLy8gLS0tLSBPd25lciByZWNvZ25pdGlvbiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuY29uc3Qgb3duZXJTZWVuID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbmNvbnN0IHN0cmFuZ2VyV2FybiA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbmV4cG9ydCBmdW5jdGlvbiBzdHJhbmdlcldhcm5UaWNrKGhvcnNlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBsYXN0ID0gc3RyYW5nZXJXYXJuLmdldChob3JzZUlkKSA/PyAwO1xuICBpZiAobm93IC0gbGFzdCA8IDQwMDApIHJldHVybiBmYWxzZTtcbiAgc3RyYW5nZXJXYXJuLnNldChob3JzZUlkLCBub3cpO1xuICBpZiAoc3RyYW5nZXJXYXJuLnNpemUgPiA0MDApIHN0cmFuZ2VyV2Fybi5jbGVhcigpO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuLy8gLS0tLSB2MS44OiBVdGlsaXR5IEFJIGJyYWluIHdpdGggaHlzdGVyZXNpcyBhbmQgTE9EIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbmludGVyZmFjZSBCcmFpbiB7XG4gIGdvYWw6IHN0cmluZztcbiAgdW50aWw6IG51bWJlcjtcbiAgbmV4dFRoaW5rOiBudW1iZXI7XG4gIHRhcmdldD86IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9O1xuICBzY29yZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ2FuZCB7XG4gIGdvYWw6IHN0cmluZztcbiAgc2NvcmU6IG51bWJlcjtcbiAgdGFyZ2V0PzogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH07XG59XG5cbmNvbnN0IGJyYWlucyA9IG5ldyBNYXA8c3RyaW5nLCBCcmFpbj4oKTtcbmNvbnN0IHNlbnRpbmVsV2FybkF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbmNvbnN0IHB1c2hBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBwbGF5QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuY29uc3Qgc2NvdXRBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5jb25zdCBzY291dFR1cm4gPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4vLyBMT0QgKGxldmVsIG9mIGRldGFpbCk6IG5lYXIgaG9yc2VzIHRoaW5rIGV2ZXJ5IDEtMS41IHMsIG1pZGRsZSBvbmVzIGV2ZXJ5XG4vLyAzLTUgcywgZmFyIG9uZXMgKD4gNjQgYmxvY2tzKSBza2lwIHRoZSBicmFpbiBhbmQgY2F0Y2ggdXAgb24gcmV0dXJuLlxuY29uc3QgTE9EX05FQVIgPSAzMjtcbmNvbnN0IExPRF9NSUQgPSA2NDtcbmNvbnN0IExPQ0tfTUlOID0gNTAwMDtcbmNvbnN0IExPQ0tfVkFSID0gNTAwMDtcbmNvbnN0IEhZU1RFUkVTSVMgPSAxNTtcbmNvbnN0IFVSR0VOVCA9IDg1O1xuXG5leHBvcnQgY29uc3QgR09BTF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgaWRsZTogXCJcdTA0M0VcdTA0NDJcdTA0MzRcdTA0NEJcdTA0NDVcdTA0MzBcdTA0MzVcdTA0NDJcIixcbiAgd2F0ZXI6IFwiXHUwNDM4XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzQSBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzVcIixcbiAgZm9vZDogXCJcdTA0MzhcdTA0NDlcdTA0MzVcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXCIsXG4gIHNhbHQ6IFwiXHUwNDM4XHUwNDQ5XHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzRVx1MDQzQlx1MDQ0Q1wiLFxuICBzbGVlcDogXCJcdTA0NDFcdTA0M0ZcdTA0MzhcdTA0NDIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzOFx1MDQ0OVx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0M0VcdTA0M0RcIixcbiAgaGlkZTogXCJcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0NDdcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNFXHUwNDQyIFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzN1x1MDQ0QlwiLFxuICBjYWxsOiBcIlx1MDQzMVx1MDQzNVx1MDQzNlx1MDQzOFx1MDQ0MiBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDQzXCIsXG4gIGhlcmQ6IFwiXHUwNDM4XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzMiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0NEUgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDQzXHUwNDNEXHUwNDMwXCIsXG4gIGZyaWVuZDogXCJcdTA0MzNcdTA0NDNcdTA0M0JcdTA0NEZcdTA0MzVcdTA0NDIgXHUwNDQxIFx1MDQzNFx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzRVx1MDQzQ1wiLFxuICBwbGF5OiBcIlx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNVx1MDQ0MlwiLFxuICBzZW50aW5lbDogXCJcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzhcdTA0NDIgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1wiLFxuICBsZWFkZXI6IFwiXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQ0M1x1MDQzRCBcdTA0M0EgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzVcIixcbiAgbmFubnk6IFwiXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzN1x1MDQzMCBcdTA0MzZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NEZcdTA0NDJcdTA0MzBcdTA0M0NcdTA0MzhcIixcbiAgc2NvdXQ6IFwiXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDM1XHUwNDM0XHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMFwiLFxuICB5aWVsZDogXCJcdTA0NDNcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0ZcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDQzXCIsXG4gIGJlbGw6IFwiXHUwNDM4XHUwNDM0XHUwNDUxXHUwNDQyIFx1MDQzQSBcdTA0MzRcdTA0M0VcdTA0M0NcdTA0NDMgXHUwNDNGXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQ0M1wiLFxuICBmaXJlOiBcIlx1MDQ0MVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0VcdTA0NDIgXHUwNDNFXHUwNDMzXHUwNDNEXHUwNDRGXCIsXG4gIGF2b2lkOiBcIlx1MDQzRVx1MDQ0Mlx1MDQ0NVx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0M0VcdTA0NDIgXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDM0XHUwNDQ3XHUwNDM4XHUwNDNBXHUwNDMwXCIsXG59O1xuXG5jb25zdCBUSFJFQVRfUlU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIHpvbWJpZTogXCJcdTA0MTdcdTA0M0VcdTA0M0NcdTA0MzFcdTA0MzhcIixcbiAgaHVzazogXCJcdTA0MjVcdTA0MzBcdTA0NDFcdTA0M0FcIixcbiAgZHJvd25lZDogXCJcdTA0MjNcdTA0NDJcdTA0M0VcdTA0M0ZcdTA0M0JcdTA0MzVcdTA0M0RcdTA0M0RcdTA0MzhcdTA0M0FcIixcbiAgem9tYmllX3ZpbGxhZ2VyOiBcIlx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcIixcbiAgem9tYmllX3ZpbGxhZ2VyX3YyOiBcIlx1MDQxN1x1MDQzRVx1MDQzQ1x1MDQzMVx1MDQzOC1cdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcIixcbiAgc2tlbGV0b246IFwiXHUwNDIxXHUwNDNBXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDQyXCIsXG4gIHN0cmF5OiBcIlx1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzRVx1MDQ0MFwiLFxuICBwaWxsYWdlcjogXCJcdTA0MjBcdTA0MzBcdTA0MzdcdTA0MzFcdTA0M0VcdTA0MzlcdTA0M0RcdTA0MzhcdTA0M0FcIixcbiAgdmluZGljYXRvcjogXCJcdTA0MUZcdTA0M0VcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0RcdTA0MzhcdTA0M0FcIixcbiAgZXZvY2F0aW9uX2lsbGFnZXI6IFwiXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDXCIsXG4gIGNyZWVwZXI6IFwiXHUwNDFBXHUwNDQwXHUwNDM4XHUwNDNGXHUwNDM1XHUwNDQwXCIsXG4gIHNwaWRlcjogXCJcdTA0MUZcdTA0MzBcdTA0NDNcdTA0M0FcIixcbiAgY2F2ZV9zcGlkZXI6IFwiXHUwNDFGXHUwNDM1XHUwNDQ5XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQzMFx1MDQ0M1x1MDQzQVwiLFxuICB3aXRjaDogXCJcdTA0MTJcdTA0MzVcdTA0MzRcdTA0NENcdTA0M0NcdTA0MzBcIixcbiAgd29sZjogXCJcdTA0MTJcdTA0M0VcdTA0M0JcdTA0M0FcIixcbn07XG5cbmZ1bmN0aW9uIGdvYWxPZihoOiBhbnkpOiBzdHJpbmcge1xuICBjb25zdCBnID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmdvYWwpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgcmV0dXJuIGcgJiYgR09BTF9SVVtnXSA/IGcgOiBcImlkbGVcIjtcbn1cblxuZnVuY3Rpb24gc2V0R29hbFByb3AoaDogYW55LCBnb2FsOiBzdHJpbmcpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmdvYWwpICE9PSBnb2FsKSBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuZ29hbCwgZ29hbCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGRpc3QyKGE6IGFueSwgYjogYW55KTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGguc3FydCgoYS54IC0gYi54KSAqKiAyICsgKGEueiAtIGIueikgKiogMik7XG59XG5cbmZ1bmN0aW9uIGhhc2hTaWRlKHM6IHN0cmluZyk6IG51bWJlciB7XG4gIGxldCBzdW0gPSAwO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHMubGVuZ3RoOyBpKyspIHN1bSA9IChzdW0gKyBzLmNoYXJDb2RlQXQoaSkpICUgNztcbiAgcmV0dXJuIHN1bSAlIDIgPT09IDAgPyAxIDogLTE7XG59XG5cbmZ1bmN0aW9uIGZpbmRUaHJlYXQoZGltOiBhbnksIGxvYzogYW55LCByYWRpdXM6IG51bWJlciwgdGFtZWQ6IGJvb2xlYW4pOiBhbnkgfCB1bmRlZmluZWQge1xuICB0cnkge1xuICAgIGNvbnN0IG1vYnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogcmFkaXVzLCBmYW1pbGllczogW1wibW9uc3RlclwiXSB9KTtcbiAgICBsZXQgYmVzdDogYW55O1xuICAgIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgbSBvZiBtb2JzKSB7XG4gICAgICBpZiAoIVMuSE9TVElMRV9UWVBFUy5oYXMobS50eXBlSWQpKSBjb250aW51ZTtcbiAgICAgIGlmIChtLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6d29sZlwiICYmIHRhbWVkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGQyID0gKG0ubG9jYXRpb24ueCAtIGxvYy54KSAqKiAyICsgKG0ubG9jYXRpb24ueiAtIGxvYy56KSAqKiAyO1xuICAgICAgaWYgKGQyIDwgYmVzdEQpIHtcbiAgICAgICAgYmVzdEQgPSBkMjtcbiAgICAgICAgYmVzdCA9IG07XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIGZpcmVPZihoOiBhbnkpOiBib29sZWFuIHtcbiAgdHJ5IHtcbiAgICBpZiAoKGggYXMgYW55KS5pc09uRmlyZSA9PT0gdHJ1ZSkgcmV0dXJuIHRydWU7XG4gICAgcmV0dXJuIGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0Om9uZmlyZVwiKSAhPT0gdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gZ3JvdW5kWShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IGJ4ID0gTWF0aC5mbG9vcih4KTtcbiAgY29uc3QgYnogPSBNYXRoLmZsb29yKHopO1xuICBjb25zdCBieSA9IE1hdGguZmxvb3IoeSk7XG4gIGZvciAobGV0IGR5ID0gNTsgZHkgPj0gLTU7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IGJ4LCB5OiBieSArIGR5LCB6OiBieiB9KTtcbiAgICAgIGlmIChiICYmIGIuaXNTb2xpZCAmJiBiLnR5cGVJZCAhPT0gXCJtaW5lY3JhZnQ6d2F0ZXJcIiAmJiAhYi50eXBlSWQuaW5jbHVkZXMoXCJsZWF2ZXNcIikpIHJldHVybiBieSArIGR5ICsgMTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGNodW5rIG1heSBub3QgYmUgbG9hZGVkXG4gICAgfVxuICB9XG4gIHJldHVybiB5O1xufVxuXG5mdW5jdGlvbiBncm91bmRQb2ludChkaW06IGFueSwgcDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0pOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIHJldHVybiB7IHg6IHAueCwgeTogZ3JvdW5kWShkaW0sIHAueCwgcC55LCBwLnopLCB6OiBwLnogfTtcbn1cblxuZnVuY3Rpb24gY2xlYXJSZXN0KGg6IGFueSk6IHZvaWQge1xuICBpZiAoTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksucmVzdCwgMCkpID4gMCkge1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5yZXN0LCAwKTtcbiAgICB0cnkge1xuICAgICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBjYXRjaFVwKGg6IGFueSwgZWxhcHNlZE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgLy8gRmFyIGF3YXkgKD4gNjQgYmxvY2tzKSB0aGUgYnJhaW4gZG9lcyBub3QgcnVuOyBvbiByZXR1cm4gdGhpcnN0IGFuZCByZXN0XG4gIC8vIGFyZSBzZXR0bGVkIGJ5IHRoZSBlbGFwc2VkIHRpbWUuXG4gIGNvbnN0IG1pbnV0ZXMgPSBNYXRoLm1pbig2MCwgZWxhcHNlZE1zIC8gNjAwMDApO1xuICBjb25zdCB0aGlyc3QgPSBNYXRoLm1heCgwLCBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApIC0gbWludXRlcyAqIDEuNSk7XG4gIFMuc2V0TnVtKGgsIFMuSy50aGlyc3QsIHRoaXJzdCk7XG4gIFMuc2V0TnVtKGgsIFMuSy5yZXN0LCAwKTtcbiAgdHJ5IHtcbiAgICBoLnJlbW92ZUVmZmVjdChcInNsb3duZXNzXCIpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB1cGRhdGVNb29kKGg6IGFueSwgZGltOiBhbnksIG5pZ2h0OiBib29sZWFuKTogdm9pZCB7XG4gIFMuc2V0TnVtKGgsIFMuSy5tb29kVCwgRGF0ZS5ub3coKSk7XG4gIGxldCBuZWFyRnJpZW5kID0gZmFsc2U7XG4gIGxldCBvd25lck5lYXIgPSBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBvdGhlcnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogaC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDEwLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgbmVhckZyaWVuZCA9IG90aGVycy5zb21lKChvOiBhbnkpID0+IG8uaWQgIT09IGguaWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmIChvd25lcklkKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG8gPSB3b3JsZC5nZXRFbnRpdHkob3duZXJJZCk7XG4gICAgICBvd25lck5lYXIgPSAhIW8gJiYgby5kaW1lbnNpb24/LmlkID09PSBkaW0uaWQgJiYgZGlzdDIoby5sb2NhdGlvbiwgaC5sb2NhdGlvbikgPCAxMjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuICAvLyBBIHdhbGsgd2l0aCBhIGZyaWVuZCBjdXJlcyBzYWRuZXNzLlxuICBpZiAobmVhckZyaWVuZCAmJiBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMDUpIHtcbiAgICBjb25zdCB0ID0gUy5nZXROdW0oaCwgUy5LLmZyaWVuZFQsIDApICsgMzAwMDtcbiAgICBpZiAodCA+PSA2MDAwKSB7XG4gICAgICBTLnNldE51bShoLCBTLksud2Fsa2VkQXQsIERhdGUubm93KCkpO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmZyaWVuZFQsIDApO1xuICAgIH0gZWxzZSB7XG4gICAgICBTLnNldE51bShoLCBTLksuZnJpZW5kVCwgdCk7XG4gICAgfVxuICB9XG4gIHNldE1vb2QoaCwgY29tcHV0ZU1vb2QoaCwgeyBuaWdodCwgbmVhckZyaWVuZCwgb3duZXJOZWFyIH0pKTtcbn1cblxuZnVuY3Rpb24gcmVjb2duaXplT3duZXIoaDogYW55LCBkaW06IGFueSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAoIW93bmVySWQpIHJldHVybjtcbiAgaWYgKCFoYXNNZW0oaCwgXCJ0YW1lZFwiLCBvd25lcklkKSkgcmVjb3JkVGFtZWQoaCwgb3duZXJJZCk7XG4gIGxldCBvd25lcjogYW55O1xuICB0cnkge1xuICAgIG93bmVyID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICB9IGNhdGNoIHtcbiAgICBvd25lciA9IHVuZGVmaW5lZDtcbiAgfVxuICBpZiAoIW93bmVyIHx8ICFvd25lci5kaW1lbnNpb24gfHwgb3duZXIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHJldHVybjtcbiAgY29uc3QgZCA9IGRpc3QyKG93bmVyLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgaWYgKGQgPCA2KSB7XG4gICAgY29uc3QgcHJldiA9IG93bmVyU2Vlbi5nZXQoaC5pZCk7XG4gICAgb3duZXJTZWVuLnNldChoLmlkLCBub3cpO1xuICAgIGlmIChvd25lclNlZW4uc2l6ZSA+IDQwMCkgb3duZXJTZWVuLmNsZWFyKCk7XG4gICAgaWYgKHByZXYgIT09IHVuZGVmaW5lZCAmJiBub3cgLSBwcmV2ID4gMTUwMDApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIG93bmVyLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4oYFx1RDgzRFx1REMzNCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDQzXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDNCKFx1MDQzMCkgXHUwNDQyXHUwNDM1XHUwNDMxXHUwNDRGIWApO1xuICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIG93bmVyRW50aXR5T2YoaDogYW55LCBkaW06IGFueSk6IGFueSB7XG4gIGNvbnN0IGlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmICghaWQpIHJldHVybiB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgY29uc3QgbyA9IHdvcmxkLmdldEVudGl0eShpZCk7XG4gICAgcmV0dXJuIG8gJiYgby5kaW1lbnNpb24gJiYgby5kaW1lbnNpb24uaWQgPT09IGRpbS5pZCA/IG8gOiB1bmRlZmluZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZnVuY3Rpb24gZm9ybWF0aW9uVGFyZ2V0KGg6IGFueSwgbGVhZGVyOiBhbnkpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIC8vIEZvcm1hdGlvbjogdGhlIGxlYWRlciBpcyBpbiBmcm9udCwgZm9hbHMgYW5kIHRoZSBuYW5ueSBzdGF5IGluIHRoZSBjZW50cmUsXG4gIC8vIGJyYXZlIGFkdWx0cyB3YWxrIG9uIHRoZSBmbGFua3MuXG4gIGNvbnN0IGxsID0gbGVhZGVyLmxvY2F0aW9uO1xuICBsZXQgcm90ID0gMDtcbiAgdHJ5IHtcbiAgICByb3QgPSAobGVhZGVyLmdldFJvdGF0aW9uKCkueSAqIE1hdGguUEkpIC8gMTgwO1xuICB9IGNhdGNoIHtcbiAgICByb3QgPSAwO1xuICB9XG4gIGNvbnN0IGZ4ID0gLU1hdGguc2luKHJvdCk7XG4gIGNvbnN0IGZ6ID0gTWF0aC5jb3Mocm90KTtcbiAgY29uc3QgcnggPSAtZno7XG4gIGNvbnN0IHJ6ID0gZng7XG4gIGNvbnN0IHNpZGUgPSBoYXNoU2lkZShoLmlkKTtcbiAgbGV0IGJhY2sgPSAxLjI7XG4gIGxldCBsYXQgPSAyLjQgKiBzaWRlO1xuICBpZiAoUy5pc0JhYnkoaCkpIHtcbiAgICBiYWNrID0gMi42O1xuICAgIGxhdCA9IDAuNyAqIHNpZGU7XG4gIH0gZWxzZSB7XG4gICAgY29uc3Qgcm9sZSA9IHJvbGVPZihoKTtcbiAgICBpZiAocm9sZSA9PT0gXCJuYW5ueVwiKSB7XG4gICAgICBiYWNrID0gMi4yO1xuICAgICAgbGF0ID0gMS40ICogc2lkZTtcbiAgICB9IGVsc2UgaWYgKHJvbGUgPT09IFwic2VudGluZWxcIikge1xuICAgICAgYmFjayA9IDAuNTtcbiAgICAgIGxhdCA9IDMuMiAqIHNpZGU7XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSBcImxlYWRlclwiKSB7XG4gICAgICBiYWNrID0gMDtcbiAgICAgIGxhdCA9IDA7XG4gICAgfVxuICB9XG4gIHJldHVybiB7IHg6IGxsLnggLSBmeCAqIGJhY2sgKyByeCAqIGxhdCwgeTogbGwueSwgejogbGwueiAtIGZ6ICogYmFjayArIHJ6ICogbGF0IH07XG59XG5cbmZ1bmN0aW9uIGZvYWxzTmVhcihkaW06IGFueSwgbG9jOiBhbnksIHJhZGl1czogbnVtYmVyKTogYW55W10ge1xuICB0cnkge1xuICAgIHJldHVybiBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogbG9jLCBtYXhEaXN0YW5jZTogcmFkaXVzLCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSkuZmlsdGVyKChlOiBhbnkpID0+IFMuaXNCYWJ5KGUpKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbmZ1bmN0aW9uIGhlcmRDZW50ZXJPZihoOiBhbnksIGRpbTogYW55LCBsZWFkZXI/OiBhbnkpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGNvbnN0IGJhc2UgPSBsZWFkZXIgJiYgbGVhZGVyLmRpbWVuc2lvbiAmJiBsZWFkZXIuZGltZW5zaW9uLmlkID09PSBkaW0uaWQgPyBsZWFkZXIubG9jYXRpb24gOiBoLmxvY2F0aW9uO1xuICBsZXQgeCA9IGJhc2UueDtcbiAgbGV0IHkgPSBiYXNlLnk7XG4gIGxldCB6ID0gYmFzZS56O1xuICBsZXQgbiA9IDE7XG4gIHRyeSB7XG4gICAgY29uc3QgbmVhciA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICBmb3IgKGNvbnN0IG8gb2YgbmVhcikge1xuICAgICAgaWYgKG8uaWQgPT09IGguaWQgfHwgby5oYXNUYWcoXCJoc19sZWFkXCIpIHx8IFMuaXNCYWJ5KG8pKSBjb250aW51ZTtcbiAgICAgIHggKz0gby5sb2NhdGlvbi54O1xuICAgICAgeSArPSBvLmxvY2F0aW9uLnk7XG4gICAgICB6ICs9IG8ubG9jYXRpb24uejtcbiAgICAgIG4rKztcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG4gIHJldHVybiB7IHg6IHggLyBuLCB5OiB5IC8gbiwgejogeiAvIG4gfTtcbn1cblxuZnVuY3Rpb24gc2VudGluZWxQb3N0KGg6IGFueSwgZGltOiBhbnksIGxlYWRlcjogYW55KTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBpZiAoIWxlYWRlciB8fCAhbGVhZGVyLmRpbWVuc2lvbiB8fCBsZWFkZXIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHJldHVybiBoLmxvY2F0aW9uO1xuICBjb25zdCBiYXNlID0gbGVhZGVyLmxvY2F0aW9uO1xuICBjb25zdCBhbmcgPSAoKE1hdGguZmxvb3IoRGF0ZS5ub3coKSAvIDgwMDApICUgMTIpICogMzAgKiBNYXRoLlBJKSAvIDE4MDtcbiAgY29uc3QgeCA9IGJhc2UueCArIE1hdGguY29zKGFuZykgKiA0LjU7XG4gIGNvbnN0IHogPSBiYXNlLnogKyBNYXRoLnNpbihhbmcpICogNC41O1xuICByZXR1cm4geyB4LCB5OiBncm91bmRZKGRpbSwgeCwgYmFzZS55LCB6KSwgeiB9O1xufVxuXG5mdW5jdGlvbiB0dXJuSGVhZChoOiBhbnksIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgeWF3ID0gTWF0aC5zaW4obm93IC8gMTUwMCkgKiA3MDtcbiAgICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICAgIGgudGVsZXBvcnQoeyB4OiBsb2MueCwgeTogbG9jLnksIHo6IGxvYy56IH0sIHsgcm90YXRpb246IHsgeDogMCwgeTogeWF3IH0gfSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHNlbnRpbmVsV2FybihoOiBhbnksIG1vYjogYW55LCBub3c6IG51bWJlcik6IHZvaWQge1xuICBpZiAobm93IC0gKHNlbnRpbmVsV2FybkF0LmdldChoLmlkKSA/PyAwKSA8IDYwMDApIHJldHVybjtcbiAgc2VudGluZWxXYXJuQXQuc2V0KGguaWQsIG5vdyk7XG4gIGlmIChzZW50aW5lbFdhcm5BdC5zaXplID4gNDAwKSBzZW50aW5lbFdhcm5BdC5jbGVhcigpO1xuICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICBjb25zdCBtb2JJZCA9IFN0cmluZyhtb2I/LnR5cGVJZCA/PyBcIlwiKS5yZXBsYWNlKFwibWluZWNyYWZ0OlwiLCBcIlwiKTtcbiAgY29uc3QgbW9iUnUgPSBUSFJFQVRfUlVbbW9iSWRdID8/IG1vYklkO1xuICB0cnkge1xuICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBsb2MueCwgeTogbG9jLnkgKyAyLjQsIHo6IGxvYy56IH0pO1xuICAgIGguZGltZW5zaW9uLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbmdyeVwiLCBsb2MpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBmb3IgKGNvbnN0IHBsIG9mIHdvcmxkLmdldEFsbFBsYXllcnMoKSkge1xuICAgIHRyeSB7XG4gICAgICBpZiAocGwuZGltZW5zaW9uLmlkICE9PSBoLmRpbWVuc2lvbi5pZCkgY29udGludWU7XG4gICAgICBpZiAoZGlzdDIocGwubG9jYXRpb24sIGxvYykgPiAyMCkgY29udGludWU7XG4gICAgICBwbC5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKGBcdUQ4M0RcdUREMkQgXHUwNDE0XHUwNDNFXHUwNDM3XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0NDdcdTA0NDNcdTA0MzVcdTA0NDIgXHUwNDNFXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDOiAke21vYlJ1fSFgKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzY291dFdvcmsoaDogYW55LCBkaW06IGFueSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgaWYgKG5vdyAtIChzY291dEF0LmdldChoLmlkKSA/PyAwKSA8IDcwMDApIHJldHVybjtcbiAgc2NvdXRBdC5zZXQoaC5pZCwgbm93KTtcbiAgaWYgKHNjb3V0QXQuc2l6ZSA+IDQwMCkgc2NvdXRBdC5jbGVhcigpO1xuICBjb25zdCB0dXJuID0gKHNjb3V0VHVybi5nZXQoaC5pZCkgPz8gMCkgJSAzO1xuICBzY291dFR1cm4uc2V0KGguaWQsIHR1cm4gKyAxKTtcbiAgaWYgKHR1cm4gPT09IDApIHtcbiAgICBjb25zdCB3YXRlciA9IGNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgMTApO1xuICAgIGlmICh3YXRlcikgcmVtZW1iZXJQbGFjZShoLCBcIndhdGVyXCIsIHdhdGVyKTtcbiAgfSBlbHNlIGlmICh0dXJuID09PSAxKSB7XG4gICAgY29uc3QgdmlsbGFnZSA9IGNhY2hlZEZpbmQoaCwgXCJ2aWxsYWdlXCIsIFtcIm1pbmVjcmFmdDpiZWxsXCIsIFwibWluZWNyYWZ0OmNvbXBvc3RlclwiXSwgMTApO1xuICAgIGlmICh2aWxsYWdlKSByZW1lbWJlclBsYWNlKGgsIFwidmlsbGFnZVwiLCB2aWxsYWdlKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCBzaGVsdGVyID0gY2FjaGVkRmluZChoLCBcInNoZWx0ZXJcIiwgW1wiaHM6c3RhbGxcIiwgXCJtaW5lY3JhZnQ6Y2FtcGZpcmVcIiwgXCJtaW5lY3JhZnQ6c291bF9jYW1wZmlyZVwiXSwgMTApO1xuICAgIGlmIChzaGVsdGVyKSByZW1lbWJlclBsYWNlKGgsIFwic2hlbHRlclwiLCBzaGVsdGVyKTtcbiAgfVxuICBjb25zdCBob21lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKGhvbWUpIHtcbiAgICBjb25zdCBhID0gaG9tZS5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgaWYgKGEubGVuZ3RoID09PSAzICYmIGEuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSByZW1lbWJlclBsYWNlKGgsIFwiaG9tZVwiLCB7IHg6IGFbMF0sIHk6IGFbMV0sIHo6IGFbMl0gfSk7XG4gIH1cbiAgc2hhcmVQbGFjZXMoaCwgZGltKTtcbn1cblxuZnVuY3Rpb24gYnJhaW5TZXQoaDogYW55LCBnb2FsOiBzdHJpbmcsIHNjb3JlOiBudW1iZXIsIHVudGlsOiBudW1iZXIsIHRhcmdldDogYW55LCBub3c6IG51bWJlcik6IHZvaWQge1xuICBicmFpbnMuc2V0KGguaWQsIHsgZ29hbCwgc2NvcmUsIHVudGlsLCBuZXh0VGhpbms6IG5vdyArIDEwMDAsIHRhcmdldCB9KTtcbiAgc2V0R29hbFByb3AoaCwgZ29hbCk7XG59XG5cbmZ1bmN0aW9uIHRyb3VnaENvbnRlc3QoaDogYW55LCBkaW06IGFueSwgdHJvdWdoOiBhbnksIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gIGxldCBvdGhlcnM6IGFueVtdID0gW107XG4gIHRyeSB7XG4gICAgb3RoZXJzID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHRyb3VnaCwgbWF4RGlzdGFuY2U6IDMsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHJpdmFscyA9IG90aGVycy5maWx0ZXIoKG86IGFueSkgPT4gby5pZCAhPT0gaC5pZCAmJiAhby5oYXNUYWcoXCJoc19sZWFkXCIpICYmICFvLmhhc1RhZyhcImhzX2Rvd25lZFwiKSk7XG4gIGlmIChyaXZhbHMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gIGNvbnN0IHJhbmsgPSAoZTogYW55KTogbnVtYmVyID0+IHtcbiAgICBpZiAoUy5pc0JhYnkoZSkpIHJldHVybiAxMDA7XG4gICAgY29uc3QgaHAgPSBTLmhlYWx0aE9mKGUpO1xuICAgIGlmIChocC5jdXIgPCBocC5tYXggKiAwLjQpIHJldHVybiA5MDtcbiAgICBjb25zdCB0ciA9IFMudHJhaXRPZihlKS5pZDtcbiAgICByZXR1cm4gdHIgPT09IFwiYnJhdmVcIiB8fCB0ciA9PT0gXCJzdHViYm9yblwiID8gMyA6IHRyID09PSBcImZhc3RcIiA/IDIgOiB0ciA9PT0gXCJjYWxtXCIgPyAxIDogMDtcbiAgfTtcbiAgY29uc3QgbXkgPSByYW5rKGgpO1xuICBjb25zdCB0b3AgPSByaXZhbHMucmVkdWNlKChtLCBvKSA9PiBNYXRoLm1heChtLCByYW5rKG8pKSwgMCk7XG4gIGlmIChteSA8IHRvcCkge1xuICAgIC8vIEZvYWxzIGFuZCBpbmp1cmVkIGhlcmRtYXRlcyBhbHdheXMgd2luOyBhIGJvbGQgcml2YWwgcHVzaGVzIHRoZSB3ZWFrZXIgb25lIGF3YXkuXG4gICAgaWYgKHRvcCA8IDIpIHJldHVybjtcbiAgICBTLnNldE51bShoLCBTLksueWllbGQsIG5vdyArIDQwMDApO1xuICAgIHRyeSB7XG4gICAgICBpZiAobm93IC0gKHB1c2hBdC5nZXQoaC5pZCkgPz8gMCkgPiA0MDAwKSB7XG4gICAgICAgIHB1c2hBdC5zZXQoaC5pZCwgbm93KTtcbiAgICAgICAgZGltLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbmdyeVwiLCBoLmxvY2F0aW9uKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKG15ID49IDIgJiYgbXkgPCA5MCkge1xuICAgIGxldCBwdXNoZWQgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IG8gb2Ygcml2YWxzKSB7XG4gICAgICBjb25zdCByID0gcmFuayhvKTtcbiAgICAgIGlmIChyID49IG15IHx8IHIgPj0gOTApIGNvbnRpbnVlO1xuICAgICAgUy5zZXROdW0obywgUy5LLnlpZWxkLCBub3cgKyA0MDAwKTtcbiAgICAgIGJyYWlucy5kZWxldGUoby5pZCk7XG4gICAgICBwdXNoZWQgPSB0cnVlO1xuICAgIH1cbiAgICBpZiAocHVzaGVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAobm93IC0gKHB1c2hBdC5nZXQoaC5pZCkgPz8gMCkgPiAzMDAwKSB7XG4gICAgICAgICAgcHVzaEF0LnNldChoLmlkLCBub3cpO1xuICAgICAgICAgIGRpbS5wbGF5U291bmQoXCJtb2IuaG9yc2UuYW5ncnlcIiwgaC5sb2NhdGlvbik7XG4gICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuMywgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGZvYWxCZWhhdmlvcihoOiBhbnksIHA6IGFueSwgZGltOiBhbnksIHdlYXRoZXI6IFdlYXRoZXIsIG5pZ2h0OiBib29sZWFuKTogdm9pZCB7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIC8vIEEgbmFubnkga2VlcHMgZm9hbHMgd2l0aGluIDggYmxvY2tzIGFuZCBjYWxtcyB0aGVtIGluIHRodW5kZXIuXG4gIGxldCBuYW5ueTogYW55O1xuICBjb25zdCBuYW5ueUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWxOYW5ueSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAobmFubnlJZCkge1xuICAgIHRyeSB7XG4gICAgICBuYW5ueSA9IHdvcmxkLmdldEVudGl0eShuYW5ueUlkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIG5hbm55ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAobmFubnkgJiYgKG5hbm55LmRpbWVuc2lvbj8uaWQgIT09IGRpbS5pZCB8fCByb2xlT2YobmFubnkpICE9PSBcIm5hbm55XCIpKSBuYW5ueSA9IHVuZGVmaW5lZDtcbiAgfVxuICBsZXQgbW9tOiBhbnk7XG4gIGNvbnN0IG1vbUlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBpZiAobW9tSWQpIHtcbiAgICB0cnkge1xuICAgICAgbW9tID0gd29ybGQuZ2V0RW50aXR5KG1vbUlkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIG1vbSA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaWYgKG1vbSAmJiBtb20uZGltZW5zaW9uPy5pZCAhPT0gZGltLmlkKSBtb20gPSB1bmRlZmluZWQ7XG4gIH1cbiAgY29uc3Qgc3Rvcm0gPSB3ZWF0aGVyID09PSBcInRodW5kZXJcIjtcbiAgY29uc3QgbW9tRCA9IG1vbSA/IGRpc3QyKG1vbS5sb2NhdGlvbiwgaC5sb2NhdGlvbikgOiBJbmZpbml0eTtcbiAgbGV0IHRhcmdldDogYW55O1xuICBsZXQgZ29Ub05hbm55ID0gZmFsc2U7XG4gIGlmIChuYW5ueSAmJiAoc3Rvcm0gfHwgIW1vbSB8fCBtb21EID4gMTIpKSB7XG4gICAgdGFyZ2V0ID0gbmFubnkubG9jYXRpb247XG4gICAgZ29Ub05hbm55ID0gdHJ1ZTtcbiAgfSBlbHNlIGlmIChtb20pIHtcbiAgICB0YXJnZXQgPSBtb20ubG9jYXRpb247XG4gIH1cbiAgc2V0R29hbFByb3AoaCwgZ29Ub05hbm55ID8gXCJoZXJkXCIgOiBcImlkbGVcIik7XG4gIGlmICh0YXJnZXQpIHtcbiAgICBjb25zdCBkID0gZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKTtcbiAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgIGlmICghZ29Ub05hbm55ICYmIGJyICYmIGJyLnBlcmsgPT09IFwiZ2xpZGVcIiAmJiAhaC5oYXNUYWcoRk9BTF9GTFlfVEFHKSAmJiBtb20pIHtcbiAgICAgIGNvbnN0IG1vbUZsaWVzID0gbW9tLmdldER5bmFtaWNQcm9wZXJ0eShTLksuZmxpZ2h0KSA9PT0gdHJ1ZTtcbiAgICAgIGlmIChkID4gMyAmJiBkIDwgMjQgJiYgKG1vbUZsaWVzIHx8IE1hdGgucmFuZG9tKCkgPCAwLjIpKSBzdGFydEZvYWxUYWtlb2ZmKGgsIG1vbSk7XG4gICAgICBlbHNlIGlmIChkID4gMy4yICYmIGQgPCAyOCkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNjUpO1xuICAgIH0gZWxzZSBpZiAoZCA+IChnb1RvTmFubnkgPyA0LjUgOiAzLjIpICYmIGQgPCAzMikge1xuICAgICAgc3RlcFRvd2FyZChoLCB0YXJnZXQsIGdvVG9OYW5ueSA/IDAuNyA6IDAuNjUpO1xuICAgIH1cbiAgICBpZiAobmlnaHQgJiYgZCA8IDQpIGguYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgNjAsIHsgYW1wbGlmaWVyOiA1LCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICBpZiAoZ29Ub05hbm55ICYmIHN0b3JtICYmIGQgPCA4ICYmIE1hdGgucmFuZG9tKCkgPCAwLjA1KSB7XG4gICAgICB0cnkge1xuICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMC44LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG4gIC8vIEEgbmFubnkgY2FsbXMgYSBzY2FyZWQgZm9hbC5cbiAgaWYgKGdvVG9OYW5ueSAmJiBoLmhhc1RhZyhcImhzX2ZsZWVcIikpIHtcbiAgICB0cnkge1xuICAgICAgaC5yZW1vdmVUYWcoXCJoc19mbGVlXCIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG4gIFMuc2V0TnVtKGgsIFMuSy5zZWVuLCBub3cpO1xufVxuXG5mdW5jdGlvbiBleGVjdXRlU2xlZXAoXG4gIGg6IGFueSxcbiAgZGltOiBhbnksXG4gIHdlYXRoZXI6IFdlYXRoZXIsXG4gIG5pZ2h0OiBib29sZWFuLFxuICB0YXJnZXQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgdW5kZWZpbmVkLFxuICBub3c6IG51bWJlcixcbik6IHZvaWQge1xuICBsZXQgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgY29uc3Qgc2hlbHRlcmVkID0gISFjYWNoZWRGaW5kKGgsIFwid2FybVwiLCBXQVJNX0JMT0NLUywgNCkgfHwgISFjYWNoZWRGaW5kKGgsIFwidHJlZVwiLCBMRUFGX0JMT0NLUywgNCwgMSwgOCk7XG4gIGlmIChyZXN0ID09PSAwKSB7XG4gICAgaWYgKHdlYXRoZXIgIT09IFwiY2xlYXJcIiAmJiAhc2hlbHRlcmVkICYmIHRhcmdldCkge1xuICAgICAgaWYgKGRpc3QyKHRhcmdldCwgaC5sb2NhdGlvbikgPiAxLjgpIHtcbiAgICAgICAgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3Qgd2FudE5pZ2h0ID0gbmlnaHQ7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIHdhbnROaWdodCA/IDIgOiAxKTtcbiAgICBpZiAoIXdhbnROaWdodCkgUy5zZXROdW0oaCwgUy5LLmdvYWxVbnRpbCwgbm93ICsgNDUwMDApO1xuICAgIHJlc3QgPSB3YW50TmlnaHQgPyAyIDogMTtcbiAgfVxuICBjb25zdCBuYXBPdmVyID0gcmVzdCA9PT0gMSAmJiAhbmlnaHQgJiYgbm93ID4gUy5nZXROdW0oaCwgUy5LLmdvYWxVbnRpbCwgMCkgJiYgUy5nZXROdW0oaCwgUy5LLmdvYWxVbnRpbCwgMCkgPiAwO1xuICBjb25zdCB3YWtlID1cbiAgICAobmlnaHQgJiYgcmVzdCA9PT0gMSkgfHwgKCFuaWdodCAmJiByZXN0ID09PSAyKSB8fCBuYXBPdmVyIHx8ICh3ZWF0aGVyICE9PSBcImNsZWFyXCIgJiYgIXNoZWx0ZXJlZCk7XG4gIGlmICh3YWtlKSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIDApO1xuICAgIGlmIChyZXN0ID09PSAyKSBTLnNldE51bShoLCBTLksuc2xlcHRBdCwgbm93KTtcbiAgICB0cnkge1xuICAgICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgdHJ5IHtcbiAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDgwLCB7IGFtcGxpZmllcjogcmVzdCA9PT0gMiA/IDYgOiAzLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKHJlc3QgPT09IDIgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDYpIHtcbiAgICB0cnkge1xuICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuMywgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGlkbGVCZWhhdmlvcihoOiBhbnksIGRpbTogYW55LCB3ZWF0aGVyOiBXZWF0aGVyLCBuaWdodDogYm9vbGVhbik6IHZvaWQge1xuICBjb25zdCByZXN0ID0gTWF0aC5yb3VuZChTLmdldE51bShoLCBTLksucmVzdCwgMCkpO1xuICBpZiAocmVzdCA+IDApIHJldHVybjtcbiAgY29uc3QgaWRsZSA9IFMuc3BlZWRIb3Jpem9udGFsKGgpIDwgMC4wNjtcbiAgY29uc3Qgb3duZXJJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vd25lcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBsZXQgb3duZXJDbG9zZSA9IGZhbHNlO1xuICBpZiAob3duZXJJZCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgICAgaWYgKG8gJiYgby5kaW1lbnNpb24gJiYgby5kaW1lbnNpb24uaWQgPT09IGRpbS5pZCkgb3duZXJDbG9zZSA9IGRpc3QyKG8ubG9jYXRpb24sIGgubG9jYXRpb24pIDwgNztcbiAgICB9IGNhdGNoIHtcbiAgICAgIG93bmVyQ2xvc2UgPSBmYWxzZTtcbiAgICB9XG4gIH1cbiAgY29uc3QgbW9kZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGlmIChpZGxlICYmIHdlYXRoZXIgPT09IFwiY2xlYXJcIiAmJiAhb3duZXJDbG9zZSAmJiBtb2RlICE9PSBcImZvbGxvd1wiICYmIE1hdGgucmFuZG9tKCkgPCAwLjA2KSB7XG4gICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnJlc3QsIG5pZ2h0ID8gMiA6IDEpO1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAobW9vZE9mKGgpID09PSBcImluc3BpcmVkXCIgJiYgTWF0aC5yYW5kb20oKSA8IDAuMDUpIHtcbiAgICB0cnkge1xuICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC4zKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IDAsIHk6IDAuMjUsIHo6IDAgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGJlaGF2aW9yT2YoaDogYW55LCBwOiBhbnksIGRpbTogYW55LCB3ZWF0aGVyOiBXZWF0aGVyLCBuaWdodDogYm9vbGVhbiwgZGlzdDogbnVtYmVyKTogdm9pZCB7XG4gIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSB8fCBoLmhhc1RhZyhcImhzX2xlYWRcIikpIHJldHVybjtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgdGFtZWQgPSBTLmlzVGFtZWQoaCk7XG4gIGNvbnN0IHJpZGRlbiA9IFMuaXNSaWRkZW4oaCk7XG4gIGNvbnN0IGJhYnkgPSBTLmlzQmFieShoKTtcbiAgY29uc3QgdHJhaXQgPSBTLnRyYWl0T2YoaCkuaWQ7XG5cbiAgLy8gTE9EIGNhdGNoLXVwIHdoZW4gdGhlIGhvcnNlIHdhcyBvdXQgb2Ygc2ltdWxhdGlvbiByYW5nZS5cbiAgY29uc3Qgc2VlbiA9IFMuZ2V0TnVtKGgsIFMuSy5zZWVuLCAwKTtcbiAgaWYgKHNlZW4gPiAwICYmIG5vdyAtIHNlZW4gPiA2MDAwMCkgY2F0Y2hVcChoLCBub3cgLSBzZWVuKTtcbiAgUy5zZXROdW0oaCwgUy5LLnNlZW4sIG5vdyk7XG5cbiAgaWYgKG5vdyAtIFMuZ2V0TnVtKGgsIFMuSy5tb29kVCwgMCkgPiAzMDAwKSB1cGRhdGVNb29kKGgsIGRpbSwgbmlnaHQpO1xuICBpZiAodGFtZWQgJiYgIWJhYnkpIHJlY29nbml6ZU93bmVyKGgsIGRpbSwgbm93KTtcblxuICBpZiAocmlkZGVuKSByZXR1cm47XG4gIGlmIChiYWJ5KSB7XG4gICAgZm9hbEJlaGF2aW9yKGgsIHAsIGRpbSwgd2VhdGhlciwgbmlnaHQpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGNvbnN0IGNhbGxVbnRpbCA9IFMuZ2V0TnVtKGgsIFMuSy5jYWxsLCAwKTtcbiAgY29uc3Qgb3duZXIgPSBvd25lckVudGl0eU9mKGgsIGRpbSk7XG4gIGNvbnN0IHRocmVhdCA9IGZpbmRUaHJlYXQoZGltLCBoLmxvY2F0aW9uLCA4LCB0YW1lZCk7XG5cbiAgLy8gSW50ZXJydXB0IGxldmVsOiBmaXJlIGlzIGhhbmRsZWQgYXQgb25jZS5cbiAgaWYgKGZpcmVPZihoKSkge1xuICAgIGNvbnN0IHdhdGVyID0gY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCJdLCA4KTtcbiAgICBpZiAod2F0ZXIpIHtcbiAgICAgIGNvbnN0IGQgPSBkaXN0Mih3YXRlciwgaC5sb2NhdGlvbik7XG4gICAgICBpZiAoZCA+IDEuNikgc3RlcFRvd2FyZChoLCB3YXRlciwgMC45NSk7XG4gICAgICBlbHNlIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAoaCBhcyBhbnkpLmV4dGluZ3Vpc2hGaXJlPy4odHJ1ZSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGJyYWluU2V0KGgsIFwiZmlyZVwiLCAxMDAsIG5vdyArIDE1MDAsIHdhdGVyLCBub3cpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmICh0aHJlYXQpIHtcbiAgICBjb25zdCBzdG9ybSA9IHdlYXRoZXIgPT09IFwidGh1bmRlclwiO1xuICAgIGlmICgodHJhaXQgPT09IFwic2h5XCIgfHwgKCF0YW1lZCAmJiBzdG9ybSAmJiB0cmFpdCAhPT0gXCJicmF2ZVwiICYmIHRyYWl0ICE9PSBcImNhbG1cIikpICYmIE1hdGgucmFuZG9tKCkgPCAwLjc1KSB7XG4gICAgICBwYW5pYyhoLCB0aHJlYXQubG9jYXRpb24pO1xuICAgICAgYnJhaW5TZXQoaCwgXCJpZGxlXCIsIDYwLCBub3csIHVuZGVmaW5lZCwgbm93KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY2xlYXJSZXN0KGgpO1xuICB9XG5cbiAgaWYgKGNhbGxVbnRpbCA+IDAgJiYgKGNhbGxVbnRpbCA8PSBub3cgfHwgIW93bmVyKSkgUy5zZXROdW0oaCwgUy5LLmNhbGwsIDApO1xuICBjb25zdCBjYWxsVGFyZ2V0ID0gb3duZXIgJiYgY2FsbFVudGlsID4gbm93ID8gb3duZXIubG9jYXRpb24gOiB1bmRlZmluZWQ7XG5cbiAgLy8gR3J1ZGdlOiBhIGhvcnNlIG1vdmVzIGF3YXkgZnJvbSB0aGUgcGxheWVyIHdobyBodXJ0IGl0ICh1bnRpbCB0aGUgdHJlYXRcbiAgLy8gb3IgdGltZSBjbGVhcnMgdGhlIGluc3VsdCkuXG4gIGNvbnN0IGdyID0gZ3J1ZGdlT2YoaCwgcC5pZCk7XG4gIGxldCBhdm9pZFRhcmdldDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG4gIGlmIChnciA+IDAuMTUpIHtcbiAgICBjb25zdCBkID0gZGlzdDIocC5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgaWYgKGQgPCA2KSB7XG4gICAgICBjb25zdCBkeCA9IGgubG9jYXRpb24ueCAtIHAubG9jYXRpb24ueDtcbiAgICAgIGNvbnN0IGR6ID0gaC5sb2NhdGlvbi56IC0gcC5sb2NhdGlvbi56O1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KSB8fCAxO1xuICAgICAgYXZvaWRUYXJnZXQgPSB7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGxlbikgKiA0LCB5OiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGxlbikgKiA0IH07XG4gICAgfVxuICB9XG5cbiAgbGV0IGIgPSBicmFpbnMuZ2V0KGguaWQpO1xuICBpZiAoIWIpIHtcbiAgICBiID0geyBnb2FsOiBcImlkbGVcIiwgdW50aWw6IDAsIG5leHRUaGluazogMCwgc2NvcmU6IDAgfTtcbiAgICBicmFpbnMuc2V0KGguaWQsIGIpO1xuICB9XG4gIGlmIChicmFpbnMuc2l6ZSA+IDkwMCkgYnJhaW5zLmNsZWFyKCk7XG5cbiAgbGV0IGxlYWRlcjogYW55O1xuICBpZiAobm93ID49IGIubmV4dFRoaW5rKSB7XG4gICAgY29uc3QgcmVzdCA9IE1hdGgucm91bmQoUy5nZXROdW0oaCwgUy5LLnJlc3QsIDApKTtcbiAgICBjb25zdCB0aGlyc3QgPSBTLmdldE51bShoLCBTLksudGhpcnN0LCAxMDApO1xuICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihoKTtcbiAgICBjb25zdCBocEZyYWMgPSBocC5jdXIgLyBNYXRoLm1heCgxLCBocC5tYXgpO1xuICAgIGNvbnN0IHN0ID0gUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gICAgY29uc3QgbW9vZCA9IG1vb2RPZihoKTtcbiAgICBjb25zdCByb2xlID0gdGFtZWQgPyByb2xlT2YoaCkgOiBcIlwiO1xuXG4gICAgY29uc3QgbGlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBpZiAobGlkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBsZWFkZXIgPSB3b3JsZC5nZXRFbnRpdHkobGlkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBsZWFkZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAobGVhZGVyICYmICghbGVhZGVyLmRpbWVuc2lvbiB8fCBsZWFkZXIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpKSBsZWFkZXIgPSB1bmRlZmluZWQ7XG4gICAgICBpZiAobGVhZGVyICYmICFTLmlzVGFtZWQoaCkgJiYgIWxlYWRlci5oYXNUYWcoXCJoc19oZXJkXCIpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgbGVhZGVyLmFkZFRhZyhcImhzX2hlcmRcIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgY2FuZHM6IENhbmRbXSA9IFtdO1xuXG4gICAgLy8gLS0tIFVyZ2VudDogY2FsbCwgYmVsbCwgeWllbGQsIGdydWRnZSAtLS1cbiAgICBpZiAoY2FsbFRhcmdldCAmJiBkaXN0MihjYWxsVGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDIuMiAmJiBkaXN0MihjYWxsVGFyZ2V0LCBoLmxvY2F0aW9uKSA8IDQ4KSB7XG4gICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJjYWxsXCIsIHNjb3JlOiA5NSwgdGFyZ2V0OiBjYWxsVGFyZ2V0IH0pO1xuICAgIH1cbiAgICBpZiAodGFtZWQgJiYgUy5nZXROdW0oaCwgUy5LLmJlbGwsIDApID4gbm93KSB7XG4gICAgICBjb25zdCB0ID0geyB4OiBTLmdldE51bShoLCBTLksuZ29hbFgsIDApLCB5OiBTLmdldE51bShoLCBTLksuZ29hbFksIDApLCB6OiBTLmdldE51bShoLCBTLksuZ29hbFosIDApIH07XG4gICAgICBpZiAoZGlzdDIodCwgaC5sb2NhdGlvbikgPiAzKSBjYW5kcy5wdXNoKHsgZ29hbDogXCJiZWxsXCIsIHNjb3JlOiA4NiwgdGFyZ2V0OiB0IH0pO1xuICAgICAgZWxzZSBTLnNldE51bShoLCBTLksuYmVsbCwgMCk7XG4gICAgfVxuICAgIGlmIChTLmdldE51bShoLCBTLksueWllbGQsIDApID4gbm93KSBjYW5kcy5wdXNoKHsgZ29hbDogXCJ5aWVsZFwiLCBzY29yZTogOTIgfSk7XG4gICAgaWYgKGF2b2lkVGFyZ2V0KSBjYW5kcy5wdXNoKHsgZ29hbDogXCJhdm9pZFwiLCBzY29yZTogODAgKyBnciAqIDEwLCB0YXJnZXQ6IGF2b2lkVGFyZ2V0IH0pO1xuXG4gICAgLy8gLS0tIFBoeXNpb2xvZ3k6IHdhdGVyLCBmb29kLCBzYWx0LCBzbGVlcCAtLS1cbiAgICBpZiAocmVzdCA+IDApIHtcbiAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcInNsZWVwXCIsIHNjb3JlOiA5NCwgdGFyZ2V0OiB1bmRlZmluZWQgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlyc3QgPCA0NSkge1xuICAgICAgICBjb25zdCB3YXRlciA9XG4gICAgICAgICAgY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCA4KSA/P1xuICAgICAgICAgIG5lYXJlc3RQbGFjZShoLCBcIndhdGVyXCIpO1xuICAgICAgICBpZiAod2F0ZXIpIGNhbmRzLnB1c2goeyBnb2FsOiBcIndhdGVyXCIsIHNjb3JlOiBNYXRoLm1pbig5NiwgNTAgKyAoNTAgLSB0aGlyc3QpICogMC45KSwgdGFyZ2V0OiB3YXRlciB9KTtcbiAgICAgIH1cbiAgICAgIGlmIChocEZyYWMgPCAwLjc1IHx8IE1hdGgucmFuZG9tKCkgPCAwLjA1KSB7XG4gICAgICAgIGNvbnN0IHRyb3VnaCA9IGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDgpO1xuICAgICAgICBjb25zdCBncmFzcyA9XG4gICAgICAgICAgdHJvdWdoID8/XG4gICAgICAgICAgY2FjaGVkRmluZChoLCBcImdyYXNzXCIsIFtcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiLCBcIm1pbmVjcmFmdDpncmFzc1wiLCBcIm1pbmVjcmFmdDp0YWxsX2dyYXNzXCIsIFwibWluZWNyYWZ0OmZlcm5cIl0sIDYsIC0xLCAwKTtcbiAgICAgICAgaWYgKGdyYXNzKSBjYW5kcy5wdXNoKHsgZ29hbDogXCJmb29kXCIsIHNjb3JlOiBNYXRoLm1pbig5NiwgNTUgKyAoMSAtIGhwRnJhYykgKiA0MCksIHRhcmdldDogZ3Jhc3MgfSk7XG4gICAgICB9XG4gICAgICBpZiAoc3QgPCAzMCB8fCBtb29kID09PSBcInRpcmVkXCIpIHtcbiAgICAgICAgY29uc3Qgc2FsdCA9IGNhY2hlZEZpbmQoaCwgXCJzYWx0XCIsIFtcImhzOnNhbHRfbGlja1wiXSwgNik7XG4gICAgICAgIGlmIChzYWx0KSBjYW5kcy5wdXNoKHsgZ29hbDogXCJzYWx0XCIsIHNjb3JlOiA1NywgdGFyZ2V0OiBzYWx0IH0pO1xuICAgICAgfVxuICAgICAgaWYgKG5pZ2h0IHx8IG1vb2QgPT09IFwidGlyZWRcIiB8fCBzdCA8IDI1KSB7XG4gICAgICAgIGxldCBzbGVlcFRhcmdldDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmICh3ZWF0aGVyICE9PSBcImNsZWFyXCIpIHtcbiAgICAgICAgICBzbGVlcFRhcmdldCA9IGNhY2hlZEZpbmQoaCwgXCJ3YXJtXCIsIFdBUk1fQkxPQ0tTLCA4KSA/PyBjYWNoZWRGaW5kKGgsIFwidHJlZVwiLCBMRUFGX0JMT0NLUywgOCwgMiwgMTApO1xuICAgICAgICB9XG4gICAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcInNsZWVwXCIsIHNjb3JlOiBuaWdodCAmJiByZXN0ID09PSAwID8gNjQgOiBtb29kID09PSBcInRpcmVkXCIgPyA2MiA6IDYwLCB0YXJnZXQ6IHNsZWVwVGFyZ2V0IH0pO1xuICAgICAgfVxuICAgICAgaWYgKHdlYXRoZXIgPT09IFwidGh1bmRlclwiICYmIHRyYWl0ICE9PSBcImJyYXZlXCIpIHtcbiAgICAgICAgY29uc3QgdHJlZSA9IGNhY2hlZEZpbmQoaCwgXCJ0cmVlXCIsIExFQUZfQkxPQ0tTLCA4LCAzLCAxMCk7XG4gICAgICAgIGlmICh0cmVlICYmIGRpc3QyKHRyZWUsIGgubG9jYXRpb24pID4gMS44KSBjYW5kcy5wdXNoKHsgZ29hbDogXCJoaWRlXCIsIHNjb3JlOiA3MCwgdGFyZ2V0OiB0cmVlIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIC0tLSBTb2NpYWw6IGhlcmQgZm9ybWF0aW9uIGFuZCByb2xlcyAtLS1cbiAgICBjb25zdCBsZWFkQ21kQWN0aXZlID0gbGVhZGVyID8gUy5nZXROdW0obGVhZGVyLCBTLksubGVhZENtZCwgMCkgPiBub3cgOiBmYWxzZTtcbiAgICBpZiAoIXRhbWVkKSB7XG4gICAgICBpZiAobGVhZGVyICYmIHJlc3QgPT09IDAgJiYgcm9sZU9mKGxlYWRlcikgIT09IFwic2VudGluZWxcIikge1xuICAgICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJoZXJkXCIsIHNjb3JlOiBkaXN0MihsZWFkZXIubG9jYXRpb24sIGgubG9jYXRpb24pID4gMy41ID8gNDYgOiAxOCwgdGFyZ2V0OiBmb3JtYXRpb25UYXJnZXQoaCwgbGVhZGVyKSB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGxlYWRlciAmJiBsZWFkQ21kQWN0aXZlKSB7XG4gICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJoZXJkXCIsIHNjb3JlOiA3MCwgdGFyZ2V0OiBmb3JtYXRpb25UYXJnZXQoaCwgbGVhZGVyKSB9KTtcbiAgICB9IGVsc2UgaWYgKHJvbGUgPT09IFwibGVhZGVyXCIpIHtcbiAgICAgIGlmIChTLmdldE51bShoLCBTLksubGVhZENtZCwgMCkgPiBub3cpIHtcbiAgICAgICAgY29uc3QgZ29hbFRhcmdldCA9XG4gICAgICAgICAgY2FjaGVkRmluZChoLCBcInRyb3VnaFwiLCBbXCJoczpmZWVkX3Ryb3VnaFwiXSwgMTYpID8/XG4gICAgICAgICAgY2FjaGVkRmluZChoLCBcIndhdGVyXCIsIFtcIm1pbmVjcmFmdDp3YXRlclwiLCBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIsIFwiaHM6d2F0ZXJfdHJvdWdoXCJdLCAxNik7XG4gICAgICAgIGlmIChnb2FsVGFyZ2V0KSBjYW5kcy5wdXNoKHsgZ29hbDogXCJsZWFkZXJcIiwgc2NvcmU6IDc4LCB0YXJnZXQ6IGdvYWxUYXJnZXQgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJsZWFkZXJcIiwgc2NvcmU6IDIyLCB0YXJnZXQ6IGhlcmRDZW50ZXJPZihoLCBkaW0sIGxlYWRlcikgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSBcInNlbnRpbmVsXCIpIHtcbiAgICAgIGNhbmRzLnB1c2goeyBnb2FsOiBcInNlbnRpbmVsXCIsIHNjb3JlOiA1MCwgdGFyZ2V0OiBzZW50aW5lbFBvc3QoaCwgZGltLCBsZWFkZXIpIH0pO1xuICAgIH0gZWxzZSBpZiAocm9sZSA9PT0gXCJuYW5ueVwiKSB7XG4gICAgICBjb25zdCBmb2FscyA9IGZvYWxzTmVhcihkaW0sIGgubG9jYXRpb24sIDEyKTtcbiAgICAgIGxldCBzdHJheTogYW55O1xuICAgICAgZm9yIChjb25zdCBmIG9mIGZvYWxzKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgZi5zZXREeW5hbWljUHJvcGVydHkoUy5LLmZvYWxOYW5ueSwgaC5pZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGQgPSBkaXN0MihmLmxvY2F0aW9uLCBoLmxvY2F0aW9uKTtcbiAgICAgICAgaWYgKGQgPiA1ICYmICghc3RyYXkgfHwgZCA+IGRpc3QyKHN0cmF5LmxvY2F0aW9uLCBoLmxvY2F0aW9uKSkpIHN0cmF5ID0gZjtcbiAgICAgIH1cbiAgICAgIGlmIChmb2Fscy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNhbmRzLnB1c2goe1xuICAgICAgICAgIGdvYWw6IFwibmFubnlcIixcbiAgICAgICAgICBzY29yZTogd2VhdGhlciA9PT0gXCJ0aHVuZGVyXCIgPyA4MiA6IHN0cmF5ID8gNTggOiAzMCxcbiAgICAgICAgICB0YXJnZXQ6IHN0cmF5ID8gc3RyYXkubG9jYXRpb24gOiBmb2Fsc1swXS5sb2NhdGlvbixcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSBcInNjb3V0XCIpIHtcbiAgICAgIHNjb3V0V29yayhoLCBkaW0sIG5vdyk7XG4gICAgICBjb25zdCBhbmcgPSAoKE1hdGguZmxvb3Iobm93IC8gOTAwMCkgKiAzNyArIChoLmlkLmNoYXJDb2RlQXQoMCkgfHwgMCkpICUgMzYwKSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGdyb3VuZFBvaW50KGRpbSwge1xuICAgICAgICB4OiBoLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmcpICogNyxcbiAgICAgICAgeTogaC5sb2NhdGlvbi55LFxuICAgICAgICB6OiBoLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmcpICogNyxcbiAgICAgIH0pO1xuICAgICAgY2FuZHMucHVzaCh7IGdvYWw6IFwic2NvdXRcIiwgc2NvcmU6IDI4LCB0YXJnZXQgfSk7XG4gICAgfVxuXG4gICAgLy8gLS0tIEZyaWVuZCwgcGxheSwgaWRsZSAtLS1cbiAgICBsZXQgZnJpZW5kOiBhbnk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG90aGVycyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBoLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTIsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICAgIGxldCBiZCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBvIG9mIG90aGVycykge1xuICAgICAgICBpZiAoby5pZCA9PT0gaC5pZCB8fCBvLmhhc1RhZyhcImhzX2xlYWRcIikpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkID0gZGlzdDIoby5sb2NhdGlvbiwgaC5sb2NhdGlvbik7XG4gICAgICAgIGlmIChkIDwgYmQpIHtcbiAgICAgICAgICBiZCA9IGQ7XG4gICAgICAgICAgZnJpZW5kID0gbztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgZnJpZW5kID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAoZnJpZW5kKSB7XG4gICAgICBpZiAoZGlzdDIoZnJpZW5kLmxvY2F0aW9uLCBoLmxvY2F0aW9uKSA+IDQuNSkgY2FuZHMucHVzaCh7IGdvYWw6IFwiZnJpZW5kXCIsIHNjb3JlOiAzNiwgdGFyZ2V0OiBmcmllbmQubG9jYXRpb24gfSk7XG4gICAgICBlbHNlIGNhbmRzLnB1c2goeyBnb2FsOiBcImZyaWVuZFwiLCBzY29yZTogMjAsIHRhcmdldDogdW5kZWZpbmVkIH0pO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICByZXN0ID09PSAwICYmXG4gICAgICB3ZWF0aGVyID09PSBcImNsZWFyXCIgJiZcbiAgICAgICFuaWdodCAmJlxuICAgICAgKG1vb2QgPT09IFwiaW5zcGlyZWRcIiB8fCBtb29kID09PSBcImNhbG1cIikgJiZcbiAgICAgIG5vdyAtIChwbGF5QXQuZ2V0KGguaWQpID8/IDApID4gMTIwMDAgJiZcbiAgICAgIE1hdGgucmFuZG9tKCkgPCAwLjE4XG4gICAgKSB7XG4gICAgICBjYW5kcy5wdXNoKHsgZ29hbDogXCJwbGF5XCIsIHNjb3JlOiAzMCB9KTtcbiAgICB9XG4gICAgY2FuZHMucHVzaCh7IGdvYWw6IFwiaWRsZVwiLCBzY29yZTogMTAgfSk7XG5cbiAgICBjYW5kcy5zb3J0KChhLCBjKSA9PiBjLnNjb3JlIC0gYS5zY29yZSk7XG4gICAgbGV0IGJlc3Q6IENhbmQgPSBjYW5kc1swXSA/PyB7IGdvYWw6IFwiaWRsZVwiLCBzY29yZTogMTAgfTtcblxuICAgIC8vIEh5c3RlcmVzaXM6IGEgc3RhcnRlZCB0YXNrIGlzIGtlcHQgZm9yIDUtMTAgc2Vjb25kcywgdW5sZXNzIHNvbWV0aGluZ1xuICAgIC8vIHVyZ2VudCBoYXBwZW5zIChzY29yZSA+PSA4NSkgb3IgdGhlIG5ldyB0YXNrIGlzIG11Y2ggbW9yZSBpbXBvcnRhbnQuXG4gICAgaWYgKG5vdyA8IGIudW50aWwpIHtcbiAgICAgIGNvbnN0IGN1ciA9IGNhbmRzLmZpbmQoKGMpID0+IGMuZ29hbCA9PT0gYi5nb2FsKTtcbiAgICAgIGlmIChjdXIgJiYgYmVzdC5zY29yZSA8IFVSR0VOVCAmJiBiZXN0LnNjb3JlIDwgY3VyLnNjb3JlICsgSFlTVEVSRVNJUykgYmVzdCA9IGN1cjtcbiAgICB9XG4gICAgaWYgKGJlc3QuZ29hbCAhPT0gYi5nb2FsKSB7XG4gICAgICBiLmdvYWwgPSBiZXN0LmdvYWw7XG4gICAgICBiLnVudGlsID0gbm93ICsgTE9DS19NSU4gKyBNYXRoLnJhbmRvbSgpICogTE9DS19WQVI7XG4gICAgICBpZiAoYmVzdC5nb2FsID09PSBcInBsYXlcIikgcGxheUF0LnNldChoLmlkLCBub3cpO1xuICAgIH1cbiAgICBiLnNjb3JlID0gYmVzdC5zY29yZTtcbiAgICBiLnRhcmdldCA9IGJlc3QudGFyZ2V0O1xuICAgIHNldEdvYWxQcm9wKGgsIGIuZ29hbCk7XG4gICAgYi5uZXh0VGhpbmsgPSBub3cgKyAoZGlzdCA8PSBMT0RfTkVBUiA/IDEwMDAgKyBNYXRoLnJhbmRvbSgpICogNTAwIDogMzAwMCArIE1hdGgucmFuZG9tKCkgKiAyMDAwKTtcbiAgfVxuXG4gIC8vIC0tLSBFeGVjdXRlIHRoZSBjaG9zZW4gZ29hbCAtLS1cbiAgY29uc3QgdGFyZ2V0ID0gYi50YXJnZXQ7XG4gIHN3aXRjaCAoYi5nb2FsKSB7XG4gICAgY2FzZSBcImF2b2lkXCI6XG4gICAgICBpZiAoYXZvaWRUYXJnZXQgJiYgZGlzdDIoYXZvaWRUYXJnZXQsIGgubG9jYXRpb24pID4gMC41KSBzdGVwVG93YXJkKGgsIGF2b2lkVGFyZ2V0LCAwLjY1KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJjYWxsXCI6XG4gICAgICBpZiAob3duZXIgJiYgY2FsbFVudGlsID4gbm93KSB7XG4gICAgICAgIGlmIChkaXN0Mihvd25lci5sb2NhdGlvbiwgaC5sb2NhdGlvbikgPiAyLjIpIHN0ZXBUb3dhcmQoaCwgb3duZXIubG9jYXRpb24sIDAuODUpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImJlbGxcIjoge1xuICAgICAgaWYgKFMuZ2V0TnVtKGgsIFMuSy5iZWxsLCAwKSA8PSBub3cpIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLmJlbGwsIDApO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSB7IHg6IFMuZ2V0TnVtKGgsIFMuSy5nb2FsWCwgMCksIHk6IFMuZ2V0TnVtKGgsIFMuSy5nb2FsWSwgMCksIHo6IFMuZ2V0TnVtKGgsIFMuSy5nb2FsWiwgMCkgfTtcbiAgICAgIGlmIChkaXN0Mih0LCBoLmxvY2F0aW9uKSA+IDMpIHN0ZXBUb3dhcmQoaCwgdCwgMC43NSk7XG4gICAgICBlbHNlIFMuc2V0TnVtKGgsIFMuSy5iZWxsLCAwKTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlIFwieWllbGRcIjoge1xuICAgICAgaWYgKFMuZ2V0TnVtKGgsIFMuSy55aWVsZCwgMCkgPD0gbm93KSBicmVhaztcbiAgICAgIGNvbnN0IHRyb3VnaCA9IGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDgpO1xuICAgICAgaWYgKHRyb3VnaCkge1xuICAgICAgICBjb25zdCBkeCA9IGgubG9jYXRpb24ueCAtIHRyb3VnaC54O1xuICAgICAgICBjb25zdCBkeiA9IGgubG9jYXRpb24ueiAtIHRyb3VnaC56O1xuICAgICAgICBjb25zdCBsZW4gPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopIHx8IDE7XG4gICAgICAgIHN0ZXBUb3dhcmQoaCwgeyB4OiB0cm91Z2gueCArIChkeCAvIGxlbikgKiAzLjIsIHk6IGgubG9jYXRpb24ueSwgejogdHJvdWdoLnogKyAoZHogLyBsZW4pICogMy4yIH0sIDAuNik7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgY2FzZSBcIndhdGVyXCI6XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGlmIChkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMi4yKSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC42Mik7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiZm9vZFwiOlxuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICBpZiAoZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDIuMCkge1xuICAgICAgICAgIHN0ZXBUb3dhcmQoaCwgdGFyZ2V0LCAwLjU1KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCB0cm91Z2ggPSBjYWNoZWRGaW5kKGgsIFwidHJvdWdoXCIsIFtcImhzOmZlZWRfdHJvdWdoXCJdLCA2KTtcbiAgICAgICAgICBpZiAodHJvdWdoICYmIGRpc3QyKHRyb3VnaCwgaC5sb2NhdGlvbikgPCAzKSB0cm91Z2hDb250ZXN0KGgsIGRpbSwgdHJvdWdoLCBub3cpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwic2FsdFwiOlxuICAgICAgaWYgKHRhcmdldCAmJiBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMS44KSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC41NSk7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiaGlkZVwiOlxuICAgICAgaWYgKHRhcmdldCAmJiBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMS44KSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC44KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJoZXJkXCI6XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IGQgPSBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pO1xuICAgICAgICBpZiAoZCA+IDEuMikgc3RlcFRvd2FyZChoLCB0YXJnZXQsIGQgPiAxMCA/IDAuODUgOiAwLjU4KTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJzbGVlcFwiOlxuICAgICAgZXhlY3V0ZVNsZWVwKGgsIGRpbSwgd2VhdGhlciwgbmlnaHQsIHRhcmdldCwgbm93KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJsZWFkZXJcIjoge1xuICAgICAgY29uc3QgY21kVW50aWwgPSBTLmdldE51bShoLCBTLksubGVhZENtZCwgMCk7XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IGQgPSBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pO1xuICAgICAgICBpZiAoY21kVW50aWwgPiBub3cpIHtcbiAgICAgICAgICBpZiAoZCA+IDIuMikgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNzIpO1xuICAgICAgICB9IGVsc2UgaWYgKGQgPiA2KSB7XG4gICAgICAgICAgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlIFwic2VudGluZWxcIjoge1xuICAgICAgY29uc3QgdGggPSBmaW5kVGhyZWF0KGRpbSwgaC5sb2NhdGlvbiwgMTQsIHRydWUpO1xuICAgICAgaWYgKHRoKSBzZW50aW5lbFdhcm4oaCwgdGgsIG5vdyk7XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGlmIChkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMS4yKSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC41KTtcbiAgICAgICAgZWxzZSB0dXJuSGVhZChoLCBub3cpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIGNhc2UgXCJuYW5ueVwiOlxuICAgICAgaWYgKHRhcmdldCAmJiBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMy41KSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC42KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJzY291dFwiOlxuICAgICAgaWYgKHRhcmdldCAmJiBkaXN0Mih0YXJnZXQsIGgubG9jYXRpb24pID4gMS41KSBzdGVwVG93YXJkKGgsIHRhcmdldCwgMC41KTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgXCJmcmllbmRcIjpcbiAgICAgIGlmICh0YXJnZXQgJiYgZGlzdDIodGFyZ2V0LCBoLmxvY2F0aW9uKSA+IDQuNSkgc3RlcFRvd2FyZChoLCB0YXJnZXQsIDAuNSk7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwicGxheVwiOlxuICAgICAgaWYgKG5vdyAtIChwbGF5QXQuZ2V0KGguaWQpID8/IDApID4gMTgwMCkge1xuICAgICAgICBwbGF5QXQuc2V0KGguaWQsIG5vdyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgYSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgICAgICBoLmFwcGx5SW1wdWxzZSh7IHg6IE1hdGguY29zKGEpICogMC4yNSwgeTogMC4zLCB6OiBNYXRoLnNpbihhKSAqIDAuMjUgfSk7XG4gICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImlkbGVcIjpcbiAgICBkZWZhdWx0OlxuICAgICAgaWRsZUJlaGF2aW9yKGgsIGRpbSwgd2VhdGhlciwgbmlnaHQpO1xuICAgICAgYnJlYWs7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRpY2tCZWhhdmlvcigpOiB2b2lkIHtcbiAgY29uc3QgbmlnaHQgPSBpc05pZ2h0Tm93KCk7XG4gIGNvbnN0IHBsYXllcnMgPSB3b3JsZC5nZXRBbGxQbGF5ZXJzKCk7XG4gIGlmIChwbGF5ZXJzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICBjb25zdCBzZWVuID0gbmV3IE1hcDxzdHJpbmcsIHsgaDogYW55OyBkaW06IGFueTsgcDogYW55OyBkaXN0OiBudW1iZXI7IHdlYXRoZXI6IFdlYXRoZXIgfT4oKTtcbiAgZm9yIChjb25zdCBwIG9mIHBsYXllcnMpIHtcbiAgICBsZXQgZGltOiBhbnk7XG4gICAgdHJ5IHtcbiAgICAgIGRpbSA9IHAuZGltZW5zaW9uO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGNvbnN0IHdlYXRoZXIgPSB3ZWF0aGVyT2YoZGltKTtcbiAgICBsZXQgaG9yc2VzOiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBob3JzZXMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IExPRF9NSUQsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgICBjb25zdCBkID0gZGlzdDIoaC5sb2NhdGlvbiwgcC5sb2NhdGlvbik7XG4gICAgICBjb25zdCBwcmV2ID0gc2Vlbi5nZXQoaC5pZCk7XG4gICAgICBpZiAoIXByZXYgfHwgZCA8IHByZXYuZGlzdCkgc2Vlbi5zZXQoaC5pZCwgeyBoLCBkaW0sIHAsIGRpc3Q6IGQsIHdlYXRoZXIgfSk7XG4gICAgfVxuICB9XG4gIGZvciAoY29uc3QgaXRlbSBvZiBzZWVuLnZhbHVlcygpKSB7XG4gICAgY29uc3QgeyBoLCBkaW0sIHAsIGRpc3QsIHdlYXRoZXIgfSA9IGl0ZW07XG4gICAgdHJ5IHtcbiAgICAgIC8vIFJhaW4gbWFrZXMgdGhlIGNvYXQgd2V0OyBjbGVhciB3ZWF0aGVyIGRyaWVzIGl0LlxuICAgICAgY29uc3Qgd2V0ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLndldCkgPT09IHRydWU7XG4gICAgICBpZiAod2VhdGhlciA9PT0gXCJjbGVhclwiICYmIHdldCkgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLndldCwgZmFsc2UpO1xuICAgICAgZWxzZSBpZiAod2VhdGhlciAhPT0gXCJjbGVhclwiICYmICF3ZXQpIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy53ZXQsIHRydWUpO1xuICAgICAgLy8gV2ludGVyOiBzbm93IGFuZCBpY2Ugc2xvdyBob3JzZXMgZG93biAod2ludGVyIGhvcnNlc2hvZXMgaGVscCkuXG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgaWYgKCFoLmhhc1RhZyhcImhzX2xlYWRcIikpIHtcbiAgICAgICAgaWYgKCghYnIgfHwgYnIucGVyayAhPT0gXCJmaXJlXCIpICYmICFoYXNXaW50ZXJzaG9lKGgpICYmIGlzV2ludGVyQXQoaCkpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vIFJhaW4gYW5kIHRodW5kZXIgY2FuIGdpdmUgYW4gYWR1bHQgaG9yc2UgYSBjb2xkLlxuICAgICAgICBpZiAod2VhdGhlciAhPT0gXCJjbGVhclwiICYmICFTLmlzQmFieShoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikgJiYgIWlzQ29sZChoKSkge1xuICAgICAgICAgIGlmICgoIWJyIHx8IGJyLnBlcmsgIT09IFwiZmlyZVwiKSAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wMDYpIGNhdGNoQ29sZChoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgYmVoYXZpb3JPZihoLCBwLCBkaW0sIHdlYXRoZXIsIG5pZ2h0LCBkaXN0KTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2dFcnJvcihcImJlaGF2aW9yXCIsIGUpO1xuICAgIH1cbiAgfVxufVxuXG4vLyAtLS0tIEhlcmQgbGVhZGVyc2hpcCB0cmFuc2ZlciAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG5leHBvcnQgZnVuY3Rpb24gdGlja0hlcmQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGNvbnN0IG1lbWJlcnM6IGFueVtdID0gW107XG4gICAgZm9yIChjb25zdCBoIG9mIGxpc3QpIHtcbiAgICAgIGlmIChTLmlzVGFtZWQoaCkgfHwgUy5pc0JhYnkoaCkgfHwgaC5oYXNUYWcoXCJoc19sZWFkXCIpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGxpZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5oZXJkTGVhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIWxpZCkgY29udGludWU7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoIWguaGFzVGFnKFwiaHNfaGVyZFwiKSkgaC5hZGRUYWcoXCJoc19oZXJkXCIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgbWVtYmVycy5wdXNoKGgpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbWVtYmVycykge1xuICAgICAgY29uc3QgbGlkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhlcmRMZWFkZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGxldCBsZWFkZXI6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxlYWRlciA9IGxpZCA/IHdvcmxkLmdldEVudGl0eShsaWQpIDogdW5kZWZpbmVkO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGxlYWRlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGxlYWRlckdvbmUgPSAhbGVhZGVyIHx8IChsZWFkZXIuZGltZW5zaW9uICYmIGxlYWRlci5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCk7XG4gICAgICBsZXQgd2VhayA9IGxlYWRlckdvbmU7XG4gICAgICBpZiAobGVhZGVyICYmICF3ZWFrKSB7XG4gICAgICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihsZWFkZXIpO1xuICAgICAgICBjb25zdCBzdCA9IFMuZ2V0TnVtKGxlYWRlciwgUy5LLnN0YW1pbmEsIDEwMCk7XG4gICAgICAgIGNvbnN0IGQgPSBkaXN0MihsZWFkZXIubG9jYXRpb24sIGgubG9jYXRpb24pO1xuICAgICAgICB3ZWFrID1cbiAgICAgICAgICBocC5jdXIgPCBocC5tYXggKiAwLjQgfHxcbiAgICAgICAgICBzdCA8IDE1IHx8XG4gICAgICAgICAgUy5pc1RhbWVkKGxlYWRlcikgfHxcbiAgICAgICAgICBTLmlzUmlkZGVuKGxlYWRlcikgfHxcbiAgICAgICAgICBkID4gMzY7XG4gICAgICB9XG4gICAgICBpZiAoIXdlYWspIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcGVlcnMgPSBtZW1iZXJzLmZpbHRlcihcbiAgICAgICAgKG0pID0+IChtLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkKSA9PT0gbGlkICYmICFTLmlzQmFieShtKSxcbiAgICAgICk7XG4gICAgICBpZiAocGVlcnMubGVuZ3RoIDwgMikgY29udGludWU7XG4gICAgICBsZXQgYmVzdDogYW55O1xuICAgICAgbGV0IGJlc3RTY29yZSA9IC0xO1xuICAgICAgZm9yIChjb25zdCBtIG9mIHBlZXJzKSB7XG4gICAgICAgIGlmIChtLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGhwID0gUy5oZWFsdGhPZihtKTtcbiAgICAgICAgY29uc3QgZnJhYyA9IGhwLmN1ciAvIE1hdGgubWF4KDEsIGhwLm1heCk7XG4gICAgICAgIGNvbnN0IHRyID0gUy50cmFpdE9mKG0pLmlkO1xuICAgICAgICBjb25zdCBzY29yZSA9IGZyYWMgKyAodHIgPT09IFwiYnJhdmVcIiA/IDAuNSA6IHRyID09PSBcImZhc3RcIiA/IDAuMiA6IHRyID09PSBcInNoeVwiID8gLTAuMyA6IDApO1xuICAgICAgICBpZiAoc2NvcmUgPiBiZXN0U2NvcmUpIHtcbiAgICAgICAgICBiZXN0U2NvcmUgPSBzY29yZTtcbiAgICAgICAgICBiZXN0ID0gbTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCFiZXN0IHx8IGJlc3QuaWQgPT09IGxpZCkgY29udGludWU7XG4gICAgICBmb3IgKGNvbnN0IG0gb2YgcGVlcnMpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBtLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgYmVzdC5pZCk7XG4gICAgICAgICAgbS5hZGRUYWcoXCJoc19oZXJkXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKCFiZXN0LmdldER5bmFtaWNQcm9wZXJ0eShTLksubmFtZSkpIGJlc3QubmFtZVRhZyA9IFwiXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXCI7XG4gICAgICAgIGJlc3QuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwge1xuICAgICAgICAgIHg6IGJlc3QubG9jYXRpb24ueCxcbiAgICAgICAgICB5OiBiZXN0LmxvY2F0aW9uLnkgKyAxLjYsXG4gICAgICAgICAgejogYmVzdC5sb2NhdGlvbi56LFxuICAgICAgICB9KTtcbiAgICAgICAgYmVzdC5kaW1lbnNpb24ucGxheVNvdW5kKFwibW9iLmhvcnNlLmFtYmllbnRcIiwgYmVzdC5sb2NhdGlvbik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIC0tLS0gVmlsbGFnZSBiZWxsIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbi8vIEEgdmlsbGFnZSBiZWxsIGNhbGxzIHRhbWVkIGhvcnNlczogdGhleSBnZXQgYWxlcnQgYW5kIGNvbWUgY2xvc2VyIHRvIHRoZWlyXG4vLyBob21lIHRyb3VnaCBvciB0aGUgbmVhcmVzdCBoaXRjaGluZyBwb3N0LlxuZXhwb3J0IGZ1bmN0aW9uIG9uQmVsbFJpbmcocDogYW55LCBiOiBhbnkpOiB2b2lkIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgdHJ5IHtcbiAgICBob3JzZXMgPSBiLmRpbWVuc2lvbi5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMzIsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgaG9yc2VzID0gW107XG4gIH1cbiAgbGV0IG4gPSAwO1xuICBmb3IgKGNvbnN0IGggb2YgaG9yc2VzKSB7XG4gICAgaWYgKCFTLmlzVGFtZWQoaCkgfHwgaC5oYXNUYWcoXCJoc19kb3duZWRcIikgfHwgaC5oYXNUYWcoXCJoc19sZWFkXCIpKSBjb250aW51ZTtcbiAgICB0cnkge1xuICAgICAgbGV0IHRhcmdldDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG4gICAgICBjb25zdCBob21lID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmhvbWUpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChob21lKSB7XG4gICAgICAgIGNvbnN0IGEgPSBob21lLnNwbGl0KFwiLFwiKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgaWYgKGEubGVuZ3RoID09PSAzICYmIGEuZXZlcnkoKHYpID0+ICFOdW1iZXIuaXNOYU4odikpKSB0YXJnZXQgPSB7IHg6IGFbMF0sIHk6IGFbMV0sIHo6IGFbMl0gfTtcbiAgICAgIH1cbiAgICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IHBvc3QgPSBjYWNoZWRGaW5kKGgsIFwiaGl0Y2hcIiwgW1wiaHM6aGl0Y2hpbmdfcG9zdFwiLCBcImhzOmZlZWRfdHJvdWdoXCJdLCAxMCk7XG4gICAgICAgIGlmIChwb3N0KSB0YXJnZXQgPSBwb3N0O1xuICAgICAgfVxuICAgICAgaWYgKCF0YXJnZXQpIHRhcmdldCA9IHsgeDogYi5sb2NhdGlvbi54ICsgMC41LCB5OiBiLmxvY2F0aW9uLnkgKyAxLCB6OiBiLmxvY2F0aW9uLnogKyAwLjUgfTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5nb2FsWCwgdGFyZ2V0LngpO1xuICAgICAgUy5zZXROdW0oaCwgUy5LLmdvYWxZLCB0YXJnZXQueSk7XG4gICAgICBTLnNldE51bShoLCBTLksuZ29hbFosIHRhcmdldC56KTtcbiAgICAgIFMuc2V0TnVtKGgsIFMuSy5iZWxsLCBub3cgKyAxNTAwMCk7XG4gICAgICBTLnNldE51bShoLCBTLksucmVzdCwgMCk7XG4gICAgICBicmFpbnMuZGVsZXRlKGguaWQpO1xuICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICBuKys7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBpZiAobiA+IDApIHtcbiAgICAgIGIuZGltZW5zaW9uLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5hbWJpZW50XCIsIGIubG9jYXRpb24pO1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXk/LnNldEFjdGlvbkJhcj8uKGBcdUQ4M0RcdUREMTQgXHUwNDFBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCOiAke259IFx1MDQzQlx1MDQzRVx1MDQ0OC4gXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM2XHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzOCBcdTA0MzhcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDNBIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRGXHUwNDM3XHUwNDM4LmApO1xuICAgIH0gZWxzZSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheT8uc2V0QWN0aW9uQmFyPy4oXCJcdUQ4M0RcdUREMTQgXHUwNDFBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCIFx1MDQzN1x1MDQzMlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0MiwgXHUwNDNEXHUwNDNFIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0M0VcdTA0NDhcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzkgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0Mi5cIik7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5leHBvcnQgeyBnb2FsT2YgfTtcbiIsICJpbXBvcnQgeyB3b3JsZCwgc3lzdGVtIH0gZnJvbSBcIkBtaW5lY3JhZnQvc2VydmVyXCI7XG5pbXBvcnQgeyBCUkVFRFMsIE1ZVEhJQ0FMX0JSRUVEUywgYnJlZWRPZkVudGl0eSB9IGZyb20gXCIuL2JyZWVkc1wiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgcXVlc3RFdmVudCwgdGlja1F1ZXN0cyB9IGZyb20gXCIuL3F1ZXN0c1wiO1xuaW1wb3J0IHsgdGlja1N0cnVjdHVyZXMgfSBmcm9tIFwiLi9zdHJ1Y3R1cmVzXCI7XG5pbXBvcnQgeyB0aWNrQ3JvcHMgfSBmcm9tIFwiLi93b3JsZFwiO1xuaW1wb3J0IHsgc3luY0hvcnNlVmlzdWFscyB9IGZyb20gXCIuL2V4dHJhc1wiO1xuaW1wb3J0IHsgcmVjb3JkUmlkZSwgcmVjb3JkVGFtZWRCcmVlZCB9IGZyb20gXCIuL2FjaGlldmVtZW50c1wiO1xuaW1wb3J0IHsgbG9nRXJyb3IsIHNhZmVUaWNrIH0gZnJvbSBcIi4vZGlhZ1wiO1xuaW1wb3J0IHtcbiAgY2FjaGVkRmluZCxcbiAgY3VyZUNvbGQsXG4gIGhhc1dpbnRlcnNob2UsXG4gIGluaXRDaGF0Q2FsbCxcbiAgaW5pdFdlYXRoZXIsXG4gIGlzQ29sZCxcbiAgaXNXaW50ZXJBdCxcbiAgcGFuaWMsXG4gIHRpY2tCZWhhdmlvcixcbiAgdGlja0ZvYWxGbGlnaHQsXG4gIHRpY2tIZXJkLFxuICB3ZWF0aGVyT2YsXG4gIHN0cmFuZ2VyV2FyblRpY2ssXG4gIFdBUk1fQkxPQ0tTLFxufSBmcm9tIFwiLi9iZWhhdmlvclwiO1xuaW1wb3J0ICogYXMgQUkgZnJvbSBcIi4vYWlcIjtcbmltcG9ydCB7IHRpY2tGbGlnaHQgfSBmcm9tIFwiLi9mbGlnaHRcIjtcblxuY29uc3QgR0FJVF9EUkFJTiA9IFswLCAwLjUsIDAuOSwgMS41XTtcblxuZnVuY3Rpb24gbW91bnRPZihwOiBhbnkpOiBhbnkge1xuICB0cnkge1xuICAgIGNvbnN0IHIgPSBwLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpyaWRpbmdcIik7XG4gICAgcmV0dXJuIHIgJiYgci5lbnRpdHlSaWRpbmdPbjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBuZWFyYnlIb3JzZXMoZGltOiBhbnksIGxvYzogYW55LCBkaXN0OiBudW1iZXIpOiBhbnlbXSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBsb2MsIG1heERpc3RhbmNlOiBkaXN0LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5mdW5jdGlvbiBpc05pZ2h0KCk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGNvbnN0IHQgPSAod29ybGQgYXMgYW55KS5nZXRUaW1lT2ZEYXkgPyB3b3JsZC5nZXRUaW1lT2ZEYXkoKSA6IDA7XG4gICAgcmV0dXJuIHQgPiAxMzAwMCAmJiB0IDwgMjMwMDA7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB0b3BTb2xpZChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IG51bWJlciB7XG4gIGZvciAobGV0IGR5ID0gMTQ7IGR5ID49IC0xNDsgZHktLSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5ICsgZHkpLCB6OiBNYXRoLmZsb29yKHopIH0pO1xuICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgIGlmIChiLmlzU29saWQgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OndhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmxhdmFcIikgcmV0dXJuIE1hdGguZmxvb3IoeSArIGR5KSArIDE7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBjaHVuayBtYXkgbm90IGJlIGxvYWRlZFxuICAgIH1cbiAgfVxuICByZXR1cm4gTWF0aC5mbG9vcih5KTtcbn1cblxuZnVuY3Rpb24gYXBwbHlIb3JzZUVmZmVjdHMoaDogYW55LCBnYWl0OiBudW1iZXIsIHN0YW1pbmE6IG51bWJlcik6IHZvaWQge1xuICB0cnkge1xuICAgIGgucmVtb3ZlRWZmZWN0KFwic3BlZWRcIik7XG4gICAgaC5yZW1vdmVFZmZlY3QoXCJzbG93bmVzc1wiKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKHN0YW1pbmEgPD0gMCB8fCBnYWl0IDw9IDApIHtcbiAgICBpZiAoc3RhbWluYSA8PSAwKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDQwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBzaG9lSWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuc2hvZSkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBjb25zdCBzaG9lID0gc2hvZUlkID8gUy5TSE9FU1tzaG9lSWRdIDogdW5kZWZpbmVkO1xuICBjb25zdCBhbXAgPSBNYXRoLm1pbigzLCBnYWl0IC0gMSArIChzaG9lICYmIHNob2UuYW1wID49IDIgPyAxIDogMCkpO1xuICB0cnkge1xuICAgIGguYWRkRWZmZWN0KFwic3BlZWRcIiwgNDAsIHsgYW1wbGlmaWVyOiBhbXAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxufVxuXG5mdW5jdGlvbiB0cmVhZFBlcmtzKGg6IGFueSwgcmlkZXI6IGFueSk6IHZvaWQge1xuICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICBpZiAoIWJyKSByZXR1cm47XG4gIGNvbnN0IGRpbSA9IGguZGltZW5zaW9uO1xuICBjb25zdCBsb2MgPSBoLmxvY2F0aW9uO1xuICB0cnkge1xuICAgIHN3aXRjaCAoYnIucGVyaykge1xuICAgICAgY2FzZSBcImhlYWxfcmlkZXJcIjpcbiAgICAgICAgaWYgKHJpZGVyKSByaWRlci5hZGRFZmZlY3QoXCJyZWdlbmVyYXRpb25cIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjE1KSBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCBsb2MpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgXCJnbGlkZVwiOlxuICAgICAgICBpZiAocmlkZXIpIHtcbiAgICAgICAgICByaWRlci5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICBpZiAoUy5zcGVlZEhvcml6b250YWwoaCkgPiAwLjIpIHJpZGVyLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSBcImZpcmVcIjoge1xuICAgICAgICBpZiAocmlkZXIpIHJpZGVyLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCA2MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMikgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6YmFzaWNfZmxhbWVfcGFydGljbGVcIiwgbG9jKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBiZWxvdyA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IobG9jLngpLCB5OiBNYXRoLmZsb29yKGxvYy55IC0gMC41KSwgejogTWF0aC5mbG9vcihsb2MueikgfSk7XG4gICAgICAgICAgaWYgKGJlbG93ICYmIChiZWxvdy50eXBlSWQgPT09IFwibWluZWNyYWZ0OmxhdmFcIiB8fCBiZWxvdy50eXBlSWQgPT09IFwibWluZWNyYWZ0OmZsb3dpbmdfbGF2YVwiKSkge1xuICAgICAgICAgICAgY29uc3QgdiA9IGguZ2V0VmVsb2NpdHkoKTtcbiAgICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBsb2MueCArIHYueCAqIDAuMDUsIHk6IGxvYy55ICsgMC4xMiwgejogbG9jLnogKyB2LnogKiAwLjA1IH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIFwibmlnaHRcIjpcbiAgICAgICAgaWYgKGlzTmlnaHQoKSkge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFkZEVmZmVjdChcInNwZWVkXCIsIDQwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwic2hpbW1lclwiOlxuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMSkgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICBicmVhaztcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIGFwcGx5U2FkZGxlQW5kTGFtcChoOiBhbnksIHJpZGVyOiBhbnksIGJyOiBhbnkpOiB2b2lkIHtcbiAgaWYgKGJyICYmIGJyLm15dGhpY2FsKSBxdWVzdEV2ZW50KHJpZGVyLCBcIm15dGhpY1wiKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBpbnY6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmludmVudG9yeVwiKTtcbiAgICBjb25zdCBzYWRkbGVJZDogc3RyaW5nIHwgdW5kZWZpbmVkID0gaW52Py5jb250YWluZXI/LmdldEl0ZW0/LigwKT8udHlwZUlkO1xuICAgIGlmIChzYWRkbGVJZCA9PT0gXCJoczpzYWRkbGVfcmFjZVwiKSB7XG4gICAgICByaWRlci5hZGRFZmZlY3QoXCJzcGVlZFwiLCA0MCwgeyBhbXBsaWZpZXI6IDEsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIH0gZWxzZSBpZiAoc2FkZGxlSWQgPT09IFwiaHM6c2FkZGxlX2JhdHRsZVwiKSB7XG4gICAgICByaWRlci5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDQwLCB7IGFtcGxpZmllcjogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICBpZiAoaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhbXApID09PSB0cnVlKSB7XG4gICAgY29uc3QgbmlnaHQgPSBpc05pZ2h0KCk7XG4gICAgaWYgKG5pZ2h0KSB7XG4gICAgICB0cnkge1xuICAgICAgICByaWRlci5hZGRFZmZlY3QoXCJuaWdodF92aXNpb25cIiwgODAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjIpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGguZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6YmFzaWNfZmxhbWVfcGFydGljbGVcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuOSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrUmlkZXJzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgaCA9IG1vdW50T2YocCk7XG4gICAgaWYgKCFoIHx8ICFTLmlzSG9yc2VFbnRpdHkoaCkpIGNvbnRpbnVlO1xuICAgIFMuYXNzaWduVHJhaXQoaCk7XG4gICAgbGV0IGdhaXQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBNYXRoLnJvdW5kKFMuZ2V0TnVtKGgsIFMuSy5nYWl0LCAxKSkpKTtcbiAgICBsZXQgc3QgPSBTLmdldE51bShoLCBTLksuc3RhbWluYSwgMTAwKTtcbiAgICBjb25zdCB0cmFpdCA9IFMudHJhaXRPZihoKS5pZDtcbiAgICBjb25zdCBtb3ZpbmcgPSBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMDg7XG4gICAgY29uc3QgYnIgPSBicmVlZE9mRW50aXR5KGgudHlwZUlkKTtcbiAgICAvLyB2MS44IG1vb2Q6IGluc3BpcmVkIGhvcnNlcyBhcmUgYSBiaXQgZmFzdGVyIGFuZCByZWNvdmVyIGJldHRlcjtcbiAgICAvLyB0aXJlZCBhbmQgc2FkIGhvcnNlcyBhcmUgc2xvd2VyIGFuZCByZWx1Y3RhbnQgdG8gc3BlZWQgdXAuXG4gICAgY29uc3QgbW9vZCA9IEFJLm1vb2RPZihoKTtcbiAgICBpZiAobW92aW5nICYmIGdhaXQgPiAwKSB7XG4gICAgICBsZXQgZHJhaW4gPSBHQUlUX0RSQUlOW2dhaXRdO1xuICAgICAgaWYgKHRyYWl0ID09PSBcImZhc3RcIikgZHJhaW4gKj0gMS4yO1xuICAgICAgaWYgKHRyYWl0ID09PSBcImNhbG1cIikgZHJhaW4gKj0gMC45O1xuICAgICAgaWYgKG1vb2QgPT09IFwiaW5zcGlyZWRcIikgZHJhaW4gKj0gMC45O1xuICAgICAgaWYgKG1vb2QgPT09IFwic2FkXCIpIGRyYWluICo9IDEuMTU7XG4gICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJ0b2x0XCIgJiYgZ2FpdCA9PT0gMSkgZHJhaW4gKj0gMC42O1xuICAgICAgc3QgLT0gZHJhaW47XG4gICAgfSBlbHNlIHtcbiAgICAgIGxldCByZWdlbiA9IDEuNiAqIChiciAmJiBici5wZXJrID09PSBcIm1vdW50YWluXCIgPyAxLjIgOiAxKTtcbiAgICAgIGlmICh3ZWF0aGVyT2YoaC5kaW1lbnNpb24pICE9PSBcImNsZWFyXCIpIHJlZ2VuICo9IDAuNjU7XG4gICAgICAvLyBBIHNpY2sgaG9yc2UgcmVzdHMgd29yc2U6IHN0YW1pbmEgY29tZXMgYmFjayBzbG93ZXIuXG4gICAgICBpZiAoaXNDb2xkKGgpKSByZWdlbiAqPSAwLjU7XG4gICAgICBpZiAobW9vZCA9PT0gXCJpbnNwaXJlZFwiKSByZWdlbiAqPSAxLjE7XG4gICAgICBzdCArPSByZWdlbjtcbiAgICB9XG4gICAgc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0KSk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIHN0KTtcbiAgICBpZiAoc3QgPD0gMCkgZ2FpdCA9IDA7XG4gICAgYXBwbHlIb3JzZUVmZmVjdHMoaCwgZ2FpdCwgc3QpO1xuICAgIC8vIFdpbnRlciBzbm93IGFuZCBpY2UgbWFrZSBhIGhvcnNlIHNsb3dlcjsgd2ludGVyIGhvcnNlc2hvZXMgaGVscC5cbiAgICBpZiAoIWhhc1dpbnRlcnNob2UoaCkgJiYgKCFiciB8fCBici5wZXJrICE9PSBcImZpcmVcIikgJiYgaXNXaW50ZXJBdChoKSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoKG1vb2QgPT09IFwidGlyZWRcIiB8fCBtb29kID09PSBcInNhZFwiKSAmJiAobW92aW5nIHx8IGdhaXQgPiAwKSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA0MCwgeyBhbXBsaWZpZXI6IG1vb2QgPT09IFwic2FkXCIgPyAxIDogMCwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChtb29kID09PSBcImluc3BpcmVkXCIgJiYgIW1vdmluZyAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDp2aWxsYWdlcl9oYXBweVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHRyZWFkUGVya3MoaCwgcCk7XG4gICAgYXBwbHlTYWRkbGVBbmRMYW1wKGgsIHAsIGJyKTtcbiAgICAvLyBUYW1lZCBob3JzZXMgb2JleSBvbmx5IHRoZWlyIG93bmVyOyBhIHN0cmFuZ2VyIGdldHMgbm8gcmVhbCBzcGVlZC5cbiAgICBjb25zdCBvd25lcklkID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm93bmVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKFMuaXNUYW1lZChoKSAmJiBvd25lcklkICYmIG93bmVySWQgIT09IHAuaWQpIHtcbiAgICAgIGlmIChzdHJhbmdlcldhcm5UaWNrKGguaWQpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMzQgJHtTLmVudGl0eU5hbWUoaCl9IFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0JcdTA0NDNcdTA0NDhcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQ3XHUwNDQzXHUwNDM2XHUwNDNFXHUwNDMzXHUwNDNFOiBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzNFx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzhcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAuYCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBoLnJlbW92ZUVmZmVjdChcInNwZWVkXCIpO1xuICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDIwLCB7IGFtcGxpZmllcjogMSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChTLmlzVGFtZWQoaCkgJiYgb3duZXJJZCA9PT0gcC5pZCAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS41LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHJlY29yZFJpZGUocCwgYnIpO1xuICAgIHJlY29yZFRhbWVkQnJlZWQocCwgYnI/LmlkKTtcbiAgICBzeW5jSG9yc2VWaXN1YWxzKGgpO1xuICAgIC8vIEFybW9yIGVuY2hhbnRtZW50cyBoZWxwIHRoZSByaWRlci5cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgbGlzdCA9IHJhdyA/IEpTT04ucGFyc2UocmF3KSA6IFtdO1xuICAgICAgaWYgKEFycmF5LmlzQXJyYXkobGlzdCkpIHtcbiAgICAgICAgZm9yIChjb25zdCBlIG9mIGxpc3QpIHtcbiAgICAgICAgICBpZiAoZS5pZCA9PT0gXCJwcm90ZWN0aW9uXCIgfHwgZS5pZCA9PT0gXCJwcm9qZWN0aWxlX3Byb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcImJsYXN0X3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJyZXNpc3RhbmNlXCIsIDQwLCB7IGFtcGxpZmllcjogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgTnVtYmVyKGUubHZsKSAtIDEpKSwgc2hvd1BhcnRpY2xlczogZmFsc2UgfSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChlLmlkID09PSBcImZpcmVfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICBwLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCA0MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmZWF0aGVyX2ZhbGxpbmdcIikge1xuICAgICAgICAgICAgcC5hZGRFZmZlY3QoXCJzbG93X2ZhbGxpbmdcIiwgNDAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0cnkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKGBcdUQ4M0RcdURDMEUgJHtTLkdBSVRfTkFNRVNbZ2FpdF19ICBcdTAwQTdmJHtTLmJhcihzdCwgMTAwLCA4KX0gXHUwMEE3N1x1MDQxMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q2ApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tMYXNzbygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IGxpc3Q6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGxpc3QgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sYXNzb2VkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGUgb2YgbGlzdCkge1xuICAgICAgY29uc3QgcGlkID0gZS5nZXREeW5hbWljUHJvcGVydHkoUy5LLmxhc3NvQnkpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IHAgPSBwaWQgPyB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkuZmluZCgocGwpID0+IHBsLmlkID09PSBwaWQpIDogdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwKSB7XG4gICAgICAgIGUucmVtb3ZlVGFnKFwiaHNfbGFzc29lZFwiKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksubGFzc29CeSwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBkeCA9IGUubG9jYXRpb24ueCAtIHAubG9jYXRpb24ueDtcbiAgICAgICAgY29uc3QgZHogPSBlLmxvY2F0aW9uLnogLSBwLmxvY2F0aW9uLno7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICBpZiAoZGlzdCA+IDIyKSB7XG4gICAgICAgICAgZS5yZW1vdmVUYWcoXCJoc19sYXNzb2VkXCIpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkaXN0ID4gMi4yKSB7XG4gICAgICAgICAgZS50ZWxlcG9ydCh7IHg6IHAubG9jYXRpb24ueCArIChkeCAvIGRpc3QpICogMS44LCB5OiBwLmxvY2F0aW9uLnksIHo6IHAubG9jYXRpb24ueiArIChkeiAvIGRpc3QpICogMS44IH0pO1xuICAgICAgICAgIGUuY2xlYXJWZWxvY2l0eSgpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tEb3duZWQoKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfZG93bmVkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGlzdCA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGggb2YgbGlzdCkge1xuICAgICAgY29uc3QgdW50aWwgPSBTLmdldE51bShoLCBTLksuZG93bmVkLCAwKTtcbiAgICAgIGlmIChEYXRlLm5vdygpID4gdW50aWwpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19kb3duZWRcIik7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQpID09PSB0cnVlKSB7XG4gICAgICAgICAgY29uc3QgbG9jID0gaC5sb2NhdGlvbjtcbiAgICAgICAgICBjb25zdCBvcmlnID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgICBjb25zdCB0cnVzdCA9IFMuZ2V0TnVtKGgsIFMuSy50cnVzdCwgMSk7XG4gICAgICAgICAgY29uc3QgbmFtZVRhZyA9IGgubmFtZVRhZztcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgemggPSBkaW0uc3Bhd25FbnRpdHkoXCJtaW5lY3JhZnQ6em9tYmllX2hvcnNlXCIsIGxvYyk7XG4gICAgICAgICAgICBpZiAob3JpZykgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnLCBvcmlnKTtcbiAgICAgICAgICAgIHpoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaW5mZWN0ZWQsIHRydWUpO1xuICAgICAgICAgICAgemguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50YW1lZCwgZmFsc2UpO1xuICAgICAgICAgICAgUy5zZXROdW0oemgsIFMuSy50cnVzdCwgdHJ1c3QpO1xuICAgICAgICAgICAgaWYgKG5hbWVUYWcpIHpoLm5hbWVUYWcgPSBuYW1lVGFnO1xuICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgbG9jKTtcbiAgICAgICAgICAgIGRpbS5wbGF5U291bmQoXCJtb2Iuem9tYmllLmluZmVjdFwiLCBsb2MpO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBoLmFwcGx5RGFtYWdlKDEwMDApO1xuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjUpIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjQsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICAgICAgY29uc3QgbGVmdCA9IE1hdGguY2VpbCgodW50aWwgLSBEYXRlLm5vdygpKSAvIDEwMDApO1xuICAgICAgICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgICAgICAgaWYgKHAuZGltZW5zaW9uLmlkICE9PSBoLmRpbWVuc2lvbi5pZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZHggPSBwLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICAgICAgY29uc3QgZHogPSBwLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgaWYgKGR4ICogZHggKyBkeiAqIGR6IDwgMTAwKSBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MkI1MCAke1MuZW50aXR5TmFtZShoKX0gXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDMwOiAke2xlZnR9IFx1MDQ0MS4gXHUwNDFGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM4IWApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tab21iaWVzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgbGV0IG1vYnM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIG1vYnMgPSBkaW0uZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogcC5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDI0LCBmYW1pbGllczogW1wibW9uc3RlclwiXSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBsZXQgaGFuZGxlZCA9IDA7XG4gICAgZm9yIChjb25zdCB6IG9mIG1vYnMpIHtcbiAgICAgIGlmICghUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoei50eXBlSWQpKSBjb250aW51ZTtcbiAgICAgIGlmIChoYW5kbGVkKysgPj0gOCkgYnJlYWs7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA+IDAuNDUpIGNvbnRpbnVlO1xuICAgICAgbGV0IGhvcnNlczogYW55W10gPSBbXTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGhvcnNlcyA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB6LmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogOSwgZmFtaWxpZXM6IFtcImhvcnNlXCJdIH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaCA9IGhvcnNlc1swXTtcbiAgICAgIGlmIChoLmhhc1RhZyhcImhzX2Rvd25lZFwiKSkgY29udGludWU7XG4gICAgICB0cnkge1xuICAgICAgICBoLmFwcGx5RGFtYWdlKDIsIHsgY2F1c2U6IFwiZW50aXR5QXR0YWNrXCIsIGRhbWFnaW5nRW50aXR5OiB6IH0pO1xuICAgICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgICBpZiAoYnIgJiYgYnIucGVyayA9PT0gXCJmaXJlXCIpIGNvbnRpbnVlO1xuICAgICAgICBkaW0uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpjcml0aWNhbF9oaXRfZW1pdHRlclwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMSwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzY2FuQmxvY2soZGltOiBhbnksIGxvYzogYW55LCBpZHM6IHN0cmluZ1tdLCByYWRpdXM6IG51bWJlcik6IGJvb2xlYW4ge1xuICBmb3IgKGxldCBkeCA9IC1yYWRpdXM7IGR4IDw9IHJhZGl1czsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gLXJhZGl1czsgZHogPD0gcmFkaXVzOyBkeisrKSB7XG4gICAgICBmb3IgKGxldCBkeSA9IDA7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcihsb2MueCArIGR4KSwgeTogTWF0aC5mbG9vcihsb2MueSArIGR5KSwgejogTWF0aC5mbG9vcihsb2MueiArIGR6KSB9KTtcbiAgICAgICAgICBpZiAoYiAmJiBpZHMuaW5jbHVkZXMoYi50eXBlSWQpKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiB0aWNrQ2FyZSgpOiB2b2lkIHtcbiAgY29uc3QgZG9uZSA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgY29uc3QgaG9yc2VzID0gbmVhcmJ5SG9yc2VzKGRpbSwgcC5sb2NhdGlvbiwgMzYpO1xuICAgIGZvciAoY29uc3QgaCBvZiBob3JzZXMpIHtcbiAgICAgIGlmIChTLmlzQmFieShoKSkgY29udGludWU7XG4gICAgICAvLyBQcm9jZXNzIGV2ZXJ5IGhvcnNlIG9uY2UsIGV2ZW4gd2hlbiBzZXZlcmFsIHBsYXllcnMgc3RhbmQgbmVhcmJ5LlxuICAgICAgaWYgKGRvbmUuaGFzKGguaWQpKSBjb250aW51ZTtcbiAgICAgIGRvbmUuYWRkKGguaWQpO1xuICAgICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICAgIHN5bmNIb3JzZVZpc3VhbHMoaCk7XG4gICAgICAvLyB2MS43OiBjb2xkIGlzIGN1cmVkIGJ5IGEgd2FybSBzdGFibGUgKHN0YWxsIG9yIGNhbXBmaXJlKSBvciBieSBoZXJicy5cbiAgICAgIGlmIChpc0NvbGQoaCkpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3duZXNzXCIsIDEyMCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBpZiAoY2FjaGVkRmluZChoLCBcIndhcm1cIiwgV0FSTV9CTE9DS1MsIDQpKSB7XG4gICAgICAgICAgY29uc3QgdyA9IFMuZ2V0TnVtKGgsIFMuSy53YXJtLCAwKSArIDE7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLndhcm0sIHcpO1xuICAgICAgICAgIGlmICh3ID49IDMpIGN1cmVDb2xkKGgsIFwid2FybVwiKTtcbiAgICAgICAgfSBlbHNlIGlmIChTLmdldE51bShoLCBTLksud2FybSwgMCkgPiAwKSB7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLndhcm0sIDApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKFMuZ2V0TnVtKGgsIFMuSy53YXJtLCAwKSAhPT0gMCkge1xuICAgICAgICBTLnNldE51bShoLCBTLksud2FybSwgMCk7XG4gICAgICB9XG4gICAgICBjb25zdCBiciA9IGJyZWVkT2ZFbnRpdHkoaC50eXBlSWQpO1xuICAgICAgLy8gRW5jaGFudGVkIGhvcnNlIGFybW9yIGdpdmVzIHRoZSBob3JzZSBhIHNtYWxsIGJsZXNzaW5nLlxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmF3RW5jaCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgY29uc3QgZW5jaExpc3QgPSByYXdFbmNoID8gSlNPTi5wYXJzZShyYXdFbmNoKSA6IFtdO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShlbmNoTGlzdCkpIHtcbiAgICAgICAgICBmb3IgKGNvbnN0IGUgb2YgZW5jaExpc3QpIHtcbiAgICAgICAgICAgIGlmIChlLmlkID09PSBcInByb3RlY3Rpb25cIiB8fCBlLmlkID09PSBcInByb2plY3RpbGVfcHJvdGVjdGlvblwiIHx8IGUuaWQgPT09IFwiYmxhc3RfcHJvdGVjdGlvblwiKSB7XG4gICAgICAgICAgICAgIGguYWRkRWZmZWN0KFwicmVzaXN0YW5jZVwiLCAxMjAsIHsgYW1wbGlmaWVyOiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBOdW1iZXIoZS5sdmwpIC0gMSkpLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmaXJlX3Byb3RlY3Rpb25cIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcImZpcmVfcmVzaXN0YW5jZVwiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZS5pZCA9PT0gXCJmZWF0aGVyX2ZhbGxpbmdcIikge1xuICAgICAgICAgICAgICBoLmFkZEVmZmVjdChcInNsb3dfZmFsbGluZ1wiLCAxMjAsIHsgYW1wbGlmaWVyOiAwLCBzaG93UGFydGljbGVzOiBmYWxzZSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICAgIC8vIEhvbWUgc3RhYmxlOiBhIGhvcnNlIHdpdGggYSBob21lIHJldHVybnMgdG8gaXRzIGZlZWQgdHJvdWdoLlxuICAgICAgY29uc3QgaG9tZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5ob21lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoaG9tZSAmJiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkgJiYgIWguaGFzVGFnKFwiaHNfZG93bmVkXCIpKSB7XG4gICAgICAgIGNvbnN0IGhwID0gaG9tZS5zcGxpdChcIixcIikubWFwKE51bWJlcik7XG4gICAgICAgIGlmIChocC5sZW5ndGggPT09IDMgJiYgaHAuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgY29uc3QgZHggPSBocFswXSArIDAuNSAtIGgubG9jYXRpb24ueDtcbiAgICAgICAgICBjb25zdCBkeiA9IGhwWzJdICsgMC41IC0gaC5sb2NhdGlvbi56O1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgIGlmIChkID4gOSkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IGgubG9jYXRpb24ueCArIChkeCAvIGQpICogMS4yLCB5OiBoLmxvY2F0aW9uLnksIHo6IGgubG9jYXRpb24ueiArIChkeiAvIGQpICogMS4yIH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gdGhpcnN0IChjYWNoZWQgYmxvY2sgc2VhcmNoKVxuICAgICAgbGV0IHRoaXJzdCA9IFMuZ2V0TnVtKGgsIFMuSy50aGlyc3QsIDEwMCk7XG4gICAgICBjb25zdCBuZWFyV2F0ZXIgPSAhIWNhY2hlZEZpbmQoaCwgXCJ3YXRlclwiLCBbXCJtaW5lY3JhZnQ6d2F0ZXJcIiwgXCJtaW5lY3JhZnQ6Zmxvd2luZ193YXRlclwiLCBcImhzOndhdGVyX3Ryb3VnaFwiXSwgMyk7XG4gICAgICBpZiAobmVhcldhdGVyKSB0aGlyc3QgPSBNYXRoLm1pbigxMDAsIHRoaXJzdCArIDI1KTtcbiAgICAgIGVsc2UgdGhpcnN0ID0gTWF0aC5tYXgoMCwgdGhpcnN0IC0gMik7XG4gICAgICBTLnNldE51bShoLCBTLksudGhpcnN0LCB0aGlyc3QpO1xuICAgICAgaWYgKHRoaXJzdCA8IDIwKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaC5hZGRFZmZlY3QoXCJzbG93bmVzc1wiLCA4MCwgeyBhbXBsaWZpZXI6IDAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gdHJvdWdoc1xuICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJ0cm91Z2hcIiwgW1wiaHM6ZmVlZF90cm91Z2hcIl0sIDMpKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgaHA6IGFueSA9IGguZ2V0Q29tcG9uZW50KFwibWluZWNyYWZ0OmhlYWx0aFwiKTtcbiAgICAgICAgICBpZiAoaHAgJiYgaHAuY3VycmVudFZhbHVlIDwgaHAuZWZmZWN0aXZlTWF4KSBocC5zZXRDdXJyZW50VmFsdWUoTWF0aC5taW4oaHAuZWZmZWN0aXZlTWF4LCBocC5jdXJyZW50VmFsdWUgKyAyKSk7XG4gICAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyAxMCkpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGNhY2hlZEZpbmQoaCwgXCJzYWx0XCIsIFtcImhzOnNhbHRfbGlja1wiXSwgNCkpIHtcbiAgICAgICAgUy5zZXROdW0oaCwgUy5LLnN0YW1pbmEsIE1hdGgubWluKDEwMCwgUy5nZXROdW0oaCwgUy5LLnN0YW1pbmEsIDEwMCkgKyA4KSk7XG4gICAgICB9XG4gICAgICAvLyB0ZXRoZXIgdG8gaGl0Y2hpbmcgcG9zdFxuICAgICAgY29uc3QgdGV0aGVyID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRldGhlcikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHRldGhlcikge1xuICAgICAgICBpZiAoUy5pc1JpZGRlbihoKSkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgcGFydHMgPSB0ZXRoZXIuc3BsaXQoXCIsXCIpLm1hcChOdW1iZXIpO1xuICAgICAgICAgIGlmIChwYXJ0cy5sZW5ndGggPT09IDMgJiYgcGFydHMuZXZlcnkoKG4pID0+ICFOdW1iZXIuaXNOYU4obikpKSB7XG4gICAgICAgICAgICBjb25zdCBkeCA9IGgubG9jYXRpb24ueCAtIHBhcnRzWzBdO1xuICAgICAgICAgICAgY29uc3QgZHogPSBoLmxvY2F0aW9uLnogLSBwYXJ0c1syXTtcbiAgICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLnNxcnQoZHggKiBkeCArIGR6ICogZHopO1xuICAgICAgICAgICAgaWYgKGQgPiA2KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgaC50ZWxlcG9ydCh7IHg6IHBhcnRzWzBdICsgKGR4IC8gZCkgKiAzLCB5OiBwYXJ0c1sxXSwgejogcGFydHNbMl0gKyAoZHogLyBkKSAqIDMgfSk7XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBGb2xsb3cgbW9kZSBpcyBoYW5kbGVkIGJ5IHRpY2tGb2xsb3cgKHRhZyBoc19mb2xsb3cpLCBvbmNlIHBlciBob3JzZS5cbiAgICAgIGlmICghYnIpIGNvbnRpbnVlO1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiB0aWNrQ2FydHMoKTogdm9pZCB7XG4gIC8vIEhvcnNlcyB0aGF0IHB1bGwgYSBjYXJ0IGFyZSB0YWdnZWQgaHNfcHVsbGluZywgc28gb25lIGxvb2t1cCBwZXJcbiAgLy8gZGltZW5zaW9uIHJlcGxhY2VzIHRoZSBvbGQgcGVyLXBsYXllciByYWRpdXMgc2NhbiBldmVyeSAyIHRpY2tzLlxuICBmb3IgKGNvbnN0IGRpbU5hbWUgb2YgW1wib3ZlcndvcmxkXCIsIFwibmV0aGVyXCIsIFwidGhlX2VuZFwiXSkge1xuICAgIGNvbnN0IGRpbSA9IHdvcmxkLmdldERpbWVuc2lvbihkaW1OYW1lKTtcbiAgICBsZXQgcHVsbGluZzogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgcHVsbGluZyA9IGRpbS5nZXRFbnRpdGllcyh7IHRhZ3M6IFtcImhzX3B1bGxpbmdcIl0gfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIHB1bGxpbmcpIHtcbiAgICAgIGNvbnN0IHB1bGxJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIXB1bGxJZCkge1xuICAgICAgICBoLnJlbW92ZVRhZyhcImhzX3B1bGxpbmdcIik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgbGV0IGNhcnQ6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNhcnQgPSB3b3JsZC5nZXRFbnRpdHkocHVsbElkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBjYXJ0ID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFjYXJ0IHx8IGNhcnQuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHtcbiAgICAgICAgaC5yZW1vdmVUYWcoXCJoc19wdWxsaW5nXCIpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFwiaHM6cHVsbFwiLCB1bmRlZmluZWQpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJvdCA9IGguZ2V0Um90YXRpb24oKS55ICogKE1hdGguUEkgLyAxODApO1xuICAgICAgICBjb25zdCBieCA9IGgubG9jYXRpb24ueCAtIE1hdGguc2luKHJvdCkgKiAyLjY7XG4gICAgICAgIGNvbnN0IGJ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIDIuNjtcbiAgICAgICAgY2FydC50ZWxlcG9ydCh7IHg6IGJ4LCB5OiBoLmxvY2F0aW9uLnksIHo6IGJ6IH0sIHsgcm90YXRpb246IHsgeDogMCwgeTogaC5nZXRSb3RhdGlvbigpLnkgfSB9KTtcbiAgICAgICAgaWYgKGNhcnQudHlwZUlkID09PSBcImhzOnBsb3dcIiAmJiBTLnNwZWVkSG9yaXpvbnRhbChoKSA+IDAuMSkge1xuICAgICAgICAgIGZvciAobGV0IGsgPSAxOyBrIDw9IDI7IGsrKykge1xuICAgICAgICAgICAgY29uc3QgZnggPSBoLmxvY2F0aW9uLnggLSBNYXRoLnNpbihyb3QpICogaztcbiAgICAgICAgICAgIGNvbnN0IGZ6ID0gaC5sb2NhdGlvbi56ICsgTWF0aC5jb3Mocm90KSAqIGs7XG4gICAgICAgICAgICBjb25zdCBicCA9IHsgeDogTWF0aC5mbG9vcihmeCksIHk6IE1hdGguZmxvb3IoaC5sb2NhdGlvbi55KSwgejogTWF0aC5mbG9vcihmeikgfTtcbiAgICAgICAgICAgIGNvbnN0IGIgPSBkaW0uZ2V0QmxvY2soYnApO1xuICAgICAgICAgICAgaWYgKGIgJiYgKGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpncmFzc19ibG9ja1wiIHx8IGIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpkaXJ0XCIgfHwgYi50eXBlSWQgPT09IFwibWluZWNyYWZ0OmdyYXNzX3BhdGhcIiB8fCBiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6ZGlydF93aXRoX3Jvb3RzXCIpKSB7XG4gICAgICAgICAgICAgIGRpbS5zZXRCbG9ja1R5cGUoYnAsIFwibWluZWNyYWZ0OmZhcm1sYW5kXCIpO1xuICAgICAgICAgICAgICBjb25zdCBhYm92ZSA9IGRpbS5nZXRCbG9jayh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0pO1xuICAgICAgICAgICAgICBpZiAoYWJvdmUgJiYgYWJvdmUudHlwZUlkICE9PSBcIm1pbmVjcmFmdDphaXJcIikgZGltLnNldEJsb2NrVHlwZSh7IHg6IGJwLngsIHk6IGJwLnkgKyAxLCB6OiBicC56IH0sIFwibWluZWNyYWZ0OmFpclwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuLy8gdjEuOCBsaXZpbmcgbWFya2V0OiB0aGUgV2FuZGVyaW5nIFRyYWRlciByZWFsbHkgbGVhZHMgMi0zIGhvcnNlcyBvbiBhIGxlYWQuXG5mdW5jdGlvbiB0aWNrVHJhZGVycygpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBkaW1OYW1lIG9mIFtcIm92ZXJ3b3JsZFwiLCBcIm5ldGhlclwiLCBcInRoZV9lbmRcIl0pIHtcbiAgICBjb25zdCBkaW0gPSB3b3JsZC5nZXREaW1lbnNpb24oZGltTmFtZSk7XG4gICAgbGV0IHRyYWRlcnM6IGFueVtdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIHRyYWRlcnMgPSBkaW0uZ2V0RW50aXRpZXMoeyB0eXBlOiBcImhzOnRyYWRlclwiIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdHJhZGVycyA9IFtdO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHRyIG9mIHRyYWRlcnMpIHtcbiAgICAgIGxldCBuZWFyOiBhbnlbXSA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgbmVhciA9IGRpbS5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiB0ci5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDQ4LCBmYW1pbGllczogW1wiaG9yc2VcIl0gfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgbmVhciA9IFtdO1xuICAgICAgfVxuICAgICAgY29uc3QgbG90ID0gbmVhci5maWx0ZXIoKGg6IGFueSkgPT4gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLnRyYWRlcikgPT09IHRyLmlkKTtcbiAgICAgIGlmIChsb3QubGVuZ3RoIDwgMiAmJiBEYXRlLm5vdygpIC0gUy5nZXROdW0odHIsIFwiaHM6bG90X3RcIiwgMCkgPiA4MDAwKSB7XG4gICAgICAgIFMuc2V0TnVtKHRyLCBcImhzOmxvdF90XCIsIERhdGUubm93KCkpO1xuICAgICAgICBjb25zdCBwb29sID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuICAgICAgICBjb25zdCBuZWVkID0gMiArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDIpIC0gbG90Lmxlbmd0aDtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBuZWVkOyBpKyspIHtcbiAgICAgICAgICBjb25zdCBiciA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgICAgICAgICBjb25zdCBpZHggPSBsb3QubGVuZ3RoICsgaTtcbiAgICAgICAgICBjb25zdCBsb2MgPSB7IHg6IHRyLmxvY2F0aW9uLnggKyAoaWR4IC0gMSkgKiAyICsgMS41LCB5OiB0ci5sb2NhdGlvbi55LCB6OiB0ci5sb2NhdGlvbi56ICsgMiB9O1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCBoID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIGxvYyk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBoLnRyaWdnZXJFdmVudChcImhzOnNwYXduX2FkdWx0XCIpO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgUy5hc3NpZ25UcmFpdChoKTtcbiAgICAgICAgICAgIFMuc2V0TnVtKGgsIFMuSy50cnVzdCwgMSArIE1hdGgucm91bmQoTWF0aC5yYW5kb20oKSAqIDIwKSAvIDEwKTtcbiAgICAgICAgICAgIEFJLnNldE1vb2QoaCwgXCJjYWxtXCIpO1xuICAgICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRyYWRlciwgdHIuaWQpO1xuICAgICAgICAgICAgaC5hZGRUYWcoXCJoc19sZWFkXCIpO1xuICAgICAgICAgICAgbG90LnB1c2goaCk7XG4gICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgbG9nRXJyb3IoXCJ0cmFkZXJMb3RcIiwgZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBUaGUgbG90IGZvbGxvd3MgdGhlIHRyYWRlciBvbiBhIHZpcnR1YWwgbGVhZDogYmVoaW5kIGFuZCB0byB0aGUgc2lkZXMuXG4gICAgICBsZXQgcm90ID0gMDtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJvdCA9ICh0ci5nZXRSb3RhdGlvbigpLnkgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByb3QgPSAwO1xuICAgICAgfVxuICAgICAgY29uc3QgZnggPSAtTWF0aC5zaW4ocm90KTtcbiAgICAgIGNvbnN0IGZ6ID0gTWF0aC5jb3Mocm90KTtcbiAgICAgIGNvbnN0IHJ4ID0gLWZ6O1xuICAgICAgY29uc3QgcnogPSBmeDtcbiAgICAgIGxldCBpID0gMDtcbiAgICAgIGZvciAoY29uc3QgaCBvZiBsb3QpIHtcbiAgICAgICAgaSsrO1xuICAgICAgICBjb25zdCBzaWRlID0gaSAlIDIgPT09IDAgPyAxIDogLTE7XG4gICAgICAgIGNvbnN0IGJhY2sgPSAxLjcgKyAoaSA+IDIgPyAxLjMgOiAwKTtcbiAgICAgICAgY29uc3QgdHggPSB0ci5sb2NhdGlvbi54IC0gZnggKiBiYWNrICsgcnggKiBzaWRlICogMS4zNTtcbiAgICAgICAgY29uc3QgdHogPSB0ci5sb2NhdGlvbi56IC0gZnogKiBiYWNrICsgcnogKiBzaWRlICogMS4zNTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBkeCA9IHR4IC0gaC5sb2NhdGlvbi54O1xuICAgICAgICAgIGNvbnN0IGR6ID0gdHogLSBoLmxvY2F0aW9uLno7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguc3FydChkeCAqIGR4ICsgZHogKiBkeik7XG4gICAgICAgICAgaWYgKGQgPiAwLjcpIHtcbiAgICAgICAgICAgIGNvbnN0IHMgPSBNYXRoLm1pbigwLjI0LCBkKTtcbiAgICAgICAgICAgIGgudGVsZXBvcnQoeyB4OiBoLmxvY2F0aW9uLnggKyAoZHggLyBkKSAqIHMsIHk6IGgubG9jYXRpb24ueSwgejogaC5sb2NhdGlvbi56ICsgKGR6IC8gZCkgKiBzIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgLy8gRnJlZSBsb3QgaG9yc2VzIHdob3NlIHRyYWRlciBpcyBnb25lLlxuICAgIGxldCBsZWFkczogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgbGVhZHMgPSBkaW0uZ2V0RW50aXRpZXMoeyB0YWdzOiBbXCJoc19sZWFkXCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgbGVhZHMgPSBbXTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBoIG9mIGxlYWRzKSB7XG4gICAgICBjb25zdCB0aWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksudHJhZGVyKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBsZXQgdHI6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIHRyID0gdGlkID8gd29ybGQuZ2V0RW50aXR5KHRpZCkgOiB1bmRlZmluZWQ7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgdHIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAoIXRyIHx8ICF0ci5kaW1lbnNpb24gfHwgdHIuZGltZW5zaW9uLmlkICE9PSBkaW0uaWQpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLnJlbW92ZVRhZyhcImhzX2xlYWRcIik7XG4gICAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRyYWRlciwgdW5kZWZpbmVkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJ5U3Bhd25IZXJkKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjEyKSBjb250aW51ZTtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBleGlzdGluZyA9IG5lYXJieUhvcnNlcyhkaW0sIHAubG9jYXRpb24sIDQ4KS5maWx0ZXIoKGgpID0+ICFTLmlzVGFtZWQoaCkpO1xuICAgIGlmIChleGlzdGluZy5sZW5ndGggPj0gMTApIGNvbnRpbnVlO1xuICAgIGNvbnN0IHBvb2wgPSBCUkVFRFMuZmlsdGVyKChiKSA9PiAhYi5teXRoaWNhbCk7XG4gICAgY29uc3QgYnIgPSBwb29sW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZGlzdCA9IDIwICsgTWF0aC5yYW5kb20oKSAqIDEyO1xuICAgIGNvbnN0IHggPSBwLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHogPSBwLmxvY2F0aW9uLnogKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0O1xuICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHAubG9jYXRpb24ueSArIDIsIHopO1xuICAgIGNvbnN0IGNvdW50ID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDMpO1xuICAgIGxldCBsZWFkZXJJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eShgaHM6JHtici5pZH1gLCB7IHg6IHggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1LCB5LCB6OiB6ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNSB9KTtcbiAgICAgICAgUy5hc3NpZ25UcmFpdChlKTtcbiAgICAgICAgaWYgKGkgPT09IDApIHtcbiAgICAgICAgICBsZWFkZXJJZCA9IGUuaWQ7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGUubmFtZVRhZyA9IFwiXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXCI7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAobGVhZGVySWQpIHtcbiAgICAgICAgICBlLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgbGVhZGVySWQpO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBlLmFkZFRhZyhcImhzX2hlcmRcIik7XG4gICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzcGF3bkhlcmRcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuICAgIC8vIEEgZm9hbCBzdGF5cyBjbG9zZSB0byBpdHMgbW90aGVyIGluIHRoZSBoZXJkLlxuICAgIGlmIChsZWFkZXJJZCAmJiBNYXRoLnJhbmRvbSgpIDwgMC42KSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBmb2FsID0gZGltLnNwYXduRW50aXR5KGBoczoke2JyLmlkfWAsIHsgeCwgeSwgeiB9KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBmb2FsLnRyaWdnZXJFdmVudChcIm1pbmVjcmFmdDplbnRpdHlfYm9yblwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgbGVhZGVySWQpO1xuICAgICAgICBmb2FsLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgbGVhZGVySWQpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGZvYWwuYWRkVGFnKFwiaHNfaGVyZFwiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgbG9nRXJyb3IoXCJzcGF3bkZvYWxcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkh1cnQoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBoID0gZXYuaHVydEVudGl0eTtcbiAgaWYgKCFTLmlzSG9yc2VFbnRpdHkoaCkpIHJldHVybjtcbiAgUy5hc3NpZ25UcmFpdChoKTtcbiAgY29uc3QgZG1nID0gZXYuZGFtYWdlU291cmNlO1xuICBjb25zdCBhdHRhY2tlciA9IGRtZz8uZGFtYWdpbmdFbnRpdHk7XG4gIC8vIFNoeSBob3JzZXMgYm9sdCBhd2F5IGZyb20gd2hvZXZlciBodXJ0IHRoZW0uXG4gIGlmIChhdHRhY2tlciAmJiBTLnRyYWl0T2YoaCkuaWQgPT09IFwic2h5XCIgJiYgIVMuaXNUYW1lZChoKSAmJiAhaC5oYXNUYWcoXCJoc19kb3duZWRcIikgJiYgTWF0aC5yYW5kb20oKSA8IDAuNykge1xuICAgIHBhbmljKGgsIGF0dGFja2VyLmxvY2F0aW9uKTtcbiAgfVxuICBpZiAoYXR0YWNrZXIgJiYgYXR0YWNrZXIudHlwZUlkID09PSBcIm1pbmVjcmFmdDpwbGF5ZXJcIikge1xuICAgIEFJLnJlY29yZEhpdChoLCBhdHRhY2tlci5pZCk7XG4gIH1cbiAgY29uc3QgY2F1c2UgPSBTdHJpbmcoZG1nPy5jYXVzZSA/PyBcIlwiKS50b0xvd2VyQ2FzZSgpO1xuICBpZiAoY2F1c2UgPT09IFwiZmFsbFwiIHx8IGNhdXNlID09PSBcImZhbGxkYW1hZ2VcIiB8fCBjYXVzZSA9PT0gXCJmYWxsX2RhbWFnZVwiKSB7XG4gICAgUy5zZXROdW0oaCwgUy5LLmZlbGxBdCwgRGF0ZS5ub3coKSk7XG4gIH1cbiAgaWYgKGF0dGFja2VyICYmIGF0dGFja2VyLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6cGxheWVyXCIgJiYgUy5pc1RhbWVkKGgpKSB7XG4gICAgY29uc3QgY3VyID0gUy5ib25kT2YoaCk7XG4gICAgUy5zZXROdW0oaCwgUy5LLnRydXN0LCBNYXRoLm1heCgwLCBjdXIgLSAwLjUpKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcCA9IGF0dGFja2VyIGFzIGFueTtcbiAgICAgIGlmIChwLm9uU2NyZWVuRGlzcGxheSAmJiBNYXRoLmZsb29yKGN1cikgPiBNYXRoLmZsb29yKFMuYm9uZE9mKGgpKSkge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzRFx1REM5NCBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDM3XHUwNDM4XHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDOiAke1MuYm9uZFN0YXJzKFMuYm9uZExldmVsKGgpKX1gKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gb25EaWUoZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBkZWFkID0gZXYuZGVhZEVudGl0eTtcbiAgaWYgKCFTLmlzSG9yc2VFbnRpdHkoZGVhZCkpIHJldHVybjtcbiAgaWYgKGRlYWQuaGFzVGFnKFwiaHNfZG93bmVkXCIpKSByZXR1cm47XG4gIGlmIChTLmlzQmFieShkZWFkKSkgcmV0dXJuO1xuICBpZiAoIVMuaXNUYW1lZChkZWFkKSkgcmV0dXJuO1xuICBjb25zdCBzcmMgPSBldi5kYW1hZ2VTb3VyY2U7XG4gIGNvbnN0IGtpbGxlciA9IHNyYz8uZGFtYWdpbmdFbnRpdHk7XG4gIGNvbnN0IGJ5Wm9tYmllID0gISFraWxsZXIgJiYgUy5aT01CSUVfVFlQRVMuaW5jbHVkZXMoa2lsbGVyLnR5cGVJZCk7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9jID0gZGVhZC5sb2NhdGlvbjtcbiAgICBjb25zdCBkaW0gPSBkZWFkLmRpbWVuc2lvbjtcbiAgICBjb25zdCByZXBsID0gZGltLnNwYXduRW50aXR5KGRlYWQudHlwZUlkLCBsb2MpO1xuICAgIHRyeSB7XG4gICAgICByZXBsLnRyaWdnZXJFdmVudChcImhzOnNwYXduX3RhbWVfYWR1bHRcIik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgUy5tYXJrVGFtZWQocmVwbCk7XG4gICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnRhbWVkLCB0cnVlKTtcbiAgICBjb25zdCBrZXlzID0gW1MuSy50cnVzdCwgUy5LLnRyYWl0LCBTLksucGFyZW50cywgUy5LLnNob2UsIFMuSy5zaG9lRHVyYSwgUy5LLm9yaWcsIFMuSy5tb2RlXTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBrZXlzKSB7XG4gICAgICBjb25zdCB2ID0gZGVhZC5nZXREeW5hbWljUHJvcGVydHkoa2V5KTtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICByZXBsLnNldER5bmFtaWNQcm9wZXJ0eShrZXksIHYgYXMgYW55KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGRlYWQubmFtZVRhZykgcmVwbC5uYW1lVGFnID0gZGVhZC5uYW1lVGFnO1xuICAgIGlmIChieVpvbWJpZSkge1xuICAgICAgcmVwbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLmluZmVjdGVkLCB0cnVlKTtcbiAgICAgIGlmICghcmVwbC5nZXREeW5hbWljUHJvcGVydHkoUy5LLm9yaWcpKSB7XG4gICAgICAgIHJlcGwuc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5vcmlnLCBkZWFkLnR5cGVJZCk7XG4gICAgICB9XG4gICAgfVxuICAgIFMuc2V0TnVtKHJlcGwsIFMuSy5kb3duZWQsIERhdGUubm93KCkgKyA2MDAwMCk7XG4gICAgcmVwbC5hZGRUYWcoXCJoc19kb3duZWRcIik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhwOiBhbnkgPSByZXBsLmdldENvbXBvbmVudChcIm1pbmVjcmFmdDpoZWFsdGhcIik7XG4gICAgICBpZiAoaHApIGhwLnNldEN1cnJlbnRWYWx1ZSgxKTtcbiAgICAgIHJlcGwuYWRkRWZmZWN0KFwic2xvd25lc3NcIiwgMjAwLCB7IGFtcGxpZmllcjogMTAsIHNob3dQYXJ0aWNsZXM6IGZhbHNlIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIGRpbS5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogbG9jLngsIHk6IGxvYy55ICsgMS4yLCB6OiBsb2MueiB9KTtcbiAgICBkaW0ucGxheVNvdW5kKFwibW9iLmhvcnNlLmRlYXRoXCIsIGxvYyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG5cbmZ1bmN0aW9uIHRpY2tGb2xsb3coKTogdm9pZCB7XG4gIGZvciAoY29uc3QgZGltTmFtZSBvZiBbXCJvdmVyd29ybGRcIiwgXCJuZXRoZXJcIiwgXCJ0aGVfZW5kXCJdKSB7XG4gICAgY29uc3QgZGltID0gd29ybGQuZ2V0RGltZW5zaW9uKGRpbU5hbWUpO1xuICAgIGxldCBsaXN0OiBhbnlbXSA9IFtdO1xuICAgIHRyeSB7XG4gICAgICBsaXN0ID0gZGltLmdldEVudGl0aWVzKHsgdGFnczogW1wiaHNfZm9sbG93XCJdIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaCBvZiBsaXN0KSB7XG4gICAgICBpZiAoaC5oYXNUYWcoXCJoc19kb3duZWRcIikgfHwgUy5pc0JhYnkoaCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbW9kZSA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAobW9kZSAhPT0gXCJmb2xsb3dcIiB8fCAhUy5pc1RhbWVkKGgpKSB7XG4gICAgICAgIGgucmVtb3ZlVGFnKFwiaHNfZm9sbG93XCIpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChTLmlzUmlkZGVuKGgpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG93bmVySWQgPSBoLmdldER5bmFtaWNQcm9wZXJ0eShTLksub3duZXIpIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmICghb3duZXJJZCkgY29udGludWU7XG4gICAgICBsZXQgb3duZXI6IGFueTtcbiAgICAgIHRyeSB7XG4gICAgICAgIG93bmVyID0gd29ybGQuZ2V0RW50aXR5KG93bmVySWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIG93bmVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgaWYgKCFvd25lciB8fCBvd25lci5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkgY29udGludWU7XG4gICAgICBjb25zdCBkeCA9IG93bmVyLmxvY2F0aW9uLnggLSBoLmxvY2F0aW9uLng7XG4gICAgICBjb25zdCBkeiA9IG93bmVyLmxvY2F0aW9uLnogLSBoLmxvY2F0aW9uLno7XG4gICAgICBjb25zdCBkID0gTWF0aC5zcXJ0KGR4ICogZHggKyBkeiAqIGR6KTtcbiAgICAgIGlmIChkID4gNSAmJiBkIDwgNDApIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBoLnRlbGVwb3J0KHsgeDogaC5sb2NhdGlvbi54ICsgKGR4IC8gZCkgKiAwLjcsIHk6IG93bmVyLmxvY2F0aW9uLnkgPiBoLmxvY2F0aW9uLnkgKyAxLjIgPyBvd25lci5sb2NhdGlvbi55IDogaC5sb2NhdGlvbi55LCB6OiBoLmxvY2F0aW9uLnogKyAoZHogLyBkKSAqIDAuNyB9KTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdGlja1Nob2VzKCk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHAgb2Ygd29ybGQuZ2V0QWxsUGxheWVycygpKSB7XG4gICAgY29uc3QgaCA9IG1vdW50T2YocCk7XG4gICAgaWYgKCFoIHx8ICFTLmlzSG9yc2VFbnRpdHkoaCkpIGNvbnRpbnVlO1xuICAgIGNvbnN0IHNob2VJZCA9IGguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKCFzaG9lSWQgfHwgIVMuU0hPRVNbc2hvZUlkXSkgY29udGludWU7XG4gICAgaWYgKFMuc3BlZWRIb3Jpem9udGFsKGgpID4gMC4xNSkge1xuICAgICAgbGV0IGR1cmEgPSBTLmdldE51bShoLCBTLksuc2hvZUR1cmEsIFMuU0hPRVNbc2hvZUlkXS5kdXJhYmlsaXR5KTtcbiAgICAgIGR1cmEgLT0gMTtcbiAgICAgIGlmIChkdXJhIDw9IDApIHtcbiAgICAgICAgaC5zZXREeW5hbWljUHJvcGVydHkoUy5LLnNob2UsIHVuZGVmaW5lZCk7XG4gICAgICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5zaG9lRHVyYSwgdW5kZWZpbmVkKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdUREMjggXHUwNDFGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwIFx1MDQzOFx1MDQzN1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzOFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0QyBcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDNFXHUwNDNDXHUwNDMwXHUwNDNCXHUwNDMwXHUwNDQxXHUwNDRDIVwiKTtcbiAgICAgICAgICBwLnBsYXlTb3VuZChcInJhbmRvbS5icmVha1wiKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIFMuc2V0TnVtKGgsIFMuSy5zaG9lRHVyYSwgZHVyYSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGFydFN5c3RlbXMoKTogdm9pZCB7XG4gIGluaXRXZWF0aGVyKCk7XG4gIGluaXRDaGF0Q2FsbCgpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tSaWRlcnNcIiwgdGlja1JpZGVycyksIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHNhZmVUaWNrKFwidGlja0xhc3NvXCIsIHRpY2tMYXNzbyk7XG4gICAgc2FmZVRpY2soXCJ0aWNrRG93bmVkXCIsIHRpY2tEb3duZWQpO1xuICAgIHNhZmVUaWNrKFwidGlja0ZvbGxvd1wiLCB0aWNrRm9sbG93KTtcbiAgICBzYWZlVGljayhcInRpY2tTaG9lc1wiLCB0aWNrU2hvZXMpO1xuICB9LCAxMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0ZsaWdodFwiLCB0aWNrRmxpZ2h0KSwgMik7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0NhcnRzXCIsIHRpY2tDYXJ0cyksIDIpO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tGb2FsRmxpZ2h0XCIsIHRpY2tGb2FsRmxpZ2h0KSwgNSk7XG5cbiAgLy8gdjEuODogdGhlIGJyYWluIHJ1bnMgZXZlcnkgMTAgdGlja3Mgd2l0aCBpdHMgb3duIExPRCBhbmQgaHlzdGVyZXNpcy5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja0JlaGF2aW9yXCIsIHRpY2tCZWhhdmlvciksIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrSGVyZFwiLCB0aWNrSGVyZCksIDYwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrVHJhZGVyc1wiLCB0aWNrVHJhZGVycyksIDEwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4gc2FmZVRpY2soXCJ0aWNrWm9tYmllc1wiLCB0aWNrWm9tYmllcyksIDIwKTtcblxuICBzeXN0ZW0ucnVuSW50ZXJ2YWwoKCkgPT4ge1xuICAgIHNhZmVUaWNrKFwidGlja0NhcmVcIiwgdGlja0NhcmUpO1xuICAgIHNhZmVUaWNrKFwidHJ5U3Bhd25IZXJkXCIsIHRyeVNwYXduSGVyZCk7XG4gIH0sIDEwMCk7XG5cbiAgc3lzdGVtLnJ1bkludGVydmFsKCgpID0+IHNhZmVUaWNrKFwidGlja1F1ZXN0c1wiLCB0aWNrUXVlc3RzKSwgMjApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tDcm9wc1wiLCB0aWNrQ3JvcHMpLCAxMDApO1xuXG4gIHN5c3RlbS5ydW5JbnRlcnZhbCgoKSA9PiBzYWZlVGljayhcInRpY2tTdHJ1Y3R1cmVzXCIsIHRpY2tTdHJ1Y3R1cmVzKSwgMjAwKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNob3dCb25kQ2hhbmdlKHA6IGFueSwgaDogYW55LCBvbGRMZXZlbDogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGx2bCA9IFMuYm9uZExldmVsKGgpO1xuICBpZiAobHZsICE9PSBvbGRMZXZlbCkge1xuICAgIGNvbnN0IHR4dCA9IGx2bCA+IG9sZExldmVsID8gYFx1RDgzRFx1REM5NiBcdTA0MTRcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDNFOiAke1MuYm9uZFN0YXJzKGx2bCl9YCA6IGBcdUQ4M0RcdURDOTQgXHUwNDE0XHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM1IFx1MDQ0M1x1MDQzRlx1MDQzMFx1MDQzQlx1MDQzRTogJHtTLmJvbmRTdGFycyhsdmwpfWA7XG4gICAgdHJ5IHtcbiAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcih0eHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCB7IE1ZVEhJQ0FMX0JSRUVEUyB9O1xuIiwgImltcG9ydCB7IHdvcmxkLCBJdGVtU3RhY2sgfSBmcm9tIFwiQG1pbmVjcmFmdC9zZXJ2ZXJcIjtcbmltcG9ydCAqIGFzIFMgZnJvbSBcIi4vc3RhdGVcIjtcbmltcG9ydCB7IEJSRUVEUyB9IGZyb20gXCIuL2JyZWVkc1wiO1xuXG5jb25zdCBTVFJVQ1RfQ0QgPSBcImhzOnN0cnVjdF9jZFwiO1xuY29uc3QgTk9STUFMID0gQlJFRURTLmZpbHRlcigoYikgPT4gIWIubXl0aGljYWwpO1xuXG5mdW5jdGlvbiBwdXQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIHR5cGU6IHN0cmluZyk6IHZvaWQge1xuICB0cnkge1xuICAgIGRpbS5zZXRCbG9ja1R5cGUoeyB4OiBNYXRoLmZsb29yKHgpLCB5OiBNYXRoLmZsb29yKHkpLCB6OiBNYXRoLmZsb29yKHopIH0sIHR5cGUpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBjaHVuayBpcyBub3QgbG9hZGVkXG4gIH1cbn1cblxuZnVuY3Rpb24gdG9wU29saWQoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiBudW1iZXIge1xuICBmb3IgKGxldCBkeSA9IDEwOyBkeSA+PSAtMTI7IGR5LS0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYiA9IGRpbS5nZXRCbG9jayh7IHg6IE1hdGguZmxvb3IoeCksIHk6IE1hdGguZmxvb3IoeSArIGR5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICBpZiAoYi5pc1NvbGlkICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDp3YXRlclwiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpmbG93aW5nX3dhdGVyXCIgJiYgYi50eXBlSWQgIT09IFwibWluZWNyYWZ0OmxlYXZlc1wiICYmIGIudHlwZUlkICE9PSBcIm1pbmVjcmFmdDpvYWtfbGVhdmVzXCIpIHtcbiAgICAgICAgcmV0dXJuIE1hdGguZmxvb3IoeSArIGR5KSArIDE7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIE1hdGguZmxvb3IoeSk7XG59XG5cbmZ1bmN0aW9uIGZpbmRTaXRlKGRpbTogYW55LCBweDogbnVtYmVyLCBweTogbnVtYmVyLCBwejogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0gfCB1bmRlZmluZWQge1xuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgYXR0ZW1wdCA8IDY7IGF0dGVtcHQrKykge1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGRpc3QgPSAyOCArIE1hdGgucmFuZG9tKCkgKiAxNDtcbiAgICBjb25zdCB4ID0gTWF0aC5mbG9vcihweCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QpO1xuICAgIGNvbnN0IHogPSBNYXRoLmZsb29yKHB6ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gICAgY29uc3QgeSA9IHRvcFNvbGlkKGRpbSwgeCwgcHkgKyAzLCB6KTtcbiAgICBsZXQgb2sgPSB0cnVlO1xuICAgIGxldCBzdW0gPSAwO1xuICAgIGxldCBuID0gMDtcbiAgICBmb3IgKGxldCBkeCA9IC00OyBkeCA8PSA0ICYmIG9rOyBkeCArPSAyKSB7XG4gICAgICBmb3IgKGxldCBkeiA9IC00OyBkeiA8PSA0ICYmIG9rOyBkeiArPSAyKSB7XG4gICAgICAgIGNvbnN0IGd5ID0gdG9wU29saWQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHopO1xuICAgICAgICBpZiAoTWF0aC5hYnMoZ3kgLSB5KSA+IDEpIG9rID0gZmFsc2U7XG4gICAgICAgIHN1bSArPSBneTtcbiAgICAgICAgbisrO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIW9rIHx8IG4gPT09IDApIGNvbnRpbnVlO1xuICAgIGNvbnN0IGd5ID0gTWF0aC5mbG9vcihzdW0gLyBuKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZ3JvdW5kID0gZGltLmdldEJsb2NrKHsgeCwgeTogZ3kgLSAxLCB6IH0pO1xuICAgICAgaWYgKCFncm91bmQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdDogc3RyaW5nID0gZ3JvdW5kLnR5cGVJZDtcbiAgICAgIGlmICh0LmluY2x1ZGVzKFwid2F0ZXJcIikgfHwgdC5pbmNsdWRlcyhcImxhdmFcIikgfHwgdC5pbmNsdWRlcyhcImxlYXZlc1wiKSB8fCB0ID09PSBcIm1pbmVjcmFmdDppY2VcIiB8fCB0ID09PSBcIm1pbmVjcmFmdDpwYWNrZWRfaWNlXCIpIGNvbnRpbnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIHJldHVybiB7IHgsIHk6IGd5LCB6IH07XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuZnVuY3Rpb24gY2hlc3QoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGxvb3Q6IFtzdHJpbmcsIG51bWJlcl1bXSk6IHZvaWQge1xuICBwdXQoZGltLCB4LCB5LCB6LCBcIm1pbmVjcmFmdDpjaGVzdFwiKTtcbiAgbGV0IHBsYWNlZCA9IGZhbHNlO1xuICB0cnkge1xuICAgIGNvbnN0IGJsazogYW55ID0gZGltLmdldEJsb2NrKHsgeDogTWF0aC5mbG9vcih4KSwgeTogTWF0aC5mbG9vcih5KSwgejogTWF0aC5mbG9vcih6KSB9KTtcbiAgICBjb25zdCBjb21wID0gYmxrPy5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpID8/IGJsaz8uZ2V0Q29tcG9uZW50KFwiaW52ZW50b3J5XCIpO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IGNvbXA/LmNvbnRhaW5lcjtcbiAgICBpZiAoY29udGFpbmVyKSB7XG4gICAgICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgbG9vdCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnRhaW5lci5hZGRJdGVtKG5ldyBJdGVtU3RhY2soaWQsIG4pKTtcbiAgICAgICAgICBwbGFjZWQgPSB0cnVlO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbiAgaWYgKCFwbGFjZWQpIHtcbiAgICBmb3IgKGNvbnN0IFtpZCwgbl0gb2YgbG9vdCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZGltLnNwYXduSXRlbShuZXcgSXRlbVN0YWNrKGlkLCBuKSwgeyB4OiB4ICsgMC41LCB5OiB5ICsgMS4yLCB6OiB6ICsgMC41IH0pO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBzcGF3bihkaW06IGFueSwgdHlwZUlkOiBzdHJpbmcsIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGJhYnkgPSBmYWxzZSk6IGFueSB7XG4gIHRyeSB7XG4gICAgY29uc3QgZSA9IGRpbS5zcGF3bkVudGl0eSh0eXBlSWQsIHsgeDogeCArIDAuNSwgeSwgejogeiArIDAuNSB9KTtcbiAgICBpZiAoYmFieSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZS50cmlnZ2VyRXZlbnQoXCJtaW5lY3JhZnQ6ZW50aXR5X2Jvcm5cIik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIFMuYXNzaWduVHJhaXQoZSk7XG4gICAgfVxuICAgIHJldHVybiBlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmZ1bmN0aW9uIGJ1aWxkVmlsbGFnZVN0YWJsZShkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBmb3IgKGxldCBkeCA9IDA7IGR4IDw9IDg7IGR4KyspIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNTsgZHorKykgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19wbGFua3NcIik7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykge1xuICAgIGZvciAobGV0IGR5ID0gMTsgZHkgPD0gMzsgZHkrKykgcHV0KGRpbSwgeCArIGR4LCB5ICsgZHksIHogKyA1LCBkeSA9PT0gMyA/IFwibWluZWNyYWZ0Om9ha19sb2dcIiA6IFwibWluZWNyYWZ0Om9ha19wbGFua3NcIik7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA1OyBkeisrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyA0LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19zbGFiXCIpO1xuICB9XG4gIGZvciAoY29uc3QgZHggb2YgWzAsIDQsIDhdKSBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDM7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6LCBkeSA9PT0gMyA/IFwibWluZWNyYWZ0Om9ha19sb2dcIiA6IFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgcHV0KGRpbSwgeCArIDEsIHkgKyAxLCB6ICsgNCwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDcsIHkgKyAxLCB6ICsgNCwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDIsIHkgKyAxLCB6ICsgNCwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgcHV0KGRpbSwgeCArIDYsIHkgKyAxLCB6ICsgNCwgXCJoczp3YXRlcl90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA4LCB5ICsgMSwgeiArIDIsIFwiaHM6c2FkZGxlX3JhY2tcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDEsIFwiaHM6aGl0Y2hpbmdfcG9zdFwiKTtcbiAgY2hlc3QoZGltLCB4ICsgNCwgeSArIDEsIHogKyA0LCBbXG4gICAgW1wiaHM6b2F0c1wiLCA4XSxcbiAgICBbXCJtaW5lY3JhZnQ6c2FkZGxlXCIsIDFdLFxuICAgIFtcIm1pbmVjcmFmdDphcHBsZVwiLCA0XSxcbiAgICBbXCJoczppcm9uX2hvcnNlc2hvZVwiLCAxXSxcbiAgICBbXCJtaW5lY3JhZnQ6bGVhZFwiLCAxXSxcbiAgXSk7XG4gIHNwYXduKGRpbSwgXCJoczpmYXJyaWVyXCIsIHggKyAzLCB5ICsgMSwgeiArIDIpO1xufVxuXG5mdW5jdGlvbiBidWlsZFdpbGRQYWRkb2NrKGRpbTogYW55LCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gMTA7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDEwOyBkeisrKSB7XG4gICAgICBjb25zdCBlZGdlID0gZHggPT09IDAgfHwgZHogPT09IDAgfHwgZHggPT09IDEwIHx8IGR6ID09PSAxMDtcbiAgICAgIGlmICghZWRnZSkgY29udGludWU7XG4gICAgICBpZiAoZHggPj0gNSAmJiBkeCA8PSA2ICYmIGR6ID09PSAwKSB7XG4gICAgICAgIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcImhzOnBhZGRvY2tfZ2F0ZVwiKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuMDgpIGNvbnRpbnVlO1xuICAgICAgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIFwibWluZWNyYWZ0Om9ha19mZW5jZVwiKTtcbiAgICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6b2FrX2ZlbmNlXCIpO1xuICAgIH1cbiAgfVxuICBwdXQoZGltLCB4ICsgMiwgeSwgeiArIDUsIFwiaHM6d2F0ZXJfdHJvdWdoXCIpO1xuICBwdXQoZGltLCB4ICsgOCwgeSwgeiArIDUsIFwiaHM6ZmVlZF90cm91Z2hcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5LCB6IC0gMSwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBjb25zdCBiciA9IE5PUk1BTFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBOT1JNQUwubGVuZ3RoKV07XG4gIGNvbnN0IGhvcnNlczogYW55W10gPSBbXTtcbiAgbGV0IGxlYWRlcklkOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgY29uc3QgaCA9IHNwYXduKGRpbSwgYGhzOiR7YnIuaWR9YCwgeCArIDIgKyBpICogMywgeSArIDEsIHogKyAzICsgKGkgJSAyKSAqIDMpO1xuICAgIGlmIChoICYmIGkgPT09IDApIHtcbiAgICAgIGxlYWRlcklkID0gaC5pZDtcbiAgICAgIHRyeSB7XG4gICAgICAgIGgubmFtZVRhZyA9IFwiXHUwNDEyXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNBXCI7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChoICYmIGxlYWRlcklkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaGVyZExlYWRlciwgbGVhZGVySWQpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBob3JzZXMucHVzaChoKTtcbiAgfVxuICBjb25zdCBmb2FsID0gc3Bhd24oZGltLCBgaHM6JHtici5pZH1gLCB4ICsgNSwgeSArIDEsIHogKyA3LCB0cnVlKTtcbiAgaWYgKGZvYWwgJiYgbGVhZGVySWQpIHtcbiAgICB0cnkge1xuICAgICAgZm9hbC5zZXREeW5hbWljUHJvcGVydHkoUy5LLm1vdGhlciwgbGVhZGVySWQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGJ1aWxkQWJhbmRvbmVkUmFuY2goZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgZm9yIChsZXQgZHogPSAwOyBkeiA8PSA2OyBkeisrKSB7XG4gICAgICBpZiAoKGR4ICsgZHopICUgMiA9PT0gMCkgcHV0KGRpbSwgeCArIGR4LCB5LCB6ICsgZHosIE1hdGgucmFuZG9tKCkgPCAwLjI1ID8gXCJtaW5lY3JhZnQ6Y29hcnNlX2RpcnRcIiA6IFwibWluZWNyYWZ0OnNwcnVjZV9wbGFua3NcIik7XG4gICAgfVxuICB9XG4gIGZvciAobGV0IGR4ID0gMDsgZHggPD0gODsgZHgrKykge1xuICAgIGZvciAobGV0IGR6ID0gMDsgZHogPD0gNjsgZHorKykge1xuICAgICAgaWYgKGR4ICE9PSAwICYmIGR4ICE9PSA4ICYmIGR6ICE9PSAwICYmIGR6ICE9PSA2KSBjb250aW51ZTtcbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC40NSkgY29udGludWU7XG4gICAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0OnNwcnVjZV9mZW5jZVwiKTtcbiAgICB9XG4gIH1cbiAgcHV0KGRpbSwgeCArIDEsIHkgKyAxLCB6ICsgNSwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDcsIHkgKyAxLCB6ICsgNSwgXCJoczpzdGFsbFwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgNSwgXCJoczpzYWRkbGVfcmFja1wiKTtcbiAgcHV0KGRpbSwgeCArIDMsIHkgKyAxLCB6ICsgMiwgXCJoczpmZWVkX3Ryb3VnaFwiKTtcbiAgY2hlc3QoZGltLCB4ICsgNSwgeSArIDEsIHogKyAyLCBbXG4gICAgW1wiaHM6aXJvbl9ob3JzZXNob2VcIiwgMV0sXG4gICAgW1wiaHM6Z29sZF9ob3JzZXNob2VcIiwgMV0sXG4gICAgW1wiaHM6Y29udHJhY3RfYm9va1wiLCAxXSxcbiAgICBbXCJoczpvYXRfc2VlZHNcIiwgM10sXG4gICAgW1wibWluZWNyYWZ0OmJyZWFkXCIsIDJdLFxuICBdKTtcbiAgcHV0KGRpbSwgeCArIDIsIHkgKyAxLCB6ICsgMSwgXCJtaW5lY3JhZnQ6c2hvcnRfZ3Jhc3NcIik7XG4gIHB1dChkaW0sIHggKyA2LCB5ICsgMSwgeiArIDQsIFwibWluZWNyYWZ0OnNob3J0X2dyYXNzXCIpO1xufVxuXG5mdW5jdGlvbiBidWlsZE5vbWFkQ2FtcChkaW06IGFueSwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICAvLyB0d28gd29vbCB0ZW50c1xuICBmb3IgKGxldCBkeCA9IDE7IGR4IDw9IDM7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDE7IGR6IDw9IDQ7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6d2hpdGVfd29vbFwiKTtcbiAgfVxuICBmb3IgKGxldCBkeCA9IDE7IGR4IDw9IDM7IGR4KyspIHB1dChkaW0sIHggKyBkeCwgeSArIDIsIHogKyAxLCBcIm1pbmVjcmFmdDp3aGl0ZV93b29sXCIpO1xuICBmb3IgKGxldCBkeCA9IDE7IGR4IDw9IDM7IGR4KyspIGZvciAobGV0IGR6ID0gMTsgZHogPD0gNDsgZHorKykgaWYgKGR4ID09PSAyKSBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0OnJlZF93b29sXCIpO1xuICBmb3IgKGxldCBkeCA9IDU7IGR4IDw9IDc7IGR4KyspIHtcbiAgICBmb3IgKGxldCBkeiA9IDI7IGR6IDw9IDU7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6eWVsbG93X3dvb2xcIik7XG4gIH1cbiAgZm9yIChsZXQgZHggPSA1OyBkeCA8PSA3OyBkeCsrKSBmb3IgKGxldCBkeiA9IDI7IGR6IDw9IDU7IGR6KyspIGlmIChkeCA9PT0gNikgcHV0KGRpbSwgeCArIGR4LCB5ICsgMiwgeiArIGR6LCBcIm1pbmVjcmFmdDpvcmFuZ2Vfd29vbFwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAxLCB6ICsgMywgXCJtaW5lY3JhZnQ6Y2FtcGZpcmVcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiArIDUsIFwibWluZWNyYWZ0Om9ha19sb2dcIik7XG4gIHB1dChkaW0sIHggKyA0LCB5ICsgMSwgeiwgXCJoczpoaXRjaGluZ19wb3N0XCIpO1xuICBwdXQoZGltLCB4ICsgMiwgeSArIDEsIHogKyA2LCBcImhzOmZlZWRfdHJvdWdoXCIpO1xuICBjaGVzdChkaW0sIHggKyA2LCB5ICsgMSwgeiArIDEsIFtcbiAgICBbXCJoczpvYXRfbWFzaFwiLCAxXSxcbiAgICBbXCJoczpzdWdhcl9jdWJlXCIsIDJdLFxuICAgIFtcImhzOm9hdHNcIiwgNF0sXG4gICAgW1wibWluZWNyYWZ0OmVtZXJhbGRcIiwgMl0sXG4gIF0pO1xuICBzcGF3bihkaW0sIFwiaHM6dHJhZGVyXCIsIHggKyAzLCB5ICsgMSwgeiArIDMpO1xufVxuXG5mdW5jdGlvbiBidWlsZERhd25TYW5jdHVhcnkoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDg7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpxdWFydHpfYmxvY2tcIik7XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1swLCAwXSwgWzgsIDBdLCBbMCwgOF0sIFs4LCA4XV0pIHtcbiAgICBmb3IgKGxldCBkeSA9IDE7IGR5IDw9IDQ7IGR5KyspIHB1dChkaW0sIHggKyBkeCwgeSArIGR5LCB6ICsgZHosIFwibWluZWNyYWZ0OnF1YXJ0el9waWxsYXJcIik7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgNSwgeiArIGR6LCBcIm1pbmVjcmFmdDpnbG93c3RvbmVcIik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR6XSBvZiBbWzQsIDBdLCBbNCwgOF0sIFswLCA0XSwgWzgsIDRdXSkge1xuICAgIHB1dChkaW0sIHggKyBkeCwgeSArIDEsIHogKyBkeiwgXCJtaW5lY3JhZnQ6cXVhcnR6X3BpbGxhclwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAyLCB6ICsgZHosIFwibWluZWNyYWZ0Omdsb3dzdG9uZVwiKTtcbiAgfVxuICBjb25zdCBmbG93ZXJzOiBbbnVtYmVyLCBudW1iZXIsIHN0cmluZ11bXSA9IFtcbiAgICBbMSwgMSwgXCJtaW5lY3JhZnQ6cG9wcHlcIl0sIFs3LCAxLCBcIm1pbmVjcmFmdDpkYW5kZWxpb25cIl0sIFsxLCA3LCBcIm1pbmVjcmFmdDpjb3JuZmxvd2VyXCJdLCBbNywgNywgXCJtaW5lY3JhZnQ6bGlseV9vZl90aGVfdmFsbGV5XCJdLFxuICAgIFs0LCA0LCBcIm1pbmVjcmFmdDpwaW5rX3R1bGlwXCJdLCBbMiwgNCwgXCJtaW5lY3JhZnQ6YXp1cmVfYmx1ZXRcIl0sIFs2LCA0LCBcIm1pbmVjcmFmdDpveGV5ZV9kYWlzeVwiXSxcbiAgXTtcbiAgZm9yIChjb25zdCBbZHgsIGR6LCBmXSBvZiBmbG93ZXJzKSB7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBmKTtcbiAgfVxuICBjb25zdCBiciA9IEJSRUVEUy5maW5kKChiKSA9PiBiLmlkID09PSAoTWF0aC5yYW5kb20oKSA8IDAuNSA/IFwidW5pY29yblwiIDogXCJwZWdhc3VzXCIpKTtcbiAgaWYgKGJyKSB7XG4gICAgY29uc3QgZSA9IHNwYXduKGRpbSwgYGhzOiR7YnIuaWR9YCwgeCArIDQsIHkgKyAxLCB6ICsgNCk7XG4gICAgaWYgKGUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGUubmFtZVRhZyA9IGJyLm5hbWUucnU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGJ1aWxkQXNoQWx0YXIoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChsZXQgZHggPSAwOyBkeCA8PSA4OyBkeCsrKSBmb3IgKGxldCBkeiA9IDA7IGR6IDw9IDg7IGR6KyspIHB1dChkaW0sIHggKyBkeCwgeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpibGFja3N0b25lXCIpO1xuICBmb3IgKGNvbnN0IFtkeCwgZHpdIG9mIFtbMCwgMF0sIFs4LCAwXSwgWzAsIDhdLCBbOCwgOF1dKSB7XG4gICAgZm9yIChsZXQgZHkgPSAxOyBkeSA8PSAzOyBkeSsrKSBwdXQoZGltLCB4ICsgZHgsIHkgKyBkeSwgeiArIGR6LCBcIm1pbmVjcmFmdDpwb2xpc2hlZF9iYXNhbHRcIik7XG4gICAgcHV0KGRpbSwgeCArIGR4LCB5ICsgNCwgeiArIGR6LCBcIm1pbmVjcmFmdDpzaHJvb21saWdodFwiKTtcbiAgICBwdXQoZGltLCB4ICsgZHgsIHkgKyAxLCB6ICsgZHosIFwibWluZWNyYWZ0Om1hZ21hXCIpO1xuICB9XG4gIGZvciAoY29uc3QgW2R4LCBkel0gb2YgW1s0LCA0XSwgWzMsIDRdLCBbNSwgNF0sIFs0LCAzXSwgWzQsIDVdXSkgcHV0KGRpbSwgeCArIGR4LCB5ICsgMSwgeiArIGR6LCBcIm1pbmVjcmFmdDpnaWxkZWRfYmxhY2tzdG9uZVwiKTtcbiAgcHV0KGRpbSwgeCArIDQsIHkgKyAyLCB6ICsgNCwgXCJtaW5lY3JhZnQ6c2hyb29tbGlnaHRcIik7XG4gIGNvbnN0IGJyID0gQlJFRURTLmZpbmQoKGIpID0+IGIuaWQgPT09IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gXCJpbmZlcm5hbFwiIDogXCJwaGFudG9tX3N0ZWVkXCIpKTtcbiAgaWYgKGJyKSB7XG4gICAgY29uc3QgZSA9IHNwYXduKGRpbSwgYGhzOiR7YnIuaWR9YCwgeCArIDQsIHkgKyAxLCB6ICsgMik7XG4gICAgaWYgKGUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGUubmFtZVRhZyA9IGJyLm5hbWUucnU7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gaWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG4gIGNoZXN0KGRpbSwgeCArIDEsIHkgKyAxLCB6ICsgNywgW1tcIm1pbmVjcmFmdDpnb2xkZW5fYXBwbGVcIiwgMV0sIFtcIm1pbmVjcmFmdDpnb2xkZW5fY2Fycm90XCIsIDJdXSk7XG59XG5cbmNvbnN0IEJVSUxERVJTOiB7IG5hbWU6IHN0cmluZzsgd2VpZ2h0OiBudW1iZXI7IGJ1aWxkOiAoZGltOiBhbnksIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpID0+IHZvaWQgfVtdID0gW1xuICB7IG5hbWU6IFwiXHUwNDE0XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDNEXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0RVx1MDQ0OFx1MDQzRFx1MDQ0RlwiLCB3ZWlnaHQ6IDI0LCBidWlsZDogYnVpbGRWaWxsYWdlU3RhYmxlIH0sXG4gIHsgbmFtZTogXCJcdTA0MTRcdTA0MzhcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDNFXHUwNDNEXCIsIHdlaWdodDogMjQsIGJ1aWxkOiBidWlsZFdpbGRQYWRkb2NrIH0sXG4gIHsgbmFtZTogXCJcdTA0MTdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0NDhcdTA0MzVcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDQ3XHUwNDNFXCIsIHdlaWdodDogMjAsIGJ1aWxkOiBidWlsZEFiYW5kb25lZFJhbmNoIH0sXG4gIHsgbmFtZTogXCJcdTA0MUFcdTA0M0VcdTA0NDdcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDMwXHUwNDMzXHUwNDM1XHUwNDQwXHUwNDRDXCIsIHdlaWdodDogMTQsIGJ1aWxkOiBidWlsZE5vbWFkQ2FtcCB9LFxuICB7IG5hbWU6IFwiXHUwNDIxXHUwNDMyXHUwNDRGXHUwNDQyXHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQ5XHUwNDM1IFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMFwiLCB3ZWlnaHQ6IDksIGJ1aWxkOiBidWlsZERhd25TYW5jdHVhcnkgfSxcbiAgeyBuYW1lOiBcIlx1MDQxMFx1MDQzQlx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0M0ZcdTA0MzVcdTA0M0ZcdTA0M0JcdTA0MzBcIiwgd2VpZ2h0OiA5LCBidWlsZDogYnVpbGRBc2hBbHRhciB9LFxuXTtcblxuZnVuY3Rpb24gcGlja0J1aWxkZXIoKTogKHR5cGVvZiBCVUlMREVSUylbbnVtYmVyXSB7XG4gIGNvbnN0IHRvdGFsID0gQlVJTERFUlMucmVkdWNlKChzLCBiKSA9PiBzICsgYi53ZWlnaHQsIDApO1xuICBsZXQgciA9IE1hdGgucmFuZG9tKCkgKiB0b3RhbDtcbiAgZm9yIChjb25zdCBiIG9mIEJVSUxERVJTKSB7XG4gICAgciAtPSBiLndlaWdodDtcbiAgICBpZiAociA8PSAwKSByZXR1cm4gYjtcbiAgfVxuICByZXR1cm4gQlVJTERFUlNbMF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0aWNrU3RydWN0dXJlcygpOiB2b2lkIHtcbiAgY29uc3QgcGxheWVycyA9IHdvcmxkLmdldEFsbFBsYXllcnMoKTtcbiAgaWYgKHBsYXllcnMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgLy8gV2FuZGVyaW5nIHRyYWRlciBzaG93cyB1cCBub3cgYW5kIHRoZW4gbmVhciBhIHBsYXllci5cbiAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjI1KSB7XG4gICAgY29uc3QgcCA9IHBsYXllcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcGxheWVycy5sZW5ndGgpXTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGltID0gcC5kaW1lbnNpb247XG4gICAgICBjb25zdCBuZWFyID0gZGltLmdldEVudGl0aWVzKHsgbG9jYXRpb246IHAubG9jYXRpb24sIG1heERpc3RhbmNlOiA4MCwgdHlwZTogXCJoczp0cmFkZXJcIiB9KTtcbiAgICAgIGlmIChuZWFyLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgICAgY29uc3QgZGlzdCA9IDI0ICsgTWF0aC5yYW5kb20oKSAqIDEwO1xuICAgICAgICBjb25zdCB4ID0gTWF0aC5mbG9vcihwLmxvY2F0aW9uLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0KTtcbiAgICAgICAgY29uc3QgeiA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi56ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCk7XG4gICAgICAgIGNvbnN0IHkgPSB0b3BTb2xpZChkaW0sIHgsIHAubG9jYXRpb24ueSArIDMsIHopO1xuICAgICAgICBzcGF3bihkaW0sIFwiaHM6dHJhZGVyXCIsIHgsIHksIHopO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihcIlx1RDgzRVx1RERGMyBcdTA0MURcdTA0MzVcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NTFcdTA0M0FcdTA0NDMgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzQuXCIpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmVcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG5cbiAgbGV0IGxhc3QgPSAwO1xuICB0cnkge1xuICAgIGxhc3QgPSAod29ybGQuZ2V0RHluYW1pY1Byb3BlcnR5KFNUUlVDVF9DRCkgYXMgbnVtYmVyIHwgdW5kZWZpbmVkKSA/PyAwO1xuICB9IGNhdGNoIHtcbiAgICBsYXN0ID0gMDtcbiAgfVxuICBpZiAoRGF0ZS5ub3coKSAtIGxhc3QgPCAxNTAwMDApIHJldHVybjtcbiAgaWYgKE1hdGgucmFuZG9tKCkgPiAwLjYpIHJldHVybjtcblxuICBjb25zdCBwID0gcGxheWVyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwbGF5ZXJzLmxlbmd0aCldO1xuICBsZXQgZGltOiBhbnk7XG4gIHRyeSB7XG4gICAgZGltID0gcC5kaW1lbnNpb247XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoZGltLmlkICE9PSBcIm1pbmVjcmFmdDpvdmVyd29ybGRcIikgcmV0dXJuO1xuICBjb25zdCBzaXRlID0gZmluZFNpdGUoZGltLCBwLmxvY2F0aW9uLngsIHAubG9jYXRpb24ueSwgcC5sb2NhdGlvbi56KTtcbiAgaWYgKCFzaXRlKSByZXR1cm47XG4gIGNvbnN0IGJ1aWxkZXIgPSBwaWNrQnVpbGRlcigpO1xuICB0cnkge1xuICAgIGJ1aWxkZXIuYnVpbGQoZGltLCBzaXRlLngsIHNpdGUueSwgc2l0ZS56KTtcbiAgICB3b3JsZC5zZXREeW5hbWljUHJvcGVydHkoU1RSVUNUX0NELCBEYXRlLm5vdygpKTtcbiAgICBmb3IgKGNvbnN0IHBsIG9mIHBsYXllcnMpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChwbC5kaW1lbnNpb24uaWQgIT09IGRpbS5pZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGR4ID0gcGwubG9jYXRpb24ueCAtIHNpdGUueDtcbiAgICAgICAgY29uc3QgZHogPSBwbC5sb2NhdGlvbi56IC0gc2l0ZS56O1xuICAgICAgICBpZiAoZHggKiBkeCArIGR6ICogZHogPCAxMTAgKiAxMTApIHtcbiAgICAgICAgICBwbC5zZW5kTWVzc2FnZShgXHUwMEE3NltcdTA0MjJcdTA0MzBcdTA0MzFcdTA0NDNcdTA0M0RcdTA0NEIgXHUwNDM4IFx1MDQyMVx1MDQ1MVx1MDQzNFx1MDQzQlx1MDQzMF0gXHUwMEE3clx1MDQxRFx1MDQzNVx1MDQzNFx1MDQzMFx1MDQzQlx1MDQzNVx1MDQzQVx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0NEZcdTA0MzJcdTA0MzhcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDNFOiBcdTAwQTdlJHtidWlsZGVyLm5hbWV9IFx1MDBBN3IoJHtzaXRlLnh9LCAke3NpdGUueX0sICR7c2l0ZS56fSkuYCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBpZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZVxuICB9XG59XG4iLCAiaW1wb3J0IHsgd29ybGQsIEl0ZW1TdGFjaywgQmxvY2tQZXJtdXRhdGlvbiB9IGZyb20gXCJAbWluZWNyYWZ0L3NlcnZlclwiO1xuaW1wb3J0ICogYXMgUyBmcm9tIFwiLi9zdGF0ZVwiO1xuaW1wb3J0IHsgYWRkQ29tbWFuZCB9IGZyb20gXCIuL2FpXCI7XG5pbXBvcnQgeyBvbkJlbGxSaW5nIH0gZnJvbSBcIi4vYmVoYXZpb3JcIjtcblxuY29uc3QgQ1JPUFM6IFJlY29yZDxzdHJpbmcsIHsgc3RhZ2VzOiBudW1iZXIgfT4gPSB7XG4gIFwiaHM6b2F0X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbiAgXCJoczpjbG92ZXJfcGxhbnRcIjogeyBzdGFnZXM6IDMgfSxcbiAgXCJoczpzd2VldF9jYXJyb3RfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxuICBcImhzOnJ5ZV9jcm9wXCI6IHsgc3RhZ2VzOiA0IH0sXG4gIFwiaHM6YmFybGV5X2Nyb3BcIjogeyBzdGFnZXM6IDQgfSxcbiAgXCJoczpzdW5mbG93ZXJfY3JvcFwiOiB7IHN0YWdlczogNCB9LFxufTtcblxuLy8gQ3JvcHMgZ3JvdyBzdGFnZSBieSBzdGFnZS4gVGhlIHN0YWdlIGlzIHN0b3JlZCBpbiB0aGUgYmxvY2sgc3RhdGUgaHM6Z3Jvd3RoLlxuLy8gdjEuNjogdGhlIGFyZWEgaXMgc2Nhbm5lZCBpbiA0IHNsaWNlcyAob25lIHNsaWNlIHBlciBjYWxsKSwgc28gZWFjaCB0aWNrXG4vLyBjaGVja3MgYWJvdXQgNHggZmV3ZXIgYmxvY2tzIHdoaWxlIHRoZSB3aG9sZSBmaWVsZCBzdGlsbCBncm93cy5cbmxldCBjcm9wU2xpY2UgPSAwO1xuZXhwb3J0IGZ1bmN0aW9uIHRpY2tDcm9wcygpOiB2b2lkIHtcbiAgY29uc3Qgc2xpY2UgPSBjcm9wU2xpY2U7XG4gIGNyb3BTbGljZSA9IChjcm9wU2xpY2UgKyAxKSAlIDQ7XG4gIGZvciAoY29uc3QgcCBvZiB3b3JsZC5nZXRBbGxQbGF5ZXJzKCkpIHtcbiAgICBjb25zdCBkaW0gPSBwLmRpbWVuc2lvbjtcbiAgICBjb25zdCBieCA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi54KTtcbiAgICBjb25zdCBieSA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi55KTtcbiAgICBjb25zdCBieiA9IE1hdGguZmxvb3IocC5sb2NhdGlvbi56KTtcbiAgICBmb3IgKGxldCBkeCA9IC04OyBkeCA8PSA4OyBkeCsrKSB7XG4gICAgICBpZiAoKChkeCArIDgpICYgMykgIT09IHNsaWNlKSBjb250aW51ZTtcbiAgICAgIGZvciAobGV0IGR6ID0gLTg7IGR6IDw9IDg7IGR6KyspIHtcbiAgICAgICAgZm9yIChsZXQgZHkgPSAtMTsgZHkgPD0gMjsgZHkrKykge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCBiID0gZGltLmdldEJsb2NrKHsgeDogYnggKyBkeCwgeTogYnkgKyBkeSwgejogYnogKyBkeiB9KTtcbiAgICAgICAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCBpbmZvID0gQ1JPUFNbYi50eXBlSWRdO1xuICAgICAgICAgICAgaWYgKCFpbmZvKSBjb250aW51ZTtcbiAgICAgICAgICAgIGxldCBzdDogYW55O1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgc3QgPSBiLnBlcm11dGF0aW9uLmdldFN0YXRlKFwiaHM6Z3Jvd3RoXCIgYXMgYW55KTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0eXBlb2Ygc3QgIT09IFwibnVtYmVyXCIgfHwgc3QgPj0gaW5mby5zdGFnZXMgLSAxKSBjb250aW51ZTtcbiAgICAgICAgICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC4yMikgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCBuZXh0ID0gc3QgKyAxO1xuICAgICAgICAgICAgZGltLnNldEJsb2NrUGVybXV0YXRpb24oeyB4OiBieCArIGR4LCB5OiBieSArIGR5LCB6OiBieiArIGR6IH0sIEJsb2NrUGVybXV0YXRpb24ucmVzb2x2ZShiLnR5cGVJZCwgeyBcImhzOmdyb3d0aFwiOiBuZXh0IH0gYXMgYW55KSk7XG4gICAgICAgICAgICBpZiAobmV4dCA9PT0gaW5mby5zdGFnZXMgLSAxICYmIE1hdGgucmFuZG9tKCkgPCAwLjUpIHtcbiAgICAgICAgICAgICAgZGltLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBieCArIGR4ICsgMC41LCB5OiBieSArIGR5ICsgMC42LCB6OiBieiArIGR6ICsgMC41IH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgLy8gaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIHYxLjc6IGdyYXNzIGNhbiBnaXZlIHNlZWRzIG9mIGFueSBmaWVsZCBjcm9wIChvYXRzLCByeWUsIGJhcmxleSwgc3VuZmxvd2VyKS5cbmNvbnN0IEdSQVNTX0RST1BTOiBbc3RyaW5nLCBudW1iZXJdW10gPSBbXG4gIFtcImhzOm9hdF9zZWVkc1wiLCAwLjEwXSxcbiAgW1wiaHM6cnllX3NlZWRzXCIsIDAuMDZdLFxuICBbXCJoczpiYXJsZXlfc2VlZHNcIiwgMC4wNl0sXG4gIFtcImhzOnN1bmZsb3dlcl9zZWVkc1wiLCAwLjA0XSxcbl07XG5cbmNvbnN0IEdSQVNTX0JMT0NLUyA9IG5ldyBTZXQoW1xuICBcIm1pbmVjcmFmdDpzaG9ydF9ncmFzc1wiLFxuICBcIm1pbmVjcmFmdDpncmFzc1wiLFxuICBcIm1pbmVjcmFmdDp0YWxsX2dyYXNzXCIsXG4gIFwibWluZWNyYWZ0OmZlcm5cIixcbiAgXCJtaW5lY3JhZnQ6bGFyZ2VfZmVyblwiLFxuXSk7XG5cbmV4cG9ydCBmdW5jdGlvbiBvbkJyZWFrQmxvY2soZXY6IGFueSk6IHZvaWQge1xuICBjb25zdCBiID0gZXYuYmxvY2s7XG4gIGlmICghYikgcmV0dXJuO1xuICBpZiAoIUdSQVNTX0JMT0NLUy5oYXMoYi50eXBlSWQpKSByZXR1cm47XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAoY29uc3QgWywgY2hhbmNlXSBvZiBHUkFTU19EUk9QUykgdG90YWwgKz0gY2hhbmNlO1xuICB0b3RhbCA9IE1hdGgubWluKDEsIHRvdGFsKTtcbiAgaWYgKE1hdGgucmFuZG9tKCkgPiB0b3RhbCkgcmV0dXJuO1xuICBsZXQgcm9sbCA9IE1hdGgucmFuZG9tKCkgKiB0b3RhbDtcbiAgbGV0IHNlZWQgPSBHUkFTU19EUk9QU1swXVswXTtcbiAgZm9yIChjb25zdCBbaWQsIGNoYW5jZV0gb2YgR1JBU1NfRFJPUFMpIHtcbiAgICBpZiAocm9sbCA8IGNoYW5jZSkge1xuICAgICAgc2VlZCA9IGlkO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIHJvbGwgLT0gY2hhbmNlO1xuICB9XG4gIHRyeSB7XG4gICAgYi5kaW1lbnNpb24uc3Bhd25JdGVtKG5ldyBJdGVtU3RhY2soc2VlZCwgMSksIHsgeDogYi5sb2NhdGlvbi54ICsgMC41LCB5OiBiLmxvY2F0aW9uLnkgKyAwLjMsIHo6IGIubG9jYXRpb24ueiArIDAuNSB9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuY29uc3QgRU5DSF9SVTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzBcIixcbiAgZmlyZV9wcm90ZWN0aW9uOiBcIlx1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQ0M1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLFxuICBmZWF0aGVyX2ZhbGxpbmc6IFwiXHUwNDFEXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQxXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDXCIsXG4gIHByb2plY3RpbGVfcHJvdGVjdGlvbjogXCJcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMlwiLFxuICBibGFzdF9wcm90ZWN0aW9uOiBcIlx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzMCBcdTA0M0VcdTA0NDIgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDMyXCIsXG4gIHRob3JuczogXCJcdTA0MjhcdTA0MzhcdTA0M0ZcdTA0NEJcIixcbiAgdW5icmVha2luZzogXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcIixcbn07XG5cbmZ1bmN0aW9uIGFwcGx5QW52aWxFbmNoYW50KHA6IGFueSwgYjogYW55KTogdm9pZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgaW52ID0gcC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpPy5jb250YWluZXI7XG4gICAgY29uc3QgaGVsZCA9IGludj8uZ2V0SXRlbShwLnNlbGVjdGVkU2xvdEluZGV4KTtcbiAgICBpZiAoIWhlbGQpIHJldHVybjtcbiAgICBjb25zdCBlbmNoQ29tcDogYW55ID0gaGVsZC5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6ZW5jaGFudGFibGVcIik7XG4gICAgY29uc3QgbGlzdDogYW55W10gPSBlbmNoQ29tcCAmJiB0eXBlb2YgZW5jaENvbXAuZ2V0RW5jaGFudG1lbnRzID09PSBcImZ1bmN0aW9uXCIgPyBlbmNoQ29tcC5nZXRFbmNoYW50bWVudHMoKSA6IFtdO1xuICAgIGlmIChsaXN0Lmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDYsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkpO1xuICAgIGNvbnN0IGggPSBob3JzZXMuZmluZCgoZTogYW55KSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBoaTogYW55ID0gZS5nZXRDb21wb25lbnQoXCJtaW5lY3JhZnQ6aW52ZW50b3J5XCIpO1xuICAgICAgICByZXR1cm4gISFoaT8uY29udGFpbmVyPy5nZXRJdGVtPy4oMSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH0pO1xuICAgIGlmICghaCkge1xuICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHUyNjkyIFx1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzMiBcdTA0MzFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0MzVcdTA0MzkuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBwaWNrID0gbGlzdFswXTtcbiAgICBjb25zdCBpZCA9IFN0cmluZyhwaWNrPy50eXBlPy5pZCA/PyBwaWNrPy5pZCA/PyBcInByb3RlY3Rpb25cIik7XG4gICAgY29uc3QgbHZsID0gTWF0aC5tYXgoMSwgTWF0aC5taW4oMywgTnVtYmVyKHBpY2s/LmxldmVsID8/IDEpKSk7XG4gICAgbGV0IGN1cjogYW55W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmF3ID0gaC5nZXREeW5hbWljUHJvcGVydHkoUy5LLmFybW9yRW5jaCkgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKHJhdykge1xuICAgICAgICBjb25zdCBhID0gSlNPTi5wYXJzZShyYXcpO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShhKSkgY3VyID0gYTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIGN1ciA9IFtdO1xuICAgIH1cbiAgICBjb25zdCBleCA9IGN1ci5maW5kKChlOiBhbnkpID0+IGUuaWQgPT09IGlkKTtcbiAgICBpZiAoZXgpIHtcbiAgICAgIGlmIChleC5sdmwgPj0gMykge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1MjY5MiBcdTA0MjMgXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDM4IFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0NDNcdTA0M0M6ICR7RU5DSF9SVVtpZF0gPz8gaWR9IDMgXHUwNDQzXHUwNDQwLmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBleC5sdmwgPSBNYXRoLm1pbigzLCBleC5sdmwgKyAxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKGN1ci5sZW5ndGggPj0gMykge1xuICAgICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdTI2OTIgXHUwNDIzIFx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgMyBcdTA0MzdcdTA0MzBcdTA0NDdcdTA0MzBcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjdXIucHVzaCh7IGlkLCBsdmwgfSk7XG4gICAgfVxuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy5hcm1vckVuY2gsIEpTT04uc3RyaW5naWZ5KGN1cikpO1xuICAgIGlmIChoZWxkLmFtb3VudCA+IDEpIHtcbiAgICAgIGhlbGQuYW1vdW50IC09IDE7XG4gICAgICBpbnYuc2V0SXRlbShwLnNlbGVjdGVkU2xvdEluZGV4LCBoZWxkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaW52LnNldEl0ZW0ocC5zZWxlY3RlZFNsb3RJbmRleCwgdW5kZWZpbmVkKTtcbiAgICB9XG4gICAgcC5wbGF5U291bmQoXCJyYW5kb20uYW52aWxfdXNlXCIpO1xuICAgIGIuZGltZW5zaW9uLnNwYXduUGFydGljbGUoXCJtaW5lY3JhZnQ6dmlsbGFnZXJfaGFwcHlcIiwgeyB4OiBoLmxvY2F0aW9uLngsIHk6IGgubG9jYXRpb24ueSArIDEuNCwgejogaC5sb2NhdGlvbi56IH0pO1xuICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHUyNjkyIFx1MDQxMVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0RiBcdTA0NDNcdTA0NDFcdTA0MzhcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzA6ICR7RU5DSF9SVVtpZF0gPz8gaWR9ICR7ZXggPyBleC5sdmwgOiBsdmx9IFx1MDQ0M1x1MDQ0MC5gKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9uSW50ZXJhY3RCbG9jayhldjogYW55KTogdm9pZCB7XG4gIGNvbnN0IHAgPSBldi5wbGF5ZXI7XG4gIGNvbnN0IGIgPSBldi5ibG9jaztcbiAgaWYgKCFwIHx8ICFiKSByZXR1cm47XG4gIGlmIChTdHJpbmcoYi50eXBlSWQpLmluY2x1ZGVzKFwiYW52aWxcIikpIHtcbiAgICBhcHBseUFudmlsRW5jaGFudChwLCBiKTtcbiAgICByZXR1cm47XG4gIH1cbiAgLy8gdjEuODogYSB2aWxsYWdlIGJlbGwgZ2F0aGVycyB0YW1lZCBob3JzZXMgbmVhciB0aGVpciBob21lIG9yIGhpdGNoIHBvc3QuXG4gIGlmIChiLnR5cGVJZCA9PT0gXCJtaW5lY3JhZnQ6YmVsbFwiKSB7XG4gICAgdHJ5IHtcbiAgICAgIG9uQmVsbFJpbmcocCwgYik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChiLnR5cGVJZCA9PT0gXCJoczpmZWVkX3Ryb3VnaFwiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAgIC5nZXRFbnRpdGllcyh7IGxvY2F0aW9uOiBiLmxvY2F0aW9uLCBtYXhEaXN0YW5jZTogMTAsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgICAuZmlsdGVyKChoOiBhbnkpID0+IFMuaXNUYW1lZChoKSAmJiAhUy5pc0JhYnkoaCkpO1xuICAgICAgaWYgKGhvcnNlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcC5vblNjcmVlbkRpc3BsYXkuc2V0QWN0aW9uQmFyKFwiXHVEODNDXHVERkUwIFx1MDQyMFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQzOSwgXHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDMxXHUwNDRCIFx1MDQ0MVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0NDMgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDNFXHUwNDNDLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgaG9tZSA9IGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gO1xuICAgICAgZm9yIChjb25zdCBoIG9mIGhvcnNlcykge1xuICAgICAgICBoLnNldER5bmFtaWNQcm9wZXJ0eShTLksuaG9tZSwgaG9tZSk7XG4gICAgICAgIGlmIChoLmdldER5bmFtaWNQcm9wZXJ0eShTLksubW9kZSkgPT09IFwiZm9sbG93XCIgfHwgIWguZ2V0RHluYW1pY1Byb3BlcnR5KFMuSy5tb2RlKSkgUy5zZXRNb2RlKGgsIFwic3RheVwiKTtcbiAgICAgICAgaC5kaW1lbnNpb24uc3Bhd25QYXJ0aWNsZShcIm1pbmVjcmFmdDpoZWFydF9wYXJ0aWNsZVwiLCB7IHg6IGgubG9jYXRpb24ueCwgeTogaC5sb2NhdGlvbi55ICsgMS40LCB6OiBoLmxvY2F0aW9uLnogfSk7XG4gICAgICB9XG4gICAgICBwLnBsYXlTb3VuZChcInJhbmRvbS5vcmJcIik7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoYFx1RDgzQ1x1REZFMCBcdTA0MUFcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQzRVx1MDQzQyBcdTA0MzRcdTA0M0JcdTA0NEYgJHtob3JzZXMubGVuZ3RofSBcdTA0M0JcdTA0M0VcdTA0NDguIFx1MDQxQlx1MDQzRVx1MDQ0OFx1MDQzMFx1MDQzNFx1MDQzOCBcdTA0NDFcdTA0MzBcdTA0M0NcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQ0RVx1MDQzNFx1MDQzMC5gKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKGIudHlwZUlkICE9PSBcImhzOmhpdGNoaW5nX3Bvc3RcIikgcmV0dXJuO1xuICB0cnkge1xuICAgIGNvbnN0IGhvcnNlcyA9IGIuZGltZW5zaW9uXG4gICAgICAuZ2V0RW50aXRpZXMoeyBsb2NhdGlvbjogYi5sb2NhdGlvbiwgbWF4RGlzdGFuY2U6IDUsIGZhbWlsaWVzOiBbXCJob3JzZVwiXSB9KVxuICAgICAgLmZpbHRlcigoaDogYW55KSA9PiBTLmlzVGFtZWQoaCkgJiYgIVMuaXNSaWRkZW4oaCkpO1xuICAgIGNvbnN0IGggPSBob3JzZXNbMF07XG4gICAgaWYgKCFoKSB7XG4gICAgICBwLm9uU2NyZWVuRGlzcGxheS5zZXRBY3Rpb25CYXIoXCJcdUQ4M0RcdURDMzQgXHUwNDIwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDNDIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDQ4XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzguXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBTLnNldE1vZGUoaCwgXCJzdGF5XCIpO1xuICAgIGguc2V0RHluYW1pY1Byb3BlcnR5KFMuSy50ZXRoZXIsIGAke2IubG9jYXRpb24ueH0sJHtiLmxvY2F0aW9uLnkgKyAxfSwke2IubG9jYXRpb24uen1gKTtcbiAgICBoLmRpbWVuc2lvbi5zcGF3blBhcnRpY2xlKFwibWluZWNyYWZ0OnZpbGxhZ2VyX2hhcHB5XCIsIHsgeDogaC5sb2NhdGlvbi54LCB5OiBoLmxvY2F0aW9uLnkgKyAxLjMsIHo6IGgubG9jYXRpb24ueiB9KTtcbiAgICBhZGRDb21tYW5kKGgsIFwic3RheVwiKTtcbiAgICBwLnBsYXlTb3VuZChcIm1vYi5ob3JzZS5sZWF0aGVyXCIpO1xuICAgIHAub25TY3JlZW5EaXNwbGF5LnNldEFjdGlvbkJhcihgXHVEODNEXHVEQzM0ICR7Uy5lbnRpdHlOYW1lKGgpfSBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDNBIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzNS5gKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlXG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFNBQUFBLFNBQU8sVUFBQUMsZUFBYzs7O0FDQTlCO0FBQUEsRUFDRSxRQUFVO0FBQUEsSUFDUjtBQUFBLE1BQ0UsSUFBTTtBQUFBLE1BQ04sTUFBUSxFQUFFLElBQU0sb0RBQVksSUFBTSxVQUFVO0FBQUEsTUFDNUMsUUFBVSxDQUFDLElBQUksRUFBRTtBQUFBLE1BQ2pCLE9BQVMsQ0FBQyxNQUFNLElBQUk7QUFBQSxNQUNwQixNQUFRLENBQUMsS0FBSyxHQUFHO0FBQUEsTUFDakIsT0FBUztBQUFBLE1BQ1QsT0FBUztBQUFBLE1BQ1QsT0FBUztBQUFBLE1BQ1QsTUFBUSxDQUFDLEdBQUcsQ0FBQztBQUFBLE1BQ2IsVUFBWTtBQUFBLE1BQ1osTUFBUTtBQUFBLE1BQ1IsVUFBWTtBQUFBLE1BQ1osTUFBUSxFQUFFLEtBQU8sT0FBTyxLQUFPLEtBQUssS0FBTyxLQUFLO0FBQUEsSUFDbEQ7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFNO0FBQUEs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QU8sV0FBVyxtQkFBb0I7QUFDckQsY0FBTSxNQUFNLE9BQU87QUFDbkIsWUFBSTtBQUNGLFVBQUNBLFFBQWMsbUJBQW1CLGdCQUFnQixDQUFDO0FBQUEsUUFDckQsU0FBUyxHQUFHO0FBQ1YsbUJBQVMsVUFBVSxDQUFDO0FBQUEsUUFDdEI7QUFDQSxRQUFBQSxRQUFNLFlBQVksaU1BQStDLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQyxLQUFLLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQyxLQUFLLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQyxNQUFNO0FBQUEsTUFDdEk7QUFBQSxJQUNGLFNBQVMsR0FBRztBQUNWLGVBQVMsZUFBZSxDQUFDO0FBQUEsSUFDM0I7QUFBQSxFQUNGO0FBQUEsRUFDQSxFQUFFLFlBQVksQ0FBQyxNQUFNLEVBQUU7QUFDekI7QUFFQUQsUUFBTyxXQUFXLE1BQU07QUFDdEIsRUFBQUMsUUFBTTtBQUFBLElBQ0o7QUFBQSxFQUNGO0FBQ0YsR0FBRyxHQUFHOyIsCiAgIm5hbWVzIjogWyJ3b3JsZCIsICJzeXN0ZW0iLCAic3lzdGVtIiwgIndvcmxkIiwgInN5c3RlbSIsICJNb2RhbEZvcm1EYXRhIiwgIndvcmxkIiwgIndvcmxkIiwgInRvdGFsIiwgIndvcmxkIiwgInEiLCAid29ybGQiLCAic3lzdGVtIiwgIkl0ZW1TdGFjayIsICJzeXN0ZW0iLCAicHV0IiwgIkl0ZW1TdGFjayIsICJ3b3JsZCIsICJ3b3JsZCIsICJ0b3RhbCIsICJidXR0b24iLCAid29ybGQiLCAiYnIiLCAic3lzdGVtIiwgIndvcmxkIiwgIndvcmxkIiwgInN5c3RlbSIsICJ0YXJnZXQiLCAiYnJlZWRSdSIsICJ3b3JsZCIsICJFTkNIX1JVIiwgIk1vZGFsRm9ybURhdGEiLCAic3lzdGVtIiwgInRvdGFsIiwgIndvcmxkIiwgInN5c3RlbSIsICJ3b3JsZCIsICJJdGVtU3RhY2siLCAiZ3kiLCAiSXRlbVN0YWNrIiwgInRvdGFsIiwgIndvcmxkIiwgInAiLCAiZGltIiwgIndvcmxkIiwgIkl0ZW1TdGFjayIsICJ3b3JsZCIsICJ0b3RhbCIsICJJdGVtU3RhY2siLCAiaCIsICJtb3VudE9mIiwgIndvcmxkIiwgInRvcFNvbGlkIiwgIndvcmxkIiwgImkiLCAidG9wU29saWQiLCAibW91bnRPZiIsICJzeXN0ZW0iLCAic3lzdGVtIiwgImJyIiwgInN5c3RlbSIsICJ3b3JsZCJdCn0K
