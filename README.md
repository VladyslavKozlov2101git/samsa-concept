# SAMSA FAMILY BAKERS — Франшиза пекарен

Лендинг франшизы сети пекарен **SAMSA FAMILY BAKERS**. Статический сайт на Vue 3 (CDN), без сборки.

🔗 **Live:** https://vladyslavkozlov2101git.github.io/samsa-concept/

## Стек

- **HTML** + **CSS** (без препроцессоров)
- **Vue 3** — подключён через CDN (`vue.global.prod.js`)
- **Шрифты** — Google Fonts (Playfair Display, Manrope, Caveat)
- Кастомные inline-SVG иконки

## Структура

```
├── index.html        # разметка + Vue-приложение
├── css/
│   └── styles.css    # все стили
├── js/
│   ├── app.js        # логика Vue-приложения
│   └── icons.js      # набор SVG-иконок
├── assets/           # изображения (jpg, webp)
├── brand/            # логотипы, favicon
├── decor/            # декоративные SVG
└── .github/
    └── workflows/
        └── deploy.yml  # автодеплой на GitHub Pages
```

## Локальный запуск

Сборка не нужна — достаточно любого статического сервера:

```bash
# Python
python -m http.server 8000

# либо Node
npx serve
```

Затем открыть http://localhost:8000

## Деплой

Деплой автоматический через **GitHub Actions** при каждом push в `master`.

Один раз в настройках репозитория: **Settings → Pages → Source: GitHub Actions**.
