import { world, ItemStack, BlockPermutation } from "@minecraft/server";
import * as S from "./state";
import { addCommand } from "./ai";
import { onBellRing } from "./behavior";
import { onAltarInteract } from "./events";

const CROPS: Record<string, { stages: number }> = {
  "hs:oat_crop": { stages: 4 },
  "hs:clover_plant": { stages: 3 },
  "hs:sweet_carrot_crop": { stages: 4 },
  "hs:rye_crop": { stages: 4 },
  "hs:barley_crop": { stages: 4 },
  "hs:sunflower_crop": { stages: 4 },
};

// Crops grow stage by stage. The stage is stored in the block state hs:growth.
// v1.6: the area is scanned in 4 slices (one slice per call), so each tick
// checks about 4x fewer blocks while the whole field still grows.
let cropSlice = 0;
export function tickCrops(): void {
  const slice = cropSlice;
  cropSlice = (cropSlice + 1) % 4;
  for (const p of world.getAllPlayers()) {
    const dim = p.dimension;
    const bx = Math.floor(p.location.x);
    const by = Math.floor(p.location.y);
    const bz = Math.floor(p.location.z);
    for (let dx = -8; dx <= 8; dx++) {
      if (((dx + 8) & 3) !== slice) continue;
      for (let dz = -8; dz <= 8; dz++) {
        for (let dy = -1; dy <= 2; dy++) {
          try {
            const b = dim.getBlock({ x: bx + dx, y: by + dy, z: bz + dz });
            if (!b) continue;
            const info = CROPS[b.typeId];
            if (!info) continue;
            let st: any;
            try {
              st = b.permutation.getState("hs:growth" as any);
            } catch {
              continue;
            }
            if (typeof st !== "number" || st >= info.stages - 1) continue;
            if (Math.random() > 0.22) continue;
            const next = st + 1;
            dim.setBlockPermutation({ x: bx + dx, y: by + dy, z: bz + dz }, BlockPermutation.resolve(b.typeId, { "hs:growth": next } as any));
            if (next === info.stages - 1 && Math.random() < 0.5) {
              dim.spawnParticle("minecraft:villager_happy", { x: bx + dx + 0.5, y: by + dy + 0.6, z: bz + dz + 0.5 });
            }
          } catch {
            // ignore
          }
        }
      }
    }
  }
}

// v1.7: grass can give seeds of any field crop (oats, rye, barley, sunflower).
const GRASS_DROPS: [string, number][] = [
  ["hs:oat_seeds", 0.10],
  ["hs:rye_seeds", 0.06],
  ["hs:barley_seeds", 0.06],
  ["hs:sunflower_seeds", 0.04],
];

const GRASS_BLOCKS = new Set([
  "minecraft:short_grass",
  "minecraft:grass",
  "minecraft:tall_grass",
  "minecraft:fern",
  "minecraft:large_fern",
]);

export function onBreakBlock(ev: any): void {
  const b = ev.block;
  if (!b) return;
  if (!GRASS_BLOCKS.has(b.typeId)) return;
  let total = 0;
  for (const [, chance] of GRASS_DROPS) total += chance;
  total = Math.min(1, total);
  if (Math.random() > total) return;
  let roll = Math.random() * total;
  let seed = GRASS_DROPS[0][0];
  for (const [id, chance] of GRASS_DROPS) {
    if (roll < chance) {
      seed = id;
      break;
    }
    roll -= chance;
  }
  try {
    b.dimension.spawnItem(new ItemStack(seed, 1), { x: b.location.x + 0.5, y: b.location.y + 0.3, z: b.location.z + 0.5 });
  } catch {
    // ignore
  }
}

const ENCH_RU: Record<string, string> = {
  protection: "Защита",
  fire_protection: "Огнеупорность",
  feather_falling: "Невесомость",
  projectile_protection: "Защита от снарядов",
  blast_protection: "Защита от взрывов",
  thorns: "Шипы",
  unbreaking: "Прочность",
};

