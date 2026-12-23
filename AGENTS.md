# AGENTS.md — правила для агента (Horse-AQ)

## Проект
- Мод на лошадей для **Minecraft Bedrock Edition 26.x** (форматы `format_version` 1.26.x).
- Скрипты: **TypeScript** → бандл `packs/behavior_pack/scripts/main.js`, только `@minecraft/server` 2.x и `@minecraft/server-ui` 2.x.
- Никакого Java Edition (Forge, Fabric, NeoForge, Paper, Spigot, Java resource packs).

## Структура
- `src/` — исходники Script API (точка входа `src/main.ts`); `behavior.ts` — поведение табуна (вожак, мать, страх, сон, погода, владелец, поиск корма и воды, кэш поиска блоков), `flight.ts` — полёт пегаса, `events.ts` — события мира 2.0, постройки, ритуалы и старые карты, `admin.ts` — админ-команды `/scriptevent hs:*` (v2.1), `structures.ts` — старые простые места и случайные места мира, `version.ts` — версия и название мода, `diag.ts` — журнал ошибок (`/scriptevent hs:diag`).
- `packs/behavior_pack/` — BP: `manifest.json`, `entities/`, `items/`, `blocks/`, `loot_tables/`, `structures/hs/` (.mcstructure), `features/`, `feature_rules/`, `scripts/main.js` (генерируется, не править вручную).
- `packs/resource_pack/` — RP: `manifest.json`, `entity/`, `models/entity/`, `animations/`, `render_controllers/`, `textures/`, `sounds/`, `texts/`, `ui/`.
- `models/` — `.bbmodel` / `.geo.json` для headless Blockbench MCP.
- `tools/` — скрипты сборки и генерации (`build.mjs`, `validate.mjs`, `pack.py`, `gen_icons.py`, `gen_textures.py`, `gen_structures.py`, `convert_sounds.sh`); `tools/blueprints/*.json` — послойные чертежи построек 2.0.
- `docs/reference/` — эталонные файлы `horse*` из `Mojang/bedrock-samples`. **Не копировать их в `packs/`**, ассеты ванилы не распространяем.
- `docs/TOOLS_RESEARCH.md` — обзор инструментов; `docs/TOOLS_EXTRA.md` — чем закрыты минусы (BDS-тесты, превью моделей, ИИ-черновики, звуки без ffmpeg).
- `.bds/` — кэш Bedrock Dedicated Server (в git не попадает); `bds-runner.json` — версия BDS.
- `COMMANDS.md` — все админ-команды `/scriptevent hs:*` с примерами; обновлять вместе с `src/admin.ts`.
- `ENCYCLOPEDIA.md` — подробная энциклопедия: все породы, статы, шансы, таймеры, формулы, ИИ, события, постройки и награды; обновлять при изменении чисел или механик.

