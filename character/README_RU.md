# EVA Character Lab — v0.1

Первая браузерная 3D-сборка постоянного персонажа Евы по character sheet от 14.12.2026.

- Preview: [EVA Character Lab](../digital-twin/eva-face/eva-character-preview.html)
- Generator: [build_eva_character.py](../tools/build_eva_character.py)
- Implementation record: [EVA CHARACTER BLOCKOUT v0.1](../docs/EVA-CHARACTER-BLOCKOUT-v0.1_RU.md)
- Character ID: `eva-character-main`.
- Status: `blockout_not_rigged`. This is not yet a production-quality anime model, humanoid rig, VRM, facial blendshape set or production animation system.

The local v0.1 package contains the GLB blockout, Python/trimesh generator, manifest and standalone preview. The shared A-01 runtime adapter is now available at `platform/src/character-runtime.js` and documented in `platform/docs/EVA_CHARACTER_RUNTIME_RU.md`. The next asset stage is one quality mesh + humanoid skeleton + facial rig + reusable clips, all on this same character. Emotions must not create new models.


## Интерактивная студия A-01 v0.1

Отдельная смотровая сборка по тому же референс-листу: орбита, десять эмоций, семь поз.

- [Открыть студию](../digital-twin/eva-a01-3d-studio/index.html)
- [Документация](../docs/EVA-A01-3D-CHARACTER-STUDIO-v0.1_RU.md)
- [Референс-лист](../media/eva-a01/reference-sheet.png)
- [Исходники](eva-a01-3d-studio/README_RU.md)

Статус: процедурный прототип Three.js. Не заменяет GLB-блокаут выше.
