import { world, system } from "@minecraft/server";
import { BREEDS, MYTHICAL_BREEDS, breedOfEntity } from "./breeds";
import * as S from "./state";
import { questEvent, tickQuests } from "./quests";
import { tickStructures } from "./structures";
import { tickEvents } from "./events";
import { tickCrops } from "./world";
import { syncHorseVisuals } from "./extras";
import { recordRide, recordTamedBreed } from "./achievements";
import { logError, safeTick } from "./diag";
import {
  cachedFind,
  cureCold,
  hasWintershoe,
  initChatCall,
  initWeather,
  isCold,
  isWinterAt,
  panic,
  tickBehavior,
  tickFoalFlight,
  tickHerd,
  weatherOf,
  strangerWarnTick,
  WARM_BLOCKS,
} from "./behavior";
import * as AI from "./ai";
import { tickFlight } from "./flight";

const GAIT_DRAIN = [0, 0.5, 0.9, 1.5];

function mountOf(p: any): any {
  try {
    const r = p.getComponent("minecraft:riding");
    return r && r.entityRidingOn;
  } catch {
    return undefined;
  }
}

function nearbyHorses(dim: any, loc: any, dist: number): any[] {
  try {
    return dim.getEntities({ location: loc, maxDistance: dist, families: ["horse"] });
  } catch {
    return [];
  }
}

function isNight(): boolean {
  try {
    const t = (world as any).getTimeOfDay ? world.getTimeOfDay() : 0;
    return t > 13000 && t < 23000;
  } catch {
    return false;
  }
}

function topSolid(dim: any, x: number, y: number, z: number): number {
  for (let dy = 14; dy >= -14; dy--) {
    try {
      const b = dim.getBlock({ x: Math.floor(x), y: Math.floor(y + dy), z: Math.floor(z) });
      if (!b) continue;
      if (b.isSolid && b.typeId !== "minecraft:water" && b.typeId !== "minecraft:lava") return Math.floor(y + dy) + 1;
    } catch {
      // chunk may not be loaded
    }
  }
  return Math.floor(y);
}

function applyHorseEffects(h: any, gait: number, stamina: number): void {
  try {
    h.removeEffect("speed");
    h.removeEffect("slowness");
  } catch {
    // ignore
  }
  if (stamina <= 0 || gait <= 0) {
    if (stamina <= 0) {
      try {
        h.addEffect("slowness", 40, { amplifier: 1, showParticles: false });
      } catch {
        // ignore
      }
    }
    return;
  }
  const shoeId = h.getDynamicProperty(S.K.shoe) as string | undefined;
  const shoe = shoeId ? S.SHOES[shoeId] : undefined;
  const amp = Math.min(3, gait - 1 + (shoe && shoe.amp >= 2 ? 1 : 0));
  try {
    h.addEffect("speed", 40, { amplifier: amp, showParticles: false });
  } catch {
    // ignore
  }
}

function treadPerks(h: any, rider: any): void {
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
          if (S.speedHorizontal(h) > 0.2) rider.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });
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
          // ignore
        }
        break;
      }
      case "night":
        if (isNight()) {
          try {
            h.addEffect("speed", 40, { amplifier: 1, showParticles: false });
          } catch {
            // ignore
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
    // ignore
  }
}

function applySaddleAndLamp(h: any, rider: any, br: any): void {
  if (br && br.mythical) questEvent(rider, "mythic");
  try {
    const inv: any = h.getComponent("minecraft:inventory");
    const saddleId: string | undefined = inv?.container?.getItem?.(0)?.typeId;
    if (saddleId === "hs:saddle_race") {
      rider.addEffect("speed", 40, { amplifier: 1, showParticles: false });
    } else if (saddleId === "hs:saddle_battle") {
      rider.addEffect("resistance", 40, { amplifier: 0, showParticles: false });
    }
  } catch {
    // ignore
  }
  if (h.getDynamicProperty(S.K.lamp) === true) {
    const night = isNight();
    if (night) {
      try {
        rider.addEffect("night_vision", 80, { amplifier: 0, showParticles: false });
      } catch {
        // ignore
      }
    }
    if (Math.random() < 0.2) {
      try {
        h.dimension.spawnParticle("minecraft:basic_flame_particle", { x: h.location.x, y: h.location.y + 1.9, z: h.location.z });
      } catch {
        // ignore
      }
    }
  }
}

