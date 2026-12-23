import { world } from "@minecraft/server";
import { BREEDS, MYTHICAL_BREEDS, getBreed, type Breed } from "./breeds";
import * as S from "./state";
import { onChatCall } from "./behavior";
import {
  EVENT_KINDS,
  STRUCT_META,
  activeEventList,
  allPlaceNames,
  eventHelp,
  eventLabel,
  getRecordedMaps,
  isFairActive,
  placeNamedResult,
  resolveEventKind,
  resolvePlaceName,
  stopEvents,
  triggerEvent,
} from "./events";
import { legacyPlaceNames, placeLegacyNear } from "./structures";
import {
  clearErrors,
  errorBreakdown,
  errorTotal,
  logError,
  recentErrors,
  uniqueErrorCount,
} from "./diag";
import { MOD_VERSION } from "./version";

// v2.1 "Обновление Админа": /scriptevent hs:* admin commands for events,
// horses, NPCs, buildings, maps, status and the error journal.
// Full list and examples: COMMANDS.md in the repository root.

const P = "§6[hs] §r";
const ERR = "§c[hs] §r";
const TAME_WORDS = new Set(["tame", "tamed", "приручить", "приручённая", "прирученная", "ручная", "t"]);
const FOAL_WORDS = new Set(["foal", "baby", "жеребёнок", "жеребенок", "малыш", "f"]);
const RANDOM_WORDS = new Set(["random", "случайная", "случайно", "любая", "рандом"]);
const MYTH_WORDS = new Set(["myth", "mythical", "мифическая", "мифик", "мифический"]);

function playerOf(source: any): any | undefined {
  return source && source.typeId === "minecraft:player" ? source : undefined;
}

function needPlayer(source: any, usage: string): string {
  return ERR + `Команда работает только от игрока. ${usage}`;
}

function spawnAt(player: any, typeId: string, dx: number, dz: number): any {
  try {
    const loc = player.location;
    return player.dimension.spawnEntity(typeId, {
      x: Math.floor(loc.x) + dx + 0.5,
      y: loc.y,
      z: Math.floor(loc.z) + dz + 0.5,
    });
  } catch (e) {
    logError("admin:spawn:" + typeId, e);
    return undefined;
  }
}

// ---- Horses ---------------------------------------------------------------

function cmdBreed(args: string[], source: any): string {
  const player = playerOf(source);
  const usage = "§7Использование: /scriptevent hs:breed <id|random|myth> [1..10] [tame] [foal]";
  if (!player) return needPlayer(source, usage);
  if (args.length === 0) return ERR + usage + " §7Список пород: /scriptevent hs:list";

  const raw = args[0].toLowerCase().replace(/^hs:/, "");
  let breed: Breed | undefined;
  if (RANDOM_WORDS.has(raw)) {
    breed = BREEDS[Math.floor(Math.random() * BREEDS.length)];
  } else if (MYTH_WORDS.has(raw)) {
    breed = MYTHICAL_BREEDS[Math.floor(Math.random() * MYTHICAL_BREEDS.length)];
  } else {
    breed = getBreed(raw);
  }
  if (!breed) return ERR + `Нет такой породы: «${raw}». §7Список: /scriptevent hs:list`;

  let count = 1;
  let tame = false;
  let foal = false;
  for (const arg of args.slice(1)) {
    const t = arg.toLowerCase();
    if (/^\d+$/.test(t)) {
      count = Math.max(1, Math.min(10, parseInt(t, 10)));
    } else if (TAME_WORDS.has(t)) {
      tame = true;
    } else if (FOAL_WORDS.has(t)) {
      foal = true;
    } else {
      return ERR + `Лишний аргумент «${arg}». §7` + usage;
    }
  }

  let made = 0;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const dist = count === 1 ? 2 : 2.5;
    const dx = Math.round(Math.cos(angle) * dist);
    const dz = Math.round(Math.sin(angle) * dist);
    const e = spawnAt(player, `hs:${breed.id}`, dx || 2, dz);
    if (!e) continue;
    made++;
    try {
      if (foal) {
        e.triggerEvent("minecraft:entity_born");
      } else {
        S.assignTrait(e);
      }
      if (tame) {
        e.triggerEvent("hs:on_tame");
        S.markTamed(e);
        e.setDynamicProperty(S.K.tamed, true);
        e.setDynamicProperty(S.K.owner, player.id);
        S.setNum(e, S.K.trust, 3);
      }
    } catch (e2) {
      logError("admin:breed:setup", e2);
    }
  }
  if (made === 0) return ERR + `Не удалось призвать породу ${breed.name.ru}.`;
  const notes: string[] = [];
  if (tame) notes.push("приручённые");
  if (foal) notes.push("жеребята");
  return (
    `§a[hs] §rПризвано: §e${made} × ${breed.name.ru} §7(${breed.id})` +
    (notes.length ? `, §a${notes.join(", ")}` : "") +
    `.`
  );
}

