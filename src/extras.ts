import { world, system, ItemStack } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import * as S from "./state";
import { openAchievementsMenu } from "./achievements";

const ITEM_RU: Record<string, string> = {
  "minecraft:oak_planks": "Доски",
  "minecraft:cobblestone": "Булыжник",
  "minecraft:apple": "Яблоко",
  "minecraft:bread": "Хлеб",
  "minecraft:wheat": "Пшеница",
  "minecraft:hay_block": "Сноп сена",
  "minecraft:emerald": "Изумруд",
  "minecraft:golden_apple": "Золотое яблоко",
  "minecraft:golden_carrot": "Золотая морковь",
  "minecraft:carrot": "Морковь",
  "minecraft:saddle": "Седло",
  "minecraft:leather": "Кожа",
  "hs:oats": "Овёс",
  "hs:oat_seeds": "Семена овса",
  "hs:oat_sheaf": "Овсяный сноп",
  "hs:oat_mash": "Овсяная мешанка",
  "hs:clover": "Клевер",
  "hs:sweet_carrot": "Сладкая морковь",
  "hs:sugar_cube": "Сахарный кубик",
  "hs:rye": "Рожь",
  "hs:barley": "Ячмень",
  "hs:sunflower": "Подсолнух",
  "hs:rye_seeds": "Семена ржи",
  "hs:barley_seeds": "Семена ячменя",
  "hs:sunflower_seeds": "Семена подсолнуха",
  "hs:grain_mix": "Зерновая мешанка",
  "hs:herb_bundle": "Пучок трав",
};

function itemRu(typeId: string): string {
  return ITEM_RU[typeId] ?? typeId.replace("minecraft:", "").replace("hs:", "");
}

function heldContainer(player: any): any {
  try {
    return player.getComponent("minecraft:inventory")?.container;
  } catch {
    return undefined;
  }
}

// Keeps visual properties of the horse in sync with its gear for the resource pack.
export function syncHorseVisuals(h: any): void {
  try {
    const vt = Math.max(0, Math.min(16, Math.round(S.getNum(h, S.K.veltrap, 0))));
    if (h.getProperty("hs:veltrap") !== vt) h.setProperty("hs:veltrap", vt);
  } catch {
    // ignore
  }
  try {
    const lamp = h.getDynamicProperty(S.K.lamp) === true;
    if (h.getProperty("hs:lamp") !== lamp) h.setProperty("hs:lamp", lamp);
  } catch {
    // ignore
  }
  try {
    let bags = false;
    const inv: any = h.getComponent("minecraft:inventory");
    bags = inv?.container?.getItem?.(0)?.typeId === "hs:saddle_pack";
    if (h.getProperty("hs:bags") !== bags) h.setProperty("hs:bags", bags);
  } catch {
    // ignore
  }
}

// ---- Name book -----------------------------------------------------------

function nameHorse(player: any, h: any): void {
  const cur = ((h.getDynamicProperty(S.K.name) as string | undefined) ?? (h.nameTag || S.breedLabel(h))).slice(0, 32);
  const mf = new ModalFormData()
    .title("✏ Кличка лошади")
    .textField("Кличка", "Например: Ветер", { defaultValue: cur })
    .submitButton("Сохранить");
  mf.show(player).then((r: any) => {
    if (r.canceled) return;
    const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
    if (name.length === 0) return;
    system.run(() => {
      try {
        h.setDynamicProperty(S.K.name, name);
        h.nameTag = name;
        player.onScreenDisplay.setActionBar(`📖 Кличка сохранена: ${name}`);
        player.playSound("random.orb");
      } catch {
        // ignore
      }
    });
  }).catch(() => undefined);
}

export function openNameBookMenu(player: any): void {
  const form = new ActionFormData()
    .title("📖 Книга кличек")
    .body("§7Дай лошади рядом кличку. Кличка и родословная видны в паспорте лошади.")
    .button("✏ Дать кличку лошади рядом")
    .button("🏆 Достижения")
    .button("❌ Закрыть");
  form.show(player).then((res: any) => {
    if (res.canceled) return;
    system.run(() => {
      try {
        if (res.selection === 0) {
          let horses: any[] = [];
          try {
            horses = player.dimension.getEntities({ location: player.location, maxDistance: 8, families: ["horse"] });
          } catch {
            horses = [];
          }
          const h = horses.find((e: any) => S.isTamed(e)) ?? horses[0];
          if (!h) {
            player.onScreenDisplay.setActionBar("📖 Рядом нет лошади.");
            return;
          }
          nameHorse(player, h);
        } else if (res.selection === 1) {
          openAchievementsMenu(player);
        }
      } catch {
        // ignore
      }
    });
  }).catch(() => undefined);
}

// ---- Veltrap (blanket) ---------------------------------------------------

export function equipVeltrap(player: any, h: any, itemId: string, consume: () => void): boolean {
  const idx = S.veltrapIndex(itemId);
  if (idx <= 0) return false;
  if (!S.isTamed(h)) {
    player.onScreenDisplay.setActionBar("🧣 Сначала приручи лошадь.");
    return true;
  }
  h.setDynamicProperty(S.K.veltrap, idx);
  syncHorseVisuals(h);
  consume();
  try {
    player.playSound("mob.horse.leather");
    player.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
  } catch {
    // ignore
  }
  player.onScreenDisplay.setActionBar(`🧣 Вальтрап надет на ${S.entityName(h)}.`);
  return true;
}

// ---- Saddle bags (27 slots) ----------------------------------------------

interface BagItem {
  id: string;
  n: number;
}

export function bagsOf(h: any): BagItem[] {
  try {
    const raw = h.getDynamicProperty(S.K.bags) as string | undefined;
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((e) => e && typeof e.id === "string" && typeof e.n === "number").slice(0, 27);
  } catch {
    return [];
  }
}