function tickRiders(): void {
  for (const p of world.getAllPlayers()) {
    const h = mountOf(p);
    if (!h || !S.isHorseEntity(h)) continue;
    S.assignTrait(h);
    let gait = Math.max(0, Math.min(3, Math.round(S.getNum(h, S.K.gait, 1))));
    let st = S.getNum(h, S.K.stamina, 100);
    const trait = S.traitOf(h).id;
    const moving = S.speedHorizontal(h) > 0.08;
    const br = breedOfEntity(h.typeId);
    // v1.8 mood: inspired horses are a bit faster and recover better;
    // tired and sad horses are slower and reluctant to speed up.
    const mood = AI.moodOf(h);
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
      // A sick horse rests worse: stamina comes back slower.
      if (isCold(h)) regen *= 0.5;
      if (mood === "inspired") regen *= 1.1;
      st += regen;
    }
    st = Math.max(0, Math.min(100, st));
    S.setNum(h, S.K.stamina, st);
    if (st <= 0) gait = 0;
    applyHorseEffects(h, gait, st);
    // Winter snow and ice make a horse slower; winter horseshoes help.
    if (!hasWintershoe(h) && (!br || br.perk !== "fire") && isWinterAt(h)) {
      try {
        h.addEffect("slowness", 40, { amplifier: 0, showParticles: false });
      } catch {
        // ignore
      }
    }
    if ((mood === "tired" || mood === "sad") && (moving || gait > 0)) {
      try {
        h.addEffect("slowness", 40, { amplifier: mood === "sad" ? 1 : 0, showParticles: false });
      } catch {
        // ignore
      }
    } else if (mood === "inspired" && !moving && Math.random() < 0.05) {
      try {
        h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
      } catch {
        // ignore
      }
    }
    treadPerks(h, p);
    applySaddleAndLamp(h, p, br);
    // Tamed horses obey only their owner; a stranger gets no real speed.
    const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
    if (S.isTamed(h) && ownerId && ownerId !== p.id) {
      if (strangerWarnTick(h.id)) {
        try {
          p.onScreenDisplay.setActionBar(`🐴 ${S.entityName(h)} не слушается чужого: это лошадь другого игрока.`);
        } catch {
          // ignore
        }
      }
      try {
        h.removeEffect("speed");
        h.addEffect("slowness", 20, { amplifier: 1, showParticles: false });
      } catch {
        // ignore
      }
    } else if (S.isTamed(h) && ownerId === p.id && Math.random() < 0.04) {
      try {
        h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
      } catch {
        // ignore
      }
    }
    recordRide(p, br);
    recordTamedBreed(p, br?.id);
    syncHorseVisuals(h);
    // Armor enchantments help the rider.
    try {
      const raw = h.getDynamicProperty(S.K.armorEnch) as string | undefined;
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
      // ignore
    }
    try {
      p.onScreenDisplay.setActionBar(`🐎 ${S.GAIT_NAMES[gait]}  §f${S.bar(st, 100, 8)} §7Выносливость`);
    } catch {
      // ignore
    }
  }
}

function tickLasso(): void {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let list: any[] = [];
    try {
      list = dim.getEntities({ tags: ["hs_lassoed"] });
    } catch {
      list = [];
    }
    for (const e of list) {
      const pid = e.getDynamicProperty(S.K.lassoBy) as string | undefined;
      const p = pid ? world.getAllPlayers().find((pl) => pl.id === pid) : undefined;
      if (!p) {
        e.removeTag("hs_lassoed");
        try {
          e.setDynamicProperty(S.K.lassoBy, undefined);
        } catch {
          // ignore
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
          e.teleport({ x: p.location.x + (dx / dist) * 1.8, y: p.location.y, z: p.location.z + (dz / dist) * 1.8 });
          e.clearVelocity();
        }
      } catch {
        // ignore
      }
    }
  }
}

