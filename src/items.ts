import { world, system } from "@minecraft/server";
import { MYTHICAL_BREEDS, breedOfEntity, getBreed } from "./breeds";
import * as S from "./state";
import { openHorseMenu, openTraderMenu, openFarrierMenu, showScroll } from "./ui";
import { showBondChange } from "./systems";
import { openQuestMenu, questEvent } from "./quests";
import { openNameBookMenu, openCartMenu, equipVeltrap, syncHorseVisuals } from "./extras";
import { grant, recordTamedBreed } from "./achievements";
import { logError } from "./diag";
import { cureCold, isCold } from "./behavior";
import * as AI from "./ai";
import { useOldMap } from "./events";

const BREEDING_FOODS = new Set(["hs:oat_mash", "minecraft:golden_carrot", "hs:sugar_cube", "hs:sweet_carrot", "hs:grain_mix"]);

function consumeHeld(player: any, itemStack: any): void {
  try {
    const inv = player.getComponent("minecraft:inventory")?.container;
    const idx = player.selectedSlotIndex;
    const cur = inv?.getItem(idx);
    if (cur && cur.typeId === itemStack.typeId) {
      if (cur.amount > 1) {
        cur.amount -= 1;
        inv.setItem(idx, cur);
      } else {
        inv.setItem(idx, undefined);
      }
    }
  } catch {
    // ignore
  }
}

function favoriteOf(h: any): string {
  const br = breedOfEntity(h.typeId);
  if (br) return br.favorite;
  return S.BREED_FOOD[h.typeId] ?? "minecraft:apple";
}

function tryBreed(player: any, h: any, itemId: string): boolean {
  if (!BREEDING_FOODS.has(itemId)) return false;
  if (S.isBaby(h) || h.hasTag("hs_downed")) return false;
  if (!S.isTamed(h)) return false;
  const now = Date.now();
  const other = player.dimension
    .getEntities({ location: h.location, maxDistance: 6, families: ["horse"] })
    .find((e: any) => {
      if (e.id === h.id || S.isBaby(e) || !S.isTamed(e) || e.hasTag("hs_downed")) return false;
      if (e.typeId === "minecraft:mule" || e.typeId === "minecraft:donkey") return false;
      const t = S.getNum(e, "hs:bred_ready", 0);
      return now - t < 20000 && now - t > 1000;
    });
  if (other) {
    // vanilla-style 50/50 breed inheritance without hybrids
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
      z: (h.location.z + other.location.z) / 2,
    };
    try {
      const baby = player.dimension.spawnEntity(childType, loc);
      try {
        baby.triggerEvent("minecraft:entity_born");
      } catch {
        // ignore
      }
      baby.setDynamicProperty(S.K.parents, `${S.entityName(other)} (${S.breedLabel(other)}) + ${S.entityName(h)} (${S.breedLabel(h)})`);
      // Foals follow their mother (the horse that was fed first / second).
      try {
        baby.setDynamicProperty(S.K.mother, other.id);
      } catch (e) {
        logError("setMother", e);
      }
      S.assignTrait(baby);
      player.playSound("mob.horse.breath");
      player.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.3, z: loc.z });
      player.onScreenDisplay.setActionBar(`🐴 Родился жеребёнок: ${S.breedLabel(baby)}!`);
      grant(player, "breeder");
    } catch {
      // ignore
    }
    other.setDynamicProperty("hs:bred_ready", undefined);
    h.setDynamicProperty("hs:bred_ready", undefined);
    return true;
  }
  h.setDynamicProperty("hs:bred_ready", Date.now());
  player.onScreenDisplay.setActionBar("💞 Лошадь готова к жеребёнку — покорми так же вторую лошадь рядом.");
  return false;
}