function saveBags(h: any, list: BagItem[]): void {
  try {
    h.setDynamicProperty(S.K.bags, list.length > 0 ? JSON.stringify(list.slice(0, 27)) : undefined);
  } catch {
    // ignore
  }
}

export function openBagsMenu(player: any, h: any): void {
  const list = bagsOf(h);
  const hasPack = (() => {
    try {
      const inv: any = h.getComponent("minecraft:inventory");
      return inv?.container?.getItem?.(0)?.typeId === "hs:saddle_pack";
    } catch {
      return false;
    }
  })();
  if (!hasPack && list.length === 0) {
    player.onScreenDisplay.setActionBar("🎒 Надень лошади Вьючное седло, чтобы открыть 27 слотов сумок.");
    return;
  }
  const form = new ActionFormData()
    .title(`🎒 Сумки: ${S.entityName(h)}`)
    .body(`§7Слотов занято: §e${list.length}/27\n§7Нажми на предмет, чтобы забрать стопку.`);
  for (const b of list) form.button(`Забрать: ${itemRu(b.id)} x${b.n}`);
  form.button("📥 Положить предмет из руки");
  form.button("❌ Закрыть");
  form.show(player).then((res: any) => {
    if (res.canceled) return;
    const sel: number = res.selection;
    system.run(() => {
      try {
        const cur = bagsOf(h);
        if (sel < list.length) {
          const entry = cur[sel];
          if (!entry) return;
          const inv = heldContainer(player);
          if (!inv) return;
          inv.addItem(new ItemStack(entry.id, entry.n));
          cur.splice(sel, 1);
          saveBags(h, cur);
          player.playSound("random.pop");
        } else if (sel === list.length) {
          const inv = heldContainer(player);
          const idx = player.selectedSlotIndex;
          const held = inv?.getItem(idx);
          if (!held) {
            player.onScreenDisplay.setActionBar("🎒 Возьми предмет в руку.");
            return;
          }
          if (held.maxAmount <= 1) {
            player.onScreenDisplay.setActionBar("🎒 В сумки кладут только стопки предметов (не инструменты и броню).");
            return;
          }
          const existing = cur.find((e) => e.id === held.typeId && e.n < 64);
          let put = held.amount;
          if (existing) {
            const space = 64 - existing.n;
            const move = Math.min(space, put);
            existing.n += move;
            put -= move;
          }
          if (put > 0) {
            if (cur.length >= 27) {
              player.onScreenDisplay.setActionBar("🎒 Сумки полны (27 слотов).");
              return;
            }
            cur.push({ id: held.typeId, n: put });
            put = 0;
          }
          saveBags(h, cur);
          inv.setItem(idx, undefined);
          player.playSound("random.pop");
        }
      } catch {
        // ignore
      }
    });
  }).catch(() => undefined);
}

// ---- Cargo cart ----------------------------------------------------------

export function openCartMenu(player: any, cart: any): void {
  const comp: any = cart.getComponent("minecraft:inventory") ?? cart.getComponent("inventory");
  const c = comp?.container;
  if (!c) {
    player.onScreenDisplay.setActionBar("🛞 У телеги нет сундука.");
    return;
  }
  const totals: Record<string, number> = {};
  for (let i = 0; i < c.size; i++) {
    try {
      const it = c.getItem(i);
      if (it) totals[it.typeId] = (totals[it.typeId] ?? 0) + it.amount;
    } catch {
      // ignore
    }
  }
  const ids = Object.keys(totals).slice(0, 20);
  const bodyText =
    `§7Груз: §e${Object.keys(totals).length} видов§7, свободно слотов: §e${c.emptySlotsCount ?? "?"}/54\n` +
    "§7Положи предмет из руки или забери стопку. В телеге могут ехать 2 пассажира.";
  const form = new ActionFormData().title("🛞 Грузовая телега").body(bodyText);
  for (const id of ids) form.button(`Забрать: ${itemRu(id)} x${totals[id]}`);
  form.button("📥 Положить предмет из руки");
  form.button("❌ Закрыть");
  form.show(player).then((res: any) => {
    if (res.canceled) return;
    const sel: number = res.selection;
    system.run(() => {
      try {
        if (sel < ids.length) {
          const id = ids[sel];
          let left = 64;
          for (let i = 0; i < c.size && left > 0; i++) {
            const it = c.getItem(i);
            if (!it || it.typeId !== id) continue;
            const take = Math.min(left, it.amount);
            if (it.amount > take) {
              it.amount -= take;
              c.setItem(i, it);
            } else {
              c.setItem(i, undefined);
            }
            left -= take;
            const inv = heldContainer(player);
            if (inv) inv.addItem(new ItemStack(id, take));
          }
          player.playSound("random.pop");
        } else if (sel === ids.length) {
          const inv = heldContainer(player);
          const idx = player.selectedSlotIndex;
          const held = inv?.getItem(idx);
          if (!held) {
            player.onScreenDisplay.setActionBar("🛞 Возьми предмет в руку.");
            return;
          }
          if (held.maxAmount <= 1) {
            player.onScreenDisplay.setActionBar("🛞 В телегу кладут только стопки предметов.");
            return;
          }
          const stack = new ItemStack(held.typeId, held.amount);
          const leftover = c.addItem(stack);
          if (leftover) {
            player.onScreenDisplay.setActionBar("🛞 В телеге нет места.");
            return;
          }
          inv.setItem(idx, undefined);
          player.playSound("random.pop");
        }
      } catch {
        // ignore
      }
    });
  }).catch(() => undefined);
}

export { system, world };