function tickDowned(): void {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let list: any[] = [];
    try {
      list = dim.getEntities({ tags: ["hs_downed"] });
    } catch {
      list = [];
    }
    for (const h of list) {
      const until = S.getNum(h, S.K.downed, 0);
      if (Date.now() > until) {
        h.removeTag("hs_downed");
        if (h.getDynamicProperty(S.K.infected) === true) {
          const loc = h.location;
          const orig = h.getDynamicProperty(S.K.orig) as string | undefined;
          const trust = S.getNum(h, S.K.trust, 1);
          const nameTag = h.nameTag;
          try {
            const zh = dim.spawnEntity("minecraft:zombie_horse", loc);
            if (orig) zh.setDynamicProperty(S.K.orig, orig);
            zh.setDynamicProperty(S.K.infected, true);
            zh.setDynamicProperty(S.K.tamed, false);
            S.setNum(zh, S.K.trust, trust);
            if (nameTag) zh.nameTag = nameTag;
            dim.spawnParticle("minecraft:villager_happy", loc);
            dim.playSound("mob.zombie.infect", loc);
          } catch {
            // ignore
          }
          try {
            h.applyDamage(1000);
          } catch {
            // ignore
          }
        } else {
          try {
            h.applyDamage(1000);
          } catch {
            // ignore
          }
        }
        continue;
      }
      try {
        if (Math.random() < 0.5) dim.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
        const left = Math.ceil((until - Date.now()) / 1000);
        for (const p of world.getAllPlayers()) {
          if (p.dimension.id !== h.dimension.id) continue;
          const dx = p.location.x - h.location.x;
          const dz = p.location.z - h.location.z;
          if (dx * dx + dz * dz < 100) p.onScreenDisplay.setActionBar(`⭐ ${S.entityName(h)} ослаблена: ${left} с. Покорми, чтобы спасти!`);
        }
      } catch {
        // ignore
      }
    }
  }
}

function tickZombies(): void {
  for (const p of world.getAllPlayers()) {
    const dim = p.dimension;
    let mobs: any[] = [];
    try {
      mobs = dim.getEntities({ location: p.location, maxDistance: 24, families: ["monster"] });
    } catch {
      continue;
    }
    let handled = 0;
    for (const z of mobs) {
      if (!S.ZOMBIE_TYPES.includes(z.typeId)) continue;
      if (handled++ >= 8) break;
      if (Math.random() > 0.45) continue;
      let horses: any[] = [];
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
        // ignore
      }
    }
  }
}

function scanBlock(dim: any, loc: any, ids: string[], radius: number): boolean {
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dy = 0; dy <= 2; dy++) {
        try {
          const b = dim.getBlock({ x: Math.floor(loc.x + dx), y: Math.floor(loc.y + dy), z: Math.floor(loc.z + dz) });
          if (b && ids.includes(b.typeId)) return true;
        } catch {
          // ignore
        }
      }
    }
  }
  return false;
}

