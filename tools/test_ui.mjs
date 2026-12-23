// Headless logic + UI tests for the main menu scenarios (no Minecraft needed).
//
// The mod code runs unchanged; only @minecraft/server and @minecraft/server-ui
// are replaced by fakes (tools/ui_harness/mock_*.mjs). This checks our JS
// logic, prices, item moves and form contents — NOT the real game client and
// NOT the real Bedrock server. Real BDS checks: .github/workflows/bds.yml.
//
// Run: node --test tools/test_ui.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { buildHarness } from "./ui_harness/build.mjs";
import { loadHarness, setupWorld, addOwnedHorse, invCount, inventorySnapshot, ROOT } from "./ui_harness/fixture.mjs";

let H;
test.before(async () => {
  await buildHarness();
  H = await loadHarness();
});

const LOG = [];
function log(line) {
  LOG.push(line);
  console.log(line);
}

function clickForm(part) {
  const p = H.__ui.last();
  assert.ok(p, `no open form while looking for "${part}"`);
  const idx = p.form.buttons.findIndex((b) => b.text.includes(part));
  assert.ok(idx >= 0, `button "${part}" not found in «${p.form.title}»: ${p.form.buttons.map((b) => b.text).join(" | ")}`);
  return idx;
}

async function answer(part) {
  const idx = typeof part === "number" ? part : clickForm(part);
  const f = H.__ui.last().form;
  await H.__ui.answerOldest(idx);
  return f;
}

function checkIconPath(icon, where) {
  assert.equal(typeof icon, "string", `${where}: icon must be a string`);
  assert.ok(icon.startsWith("textures/"), `${where}: icon must start with textures/: ${icon}`);
  assert.ok(!/\.(png|jpg|tga)$/i.test(icon), `${where}: icon path must have no extension: ${icon}`);
  const rel = `${icon}.png`;
  const file = path.join(ROOT, "packs/resource_pack", rel);
  assert.ok(existsSync(file), `${where}: icon file missing in RP: ${rel}`);
  const buf = readFileSync(file);
  assert.deepEqual([...buf.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], `${where}: ${rel} is not a PNG`);
  assert.ok(buf.length > 33, `${where}: ${rel} is too small`);
}

// ---- Scenario A: opening menus ---------------------------------------------

