// Static + headless check of all UI menus (no Minecraft needed).
//
// 1. Bundles src with fake @minecraft/server and @minecraft/server-ui.
// 2. Walks the main menus (passport, control, gear, bags, brain, trader,
//    farrier, scroll, quests, achievements, name book, cart) and collects
//    every shown form: titles, body texts, buttons and icon paths.
// 3. Checks titles/buttons/bodies for empty values, "undefined"/"NaN" and
//    too long titles; checks every icon path is a real, valid .png in
//    packs/resource_pack (exact case, no extension in the form path).
// 4. Writes a phone-friendly HTML preview with real icons to docs/ui_preview/.
//
// Run: node tools/check_ui.mjs
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildHarness } from "./ui_harness/build.mjs";
import { loadHarness, setupWorld, addOwnedHorse, ROOT } from "./ui_harness/fixture.mjs";

const RP = path.join(ROOT, "packs/resource_pack");
const TITLE_MAX = 64;
const BUTTON_MAX = 96;
const BODY_MAX = 2200;

const problems = [];
const warnings = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

// ---- PNG helpers ---------------------------------------------------------

function pngInfo(file) {
  try {
    const buf = readFileSync(file);
    if (buf.length < 33) return { ok: false, reason: "file too small" };
    const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    for (let i = 0; i < 8; i++) if (buf[i] !== sig[i]) return { ok: false, reason: "bad PNG signature" };
    if (buf.toString("ascii", 12, 16) !== "IHDR") return { ok: false, reason: "no IHDR chunk" };
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    if (!width || !height) return { ok: false, reason: "zero size" };
    if (width > 1024 || height > 1024) return { ok: false, reason: `too large ${width}x${height}` };
    return { ok: true, width, height, bytes: buf.length };
  } catch (e) {
    return { ok: false, reason: String(e.message ?? e) };
  }
}

// Exact-case listing of packs/resource_pack files (relative, forward slashes).
function listRpFiles() {
  const out = new Set();
  const walk = (dir, rel) => {
    if (!existsSync(dir)) return;
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const r = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) walk(path.join(dir, ent.name), r);
      else out.add(r);
    }
  };
  walk(RP, "");
  return out;
}

const rpFiles = listRpFiles();
const iconCache = new Map();

// icon path in forms: "textures/items/name" (no extension). Must exist in RP.
function checkIcon(where, icon) {
  if (typeof icon !== "string" || icon.trim().length === 0) {
    fail(where, `icon is not a non-empty string: ${JSON.stringify(icon)}`);
    return null;
  }
  if (icon.includes("\\")) fail(where, `icon path has a backslash: ${icon}`);
  if (/\.(png|jpg|jpeg|tga)$/i.test(icon)) {
    fail(where, `icon path must not include a file extension: ${icon}`);
    return null;
  }
  if (icon.startsWith("/") || icon.includes("..")) fail(where, `icon path must be relative and safe: ${icon}`);
  const rel = `${icon}.png`;
  if (!rpFiles.has(rel)) {
    fail(where, `icon file not found in RP (exact case): ${rel}`);
    return null;
  }
  if (!iconCache.has(rel)) iconCache.set(rel, pngInfo(path.join(RP, rel)));
  const info = iconCache.get(rel);
  if (!info.ok) {
    fail(where, `icon is not a valid PNG: ${rel} (${info.reason})`);
    return null;
  }
  return { rel, ...info };
}

// ---- Static checks of icon references in src ------------------------------