function tickCare(): void {
  const done = new Set<string>();
  for (const p of world.getAllPlayers()) {
    const dim = p.dimension;
    const horses = nearbyHorses(dim, p.location, 36);
    for (const h of horses) {
      if (S.isBaby(h)) continue;
      // Process every horse once, even when several players stand nearby.
      if (done.has(h.id)) continue;
      done.add(h.id);
      S.assignTrait(h);
      syncHorseVisuals(h);
      // v1.7: cold is cured by a warm stable (stall or campfire) or by herbs.
      if (isCold(h)) {
        try {
          h.addEffect("slowness", 120, { amplifier: 0, showParticles: false });
        } catch {
          // ignore
        }
        if (cachedFind(h, "warm", WARM_BLOCKS, 4)) {
          const w = S.getNum(h, S.K.warm, 0) + 1;
          S.setNum(h, S.K.warm, w);
          if (w >= 3) cureCold(h, "warm");
        } else if (S.getNum(h, S.K.warm, 0) > 0) {
          S.setNum(h, S.K.warm, 0);
        }
      } else if (S.getNum(h, S.K.warm, 0) !== 0) {
        S.setNum(h, S.K.warm, 0);
      }
      const br = breedOfEntity(h.typeId);
      // Enchanted horse armor gives the horse a small blessing.
      try {
        const rawEnch = h.getDynamicProperty(S.K.armorEnch) as string | undefined;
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
        // ignore
      }
      // Home stable: a horse with a home returns to its feed trough.
      const home = h.getDynamicProperty(S.K.home) as string | undefined;
      if (home && S.isTamed(h) && !S.isRidden(h) && !h.hasTag("hs_downed")) {
        const hp = home.split(",").map(Number);
        if (hp.length === 3 && hp.every((n) => !Number.isNaN(n))) {
          const dx = hp[0] + 0.5 - h.location.x;
          const dz = hp[2] + 0.5 - h.location.z;
          const d = Math.sqrt(dx * dx + dz * dz);
          if (d > 9) {
            try {
              h.teleport({ x: h.location.x + (dx / d) * 1.2, y: h.location.y, z: h.location.z + (dz / d) * 1.2 });
            } catch {
              // ignore
            }
          }
        }
      }
      // thirst (cached block search)
      let thirst = S.getNum(h, S.K.thirst, 100);
      const nearWater = !!cachedFind(h, "water", ["minecraft:water", "minecraft:flowing_water", "hs:water_trough"], 3);
      if (nearWater) thirst = Math.min(100, thirst + 25);
      else thirst = Math.max(0, thirst - 2);
      S.setNum(h, S.K.thirst, thirst);
      if (thirst < 20) {
        try {
          h.addEffect("slowness", 80, { amplifier: 0, showParticles: false });
        } catch {
          // ignore
        }
      }
      // troughs
      if (cachedFind(h, "trough", ["hs:feed_trough"], 3)) {
        try {
          const hp: any = h.getComponent("minecraft:health");
          if (hp && hp.currentValue < hp.effectiveMax) hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + 2));
          S.setNum(h, S.K.stamina, Math.min(100, S.getNum(h, S.K.stamina, 100) + 10));
        } catch {
          // ignore
        }
      }
      if (cachedFind(h, "salt", ["hs:salt_lick"], 4)) {
        S.setNum(h, S.K.stamina, Math.min(100, S.getNum(h, S.K.stamina, 100) + 8));
      }
      // tether to hitching post
      const tether = h.getDynamicProperty(S.K.tether) as string | undefined;
      if (tether) {
        if (S.isRidden(h)) {
          h.setDynamicProperty(S.K.tether, undefined);
        } else {
          const parts = tether.split(",").map(Number);
          if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
            const dx = h.location.x - parts[0];
            const dz = h.location.z - parts[2];
            const d = Math.sqrt(dx * dx + dz * dz);
            if (d > 6) {
              try {
                h.teleport({ x: parts[0] + (dx / d) * 3, y: parts[1], z: parts[2] + (dz / d) * 3 });
              } catch {
                // ignore
              }
            }
          }
        }
      }
      // Follow mode is handled by tickFollow (tag hs_follow), once per horse.
      if (!br) continue;
    }
  }
}

function tickCarts(): void {
  // Horses that pull a cart are tagged hs_pulling, so one lookup per
  // dimension replaces the old per-player radius scan every 2 ticks.
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let pulling: any[] = [];
    try {
      pulling = dim.getEntities({ tags: ["hs_pulling"] });
    } catch {
      continue;
    }
    for (const h of pulling) {
      const pullId = h.getDynamicProperty("hs:pull") as string | undefined;
      if (!pullId) {
        h.removeTag("hs_pulling");
        continue;
      }
      let cart: any;
      try {
        cart = world.getEntity(pullId);
      } catch {
        cart = undefined;
      }
      if (!cart || cart.dimension.id !== dim.id) {
        h.removeTag("hs_pulling");
        try {
          h.setDynamicProperty("hs:pull", undefined);
        } catch {
          // ignore
        }
        continue;
      }
      try {
        const rot = h.getRotation().y * (Math.PI / 180);
        const bx = h.location.x - Math.sin(rot) * 2.6;
        const bz = h.location.z + Math.cos(rot) * 2.6;
        cart.teleport({ x: bx, y: h.location.y, z: bz }, { rotation: { x: 0, y: h.getRotation().y } });
        if (cart.typeId === "hs:plow" && S.speedHorizontal(h) > 0.1) {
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
        // ignore
      }
    }
  }
}

