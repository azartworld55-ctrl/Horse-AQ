import { world, system } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";
import * as S from "./state";
import { breedOfEntity, getBreed } from "./breeds";
import { openQuestMenu, questSummary, questEvent } from "./quests";
import { openBagsMenu, bagsOf, clearBags } from "./extras";
import { grant } from "./achievements";
import { flightStamina } from "./flight";
import { GOAL_RU, goalOf, isCold } from "./behavior";
import * as AI from "./ai";
import { fairCost, getRecordedMaps, isFairActive } from "./events";
import {
  backEntry,
  buildForm,
  button,
  containerOf,
  countItem,
  directionArrow,
  directionWord,
  distTo,
  giveItemOrDrop,
  iconOf,
  itemRu,
  takeItem,
} from "./ui_kit";

// v1.9 UI: action lists instead of hard-coded indices, compact passport with
// progress bars, split trader and farrier menus, interactive horse scroll,
// safe item return and no lost items on sale.

export { countItem, takeItem } from "./ui_kit";

export function giveItem(p: any, typeId: string, count = 1): void {
  giveItemOrDrop(p, typeId, count);
}

const PAT_CD = 25000;

function breedRu(id: string | undefined): string {
  if (!id) return "?";
  const b = getBreed(id);
  return b ? b.name.ru : id;
}

function playerName(id: string | undefined): string {
  if (!id) return "игрок";
  try {
    return world.getAllPlayers().find((p) => p.id === id)?.name ?? "игрок";
  } catch {
    return "игрок";
  }
}

