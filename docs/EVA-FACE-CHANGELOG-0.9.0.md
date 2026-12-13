# EVA FACE 0.9.0 — change log

- Добавлен read-only output API: window.EvaFaceMotion.subscribe(callback) и getFrame().
- Публикуются сглаженные значения лица, gaze, head pose, state и emotion.
- Добавлен guarded bridge для renderer с external-frame extension.
- Документирован пробел публичного AvatarZ API: нет метода внешнего per-frame motion injection.
- Текущий 2D renderer сохранён как fallback.
- AvatarZ не встроен в этот релиз; визуальная QA и мобильные тесты не заявляются.