// v1.8 living market: the Wandering Trader really leads 2-3 horses on a lead.
function tickTraders(): void {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let traders: any[] = [];
    try {
      traders = dim.getEntities({ type: "hs:trader" });
    } catch {
      traders = [];
    }
    for (const tr of traders) {
      let near: any[] = [];
      try {
        near = dim.getEntities({ location: tr.location, maxDistance: 48, families: ["horse"] });
      } catch {
        near = [];
      }
      const lot = near.filter((h: any) => h.getDynamicProperty(S.K.trader) === tr.id);
      if (lot.length < 2 && Date.now() - S.getNum(tr, "hs:lot_t", 0) > 8000) {
        S.setNum(tr, "hs:lot_t", Date.now());
        const pool = BREEDS.filter((b) => !b.mythical);
        const need = 2 + Math.floor(Math.random() * 2) - lot.length;
        for (let i = 0; i < need; i++) {
          const br = pool[Math.floor(Math.random() * pool.length)];
          const idx = lot.length + i;
          const loc = { x: tr.location.x + (idx - 1) * 2 + 1.5, y: tr.location.y, z: tr.location.z + 2 };
          try {
            const h = dim.spawnEntity(`hs:${br.id}`, loc);
            try {
              h.triggerEvent("hs:spawn_adult");
            } catch {
              // ignore
            }
            S.assignTrait(h);
            S.setNum(h, S.K.trust, 1 + Math.round(Math.random() * 20) / 10);
            AI.setMood(h, "calm");
            h.setDynamicProperty(S.K.trader, tr.id);
            h.addTag("hs_lead");
            lot.push(h);
          } catch (e) {
            logError("traderLot", e);
          }
        }
      }
      // The lot follows the trader on a virtual lead: behind and to the sides.
      let rot = 0;
      try {
        rot = (tr.getRotation().y * Math.PI) / 180;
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
            h.teleport({ x: h.location.x + (dx / d) * s, y: h.location.y, z: h.location.z + (dz / d) * s });
          }
        } catch {
          // ignore
        }
      }
    }
    // Free lot horses whose trader is gone.
    let leads: any[] = [];
    try {
      leads = dim.getEntities({ tags: ["hs_lead"] });
    } catch {
      leads = [];
    }
    for (const h of leads) {
      const tid = h.getDynamicProperty(S.K.trader) as string | undefined;
      let tr: any;
      try {
        tr = tid ? world.getEntity(tid) : undefined;
      } catch {
        tr = undefined;
      }
      if (!tr || !tr.dimension || tr.dimension.id !== dim.id) {
        try {
          h.removeTag("hs_lead");
          h.setDynamicProperty(S.K.trader, undefined);
        } catch {
          // ignore
        }
      }
    }
  }
}

