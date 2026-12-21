# Исследование инструментов для мода ЛОШАДИ (Minecraft Bedrock 26.x, Script API 2.x)

Дата проверки: 2026-12-21. Все репозитории проверены через GitHub API (звёзды, дата последнего push, лицензия, архив).
Пометка «заброшен» = нет коммитов больше 18 месяцев.
Только Bedrock Edition. Репозитории Java Edition (Forge / Fabric / NeoForge / Paper / Spigot) в список не входят.

---

## 1. Официальные эталоны и схемы Bedrock

| Репозиторий | Что делает | Звёзды / последний коммит / лицензия | Bedrock 26.x / Script API 2.x | Без ПК | Вердикт |
|---|---|---|---|---|---|
| [Mojang/bedrock-samples](https://github.com/Mojang/bedrock-samples) | Официальные ванильные файлы. В `behavior_pack/entities/horse.json` (`format_version 1.26.60`), `resource_pack/models/entity/horse_v1.geo.json`, `horse_v3.geo.json`, `baby_horse.geo.json`, `animations/horse_v1..v3.animation.json`, `entity/horse_v1..v3.entity.json`, текстуры `textures/entity/horse2/*`. | 1880 / 2026-12-10 / NOASSERTION (лицензия Mojang, ассеты только для аддонов) | Да — актуальные форматы | Да (git clone / curl) | **БЕРЁМ** — главный референс для пород, мастей, UV и анимаций |
| [Mojang/bedrock-schemas](https://github.com/Mojang/bedrock-schemas) | Официальные JSON Schema (draft-07) и TypeScript-типы для entity, item, block, recipe, animation и др. Есть `catalog.json` и настройки для VS Code. Пакет npm `@minecraft/bedrock-schemas`. | 25 / 2026-12-10 / MIT | Да | Да (npm + ajv в CI) | **БЕРЁМ** — основа валидации JSON в GitHub Actions |
| [microsoft/minecraft-scripting-samples](https://github.com/microsoft/minecraft-scripting-samples) | Официальные примеры. Главное — `ts-starter`: TypeScript, `@minecraft/server ^2.0.0`, `@minecraft/server-ui ^2.0.0`, `@minecraft/math`, `@minecraft/vanilla-data`, сборка `npm run mcaddon` через `just-scripts`, готовый `.github/workflows/build.yml`. | 241 / 2026-09-08 / MIT | Да — примеры под 2.x | Да (Node в облаке / Actions) | **БЕРЁМ** — база сборки и как пример UI-форм |
| [microsoft/minecraft-samples](https://github.com/microsoft/minecraft-samples) | Примеры аддонов (`addon_starter`, `chill_dreams`, `gray_wave`) и workflow `create-release.yml`, который собирает `.mcaddon` и кладёт в GitHub Release. | 440 / 2026-11-04 / MIT | Да | Да | **ОПЦИОНАЛЬНО** — идеи для релизного workflow |
| [Blockception/Minecraft-bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas) | Большой набор JSON Schema для BP/RP (entity, animation controller, render controller, geometry, Molang и др.). Активно обновляется. | 94 / 2026-12-17 / BSD-3-Clause | Да | Да (ajv / VS Code) | **БЕРЁМ** — дополнительная строгая проверка entity и animation |
| [LeChatOTapas/minecraft-bedrock-json-schemas](https://github.com/LeChatOTapas/minecraft-bedrock-json-schemas) | Неофициальные схемы, включая Manifest V3 и автогенерацию UUID. | 1 / 2025-12-26 / MIT | Частично | Да | **ОПЦИОНАЛЬНО** |
| [bedrock-studio/bedrock-json-schemas](https://github.com/bedrock-studio/bedrock-json-schemas) | Старые схемы (manifest, geometry, animation). | 10 / 2022-06-18 / MIT | Нет — заброшен (~4.5 года) | Да | **ПРОПУСТИТЬ** |
| [bedrock-apis/env-types](https://github.com/bedrock-apis/env-types) | Глобальные типы Script API для окружения. Используется в шаблоне tutinoko2048. | 5 / 2026-07-18 / NOASSERTION | Частично | Да | **ОПЦИОНАЛЬНО** |

---

## 2. Сборка, валидация и упаковка `.mcaddon`

| Репозиторий | Что делает | Звёзды / последний коммит / лицензия | Bedrock 26.x / Script API 2.x | Без ПК | Вердикт |
|---|---|---|---|---|---|
| [tutinoko2048/scriptapi-addon-template](https://github.com/tutinoko2048/scriptapi-addon-template) | Шаблон Script API аддона: TypeScript, бандл `tsdown`, pnpm, GitHub Actions собирает `.mcpack` на релизе. Есть папки `.agents/skills/` и `.claude/skills/`. | 7 / 2026-12-21 / MIT | Да | Да | **БЕРЁМ** — ближе всего к нашей задаче (TS + CI + skills для агента) |
| [Bedrock-OSS/regolith](https://github.com/Bedrock-OSS/regolith) | Компилятор-конвейер аддонов (Go): копирует RP/BP и прогоняет фильтры. Работает как CLI. | 109 / 2026-12-09 / MIT | Да | Да | **ОПЦИОНАЛЬНО** — мощно, но лишний слой, если хватает esbuild + zip |
| [Bedrock-OSS/regolith-filters](https://github.com/Bedrock-OSS/regolith-filters) | Стандартные фильтры: `blockbench_convert` (.bbmodel → `.geo.json`), `texture_list` (авто `textures_list.json`), `texture_convert` (PSD/GIMP → PNG), `json_cleaner`, `json_convert`, `bump_manifest`, `fix_emissive`. | 20 / 2026-12-01 / MIT | Да | Да | **ОПЦИОНАЛЬНО** — полезны `blockbench_convert` и `texture_list` |
| [Bedrock-OSS/regolith-action](https://github.com/Bedrock-OSS/regolith-action) | GitHub Action для Regolith. | 1 / 2026-11-28 / MIT | Да | Да | **ОПЦИОНАЛЬНО** |
| [SprightGamesMC/spyglass](https://github.com/SprightGamesMC/spyglass) | CLI-валидатор Bedrock-контента: аддоны, `.mcaddon`, `.mcpack`, skin/texture packs. Стабильные ID ошибок (`MANIFEST/601`), конфиг `spyglass.config.json`. | 0 / 2026-12-20 / MIT | Да | Да | **ОПЦИОНАЛЬНО** — очень новый, мало пользователей |
| [gabriel-aplok/bedrock-builder](https://github.com/gabriel-aplok/bedrock-builder) | Node CLI `bb`: генерация item/entity/recipe, сборка esbuild, `bb check` (манифесты, ссылки, иконки), `.mcaddon`. | 0 / 2026-11-15 / Zlib | Да | Да | **ОПЦИОНАЛЬНО** |
| [mcbe-mods/create](https://github.com/mcbe-mods/create) | CLI-генератор структуры аддона (BP+RP, TS/JS, npm/pnpm). | 2 / 2026-06-19 / MIT | Частично (по умолчанию ставит версию модуля, нужно менять на 2.x) | Да | **ОПЦИОНАЛЬНО** |
| [kaaariyaaa/MCBEAddonTemplate](https://github.com/kaaariyaaa/MCBEAddonTemplate) | Шаблон на `just-scripts` + `.github/workflows/release.yml` (сборка `.mcaddon` по тегу `v*`). | 1 / 2026-01-04 / MIT | Частично | Да | **ОПЦИОНАЛЬНО** |
| [Bedrock-Add-Ons/30k-jam-template](https://github.com/Bedrock-Add-Ons/30k-jam-template) | Шаблоны для jam: JS и TS, вариант с Regolith. | 4 / 2026-02-04 / нет лицензии | Частично | Да | **ОПЦИОНАЛЬНО** (нет лицензии — брать только идеи) |
| [Bedrock-OSS/bedrock-boost](https://github.com/Bedrock-OSS/bedrock-boost) | Библиотека-помощник для Script API: Vec3, кеш, логгер, timings. | 28 / 2026-11-24 / MIT | Да | Да | **ОПЦИОНАЛЬНО** |
| [JaylyDev/ScriptAPI](https://github.com/JaylyDev/ScriptAPI) | Сообщество примеров скриптов Script API. | 180 / 2026-12-09 / MIT | Частично (примеры разной свежести) | Да | **ОПЦИОНАЛЬНО** — справочник сниппетов |
| [Vortextbloons/ScriptAPI-MCP](https://github.com/Vortextbloons/ScriptAPI-MCP) | MCP-сервер для Script API: 12 инструментов (скаффолдинг, валидация манифеста, UUID, сборка). | 0 / 2026-10-17 / нет лицензии | Частично | Да | **ПРОПУСТИТЬ** — нет лицензии, не проверен |
| [miclip/minecraft-addons](https://github.com/miclip/minecraft-addons) | Пример монорепо: `tools/build.mjs` (esbuild), `tools/package.mjs` (zip в `.mcaddon`), `gen-icons.mjs`, `gen-sounds.mjs` (ffmpeg). | 0 / 2026-07-15 / нет лицензии | Да | Да | **ПРОПУСТИТЬ** (код без лицензии), но идеи скриптов полезны |
| [AndreVarandas/minecraft-scripting-ts-starter](https://github.com/AndreVarandas/minecraft-scripting-ts-starter) | Старый TS-стартер. | 7 / 2023-01-11 / MIT | Нет — заброшен (~3 года) | Да | **ПРОПУСТИТЬ** |
| [digitaledsafety/test-bedrock-addon](https://github.com/digitaledsafety/test-bedrock-addon) | Тестовый шаблон (архив). | 0 / 2026-11-20 / нет лицензии / архив | Нет | — | **ПРОПУСТИТЬ** |

---

## 3. 3D-модели (`.geo.json`), анимации и headless MCP для Blockbench

| Репозиторий | Что делает | Звёзды / последний коммит / лицензия | Bedrock 26.x / Script API 2.x | Без ПК | Вердикт |
|---|---|---|---|---|---|
| [jasonjgardner/blockbench-mcp-plugin](https://github.com/jasonjgardner/blockbench-mcp-plugin) | MCP-сервер. Headless-режим (с версии 1.9) работает с `.bbmodel` напрямую, без Blockbench: создать/править модель, текстурировать, анимировать, валидировать, рендерить превью, экспортировать. Запуск: `npx -y github:jasonjgardner/blockbench-mcp-plugin --root ./models`. | 685 / 2026-12-19 / GPL-3.0 | Да (экспорт Bedrock geo/animation) | Да (Node, stdio MCP) | **БЕРЁМ** — главный инструмент для моделей; GPL-3.0 относится к инструменту, не к нашим ассетам |
| [jasonjgardner/blockbench-mcp-project](https://github.com/jasonjgardner/blockbench-mcp-project) | Пример проекта с готовыми `.mcp.json`, `skills/` и агентом-ревьюером. | 36 / 2026-09-26 / Apache-2.0 | Да | Да | **БЕРЁМ** — образец `.agents/mcp.json` и SKILL.md |
| [lukeBussnick/minecraft-entity-viewer](https://github.com/lukeBussnick/minecraft-entity-viewer) | Рендерер `.bbmodel` и Bedrock `.geo.json` + PNG-атласа в 6 проекций (front/back/left/right/top/bottom) и contact sheet. Детерминированные PNG для визуальной проверки агентом. | 0 / 2026-08-30 / MIT | Да | Да | **ОПЦИОНАЛЬНО** (полезно как «глаза» агента) |
| [WaitMyDawn/blockbench-mcp](https://github.com/WaitMyDawn/blockbench-mcp) | Python MCP + CLI без GUI: `.bbmodel` 5.0, 41 инструмент, рисование пикселей Pillow, экспорт в Bedrock `.geo.json` + `.animation.json`, рендер превью. | 0 / 2026-11-10 / MIT | Да | Да (Python) | **ОПЦИОНАЛЬНО** — альтернатива на Python |
| [Apshut/blockbench-fast-mcp](https://github.com/Apshut/blockbench-fast-mcp) | Headless MCP форк: inspect/edit/texture/render/validate/convert/export. | 0 / 2026-12-09 / MIT | Да | Да | **ОПЦИОНАЛЬНО** |
| [ItsAshn/blockbench-mcp-plus](https://github.com/ItsAshn/blockbench-mcp-plus) | Форк jasonjgardner с доп. инструментами риггинга и аудита. | 0 / 2026-11-02 / GPL-3.0 | Да | Да | **ПРОПУСТИТЬ** — дубликат, меньше доверия |
| [RenasDemirbas/BlockBenchMCP](https://github.com/RenasDemirbas/BlockBenchMCP) | MCP + плагин Blockbench. «Headless» прячет окно Electron и запускает его. | 57 / 2026-11-30 / GPL-3.0 | Да | Частично — нужен запуск приложения Blockbench | **ПРОПУСТИТЬ** — зависит от GUI-приложения |
| [Kaioga5/BBModel-Unpack](https://github.com/Kaioga5/BBModel-Unpack) | Расширение VS Code: распаковка `.bbmodel` в geo/animation/controller/текстуры. В `docs/FORMAT-NOTES.md` описана математика конвертации осей. | 0 / 2026-08-03 / GPL-3.0 | Да | Нет (нужен VS Code GUI) | **ОПЦИОНАЛЬНО** — только как справка по формулам |
| [themarcospaulo/bbmodel-converter](https://github.com/themarcospaulo/bbmodel-converter) | Один JS-скрипт: `.bbmodel` → `.geo.json`. | 2 / 2024-03-11 / MIT | Частично — заброшен (≈21 мес), только геометрия | Да | **ОПЦИОНАЛЬНО** |
| [17Artist/BBModel2GeoModel](https://github.com/17Artist/BBModel2GeoModel) | Java-парсер `.bbmodel` → geo + анимации. | 1 / 2025-01-02 / Apache-2.0 / архив | Нет — архив | Да | **ПРОПУСТИТЬ** |
| [JannisX11/blockbench](https://github.com/JannisX11/blockbench) | Сам Blockbench (GPL-3.0). Официального CLI для конвертации нет (issue #1764). | 6393 / 2026-12-12 / GPL-3.0 | — | Нет | **ПРОПУСТИТЬ** — только GUI / веб |

---

## 4. Текстуры, масти, иконки и генерация изображений

| Репозиторий | Что делает | Звёзды / последний коммит / лицензия | Подходит | Без ПК | Вердикт |
|---|---|---|---|---|---|
| [comficker/pixel-art-mcp](https://github.com/comficker/pixel-art-mcp) | MCP без API-ключа: `pixelate_image` (сетка пикселей + квантизация), `extract_palette`, `remap_palette` (своя палитра / PICO-8 / Sweetie 16), `upscale_pixel_art`, палитры `.gpl`. | 2 / 2026-11-19 / MIT | Да (16×16 / 32×32) | Да (npx, stdio) | **БЕРЁМ** |
| [KennethJAllen/proper-pixel-art](https://github.com/KennethJAllen/proper-pixel-art) | CLI `ppa`: чинит «почти пиксель-арт» от ИИ (неравная сетка, шум), квантизация до N цветов, прозрачный фон, масштаб. | 675 / 2026-12-21 / MIT | Да | Да (Python) | **БЕРЁМ** |
| [lovelaced/pixfix](https://github.com/lovelaced/pixfix) | CLI + приложение: авто-детект сетки, OKLAB-квантизация, удаление фона, chroma key, batch, нарезка спрайт-листов. | 17 / 2026-07-21 / нет лицензии | Да | Частично (CLI есть) | **ОПЦИОНАЛЬНО** — без лицензии |
| [GRITui/pixel-builder](https://github.com/GRITui/pixel-builder) | MCP + CLI: режим `sprite` (вырезание объекта на прозрачном фоне, точный размер 32 px), дизеринг, палитры. | 1 / 2026-10-11 / нет лицензии | Да | Да | **ОПЦИОНАЛЬНО** — без лицензии |
| [pollinations/pollinations](https://github.com/pollinations/pollinations) | Open-source платформа генерации изображений; есть MCP `@pollinations/mcp` и HTTP API. | 5395 / 2026-12-21 / MIT | Да (исходник 1024 px → потом pixel-art пайплайн) | Да | **ОПЦИОНАЛЬНО** — хостед-сервис теперь просит бесплатный ключ (`enter.pollinations.ai`); ключ хранить только в Secrets |
| [Haidra-Org/AI-Horde](https://github.com/Haidra-Org/AI-Horde) | Краудсорсинговая сеть: бесплатная генерация без аккаунта (анонимная очередь), API. | 1780 / 2026-12-18 / AGPL-3.0 | Да | Да (HTTP из скрипта / Actions) | **ОПЦИОНАЛЬНО** — очередь бывает медленной |
| [MohamedAbdallah-14/prompt-to-asset](https://github.com/MohamedAbdallah-14/prompt-to-asset) | MCP + CLI, который сам выбирает бесплатный провайдер: Cloudflare Workers AI (10k neurons/день), HF Inference, Stable Horde, Pollinations, офлайн SVG. | 25 / 2026-10-18 / MIT | Да | Да | **ОПЦИОНАЛЬНО** |
| [BeaverNest/imagegen-mcp](https://github.com/BeaverNest/imagegen-mcp) | MCP для Pollinations (Flux): `generate_image` без ключа. | 1 / 2026-08-16 / MIT | Да | Да | **ОПЦИОНАЛЬНО** |
| [laxman-sharma/cloudflare-image-mcp](https://github.com/laxman-sharma/cloudflare-image-mcp) | MCP для Cloudflare Workers AI (Flux Schnell, SDXL) в бесплатной квоте. | 0 / 2026-04-11 / MIT | Да | Да (нужен бесплатный токен CF) | **ОПЦИОНАЛЬНО** |
| [tan-yong-sheng/cloudflare-image-mcp](https://github.com/tan-yong-sheng/cloudflare-image-mcp) | Cloudflare Workers AI MCP с OpenAI-совместимым API. | 6 / 2026-12-09 / нет лицензии | Да | Да | **ПРОПУСТИТЬ** — нет лицензии |
| [no87921/cloudflare-flux-mcp](https://github.com/no87921/cloudflare-flux-mcp) | MCP для Cloudflare Workers AI. | 0 / 2026-04-10 / нет лицензии | Да | Да | **ПРОПУСТИТЬ** — нет лицензии |
| [DPI3/pixelart](https://github.com/DPI3/pixelart) | Простой Python CLI конвертации в пиксель-арт. | 0 / 2026-05-13 / нет лицензии | Да | Да | **ПРОПУСТИТЬ** — нет лицензии |

Примечание: для «лошадиных» текстур (масти, отметины, броня) готового бесплатного репозитория нет. Нужны собственные Pillow-скрипты поверх UV-масок ванильного `horse_v3` (128×128 / 64×64) + pixel-art MCP выше.

---

## 5. Open-source аддоны Bedrock про лошадей, питомцев и ездовых животных (референсы)

| Репозиторий | Что делает | Звёзды / последний коммит / лицензия | Bedrock 26.x / Script API 2.x | Без ПК | Вердикт |
|---|---|---|---|---|---|
| [IgnacioBarEsp/Cute_Seals_BP](https://github.com/IgnacioBarEsp/Cute_Seals_BP) | Аддон с кастомной сущностью: 4 биомных варианта, приручение, верховая езда (седло даёт контроль), сложные анимации, дроп, пакет `.mcaddon`. Только стабильные API. | 0 / 2026-07-31 / MIT | Да | Да | **БЕРЁМ** — компактный референс архитектуры «питомец + маунт» |
| [Tschrock/MineLittlePony-Bedrock](https://github.com/Tschrock/MineLittlePony-Bedrock) | Аддон, превращающий игроков и мобов в пони. Есть `src/`, `tests/`, `tools/`, свой CI. | 16 / 2023-04-04 / MIT | Нет — заброшен (~2.7 года), старый API | Да | **ОПЦИОНАЛЬНО** — только как идея структуры проекта и тестов |
| [shaiku/WorldAnimals](https://github.com/shaiku/WorldAnimals) | 70+ животных, 37 ездовых сущностей, миграция на `@minecraft/server v2.0.0` и кастомные компоненты. | 1 / 2026-03-22 / нет лицензии | Да (обновлён под 1.21.20+) | Да | **ОПЦИОНАЛЬНО** — только чтение, лицензии нет |
| [EnderDevelopment/star-worm-equestrian-bedrock](https://github.com/EnderDevelopment/star-worm-equestrian-bedrock) | Воспроизведение моделей, анимаций и механик лошадей из Star Worm Equestrian. | 0 / 2026-12-10 / нет лицензии | Да (свежий) | Да | **ОПЦИОНАЛЬНО** — лицензии нет, брать только идеи |
| [KaityyUwU/BedrockHorses](https://github.com/KaityyUwU/BedrockHorses) | Баг-механика статов лошадей. | 0 / 2022-07-17 / нет лицензии | Нет — заброшен, нет лицензии | — | **ПРОПУСТИТЬ** |
| [azartworld55-ctrl/Horse-AQ](https://github.com/azartworld55-ctrl/Horse-AQ) | Наш собственный репозиторий (этот проект). | 0 / 2026-12-21 / нет лицензии | — | — | — |

Вывод по разделу: открытых Bedrock-аддонов на лошадей с MIT/Apache и свежим Script API 2.x почти нет. Все найденные «генетические» лошадиные моды (Realistic Horse Genetics, BetterHorses, PerfectlyBalancedHorses) — Java/Paper, по правилам исключены. Механики генетики, пород и статов придётся писать самим, опираясь на раздел 1 и `Cute_Seals_BP`.

---

## 6. Звуки (CC0) и утилиты для аудио

| Репозиторий | Что делает | Звёзды / последний коммит / лицензия | Подходит | Без ПК | Вердикт |
|---|---|---|---|---|---|
| [romainsimon/uisfx](https://github.com/romainsimon/uisfx) | 936 оригинальных UI-звуков в MP3 и OGG (клики, уведомления, циклы). Код MIT, аудио CC0. | 998 / 2026-09-08 / MIT + CC0 аудио | Да (UI меню, свисток, седло) | Да (прямые ссылки) | **БЕРЁМ** — лучший источник UI-звуков сразу в OGG |
| [wyzowl/sfx-kit](https://github.com/wyzowl/sfx-kit) | 320 CC0-звуков с метаданными для ИИ (длина, точка синхронизации, уровень). | 696 / 2026-10-20 / CC0-1.0 | Да | Да | **ОПЦИОНАЛЬНО** |
| [maximilianfeix/plinkfx](https://github.com/maximilianfeix/plinkfx) | 300 «звуков как код» + CLI экспорта в WAV/OGG. | 176 / 2026-12-10 / CC0 (звуки) | Частично — нужен ffmpeg для OGG | Да | **ОПЦИОНАЛЬНО** — процедурные звуки копыт/шагов |
| [Robj1925/free-sfx-library](https://github.com/Robj1925/free-sfx-library) | 7863 файла CC0/PD/Unlicense в одном каталоге (включая Kenney), есть JSON-каталог. | 8 / 2026-12-07 / CC0-1.0 | Да | Да | **ОПЦИОНАЛЬНО** — искать по каталогу |
| [Mcamento8/open-game-sfx-index](https://github.com/Mcamento8/open-game-sfx-index) | Индекс CC0-звуков Kenney (OGG+MP3) + JSON-метаданные для агентов. | 5 / 2026-09-22 / NOASSERTION (источник Kenney CC0) | Да | Да | **ОПЦИОНАЛЬНО** |
| [hipdiscovery/Free-Sound-Effects](https://github.com/hipdiscovery/Free-Sound-Effects) | 100 OGG из Kenney Interface Sounds + JSON-каталог. | 1 / 2026-12-07 / MIT | Да | Да | **ОПЦИОНАЛЬНО** |
| [Calinou/kenney-interface-sounds](https://github.com/Calinou/kenney-interface-sounds) | Пак Kenney Interface Sounds. | 31 / 2020-12-06 / NOASSERTION | Частично — заброшен, но статичный пак CC0 | Да | **ПРОПУСТИТЬ** — есть в `uisfx` и индексах |

Отдельного CC0-репозитория именно с ржанием лошадей не найдено. Для ржания/фырканья/копыт: брать CC0-записи с Freesound (фильтр лицензии CC0) вручную или синтезировать (plinkfx), затем конвертировать в OGG Vorbis через `ffmpeg` в GitHub Actions (пакет `sound_definitions.json` — вручную).

---

## Рекомендуемый стек для нашего мода

### Минимальный старт (без перегруза)

1. **Каркас**: берём за основу `microsoft/minecraft-scripting-samples/ts-starter` (официальный, `@minecraft/server ^2.0.0`, `@minecraft/server-ui ^2.0.0`, сборка `.mcaddon`). Дополнительно смотрим `tutinoko2048/scriptapi-addon-template` как пример `.agents/skills` и автосборки.
2. **Эталон лошади**: `Mojang/bedrock-samples` — копируем нужные файлы `horse*` в `docs/reference/` (не в пак), чтобы агент видел актуальные форматы 1.26.x.
3. **Схемы и валидация**: `Mojang/bedrock-schemas` + `Blockception/Minecraft-bedrock-json-schemas` + `ajv-cli` в CI; проверка `manifest.json` и UUID.
4. **Модели и анимации**: headless `jasonjgardner/blockbench-mcp-plugin` (`npx -y github:jasonjgardner/blockbench-mcp-plugin --root ./models`). Превью-рендер: `lukeBussnick/minecraft-entity-viewer` (опционально, позже).
5. **Текстуры и иконки**: `comficker/pixel-art-mcp` + `KennethJAllen/proper-pixel-art`; собственные Pillow-скрипты поверх UV-масок.
6. **Звуки**: `romainsimon/uisfx` (UI, CC0) + `ffmpeg` для конвертации; ржание — CC0 с Freesound вручную.
7. **Референс механик**: `IgnacioBarEsp/Cute_Seals_BP` (MIT).

Не берём на старте: Regolith, spyglass, bedrock-builder, AI-Horde, imagegen MCP — добавим только при реальной нехватке.

### Что создать в проекте дальше

```
.github/workflows/build.yml        # npm ci → typecheck → валидация JSON (ajv) → сборка .mcaddon → artifact/Release
.agents/mcp.json                   # MCP: blockbench-headless (+ pixel-art-mcp, позже entity-viewer)
AGENTS.md                          # правила проекта: только Bedrock 26.x, Script API 2.x, структура папок, запреты
SKILL.md (или .agents/skills/)     # пошаговые навыки: «добавить породу», «добавить масть», «собрать mcaddon»
packages/behavior_pack/            # BP: manifest.json, entities/, scripts/ (main.ts), items/
packages/resource_pack/            # RP: manifest.json, entity/, models/entity/, animations/, render_controllers/, textures/entity/horse/, sounds/
src/                               # TypeScript-исходники Script API (собираются esbuild/tsdown в BP/scripts)
models/                            # .bbmodel и .geo.json для headless MCP
tools/                             # scripts: gen_icons.py, gen_textures.py (Pillow), convert_sounds.sh (ffmpeg), pack.mjs
docs/reference/                    # эталонные файлы horse из bedrock-samples
scripts/                           # опционально: Regolith-фильтры, если понадобятся
schemas/                           # локальные копии JSON Schema или подключение через npm
```

Порядок следующих шагов: 1) `.github/workflows/build.yml` с валидацией и сборкой `.mcaddon`; 2) `AGENTS.md` + `SKILL.md`; 3) `.agents/mcp.json`; 4) `tools/` для текстур и звуков; 5) только потом код механик.
