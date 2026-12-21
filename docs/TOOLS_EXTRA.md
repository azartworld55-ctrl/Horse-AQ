# Дополнительные инструменты: чем закрываем минусы

Раньше оставались 4 минуса. Здесь — инструменты, которые их закрывают. Все проверены в облаке 2026-12-21.
Проверка репозиториев — через GitHub API, пакетов — через npm/pip.

## Минус 1. «Не могу проверить мод в игре»
**Решение: `bedrock-core/bds-runner`** — запускает настоящий **Bedrock Dedicated Server** (BDS) без экрана и без телефона. Внутри сервера работают **GameTest** — авто-тесты поведения мода (заспавнить лошадь, проверить наследование масти и т.п.).

| Что | Значение |
|---|---|
| Репозиторий | https://github.com/bedrock-core/bds-runner |
| Лицензия | MIT |
| Звёзды / последний коммит | 1 ★ / 2026-12-18 (активен) |
| Пакет | `@bedrock-core/bds-runner` 1.0.1 (npm, MIT) |
| Платформа | Linux x64 (наш облачный VM и GitHub Actions) — подходит |

**Что уже проверено в облаке:**
```bash
npx -y @bedrock-core/bds-runner fetch
# pinned 1.26.0.2 (stable) in bds-runner.json
# downloading ... bedrock-server-1.26.0.2.zip (78 MB)
# sha1 verified against BDS-Versions
# ready at ./.bds/cache/1.26.0.2/linux-x64

npx -y @bedrock-core/bds-runner run --packs packs --all --idle 10 --timeout 70
# Server started.
# ... No tests found for tag 'suite:default'
# ✓ 0 passed, 0 failed (BDS 1.26.0.2)
# JSON: { "bdsVersion": "1.26.0.2", "verdicts": [], "infraError": "the engine found no tests for tag 'suite:default'" }
```
Сервер **реально запустился** с нашими паками. Тестов пока нет — поэтому «no tests found».

**Что нужно, чтобы гонять тесты:**
- В behavior pack добавить модуль `@minecraft/server-gametest` (экспериментальный API — по правилу 9 AGENTS.md нужно ваше разрешение).
- Написать тесты по образцу `microsoft/minecraft-gametests` (241 ★, MIT) и вики https://wiki.bedrock.dev/scripting/game-tests.
- Запуск: `npm run test:game` (добавлено в `package.json`) или `npx -y @bedrock-core/bds-runner run --packs packs --all`.
- Есть ещё `--keep-alive`: сервер остаётся работать, можно зайти с телефона и посмотреть тестовую площадку.
- Инструмент умеет и `optimize` — конвертировать паки в формат нового BDS.

**Альтернатива:** `@bds-test/runner` 0.5.0 (MIT, npm) — тоже качает BDS с сайта Mojang, гоняет GameTest и отдаёт JUnit-отчёт. Не подключён: у нас своя структура `packs/`, а он ждёт `behavior_packs/<PROJECT_NAME>`.

**Важно:** `bds-runner.json` (версия BDS) лежит в корне. Кэш сервера `.bds/` (~270 МБ) добавлен в `.gitignore`.

## Минус 2. «Не вижу модель и анимацию до игры»
**Почему не работает текущий рендер:** `bbmodel_render` из `blockbench-headless` в облаке упал:
```
Couldn't load Vulkan: libvulkan.so.1: cannot open shared object file
render: Dawn did not return a GPU adapter
```
В облаке нет GPU/Vulkan, поэтому рендер модели там недоступен.

**Что подключаем вместо этого:**
1. **`lukeBussnick/minecraft-entity-viewer`** — MIT, 0 ★, последний коммит 2026-08-30. Делает из `.geo.json`/`.bbmodel` + PNG контактный лист (6 проекций + перспектива), маски силуэта, clay-рендер, карту частей, и умеет сравнивать две итерации (`compare-captures`). Требует Microsoft Edge и Node 20+ — то есть **работает дома на Windows**, в облаке Edge нет. Анимации не проверяет (сам пишет, что это работа для игры).
   ```bat
   node scripts\capture.mjs --model "models\horse.geo.json" --texture "packs\resource_pack\textures\entity\horse\horse_aq_bay.png" --out "diagnostics\iter-01" --agent --json
   ```
2. **`Apshut/blockbench-fast-mcp`** — MIT, 0 ★, коммит 2026-12-09. Headless MCP: рендер контактного листа, кадры анимации (`model_render` с `animation` + `time`), `animation_edit` показывает 4 кадра движения. В npm ещё не опубликован — запускать из клона репозитория. Полезен, когда моделей/анимаций станет много.
3. **`ZulfahmiFjr/Bedrock3DLab`** — MIT, 26 ★, коммит 2026-11-30. Онлайн-просмотр `.geo.json` + PNG в браузере телефона: https://zulfahmifjr.github.io/Bedrock3DLab/ — быстрая ручная проверка формы и UV без установки.
4. **Старый добрый `bbmodel_web_url`** из `blockbench-headless` — ссылка на модель в веб-версии Blockbench, открывается с телефона.

