---
name: horse-aq-bedrock
description: Сборка, валидация и генерация ассетов для мода Horse-AQ (Minecraft Bedrock 26.x, Script API 2.x) без ПК.
---

# Навык: Horse-AQ (Bedrock)

## Когда использовать
Любая задача по моду Horse-AQ: механики, породы, генетика, UI, текстуры/масти, 3D-модели, анимации, иконки, звуки.

## Инструменты
- **blockbench-headless** (MCP, `models/`): создать/править `.bbmodel`, рендер PNG, экспорт `.geo.json` и `.animation.json`.
- **pixel-art** (MCP): `pixelate_image`, `extract_palette`, `remap_palette` — привести картинку к 16×16 / 64×64, ограничить палитру.
- **imagegen** (MCP): черновики изображений (Pollinations Flux, без ключа).
- **Pillow-скрипты** (`tools/gen_textures.py`): перекраска UV-масок ванильной лошади, процедурные иконки.
- **earshot** (CLI/MCP): звуки по описанию, без ffmpeg (`horse/neigh`, `horse/trot`).
- **soundfile** (`tools/wav_to_ogg.py`): WAV → OGG Vorbis mono 44.1 kHz без ffmpeg.
- **Pollinations** (`tools/gen_image_ai.py`): черновики картинок без ключа.
- **bds-runner** (`npm run test:game`): headless GameTest в настоящем Bedrock Dedicated Server.
- **Превью моделей**: `bbmodel_web_url` (телефон), Bedrock3DLab (браузер), minecraft-entity-viewer (ПК с Edge). `bbmodel_render` в облаке не работает (нет Vulkan).
- **ffmpeg** (`tools/convert_sounds.sh`): конвертация звуков в `.ogg` (в CI).

## Порядок действий
1. Прочитать `AGENTS.md` и `docs/reference/` для нужного формата.
2. Изменить/добавить файлы в `packs/` и `src/`.
3. `npm run typecheck && npm run build && npm run validate`.
4. Для моделей: MCP-инструмент → превью (`bbmodel_web_url` / Bedrock3DLab / Entity Viewer) → экспорт в `packs/resource_pack/models/entity/`; анимации проверять в игре или через `npm run test:game`.
5. `npm run pack` → `dist/HorseAQ-<version>.mcaddon`.

## Ограничения
- Только Bedrock. Никаких Java-модов и Java-ассетов.
- Не копировать ванильные ассеты в пакет.
- Ассеты: только CC0 или собственные.