test("A. меню открываются: заголовки, кнопки, иконки, без ошибок", async () => {
  log("=== A. Открытие меню ===");
  const ws = setupWorld(H);
  addOwnedHorse(H, ws);
  const seenTitles = [];
  const checkCurrent = () => {
    const rec = H.__ui.last()?.form;
    assert.ok(rec, "form expected");
    seenTitles.push(rec.title);
    assert.ok(typeof rec.title === "string" && rec.title.trim().length > 0, "empty title");
    assert.ok(rec.title.length <= 64, `title too long: ${rec.title}`);
    assert.ok(!/undefined|NaN|\[object Object\]/.test(rec.title), `bad title: ${rec.title}`);
    assert.ok(!/undefined|NaN|\[object Object\]/.test(rec.body ?? ""), `bad body in «${rec.title}»`);
    assert.ok(rec.buttons.length > 0, `no buttons in «${rec.title}»`);
    for (const b of rec.buttons) {
      assert.ok(b.text.trim().length > 0, `empty button in «${rec.title}»`);
      assert.ok(!/undefined|NaN|\[object Object\]/.test(b.text), `bad button text: ${b.text}`);
      if (b.icon !== undefined) checkIconPath(b.icon, `«${rec.title}» / ${b.text}`);
    }
  };

  // Passport + submenus
  H.openHorseMenu(ws.player, ws.horse);
  checkCurrent();
  await answer("Управление");
  checkCurrent();
  await answer("← Назад");
  checkCurrent();
  await answer("Снаряжение и уход");
  checkCurrent();
  await answer("Сумки");
  checkCurrent();
  await answer("← Назад");
  await answer("← Назад");
  await answer("Мозг и табун");
  checkCurrent();
  await answer("← Назад");
  await H.__ui.answerOldest(undefined);

  // Trader, farrier, scroll, quests, achievements, cart
  const ws2 = setupWorld(H);
  addOwnedHorse(H, ws2);
  H.openTraderMenu(ws2.player);
  checkCurrent();
  await answer("Купить с поводка");
  checkCurrent();
  await answer("← Назад");
  await answer("Призвать породу");
  checkCurrent();
  await answer("← Назад");
  await answer("Корма и семена");
  checkCurrent();
  await answer("← Назад");
  await answer("Продать лошадь");
  checkCurrent();
  await answer("← Назад");
  await answer("Контракт");
  checkCurrent();
  await answer("← Назад");
  await H.__ui.answerOldest(undefined);

  H.openFarrierMenu(ws2.player);
  checkCurrent();
  for (const part of ["Подковы", "Сёдла", "Конская броня", "Инструменты"]) {
    await answer(part);
    checkCurrent();
    await answer("← Назад");
    checkCurrent();
  }
  await answer("Сдать ресурсы");
  checkCurrent();
  await answer("← Назад");
  await H.__ui.answerOldest(undefined);

  H.showScroll(ws2.player);
  checkCurrent();
  await answer("Все рядом");
  checkCurrent();
  await answer("🐴 Ветер");
  checkCurrent();
  await answer("Открыть паспорт");
  checkCurrent();
  await H.__ui.answerOldest(undefined);

  H.openNameBookMenu(ws2.player);
  checkCurrent();
  await answer("Достижения");
  checkCurrent();
  await answer("← Назад");
  await H.__ui.answerOldest(undefined);

  for (const must of ["📋 Паспорт лошади", "🏇 Управление", "🧰 Снаряжение и уход", "🧠 Мозг и табун", "🧳 Бродячий Коновод", "🥚 Призвать породу", "🌾 Корма и семена", "💰 Продать лошадь", "🔨 Мастер-Шорник", "📜 Свиток лошадей", "🐴 Карточка лошади", "🏆 Достижения", "📜 Контракты конюшни"]) {
    assert.ok(seenTitles.some((t) => t.startsWith(must)), `menu not opened: ${must}`);
  }
  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log(`OK: открыто форм ${seenTitles.length}; заголовки, кнопки и иконки проверены; ошибок мода: 0`);
});

// ---- Scenario B: buying a horse on a lead --------------------------------