function applyAnvilEnchant(p: any, b: any): void {
  try {
    const inv = p.getComponent("minecraft:inventory")?.container;
    const held = inv?.getItem(p.selectedSlotIndex);
    if (!held) return;
    const enchComp: any = held.getComponent("minecraft:enchantable");
    const list: any[] = enchComp && typeof enchComp.getEnchantments === "function" ? enchComp.getEnchantments() : [];
    if (list.length === 0) return;
    const horses = b.dimension
      .getEntities({ location: b.location, maxDistance: 6, families: ["horse"] })
      .filter((h: any) => S.isTamed(h));
    const h = horses.find((e: any) => {
      try {
        const hi: any = e.getComponent("minecraft:inventory");
        return !!hi?.container?.getItem?.(1);
      } catch {
        return false;
      }
    });
    if (!h) {
      p.onScreenDisplay.setActionBar("⚒ Нужна приручённая лошадь в броне рядом с наковальней.");
      return;
    }
    const pick = list[0];
    const id = String(pick?.type?.id ?? pick?.id ?? "protection");
    const lvl = Math.max(1, Math.min(3, Number(pick?.level ?? 1)));
    let cur: any[] = [];
    try {
      const raw = h.getDynamicProperty(S.K.armorEnch) as string | undefined;
      if (raw) {
        const a = JSON.parse(raw);
        if (Array.isArray(a)) cur = a;
      }
    } catch {
      cur = [];
    }
    const ex = cur.find((e: any) => e.id === id);
    if (ex) {
      if (ex.lvl >= 3) {
        p.onScreenDisplay.setActionBar(`⚒ У брони уже максимум: ${ENCH_RU[id] ?? id} 3 ур.`);
        return;
      }
      ex.lvl = Math.min(3, ex.lvl + 1);
    } else {
      if (cur.length >= 3) {
        p.onScreenDisplay.setActionBar("⚒ У брони уже 3 зачарования.");
        return;
      }
      cur.push({ id, lvl });
    }
    h.setDynamicProperty(S.K.armorEnch, JSON.stringify(cur));
    if (held.amount > 1) {
      held.amount -= 1;
      inv.setItem(p.selectedSlotIndex, held);
    } else {
      inv.setItem(p.selectedSlotIndex, undefined);
    }
    p.playSound("random.anvil_use");
    b.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
    p.onScreenDisplay.setActionBar(`⚒ Броня усилена: ${ENCH_RU[id] ?? id} ${ex ? ex.lvl : lvl} ур.`);
  } catch {
    // ignore
  }
}

export function onInteractBlock(ev: any): void {
  const p = ev.player;
  const b = ev.block;
  if (!p || !b) return;
  if (String(b.typeId).includes("anvil")) {
    applyAnvilEnchant(p, b);
    return;
  }
  // v1.8: a village bell gathers tamed horses near their home or hitch post.
  if (b.typeId === "minecraft:bell") {
    try {
      onBellRing(p, b);
    } catch {
      // ignore
    }
    return;
  }
  if (b.typeId === "hs:feed_trough") {
    try {
      const horses = b.dimension
        .getEntities({ location: b.location, maxDistance: 10, families: ["horse"] })
        .filter((h: any) => S.isTamed(h) && !S.isBaby(h));
      if (horses.length === 0) {
        p.onScreenDisplay.setActionBar("🏠 Рядом нет приручённых лошадей, чтобы сделать кормушку домом.");
        return;
      }
      const home = `${b.location.x},${b.location.y + 1},${b.location.z}`;
      for (const h of horses) {
        h.setDynamicProperty(S.K.home, home);
        if (h.getDynamicProperty(S.K.mode) === "follow" || !h.getDynamicProperty(S.K.mode)) S.setMode(h, "stay");
        h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.4, z: h.location.z });
      }
      p.playSound("random.orb");
      p.onScreenDisplay.setActionBar(`🏠 Кормушка стала домом для ${horses.length} лош. Лошади сами вернутся сюда.`);
    } catch {
      // ignore
    }
    return;
  }
  // v2.0: altars of the story places start rituals and arena waves.
  if (String(b.typeId).startsWith("hs:altar_")) {
    onAltarInteract(p, b);
    return;
  }
  if (b.typeId !== "hs:hitching_post") return;
  try {
    const horses = b.dimension
      .getEntities({ location: b.location, maxDistance: 5, families: ["horse"] })
      .filter((h: any) => S.isTamed(h) && !S.isRidden(h));
    const h = horses[0];
    if (!h) {
      p.onScreenDisplay.setActionBar("🐴 Рядом нет приручённой лошади для привязи.");
      return;
    }
    S.setMode(h, "stay");
    h.setDynamicProperty(S.K.tether, `${b.location.x},${b.location.y + 1},${b.location.z}`);
    h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
    addCommand(h, "stay");
    p.playSound("mob.horse.leather");
    p.onScreenDisplay.setActionBar(`🐴 ${S.entityName(h)} привязана к перекладине.`);
  } catch {
    // ignore
  }
}
