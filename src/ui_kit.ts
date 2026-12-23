import { system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { logError } from "./diag";

// v1.9 shared UI kit: safe item helpers (overflow drops on the ground),
// action lists instead of fragile button indices and busy-form retry.

export const ITEM_RU: Record<string, string> = {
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
  "minecraft:sugar": "Сахар",
  "minecraft:leather": "Кожа",
  "minecraft:saddle": "Седло",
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
  "hs:whip": "Хлыст",
  "hs:lasso": "Лассо",
  "hs:mythic_horn": "Мифический рог",
  "hs:horse_scroll": "Свиток лошадей",
  "hs:contract_book": "Книга контрактов",
  "hs:name_book": "Книга кличек",
  "hs:saddle_lamp": "Фонарь на седло",
  "hs:saddle_race": "Скаковое седло",
  "hs:saddle_battle": "Боевое седло",
  "hs:saddle_pack": "Вьючное седло",
  "hs:saddle_royal": "Королевское седло",
  "hs:copper_horseshoe": "Медная подкова",
  "hs:iron_horseshoe": "Железная подкова",
  "hs:gold_horseshoe": "Золотая подкова",
  "hs:diamond_horseshoe": "Алмазная подкова",
  "hs:netherite_horseshoe": "Незеритовая подкова",
  "hs:winter_horseshoe": "Зимняя подкова",
  "hs:light_horseshoe": "Лёгкая подкова",
  "hs:copper_horse_armor": "Медная конская броня",
  "hs:emerald_horse_armor": "Изумрудная конская броня",
  "hs:netherite_horse_armor": "Незеритовая конская броня",
  "hs:cart": "Грузовая телега",
  "hs:carriage": "Пассажирская карета",
  "hs:plow": "Плуг",
  "hs:altar_dawn": "Алтарь Рассвета",
  "hs:altar_sky": "Алтарь Неба",
  "hs:altar_ash": "Алтарь Пепла",
  "hs:altar_moon": "Алтарь Луны",
  "hs:altar_arena": "Камень Арены",
  "hs:map_royal_stable": "Карта: Королевская конюшня",
  "hs:map_mill": "Карта: Водяная мельница",
  "hs:map_caravanserai": "Карта: Караван-сарай",
  "hs:map_arena": "Карта: Древняя арена",
  "hs:map_unicorn": "Карта: Храм Рога и Вишни",
  "hs:map_pegasus": "Карта: Облачное гнездо",
  "hs:map_infernal": "Карта: Алтарь Пепла",
  "hs:map_moon": "Карта: Лунный круг",
};

export function itemRu(typeId: string): string {
  if (ITEM_RU[typeId]) return ITEM_RU[typeId];
  if (typeId.startsWith("hs:veltrap_")) return "Вальтрап";
  return typeId.replace("minecraft:", "").replace("hs:", "");
}

// Resource-pack icon path for a known item (undefined when there is no icon).
const ICON_IDS: Record<string, string> = {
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
  "hs:altar_dawn": "hs_altar_dawn",
  "hs:altar_sky": "hs_altar_sky",
  "hs:altar_ash": "hs_altar_ash",
  "hs:altar_moon": "hs_altar_moon",
  "hs:altar_arena": "hs_altar_arena",
  "hs:map_royal_stable": "hs_map_royal_stable",
  "hs:map_mill": "hs_map_mill",
  "hs:map_caravanserai": "hs_map_caravanserai",
  "hs:map_arena": "hs_map_arena",
  "hs:map_unicorn": "hs_map_unicorn",
  "hs:map_pegasus": "hs_map_pegasus",
  "hs:map_infernal": "hs_map_infernal",
  "hs:map_moon": "hs_map_moon",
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
  "minecraft:saddle": "ui_saddle",
};

export function iconOf(typeId: string): string | undefined {
  const id = ICON_IDS[typeId];
  return id ? `textures/items/${id}` : undefined;
}

export function containerOf(player: any): any {
  try {
    return player.getComponent("minecraft:inventory")?.container;
  } catch {
    return undefined;
  }
}

export function countItem(player: any, typeId: string): number {
  const c = containerOf(player);
  if (!c) return 0;
  let n = 0;
  for (let i = 0; i < c.size; i++) {
    try {
      const it = c.getItem(i);
      if (it && it.typeId === typeId) n += it.amount;
    } catch {
      // ignore
    }
  }
  return n;
}

export function takeItem(player: any, typeId: string, count: number): boolean {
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
        c.setItem(i, undefined);
      }
      left -= take;
    } catch {
      // ignore
    }
  }
  return left === 0;
}