test("B. покупка лошади с поводка: оплата, поводок, состояние лошади", async () => {
  log("=== B. Покупка лошади с поводка ===");
  const ws = setupWorld(H, { emeralds: 100 });
  const lot = ws.lot[0];
  H.state.setNum(lot, H.state.K.name, "Буран");
  const horseName = lot.nameTag;
  lot.nameTag = "Буран";
  assert.ok(lot.hasTag("hs_lead"), "fixture: lot horse must be on the trader lead");
  assert.equal(H.state.isTamed(lot), false, "fixture: lot horse must be wild before purchase");

  const price = H.ai.priceBreakdown(lot).total;
  const before = invCount(ws.player, "minecraft:emerald");
  log(`Цена лошади по расчёту: ${price}; изумрудов до покупки: ${before}`);

  H.openTraderMenu(ws.player);
  await answer("Купить с поводка");
  const lotForm = H.__ui.last().form;
  assert.ok(lotForm.buttons.length >= 2, "lot list must show horses and Back");
  log(`Список лотов: ${lotForm.buttons.map((b) => b.text).join(" | ")}`);
  await answer(0); // first lot horse
  const deal = H.__ui.last().form;
  assert.ok(deal.title.includes("Купить:"), `deal title: ${deal.title}`);
  assert.ok(deal.body.includes("Лошадь станет твоей"), "deal body must explain the purchase");
  log(`Экран сделки: «${deal.title}» / ${deal.buttons[0].text}`);

  await answer("✅ Купить за");
  const after = invCount(ws.player, "minecraft:emerald");
  assert.equal(after, before - price, "emeralds must be taken exactly once (price)");
  log(`Изумруды после покупки: ${after} (списано ${before - after})`);

  // The same entity stays in the world and becomes the player's horse.
  assert.equal(lot.id, ws.lot[0].id, "the bought horse must keep its entity id");
  assert.equal(lot.isValid, true, "the bought horse must stay in the world");
  assert.ok(lot._events.includes("hs:on_tame"), "hs:on_tame event must be sent");
  assert.ok(lot.getComponent("minecraft:is_tamed"), "minecraft:is_tamed component must be active after hs:on_tame");
  assert.equal(H.state.isTamed(lot), true, "bought horse must be tamed");
  assert.equal(lot.getDynamicProperty(H.state.K.tamed), true, "hs:tamed property must be set");
  assert.equal(lot.getDynamicProperty(H.state.K.owner), ws.player.id, "owner must be the buyer");
  assert.equal(lot.getDynamicProperty(H.state.K.trader), undefined, "hs:trader must be cleared");
  assert.equal(lot.getDynamicProperty(H.state.K.herdLeader), undefined, "hs:herd_leader must be cleared");
  assert.equal(lot.hasTag("hs_lead"), false, "hs_lead tag must be removed");
  assert.equal(lot.hasTag("hs_herd"), false, "hs_herd tag must be removed");
  assert.ok(H.state.bondOf(lot) >= 1, "trust must be at least 1 star");
  assert.equal(H.ai.moodOf(lot), "calm", "mood must become calm");
  assert.equal(lot.nameTag, "Буран", "horse name must be kept");
  assert.equal(lot.getDynamicProperty(H.state.K.name), "Буран", "saved name must be kept");
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Куплена лошадь")), "action bar must confirm the purchase");

  // The re-opened lots list must no longer offer the bought horse.
  const next = H.__ui.last()?.form;
  assert.ok(next && next.title.includes("Купить с поводка"), "lot list must re-open after purchase");
  const offered = next.buttons.filter((b) => b.text.includes("Шайр") || b.text.includes(price + " изумруд"));
  log(`Лотов в списке после покупки: кнопок ${next.buttons.length}, первая: ${next.buttons[0].text}`);
  assert.equal(next.buttons.filter((b) => b.text.startsWith("🐴")).length, 1, "only the other lot horse must remain");
  void offered;
  await H.__ui.answerOldest(undefined);

  // Not enough emeralds: nothing is taken, horse stays with the trader.
  const ws2 = setupWorld(H, { emeralds: 0 });
  const lot2 = ws2.lot[0];
  H.state.setNum(lot2, H.state.K.trust, 1);
  H.openTraderMenu(ws2.player);
  await answer("Купить с поводка");
  await answer(0);
  await answer("✅ Купить за");
  assert.equal(invCount(ws2.player, "minecraft:emerald"), 0, "no emeralds must appear");
  assert.equal(lot2.getDynamicProperty(H.state.K.trader), "trader1", "unbought horse must stay with the trader");
  assert.ok(lot2.hasTag("hs_lead"), "unbought horse must stay on the lead");
  assert.equal(H.state.isTamed(lot2), false, "unbought horse must stay wild");
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Недостаточно изумрудов")), "action bar must say not enough emeralds");
  if (H.__ui.hasPending()) await H.__ui.answerOldest(undefined);

  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log("OK: оплата списана один раз, поводок снят (hs_lead), лошадь приручена и принадлежит игроку; при нехватке изумрудов покупки нет; ошибок мода: 0");
});

// ---- Scenario C: selling a horse that has items in the bags ---------------

const EXPECTED_RETURNS = {
  "hs:saddle_pack": 1,
  "minecraft:emerald": 5, // bags
  "hs:oats": 15, // 5 in horse inventory + 10 in bags
  "minecraft:saddle": 1,
  "hs:clover": 4, // bags
  "hs:iron_horseshoe": 1,
  "hs:veltrap_orange": 1, // veltrap index 2 = orange
};

function sumMaps(...maps) {
  const out = {};
  for (const m of maps) for (const [k, v] of Object.entries(m)) out[k] = (out[k] ?? 0) + v;
  return out;
}

function dropsMap() {
  const out = {};
  for (const d of H.__mock.drops) out[d.typeId] = (out[d.typeId] ?? 0) + d.amount;
  return out;
}