## Команды
- `npm run typecheck` — проверка типов.
- `npm run build` — сборка `src/main.ts` → `packs/behavior_pack/scripts/main.js`.
- `npm run validate` — проверка JSON, манифестов, UUID, версий модулей и настоящая AJV-проверка файлов по схемам `@minecraft/bedrock-schemas` (известные расхождения упакованных схем с Bedrock 1.26 перечислены в `KNOWN_SCHEMA_GAPS` и выводятся как WARN).
- `python3 tools/gen_breeds.py` — генерация всех ассетов v1.6: 14 пород (10 обычных + 4 мифических), NPC, повозки, 47 предметов, 7 блоков конюшни + 3 культуры (овёс, клевер, сладкая морковь), 54 рецепта, модель `geometry.hs_horse` (128×64, крылья/рога/вальтрап/фонарь/сумки), свои текстуры разметки и брони, текстуры вальтрапов, 4 анимации, `.lang`.
- `tools/horse_v3_base.geo.json` — исходник модели лошади из `Mojang/bedrock-samples` (публичные примеры для аддонов), из него генератор собирает `geometry.hs_horse`.
- `python3 tools/gen_textures.py` — генерация текстур (масти, иконки) из эталона и процедурно.
- `python3 tools/gen_icons.py` — иконки пакетов.
- `npm run pack` — сборка `.mcaddon` в `dist/HorseAQ-<version>.mcaddon`.
- `npm run test:game` — GameTest в настоящем BDS без экрана (`@bedrock-core/bds-runner`); пока тестов нет — «no tests found».
- `python3 tools/gen_ui_icons.py` — свои иконки `ui_*.png` для названий ванильных предметов в меню (16×16, в `packs/resource_pack/textures/items/`).
- `npm run check:ui` — проверка всех форм без Minecraft: заголовки, кнопки, body, пути иконок (файл существует в RP, точный регистр, валидный PNG); пишет превью `docs/ui_preview/index.html` и `out/ui_check.json`.
- `npm run test:ui` — headless-тесты логики (`node --test`): меню, покупка лошади с поводка, продажа лошади с вещами в сумках и при полном инвентаре, старые карты, события 2.0, админ-команды 2.1. Использует фейковые `@minecraft/server` и `@minecraft/server-ui` из `tools/ui_harness/`.
- `python3 tools/gen_structures.py` — генерация 14 построек 2.0 по чертежам `tools/blueprints/*.json`: `.mcstructure` в `packs/behavior_pack/structures/hs/`, all-air шаблоны очистки событий, `features/`, `feature_rules/`, 5 блоков-алтарей, 8 старых карт, иконки и `src/structures_meta.json`. Запускать после `gen_breeds.py` (он очищает папки items/blocks/textures).
- `npm run validate:mct` — `npx -y @minecraft/creator-tools validate -i packs` (без принятия EULA; корень репозитория не проверяем — там лежат `tools/`, `src/`, `.gitignore`, которые валидатор считает лишними файлами).
- `npm run test:bds` — `tools/bds_smoke.sh`: настоящий BDS 1.26.x с пакетами, проверка content log на ошибки скриптов. **Требует твоего согласия с Minecraft EULA.**
- `ui-check.yml` — CI: сборка, creator-tools validate, `check:ui`, `test:ui`, артефакты. `bds.yml` — только ручной запуск (`accept_eula = true`).
- `python3 tools/wav_to_ogg.py <файл|папка> -o packs/resource_pack/sounds/horse_aq` — WAV → OGG Vorbis без ffmpeg (нужен `pip install soundfile numpy`).
- `python3 tools/gen_image_ai.py "prompt" --out out/ai/x.png [--pixel 64]` — черновик картинки из Pollinations (без ключа).
- `earshot make "a horse neighs" -o out/neigh.wav` — звук по описанию (есть `horse/neigh`, `horse/trot`); затем `wav_to_ogg.py`.

## Правила работы
1. Все UUID в манифестах уникальны; новые UUID генерировать `python3 -c "import uuid; print(uuid.uuid4())"`.
2. Менять версию мода в обоих `manifest.json` (`header.version`), иначе Minecraft не увидит обновление пакета.
2а. Имена файлов `features/<name>.json` и `feature_rules/<name>_rule.json` должны совпадать с частью identifier после `hs:` (иначе BDS пишет `[FeatureRegistry] ... does not match filename`). `tools/gen_structures.py` уже делает это правильно; после правок построек запускай `python3 tools/gen_structures.py` после `python3 tools/gen_breeds.py`.
3. Идентификаторы: `hs:<name>` (namespace `hs`, мод «Табуны и Сёдла», `herd_and_saddle`).
4. JSON — без комментариев и Trailing comma. Для проверки запускать `npm run validate`.
5. Не добавлять в пакеты файлы из `docs/reference/`.
6. Звуки — только OGG Vorbis (`.ogg`, mono 44.1 kHz), лицензия CC0/собственная. Генерация: `earshot make`, конвертация: `tools/wav_to_ogg.py` (soundfile, без ffmpeg).
7. Модели — через MCP `blockbench-headless`; результат экспортировать в `packs/resource_pack/models/entity/*.geo.json`.
8. Текстуры лошади: взрослые 128×64 (слева 64×64 масть, справа 64×64 слоты крыльев, рогов, вальтрапа, фонаря и сумок), жеребята 64×64 (ванильная `geometry.horse.baby`). Проверять совпадение UV с `geometry.hs_horse`.
9. Скрипты не используют экспериментальные API без явного разрешения.
10. Перед финалом: `npm run ci` (typecheck → build → validate → pack).
11. Модели в облаке не рендерятся (`bbmodel_render` требует Vulkan). Для превью — `bbmodel_web_url`, Bedrock3DLab (браузер) или minecraft-entity-viewer на ПК с Edge; финальная проверка анимаций — только в игре/BDS.
12. ИИ-картинки — только черновик-референс, в пакет идут после ручной пиксель-чистки.

## Чек-лист «новая порода/масть»
1. Текстура в `packs/resource_pack/textures/entity/horse/`.
2. Строка в `packs/resource_pack/texts/en_US.lang` (и `ru_RU.lang`).
3. Запись в клиентской сущности / render controller, если нужен новый вариант.
4. Скрипт: выбор/наследование масти в `src/`.
5. `npm run ci` и проверка в игре.