function cmdList(): string {
  const lines = BREEDS.map((b) => `§e${b.id}§r — ${b.name.ru}${b.mythical ? " ✨" : ""}`);
  return `§6[hs] §rПороды (${BREEDS.length}, мифических: ${MYTHICAL_BREEDS.length}):\n§7${lines.join("\n§7")}\n§7Призвать: /scriptevent hs:breed <id> [1..10] [tame] [foal]`;
}

function cmdNpc(args: string[], source: any): string {
  const player = playerOf(source);
  const usage = "§7Использование: /scriptevent hs:npc <trader|farrier>";
  if (!player) return needPlayer(source, usage);
  const raw = (args[0] ?? "trader").toLowerCase().replace(/^hs:/, "");
  let typeId: string;
  let title: string;
  if (raw === "trader" || raw === "коновод" || raw === "бродячий_коновод") {
    typeId = "hs:trader";
    title = "Бродячий Коновод";
  } else if (raw === "farrier" || raw === "шорник" || raw === "мастер-шорник") {
    typeId = "hs:farrier";
    title = "Мастер-Шорник";
  } else {
    return ERR + `Неизвестный NPC «${raw}». §7` + usage;
  }
  if (!spawnAt(player, typeId, 2, 0)) return ERR + `Не удалось призвать NPC ${title}.`;
  return `§a[hs] §rNPC призван: §e${title} §7(${typeId})`;
}

// ---- Events ---------------------------------------------------------------

function cmdEvent(args: string[], source: any): string {
  const player = playerOf(source);
  const raw0 = (args[0] ?? "").toLowerCase();
  const usage = "§7Использование: /scriptevent hs:event <raid|herd|fair|moon|train|camp|list|stop>";

  if (raw0 === "list" || raw0 === "список" || raw0 === "статус") {
    const active = activeEventList();
    if (active.length === 0) return P + "Активных событий нет.";
    const lines = active.map((e) => {
      const state = e.cleared ? "завершается" : "идёт";
      return `§e${e.label} §7(${e.kind}, ${state}) §r— ${e.x}, ${e.y}, ${e.z}`;
    });
    return `§6[hs] §rАктивные события (${active.length}):\n§7${lines.join("\n§7")}`;
  }
  if (raw0 === "stop" || raw0 === "стоп" || raw0 === "clear" || raw0 === "очистить" || raw0 === "отмена") {
    const res = stopEvents();
    if (res.events === 0 && res.removed === 0) return P + "Активных событий не было. Остатки событий убраны.";
    return `§a[hs] §rСобытия остановлены: §e${res.events}` +
      (res.labels.length ? ` §7(${res.labels.join(", ")})` : "") +
      `, §7убрано сущностей: ${res.removed}.`;
  }
  if (!raw0 || raw0 === "help" || raw0 === "помощь") {
    return P + usage + " §7События: raid — Чёрный Табун, herd — большой табун, fair — Ярмарка, moon — Полная Луна, train — Обоз, camp — Лагерь конокрадов. Русские имена тоже работают (например, «ярмарка»).";
  }

  const kind = resolveEventKind(raw0);
  if (!(EVENT_KINDS as readonly string[]).includes(kind)) {
    if (kind === "arena") {
      return ERR + "Волна Арены запускается у Алтаря Арены в Древней Арене. §7Поставь её: /scriptevent hs:place ancient_arena";
    }
    return ERR + `Неизвестное событие «${raw0}». §7` + eventHelp();
  }
  if (!player) return needPlayer(source, usage);
  if (triggerEvent(kind, player)) {
    return `§a[hs] §rСобытие запущено: §e${eventLabel(kind)} §7(${kind}). §7Посмотреть: /scriptevent hs:event list`;
  }
  return ERR + `Не удалось запустить событие «${eventLabel(kind)}»: рядом нет ровного места. Попробуй выйти на открытую поляну.`;
}

// ---- Buildings and maps ---------------------------------------------------

