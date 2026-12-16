# EVA STUDIO — портрет, мобильный чат и язык интерфейса

**Дата:** 16.12.2026  
**Ветка:** `eva-character-tech-stack`  
**Статус:** реализация в экспериментальной ветке; требуется browser acceptance с настоящей VRM-моделью.

## Цель

Сделать общение с Евой удобным на телефоне и показывать персонажа в портретном кадре, не демонстрируя полную T-позу.

## Портретная камера

- При загрузке VRM камера выбирает портретный план автоматически.
- Если в humanoid rig доступна кость `head`, точка кадрирования рассчитывается по её мировой позиции.
- Камера использует короткую дистанцию и уменьшенный угол обзора; центр кадра смещён к голове и плечам.
- Существующие пресеты фронтального, трёхчетвертного и бокового ракурса сохраняются.
- Это кадрирование интерфейса, а не исправление рига: если у модели руки остаются поднятыми, сама T-поза в asset не меняется.

## Мобильный чат

При ширине экрана до 820 px включается режим conversation-first:

- верхняя полоса и компактная 3D-сцена остаются сверху;
- боковая навигация и панель редактора скрываются;
- история сообщений занимает основную высоту экрана и прокручивается независимо;
- поле ввода, микрофон и отправка остаются в нижней части чата;
- размер текста сообщения увеличен для сенсорного экрана.

На десктопе сохраняется трёхколоночная студия: навигация, сцена/редактор и чат.

## Автоопределение языка

Клиент определяет вероятный язык по Unicode-диапазонам и частотным словам для распространённых латинских языков. Если сигнал недостаточен, используется язык браузера.

- Исходный текст отправляется Worker без перевода.
- В запрос добавляется необязательное поле `language` с ISO-кодом языка.
- Синтез речи выбирает соответствующую локаль и доступный системный голос.
- Web Speech Recognition требует заданную локаль и не гарантирует универсальное автоопределение на стороне браузера: используется последний определённый язык или язык браузера.
- Качество определения для коротких фраз и близких языков ограничено; это лёгкая клиентская эвристика, не полноценная языковая модель.

## Ограничения и проверка

1. Проверить реальную Eva.vrm в браузере на desktop и телефоне.
2. Убедиться, что head bone возвращает корректную мировую позицию; если нет — используется безопасный fallback.
3. Проверить, принимает ли Cloudflare Worker необязательное поле `language`; текущий контракт Worker гарантирует `userId` и `message`, поэтому само поле не считается гарантированно обработанным сервером.
4. Проверить доступность голосов для каждого языка в целевом браузере.
5. Подтвердить, что в узком кадре не видны локти/кисти; если видны, дополнительно сузить горизонтальный FOV либо исправить pose в мастер-модели.

## Технические файлы

- `platform/eva-studio.html`
- `platform/demo/eva-studio.js`
- `platform/demo/eva-studio.css`

## Статус качества

Код подготовлен в экспериментальной ветке. До ручного теста не заявлять, что кадрирование, мобильная компоновка и голосовое распознавание прошли production-приёмку.


## Production build and Wix deployment · 16 December 2026

- Added isolated Vite configuration `platform/vite.eva.config.js`; command: `npm run build:eva`.
- GitHub Actions now builds the standalone entry `eva-studio.html` and stores the deployable `dist-eva/` bundle as artifact `eva-studio-wix`.
- The standalone build excludes the site's existing root `index.html`, so deploying it does not overwrite the EVA FACE home page.
- Wix deployment target: `https://headless-fcnsqtbwzsv-storypad9-1409.wix-site-host.com/eva-studio.html`.
- Existing Wix file `/eva-master.glb` is now fetched automatically when IndexedDB has no saved character. The response bytes are wrapped as a VRM-named File for the existing VRM runtime; local saved character remains the first choice.
- Uploads update only the standalone page and its bundled assets; unrelated Wix files are preserved.
- CI run #146 completed its syntax, tests, main build, isolated Studio build, URL-wiring check and artifact upload successfully.
- Wix upload succeeded. The URL and static files are published. Actual in-browser model decode/render and physical mobile acceptance remain unverified; verify network fetch of `/eva-master.glb`, VRM plugin parsing, portrait crop, touch scrolling and chat keyboard behavior before production sign-off.

- Follow-up public-fetch check: `/eva-studio.html` is reachable and returns the expected page metadata. A direct external fetch of `/eva-master.glb` returned `target_unreachable`; therefore the browser's automatic model fetch is wired but the public asset delivery is not yet verified. Do not mark automatic character loading as accepted until a browser confirms HTTP success and successful VRM parsing.