function ago(t: number): string {
  const min = Math.max(0, Math.floor((Date.now() - t) / 60000));
  if (min < 1) return "только что";
  if (min < 60) return `${min} мин назад`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} ч назад`;
  return `${Math.floor(h / 24)} дн назад`;
}

function emeraldWord(n: number): string {
  const m = n % 100;
  if (m >= 11 && m <= 14) return "изумрудов";
  const k = n % 10;
  return k === 1 ? "изумруд" : k >= 2 && k <= 4 ? "изумруда" : "изумрудов";
}

function statusOf(h: any): string {
  if (h.hasTag("hs_downed")) return "ослаблена!";
  if (h.getDynamicProperty(S.K.flight) === true) return "в полёте";
  const rest = Math.round(S.getNum(h, S.K.rest, 0));
  if (rest === 2) return "спит";
  if (rest === 1) return "отдыхает";
  if (isCold(h)) return "простужена";
  const mode = h.getDynamicProperty(S.K.mode) as string | undefined;
  if (mode === "stay") return "ждёт";
  if (mode === "follow") return "идёт следом";
  if (h.getDynamicProperty(S.K.tether)) return "на привязи";
  return GOAL_RU[goalOf(h)] ?? "";
}

function armorEnchText(h: any): string {
  const ENCH_RU: Record<string, string> = {
    protection: "Защита",
    fire_protection: "Огнеупорность",
    feather_falling: "Невесомость",
    projectile_protection: "Защита от снарядов",
    blast_protection: "Защита от взрывов",
    thorns: "Шипы",
    unbreaking: "Прочность",
  };
  try {
    const raw = h.getDynamicProperty(S.K.armorEnch) as string | undefined;
    if (!raw) return "нет";
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length === 0) return "нет";
    return arr.map((e: any) => `${ENCH_RU[e.id] ?? e.id} ${e.lvl}`).join(", ");
  } catch {
    return "нет";
  }
}

// ---- Passport (horse menu) -----------------------------------------------

export function openHorseMenu(player: any, h: any): void {
  if (!h) return;
  const br = breedOfEntity(h.typeId);
  const hp = S.healthOf(h);
  const bond = S.bondOf(h);
  const lvl = S.bondLevel(h);
  const trait = S.traitOf(h);
  const gait = Math.round(S.getNum(h, S.K.gait, 1));
  const st = S.getNum(h, S.K.stamina, 100);
  const thirst = S.getNum(h, S.K.thirst, 100);
  const boot = S.getNum(h, S.K.xp, 0);
  const shoeId = h.getDynamicProperty(S.K.shoe) as string | undefined;
  const shoe = shoeId ? S.SHOES[shoeId] : undefined;
  const nameProp = h.getDynamicProperty(S.K.name) as string | undefined;
  const showName = S.entityName(h);
  const klichkaLine = nameProp && nameProp !== showName ? `§7Кличка:§f ${nameProp}` : "";
  const downed = h.hasTag("hs_downed");
  const rest = Math.round(S.getNum(h, S.K.rest, 0));
  const flying = h.getDynamicProperty(S.K.flight) === true;
  const stateRu = flying ? "🪽 В полёте" : rest === 2 ? "💤 Спит" : rest === 1 ? "😴 Отдыхает" : "Бодрствует";
  const wet = h.getDynamicProperty(S.K.wet) === true ? "мокрая" : "сухая";
  const sick = isCold(h);
  const roleDef = AI.roleDefOf(AI.roleOf(h));
  const moodDef = AI.MOOD_DEFS[AI.moodOf(h)];
  const goalRu = GOAL_RU[goalOf(h)] ?? "отдыхает";
  const flyLine = br && br.perk === "glide" ? `🪽 Силы полёта: §f${flightStamina(h)}% §7(вверх верхом — взлёт, вниз — посадка)` : "";

  const body = [
    `§l🐎 ${showName}§r  §7${S.breedLabel(h)}${br && br.mythical ? " ✨" : ""}`,
    klichkaLine,
    `${trait.emoji} ${trait.ru}  §7|  ${roleDef.emoji} ${roleDef.ru}  §7|  ${moodDef.emoji} ${moodDef.ru}`,
    "",
    `❤ Здоровье   ${S.bar(hp.cur, hp.max, 10)} §f${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}`,
    `⚡ Силы       ${S.bar(st, 100, 10)} §f${Math.round(st)}%`,
    `💧 Жажда      ${S.bar(thirst, 100, 10)} §f${Math.round(thirst)}%`,
    `💖 Доверие    §f${S.bondStars(lvl)} §7(${bond.toFixed(1)}/5)`,
    `🏆 Прокачка   §fур. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10)`,
    `🎯 Сейчас: §f${goalRu} §7| 🛏 §f${stateRu} §7| 🥾 §f${shoe ? shoe.name : "нет"}`,
    `🧣 Вальтрап: §f${Math.round(S.getNum(h, S.K.veltrap, 0)) > 0 ? "надет" : "нет"} §7| 🎒 Сумки: §f${bagsOf(h).length}/27 §7| Шерсть: §f${wet}`,
    sick ? "§c🤧 Простужена: пучок трав или тёплое стойло/костёр." : "",
    downed ? "§c⭐ Лошадь ослаблена! Покорми её, чтобы поднять." : "",
    flyLine,
  ]
    .filter((l) => l.length > 0)
    .join("\n");

  buildForm(player, "📋 Паспорт лошади", body, [
    button("🏇 Управление", () => openControlMenu(player, h), iconOf("hs:whip")),
    button("🧰 Снаряжение и уход", () => openGearMenu(player, h), iconOf("hs:saddle_race")),
    button("🧠 Мозг и табун", () => openBrainMenu(player, h), iconOf("hs:horse_scroll")),
    button("✏ Переименовать", () => renameHorse(player, h)),
    button("✖ Закрыть", () => undefined),
  ]);
}

function renameHorse(player: any, h: any): void {
  const cur = ((h.getDynamicProperty(S.K.name) as string | undefined) ?? (h.nameTag || S.breedLabel(h))).slice(0, 32);
  const mf = new ModalFormData()
    .title("✏ Имя лошади")
    .textField("Имя (пусто — оставить как есть)", "Например: Ветер", { defaultValue: cur })
    .submitButton("Сохранить");
  let pr: any;
  try {
    pr = mf.show(player);
  } catch {
    return;
  }
  pr.then((r: any) => {
    if (!r || r.canceled) return;
    const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
    if (name.length > 0) {
      system.run(() => {
        try {
          h.setDynamicProperty(S.K.name, name);
          h.nameTag = name;
          player.onScreenDisplay.setActionBar(`✏ Имя сохранено: ${name}`);
        } catch {
          // ignore
        }
        openHorseMenu(player, h);
      });
    } else {
      system.run(() => openHorseMenu(player, h));
    }
  }).catch(() => undefined);
}

// ---- Control submenu -----------------------------------------------------

function openControlMenu(player: any, h: any): void {
  const again = () => openControlMenu(player, h);
  const gait = Math.round(S.getNum(h, S.K.gait, 1));
  const mode = (h.getDynamicProperty(S.K.mode) as string | undefined) ?? "free";
  const modeRu = mode === "follow" ? "Идти следом" : mode === "stay" ? "Ждать здесь" : "Пастись свободно";
  const bondOk = S.bondLevel(h) >= 4;
  const role = AI.roleOf(h);
  const body =
    `§7Лошадь: §f${S.entityName(h)}\n` +
    `§7Аллюр: §f${S.GAIT_NAMES[gait]} §7| Команда: §f${modeRu}\n` +
    `§7Доверие: §f${S.bondStars(S.bondLevel(h))}§7. Встать на дыбы можно с 4 звёзд.`;
  const entries: any[] = [];
  entries.push({ kind: "header", text: "Аллюр" });
  for (let g = 0; g < S.GAIT_NAMES.length; g++) {
    entries.push(
      button(`${g === gait ? "✓ " : ""}${S.GAIT_NAMES[g]}`, () => {
        S.setNum(h, S.K.gait, g);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`🏇 Аллюр: ${S.GAIT_NAMES[g]}`);
        again();
      }),
    );
  }
  entries.push({ kind: "divider" });
  entries.push({ kind: "header", text: "Команда" });
  const modes: Array<["follow" | "stay" | "free", string]> = [
    ["follow", "Следом"],
    ["stay", "Ждать"],
    ["free", "Пастись"],
  ];
  for (const [id, ru] of modes) {
    entries.push(
      button(`${mode === id ? "✓ " : ""}${ru}`, () => {
        S.setMode(h, id);
        if (id === "follow") AI.addCommand(h, "follow");
        if (id === "stay") AI.addCommand(h, "stay");
        h.setDynamicProperty(S.K.owner, player.id);
        player.onScreenDisplay.setActionBar(`🧭 Команда: ${ru}`);
        again();
      }),
    );
  }
  entries.push({ kind: "divider" });
  entries.push(
    button(
      bondOk ? "🦘 Встать на дыбы" : "🔒 Встать на дыбы (нужно доверие 4+)",
      () => {
        if (!bondOk) {
          player.onScreenDisplay.setActionBar("🔒 Доверие ниже 4 — лошадь не слушается.");
          return;
        }
        try {
          h.applyImpulse({ x: 0, y: 0.45, z: 0 });
          h.playSound("mob.horse.angry");
          h.dimension.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x, y: h.location.y + 1.6, z: h.location.z });
          grant(player, "rear");
        } catch {
          // ignore
        }
        again();
      },
    ),
  );
  if (role === "leader") {
    entries.push(
      button("📣 Созвать табун и вести к кормушке", () => {
        S.setNum(h, S.K.leadCmd, Date.now() + 20000);
        S.setNum(h, S.K.rest, 0);
        let n = 0;
        try {
          const horses = player.dimension.getEntities({ location: h.location, maxDistance: 24, families: ["horse"] });
          for (const o of horses) {
            if (o.id === h.id || !S.isTamed(o) || S.isRidden(o) || o.hasTag("hs_downed")) continue;
            o.setDynamicProperty(S.K.herdLeader, h.id);
            S.setNum(o, S.K.rest, 0);
            n++;
          }
        } catch {
          // ignore
        }
        h.dimension.spawnParticle("minecraft:villager_happy", { x: h.location.x, y: h.location.y + 1.6, z: h.location.z });
        player.playSound("mob.horse.ambient");
        player.onScreenDisplay.setActionBar(`📣 Вожак ${S.entityName(h)} собирает табун (${n} лош.) и ведёт к кормушке или поилке.`);
        again();
      }),
    );
  }
  entries.push(backEntry(() => openHorseMenu(player, h)));
  buildForm(player, `🏇 Управление: ${S.entityName(h)}`, body, entries);
}

// ---- Gear and care submenu -----------------------------------------------

function openGearMenu(player: any, h: any): void {
  const again = () => openGearMenu(player, h);
  const shoeId = h.getDynamicProperty(S.K.shoe) as string | undefined;
  const shoe = shoeId ? S.SHOES[shoeId] : undefined;
  const bagsN = bagsOf(h).length;
  const patLeft = Math.max(0, PAT_CD - (Date.now() - S.getNum(h, S.K.patAt, 0)));
  const body =
    `§7Лошадь: §f${S.entityName(h)}\n` +
    `§7🥾 Подкова: §f${shoe ? `${shoe.name} (${S.getNum(h, S.K.shoeDura, shoe.durability)})` : "нет"}\n` +
    `§7🧣 Вальтрап: §f${Math.round(S.getNum(h, S.K.veltrap, 0)) > 0 ? "надет" : "нет"} §7| 🎒 Сумки: §f${bagsN}/27\n` +
    `§7✨ Броня: §f${armorEnchText(h)}`;
  buildForm(player, `🧰 Снаряжение и уход: ${S.entityName(h)}`, body, [
    button(
      patLeft > 0 ? `💖 Погладить (через ${Math.ceil(patLeft / 1000)} с)` : "💖 Погладить",
      () => {
        const left = PAT_CD - (Date.now() - S.getNum(h, S.K.patAt, 0));
        if (left > 0) {
          player.onScreenDisplay.setActionBar(`💖 Лошадь ещё отдыхает от ласки — через ${Math.ceil(left / 1000)} с.`);
          return;
        }
        const old = S.bondLevel(h);
        S.setNum(h, S.K.patAt, Date.now());
        S.setNum(h, S.K.trust, Math.min(5, S.bondOf(h) + 0.15));
        h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
        player.playSound("mob.horse.ambient");
        const nl = S.bondLevel(h);
        player.onScreenDisplay.setActionBar(nl !== old ? `💖 Доверие: ${S.bondStars(nl)}` : "💖 Лошадь рада ласке.");
        again();
      },
    ),
    button(
      "🥾 Подковать (подкова в руке)",
      () => {
        const inv = containerOf(player);
        const idx = player.selectedSlotIndex;
        const held = inv?.getItem(idx);
        if (!held || !S.SHOES[held.typeId]) {
          player.onScreenDisplay.setActionBar("🥾 Возьми подкову в руку и повтори.");
          return;
        }
        // v1.9: the old horseshoe goes back to the player instead of vanishing.
        const oldShoe = h.getDynamicProperty(S.K.shoe) as string | undefined;
        if (oldShoe) giveItemOrDrop(player, oldShoe, 1);
        if (held.amount > 1) {
          held.amount -= 1;
          inv.setItem(idx, held);
        } else {
          inv.setItem(idx, undefined);
        }
        h.setDynamicProperty(S.K.shoe, held.typeId);
        S.setNum(h, S.K.shoeDura, S.SHOES[held.typeId].durability);
        player.playSound("random.anvil_use");
        player.onScreenDisplay.setActionBar(`🥾 Надета подкова: ${S.SHOES[held.typeId].name}${oldShoe ? " (старая возвращена)" : ""}`);
        again();
      },
      iconOf("hs:iron_horseshoe"),
    ),
    button(
      "🗑 Снять подкову",
      () => {
        const oldShoe = h.getDynamicProperty(S.K.shoe) as string | undefined;
        if (!oldShoe) {
          player.onScreenDisplay.setActionBar("🥾 На лошади нет подковы.");
          return;
        }
        h.setDynamicProperty(S.K.shoe, undefined);
        h.setDynamicProperty(S.K.shoeDura, undefined);
        giveItemOrDrop(player, oldShoe, 1);
        player.playSound("random.anvil_use");
        player.onScreenDisplay.setActionBar("🥾 Подкова снята и возвращена тебе.");
        again();
      },
    ),
    button(`🎒 Сумки (${bagsN}/27)`, () => openBagsMenu(player, h, () => openGearMenu(player, h)), iconOf("hs:saddle_pack")),
    backEntry(() => openHorseMenu(player, h)),
  ]);
}

// ---- Brain and herd submenu ----------------------------------------------

function memoryLines(h: any): string[] {
  const mem = AI.memOf(h);
  if (mem.length === 0) return ["§7Пока ничего не помнит."];
  return mem.slice(-8).map((e) => `§7• §f${playerName(e.p)} §7${AI.MEM_RU[e.k] ?? e.k} §8(${ago(e.t)})`);
}

function openBrainMenu(player: any, h: any): void {
  const again = () => openBrainMenu(player, h);
  const cur = AI.roleOf(h);
  const trait = S.traitOf(h);
  const moodDef = AI.MOOD_DEFS[AI.moodOf(h)];
  const cmds = AI.commandsOf(h);
  const parents = (h.getDynamicProperty(S.K.parents) as string | undefined) ?? "—";
  const boot = S.getNum(h, S.K.xp, 0);
  const mem = memoryLines(h).join("\n");
  const body =
    `§7Лошадь: §f${S.entityName(h)}\n` +
    `§7Характер: §f${trait.emoji} ${trait.ru} §7| Настроение: §f${moodDef.emoji} ${moodDef.ru}\n` +
    `§7Команды: §f${cmds.length > 0 ? cmds.map((c) => AI.CMD_RU[c] ?? c).join(", ") : "нет"}\n` +
    `§7Прокачка: §fур. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10) §7| Родители: §f${parents}\n\n` +
    `§7Память (§e${AI.memOf(h).length}/8§7):\n${mem}`;
  const entries: any[] = [];
  entries.push({ kind: "header", text: "Роль в табуне" });
  for (const d of AI.ROLE_DEFS) {
    entries.push(
      button(`${d.emoji} ${d.ru}${d.id === cur ? " ✓" : ""} — ${d.desc}`, () => {
        AI.setRole(h, d.id);
        player.playSound("random.click");
        player.onScreenDisplay.setActionBar(`🎖 Роль: ${d.emoji} ${d.ru}`);
        again();
      }),
    );
  }
  entries.push(backEntry(() => openHorseMenu(player, h)));
  buildForm(player, `🧠 Мозг и табун: ${S.entityName(h)}`, body, entries);
}

// ---- Market --------------------------------------------------------------

interface PriceLineView {
  ru: string;
  v: number;
  note?: string;
}

interface Valuable {
  id: string;
  n: number;
}

function horseValuables(h: any): { items: Valuable[]; notes: string[]; take: () => void } {
  const items: Valuable[] = [];
  const notes: string[] = [];
  let c: any;
  try {
    c = (h.getComponent("minecraft:inventory") as any)?.container;
  } catch {
    c = undefined;
  }
  if (c) {
    for (let i = 0; i < c.size; i++) {
      try {
        const it = c.getItem(i);
        if (it) items.push({ id: it.typeId, n: it.amount });
      } catch {
        // ignore
      }
    }
  }
  const shoe = h.getDynamicProperty(S.K.shoe) as string | undefined;
  if (shoe) items.push({ id: shoe, n: 1 });
  const vt = Math.round(S.getNum(h, S.K.veltrap, 0));
  if (vt > 0 && vt <= S.VELTRAPS.length) items.push({ id: `hs:veltrap_${S.VELTRAPS[vt - 1]}`, n: 1 });
  // v1.9.1: bag items are real returned stacks, not a note (no item loss on sale).
  for (const b of bagsOf(h)) items.push({ id: b.id, n: b.n });
  try {
    const raw = h.getDynamicProperty(S.K.armorEnch) as string | undefined;
    if (raw && raw !== "[]" && raw !== "") notes.push("чары брони");
  } catch {
    // ignore
  }
  const take = () => {
    if (c) {
      for (let i = 0; i < c.size; i++) {
        try {
          if (c.getItem(i)) c.setItem(i, undefined);
        } catch {
          // ignore
        }
      }
    }
    try {
      h.setDynamicProperty(S.K.shoe, undefined);
      h.setDynamicProperty(S.K.shoeDura, undefined);
      h.setDynamicProperty(S.K.veltrap, undefined);
      h.setDynamicProperty(S.K.armorEnch, undefined);
    } catch {
      // ignore
    }
    clearBags(h);
  };
  return { items, notes, take };
}

function breakdownLines(lines: PriceLineView[]): string {
  return lines
    .map((l) => `${l.v > 0 ? "§a+" : l.v < 0 ? "§c" : "§7"}${l.v} §f— ${l.ru}${l.note ? ` §a(${l.note})` : ""}`)
    .join("\n");
}

function showDeal(player: any, h: any, mode: "buy" | "sell", back: () => void): void {
  const pb = AI.priceBreakdown(h);
  const title = mode === "buy" ? `🐴 Купить: ${S.entityName(h)}` : `🐴 Продать: ${S.entityName(h)}`;
  let extra = "";
  if (mode === "sell") {
    const val = horseValuables(h);
    if (val.items.length > 0) {
      extra =
        `\n§e⚠ С лошади будут сняты и возвращены тебе:§f ` +
        val.items.map((i) => `${itemRu(i.id)}${i.n > 1 ? ` x${i.n}` : ""}`).join(", ") +
        "\n" +
        (val.notes.length > 0 ? `§7(сбросятся: ${val.notes.join(", ")})\n` : "") +
        "§7Если инвентарь полон, лишнее упадёт на землю.";
    } else {
      extra = "\n§7С лошади нечего снимать.";
    }
  } else {
    extra = "\n§7Лошадь сохранит кличку, опыт, родителей, подкову, вальтрап, команды и память.";
  }
  const body =
    `§7Порода: §f${S.breedLabel(h)}\n§7Цена по факторам:\n${breakdownLines(pb.lines)}\n§7Итого: §a${pb.total} ${emeraldWord(pb.total)}\n` +
    (mode === "buy" ? "§7Лошадь станет твоей и будет слушаться." : "§7Лошадь уйдёт навсегда. Изумруды будут выданы сразу.") +
    extra;
  buildForm(player, title, body, [
    button(
      mode === "buy" ? `✅ Купить за ${pb.total} ${emeraldWord(pb.total)}` : `✅ Продать за ${pb.total} ${emeraldWord(pb.total)}`,
      () => {
        const price = AI.priceBreakdown(h).total;
        const name = S.entityName(h);
        const br = breedOfEntity(h.typeId);
        if (mode === "sell") {
          const val = horseValuables(h);
          val.take();
          for (const it of val.items) giveItemOrDrop(player, it.id, it.n);
          try {
            h.remove();
          } catch {
            // ignore
          }
          giveItemOrDrop(player, "minecraft:emerald", price);
          player.playSound("random.orb");
          player.onScreenDisplay.setActionBar(`🐴 Продана лошадь «${name}» за ${price} ${emeraldWord(price)}. Вещи возвращены.`);
          questEvent(player, "sell_breed", br ? br.id : "");
          grant(player, "trader");
          back();
        } else {
          if (countItem(player, "minecraft:emerald") < price) {
            player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
            return;
          }
          if (!takeItem(player, "minecraft:emerald", price)) {
            player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
            return;
          }
          // v1.9: the same entity becomes the player's horse, nothing is lost.
          try {
            h.triggerEvent("hs:on_tame");
          } catch {
            // ignore
          }
          try {
            h.removeTag("hs_lead");
            h.removeTag("hs_herd");
          } catch {
            // ignore
          }
          h.setDynamicProperty(S.K.trader, undefined);
          h.setDynamicProperty(S.K.herdLeader, undefined);
          S.markTamed(h);
          h.setDynamicProperty(S.K.tamed, true);
          h.setDynamicProperty(S.K.owner, player.id);
          S.setNum(h, S.K.trust, Math.max(1, S.bondOf(h)));
          AI.setMood(h, "calm");
          try {
            player.dimension.spawnParticle("minecraft:heart_particle", {
              x: h.location.x,
              y: h.location.y + 1.4,
              z: h.location.z,
            });
          } catch {
            // ignore
          }
          player.playSound("mob.horse.ambient");
          player.onScreenDisplay.setActionBar(`🐴 Куплена лошадь «${name}» за ${price} ${emeraldWord(price)}!`);
          back();
        }
      },
      iconOf("minecraft:emerald"),
    ),
    backEntry(back),
  ]);
}

function traderLots(player: any): any[] {
  try {
    const trader = player.dimension.getEntities({ location: player.location, maxDistance: 12, type: "hs:trader" })[0];
    if (!trader) return [];
    return player.dimension
      .getEntities({ location: trader.location, maxDistance: 20, families: ["horse"] })
      .filter((h: any) => h.getDynamicProperty(S.K.trader) === trader.id && !h.hasTag("hs_downed"))
      .slice(0, 4);
  } catch {
    return [];
  }
}

function openSellMenu(player: any): void {
  let horses: any[] = [];
  try {
    horses = player.dimension
      .getEntities({ location: player.location, maxDistance: 12, families: ["horse"] })
      .filter((h: any) => S.isTamed(h) && !h.hasTag("hs_downed") && h.getDynamicProperty(S.K.trader) === undefined);
  } catch {
    horses = [];
  }
  const back = () => openTraderMenu(player);
  if (horses.length === 0) {
    buildForm(player, "💰 Продать лошадь", "§7Рядом нет приручённой лошади для продажи.", [backEntry(back)]);
    return;
  }
  const list = horses.slice(0, 12);
  const body =
    "§7Коновод покупает приручённых лошадей рядом.\n" +
    "§7Цена: порода + прокачка + доверие + характер + настроение + команды + бонус за ухоженную лошадь.\n" +
    "§7Перед продажей покажем расчёт и вернём вещи с лошади.";
  const entries: any[] = [];
  for (let i = 0; i < list.length; i++) {
    const h = list[i];
    entries.push(
      button(
        `🐴 ${S.entityName(h)} (${S.breedLabel(h)}) — ${AI.priceBreakdown(h).total} ${emeraldWord(AI.priceBreakdown(h).total)}`,
        () => {
          const real = player.dimension
            .getEntities({ location: player.location, maxDistance: 12, families: ["horse"] })
            .find((e: any) => e.id === h.id);
          if (!real) {
            player.onScreenDisplay.setActionBar("🐴 Лошадь уже не рядом.");
            openSellMenu(player);
            return;
          }
          showDeal(player, real, "sell", () => openSellMenu(player));
        },
        iconOf("minecraft:emerald"),
      ),
    );
  }
  entries.push(backEntry(back));
  buildForm(player, "💰 Продать лошадь", body, entries);
}

// v1.9: market prices still change every Minecraft day.
function dayPrice(day: number, index: number, base: number): number {
  const h = Math.abs(Math.sin(day * 12.9898 + index * 78.233) * 43758.5453) % 1;
  const mult = [0.75, 0.8, 1, 1.15, 1.25][Math.floor(h * 5)];
  return Math.max(1, Math.round(base * mult));
}

const TRADER_BREEDS = [
  "arabian", "akhal_teke", "friesian", "shire", "clydesdale",
  "mustang", "appaloosa", "andalusian", "icelandic", "haflinger",
];

const TRADER_GOODS: Array<{ id: string; base: number; count: number; label: string }> = [
  { id: "hs:oats", base: 1, count: 4, label: "Овёс x4" },
  { id: "hs:clover", base: 1, count: 2, label: "Клевер x2" },
  { id: "hs:sweet_carrot", base: 2, count: 2, label: "Сладкая морковь x2" },
  { id: "hs:oat_mash", base: 3, count: 1, label: "Овсяная мешанка" },
  { id: "hs:rye_seeds", base: 1, count: 4, label: "Семена ржи x4" },
  { id: "hs:barley_seeds", base: 1, count: 4, label: "Семена ячменя x4" },
  { id: "hs:sunflower_seeds", base: 2, count: 2, label: "Семена подсолнуха x2" },
  { id: "hs:rye", base: 1, count: 4, label: "Рожь x4" },
  { id: "hs:barley", base: 1, count: 4, label: "Ячмень x4" },
];

// Finds a free spot next to the player so a summoned horse never spawns in a wall.
function safeSpot(dim: any, loc: any): { x: number; y: number; z: number } | undefined {
  const offsets: Array<[number, number]> = [
    [2, 0], [0, 2], [-2, 0], [0, -2], [2, 2], [-2, 2], [2, -2], [-2, -2], [1, 0], [0, 1], [-1, 0], [0, -1],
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
        // chunk may not be loaded
      }
    }
  }
  return undefined;
}

function dayAndIndex(): number {
  try {
    return world.getDay();
  } catch {
    return 0;
  }
}

function openTraderBreeds(player: any): void {
  const day = dayAndIndex();
  const again = () => openTraderBreeds(player);
  const body =
    `§7Изумрудов у тебя: §a${countItem(player, "minecraft:emerald")}\n` +
    (isFairActive() ? "§d🎪 Ярмарка Коноводов: скидка 25% на всех лошадей и товары!\n" : "") +
    "§7Лошадь появится рядом в свободном месте. Цены меняются каждое утро.";
  const entries: any[] = [];
  TRADER_BREEDS.forEach((id, i) => {
    const baseCost = dayPrice(day, i, 12);
    const cost = fairCost(baseCost);
    const arrow = baseCost < 12 ? "📉" : baseCost > 12 ? "📈" : "";
    entries.push(
      button(`🐴 ${breedRu(id)} — ${cost} ${emeraldWord(cost)} ${arrow}`.trim(), () => {
        if (countItem(player, "minecraft:emerald") < cost) {
          player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
          return;
        }
        const spot = safeSpot(player.dimension, player.location);
        if (!spot) {
          player.onScreenDisplay.setActionBar("🐴 Рядом нет свободного места для лошади.");
          return;
        }
        if (!takeItem(player, "minecraft:emerald", cost)) {
          player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
          return;
        }
        try {
          const e = player.dimension.spawnEntity(`hs:${id}`, spot);
          S.assignTrait(e);
        } catch {
          // ignore
        }
        player.playSound("random.orb");
        player.onScreenDisplay.setActionBar(`🐴 Призвана лошадь породы «${breedRu(id)}»!`);
        again();
      }),
    );
  });
  entries.push(backEntry(() => openTraderMenu(player)));
  buildForm(player, "🥚 Призвать породу", body, entries);
}

function openTraderGoods(player: any): void {
  const day = dayAndIndex();
  const again = () => openTraderGoods(player);
  const body =
    `§7Изумрудов у тебя: §a${countItem(player, "minecraft:emerald")}\n` +
    (isFairActive() ? "§d🎪 Ярмарка Коноводов: скидка 25% на корма и семена!\n" : "") +
    "§7Корма и семена. Цены меняются каждое утро.";
  const entries: any[] = [];
  TRADER_GOODS.forEach((o, i) => {
    const baseCost = dayPrice(day, i + 10, o.base);
    const cost = fairCost(baseCost);
    const arrow = baseCost < o.base ? "📉" : baseCost > o.base ? "📈" : "";
    entries.push(
      button(`${o.label} — ${cost} ${emeraldWord(cost)} ${arrow}`.trim(), () => {
        if (!takeItem(player, "minecraft:emerald", cost)) {
          player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
          return;
        }
        giveItemOrDrop(player, o.id, o.count);
        player.playSound("random.orb");
        again();
      }, iconOf(o.id)),
    );
  });
  entries.push(backEntry(() => openTraderMenu(player)));
  buildForm(player, "🌾 Корма и семена", body, entries);
}

function openTraderLots(player: any): void {
  const lots = traderLots(player);
  const back = () => openTraderMenu(player);
  if (lots.length === 0) {
    buildForm(player, "🐴 Купить с поводка", "§7Коновод сейчас не водит лошадей рядом. Загляни позже или позови его командой.", [backEntry(back)]);
    return;
  }
  const body =
    `§7Изумрудов у тебя: §a${countItem(player, "minecraft:emerald")}\n` +
    "§7Коновод водит лошадей на поводке. Нажми на лошадь, чтобы увидеть расчёт цены.\n" +
    "§7Купленная лошадь станет твоей и сохранит все свойства.";
  const entries: any[] = [];
  for (const h of lots) {
    const price = AI.priceBreakdown(h).total;
    entries.push(
      button(`🐴 ${S.breedLabel(h)} — ${price} ${emeraldWord(price)}`, () => {
        const real = player.dimension
          .getEntities({ location: player.location, maxDistance: 24, families: ["horse"] })
          .find((e: any) => e.id === h.id);
        if (!real) {
          player.onScreenDisplay.setActionBar("🐴 Лошадь уже увели.");
          openTraderLots(player);
          return;
        }
        showDeal(player, real, "buy", () => openTraderLots(player));
      }, iconOf("minecraft:leather")),
    );
  }
  entries.push(backEntry(back));
  buildForm(player, "🐴 Купить с поводка", body, entries);
}

export function openTraderMenu(player: any): void {
  const day = dayAndIndex();
  const lots = traderLots(player);
  const body =
    `§7Изумрудов у тебя: §a${countItem(player, "minecraft:emerald")}\n` +
    `§7Цены дня (день ${day}) меняются каждое утро.` +
    (lots.length > 0 ? `\n§7На поводке у Коновода: §e${lots.length} лош.` : "") +
    `\n${questSummary(player)}`;
  buildForm(player, "🧳 Бродячий Коновод", body, [
    button(`🐴 Купить с поводка (${lots.length})`, () => openTraderLots(player), iconOf("minecraft:leather")),
    button("🥚 Призвать породу (10)", () => openTraderBreeds(player), iconOf("hs:horse_scroll")),
    button("🌾 Корма и семена (9)", () => openTraderGoods(player), iconOf("hs:oats")),
    button("💰 Продать лошадь", () => openSellMenu(player), iconOf("minecraft:emerald")),
    button("📜 Контракт", () => openQuestMenu(player, () => openTraderMenu(player)), iconOf("hs:contract_book")),
    button("✖ Уйти", () => undefined),
  ]);
}

// ---- Farrier -------------------------------------------------------------

const FARRIER_SHOES: Array<[string, number]> = [
  ["hs:copper_horseshoe", 2],
  ["hs:iron_horseshoe", 4],
  ["hs:gold_horseshoe", 5],
  ["hs:diamond_horseshoe", 8],
  ["hs:netherite_horseshoe", 14],
  ["hs:winter_horseshoe", 6],
  ["hs:light_horseshoe", 6],
];

const FARRIER_SADDLES: Array<[string, number]> = [
  ["hs:saddle_race", 5],
  ["hs:saddle_battle", 6],
  ["hs:saddle_pack", 6],
  ["hs:saddle_royal", 10],
];

const FARRIER_ARMOR: Array<[string, number]> = [
  ["hs:copper_horse_armor", 6],
  ["hs:emerald_horse_armor", 12],
  ["hs:netherite_horse_armor", 18],
];

const FARRIER_TOOLS: Array<[string, number]> = [
  ["hs:whip", 3],
  ["hs:lasso", 4],
  ["hs:horse_scroll", 3],
  ["hs:saddle_lamp", 4],
];

function openFarrierList(player: any, title: string, emoji: string, list: Array<[string, number]>): void {
  const again = () => openFarrierList(player, title, emoji, list);
  const body =
    `§7Изумрудов у тебя: §a${countItem(player, "minecraft:emerald")}\n` +
    (isFairActive() ? "§d🎪 Ярмарка Коноводов: скидка 25% у Шорника!\n" : "") +
    "§7Нажми на предмет, чтобы купить.";
  const entries: any[] = [];
  for (const [id, baseCost] of list) {
    const cost = fairCost(baseCost);
    entries.push(
      button(`${emoji} ${itemRu(id)} — ${cost} ${emeraldWord(cost)}`, () => {
        if (!takeItem(player, "minecraft:emerald", cost)) {
          player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
          return;
        }
        giveItemOrDrop(player, id, 1);
        player.playSound("random.orb");
        again();
      }, iconOf(id)),
    );
  }
  entries.push(backEntry(() => openFarrierMenu(player)));
  buildForm(player, title, body, entries);
}

function openFarrierSell(player: any): void {
  const again = () => openFarrierSell(player);
  const oats = countItem(player, "hs:oats");
  const leather = countItem(player, "minecraft:leather");
  const body =
    `§7Сдай ресурсы и получи изумруды.\n` +
    `§7Овёс: §e${oats}/16 §7| Кожа: §e${leather}/8`;
  buildForm(player, "📦 Сдать ресурсы", body, [
    button(`🌾 Сдать 16 овса — 2 изумруда (у тебя: ${oats})`, () => {
      if (!takeItem(player, "hs:oats", 16)) {
        player.onScreenDisplay.setActionBar("🌾 Нужно 16 овса.");
        return;
      }
      giveItemOrDrop(player, "minecraft:emerald", 2);
      player.playSound("random.orb");
      again();
    }, iconOf("hs:oats")),
    button(`🟫 Сдать 8 кожи — 3 изумруда (у тебя: ${leather})`, () => {
      if (!takeItem(player, "minecraft:leather", 8)) {
        player.onScreenDisplay.setActionBar("🟫 Нужно 8 кожи.");
        return;
      }
      giveItemOrDrop(player, "minecraft:emerald", 3);
      player.playSound("random.orb");
      again();
    }, iconOf("minecraft:leather")),
    backEntry(() => openFarrierMenu(player)),
  ]);
}

export function openFarrierMenu(player: any): void {
  const body =
    `§7Продаёт подковы, сёдла, броню и инструменты.\n§7Изумрудов у тебя: §a${countItem(player, "minecraft:emerald")}\n` +
    questSummary(player);
  buildForm(player, "🔨 Мастер-Шорник", body, [
    button(`🥾 Подковы (${FARRIER_SHOES.length})`, () => openFarrierList(player, "🥾 Подковы", "🥾", FARRIER_SHOES), iconOf("hs:iron_horseshoe")),
    button(`🏇 Сёдла (${FARRIER_SADDLES.length})`, () => openFarrierList(player, "🏇 Сёдла", "🏇", FARRIER_SADDLES), iconOf("hs:saddle_race")),
    button(`🛡 Конская броня (${FARRIER_ARMOR.length})`, () => openFarrierList(player, "🛡 Конская броня", "🛡", FARRIER_ARMOR), iconOf("hs:emerald_horse_armor")),
    button(`🪢 Инструменты (${FARRIER_TOOLS.length})`, () => openFarrierList(player, "🪢 Инструменты", "🪢", FARRIER_TOOLS), iconOf("hs:whip")),
    button("📦 Сдать ресурсы", () => openFarrierSell(player), iconOf("hs:oats")),
    button("📜 Контракт", () => openQuestMenu(player, () => openFarrierMenu(player)), iconOf("hs:contract_book")),
    button("✖ Уйти", () => undefined),
  ]);
}

// ---- Horse scroll (v1.9: tabs, pages, distances, compass) ---------------

const compassTokens = new Map<string, number>();

function trackCompass(player: any, h: any): void {
  const token = (compassTokens.get(player.id) ?? 0) + 1;
  compassTokens.set(player.id, token);
  let ticks = 0;
  const timer = system.runInterval(() => {
    if (compassTokens.get(player.id) !== token || ticks++ > 20) {
      system.clearRun(timer);
      return;
    }
    try {
      if ((h as any).isValid === false || (player as any).isValid === false) {
        system.clearRun(timer);
        return;
      }
      if (h.dimension.id !== player.dimension.id) {
        player.onScreenDisplay.setActionBar(`🧭 ${S.entityName(h)} в другом измерении.`);
        system.clearRun(timer);
        return;
      }
      const d = distTo(player.location, h.location);
      player.onScreenDisplay.setActionBar(
        `🧭 ${S.entityName(h)}: ${directionArrow(player.location, h.location)} ${directionWord(player.location, h.location)} · ${Math.round(d)} м`,
      );
    } catch {
      system.clearRun(timer);
    }
  }, 10);
}

const SCROLL_PAGE = 12;

function scrollList(player: any, tab: "mine" | "all"): any[] {
  let list: any[] = [];
  try {
    list = player.dimension
      .getEntities({ location: player.location, maxDistance: 64, families: ["horse"] })
      .filter((h: any) => S.isTamed(h));
  } catch {
    list = [];
  }
  if (tab === "mine") list = list.filter((h: any) => h.getDynamicProperty(S.K.owner) === player.id);
  list.sort((a: any, b: any) => distTo(player.location, a.location) - distTo(player.location, b.location));
  return list;
}

function openScrollCard(player: any, h: any, tab: "mine" | "all", page: number): void {
  if (!h || (h as any).isValid === false) {
    openScroll(player, tab, page);
    return;
  }
  const back = () => openScroll(player, tab, page);
  const hp = S.healthOf(h);
  let d = 0;
  let dir = "";
  let arrow = "";
  try {
    d = distTo(player.location, h.location);
    dir = directionWord(player.location, h.location);
    arrow = directionArrow(player.location, h.location);
  } catch {
    // ignore
  }
  const owner = h.getDynamicProperty(S.K.owner) as string | undefined;
  const owned = owner === player.id;
  const roleDef = AI.roleDefOf(AI.roleOf(h));
  const moodDef = AI.MOOD_DEFS[AI.moodOf(h)];
  const body =
    `§l🐎 ${S.entityName(h)}§r  §7${S.breedLabel(h)}\n` +
    `§7Владелец: §f${owned ? "ты" : playerName(owner)}\n` +
    `§7Расстояние: §f${Math.round(d)} м ${arrow} ${dir}\n` +
    `§7Здоровье: §f${S.bar(hp.cur, hp.max, 10)} ${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}\n` +
    `§7Роль: §f${roleDef.emoji} ${roleDef.ru} §7| Настроение: §f${moodDef.emoji} ${moodDef.ru}\n` +
    `§7Статус: §f${statusOf(h) || "в строю"}`;
  buildForm(player, "🐴 Карточка лошади", body, [
    button("🧭 Показать направление (10 с)", () => trackCompass(player, h)),
    button("📋 Открыть паспорт", () => openHorseMenu(player, h), iconOf("hs:horse_scroll")),
    backEntry(back),
  ]);
}

type ScrollTab = "mine" | "all" | "maps";

const MAP_ICON_BY_PLACE: Record<string, string> = {
  royal_stable: "hs:map_royal_stable",
  water_mill: "hs:map_mill",
  caravanserai: "hs:map_caravanserai",
  ancient_arena: "hs:map_arena",
  unicorn_temple: "hs:map_unicorn",
  pegasus_nest: "hs:map_pegasus",
  ash_altar: "hs:map_infernal",
  moon_circle: "hs:map_moon",
};

function trackMapCompass(player: any, m: { label: string; x: number; y: number; z: number }): void {
  const token = (compassTokens.get(player.id) ?? 0) + 1;
  compassTokens.set(player.id, token);
  let ticks = 0;
  const target = { x: m.x + 0.5, y: m.y, z: m.z + 0.5 };
  const timer = system.runInterval(() => {
    if (compassTokens.get(player.id) !== token || ticks++ > 20) {
      system.clearRun(timer);
      return;
    }
    try {
      if ((player as any).isValid === false) {
        system.clearRun(timer);
        return;
      }
      const d = distTo(player.location, target);
      player.onScreenDisplay.setActionBar(
        `🧭 ${m.label}: ${directionArrow(player.location, target)} ${directionWord(player.location, target)} · ${Math.round(d)} м (${m.x}, ${m.z})`,
      );
    } catch {
      system.clearRun(timer);
    }
  }, 10);
}

function openScroll(player: any, tab: ScrollTab, page: number): void {
  const maps = getRecordedMaps();
  const mineCount = scrollList(player, "mine").length;
  const allCount = scrollList(player, "all").length;
  const tabEntries: any[] = [
    button(`${tab === "mine" ? "✓ " : ""}👤 Мои (${mineCount})`, () => openScroll(player, "mine", 0)),
    button(`${tab === "all" ? "✓ " : ""}🌍 Все рядом (${allCount})`, () => openScroll(player, "all", 0)),
    button(`${tab === "maps" ? "✓ " : ""}🗺 Карты (${maps.length})`, () => openScroll(player, "maps", 0), iconOf("hs:map_moon")),
  ];
  if (tab === "maps") {
    const body =
      `§7Записано карт: §e${maps.length}\n` +
      "§7Старые карты из сундуков попадают сюда после использования.\n" +
      "§7Нажми на карту — покажу направление на 10 секунд.";
    const entries: any[] = [...tabEntries, { kind: "divider" }];
    if (maps.length === 0) {
      entries.push({ kind: "label", text: "§7Пока нет записанных карт. Ищи старые карты в сундуках построек, ярмарки и обоза." });
    }
    for (const m of maps) {
      entries.push(
        button(
          `🗺 ${m.label} — ${m.x}, ${m.z}`,
          () => trackMapCompass(player, m),
          iconOf(MAP_ICON_BY_PLACE[m.place] ?? "hs:map_moon"),
        ),
      );
    }
    entries.push({ kind: "divider" });
    entries.push(button("✖ Закрыть", () => undefined));
    buildForm(player, "📜 Свиток лошадей", body, entries);
    return;
  }
  const list = scrollList(player, tab);
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / SCROLL_PAGE));
  const p = Math.max(0, Math.min(pages - 1, page));
  const slice = list.slice(p * SCROLL_PAGE, p * SCROLL_PAGE + SCROLL_PAGE);
  const body =
    `§7Показано: §e${total === 0 ? 0 : p * SCROLL_PAGE + 1}–${p * SCROLL_PAGE + slice.length} §7из §e${total}` +
    (pages > 1 ? ` §7(стр. ${p + 1}/${pages})` : "") +
    "\n§7Нажми на лошадь, чтобы открыть карточку с компасом и паспортом.";
  const entries: any[] = [...tabEntries, { kind: "divider" }];
  if (slice.length === 0) {
    entries.push({ kind: "label", text: tab === "mine" ? "§7У тебя пока нет приручённых лошадей рядом." : "§7Рядом нет приручённых лошадей." });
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
        `🐴 ${S.entityName(h)} — ${S.breedLabel(h)}, ${Math.round(d)} м${st ? ` · ${st}` : ""}`,
        () => openScrollCard(player, h, tab, p),
      ),
    );
  }
  if (pages > 1) {
    entries.push({ kind: "divider" });
    if (p > 0) entries.push(button("◀ Предыдущая страница", () => openScroll(player, tab, p - 1)));
    if (p + 1 < pages) entries.push(button("▶ Следующая страница", () => openScroll(player, tab, p + 1)));
  }
  entries.push({ kind: "divider" });
  entries.push(button("✖ Закрыть", () => undefined));
  buildForm(player, "📜 Свиток лошадей", body, entries);
}

export function showScroll(player: any, tab: ScrollTab = "mine"): void {
  openScroll(player, tab, 0);
}
