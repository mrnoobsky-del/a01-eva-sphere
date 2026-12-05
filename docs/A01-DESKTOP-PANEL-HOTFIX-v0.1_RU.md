# A-01 v4.11.9 — desktop docked contextual panel

**Дата:** 5 декабря 2026  
**Статус:** desktop hotfix опубликован на основной Wix-версии A-01; read-back исходника подтверждён.  
**Live:** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/  
**Reference layout:** https://vibeshorts.ru/evasphere/  
**Repository:** https://github.com/mrnoobsky-del/a01-eva-sphere

## Что исправлено

Предыдущие CSS-слои повторно назначали `#contextDrawer.side` позиционирование `fixed`. Из-за этого панель появлялась как плавающее окно поверх сцены, хотя в workspace уже существовали правила grid-компоновки.

Финальный desktop override возвращает эталонную модель VibeShorts:

- при закрытой панели workspace имеет одну центральную колонку;
- при открытии справа выделяется отдельная колонка шириной `clamp(300px, 28vw, 370px)`;
- центральная область и 3D-сцена сужаются, а не перекрываются;
- правая панель становится элементом grid, а не fixed overlay;
- закрытое состояние не перехватывает клики и не оставляет пустую колонку;
- заголовок панели остаётся sticky, карточки расположены вертикально и прокручиваются внутри панели.

## Mobile

Мобильная нижняя шторка не переписывалась: новый CSS ограничен `@media (min-width:781px)`. Существующие mobile sheet, safe-area и внутренний scroll остаются ответственностью мобильных правил.

## Сохранённые возможности

При публикации правился только live `index.html` v4.11.8 с добавлением финального CSS-слоя и обновлением версии до v4.11.9. Сохранены:

- сценарий Eva Welcome;
- EVA POTATO CREAM и встроенная 3D-модель стаканчика;
- глаз Евы в приветствии и чате;
- текущая сцена Three.js и её геометрия;
- мобильная адаптация.

## Проверка публикации

Wix patch/read-back подтвердил:

- версия страницы: v4.11.9;
- новый CSS-маркер `a01-v4119-desktop-docked-context-panel-hotfix) находится после прежних desktop overlay rules;
- grid-колонка присутствует;
- панель позиционируется относительно workspace;
- mobile sheet rules присутствуют;
- welcome, cup, eye и context drawer markup сохранены.

Это проверка сохранённого HTML/CSS и статических маркеров, а не заявление о завершённой визуальной приёмке в браузере. Нужна отдельная проверка desktop-ширин и GPU/WebGL на реальном устройстве.

## Файлы

- [Desktop CSS override](../digital-twin/a01-v4119-desktop-docked-context-panel.css)
- [Changelog](../digital-twin/CHANGELOG_v4119.md)