function cmdPlace(args: string[], source: any): string {
  const player = playerOf(source);
  const raw = (args[0] ?? "").toLowerCase();
  const usage = "§7Использование: /scriptevent hs:place <id|list|random>";
  if (!raw) return ERR + usage + " §7Список: /scriptevent hs:place list";
  if (raw === "list" || raw === "список") {
    const lines = allPlaceNames().map((key) => {
      const info = STRUCT_META.structures[key];
      const tag = info.event ? " §7[событийная]" : "";
      return `§e${key}§r — ${info.title}${tag}`;
    });
    return `§6[hs] §rПостройки (${lines.length}):\n§7${lines.join("\n§7")}\n§7Поставить: /scriptevent hs:place <id> (например, royal_stable)`;
  }
  if (!player) return needPlayer(source, usage);
  let key: string | undefined;
  if (raw === "random" || raw === "случайная" || raw === "случайно") {
    const names = allPlaceNames();
    key = names[Math.floor(Math.random() * names.length)];
  } else {
    key = resolvePlaceName(raw);
  }
  if (!key) {
    return ERR + `Неизвестная постройка «${raw}». §7Список: /scriptevent hs:place list`;
  }
  const info = STRUCT_META.structures[key];
  const res = placeNamedResult(player, key);
  if (!res.ok) {
    return ERR + `Не удалось поставить постройку «${info.title}». Попробуй ещё раз на открытом месте.`;
  }
  return `§a[hs] §rПостроено: §e${info.title} §7(${key}) — ${res.x}, ${res.y}, ${res.z}. §7Это место записано в /scriptevent hs:maps.`;
}

function cmdStruct(args: string[], source: any): string {
  const player = playerOf(source);
  const raw = (args[0] ?? "").toLowerCase();
  if (!player) return needPlayer(source, "§7Использование: /scriptevent hs:struct [id]");
  if (!raw || raw === "list" || raw === "список") {
    const names = legacyPlaceNames();
    if (raw) {
      const lines = names.map((n) => `§e${n.id}§r — ${n.title}`);
      return `§6[hs] §rСтарые простые места (${names.length}):\n§7${lines.join("\n§7")}\n§7Поставить: /scriptevent hs:struct <id> или без id — случайное.`;
    }
  }
  return placeLegacyNear(player, raw || undefined).text;
}

function cmdMaps(): string {
  const maps = getRecordedMaps();
  if (maps.length === 0) return P + "Записанных карт пока нет. Используй старую карту из сундука.";
  const text = maps.map((m) => `§e${m.label} §r(${m.x}, ${m.z})`).join("\n§7");
  return `§6[hs:maps] §rЗаписанные старые карты (${maps.length}):\n§7${text}`;
}

// ---- Diagnostics and status ----------------------------------------------

function cmdDiag(args: string[]): string {
  const raw = (args[0] ?? "").toLowerCase();
  if (raw === "clear" || raw === "reset" || raw === "очистить" || raw === "сброс") {
    clearErrors();
    return "§a[hs:diag] §rЖурнал ошибок очищен.";
  }
  let limit = 10;
  if (raw) {
    if (/^\d+$/.test(raw)) limit = Math.max(1, Math.min(40, parseInt(raw, 10)));
    else return ERR + "§7Использование: /scriptevent hs:diag [1..40|clear]";
  }
  const total = errorTotal();
  const unique = uniqueErrorCount();
  if (total === 0) return `§a[hs:diag] §rОшибок нет. Всего перехвачено: 0.`;
  const lines = recentErrors(limit);
  const top = errorBreakdown(3);
  const parts: string[] = [`§6[hs:diag] §rВсего ошибок: §e${total}§r, уникальных: §e${unique}§r.`];
  if (lines.length) parts.push(`§7Последние (${lines.length}):\n§7${lines.join("\n§7")}`);
  if (top.length) parts.push(`§7Частые:\n§7${top.join("\n§7")}`);
  parts.push("§7Ещё: /scriptevent hs:diag 40, очистить: /scriptevent hs:diag clear");
  return parts.join("\n");
}

