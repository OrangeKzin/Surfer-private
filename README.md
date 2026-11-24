# Лендинг «Дизайн под защитой»

Одностраничный статический сайт для продвижения механизма поиска нарушителей
и защиты дизайна на Wildberries. Без сборки и зависимостей: чистый HTML/CSS/JS.

## Файлы

- `index.html` — разметка и тексты.
- `style.css` — стили и адаптив.
- `script.js` — мобильное меню, анимации появления и счётчики.
- `.nojekyll` — для GitHub Pages (на Cloudflare Pages не нужен, но не мешает).

## Перед публикацией

1. Замените контакты в `index.html`:
   - `mailto:hello@example.com` → ваш e-mail;
   - `https://t.me/your_channel` → ваш Telegram;
   - удалите строку `<p class="cta-note">…</p>` с напоминанием.
2. Проверьте цифры в блоках `hero`, `stats-strip`, `results` (атрибуты `data-count` и текст).
   Сейчас данные взяты из проекта на 24.11.2026 и обезличены.
3. При необходимости поправьте юридическую оговорку в подвале.

## Публикация: приватный GitHub + Cloudflare Workers + Access

GitHub Pages на Free-аккаунте не работает с приватным репозиторием, а пароля у Pages нет.
Поэтому используем связку, которая закрывает и код, и сам сайт бесплатно:

- репозиторий на GitHub — **Private**;
- хостинг — **Cloudflare Workers** (Workers Builds подключается к приватному репо);
- доступ к сайту — **Cloudflare Access** (вход по e-mail и одноразовому коду).

Домен не обязателен: Access теперь можно включить прямо для Worker и его `*.workers.dev`.

### 1. Приватный репозиторий на GitHub

Создайте пустой репозиторий, например `Surfer-private`, **Private**, без README.
Затем из папки `landing`:

```bash
git init
git add .
git commit -m "Landing: защита дизайна на Wildberries"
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