function feedHorse(player: any, h: any, itemStack: any): boolean {
  const id = itemStack.typeId;
  const downed = h.hasTag("hs_downed");
  if (downed) {
    if (!S.FOODS[id] && id !== "minecraft:golden_apple") {
      player.onScreenDisplay.setActionBar("⭐ Лошадь ослаблена — покорми её едой или золотым яблоком!");
      return true;
    }
    try {
      const hp: any = h.getComponent("minecraft:health");
      if (hp) hp.setCurrentValue(Math.max(1, hp.effectiveMax / 2));
      h.removeTag("hs_downed");
      h.setDynamicProperty(S.K.downed, undefined);
      h.setDynamicProperty(S.K.infected, undefined);
      h.removeEffect("slowness");
      h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      player.playSound("mob.horse.ambient");
      player.onScreenDisplay.setActionBar(`💖 ${S.entityName(h)} встала! Жизни восстановлены наполовину.`);
      questEvent(player, "save");
      consumeHeld(player, itemStack);
    } catch {
      // ignore
    }
    return true;
  }
  // cure zombie horse
  if (h.typeId === "minecraft:zombie_horse" && (id === "minecraft:golden_apple" || id === "hs:oat_mash")) {
    try {
      const orig = (h.getDynamicProperty(S.K.orig) as string | undefined) ?? "minecraft:horse";
      const loc = h.location;
      const nameTag = h.nameTag;
      const trust = S.getNum(h, S.K.trust, 1);
      const cured = h.dimension.spawnEntity(orig, loc);
      try {
        cured.triggerEvent("hs:spawn_tame_adult");
      } catch {
        // ignore
      }
      S.markTamed(cured);
      cured.setDynamicProperty(S.K.tamed, true);
      S.setNum(cured, S.K.trust, trust);
      if (nameTag) cured.nameTag = nameTag;
      h.remove();
      consumeHeld(player, itemStack);
      player.dimension.spawnParticle("minecraft:villager_happy", { x: loc.x, y: loc.y + 1.2, z: loc.z });
      player.playSound("mob.horse.ambient");
      player.onScreenDisplay.setActionBar(`✨ Зомби-лошадь исцелена: ${S.breedLabel(cured)}!`);
    } catch {
      // ignore
    }
    return true;
  }
  // Herbs cure a cold at once.
  if (id === "hs:herb_bundle" && isCold(h)) {
    try {
      cureCold(h, "herb");
      player.playSound("mob.horse.eat");
      player.onScreenDisplay.setActionBar(`🌿 ${S.entityName(h)} вылечилась пучком трав!`);
      consumeHeld(player, itemStack);
    } catch {
      // ignore
    }
    return true;
  }
  const food = S.FOODS[id];
  if (!food) return false;
  // breeding (tamed adults)
  if (tryBreed(player, h, id)) {
    consumeHeld(player, itemStack);
    return true;
  }
  try {
    const hp: any = h.getComponent("minecraft:health");
    if (hp && hp.currentValue < hp.effectiveMax) hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + food.heal));
    S.setNum(h, S.K.stamina, Math.min(100, S.getNum(h, S.K.stamina, 100) + (food.stamina ?? 15)));
    S.setNum(h, S.K.thirst, Math.min(100, S.getNum(h, S.K.thirst, 100) + (food.thirst ?? 6)));
    if (S.isBaby(h)) {
      S.setNum(h, S.K.foalFed, S.getNum(h, S.K.foalFed, 0) + 1);
    }
    h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
    player.playSound("mob.horse.eat");
    consumeHeld(player, itemStack);
    questEvent(player, "feed");
    if (S.isTamed(h)) {
      recordTamedBreed(player, breedOfEntity(h.typeId)?.id);
      const fav = favoriteOf(h);
      const oldLevel = S.bondLevel(h);
      let gain = fav === id ? food.bond * 2 : food.bond;
      // v1.8 memory: a favourite treat is remembered and clears a grudge at once.
      if (fav === id) AI.recordFavorite(h, player.id);
      // Saving a horse within 60 seconds after a fall gives a big, lasting boost.
      const fellAt = S.getNum(h, S.K.fellAt, 0);
      if (fellAt > 0 && Date.now() - fellAt < 60000) {
        AI.recordSaved(h, player.id);
        S.setNum(h, S.K.fellAt, 0);
        gain += 1.5;
        player.onScreenDisplay.setActionBar(`💖 ${S.entityName(h)} запомнила спасение после падения! Доверие выросло.`);
      }
      S.setNum(h, S.K.trust, Math.min(5, S.bondOf(h) + gain));
      if (!h.getDynamicProperty(S.K.owner)) h.setDynamicProperty(S.K.owner, player.id);
      showBondChange(player, h, oldLevel);
    } else {
      S.setNum(h, S.K.trust, Math.min(4.9, S.bondOf(h) + food.bond * (favoriteOf(h) === id ? 2 : 1) * 0.6));
      player.onScreenDisplay.setActionBar(`🐴 ${S.breedLabel(h)} привыкает к тебе: ${S.bondStars(S.bondLevel(h))} (садись верхом, чтобы приручить)`);
    }
  } catch {
    // ignore
  }
  return true;
}