function cmdStatus(): string {
  let day = "?";
  let tod = "?";
  let moon = "?";
  try {
    day = String(world.getDay());
    tod = String(world.getTimeOfDay());
    const phase = (world as any).getMoonPhase ? world.getMoonPhase() : -1;
    const names = ["полнолуние", "убывающая", "последняя четверть", "старая луна", "новолуние", "молодая луна", "первая четверть", "растущая"];
    moon = phase >= 0 && phase < names.length ? `${names[phase]} (${phase})` : String(phase);
  } catch {
    // ignore
  }
  let players = 0;
  try {
    players = world.getAllPlayers().length;
  } catch {
    // ignore
  }
  const active = activeEventList();
  const eventText = active.length === 0
    ? "нет"
    : active.map((e) => `${e.label}${e.cleared ? " (завершается)" : ""}`).join(", ");
  const maps = getRecordedMaps().length;
  const fair = isFairActive() ? "идёт (скидка 25%)" : "нет";
  return [
    `§6[hs] §rСтатус мода «Табуны и Сёдла» v${MOD_VERSION}:`,
    `§7День: §r${day} §7Время: §r${tod} §7Луна: §r${moon}`,
    `§7Игроков: §r${players} §7Ярмарка: §r${fair}`,
    `§7Активные события: §r${eventText}`,
    `§7Записано карт: §r${maps} §7Ошибок: §r${errorTotal()} (уникальных: ${uniqueErrorCount()})`,
  ].join("\n");
}

function cmdHelp(): string {
  return [
    `§6[hs] §rКоманды «Табуны и Сёдла» v${MOD_VERSION}. Пиши через /scriptevent:`,
    `§e/hs:help §r— этот список (§7hs:admin§r)`,
    `§e/hs:status §r— версия, день, луна, события, ошибки (§7hs:info§r)`,
    `§e/hs:list §r— все породы лошадей`,
    `§e/hs:breed <id|random|myth> [1..10] [tame] [foal] §r— призвать лошадь (§7hs:horse, hs:summon§r)`,
    `§e/hs:npc <trader|farrier> §r— призвать Коновода или Шорника`,
    `§e/hs:call <кличка> §r— позвать приручённую лошадь по кличке`,
    `§e/hs:event <raid|herd|fair|moon|train|camp> §r— запустить событие`,
    `§e/hs:event list §r— активные события; §e/hs:event stop §r— остановить все (§7hs:events§r)`,
    `§e/hs:place <id|list|random> §r— поставить постройку 2.0 рядом`,
    `§e/hs:struct [id|list] §r— поставить старое простое место рядом`,
    `§e/hs:maps §r— записанные старые карты`,
    `§e/hs:diag [1..40|clear] §r— ошибки скриптов и очистка журнала (§7hs:errors§r)`,
    `§7Подробно: файл COMMANDS.md в репозитории.`,
  ].join("\n");
}

// ---- Entry ----------------------------------------------------------------

export function handleAdminCommand(id: string, message: string, sourceEntity?: any): string | undefined {
  try {
    if (typeof id !== "string" || !id.startsWith("hs:")) return undefined;
    const name = id.slice(3).toLowerCase();
    const args = String(message ?? "").trim().split(/\s+/).filter((s) => s.length > 0);
    switch (name) {
      case "help":
      case "admin":
        return cmdHelp();
      case "status":
      case "info":
      case "version":
        return cmdStatus();
      case "list":
      case "breeds":
        return cmdList();
      case "breed":
      case "horse":
      case "summon":
        return cmdBreed(args, sourceEntity);
      case "npc":
        return cmdNpc(args, sourceEntity);
      case "call":
        return cmdCall(args, sourceEntity);
      case "event":
        return cmdEvent(args, sourceEntity);
      case "events":
        return cmdEvent(args.length ? args : ["list"], sourceEntity);
      case "place":
        return cmdPlace(args, sourceEntity);
      case "struct":
        return cmdStruct(args, sourceEntity);
      case "maps":
      case "map":
        return cmdMaps();
      case "diag":
      case "errors":
      case "error":
        return cmdDiag(args);
      default:
        return ERR + `Неизвестная команда «${id}». §7Список команд: /scriptevent hs:help`;
    }
  } catch (e) {
    logError("admin:" + id, e);
    return ERR + "Команда не сработала. §7Проверь ошибки: /scriptevent hs:diag";
  }
}

function cmdCall(args: string[], source: any): string {
  const player = playerOf(source);
  const name = args.join(" ").trim();
  const usage = "§7Использование: /scriptevent hs:call <кличка>";
  if (!player) return needPlayer(source, usage);
  if (name.length < 2) return ERR + usage;
  onChatCall(player, name);
  return P + `Зову лошадь по кличке: §e${name}§r. §7Она должна быть приручена и стоять в 24 блоках.`;
}