test("C1. продажа лошади с вещами в сумках: вещи возвращаются, без потерь и дупов", async () => {
  log("=== C1. Продажа лошади с вещами (инвентарь со свободным местом) ===");
  const ws = setupWorld(H, { emeralds: 100 });
  const horse = addOwnedHorse(H, ws);
  horse.setDynamicProperty(H.state.K.armorEnch, JSON.stringify([{ id: "protection", lvl: 2 }]));
  const playerBefore = inventorySnapshot(ws.player);
  const bagsBefore = JSON.parse(horse.getDynamicProperty(H.state.K.bags));
  log(`Сумки лошади: ${bagsBefore.map((b) => `${b.id} x${b.n}`).join(", ")}`);
  log(`Инвентарь лошади: ${horse._inv.slots.filter(Boolean).map((s) => `${s.typeId} x${s.amount}`).join(", ")}`);
  const price = H.ai.priceBreakdown(horse).total;

  H.openTraderMenu(ws.player);
  await answer("Продать лошадь");
  const list = H.__ui.last().form;
  log(`Список продажи: ${list.buttons.map((b) => b.text).join(" | ")}`);
  await answer("🐴 Ветер");
  const deal = H.__ui.last().form;
  assert.ok(deal.title.includes("Продать:"), `deal title: ${deal.title}`);
  assert.ok(deal.body.includes("⚠ С лошади будут сняты и возвращены тебе"), "deal must warn that valuables are returned");
  assert.ok(deal.body.includes("чары брони"), "deal must mention armor enchantments");
  for (const must of ["Овёс", "Седло", "Вьючное седло", "Железная подкова", "Вальтрап", "Клевер", "Изумруд"]) {
    assert.ok(deal.body.includes(must), `deal warning must list «${must}»: ${deal.body}`);
  }
  log(`Предупреждение в сделке: ${deal.body.slice(deal.body.indexOf("⚠")).split("\n")[0]}`);

  await answer("✅ Продать за");
  assert.equal(horse.isValid, false, "sold horse must be removed");
  assert.equal(ws.horse._props.has(H.state.K.bags), false, "bags must be cleared on the sold horse");
  assert.equal(horse.getDynamicProperty(H.state.K.shoe), undefined, "horseshoe must be cleared");
  assert.equal(horse.getDynamicProperty(H.state.K.veltrap), undefined, "veltrap must be cleared");
  assert.equal(horse.getDynamicProperty(H.state.K.armorEnch), undefined, "armor enchants must be cleared");

  const playerAfter = inventorySnapshot(ws.player);
  const drops = dropsMap();
  log(`Инвентарь игрока после продажи: ${Object.entries(playerAfter).map(([k, v]) => `${k} x${v}`).join(", ")}`);
  log(`Выброшено на землю: ${Object.keys(drops).length === 0 ? "ничего" : JSON.stringify(drops)}`);

  const expected = sumMaps(playerBefore, EXPECTED_RETURNS, { "minecraft:emerald": price });
  assert.deepEqual(sumMaps(playerAfter, drops), expected, "player + drops must equal old inventory + returned valuables + sale price");
  assert.deepEqual(drops, {}, "with free space nothing must be dropped");
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Вещи возвращены")), "action bar must confirm the sale");
  await H.__ui.answerOldest(undefined);

  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log(`OK: цена ${price}; все ${Object.values(EXPECTED_RETURNS).reduce((a, b) => a + b, 0)} предметов с лошади и изумруды вернулись игроку ровно один раз; ошибок мода: 0`);
});

