# QuoteBox — Веб-приложение генератор случайных цитат

Минималистичное и адаптивное веб-приложение на чистом **HTML5, CSS3 и Vanilla JavaScript** (без сторонних библиотек) с использованием **DummyJSON Quotes API**.

## Ссылки на проект
- **Живой сайт (GitHub Pages):** [Открыть QuoteBox](https://makinem.github.io/QuoteBox/#)
- **Дизайн-макет (Figma):** [Открыть макет в Figma](https://www.figma.com/design/mU0cLK2f75cBwBLQEzGmCd/Untitled?node-id=0-1&t=9TqaG5kxscQS1z5I-1)
- **Презентация:** [Открыть презентацию (PDF)](https://drive.google.com/file/d/1Ix5DurlIhUp5NSQryHp6WGfixq0Xo90f/view?usp=drive_link)

## Основные возможности
- **Генерация цитат:** случайная цитата с указанием автора через API.
- **Фильтрация по категориям:** мотивация, любовь, жизнь, успех, философия (подбор по ключевым словам).
- **Избранные цитаты (`localStorage`):** сохранение и удаление, список остаётся после перезагрузки.
- **Поиск цитат:** по имени автора или ключевому слову (на английском).
- **Поделиться цитатой:** копирование, Telegram, WhatsApp, X.
- **Цитата дня:** одна цитата, которая меняется каждый день.

## Используемые технологии и API
- **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS Variables), Vanilla JavaScript (`async/await`, `fetch`, `localStorage`)
- **Цитаты:** [DummyJSON Quotes API](https://dummyjson.com/docs/quotes) (без API-ключа)

## Структура проекта
```
quote-generator/
├── index.html    # HTML-разметка страницы
├── style.css     # Дизайн и адаптивная вёрстка
├── script.js     # Логика, запросы к API и localStorage
└── README.md     # Документация проекта
```

## Установка и запуск
1. Клонируйте репозиторий:
   ```bash
   git clone <your-github-repo-url>
   cd quote-generator
   ```
2. Откройте `index.html` в браузере (или запустите через **Live Server** в VS Code).
3. API-ключи и установка зависимостей не требуются. Нужен интернет.
