# A-01 v4.11.7 — Main Wix release: panels, Eva Eye and EVA POTATO CREAM

**Дата:** 5 декабря 2026  
**Статус:** опубликовано на основной Wix-версии «Сфера Евы A-01».  
**URL:** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/

## Что изменено

### 1. Контекстная боковая панель

- Desktop: панель открывается поверх интерфейса справа, ширина до 410 px; больше не резервирует колонку и не сжимает 3D-сцену.
- Mobile: нижняя шторка на всю ширину, ограничение по высоте, внутренняя прокрутка и safe-area отступы.
- Закрытое состояние скрыто от взаимодействия и фокуса; переходы отключаются при `prefers-reduced-motion`.
- Исправление добавлено последним слоем стилей, без переписывания существующей 3D-сцены.

### 2. EVA EYES LAB → приветствие основной версии

- В последовательность Eva Welcome встроена геометрия глаза из EVA EYES LAB v0.7: SVG-контур, clipPath, радужка, зрачок, блики и группа движения взгляда.
- Глаз реагирует на положение указателя и выполняет мягкое моргание.
- Отдельная верхняя штора не используется.
- При включённом системном reduced motion автоматическая анимация отключается.
- Тот же глаз встроен в аватар чата Евы: состояния слушает, размышляет, отвечает и предлагает связаны с фокусом ввода, отправкой сообщения и появлением ответа.

### 3. EVA POTATO CREAM

- Устаревшее упоминание «приветственного безалкогольного коктейля» удалено.
- Питьевая вода указана отдельно как бесплатный базовый сервис.
- Добавлено предложение EVA POTATO CREAM — сливочный картофельный суп в порционном стаканчике.
- В шаг знакомства добавлена ссылка на интерактивную 3D-страницу: https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-potato-cream-3d.html
- Продукт обозначен как концепция, а не действующая услуга или утверждённый пищевой продукт.

## Сохранённые границы

- Основной Three.js-движок и геометрия сцены не заменялись.
- Не заявляется подтверждённая производительность 60/120 FPS.
- Desktop browser smoke test at 1920 px: eye visible (340 × 196 px), second-step cup link present; drawer computed as fixed right layer (410 × 889 px), with no reserved empty column and no stage resize.
- Browser test environment returned `THREE.WebGLRenderer: Error creating WebGL context`; this does not identify whether the user's device is affected. Engine was not changed. Verify on a real GPU-enabled browser.
- Mobile viewport emulation did not provide a reliable 390 px test in this session; iOS/Android acceptance remains open.
- Физический объект и услуги Сферы не представлены как уже построенные или действующие.

## Приёмка

- [x] Основная Wix-страница обновлена и опубликована.
- [x] Read-back подтвердил версию 4.11.7.
- [x] Read-back подтвердил desktop overlay и mobile sheet CSS.
- [x] Read-back подтвердил интеграцию глаза и ссылку на 3D-стаканчик.
- [x] Устаревшее упоминание коктейля удалено.
- [x] Desktop smoke test at 1920 px: welcome eye visible, fixed right panel, product CTA present.
- [ ] Chat avatar eye state transitions require a final live chat interaction check.
- [ ] Narrow laptop viewport acceptance.
- [ ] Проверка нижней шторки на iOS/Android.
- [ ] WebGL check on a real GPU-enabled browser; focus, Escape and focus restoration.

## Связанные материалы

- [EVA EYES LAB v0.7](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-eyes-lab.html)
- [EVA POTATO CREAM 3D](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-potato-cream-3d.html)
- [Спецификация панелей и питательного стакана](https://github.com/mrnoobsky-del/a01-eva-sphere/blob/main/docs/A01-PANELS-AND-NUTRIENT-CUP-v0.1_RU.md)
- [Документация EVA VISION](https://github.com/mrnoobsky-del/a01-eva-sphere/blob/main/docs/A01-EVA-VISION-v0.1_RU.md)
