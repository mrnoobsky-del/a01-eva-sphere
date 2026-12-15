# EVA A-01 — исходники 3D-студии

Процедурная браузерная студия базового персонажа Евы по референс-листу от 14.12.2026.

- Открыть студию: [digital-twin/eva-a01-3d-studio/index.html](../../digital-twin/eva-a01-3d-studio/index.html)
- Документация: [EVA-A01-3D-CHARACTER-STUDIO-v0.1_RU.md](../../docs/EVA-A01-3D-CHARACTER-STUDIO-v0.1_RU.md)
- Референс-лист: [media/eva-a01/reference-sheet.png](../../media/eva-a01/reference-sheet.png)

Статус: прототип для просмотра. Это не GLB из [Character Lab v0.1](../README_RU.md) и не production-риг.

## Файлы

| Файл | Роль |
|---|---|
| `src/palette.ts` | цвета листа |
| `src/geometry.ts` | волосы, плиссировка, радужка, полоска свитера |
| `src/poses.ts` | позы |
| `src/store.ts` | эмоции, ракурсы, состояние |
| `src/EvaModel.tsx` | фигура |
| `src/Scene.tsx` | свет, циклорама, камера |
| `src/Studio.tsx` | интерфейс |
| `src/standalone.tsx` | точка входа страницы |

Собранные `studio.js` и `studio.css` лежат рядом со страницей студии. Их не правят вручную: после изменения `src/` страницу пересобирают командой из документации.