export function onInteractEntity(ev: any): void {
  const player = ev.player;
  const target = ev.target;
  if (!player || !target) return;
  try {
    if (target.typeId === "hs:trader") {
      if (!player.isSneaking) system.run(() => openTraderMenu(player));
      return;
    }
    if (target.typeId === "hs:farrier") {
      if (!player.isSneaking) system.run(() => openFarrierMenu(player));
      return;
    }
    if (target.typeId === "hs:cart") {
      if (!player.isSneaking) system.run(() => openCartMenu(player, target));
      return;
    }
    if (!S.isHorseEntity(target)) return;
    S.assignTrait(target);
    if (player.isSneaking) {
      system.run(() => openHorseMenu(player, target));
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
    // ignore
  }
}

function releaseLasso(player: any): boolean {
  let released = false;
  try {
    const list = player.dimension.getEntities({ tags: ["hs_lassoed"] });
    for (const e of list) {
      if (e.getDynamicProperty(S.K.lassoBy) === player.id) {
        e.removeTag("hs_lassoed");
        e.setDynamicProperty(S.K.lassoBy, undefined);
        released = true;
      }
    }
  } catch {
    // ignore
  }
  if (released) {
    player.playSound("random.bow");
    player.onScreenDisplay.setActionBar("🪢 Лассо ослаблено.");
  }
  return released;
}

function useLasso(player: any): void {
  if (releaseLasso(player)) return;
  let hits: any[] = [];
  try {
    hits = player.getEntitiesFromViewDirection({ maxDistance: 14 });
  } catch {
    hits = [];
  }
  for (const hit of hits) {
    const e = hit.entity;
    if (!e || S.LASSO_DENY.has(e.typeId)) continue;
    if (S.HORSE_TYPES.has(e.typeId)) return;
    if (!S.LASSO_ALLOW.includes(e.typeId)) continue;
    try {
      e.addTag("hs_lassoed");
      e.setDynamicProperty(S.K.lassoBy, player.id);
      if (S.ZOMBIE_TYPES.includes(e.typeId)) questEvent(player, "zombie");
      player.playSound("random.bow");
      player.onScreenDisplay.setActionBar("🪢 Поймано! Используй лассо снова, чтобы отпустить.");
    } catch {
      // ignore
    }
    return;
  }
  player.onScreenDisplay.setActionBar("🪢 Цель не найдена (или её нельзя поймать).");
  player.playSound("random.bow");
}

function cycleGait(player: any, h: any): void {
  const g = (Math.round(S.getNum(h, S.K.gait, 1)) + 1) % 4;
  S.setNum(h, S.K.gait, g);
  player.playSound("random.click");
  player.onScreenDisplay.setActionBar(`🏇 Аллюр: ${S.GAIT_NAMES[g]}`);
}

function tryRam(player: any, h: any): void {
  const br = breedOfEntity(h.typeId);
  const heavy = br && (br.perk === "ram" || br.id === "andalusian");
  if (!heavy) return;
  let list: any[] = [];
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
    if (S.HORSE_TYPES.has(e.typeId) || e.typeId === "hs:cart" || e.typeId === "hs:carriage" || e.typeId === "hs:plow") continue;
    const dx = e.location.x - h.location.x;
    const dz = e.location.z - h.location.z;
    const dot = dx * fx + dz * fz;
    if (dot < 0.5) continue;
    try {
      e.applyKnockback({ x: (dx / Math.max(1, dot)) * 1.6 + fx * 1.2, z: (dz / Math.max(1, dot)) * 1.6 + fz * 1.2 }, 0.5);
      e.applyDamage(6, { cause: "entityAttack", damagingEntity: player });
      hit = true;
    } catch {
      // ignore
    }
  }
  if (hit) {
    h.dimension.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x + fx * 1.5, y: h.location.y + 1, z: h.location.z + fz * 1.5 });
    player.playSound("mob.horse.attack");
  }
}

