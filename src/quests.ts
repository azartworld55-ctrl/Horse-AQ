import { world, system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import * as S from "./state";
import { BREEDS, getBreed } from "./breeds";
import { grant } from "./achievements";

export interface ActiveQuest {
  id: string;
  breed?: string;
  prog: number;
  done?: boolean;
  tr?: number;
  tz?: number;
  t0?: number;
}

interface QuestDef {
  id: string;
  title: (q: ActiveQuest) => string;
  desc: (q: ActiveQuest) => string;
  need: number;
  emeralds: number;
  reward: [string, number][];
}

const NORMAL_BREEDS = [
  "arabian", "akhal_teke", "friesian", "shire", "clydesdale",
  "mustang", "appaloosa", "andalusian", "icelandic", "haflinger",
];

const QUESTS: QuestDef[] = [
  {
    id: "oats",
    title: () => "Принеси 16 овса",
    desc: () => "Собери 16 овса (растёт из семян овса, падает из травы) и принеси его.",
    need: 16,
    emeralds: 4,
    reward: [["hs:sugar_cube", 2]],
  },
  {
    id: "zombie",
    title: () => "Поймай зомби лассо",
    desc: () => "Брось лассо в зомби, кадавра, утопленника или зомби-жителя.",
    need: 1,
    emeralds: 4,
    reward: [["hs:iron_horseshoe", 1]],
  },
  {
    id: "ride",
    title: () => "Проедь верхом 400 блоков",
    desc: () => "Скачи верхом на любой лошади: путь под седлом считается сам.",
    need: 400,
    emeralds: 5,
    reward: [["hs:oat_mash", 2]],
  },
  {
    id: "sell_breed",
    title: (q) => `Продай лошадь породы «${breedRu(q.breed)}»`,
    desc: (q) => `Продай Бродячему Коноводу приручённую лошадь породы «${breedRu(q.breed)}».`,
    need: 1,
    emeralds: 6,
    reward: [["minecraft:golden_carrot", 3]],
  },
  {
    id: "save",
    title: () => "Спаси ослабленную лошадь",
    desc: () => "Покорми ослабленную лошадь, чтобы поднять её на ноги.",
    need: 1,
    emeralds: 5,
    reward: [["minecraft:golden_apple", 2]],
  },
  {
    id: "mythic",
    title: () => "Оседлай мифического скакуна",
    desc: () => "Сядь верхом на единорога, пегаса, инфернального или лунного фантома.",
    need: 1,
    emeralds: 10,
    reward: [["minecraft:golden_apple", 2], ["hs:mythic_horn", 1]],
  },
  {
    id: "feed5",
    title: () => "Накорми 5 лошадей",
    desc: () => "Покорми 5 лошадей вкусностями: яблоко, морковь, овёс, клевер, мешанка.",
    need: 5,
    emeralds: 4,
    reward: [["hs:sugar_cube", 2]],
  },
  {
    id: "caravan",
    title: () => "Проведи караван до точки",
    desc: (q) => `Прицепи грузовую телегу к лошади и приведи караван к точке X ${Math.round(q.tr ?? 0)}, Z ${Math.round(q.tz ?? 0)}.`,
    need: 1,
    emeralds: 8,
    reward: [["hs:iron_horseshoe", 1], ["hs:oat_mash", 2]],
  },
  {
    id: "foal",
    title: () => "Найди потерянного жеребёнка",
    desc: () => "Жеребёнок потерялся в округе. Найди его и подойди поближе.",
    need: 1,
    emeralds: 6,
    reward: [["minecraft:golden_apple", 2]],
  },
];

function spawnLostFoal(player: any): void {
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
      // ignore
    }
    foal.addTag("hs_lost_foal");
    try {
      foal.setDynamicProperty(S.K.foal, player.id);
    } catch {
      // ignore
    }
    try {
      foal.nameTag = "Потерянный жеребёнок";
    } catch {
      // ignore
    }
    const ns = x > loc.x ? (z > loc.z ? "юго-восток" : "северо-восток") : (z > loc.z ? "юго-запад" : "северо-запад");
    try {
      player.onScreenDisplay.setActionBar(`🐴 Жеребёнок потерялся в ${Math.round(dist)} блоках на ${ns} (X ${x}, Z ${z}).`);
    } catch {
      // ignore
    }
  } catch {
    // ignore
  }
}

