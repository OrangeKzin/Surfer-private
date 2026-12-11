# Лендинг "Поиск Воров"

Одностраничный статический сайт для продвижения механизма поиска нарушителей и защиты дизайна на Wildberries. Современный дизайн с улучшенными визуальными эффектами.

## Особенности

- **Современный дизайн**: улучшенные шрифты (Inter и Roboto), насыщенная цветовая палитра, градиенты и тени
- **Адаптивность**: отлично выглядит на всех устройствах
- **Анимации**: плавные появления элементов и счётчики
- **Микро-взаимодействия**: ховер-эффекты на кнопках и карточках
- **Чистый код**: без сборки и зависимостей — только HTML/CSS/JS

## Файлы

- `index.html` — разметка и тексты
- `style.css` — стили и адаптив
- `script.js` — мобильное меню, анимации появления и счётчики
- `.nojekyll` — для GitHub Pages (на Cloudflare Pages не нужен, но не мешает)
- `wrangler.jsonc` — конфигурация Cloudflare Workers

## Настройка

### Шрифты

В файле `style.css` добавлены современные шрифты:
- **Inter** — для основного текста
- **Roboto** — для заголовков и брендинга (компактный, вмещает длинные названия)

### Цветовая палитра

- **Золотой**: `#f0c95a`, `#d9a92c`, `#9a6b0a`, `#6f4c05` — основной акцент
- **Тёмный**: `#1b1610`, `#261f14` — контрастные секции (кейс, подвал)
- **Кремовый**: `#faf6ee`, `#f3ead9`, `#fbf3dd` — фоны секций
- **Серый**: `#7c7364`, `#e8dfcc` — текст и разделители

Секции чередуются по фону: кремовый герой, тёмная полоса цифр, белая проблема,
тёмный кейс, кремовые документы, золотистое авторство, белые юристы и золотой блок контактов.
Разметка изображений — `figure.media-frame` + `img.media-img`; файлы лежат в `IMG/`
(сейчас — сгенерированные заглушки, заменяются реальными скриншотами с теми же именами).

### Анимации

- **Появление элементов**: анимация появления при скролле с использованием IntersectionObserver
- **Счётчики**: анимированный подсчёт чисел с эффектом easing
- **Пульсация**: "Мониторинг продолжается" с пульсирующей точкой
- **Ховер-эффекты**: плавные переходы и подъём элементов

### Микро-взаимодействия

- Кнопки поднимаются при наведении
- Карточки плавно меняют тень
- Навигация адаптивная для мобильных устройств
- Hover-эффекты на всех интерактивных элементах

## Перед публикацией

1. Контакты уже проставлены: `poiskvorov@gmail.com`, `+7 913 961-32-20`, `+7 950 783-81-03`
   (CTA-блок `#contact` и подвал). Telegram-канал пока не подключён.

2. Проверьте цифры в блоках `hero`, `stats-strip`, `results` (атрибуты `data-count` и текст).
   Сейчас данные взяты из проекта на 24.11.2026 и обезличены.

3. При необходимости поправьте юридическую оговорку в подвале.

## Публикация: приватный GitHub + Cloudflare Workers + Access

GitHub Pages на Free-аккаунте не работает с приватным репозиторием, а пароля у Pages нет.
Поэтому используем связку, которая закрывает и код, и сам сайт бесплатно:

- репозиторий на GitHub — **Private**
- хостинг — **Cloudflare Workers** (Workers Builds подключается к приватному репо)
- доступ к сайту — **Cloudflare Access** (вход по e-mail и одноразовому коду)

Домен не обязателен: Access теперь можно включить прямо для Worker и его `*.workers.dev`.

### 1. Приватный репозиторий на GitHub

Создайте пустой репозиторий, например `Search-Thieves-private`, **Private**, без README.
Затем из папки `landing`:

```bash
git init
git add .
git commit -m "Landing: поиск нарушителей на Wildberries"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

### 2. Cloudflare Workers

1. Cloudflare Dashboard → `Workers & Pages` → `Create` → `Connect to Git`.
2. Авторизуйте GitHub и выберите приватный репозиторий.
3. Cloudflare сам определит статику и выполнит `npx wrangler deploy`.
4. После деплоя будет адрес вида `https://<worker>.<subdomain>.workers.dev`.