function useHorn(player: any): void {
  const dim = player.dimension;
  let bound: any | undefined;
  try {
    bound = dim.getEntities({ location: player.location, maxDistance: 96, families: ["horse"] }).find((e: any) => {
      const br = breedOfEntity(e.typeId);
      return br && br.mythical && S.isTamed(e);
    });
  } catch {
    bound = undefined;
  }
  if (bound) {
    try {
      const rot = player.getRotation().y * (Math.PI / 180);
      bound.teleport({ x: player.location.x - Math.sin(rot) * 3, y: player.location.y, z: player.location.z + Math.cos(rot) * 3 });
      dim.spawnParticle("minecraft:villager_happy", bound.location);
      player.playSound("raid.horn");
      player.onScreenDisplay.setActionBar(`✨ ${S.entityName(bound)} призвана Рогом!`);
    } catch {
      // ignore
    }
    return;
  }
  const br = MYTHICAL_BREEDS[Math.floor(Math.random() * MYTHICAL_BREEDS.length)];
  try {
    const rot = player.getRotation().y * (Math.PI / 180);
    const loc = { x: player.location.x - Math.sin(rot) * 4, y: player.location.y, z: player.location.z + Math.cos(rot) * 4 };
    const e = dim.spawnEntity(`hs:${br.id}`, loc);
    S.assignTrait(e);
    S.markTamed(e);
    e.setDynamicProperty(S.K.tamed, true);
    e.setDynamicProperty(S.K.owner, player.id);
    S.setNum(e, S.K.trust, 3);
    dim.spawnParticle("minecraft:villager_happy", loc);
    player.playSound("raid.horn");
    player.onScreenDisplay.setActionBar(`✨ Рог призвал: ${br.name.ru}!`);
  } catch {
    // ignore
  }
}

function useCart(player: any, itemId: string): void {
  const entityId = itemId === "hs:cart" ? "hs:cart" : itemId === "hs:carriage" ? "hs:carriage" : "hs:plow";
  try {
    const loc = player.location;
    const cart = player.dimension.spawnEntity(entityId, { x: loc.x, y: loc.y, z: loc.z });
    const riding = player.getComponent("minecraft:riding") as any;
    let horse = riding?.entityRidingOn;
    if (!horse || !S.isHorseEntity(horse)) {
      horse = player.dimension
        .getEntities({ location: loc, maxDistance: 8, families: ["horse"] })
        .find((h: any) => S.isTamed(h));
    }
    if (horse) {
      horse.setDynamicProperty("hs:pull", cart.id);
      try {
        horse.addTag("hs_pulling");
      } catch (e) {
        logError("cartTag", e);
      }
      player.onScreenDisplay.setActionBar(`🛞 ${S.entityName(cart)} прицеплена к лошади.`);
      grant(player, "cart");
    } else {
      player.onScreenDisplay.setActionBar("🛞 Повозка поставлена. Подойди с приручённой лошадью и используй предмет снова, чтобы прицепить.");
    }
    player.playSound("block.wood.place");
  } catch {
    // ignore
  }
}

export function onItemUse(ev: any): void {
  const player = ev.source;
  const itemStack = ev.itemStack;
  if (!player || !itemStack) return;
  const id = itemStack.typeId;
  try {
    if (id === "hs:whip") {
      const riding = player.getComponent("minecraft:riding") as any;
      const h = riding?.entityRidingOn;
      if (h && S.isHorseEntity(h)) {
        cycleGait(player, h);
        tryRam(player, h);
      } else {
        const near = player.dimension
          .getEntities({ location: player.location, maxDistance: 6, families: ["horse"] })
          .find((e: any) => S.isTamed(e));
        if (near) cycleGait(player, near);
        else player.onScreenDisplay.setActionBar("🪢 Хлыст работает с лошадью верхом.");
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
      system.run(() => showScroll(player));
      return;
    }
    if (id.startsWith("hs:map_")) {
      if (useOldMap(player, id)) system.run(() => showScroll(player, "maps"));
      return;
    }
    if (id === "hs:contract_book") {
      system.run(() => openQuestMenu(player));
      return;
    }
    if (id === "hs:name_book") {
      system.run(() => openNameBookMenu(player));
      return;
    }
    if (id === "hs:saddle_lamp") {
      const near = player.dimension
        .getEntities({ location: player.location, maxDistance: 8, families: ["horse"] })
        .find((e: any) => S.isTamed(e));
      if (near) {
        near.setDynamicProperty(S.K.lamp, true);
        syncHorseVisuals(near);
        consumeHeld(player, itemStack);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`💡 Фонарь закреплён на седле: ${S.entityName(near)}`);
      } else {
        player.onScreenDisplay.setActionBar("💡 Нужна приручённая лошадь рядом.");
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

export { getBreed };