test("C2. продажа при полном инвентаре: лишнее падает на землю, ничего не теряется", async () => {
  log("=== C2. Продажа лошади при полном инвентаре ===");
  const fill = [];
  for (let i = 0; i < 27; i++) fill.push([`test:full_${i}`, 64]);
  const ws = setupWorld(H, { emeralds: 100 });
  const pInv = ws.player.getComponent("minecraft:inventory").container;
  for (let i = 0; i < 27; i++) pInv.setItem(i, new H.ItemStack(`test:full_${i}`, 64));
  const horse = addOwnedHorse(H, ws);
  const playerBefore = inventorySnapshot(ws.player);
  const price = H.ai.priceBreakdown(horse).total;

  H.openTraderMenu(ws.player);
  await answer("Продать лошадь");
  await answer("🐴 Ветер");
  await answer("✅ Продать за");

  assert.equal(horse.isValid, false, "sold horse must be removed");
  const playerAfter = inventorySnapshot(ws.player);
  const drops = dropsMap();
  log(`Выброшено на землю: ${Object.entries(drops).map(([k, v]) => `${k} x${v}`).join(", ")}`);
  const expected = sumMaps(playerBefore, EXPECTED_RETURNS, { "minecraft:emerald": price });
  assert.deepEqual(sumMaps(playerAfter, drops), expected, "full inventory: player + drops must equal old inventory + valuables + price (no loss, no dup)");
  assert.ok((drops["hs:saddle_pack"] ?? 0) >= 1, "overflow valuables must drop on the ground");
  assert.ok((drops["minecraft:emerald"] ?? 0) === price + 5, "sale emeralds and bag emeralds must drop on the ground when inventory is full");
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Инвентарь полон")), "player must be told about the drop");
  await H.__ui.answerOldest(undefined);

  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log(`OK: цена ${price}; при полном инвентаре ${Object.values(drops).reduce((a, b) => a + b, 0)} предметов упали на землю и учтены; потерь и дупов нет; ошибок мода: 0`);
});

test("D. старые карты: использование записывает координаты в Свиток → «Карты»", async () => {
  log("=== D. Старые карты и вкладка «Карты» ===");
  const ws = setupWorld(H, { trader: false });
  assert.equal(H.useOldMap(ws.player, "hs:map_unicorn"), true, "map must be handled");
  const placed = H.__mock.structures.map((s) => s.id);
  assert.ok(placed.includes("hs:unicorn_temple"), `map must place its landmark: ${placed.join(", ")}`);
  const maps = H.getRecordedMaps();
  assert.equal(maps.length, 1, `one recorded map expected, got ${maps.length}`);
  assert.ok(maps[0].label.includes("Храм Рога и Вишни"), `map label: ${maps[0].label}`);
  log(`Карта записана: ${maps[0].label} (${maps[0].x}, ${maps[0].z})`);
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("записана в Свиток")), "action bar must confirm the map record");
  H.showScroll(ws.player, "maps");
  const form = H.__ui.last().form;
  assert.equal(form.title, "📜 Свиток лошадей");
  const idx = form.buttons.findIndex((b) => b.text.includes("Храм Рога и Вишни"));
  assert.ok(idx >= 0, `map button missing: ${form.buttons.map((b) => b.text).join(" | ")}`);
  assert.ok(/-?\d+, -?\d+/.test(form.buttons[idx].text), `map button must show coordinates: ${form.buttons[idx].text}`);
  await H.__ui.answerOldest(idx);
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Храм Рога и Вишни")), "compass must show the landmark name");
  // repeat use must not place a second copy
  H.useOldMap(ws.player, "hs:map_unicorn");
  assert.equal(H.__mock.structures.filter((s) => s.id === "hs:unicorn_temple").length, 1, "second use must reuse the recorded place");
  assert.equal(H.getRecordedMaps().length, 1);
  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log("OK: карта записана, вкладка показывает координаты, компас работает, повтор не дублирует постройку; ошибок мода: 0");
});