function breedRu(id: string | undefined): string {
  if (!id) return "?";
  const b = getBreed(id);
  return b ? b.name.ru : id;
}

function defOf(id: string): QuestDef | undefined {
  return QUESTS.find((q) => q.id === id);
}

export function getQuest(player: any): ActiveQuest | undefined {
  const raw = player.getDynamicProperty(S.K.quest) as string | undefined;
  if (!raw) return undefined;
  try {
    const q = JSON.parse(raw) as ActiveQuest;
    return q && typeof q.id === "string" ? q : undefined;
  } catch {
    return undefined;
  }
}

function saveQuest(player: any, q: ActiveQuest | undefined): void {
  try {
    player.setDynamicProperty(S.K.quest, q ? JSON.stringify(q) : undefined);
  } catch {
    // ignore
  }
}

function qCount(player: any, typeId: string): number {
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

function qTake(player: any, typeId: string, count: number): boolean {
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
        c.setItem(i, undefined);
      }
      left -= take;
    }
    return left === 0;
  } catch {
    return false;
  }
}

function qGive(player: any, typeId: string, count: number): void {
  try {
    player.getComponent("minecraft:inventory")?.container?.addItem(new ItemStack(typeId, count));
  } catch {
    // ignore
  }
}

function progressOf(player: any, q: ActiveQuest): number {
  if (q.id === "oats") return Math.min(16, qCount(player, "hs:oats"));
  return Math.min(defOf(q.id)?.need ?? 1, q.prog);
}

function isDone(player: any, q: ActiveQuest): boolean {
  return q.done === true || progressOf(player, q) >= (defOf(q.id)?.need ?? 1);
}