function trySpawnHerd(): void {
  for (const p of world.getAllPlayers()) {
    if (Math.random() > 0.12) continue;
    const dim = p.dimension;
    const existing = nearbyHorses(dim, p.location, 48).filter((h) => !S.isTamed(h));
    if (existing.length >= 10) continue;
    const pool = BREEDS.filter((b) => !b.mythical);
    const br = pool[Math.floor(Math.random() * pool.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 20 + Math.random() * 12;
    const x = p.location.x + Math.cos(angle) * dist;
    const z = p.location.z + Math.sin(angle) * dist;
    const y = topSolid(dim, x, p.location.y + 2, z);
    const count = 1 + Math.floor(Math.random() * 3);
    let leaderId: string | undefined;
    for (let i = 0; i < count; i++) {
      try {
        const e = dim.spawnEntity(`hs:${br.id}`, { x: x + (Math.random() - 0.5) * 5, y, z: z + (Math.random() - 0.5) * 5 });
        S.assignTrait(e);
        if (i === 0) {
          leaderId = e.id;
          try {
            e.nameTag = "Вожак";
          } catch {
            // ignore
          }
        } else if (leaderId) {
          e.setDynamicProperty(S.K.herdLeader, leaderId);
          try {
            e.addTag("hs_herd");
          } catch {
            // ignore
          }
        }
      } catch (e) {
        logError("spawnHerd", e);
      }
    }
    // A foal stays close to its mother in the herd.
    if (leaderId && Math.random() < 0.6) {
      try {
        const foal = dim.spawnEntity(`hs:${br.id}`, { x, y, z });
        try {
          foal.triggerEvent("minecraft:entity_born");
        } catch {
          // ignore
        }
        foal.setDynamicProperty(S.K.mother, leaderId);
        foal.setDynamicProperty(S.K.herdLeader, leaderId);
        try {
          foal.addTag("hs_herd");
        } catch {
          // ignore
        }
      } catch (e) {
        logError("spawnFoal", e);
      }
    }
  }
}

export function onHurt(ev: any): void {
  const h = ev.hurtEntity;
  if (!S.isHorseEntity(h)) return;
  S.assignTrait(h);
  const dmg = ev.damageSource;
  const attacker = dmg?.damagingEntity;
  // Shy horses bolt away from whoever hurt them.
  if (attacker && S.traitOf(h).id === "shy" && !S.isTamed(h) && !h.hasTag("hs_downed") && Math.random() < 0.7) {
    panic(h, attacker.location);
  }
  if (attacker && attacker.typeId === "minecraft:player") {
    AI.recordHit(h, attacker.id);
  }
  const cause = String(dmg?.cause ?? "").toLowerCase();
  if (cause === "fall" || cause === "falldamage" || cause === "fall_damage") {
    S.setNum(h, S.K.fellAt, Date.now());
  }
  if (attacker && attacker.typeId === "minecraft:player" && S.isTamed(h)) {
    const cur = S.bondOf(h);
    S.setNum(h, S.K.trust, Math.max(0, cur - 0.5));
    try {
      const p = attacker as any;
      if (p.onScreenDisplay && Math.floor(cur) > Math.floor(S.bondOf(h))) {
        p.onScreenDisplay.setActionBar(`💔 Доверие снизилось: ${S.bondStars(S.bondLevel(h))}`);
      }
    } catch {
      // ignore
    }
  }
}

export function onDie(ev: any): void {
  const dead = ev.deadEntity;
  if (!S.isHorseEntity(dead)) return;
  if (dead.hasTag("hs_downed")) return;
  if (S.isBaby(dead)) return;
  if (!S.isTamed(dead)) return;
  const src = ev.damageSource;
  const killer = src?.damagingEntity;
  const byZombie = !!killer && S.ZOMBIE_TYPES.includes(killer.typeId);
  try {
    const loc = dead.location;
    const dim = dead.dimension;
    const repl = dim.spawnEntity(dead.typeId, loc);
    try {
      repl.triggerEvent("hs:spawn_tame_adult");
    } catch {
      // ignore
    }
    S.markTamed(repl);
    repl.setDynamicProperty(S.K.tamed, true);
    const keys = [S.K.trust, S.K.trait, S.K.parents, S.K.shoe, S.K.shoeDura, S.K.orig, S.K.mode];
    for (const key of keys) {
      const v = dead.getDynamicProperty(key);
      if (v !== undefined) {
        try {
          repl.setDynamicProperty(key, v as any);
        } catch {
          // ignore
        }
      }
    }
    if (dead.nameTag) repl.nameTag = dead.nameTag;
    if (byZombie) {
      repl.setDynamicProperty(S.K.infected, true);
      if (!repl.getDynamicProperty(S.K.orig)) {
        repl.setDynamicProperty(S.K.orig, dead.typeId);
      }
    }
    S.setNum(repl, S.K.downed, Date.now() + 60000);
    repl.addTag("hs_downed");
    try {
      const hp: any = repl.getComponent("minecraft:health");
      if (hp) hp.setCurrentValue(1);
      repl.addEffect("slowness", 200, { amplifier: 10, showParticles: false });
    } catch {
      // ignore
    }
    dim.spawnParticle("minecraft:villager_happy", { x: loc.x, y: loc.y + 1.2, z: loc.z });
    dim.playSound("mob.horse.death", loc);
  } catch {
    // ignore
  }
}

function tickFollow(): void {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);
    let list: any[] = [];
    try {
      list = dim.getEntities({ tags: ["hs_follow"] });
    } catch {
      continue;
    }
    for (const h of list) {
      if (h.hasTag("hs_downed") || S.isBaby(h)) continue;
      const mode = h.getDynamicProperty(S.K.mode) as string | undefined;
      if (mode !== "follow" || !S.isTamed(h)) {
        h.removeTag("hs_follow");
        continue;
      }
      if (S.isRidden(h)) continue;
      const ownerId = h.getDynamicProperty(S.K.owner) as string | undefined;
      if (!ownerId) continue;
      let owner: any;
      try {
        owner = world.getEntity(ownerId);
      } catch {
        owner = undefined;
      }
      if (!owner || owner.dimension.id !== dim.id) continue;
      const dx = owner.location.x - h.location.x;
      const dz = owner.location.z - h.location.z;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > 5 && d < 40) {
        try {
          h.teleport({ x: h.location.x + (dx / d) * 0.7, y: owner.location.y > h.location.y + 1.2 ? owner.location.y : h.location.y, z: h.location.z + (dz / d) * 0.7 });
        } catch {
          // ignore
        }
      }
    }
  }
}

