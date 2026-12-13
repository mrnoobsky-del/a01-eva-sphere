# EVA FACE 0.9.1 — изменения

- Вместо несуществующего upstream API `setExternalMotionFrame()` создан runtime bridge для конкретных AvatarZ GLB/Splat renderer.
- Bridge оборачивает `life.frame()` и `life.neckPose()` на время соединения.
- Передаются только каналы из `validChannels`; остальные сохраняют поведение AvatarZ.
- Добавлены gaze, head pose, state и emotion.
- Добавлен mock-тест overlay, gaze, head pose и отключения.
- Реальный визуальный тест и мобильная проверка пока не выполнены.
