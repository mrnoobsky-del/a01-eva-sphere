# EVA FACE 0.9.1 — AvatarZ runtime bridge

## Реализация

Предыдущий bridge ожидал несуществующий в upstream метод `setExternalMotionFrame()`. После чтения исходников найден более точный extension point:

- `TalkingHead.renderer`;
- `GlbRenderer.life` и `SplatRenderer.life`;
- `Life.frame()` вызывается до записи каналов в модель;
- `Life.neckPose()` возвращает позу для головы/шеи.

Новый bridge оборачивает эти два метода на время соединения. Сначала выполняется исходная логика AvatarZ, затем поверх неё применяются только каналы, перечисленные в EVA FACE `validChannels`. Каналы, которых нет у Евы, остаются под управлением AvatarZ.

Поддержаны: лицо, направление взгляда, поворот головы, состояние и эмоция. Отключение подписки восстанавливает исходные методы.

## Подключение

```js
const connection = window.EvaAvatarZBridge.connect({
  source: window.EvaFaceMotion,
  target: avatarzTalkingHead,
  channelMix: 1
});

// При закрытии или смене renderer:
connection.disconnect();
```

## Ограничения

Это экспериментальная интеграция с конкретными GLB/Splat реализациями. Поле `life` доступно в этих классах исходного кода, но не гарантировано общим интерфейсом AvatarZ. Bridge проверяет форму объекта при запуске и прекращает работу с понятной ошибкой, если upstream изменится.

Нельзя одновременно запускать независимый audio-to-face extractor AvatarZ и считать EVA Motion Engine единственным источником губ. В host-интеграции нужно оставить один источник артикуляции.

## Проверка

Mock-тест проверяет overlay каналов, сохранение неподанных каналов, gaze, head pose, state/emotion и корректное отключение. Это не заменяет визуальный тест с настоящей моделью GLB/Splat.
