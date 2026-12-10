# A-01 — UI Shell и единая система панелей

**ID:** A01-DT-UI-001 · **Ревизия:** 0.1 · **Статус:** спецификация до реализации

## 1. Принцип
3D-сцена и интерфейс — разные слои. Панели не принадлежат Three.js-сценам; сцены не создают и не удаляют UI. UI получает события от Interaction/Scene Manager и отображает их через единый state store.

## 2. Состав
Top navigation; context panel; portal prompt; transition overlay; object inspector; system layers; notifications; help/controls.

## 3. Desktop
Контекстная панель справа, ориентир до 400 px. Закрытая панель исключена из layout и hit-testing — пустая колонка не остаётся. Открытая панель использует отдельную область, canvas адаптируется к фактической рабочей ширине. Контент прокручивается внутри панели.

## 4. Mobile
Нижний sheet на всю ширину с safe-area и состояниями closed / peek / expanded. Внутренняя прокрутка отделена от жеста перетаскивания. Сцена и нужная дверь остаются видимыми. Кнопки не зависят от hover.

## 5. State contract
Единый store: activeSceneId, selectedObjectId, hoveredObjectId, contextPanelState, portalPromptId, transitionState, activeSystemLayers, cameraMode, theme, locale, focusReturnTarget. Панели не создают конкурирующие флаги.

## 6. Правила
Открытие карточки сохраняет камеру; закрытие восстанавливает камеру и фокус. Escape закрывает верхний активный слой. Scrim действует только на разрешённый слой. Переход сцены очищает устаревшую карточку и portal prompt. Во время перехода повторные команды блокируются. ARIA и реальная интерактивность DOM синхронизированы. Reduced motion поддерживается.

## 7. Acceptance
- [ ] Desktop: закрытая панель не резервирует колонку.
- [ ] Desktop: открытая панель не ломает пропорции canvas.
- [ ] Mobile: sheet соблюдает safe-area и внутреннюю прокрутку.
- [ ] Escape закрывает только верхний слой.
- [ ] Фокус возвращается к источнику открытия.
- [ ] Скрытые элементы недоступны Tab/screen reader.
- [ ] Смена сцены очищает устаревшие карточки и подсказки.
- [ ] Resize синхронно обновляет панель и renderer.
- [ ] Reduced motion и touch/keyboard проверены.