test("E. события 2.0: ярмарка даёт скидку, налёт Чёрного Табуна появляется и не ломает мод", async () => {
  log("=== E. События: ярмарка и Чёрный Табун ===");
  const ws = setupWorld(H, { trader: false });
  assert.equal(H.isFairActive(), false, "no fair at start");
  assert.equal(H.fairCost(12), 12, "no discount without fair");
  assert.equal(H.triggerEvent("fair", ws.player), true, "fair must start on flat ground");
  assert.ok(H.__mock.structures.some((s) => s.id === "hs:fair"), "fair structure must be placed");
  assert.equal(H.isFairActive(), true, "fair must be active");
  assert.equal(H.fairCost(12), 9, `fair discount must be 25%: ${H.fairCost(12)}`);
  assert.ok(H.__mock.entities.some((e) => e.typeId === "hs:trader" && e.hasTag("hs_fair_npc")), "fair trader must spawn");
  H.openTraderMenu(ws.player);
  await answer("Призвать породу");
  const form = H.__ui.last().form;
  assert.ok(form.body.includes("скидка 25%"), `trader body must mention the fair discount: ${form.body}`);
  log("Ярмарка: скидка 25% работает, Коновод и Шорник приехали");
  await H.__ui.answerOldest(undefined);

  const ws2 = setupWorld(H, { trader: false });
  assert.equal(H.triggerEvent("raid", ws2.player), true, "raid must start");
  const raiders = H.__mock.entities.filter((e) => e.hasTag("hs_raid"));
  assert.ok(raiders.some((e) => e.typeId === "minecraft:zombie_horse"), "zombie horses must spawn");
  assert.ok(raiders.some((e) => e.hasTag("hs_raid_captain")), "raid captain must exist");
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Чёрного Табуна")), "raid notification must show");
  log(`Чёрный Табун: всадников и лошадей ${raiders.length}, капитан есть`);
  // kill all raiders and tick: victory reward must be given once
  for (const e of raiders) e.remove();
  const before = invCount(ws2.player, "minecraft:emerald");
  H.tickEvents();
  const after = invCount(ws2.player, "minecraft:emerald");
  assert.equal(after, before + 4, `raid victory must give 4 emeralds: ${before} -> ${after}`);
  H.tickEvents();
  assert.equal(invCount(ws2.player, "minecraft:emerald"), after, "raid reward must be given only once");
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("Чёрный Табун разбит")), "victory message must show");
  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log("OK: ярмарка и налёт работают, награда за победу выдаётся один раз; ошибок мода: 0");
});

