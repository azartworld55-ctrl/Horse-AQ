import { world, system, ItemStack } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import * as S from "./state";
import { breedOfEntity } from "./breeds";
import { openQuestMenu, questSummary, questEvent } from "./quests";
import { openBagsMenu, bagsOf } from "./extras";
import { grant } from "./achievements";
import { flightStamina } from "./flight";
import { GOAL_RU, goalOf, isCold } from "./behavior";
import * as AI from "./ai";

const ENCH_RU: Record<string, string> = {
  protection: "Защита",
  fire_protection: "Огнеупорность",
  feather_falling: "Невесомость",
  projectile_protection: "Защита от снарядов",
  blast_protection: "Защита от взрывов",
  thorns: "Шипы",
  unbreaking: "Прочность",
};

function armorEnchText(h: any): string {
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

function containerOf(p: any): any {
  try {
    return p.getComponent("minecraft:inventory")?.container;
  } catch {
    return undefined;
  }
}

export function countItem(p: any, typeId: string): number {
  const c = containerOf(p);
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

export function takeItem(p: any, typeId: string, count: number): boolean {
  if (countItem(p, typeId) < count) return false;
  const c = containerOf(p);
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

export function giveItem(p: any, typeId: string, count = 1): void {
  const c = containerOf(p);
  if (!c) return;
  try {
    c.addItem(new ItemStack(typeId, count));
  } catch {
    // ignore
  }
}

export function openHorseMenu(player: any, h: any): void {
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
  const parents = (h.getDynamicProperty(S.K.parents) as string | undefined) ?? "—";
  const klichka = ((h.getDynamicProperty(S.K.name) as string | undefined) ?? (h.nameTag && h.nameTag.length > 0 ? h.nameTag : "—"));
  const veltrapIdx = Math.round(S.getNum(h, S.K.veltrap, 0));
  const veltrapRu = veltrapIdx > 0 ? S.VELTRAPS[Math.min(S.VELTRAPS.length, veltrapIdx) - 1] : "нет";
  const bagsN = bagsOf(h).length;
  const downed = h.hasTag("hs_downed");
  const mode = (h.getDynamicProperty(S.K.mode) as string | undefined) ?? "free";
  const modeRu = mode === "follow" ? "Идти следом" : mode === "stay" ? "Ждать здесь" : "Пастись свободно";
  const rest = Math.round(S.getNum(h, S.K.rest, 0));
  const flying = h.getDynamicProperty(S.K.flight) === true;
  const stateRu = flying ? "🪽 В полёте" : rest === 2 ? "💤 Спит" : rest === 1 ? "😴 Отдыхает" : "Бодрствует";
  const wet = h.getDynamicProperty(S.K.wet) === true ? "мокрая" : "сухая";
  const sick = isCold(h);
  const flyLine = br && br.perk === "glide" ? `\n🪽 Силы полёта: §f${flightStamina(h)}% §7(посмотри вверх верхом — взлёт, вниз — посадка)` : "";
  const roleDef = AI.roleDefOf(AI.roleOf(h));
  const moodDef = AI.MOOD_DEFS[AI.moodOf(h)];
  const goalRu = GOAL_RU[goalOf(h)] ?? "отдыхает";
  const cmds = AI.commandsOf(h);
  const cmdsRu = cmds.length > 0 ? cmds.map((c) => AI.CMD_RU[c] ?? c).join(", ") : "нет";

  const body = [
    `§l🐎 ${S.entityName(h)}`,
    `§7Кличка: §f${klichka}`,
    `§7Порода: §f${S.breedLabel(h)}${br && br.mythical ? " ✨" : ""}`,
    `${trait.emoji} Характер: §f${trait.ru}`,
    `${roleDef.emoji} Роль: §f${roleDef.ru} §7| Настроение: §f${moodDef.emoji} ${moodDef.ru}`,
    `❤ Доверие: §f${S.bondStars(lvl)} §7(${bond.toFixed(1)}/5)`,
    `👪 Родители: §f${parents}`,
    `❤ Здоровье: §f${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}`,
    `⚡ Выносливость: §f${Math.round(st)}%`,
    `💧 Жажда: §f${Math.round(thirst)}%`,
    `🏇 Аллюр: §f${S.GAIT_NAMES[gait]} §7| Команда: §f${modeRu}`,
    `🎯 Занятие: §f${goalRu}`,
    `🎓 Команды: §f${cmdsRu}`,
    `🧠 Память: §f${AI.memSummary(h)}`,
    `🏆 Прокачка: §fур. ${Math.floor(boot / 10) + 1} (${Math.floor(boot % 10)}/10)`,
    `🥾 Подкова: §f${shoe ? `${shoe.name} (${S.getNum(h, S.K.shoeDura, shoe.durability)})` : "нет"}`,
    `🧣 Вальтрап: §f${veltrapRu} §7| 🎒 Сумки: §f${bagsN}/27`,
    `✨ Зачарование брони: §f${armorEnchText(h)}`,
    `🛏 Состояние: §f${stateRu} §7| Шерсть: §f${wet}`,
    sick ? "§c🤧 Простужена: дай пучок трав или поставь в тёплое стойло/костёр." : "🤧 Простуда: §fнет",
    downed ? "§c⭐ Лошадь ослаблена! Покорми её, чтобы поднять." : "",
  ]
    .filter((l) => l.length > 0)
    .join("\n") + flyLine;

  const form = new ActionFormData()
    .title("📋 Паспорт лошади")
    .body(body)
    .button(`🏇 Аллюр: ${S.GAIT_NAMES[gait]}`)
    .button(`🧭 Команда: ${modeRu}`)
    .button("💖 Погладить")
    .button("✏ Переименовать")
    .button("🥾 Подковать (подкова в руке)")
    .button("🗑 Снять подкову")
    .button("🦘 Встать на дыбы (доверие 4+)")
    .button("🎒 Сумки (27)")
    .button(`🎖 Роль в табуне: ${roleDef.ru}`)
    .button("📣 Созвать табун и вести к кормушке")
    .button("❌ Закрыть");

  form.show(player).then((res: any) => {
    if (res.canceled) return;
    const sel: number = res.selection;
    system.run(() => {
      try {
        if (sel === 0) {
          const ng = (gait + 1) % 4;
          S.setNum(h, S.K.gait, ng);
          player.playSound("random.click");
          player.onScreenDisplay.setActionBar(`🏇 Аллюр: ${S.GAIT_NAMES[ng]}`);
        } else if (sel === 1) {
          const next = mode === "follow" ? "stay" : mode === "stay" ? "free" : "follow";
          S.setMode(h, next);
          if (next === "follow") AI.addCommand(h, "follow");
          if (next === "stay") AI.addCommand(h, "stay");
          h.setDynamicProperty(S.K.owner, player.id);
          const ru = next === "follow" ? "Идти следом" : next === "stay" ? "Ждать здесь" : "Пастись свободно";
          player.onScreenDisplay.setActionBar(`🧭 Команда: ${ru}`);
        } else if (sel === 2) {
          const old = S.bondLevel(h);
          S.setNum(h, S.K.trust, Math.min(5, S.bondOf(h) + 0.15));
          h.dimension.spawnParticle("minecraft:heart_particle", { x: h.location.x, y: h.location.y + 1.5, z: h.location.z });
          player.playSound("mob.horse.ambient");
          const nl = S.bondLevel(h);
          if (nl !== old) player.onScreenDisplay.setActionBar(`💖 Доверие: ${S.bondStars(nl)}`);
        } else if (sel === 3) {
          const mf = new ModalFormData().title("✏ Имя лошади").textField("Имя", "Например: Ветер", { defaultValue: S.entityName(h) }).submitButton("Сохранить");
          mf.show(player).then((r: any) => {
            if (r.canceled) return;
            const name = String(r.formValues?.[0] ?? "").trim().slice(0, 32);
            if (name.length > 0) {
              system.run(() => {
                try {
                  h.setDynamicProperty(S.K.name, name);
                  h.nameTag = name;
                } catch {
                  // ignore
                }
              });
            }
          });
        } else if (sel === 4) {
          const inv = containerOf(player);
          const idx = player.selectedSlotIndex;
          const held = inv?.getItem(idx);
          if (held && S.SHOES[held.typeId]) {
            if (held.amount > 1) {
              held.amount -= 1;
              inv.setItem(idx, held);
            } else {
              inv.setItem(idx, undefined);
            }
            h.setDynamicProperty(S.K.shoe, held.typeId);
            S.setNum(h, S.K.shoeDura, S.SHOES[held.typeId].durability);
            player.playSound("random.anvil_use");
            player.onScreenDisplay.setActionBar(`🥾 Надета подкова: ${S.SHOES[held.typeId].name}`);
          } else {
            player.onScreenDisplay.setActionBar("🥾 Возьми подкову в руку и повтори.");
          }
        } else if (sel === 5) {
          h.setDynamicProperty(S.K.shoe, undefined);
          h.setDynamicProperty(S.K.shoeDura, undefined);
          player.playSound("random.anvil_use");
          player.onScreenDisplay.setActionBar("🥾 Подкова снята.");
        } else if (sel === 6) {
          if (S.bondLevel(h) >= 4) {
            try {
              h.applyImpulse({ x: 0, y: 0.45, z: 0 });
              h.playSound("mob.horse.angry");
              h.dimension.spawnParticle("minecraft:critical_hit_emitter", { x: h.location.x, y: h.location.y + 1.6, z: h.location.z });
              grant(player, "rear");
            } catch {
              // ignore
            }
          } else {
            player.onScreenDisplay.setActionBar("Доверие ниже 4 — лошадь не слушается.");
          }
        } else if (sel === 7) {
          openBagsMenu(player, h);
        } else if (sel === 8) {
          openRoleMenu(player, h);
        } else if (sel === 9) {
          if (AI.roleOf(h) !== "leader") {
            player.onScreenDisplay.setActionBar("📣 Сначала назначь роль «Вожак» в паспорте.");
          } else {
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
          }
        }
      } catch {
        // ignore
      }
    });
  });
}

function openRoleMenu(player: any, h: any): void {
  const cur = AI.roleOf(h);
  const form = new ActionFormData()
    .title("🎖 Роль в табуне")
    .body(`§7Лошадь: §f${S.entityName(h)}\n§7Роль даёт бонусы в поведении.`);
  for (const d of AI.ROLE_DEFS) {
    form.button(`${d.emoji} ${d.ru}${d.id === cur ? " ✓" : ""} — ${d.desc}`);
  }
  form.button("❌ Назад");
  form
    .show(player)
    .then((res: any) => {
      if (res.canceled) return;
      const sel: number = res.selection;
      system.run(() => {
        try {
          if (sel >= AI.ROLE_DEFS.length) return;
          const d = AI.ROLE_DEFS[sel];
          AI.setRole(h, d.id);
          player.playSound("random.click");
          player.onScreenDisplay.setActionBar(`🎖 Роль: ${d.emoji} ${d.ru}`);
        } catch {
          // ignore
        }
      });
    })
    .catch(() => undefined);
}

function showScroll(player: any): void {
  let list: any[] = [];
  try {
    list = player.dimension.getEntities({ families: ["horse"] }).filter((e: any) => S.isTamed(e));
  } catch {
    list = [];
  }
  const lines = list.slice(0, 15).map((h: any, i: number) => {
    const hp = S.healthOf(h);
    const loc = h.location;
    return `${i + 1}. ${S.entityName(h)} — ${S.breedLabel(h)}, ❤${Math.ceil(hp.cur)}/${Math.ceil(hp.max)}, ${h.hasTag("hs_downed") ? "ослаблена" : "в строю"}, (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})`;
  });
  const body = lines.length > 0 ? lines.join("\n") : "Поблизости нет твоих прирученных лошадей.";
  new ActionFormData().title("📜 Свиток лошадей").body(body).button("OK").show(player).catch(() => undefined);
}

interface Offer {
  name: string;
  base: number;
  item?: string;
  count?: number;
  breed?: string;
}

const BREEDS_RU: Record<string, string> = {
  arabian: "Арабская", akhal_teke: "Ахалтекинская", friesian: "Фризская", shire: "Шайр",
  clydesdale: "Клайдсдейл", mustang: "Мустанг", appaloosa: "Аппалуза", andalusian: "Андалузская",
  icelandic: "Исландская", haflinger: "Хайфлингер",
};

const TRADER_OFFERS: Offer[] = [
  ...[
    "arabian", "akhal_teke", "friesian", "shire", "clydesdale",
    "mustang", "appaloosa", "andalusian", "icelandic", "haflinger",
  ].map((id) => ({ name: `🥚 Яйцо породы «${BREEDS_RU[id] ?? id}»`, base: 12, breed: id })),
  { name: "🌾 Овёс x4", base: 1, item: "hs:oats", count: 4 },
  { name: "🍀 Клевер x2", base: 1, item: "hs:clover", count: 2 },
  { name: "🥕 Сладкая морковь x2", base: 2, item: "hs:sweet_carrot", count: 2 },
  { name: "🥣 Овсяная мешанка", base: 3, item: "hs:oat_mash", count: 1 },
  { name: "🌱 Семена ржи x4", base: 1, item: "hs:rye_seeds", count: 4 },
  { name: "🌱 Семена ячменя x4", base: 1, item: "hs:barley_seeds", count: 4 },
  { name: "🌻 Семена подсолнуха x2", base: 2, item: "hs:sunflower_seeds", count: 2 },
  { name: "🌾 Рожь x4", base: 1, item: "hs:rye", count: 4 },
  { name: "🌾 Ячмень x4", base: 1, item: "hs:barley", count: 4 },
];

// The market changes prices every Minecraft day (0.75x .. 1.25x of the base price).
function dayPrice(day: number, index: number, base: number): number {
  const h = Math.abs(Math.sin(day * 12.9898 + index * 78.233) * 43758.5453) % 1;
  const mult = [0.75, 0.8, 1, 1.15, 1.25][Math.floor(h * 5)];
  return Math.max(1, Math.round(base * mult));
}

function emeraldWord(n: number): string {
  const m = n % 100;
  if (m >= 11 && m <= 14) return "изумрудов";
  const k = n % 10;
  return k === 1 ? "изумруд" : k >= 2 && k <= 4 ? "изумруда" : "изумрудов";
}

// v1.8 horse market: the price is shown by factors (breed, training, trust,
// trait, mood, commands, green bonus for a well-groomed horse).
function showDeal(player: any, h: any, mode: "buy" | "sell", back: () => void): void {
  const pb = AI.priceBreakdown(h);
  const lines = pb.lines
    .map((l) => `${l.v > 0 ? "§a+" : l.v < 0 ? "§c" : "§7"}${l.v} §f— ${l.ru}${l.note ? ` §a(${l.note})` : ""}`)
    .join("\n");
  const title = mode === "buy" ? `🐴 Купить: ${S.entityName(h)}` : `🐴 Продать: ${S.entityName(h)}`;
  const body =
    `§7Порода: §f${S.breedLabel(h)}\n§7Цена по факторам:\n${lines}\n§7Итого: §a${pb.total} ${emeraldWord(pb.total)}\n` +
    (mode === "buy" ? "§7Лошадь станет твоей и будет слушаться." : "§7Лошадь уйдёт навсегда. Изумруды будут выданы сразу.");
  new ActionFormData()
    .title(title)
    .body(body)
    .button(mode === "buy" ? `✅ Купить за ${pb.total}` : `✅ Продать за ${pb.total}`)
    .button("❌ Назад")
    .show(player)
    .then((res: any) => {
      if (res.canceled) return;
      const sel: number = res.selection;
      system.run(() => {
        try {
          if (sel === 1) {
            back();
            return;
          }
          const price = AI.priceBreakdown(h).total;
          const name = S.entityName(h);
          const br = breedOfEntity(h.typeId);
          if (mode === "sell") {
            h.remove();
            giveItem(player, "minecraft:emerald", price);
            player.playSound("random.orb");
            player.onScreenDisplay.setActionBar(`🐴 Продана лошадь «${name}» за ${price} изумрудов.`);
            questEvent(player, "sell_breed", br ? br.id : "");
            grant(player, "trader");
          } else {
            if (countItem(player, "minecraft:emerald") < price) {
              player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
              return;
            }
            let loc: any;
            try {
              loc = h.location;
            } catch {
              return;
            }
            if (!takeItem(player, "minecraft:emerald", price)) {
              player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
              return;
            }
            const trait = S.traitOf(h).id;
            const trust = Math.max(1, S.bondOf(h));
            const tag = h.nameTag;
            const typeId = h.typeId;
            const adopted = player.dimension.spawnEntity(typeId, loc);
            try {
              adopted.triggerEvent("hs:spawn_tame_adult");
            } catch {
              // ignore
            }
            S.markTamed(adopted);
            adopted.setDynamicProperty(S.K.tamed, true);
            adopted.setDynamicProperty(S.K.owner, player.id);
            adopted.setDynamicProperty(S.K.trait, trait);
            S.setNum(adopted, S.K.trust, trust);
            AI.setMood(adopted, "calm");
            if (tag) adopted.nameTag = tag;
            try {
              h.remove();
            } catch {
              // ignore
            }
            player.dimension.spawnParticle("minecraft:heart_particle", { x: loc.x, y: loc.y + 1.4, z: loc.z });
            player.playSound("mob.horse.ambient");
            player.onScreenDisplay.setActionBar(`🐴 Куплена лошадь «${name}» за ${price} изумрудов!`);
          }
        } catch {
          // ignore
        }
      });
    })
    .catch(() => undefined);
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
  if (horses.length === 0) {
    player.onScreenDisplay.setActionBar("Рядом нет приручённой лошади для продажи.");
    return;
  }
  const list = horses.slice(0, 12);
  const form = new ActionFormData()
    .title("🐴 Рынок лошадей")
    .body(
      "§7Коновод покупает приручённых лошадей рядом.\n" +
        "§7Цена по факторам: порода + прокачка + доверие + характер + настроение + команды + зелёный бонус за ухоженную лошадь.\n" +
        "§7Нажми на лошадь, чтобы увидеть весь расчёт.",
    );
  for (const h of list) {
    form.button(`🐴 ${S.entityName(h)} (${S.breedLabel(h)}) — ${AI.priceBreakdown(h).total} изумрудов`);
  }
  form.button("❌ Назад");
  form
    .show(player)
    .then((res: any) => {
      if (res.canceled) return;
      const sel: number = res.selection;
      system.run(() => {
        try {
          if (sel === list.length) {
            openTraderMenu(player);
            return;
          }
          const h = list[sel];
          if (!h) return;
          showDeal(player, h, "sell", () => openSellMenu(player));
        } catch {
          // ignore
        }
      });
    })
    .catch(() => undefined);
}

export function openTraderMenu(player: any): void {
  let day = 0;
  try {
    day = world.getDay();
  } catch {
    day = 0;
  }
  const offers = TRADER_OFFERS.map((o, i) => ({ ...o, cost: dayPrice(day, i, o.base) }));
  // v1.8: horses that the Wandering Trader really leads nearby.
  let lots: any[] = [];
  try {
    const trader = player.dimension.getEntities({ location: player.location, maxDistance: 12, type: "hs:trader" })[0];
    if (trader) {
      lots = player.dimension
        .getEntities({ location: trader.location, maxDistance: 20, families: ["horse"] })
        .filter((h: any) => h.getDynamicProperty(S.K.trader) === trader.id && !h.hasTag("hs_downed"))
        .slice(0, 4);
    }
  } catch {
    lots = [];
  }
  const form = new ActionFormData()
    .title("🧳 Бродячий Коновод")
    .body(
      "§7Покупает лошадей и продаёт яйца пород, корма.\n§7Изумрудов у тебя: §a" + countItem(player, "minecraft:emerald") +
        `\n§7Цены дня (день ${day}) — меняются каждое утро.` +
        (lots.length > 0 ? `\n§7На поводке у Коновода: §e${lots.length} лош.` : "") +
        "\n" + questSummary(player),
    );
  for (const o of offers) {
    const arrow = o.cost < o.base ? "📉" : o.cost > o.base ? "📈" : "";
    form.button(`${o.name} — ${o.cost} ${emeraldWord(o.cost)} ${arrow}`.trim());
  }
  for (const h of lots) {
    const price = AI.priceBreakdown(h).total;
    form.button(`🐴 Купить с поводка: ${S.breedLabel(h)} — ${price} ${emeraldWord(price)}`);
  }
  form.button("🐴 Продать лошадь (рынок)");
  form.button("📜 Контракт");
  form.button("❌ Уйти");

  form.show(player).then((res: any) => {
    if (res.canceled) return;
    const sel: number = res.selection;
    system.run(() => {
      try {
        if (sel < offers.length) {
          const o = offers[sel];
          if (!takeItem(player, "minecraft:emerald", o.cost)) {
            player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
            return;
          }
          if (o.breed) {
            const loc = player.location;
            player.dimension.spawnEntity(`hs:${o.breed}`, { x: loc.x + 2, y: loc.y, z: loc.z });
            player.onScreenDisplay.setActionBar(`🥚 Призвана порода: ${BREEDS_RU[o.breed]}`);
          } else if (o.item) {
            giveItem(player, o.item, o.count ?? 1);
          }
          player.playSound("random.orb");
        } else if (sel < offers.length + lots.length) {
          const h = lots[sel - offers.length];
          if (h) showDeal(player, h, "buy", () => openTraderMenu(player));
        } else if (sel === offers.length + lots.length) {
          system.run(() => openSellMenu(player));
        } else if (sel === offers.length + lots.length + 1) {
          system.run(() => openQuestMenu(player));
        }
      } catch {
        // ignore
      }
    });
  });
}

interface ShopOffer {
  label: string;
  cost: number;
  item: string;
  count: number;
}

const FARRIER_OFFERS: ShopOffer[] = [
  { label: "🥾 Медная подкова — 2 изумруда", cost: 2, item: "hs:copper_horseshoe", count: 1 },
  { label: "🥾 Железная подкова — 4 изумруда", cost: 4, item: "hs:iron_horseshoe", count: 1 },
  { label: "🥾 Золотая подкова — 5 изумрудов", cost: 5, item: "hs:gold_horseshoe", count: 1 },
  { label: "🥾 Алмазная подкова — 8 изумрудов", cost: 8, item: "hs:diamond_horseshoe", count: 1 },
  { label: "🥾 Незеритовая подкова — 14 изумрудов", cost: 14, item: "hs:netherite_horseshoe", count: 1 },
  { label: "🥾 Зимняя подкова — 6 изумрудов", cost: 6, item: "hs:winter_horseshoe", count: 1 },
  { label: "🥾 Лёгкая подкова — 6 изумрудов", cost: 6, item: "hs:light_horseshoe", count: 1 },
  { label: "🏇 Скаковое седло — 5 изумрудов", cost: 5, item: "hs:saddle_race", count: 1 },
  { label: "🏇 Боевое седло — 6 изумрудов", cost: 6, item: "hs:saddle_battle", count: 1 },
  { label: "🏇 Вьючное седло — 6 изумрудов", cost: 6, item: "hs:saddle_pack", count: 1 },
  { label: "🏇 Королевское седло — 10 изумрудов", cost: 10, item: "hs:saddle_royal", count: 1 },
  { label: "🛡 Медная конская броня — 6 изумрудов", cost: 6, item: "hs:copper_horse_armor", count: 1 },
  { label: "🛡 Изумрудная конская броня — 12 изумрудов", cost: 12, item: "hs:emerald_horse_armor", count: 1 },
  { label: "🛡 Незеритовая конская броня — 18 изумрудов", cost: 18, item: "hs:netherite_horse_armor", count: 1 },
  { label: "🪢 Хлыст — 3 изумруда", cost: 3, item: "hs:whip", count: 1 },
  { label: "🪢 Лассо — 4 изумруда", cost: 4, item: "hs:lasso", count: 1 },
  { label: "📜 Свиток лошадей — 3 изумруда", cost: 3, item: "hs:horse_scroll", count: 1 },
  { label: "💡 Фонарь на седло — 4 изумруда", cost: 4, item: "hs:saddle_lamp", count: 1 },
];

export function openFarrierMenu(player: any): void {
  const form = new ActionFormData()
    .title("🔨 Мастер-Шорник")
    .body("§7Продаёт подковы, сёдла, броню и инструменты.\n§7Изумрудов у тебя: §a" + countItem(player, "minecraft:emerald") + "\n" + questSummary(player));
  for (const o of FARRIER_OFFERS) form.button(o.label);
  form.button("🌾 Сдать 16 овса — 2 изумруда");
  form.button("🟫 Сдать 8 кожи — 3 изумруда");
  form.button("📜 Контракт");
  form.button("❌ Уйти");

  form.show(player).then((res: any) => {
    if (res.canceled) return;
    const sel: number = res.selection;
    system.run(() => {
      try {
        if (sel < FARRIER_OFFERS.length) {
          const o = FARRIER_OFFERS[sel];
          if (!takeItem(player, "minecraft:emerald", o.cost)) {
            player.onScreenDisplay.setActionBar("Недостаточно изумрудов.");
            return;
          }
          giveItem(player, o.item, o.count);
          player.playSound("random.orb");
        } else if (sel === FARRIER_OFFERS.length) {
          if (takeItem(player, "hs:oats", 16)) {
            giveItem(player, "minecraft:emerald", 2);
            player.playSound("random.orb");
          } else player.onScreenDisplay.setActionBar("Нужно 16 овса.");
        } else if (sel === FARRIER_OFFERS.length + 1) {
          if (takeItem(player, "minecraft:leather", 8)) {
            giveItem(player, "minecraft:emerald", 3);
            player.playSound("random.orb");
          } else player.onScreenDisplay.setActionBar("Нужно 8 кожи.");
        } else if (sel === FARRIER_OFFERS.length + 2) {
          system.run(() => openQuestMenu(player));
        }
      } catch {
        // ignore
      }
    });
  });
}

export { showScroll };