function staticIconChecks() {
  const srcDir = path.join(ROOT, "src");
  const files = readdirSync(srcDir).filter((f) => f.endsWith(".ts"));
  const kit = readFileSync(path.join(srcDir, "ui_kit.ts"), "utf8");
  const mapMatch = kit.match(/const ICON_IDS: Record<string, string> = \{([\s\S]*?)\n\};/);
  const iconIds = {};
  if (!mapMatch) {
    fail("src/ui_kit.ts", "ICON_IDS table not found");
  } else {
    for (const m of mapMatch[1].matchAll(/"([^"]+)":\s*"([^"]+)"/g)) iconIds[m[1]] = m[2];
  }
  const usedKeys = new Set();
  for (const f of files) {
    const txt = readFileSync(path.join(srcDir, f), "utf8");
    const lines = txt.split("\n");
    const scan = (re, handle) => {
      for (let i = 0; i < lines.length; i++) {
        for (const m of lines[i].matchAll(re)) handle(m, `src/${f}:${i + 1}`);
      }
    };
    // iconOf("hs:key")
    scan(/iconOf\(\s*["']([^"']+)["']\s*\)/g, (m, where) => {
      usedKeys.add(m[1]);
      const id = iconIds[m[1]];
      if (!id) fail(where, `iconOf("${m[1]}") has no entry in ICON_IDS`);
      else checkIcon(`${where} iconOf("${m[1]}")`, `textures/items/${id}`);
    });
    // raw icon paths in source, e.g. { icon: "textures/items/x" }
    scan(/["'](textures\/[a-z0-9_./-]+)["']/g, (m, where) => checkIcon(where, m[1]));
  }
  // Every ICON_IDS entry must point at a real PNG in RP (even if unused now).
  for (const [key, id] of Object.entries(iconIds)) {
    checkIcon(`ICON_IDS["${key}"]`, `textures/items/${id}`);
  }
  return { iconIds, usedKeys: [...usedKeys] };
}

// ---- Form validation -------------------------------------------------------

const seenProblems = new Set();
function addProblem(where, msg) {
  const key = `${where}|${msg}`;
  if (seenProblems.has(key)) return;
  seenProblems.add(key);
  fail(where, msg);
}

function hasBad(s) {
  return /undefined|\[object Object\]|NaN/.test(s);
}

function validateForm(rec) {
  const where = `Форма «${rec.label}»`;
  const title = rec.title;
  if (typeof title !== "string" || title.trim().length === 0) addProblem(where, "empty title");
  else {
    if (hasBad(title)) addProblem(where, `title contains undefined/NaN/object: "${title}"`);
    if ([...title].length > TITLE_MAX) addProblem(where, `title too long (${[...title].length} > ${TITLE_MAX}): "${title}"`);
  }
  const body = rec.body ?? "";
  if (typeof body !== "string") addProblem(where, "body is not a string");
  else {
    if (hasBad(body)) addProblem(where, `body contains undefined/NaN/object`);
    if (body.length > BODY_MAX) addProblem(where, `body too long (${body.length} > ${BODY_MAX})`);
  }
  if (!Array.isArray(rec.buttons) || rec.buttons.length === 0) {
    addProblem(where, "form has no buttons");
  }
  for (const el of rec.elements ?? []) {
    if (el.kind === "button") {
      const t = el.text;
      if (typeof t !== "string" || t.trim().length === 0) addProblem(where, "empty button text");
      else {
        if (hasBad(t)) addProblem(where, `button text contains undefined/NaN/object: "${t}"`);
        if ([...t].length > BUTTON_MAX) addProblem(where, `button text too long (${[...t].length} > ${BUTTON_MAX}): "${t}"`);
      }
      if (el.icon !== undefined) checkIcon(`${where} / кнопка «${t}»`, el.icon);
    } else if (el.kind === "label" || el.kind === "header") {
      if (typeof el.text !== "string" || el.text.trim().length === 0) addProblem(where, `empty ${el.kind} text`);
      else if (hasBad(el.text)) addProblem(where, `${el.kind} text contains undefined/NaN/object: "${el.text}"`);
    }
  }
}

// ---- Collect forms by walking the menus ------------------------------------

async function collectForms(H) {
  const U = H.__ui;
  const screens = [];
  const capture = (label) => {
    const f = U.last()?.form;
    if (!f) throw new Error(`capture("${label}"): no pending form`);
    screens.push({ label, ...f });
  };
  const click = async (part, exact = false) => {
    const f = U.last()?.form;
    if (!f) throw new Error(`click("${part}"): no form`);
    const idx = f.buttons.findIndex((b) => (exact ? b.text === part : b.text.includes(part)));
    if (idx < 0) throw new Error(`click("${part}") not found in «${f.title}»: ${f.buttons.map((b) => b.text).join(" | ")}`);
    await U.answerOldest(idx);
  };
  const cancel = async () => {
    if (U.hasPending()) await U.answerOldest(undefined);
  };

  // 1. Horse passport and its submenus
  {
    const ws = setupWorld(H);
    addOwnedHorse(H, ws);
    H.openHorseMenu(ws.player, ws.horse);
    capture("Паспорт лошади");
    await click("Управление");
    capture("Управление");
    await click("← Назад");
    await click("Снаряжение и уход");
    capture("Снаряжение и уход");
    await click("Сумки");
    capture("Сумки лошади");
    await click("← Назад");
    await click("← Назад");
    await click("Мозг и табун");
    capture("Мозг и табун");
    await click("← Назад");
    await cancel();
  }

  // 2. Trader menus and deals
  {
    const ws = setupWorld(H);
    addOwnedHorse(H, ws);
    H.openTraderMenu(ws.player);
    capture("Бродячий Коновод");
    await click("Купить с поводка");
    capture("Купить с поводка: список");
    await click("← Назад");
    await click("Призвать породу");
    capture("Призвать породу");
    await click("← Назад");
    await click("Корма и семена");
    capture("Корма и семена");
    await click("← Назад");
    await click("Продать лошадь");
    capture("Продать лошадь: список");
    await click("🐴 Ветер");
    capture("Продать лошадь: расчёт");
    await click("← Назад");
    await click("← Назад");
    await click("Контракт");
    capture("Контракты конюшни");
    await click("← Назад");
    await cancel();
  }

  // 3. Farrier menus
  {
    const ws = setupWorld(H, { trader: false });
    H.openFarrierMenu(ws.player);
    capture("Мастер-Шорник");
    for (const part of ["Подковы", "Сёдла", "Конская броня", "Инструменты"]) {
      await click(part);
      capture(`Шорник: ${part}`);
      await click("← Назад");
    }
    await click("Сдать ресурсы");
    capture("Сдать ресурсы");
    await click("← Назад");
    await click("Контракт");
    capture("Контракты конюшни у Шорника");
    await click("← Назад");
    await cancel();
  }

  // 4. Horse scroll
  {
    const ws = setupWorld(H, { trader: false });
    addOwnedHorse(H, ws);
    H.showScroll(ws.player);
    capture("Свиток лошадей: Мои");
    await click("Все рядом");
    capture("Свиток лошадей: Все рядом");
    await click("Карты");
    capture("Свиток лошадей: Карты");
    await click("Все рядом");
    await click("🐴 Ветер");
    capture("Карточка лошади");
    await click("Открыть паспорт");
    capture("Паспорт из свитка");
    await cancel();
  }

  // 5. Name book with achievements, and the cargo cart
  {
    const ws = setupWorld(H, { trader: false });
    H.openNameBookMenu(ws.player);
    capture("Книга кличек");
    await click("Достижения");
    capture("Достижения");
    await click("← Назад");
    await cancel();

    const cart = H.makeEntity({
      id: "cart1",
      typeId: "hs:cart",
      dimension: ws.dim,
      location: { x: 2, y: 64, z: 0 },
      items: [["hs:oats", 12], ["minecraft:apple", 4]],
      containerSize: 54,
    });
    H.openCartMenu(ws.player, cart);
    capture("Грузовая телега");
    await cancel();
  }

  return screens;
}

// ---- HTML preview -----------------------------------------------------------

const COLOR = {
  "0": "#000000", "1": "#0000aa", "2": "#00aa00", "3": "#00aaaa", "4": "#aa0000",
  "5": "#aa00aa", "6": "#ffaa00", "7": "#aaaaaa", "8": "#555555", "9": "#5555ff",
  a: "#55ff55", b: "#55ffff", c: "#ff5555", d: "#ff55ff", e: "#ffff55", f: "#ffffff",
  l: "bold", r: "reset",
};

function mcToHtml(text) {
  const esc = String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
  let out = "";
  let color = "#f2f2f2";
  let bold = false;
  for (let i = 0; i < esc.length; i++) {
    const ch = esc[i];
    if (ch === "§" && i + 1 < esc.length) {
      const code = esc[i + 1].toLowerCase();
      if (code === "l") bold = true;
      else if (code === "r") {
        color = "#f2f2f2";
        bold = false;
      } else if (COLOR[code] && COLOR[code] !== "bold" && COLOR[code] !== "reset") {
        color = COLOR[code];
      }
      i++;
      continue;
    }
    if (ch === "<") {
      // pass through our own <br> tag
      const end = esc.indexOf(">", i);
      out += esc.slice(i, end + 1);
      i = end;
      continue;
    }
    out += `<span style="color:${color};${bold ? "font-weight:700;" : ""}">${ch}</span>`;
  }
  return out;
}

function iconDataUri(icon) {
  if (!icon) return null;
  const info = iconCache.get(`${icon}.png`);
  if (!info || !info.ok) return null;
  const buf = readFileSync(path.join(RP, `${icon}.png`));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

function renderScreen(rec) {
  const rows = [];
  for (const el of rec.elements ?? []) {
    if (el.kind === "button") {
      const uri = iconDataUri(el.icon);
      rows.push(
        `<div class="btn">${uri ? `<img src="${uri}" alt="">` : `<span class="noicon"></span>`}<span>${mcToHtml(el.text)}</span></div>`,
      );
    } else if (el.kind === "header") {
      rows.push(`<div class="hdr">${mcToHtml(el.text)}</div>`);
    } else if (el.kind === "label") {
      rows.push(`<div class="lbl">${mcToHtml(el.text)}</div>`);
    } else if (el.kind === "divider") {
      rows.push(`<div class="div"></div>`);
    }
  }
  return `<section class="screen">
  <h2>${rec.label}</h2>
  <div class="phone">
    <div class="ttl">${mcToHtml(rec.title)}</div>
    <div class="body">${mcToHtml(rec.body)}</div>
    <div class="btns">${rows.join("\n")}</div>
  </div>
</section>`;
}

function buildPreviewHtml(screens) {
  const unique = [];
  const keys = new Set();
  for (const s of screens) {
    const key = `${s.title}|${s.body}|${s.buttons.map((b) => b.text + "|" + (b.icon ?? "")).join(",")}`;
    if (keys.has(key)) continue;
    keys.add(key);
    unique.push(s);
  }
  const date = new Date().toISOString().slice(0, 10);
  const html = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Табуны и Сёдла — превью меню</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; padding: 16px; background: #14161b; color: #e8e8e8; font-family: -apple-system, "Segoe UI", Roboto, sans-serif; }
  header { max-width: 820px; margin: 0 auto 16px; }
  h1 { font-size: 22px; margin: 0 0 6px; }
  p.note { color: #9aa0a6; font-size: 13px; margin: 4px 0; }
  .grid { display: flex; flex-direction: column; gap: 22px; max-width: 820px; margin: 0 auto; }
  .screen h2 { font-size: 15px; margin: 0 0 8px; color: #9fd3ff; font-weight: 600; }
  .phone { width: 100%; max-width: 380px; box-sizing: border-box; background: #2b2d33; border: 2px solid #4a4d55; border-radius: 18px; padding: 14px; box-shadow: 0 6px 18px rgba(0,0,0,.35); }
  .ttl { font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #fff; }
  .body { font-size: 13px; line-height: 1.5; background: #1f2126; border-radius: 10px; padding: 10px; margin-bottom: 12px; word-break: break-word; }
  .btns { display: flex; flex-direction: column; gap: 8px; }
  .btn { display: flex; align-items: center; gap: 10px; background: #6f6f76; border: 1px solid #8a8a92; border-radius: 8px; padding: 8px 10px; min-height: 32px; font-size: 14px; }
  .btn img, .btn .noicon { width: 32px; height: 32px; image-rendering: pixelated; flex: 0 0 32px; }
  .hdr { font-weight: 700; font-size: 14px; margin-top: 6px; color: #fff; }
  .lbl { font-size: 13px; padding: 6px 4px; color: #d0d0d0; }
  .div { height: 2px; background: #555860; margin: 4px 0; }
</style>
</head>
<body>
<header>
  <h1>Табуны и Сёдла — превью меню</h1>
  <p class="note">Без запуска Minecraft: формы построены кодом мода с подставленными данными, иконки — настоящие PNG из packs/resource_pack/textures/items.</p>
  <p class="note">Цвета и переносы строк показаны как в игре; в клиенте вид может немного отличаться (шрифт и размеры кнопок).</p>
  <p class="note">Собрано: ${date} · экранов: ${unique.length}</p>
</header>
<main class="grid">
${unique.map(renderScreen).join("\n")}
</main>
</body>
</html>
`;
  return { html, unique };
}

// ---- Main -------------------------------------------------------------------

async function main() {
  await buildHarness();
  const H = await loadHarness();
  const staticInfo = staticIconChecks();
  const screens = await collectForms(H);
  for (const rec of screens) validateForm(rec);

  if (H.errorTotal() > 0) {
    fail("Журнал ошибок мода", `${H.errorTotal()} caught error(s): ${H.recentErrors().join(" | ")}`);
  }

  const iconsUsed = new Set();
  for (const s of screens) for (const b of s.buttons) if (b.icon) iconsUsed.add(`${b.icon}.png`);
  for (const r of staticInfo.usedKeys) {
    const key = staticInfo.iconIds[r];
    if (key) iconsUsed.add(`textures/items/${key}.png`);
  }

  const outDir = path.join(ROOT, "docs/ui_preview");
  mkdirSync(outDir, { recursive: true });
  const { html, unique } = buildPreviewHtml(screens);
  writeFileSync(path.join(outDir, "index.html"), html, "utf8");

  const report = {
    screens: screens.length,
    uniqueScreens: unique.length,
    iconsUsed: [...iconsUsed].sort(),
    iconIds: staticInfo.iconIds,
    checkedAt: new Date().toISOString(),
    problems,
    warnings,
  };
  mkdirSync(path.join(ROOT, "out"), { recursive: true });
  writeFileSync(path.join(ROOT, "out/ui_check.json"), JSON.stringify(report, null, 2), "utf8");

  console.log(`UI check: forms=${screens.length}, unique=${unique.length}, icons used=${iconsUsed.size}`);
  console.log(`Preview: docs/ui_preview/index.html (${(html.length / 1024).toFixed(1)} KB)`);
  for (const w of warnings) console.log(`WARN ${w}`);
  if (problems.length > 0) {
    console.error(`UI check FAILED: ${problems.length} problem(s)`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  console.log("UI check OK: titles, buttons, bodies and icons are valid.");
}

main().catch((e) => {
  console.error("UI check crashed:", e);
  process.exit(2);
});
