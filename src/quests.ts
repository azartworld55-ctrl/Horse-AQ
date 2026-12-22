import { world, system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import * as S from "./state";
import { getBreed } from "./breeds";

export interface ActiveQuest {
  id: string;
  breed?: string;
  prog: number;
  done?: boolean;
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
];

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
  if (q.id === kind) {
    if (kind === "sell_breed") {
      if (data && q.breed === data) {
        q.prog = 1;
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
  saveQuest(player, q);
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
