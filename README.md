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

## Публикация: приватный GitHub + Cloudflare Pages + Access

GitHub Pages на Free-аккаунте не работает с приватным репозиторием, а пароля у Pages нет.
Поэтому используем связку, которая закрывает и код, и сам сайт бесплатно:

- репозиторий на GitHub — **Private**;
- хостинг — **Cloudflare Pages** (подключается к приватному репо);
- доступ к сайту — **Cloudflare Access** (вход по e-mail и одноразовому коду).

Собственный домен для этого не обязателен: Access можно включить даже для `*.pages.dev`
(Cloudflare Pages → Settings → Enable access policy).

### 1. Приватный репозиторий на GitHub

Создайте пустой репозиторий, например `wb-design-landing`, **Private**, без README.
Затем из папки `landing`:

```bash
git init
git add .
git commit -m "Landing: защита дизайна на Wildberries"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

### 2. Cloudflare Pages

1. Зайдите в Cloudflare Dashboard → `Workers & Pages` → `Create` → `Pages` → `Connect to Git`.
2. Авторизуйте GitHub и выберите приватный репозиторий `wb-design-landing`.
3. Настройки сборки:
   - Framework preset: `None`
   - Build command: пусто
   - Build output directory: `/`
4. `Save and Deploy`. После деплоя будет адрес вида `https://<project>.pages.dev`.

### 3. Закрыть сайт через Cloudflare Access

1. Откройте проект в Pages → `Settings` → `General` → `Enable access policy`.
   Cloudflare создаст Access-приложение для превью и вашего `*.pages.dev`.
2. Перейдите в `Zero Trust` → `Access` → `Applications` → выберите приложение проекта → `Configure`.
3. В `Public hostname` удалите wildcard `*` из поддомена и сохраните — так закрывается сам `*.pages.dev`.
4. В политике доступа (`Policies`) выберите `Allow` и укажите e-mail тех, кому можно открывать сайт.
5. В настройках входа включите `One-time PIN` — код будет приходить на e-mail.

Проверка: откройте сайт в приватном окне — должна появиться страница входа Cloudflare,
без кода доступа контент не откроется.

> Если позже добавите свой домен: Pages → `Custom domains`, затем создайте отдельное
> Access-приложение для этого домена. Превью-деплои (`*.<project>.pages.dev`) при необходимости
> снова закройте через `Settings → Enable access policy`.

### Стоимость

- GitHub Private — бесплатно.
- Cloudflare Pages — бесплатно.
- Cloudflare Access (Zero Trust Free) — бесплатно до 50 пользователей.

> Не коммитьте в репозиторий секреты, куки, токены и реальные персональные данные продавцов.
> Для кейсов используйте только обезличенные формулировки и агрегированные цифры.

## Локальный просмотр

Просто откройте `index.html` в браузере. Либо поднимите локальный сервер:

```bash
python -m http.server 8080
```

и откройте `http://localhost:8080`.