// v1.9: if the inventory is full, the leftover is dropped at the player's
// feet instead of disappearing.
export function giveItemOrDrop(player: any, typeId: string, count = 1): void {
  if (count <= 0) return;
  const c = containerOf(player);
  let leftover: any = undefined;
  try {
    if (c) leftover = c.addItem(new ItemStack(typeId, count));
    else leftover = new ItemStack(typeId, count);
  } catch {
    leftover = undefined;
  }
  const left = typeof leftover?.amount === "number" ? leftover.amount : 0;
  if (left > 0) {
    try {
      player.dimension.spawnItem(new ItemStack(leftover.typeId ?? typeId, left), player.location);
      player.onScreenDisplay?.setActionBar?.("🎒 Инвентарь полон — лишнее выброшено на землю.");
    } catch {
      // ignore
    }
  }
}

export function giveItem(player: any, typeId: string, count = 1): void {
  giveItemOrDrop(player, typeId, count);
}

// ---- Forms with action lists ---------------------------------------------

export type UiEntry =
  | { kind: "button"; label: string; icon?: string; run: () => void }
  | { kind: "label"; text: string }
  | { kind: "header"; text: string }
  | { kind: "divider" };

export function button(label: string, run: () => void, icon?: string): UiEntry {
  return { kind: "button", label, run, icon };
}

export function backEntry(run: () => void): UiEntry {
  return { kind: "button", label: "← Назад", run };
}

// Shows a form and runs the matching button from the list (no hard-coded
// sel === N). Busy forms retry a few times, all errors are caught.
export function showForm(player: any, form: any, onSelect: (sel: number) => void): void {
  let attempts = 0;
  const open = () => {
    let pr: any;
    try {
      pr = form.show(player);
    } catch (e) {
      logError("showForm", e);
      return;
    }
    if (!pr || typeof pr.then !== "function") return;
    pr.then((res: any) => {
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
    }).catch((err: any) => {
      const name = String(err?.name ?? err ?? "");
      if (name.includes("UserBusy") && attempts < 8) {
        attempts++;
        system.runTimeout(open, 10);
      }
    });
  };
  open();
}

export function buildForm(player: any, title: string, body: string, entries: UiEntry[]): void {
  const form = new ActionFormData().title(title);
  if (body && body.length > 0) form.body(body);
  const buttons: Array<{ label: string; run: () => void }> = [];
  for (const e of entries) {
    if (e.kind === "button") {
      buttons.push(e);
      if (e.icon) form.button(e.label, e.icon);
      else form.button(e.label);
    } else if (e.kind === "label") {
      try {
        form.label(e.text);
      } catch {
        form.body(`\n${e.text}`);
      }
    } else if (e.kind === "header") {
      try {
        form.header(e.text);
      } catch {
        form.body(`\n§l${e.text}`);
      }
    } else {
      try {
        form.divider();
      } catch {
        // ignore
      }
    }
  }
  showForm(player, form, (sel) => {
    const b = buttons[sel];
    if (b) b.run();
  });
}

// ---- Direction helpers ---------------------------------------------------

export function distTo(a: any, b: any): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
}

export function directionWord(from: any, to: any): string {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const ang = (Math.atan2(dx, -dz) * 180) / Math.PI;
  const idx = Math.round(((ang + 360) % 360) / 45) % 8;
  return ["север", "северо-восток", "восток", "юго-восток", "юг", "юго-запад", "запад", "северо-запад"][idx];
}

export function directionArrow(from: any, to: any): string {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const ang = (Math.atan2(dx, -dz) * 180) / Math.PI;
  const idx = Math.round(((ang + 360) % 360) / 45) % 8;
  return ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"][idx];
}
