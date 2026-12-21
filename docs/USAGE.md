# Как устроен проект Horse-AQ и что делает каждый инструмент

Все инструменты проверены в облаке 2026-12-21. Ниже — что делает инструмент, пример команды и что мы уже получили.

## 1. `Mojang/bedrock-samples` — эталон ванильной лошади
**Что делает.** Хранит официальные файлы ванилы. Мы скопировали нужные в `docs/reference/`:
- `behavior_pack/entities/horse.json` (`format_version 1.26.60`), `donkey.json`, `mule.json`, `skeleton_horse.json`, `zombie_horse.json`;
- `resource_pack/entity/horse_v3.entity.json` (текстуры, геометрия, анимации, скрипты);
- `resource_pack/models/entity/horse_v3.geo.json`, `horse_v1.geo.json`, `baby_horse.geo.json`;
- `resource_pack/animations/horse_v3.animation.json`, `horse_v1.animation.json`;
- `resource_pack/render_controllers/horse_v3.render_controllers.json`, `horse.v4.render_controllers.json`;
- `resource_pack/textures/entity/horse2/horse_brown.png` (64×64), `horse_markings_none.png`, `horse_markings_white.png`.

**Пример.** Обновить эталон:
```bash
curl -sf https://raw.githubusercontent.com/Mojang/bedrock-samples/main/behavior_pack/entities/horse.json \
  -o docs/reference/behavior_pack/entities/horse.json
```
**Правило.** Файлы из `docs/reference/` не копировать в `packs/`: это ассеты Mojang.

## 2. `Mojang/bedrock-schemas` — официальные JSON Schema и типы
**Что делает.** Пакет `@minecraft/bedrock-schemas` (1.26.70) содержит схемы и TS-типы для entity, item, block, recipe, animation.
**Пример.** Пакет установлен в `node_modules/@minecraft/bedrock-schemas`. Файл `catalog.json` сопоставляет маски файлов со схемами. Наш `tools/validate.mjs` подключает `ajv` для проверки.
```bash
cat node_modules/@minecraft/bedrock-schemas/catalog.json | head -30
```

## 3. `Blockception/Minecraft-bedrock-json-schemas`
**Что делает.** Независимый набор схем (entity, animation controller, render controller, geometry, Molang, манифесты). Дополняет официальные схемы.
**Пример.** Установить в проект:
```bash
npm i -D github:Blockception/Minecraft-bedrock-json-schemas
```
Пока не подключён: сначала проверяем, что даёт официальный каталог.

## 4. `microsoft/minecraft-scripting-samples` и `tutinoko2048/scriptapi-addon-template` — база сборки
**Что делает.** `ts-starter` показывает официальную структуру: TypeScript, `@minecraft/server ^2.0.0`, `@minecraft/server-ui ^2.0.0`, бандл скриптов, `.mcaddon`. Шаблон tutinoko2048 добавляет CI-сборку `.mcpack` и папку `.agents/skills/`.
**Как используем.** Наша сборка повторяет их подход, но на `esbuild`:
```bash
npm run build      # src/main.ts -> packs/behavior_pack/scripts/main.js
```
Файл `src/main.ts` — каркас Script API 2.x (сообщение при загрузке мира).

## 5. `SprightGamesMC/spyglass` — строгий валидатор
**Что делает.** Проверяет аддоны, `.mcaddon`, `.mcpack`: манифесты, ссылки, языковые файлы, неиспользуемые ассеты.
**Пример (реальный запуск):**
```bash
npx -y @sprightgames/spyglass check addon --input packs
```
**Результат.** Нашёл: нет `texts/languages.json` (уже добавили), нужно поле `header.pack_scope` и «пространство имён» в путях текстур (`textures/horse_aq/...`). Эти правила — требования Marketplace. Для личного мода они не обязательны, поэтому spyglass оставляем как советник: `ОПЦИОНАЛЬНО`.

## 6. `Bedrock-OSS/regolith` + `regolith-filters` + `regolith-action`
**Что делает.** Конвейер сборки: копирует RP/BP и применяет фильтры (`blockbench_convert`, `texture_list`, `json_convert`, `bump_manifest` ...).
**Пример (когда понадобится):**
```bash
regolith install blockbench_convert texture_list
regolith run
```
**Не подключён.** Сейчас у нас esbuild + свой pack. Подключать, когда появится много `.bbmodel` в исходниках.

## 7. `tools/build.mjs`, `tools/validate.mjs`, `tools/pack.py` — наша сборка
- `build.mjs`: бандл esbuild, внешние модули `@minecraft/server` и `@minecraft/server-ui`.
  ```bash
  node tools/build.mjs --release
  ```
- `validate.mjs`: проверяет JSON, манифесты (format_version 2), UUID (формат и уникальность), версии модулей (должны быть 2.x), наличие `entry`, `pack_icon.png`, ссылки на паки.
  ```bash
  npm run validate   # validation ok: 2 json files, 2 manifests, 5 unique uuids
  ```
- `pack.py`: собирает `dist/HorseAQ-<version>.mcaddon`.
  ```bash
  npm run pack       # packed: dist/HorseAQ-0.1.0.mcaddon
  ```