**Итог:** форму/UV/силуэт проверяем офлайн (Entity Viewer или Blockbench Web), а **анимации, render controller и Molang — только в игре** (BDS или телефон).

## Минус 3. «Не рисую как художник»
**Решение: Pollinations HTTP** — бесплатно, без ключа, работает из облака (проверено: HTTP 200, JPEG 64×64 и 256×256).
Добавлен скрипт `tools/gen_image_ai.py`:
```bash
python3 tools/gen_image_ai.py "bay horse head, side view, flat pixel art" --out out/ai/bay_head.png
python3 tools/gen_image_ai.py "brown horse coat fur texture, flat colors" --out out/ai/coat.png --width 64 --height 64 --pixel 64 --seed 42
```
Результат — **черновик-референс**: дальше чистим пиксель-арт MCP (`pixelate_image`, `remap_palette`) или `proper-pixel-art` (`ppa`), или перекрашиваем ванильную UV-маску в `tools/gen_textures.py`.
Ограничение бесплатного маршрута: ~1 картинка в 45 секунд на IP.
Альтернативы: AI-Horde (1780 ★, AGPL-3.0), `uncagedspirit/pixel-art-mcp` (MIT, 0 ★, текст → пиксель-арт через Pollinations), `DonAyers/pixegen`.
MCP `imagegen` остаётся в `.agents/mcp.json` как необязательный (в облаке не ответил).

## Минус 4. «Нет ffmpeg и нет звуков лошади»
**Решение 1: `Leonxlnx/earshot`** — звуки по описанию словами, без нейросети и без ffmpeg (WAV пишется сам).
| Что | Значение |
|---|---|
| Репозиторий | https://github.com/Leonxlnx/earshot |
| Лицензия | MIT |
| Звёзды / последний коммит | 7604 ★ / 2026-12-19 (активен) |
| Установка | `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"` (ставится из GitHub; имя `earshot` в PyPI занято другим проектом) |
| Размер | ~350 МБ (numpy, scipy, soundfile, numba), только CPU |

**Проверено в облаке:**
```bash
earshot sounds | grep horse
# horse/neigh   2.00 s  a horse neighing, a whinny
# horse/trot    2.42 s  horse hooves trotting on hard ground

earshot make "a horse neighs" -o out/neigh.wav
# neigh.wav: horse/neigh (1.65 s, peak at 1.02 s, -14 LUFS, clean) [horse, neighs]
```
Есть MCP-сервер `earshot mcp` — добавлен в `.agents/mcp.json` как `earshot` (нужен `pip install "earshot[mcp] ..."`).
Звуки — собственные сгенерированные, лицензия earshot MIT/CC0-совместимая.

**Решение 2: `soundfile`** — конвертация WAV → OGG Vorbis **без ffmpeg**. Добавлен скрипт `tools/wav_to_ogg.py` (mono 44.1 kHz — по правилу 6 AGENTS.md).
```bash
pip install soundfile numpy
python3 tools/wav_to_ogg.py out/neigh.wav -o packs/resource_pack/sounds/horse_aq
# ogg: packs/resource_pack/sounds/horse_aq/neigh.ogg
```
**Проверено:** `neigh.wav` (475 КБ, 48 кГц, stereo) → `neigh.ogg` (26 КБ, 44.1 кГц, mono), чтение обратно работает.

**Альтернативы:** `Tuntii/make-sfx` (`make-sfx-mcp`, npm, MIT), `PrayerT/retro-sfx-gen` (чистый Python, MIT), `Leonxlnx/earshot` уже включает банк из 252 звуков; `romainsimon/uisfx` (CC0) — готовые звуки. `tools/convert_sounds.sh` с ffmpeg остаётся для GitHub Actions.

## Что добавлено в репозиторий
| Файл | Что делает |
|---|---|
| `tools/wav_to_ogg.py` | WAV/FLAC → OGG Vorbis (mono 44.1 кГц) через soundfile, без ffmpeg |
| `tools/gen_image_ai.py` | Черновик картинки из Pollinations (без ключа), опционально пиксель-арт N×N |
| `bds-runner.json` | Версия BDS для headless-тестов (1.26.0.2 stable) |
| `.agents/mcp.json` | + MCP-сервер `earshot` |
| `package.json` | Скрипты `test:game`, `sounds:ogg`, `image:ai` |
| `.gitignore` | + `.bds/`, `diagnostics/` |
| `AGENTS.md`, `SKILL.md`, `docs/USAGE.md` | Ссылки и команды |
