import { world, ItemStack, BlockPermutation } from "@minecraft/server";
import * as S from "./state";

const CROPS: Record<string, { stages: number }> = {
  "hs:oat_crop": { stages: 4 },
  "hs:clover_plant": { stages: 3 },
  "hs:sweet_carrot_crop": { stages: 4 },
};

// Crops grow stage by stage. The stage is stored in the block state hs:growth.
export function tickCrops(): void {
  for (const p of world.getAllPlayers()) {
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

const GRASS_DROP: Record<string, number> = {
  "minecraft:short_grass": 0.1,
  "minecraft:grass": 0.1,
  "minecraft:tall_grass": 0.2,
  "minecraft:fern": 0.1,
  "minecraft:large_fern": 0.2,
};

export function onBreakBlock(ev: any): void {
  const b = ev.block;
  if (!b) return;
  const chance = GRASS_DROP[b.typeId];
  if (!chance) return;
  if (Math.random() > chance) return;
  try {
    b.dimension.spawnItem(new ItemStack("hs:oat_seeds", 1), { x: b.location.x + 0.5, y: b.location.y + 0.3, z: b.location.z + 0.5 });
  } catch {
    // ignore
  }
}

export function onInteractBlock(ev: any): void {
  const p = ev.player;
  const b = ev.block;
  if (!p || !b || b.typeId !== "hs:hitching_post") return;
  try {
    const horses = b.dimension
      .getEntities({ location: b.location, maxDistance: 5, families: ["horse"] })
      .filter((h: any) => S.isTamed(h) && !S.isRidden(h));
    const h = horses[0];
    if (!h) {
      p.onScreenDisplay.setActionBar("🐴 Рядом нет приручённой лошади для привязи.");
      return;
    }
    h.setDynamicProperty(S.K.mode, "stay");
    h.setDynamicProperty(S.K.tether, `${b.location.x},${b.location.y + 1},${b.location.z}`);
    h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.3, z: h.location.z });
    p.playSound("mob.horse.leather");
    p.onScreenDisplay.setActionBar(`🐴 ${S.entityName(h)} привязана к перекладине.`);
  } catch {
    // ignore
  }
}