export function questEvent(player: any, kind: string, data?: string): void {
  const q = getQuest(player);
  if (!q) return;
  let changed = false;
  const match = q.id === kind || (q.id === "feed5" && kind === "feed");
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

function notifyDone(player: any, q: ActiveQuest): void {
  try {
    const d = defOf(q.id);
    player.onScreenDisplay.setActionBar(`✅ Контракт выполнен: ${d ? d.title(q) : q.id}. Сдай его коноводу или шорнику!`);
    player.playSound("random.orb");
  } catch {
    // ignore
  }
}

export function tickQuests(): void {
  for (const p of world.getAllPlayers()) {
    let mounted = false;
    try {
      const r = p.getComponent("minecraft:riding") as any;
      mounted = !!(r && r.entityRidingOn);
    } catch {
      mounted = false;
    }
    const loc = p.location;
    let last: number[] | undefined;
    try {
      const raw = p.getDynamicProperty(S.K.lastPos) as string | undefined;
      if (raw) last = raw.split(",").map(Number);
    } catch {
      last = undefined;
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
      // oats progress is counted from the inventory when needed
    }
    if (mounted && q && q.id === "caravan" && !q.done && q.tr !== undefined && q.tz !== undefined) {
      const d = Math.sqrt((loc.x - q.tr) ** 2 + (loc.z - q.tz) ** 2);
      if (d < 8) {
        let pull: any;
        try {
          const h = (p.getComponent("minecraft:riding") as any)?.entityRidingOn;
          pull = h?.getDynamicProperty(S.K.pull);
        } catch {
          pull = undefined;
        }
        if (pull) {
          q.done = true;
          notifyDone(p, q);
          saveQuest(p, q);
        } else {
          try {
            p.onScreenDisplay.setActionBar("🛞 Ты на месте! Но телега не прицеплена к лошади.");
          } catch {
            // ignore
          }
        }
      }
    }
    if (q && q.id === "foal" && !q.done) {
      let foal: any;
      try {
        foal = p.dimension
          .getEntities({ tags: ["hs_lost_foal"], location: loc, maxDistance: 90 })
          .find((e: any) => e.getDynamicProperty(S.K.foal) === p.id);
      } catch {
        foal = undefined;
      }
      if (!foal) {
        if (!q.t0 || Date.now() - q.t0 > 30000) {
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
      p.setDynamicProperty(S.K.lastPos, `${loc.x},${loc.y},${loc.z}`);
    } catch {
      // ignore
    }
  }
}

export function questSummary(player: any): string {
  const q = getQuest(player);
  if (!q) return "§7Контракт: §fнет (возьми новый у коновода или шорника)";
  const d = defOf(q.id);
  if (!d) return "";
  const prog = progressOf(player, q);
  const mark = isDone(player, q) ? "§aготов к сдаче" : `§e${Math.floor(prog)}/${d.need}`;
  return `§7Контракт: §f${d.title(q)} §7(${mark}§7)`;
}

export function acceptRandomQuest(player: any): void {
  let last = "";
  try {
    last = (player.getDynamicProperty(S.K.lastQuest) as string | undefined) ?? "";
  } catch {
    last = "";
  }
  const pool = QUESTS.filter((q) => q.id !== last);
  const d = pool[Math.floor(Math.random() * pool.length)];
  const q: ActiveQuest = { id: d.id, prog: 0 };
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
    player.setDynamicProperty(S.K.lastQuest, d.id);
  } catch {
    // ignore
  }
  player.playSound("random.click");
  player.onScreenDisplay.setActionBar(`📜 Новый контракт: ${d.title(q)}`);
}

export function turnInQuest(player: any): boolean {
  const q = getQuest(player);
  if (!q) {
    player.onScreenDisplay.setActionBar("📜 У тебя нет активного контракта.");
    return false;
  }
  const d = defOf(q.id);
  if (!d) return false;
  if (!isDone(player, q)) {
    player.onScreenDisplay.setActionBar(`📜 Ещё не готово: ${Math.floor(progressOf(player, q))}/${d.need}`);
    return false;
  }
  if (q.id === "oats" && !qTake(player, "hs:oats", d.need)) {
    player.onScreenDisplay.setActionBar("📜 Нужно 16 овса в инвентаре.");
    return false;
  }
  qGive(player, "minecraft:emerald", d.emeralds);
  for (const [id, n] of d.reward) qGive(player, id, n);
  saveQuest(player, undefined);
  if (q.id === "foal") {
    try {
      const foal = player.dimension
        .getEntities({ tags: ["hs_lost_foal"], location: player.location, maxDistance: 12 })
        .find((e: any) => e.getDynamicProperty(S.K.foal) === player.id);
      if (foal) {
        foal.removeTag("hs_lost_foal");
        foal.setDynamicProperty(S.K.foal, undefined);
        foal.setDynamicProperty(S.K.tamed, true);
        foal.setDynamicProperty(S.K.owner, player.id);
        S.setNum(foal, S.K.trust, 2);
        foal.nameTag = "Найдёныш";
        player.dimension.spawnParticle("minecraft:heart_particle", { x: foal.location.x, y: foal.location.y + 1, z: foal.location.z });
      }
    } catch {
      // ignore
    }
    grant(player, "foal_found");
  }
  player.playSound("random.levelup");
  player.onScreenDisplay.setActionBar(`🏆 Контракт сдан! Награда: ${d.emeralds} изумрудов и подарки.`);
  return true;
}

export function openQuestMenu(player: any): void {
  const q = getQuest(player);
  const form = new ActionFormData().title("📜 Контракты конюшни");
  if (q) {
    const d = defOf(q.id);
    if (d) {
      const done = isDone(player, q);
      const prog = progressOf(player, q);
      form
        .body(
          `§l${d.title(q)}\n§r§7${d.desc(q)}\n\n§7Прогресс: ${done ? "§aвыполнено" : `§e${Math.floor(prog)}/${d.need}`}\n§7Награда: §a${d.emeralds} изумрудов§7` +
            (d.reward.length > 0 ? " и " + d.reward.map(([id, n]) => `${id.replace("minecraft:", "").replace("hs:", "")} x${n}`).join(", ") : ""),
        )
        .button(done ? "✅ Сдать контракт" : "⏳ Ещё не готово")
        .button("↩ Отказаться от контракта")
        .button("❌ Закрыть");
      form.show(player).then((res: any) => {
        if (res.canceled) return;
        system.run(() => {
          try {
            if (res.selection === 0) turnInQuest(player);
            else if (res.selection === 1) {
              saveQuest(player, undefined);
              player.onScreenDisplay.setActionBar("📜 Контракт отменён.");
            }
          } catch {
            // ignore
          }
        });
      });
      return;
    }
  }
  form
    .body("§7Контрактов нет. Возьми короткое задание — награда: изумруды и подарки для лошадей.")
    .button("📜 Взять новый контракт")
    .button("❌ Закрыть");
  form.show(player).then((res: any) => {
    if (res.canceled) return;
    system.run(() => {
      try {
        if (res.selection === 0) acceptRandomQuest(player);
      } catch {
        // ignore
      }
    });
  });
}