function tickShoes(): void {
  for (const p of world.getAllPlayers()) {
    const h = mountOf(p);
    if (!h || !S.isHorseEntity(h)) continue;
    const shoeId = h.getDynamicProperty(S.K.shoe) as string | undefined;
    if (!shoeId || !S.SHOES[shoeId]) continue;
    if (S.speedHorizontal(h) > 0.15) {
      let dura = S.getNum(h, S.K.shoeDura, S.SHOES[shoeId].durability);
      dura -= 1;
      if (dura <= 0) {
        h.setDynamicProperty(S.K.shoe, undefined);
        h.setDynamicProperty(S.K.shoeDura, undefined);
        try {
          p.onScreenDisplay.setActionBar("🔨 Подкова износилась и сломалась!");
          p.playSound("random.break");
        } catch {
          // ignore
        }
      } else {
        S.setNum(h, S.K.shoeDura, dura);
      }
    }
  }
}

export function startSystems(): void {
  initWeather();
  initChatCall();

  system.runInterval(() => safeTick("tickRiders", tickRiders), 10);

  system.runInterval(() => {
    safeTick("tickLasso", tickLasso);
    safeTick("tickDowned", tickDowned);
    safeTick("tickFollow", tickFollow);
    safeTick("tickShoes", tickShoes);
  }, 10);

  system.runInterval(() => safeTick("tickFlight", tickFlight), 2);

  system.runInterval(() => safeTick("tickCarts", tickCarts), 2);

  system.runInterval(() => safeTick("tickFoalFlight", tickFoalFlight), 5);

  // v1.8: the brain runs every 10 ticks with its own LOD and hysteresis.
  system.runInterval(() => safeTick("tickBehavior", tickBehavior), 10);

  system.runInterval(() => safeTick("tickHerd", tickHerd), 60);

  system.runInterval(() => safeTick("tickTraders", tickTraders), 10);

  system.runInterval(() => safeTick("tickZombies", tickZombies), 20);

  system.runInterval(() => {
    safeTick("tickCare", tickCare);
    safeTick("trySpawnHerd", trySpawnHerd);
  }, 100);

  system.runInterval(() => safeTick("tickQuests", tickQuests), 20);

  system.runInterval(() => safeTick("tickCrops", tickCrops), 100);

  system.runInterval(() => safeTick("tickStructures", tickStructures), 200);

  // v2.0: living world events (Black Herd raid, great herd, fair, full moon, wagon train, thieves camp).
  system.runInterval(() => safeTick("tickEvents", tickEvents), 40);
}

export function showBondChange(p: any, h: any, oldLevel: number): void {
  const lvl = S.bondLevel(h);
  if (lvl !== oldLevel) {
    const txt = lvl > oldLevel ? `💖 Доверие выросло: ${S.bondStars(lvl)}` : `💔 Доверие упало: ${S.bondStars(lvl)}`;
    try {
      p.onScreenDisplay.setActionBar(txt);
    } catch {
      // ignore
    }
  }
}

export { MYTHICAL_BREEDS };