## 8. `jasonjgardner/blockbench-mcp-plugin` (headless MCP) — модели и анимации
**Что делает.** MCP-сервер работает с `.bbmodel` без Blockbench: создать, править, валидировать, рендерить PNG, экспортировать в Bedrock `.geo.json` и `.animation.json`.
**Пример (реальный запуск):**
```
bbmodel_create(file="demo_block.bbmodel", format="bedrock", resolution={width:16,height:16})
bbmodel_export_bedrock_geometry(file="demo_block.bbmodel", output="demo_block.geo.json", identifier="geometry.horse_aq.demo")
```
Результат: `models/demo_block.bbmodel` и `models/demo_block.geo.json` (193 байта, `format_version 1.12.0`).
Подключение в `.agents/mcp.json`: `npx -y github:jasonjgardner/blockbench-mcp-plugin --root ./models`. Доступные инструменты (проверено): `bbmodel_info`, `bbmodel_outline`, `bbmodel_validate`, `bbmodel_edit`, `bbmodel_add_texture`, `bbmodel_render`, `bbmodel_contact_sheet`, `bbmodel_export_bedrock_geometry`, `bbmodel_export_bedrock_animation`, `bbmodel_web_url`.
**Примечание.** `bbmodel_web_url` даёт ссылку для просмотра модели в веб-версии Blockbench — удобно с телефона.

## 9. `lukeBussnick/minecraft-entity-viewer` — превью-рендер
**Что делает.** Рендерит `.geo.json` и `.bbmodel` + PNG в 6 проекций и перспективу, маски, clay, сравнение итераций. Нужен Node 20+ и Microsoft Edge (работает на ПК; в облаке Edge нет). Команда: `node scripts\capture.mjs --model ... --texture ... --out diagnostics\iter-01 --agent --json`. Анимации не проверяет. Онлайн-альтернативы: Bedrock3DLab (https://zulfahmifjr.github.io/Bedrock3DLab/), `bbmodel_web_url`. Подробнее: `docs/TOOLS_EXTRA.md`.

## 10. `comficker/pixel-art-mcp` — пиксель-арт MCP
**Что делает.** `pixelate_image`, `extract_palette`, `remap_palette`, `upscale_pixel_art`, палитры.
**Пример (реальный запуск):**
```
pixelate_image(input="docs/reference/.../horse_markings_white.png",
               output="/tmp/markings_pixel_32.png", width=32, colors=6, scale=8)
```
Ответ: `Saved 32x32 pixel art (1 colours, shown at 8x)`. Тайлы с белыми отметинами дают 1 цвет, поэтому для «лошадиных» масок лучше `remap_palette` или свои скрипты.
Подключён в `.agents/mcp.json` как `pixel-art` (`npx -y simplepixelart-mcp`).

## 11. `KennethJAllen/proper-pixel-art` — CLI `ppa` (опционально)
**Что делает.** Чистит «почти пиксель-арт» (неровная сетка, шум), уменьшает число цветов, убирает фон.
**Пример:**
```bash
pip install proper-pixel-art
ppa draft.png -o out/ -c 16 -s 1 --transparent
```

## 12. `BeaverNest/imagegen-mcp` / `pollinations` / `AI-Horde` / `prompt-to-asset`
**Что делает.** Черновики изображений по тексту бесплатно (Pollinations Flux без ключа, AI Horde, Cloudflare Workers AI).
**Статус.** `imagegen-mcp` записан в `.agents/mcp.json`, но в облаке не ответил за 90 секунд (не проверен). Использовать как необязательный черновик, не как основу.

## 13. `tools/gen_icons.py` и `tools/gen_textures.py` — Pillow
- `gen_icons.py` создаёт `pack_icon.png` 256×256 для BP и RP.
- `gen_textures.py` делает новую масть `horse_aq_bay.png` (64×64) перекраской `horse_brown.png` (сдвиг оттенка, яркости) и иконку предмета `horse_treat.png` 16×16.
```bash
python3 tools/gen_textures.py
# coat: packs/resource_pack/textures/entity/horse/horse_aq_bay.png (64, 64)
# icon: packs/resource_pack/textures/items/horse_treat.png (16, 16)
```

## 14. Звуки: `romainsimon/uisfx` (CC0), `Robj1925/free-sfx-library`, `tools/convert_sounds.sh`
**Что делает.** Даёт CC0-звуки; скрипт конвертирует их в OGG Vorbis через `ffmpeg`.
**Пример:**
```bash
tools/convert_sounds.sh sounds_src/ packs/resource_pack/sounds/
```
**Статус.** В облаке нет `ffmpeg`; в GitHub Actions он ставится шагом workflow. Без ffmpeg теперь работают: `earshot make "a horse neighs" -o out/neigh.wav` (свои звуки, есть `horse/neigh`, `horse/trot`) и `python3 tools/wav_to_ogg.py out/neigh.wav -o packs/resource_pack/sounds/horse_aq` (soundfile, OGG Vorbis). Проверено. Подробнее: `docs/TOOLS_EXTRA.md`.

## 15. `IgnacioBarEsp/Cute_Seals_BP` (MIT) — референс механик
**Что делает.** Показывает рабочую схему «приручение → седло → управление → варианты» на стабильном Script API. Используем как образец, код не копируем.

## 16. GitHub Actions (`.github/workflows/build.yml`)
**Что делает.** На каждый push: установка Node 22 / Python 3.12 / ffmpeg / Pillow → `npm ci` → typecheck → build → генерация текстур → validate → pack → `.mcaddon` в артефакт; на тег `v*` — в GitHub Release. Скачать `.mcaddon` можно прямо с телефона и открыть в Minecraft.

## 17. `.agents/mcp.json`, `AGENTS.md`, `SKILL.md`
- `.agents/mcp.json` — четыре MCP-сервера: `blockbench-headless`, `pixel-art`, `imagegen`, `earshot`.
- `AGENTS.md` — правила проекта и список команд.
- `SKILL.md` — пошаговый навык для агента.
