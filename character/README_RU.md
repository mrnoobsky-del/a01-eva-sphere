# EVA Character Lab — v0.1

Первая браузерная 3D-сборка постоянного персонажа Евы по character sheet от 14.12.2026.

- Preview: [EVA Character Lab](../digital-twin/eva-face/eva-character-preview.html)
- Generator: [build_eva_character.py](../tools/build_eva_character.py)
- Implementation record: [EVA CHARACTER BLOCKOUT v0.1](../docs/EVA-CHARACTER-BLOCKOUT-v0.1_RU.md)
- Technology integration decision: [EVA Character Technology Stack](./TECHNOLOGY-ADOPTION_RU.md)
- Open-source pipeline: [готовые решения GitHub и порядок внедрения](./OPEN_SOURCE_PIPELINE_RU.md)
- Character ID: `eva-character-main`.
- Status: `blockout_not_rigged`. This is not yet a production-quality anime model, humanoid rig, VRM, facial blendshape set or production animation system.

The local v0.1 package contains the GLB blockout, Python/trimesh generator, manifest and standalone preview. The shared A-01 runtime adapter is available at `platform/src/character-runtime.js` and documented in `platform/docs/EVA_CHARACTER_RUNTIME_RU.md`. The next asset stage is one quality mesh + humanoid skeleton + facial rig + reusable clips, all on this same character. Emotions must not create new models.

The selected first external tool for the current static Tripo GLB is Ekza Studio Auto-Rig. It is used as a separate local tool first; only the validated rigged GLB is brought back into EVA Character Lab and A-01. No upstream editor is copied into production by default.