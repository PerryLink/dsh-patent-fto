<div align="center">

# dsh-patent-fto

**Офлайн-плагин BYOD для предварительного анализа патентов и FTO в DSH: барьер конфиденциальности ст. 19, маршрутизация 3 типов патентов КНР, матрица технических признаков и цитирования X/Y**

> Совместим с Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · **Русский**

</div>

## Основные возможности

- **Барьер конфиденциальности ст. 19**: `patent_fto_preflight_check` блокирует неразрешённые внешние запросы по незаявленным изобретениям и переводит работу в `offline-byod`.
- **Офлайн-анализ пакетов BYOD**: `patent_fto_analyze_byod` обрабатывает локальные CSV/JSON-выгрузки PatSnap, IncoPat и Espacenet без отправки описания за пределы ПК.
- **Маршрутизация и матрица признаков**: Формирует предварительную матрицу буквального/эквивалентного совпадения и подсказки по ссылкам эксперта X/Y.
- **Опциональный защищённый подпуть EPO OPS**: `dsh-patent-fto/epo-ops` применяет `ART19_CONFIDENTIALITY_BLOCK`, лимит `3.5 ГБ/нед` и санитизированный CQL.

## Быстрый старт

Установите плагин в ваш профиль DSH:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

В сессии DSH сначала вызовите `patent_fto_preflight_check`, затем передайте `technicalFeatures` и локальные CSV/JSON-данные в `patent_fto_analyze_byod`.

## Список инструментов

| Инструмент | Граница | Описание |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | Локальное только чтение | Проверяет статус проверки конфиденциальности и определяет режим `offline-byod` / `external-ops` |
| `patent_fto_analyze_byod` | Локальное только чтение | Разбирает локальные патентные JSON/CSV и строит предварительную матрицу признаков и ссылки X/Y |

## Конфигурация

Базовый режим BYOD не требует настройки (`config: {}` в `cordis.patch.yml`), API-ключей и сетевых запросов. Подробные параметры и заголовки CSV описаны в [docs/configuration.md](docs/configuration.md).

## Безопасность и изоляция

- **По умолчанию `network:none` и `credentials:none`**: Основной BYOD-анализ выполняется полностью офлайн.
- **Обязательный контроль ст. 19**: Проверка применяется как в preflight, так и в опциональном адаптере `epo-ops`.
- **Не является юридическим заключением**: Результаты служат только для предварительной внутренней оценки и **не заменяют официальное юридическое заключение FTO**.

## Документация и лицензия

- Справочник параметров и CSV: [docs/configuration.md](docs/configuration.md)
- Описания для каталога: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Сценарий скриншотов: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Лицензия: [LICENSE](LICENSE)