test("F. админ-команды 2.1: лошади, события, постройки, ошибки, статус", async () => {
  log("=== F. Админ-команды 2.1 ===");
  const ws = setupWorld(H, { trader: false });
  const cmd = (id, msg = "") => H.handleAdminCommand(id, msg, ws.player);

  const help = cmd("hs:help");
  assert.ok(help.includes("hs:breed") && help.includes("hs:event") && help.includes("hs:diag"), "help must list the main commands");

  const list = cmd("hs:list");
  assert.ok(list.includes("arabian") && list.includes("phantom_steed"), "list must include breed ids");

  const breedReply = cmd("hs:breed", "arabian 2 tame");
  assert.ok(breedReply.includes("Арабская"), `breed reply: ${breedReply}`);
  const tamed = H.__mock.entities.filter((e) => e.typeId === "hs:arabian");
  assert.equal(tamed.length, 2, `2 arabians must spawn, got ${tamed.length}`);
  for (const h of tamed) {
    assert.equal(h.getDynamicProperty("hs:owner"), ws.player.id, "tamed admin horse must belong to the player");
    assert.equal(h.getDynamicProperty("hs:trust"), 3, "tamed admin horse must have trust 3");
    assert.ok((h._events ?? []).includes("hs:on_tame"), "tamed admin horse must receive hs:on_tame");
  }

  const myth = cmd("hs:horse", "myth 1");
  assert.ok(/Мифическая|Единорог|Пегас|Инфернальный|Лунный фантом/.test(myth) || myth.length > 0, "myth spawn must reply");
  const mythIds = new Set(["unicorn", "pegasus", "infernal", "phantom_steed"]);
  assert.ok(H.__mock.entities.some((e) => e.typeId.startsWith("hs:") && mythIds.has(e.typeId.slice(3))), "a mythical breed must spawn");

  assert.ok(cmd("hs:breed", "nope").includes("Нет такой породы"), "unknown breed must be reported");
  assert.ok(cmd("hs:breed", "arabian 2 badarg").includes("Лишний аргумент"), "bad flag must be reported");

  const npcReply = cmd("hs:npc", "farrier");
  assert.ok(npcReply.includes("Мастер-Шорник"), `npc reply: ${npcReply}`);
  assert.ok(H.__mock.entities.some((e) => e.typeId === "hs:farrier"), "farrier must spawn");

  addOwnedHorse(H, ws);
  const callReply = cmd("hs:call", "Ветер");
  assert.ok(callReply.includes("Зову лошадь"), `call reply: ${callReply}`);
  assert.ok(H.__mock.actionBars.some((a) => a.text.includes("услышал")), "called horse must answer in action bar");

  const fair = cmd("hs:event", "ярмарка");
  assert.ok(fair.includes("Ярмарка Коноводов") && fair.includes("запущено"), `event alias reply: ${fair}`);
  assert.equal(H.activeEventList().length, 1, "one active event expected");
  assert.ok(cmd("hs:event", "list").includes("Ярмарка Коноводов"), "event list must show the fair");
  assert.ok(cmd("hs:events").includes("Ярмарка Коноводов"), "hs:events alias must list active events");
  const stop = cmd("hs:event", "stop");
  assert.ok(stop.includes("остановлены") && stop.includes("1"), `stop reply: ${stop}`);
  assert.equal(H.activeEventList().length, 0, "events must stop");
  assert.ok(H.__mock.structures.some((s) => s.id === "hs:fair_clear"), "fair building must be cleared");
  assert.equal(H.__mock.entities.filter((e) => e.isValid && e.hasTag("hs_fair_npc")).length, 0, "fair NPCs must be removed");
  assert.equal(H.isFairActive(), false, "fair discount must be off after stop");
  assert.ok(cmd("hs:event", "list").includes("нет"), "no active events after stop");
  assert.ok(cmd("hs:event", "arena").includes("Алтар"), "arena must point to its altar");
  assert.ok(cmd("hs:event", "бред").includes("Неизвестное событие"), "unknown event must be reported");

  const placeList = cmd("hs:place", "list");
  assert.ok(placeList.includes("royal_stable") && placeList.includes("thieves_camp") && placeList.includes("событийная"), "place list must show ids and event mark");
  const placed = cmd("hs:place", "stable");
  assert.ok(placed.includes("Королевская конюшня") && /-?\d+, -?\d+/.test(placed), `place reply must show coords: ${placed}`);
  assert.ok(H.__mock.structures.some((s) => s.id === "hs:royal_stable"), "royal_stable must be placed");
  assert.ok(cmd("hs:place", "nope").includes("Неизвестная постройка"), "unknown place must be reported");

  const legacyList = cmd("hs:struct", "list");
  assert.ok(legacyList.includes("paddock") && legacyList.includes("Дикий загон"), "legacy list must show old structures");
  const legacy = cmd("hs:struct", "stable");
  assert.ok(legacy.includes("Деревенская конюшня"), `struct reply: ${legacy}`);
  assert.ok(cmd("hs:struct", "nope").includes("Неизвестное старое место"), "unknown legacy name must be reported");

  H.useOldMap(ws.player, "hs:map_mill");
  assert.ok(cmd("hs:maps").includes("Водяная мельница"), "maps must show the recorded mill");

  assert.ok(cmd("hs:diag").includes("Ошибок нет"), "diag must start clean");
  H.logError("adminTest", new Error("тестовая ошибка"));
  const diag = cmd("hs:diag", "5");
  assert.ok(diag.includes("тестовая ошибка") && diag.includes("Всего ошибок"), `diag must show the error: ${diag}`);
  assert.ok(cmd("hs:diag", "clear").includes("очищен"), "diag clear must confirm");
  assert.ok(cmd("hs:diag").includes("Ошибок нет"), "diag must be clean after clear");

  const status = cmd("hs:status");
  assert.ok(status.includes("2.1.0") && status.includes("Активные события") && status.includes("Ошибок"), `status reply: ${status}`);
  assert.ok(cmd("hs:version").includes("2.1.0"), "version alias must show 2.1.0");
  assert.ok(cmd("hs:unknown").includes("Неизвестная команда"), "unknown hs command must be reported");

  assert.equal(H.errorTotal(), 0, `caught errors: ${H.recentErrors().join(" | ")}`);
  log("OK: hs:breed/horse, hs:npc, hs:call, hs:event list/stop/синонимы, hs:place, hs:struct, hs:maps, hs:diag clear, hs:status, hs:help работают; ошибок мода: 0");
});

test.after(() => {
  console.log(`\nИтого строк лога: ${LOG.length}; перехваченных ошибок мода: ${H ? H.errorTotal() : "n/a"}`);
});