В репозитории лежит `wrangler.jsonc`: имя воркера, статические ассеты и
`preview_urls: false`. `.assetsignore` не отдаёт наружу `README.md`, `.gitignore`
и конфиги.

### 2.1. Домен poiskvorov.ru

Домен куплен на reg.ru, поэтому зону нужно перенести в Cloudflare:

1. Cloudflare → `Add a site` → `poiskvorov.ru` (план Free), получить пару NS.
2. reg.ru → домен → `DNS-серверы` → указать NS Cloudflare вместо `ns1/ns2.reg.ru`.
3. Дождаться статуса зоны `Active`.
4. Привязать к воркеру: `Workers & Pages` → `surfer-private` → `Settings` →
   `Domains & Routes` → `Add` → `Custom domain` → `poiskvorov.ru`, затем `www.poiskvorov.ru`.

Альтернатива шагу 4 — прописать в `wrangler.jsonc` и запушить. Рабочий вариант — маршруты зоны
(используют уже существующие проксированные DNS-записи):

```jsonc
"routes": [
  { "pattern": "poiskvorov.ru/*", "zone_name": "poiskvorov.ru" },
  { "pattern": "www.poiskvorov.ru/*", "zone_name": "poiskvorov.ru" }
]
```

До активации зоны эти строки добавлять нельзя — сборка упадёт на `zone not found`.

Вариант с `"custom_domain": true` при импорте зоны не сработает: `Add a site` переносит
старые A-записи reg.ru (парковка) и GitHub Pages, а воркер отказывается привязывать хост
с чужими записями (`code: 100117, Hostname already has externally managed DNS records`).
Тогда сначала нужно удалить эти записи в DNS-панели Cloudflare, либо оставить маршруты.

### 3. Закрыть сайт через Cloudflare Access

1. `Workers & Pages` → выберите воркер → вкладка `Access`.
2. `Protect this Worker behind Access` → выберите `All traffic`
   (закрывает и production, и превью).
3. Политика входа:
   - `Cloudflare account` — только участники твоего аккаунта (проще всего), или
   - `Email domain` / конкретные e-mail — для клиентов и коллег.
4. `Apply Access`.

Альтернативный путь: `Settings` → `Domains & Routes` → у `workers.dev` нажать
`Enable Cloudflare Access`.

Проверка: откройте сайт в приватном окне — должна появиться страница входа Cloudflare,
без кода доступа контент не откроется.

### Стоимость

- GitHub Private — бесплатно.
- Cloudflare Workers — бесплатно в пределах лимитов.
- Cloudflare Access (Zero Trust Free) — бесплатно до 50 пользователей.

> Не коммитьте в репозиторий секреты, куки, токены и реальные персональные данные продавцов.
> Для кейсов используйте только обезличенные формулировки и агрегированные цифры.

## Локальный просмотр

Просто откройте `index.html` в браузере. Либо поднимите локальный сервер:

```bash
python -m http.server 8080
```

и откройте `http://localhost:8080`.

## Технические детали

### CSS переменные

Все цвета и размеры определены в `:root` для легкой настройки:

```css
--gold: #d9a92c;
--gold-bright: #f0c95a;
--gold-deep: #9a6b0a;
--gold-dark: #6f4c05;
--gold-soft: rgba(217, 169, 44, 0.14);
--gold-tint: #fbf3dd;
--cream: #faf6ee;
--cream-deep: #f3ead9;
--dark: #1b1610;
--dark-soft: #261f14;
--line: #e8dfcc;
--muted: #7c7364;
--ink: #231f18;
--ink-soft: #574f42;
--white: #ffffff;
--radius: 16px;
--shadow-sm: 0 4px 18px rgba(35, 31, 24, 0.06);
--shadow-md: 0 18px 46px rgba(35, 31, 24, 0.1);
--shadow-lg: 0 30px 80px rgba(35, 31, 24, 0.16);
--font: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-display: 'Manrope', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

### JavaScript

Скрипт содержит:
- Логику мобильного меню
- Анимацию появления элементов при скролле
- Анимированный подсчёт чисел

Все функции используют `requestAnimationFrame` для плавной анимации.

## Дополнительные ресурсы

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Cloudflare Access Documentation](https://developers.cloudflare.com/cloudflare-one/identity/access/)
