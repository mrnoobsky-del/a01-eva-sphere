# AvatarZ adoption decision v0.2

Дата: 13 декабря 2026

AvatarZ остаётся выбранным кандидатом для экспериментального real-time renderer, но не является drop-in заменой EVA FACE.

## Уточнение после чтения исходников
Публичный API upstream не имеет метода передачи внешнего motion frame от стороннего контроллера. Он принимает AudioNode, state, emotion и webcam attention. Renderer API получает VisemeFrame и применяет внутренний Life. Поэтому подключить команды EVA одной строкой нельзя.

Нужен небольшой собственный extension/fork, который принимает внешний кадр, смешивает его с Life и передаёт в Gaussian/GLB renderer.

## Почему AvatarZ остаётся кандидатом
- Разделение extractor / Life / renderer.
- Gaussian splat и GLB с ARKit morph targets.
- Motion recorder и объективные метрики.
- Код MIT; зависимости и модельные assets требуют отдельной проверки.
- Browser-local runtime без обязательного облачного inference.

## Риски
- neural model около 101 MB;
- neural extractor около 500 ms audible delay по README;
- Safari, Firefox и телефоны не проверены upstream;
- sample heads не подходят для production без проверки прав;
- отсутствует публичный external-frame API.

## Архитектурное правило
Eva Motion Engine остаётся главным источником команд и артикуляции. Не запускать второй аудио-анализатор без необходимости. AvatarZ используется как renderer и источник вспомогательной idle-life логики.

## Acceptance gates
1. External frame extension работает без приватных monkey patches.
2. 52 канала нормализуются и сглаживаются без конфликтов с idle life.
3. Взгляд и head pose не конфликтуют с blink/eye life.
4. Модель головы имеет очищенные права.
5. Sync, FPS, память и мобильное поведение измерены.
6. 2D fallback остаётся рабочим.
