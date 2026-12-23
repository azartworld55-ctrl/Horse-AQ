// Shared fixtures for the headless UI checks and tests. Works on the bundle
// produced by tools/ui_harness/build.mjs (fake @minecraft/server).
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, "../..");
export const DLOC = { x: 0, y: 64, z: 0 };

export async function loadHarness() {
  const url = pathToFileURL(path.join(ROOT, "out/ui_harness/bundle.mjs")).href;
  return import(url);
}

// Fresh world: one player "Игрок" with 100 emeralds, a trader NPC and two
// horses on a virtual lead (lot). Returns handles for the tests.
export function setupWorld(H, opts = {}) {
  const { __mock, __ui, makePlayer, makeEntity } = H;
  __mock.reset();
  __ui.reset();
  const dim = __mock.dimension ?? H.__dimensions.overworld;
  const player = makePlayer({
    id: "p1",
    name: "Игрок",
    dimension: dim,
    location: DLOC,
    items: [
      ["minecraft:emerald", opts.emeralds ?? 100],
      ["minecraft:apple", 3],
    ],
  });
  let trader = null;
  let lot = [];
  if (opts.trader !== false) {
    trader = makeEntity({
      id: "trader1",
      typeId: "hs:trader",
      dimension: dim,
      location: { x: 2, y: 64, z: 2 },
      nameTag: "Бродячий Коновод",
    });
    lot = [
      makeEntity({
        id: "lot1",
        typeId: "hs:shire",
        dimension: dim,
        location: { x: 4, y: 64, z: 2 },
        nameTag: "",
        tags: ["hs_lead"],
        dynamic: { "hs:trader": "trader1", "hs:trust": 1.5, "hs:mood": "calm", "hs:trait": "calm" },
      }),
      makeEntity({
        id: "lot2",
        typeId: "hs:mustang",
        dimension: dim,
        location: { x: 4, y: 64, z: -2 },
        nameTag: "",
        tags: ["hs_lead"],
        dynamic: { "hs:trader": "trader1", "hs:trust": 1.2, "hs:mood": "calm", "hs:trait": "brave" },
      }),
    ];
  }
  return { player, trader, lot, dim };
}

// Player's own tamed horse with gear, inventory items and saddle bags.
export function addOwnedHorse(H, ws, opts = {}) {
  const { makeEntity } = H;
  const horse = makeEntity({
    id: opts.id ?? "h1",
    typeId: opts.typeId ?? "hs:arabian",
    dimension: ws.dim,
    location: opts.location ?? { x: 3, y: 64, z: 0 },
    nameTag: opts.nameTag ?? "Ветер",
    tamedComponent: true,
    items: opts.items ?? [
      ["hs:saddle_pack", 1],
      ["hs:oats", 5],
      ["minecraft:saddle", 1],
    ],
    dynamic: {
      "hs:owner": ws.player.id,
      "hs:tamed": true,
      "hs:trust": 3,
      "hs:mood": "calm",
      "hs:trait": "calm",
      "hs:xp_speed": 14,
      "hs:stamina": 80,
      "hs:thirst": 70,
      "hs:shoe": "hs:iron_horseshoe",
      "hs:shoe_dura": 500,
      "hs:veltrap": 2,
      "hs:cmd": JSON.stringify(["follow", "stay"]),
      "hs:mem": JSON.stringify([{ k: "tamed", p: ws.player.id, t: Date.now() - 60000 }]),
      "hs:bags": opts.bags ?? JSON.stringify([
        { id: "hs:oats", n: 10 },
        { id: "minecraft:emerald", n: 5 },
        { id: "hs:clover", n: 4 },
      ]),
      ...(opts.dynamic ?? {}),
    },
  });
  ws.horse = horse;
  return horse;
}

// Simple inventory count helper (uses the mock container directly).
export function invCount(player, typeId) {
  const c = player.getComponent("minecraft:inventory").container;
  let n = 0;
  for (let i = 0; i < c.size; i++) {
    const it = c.getItem(i);
    if (it && it.typeId === typeId) n += it.amount;
  }
  return n;
}

export function inventorySnapshot(player) {
  const c = player.getComponent("minecraft:inventory").container;
  const out = {};
  for (let i = 0; i < c.size; i++) {
    const it = c.getItem(i);
    if (it) out[it.typeId] = (out[it.typeId] ?? 0) + it.amount;
  }
  return out;
}
