# Academy Shop — Full Site Prototype Builder v6

Локальный офлайн-плагин для Figma Design. Он создаёт пять страниц:

- `00 Foundations` — токены и типографика;
- `01 UI Kit` — кнопки, карточки, поля, фильтры, навигация и feedback-state;
- `02 Prototype` — 166 desktop-состояний и 3 453 кликабельных перехода;
- `03 Product Story` — Product Manager case study, User Journey, гипотезы, KPI framework и roadmap.
- `04 User Journey & Roadmap` — CJM и шестишаговый Product Roadmap.

## Запуск

1. Распакуйте весь архив проекта.
2. Откройте подготовленный файл [Academy Shop — AI Product Prototype](https://www.figma.com/design/8xKoi7aSgeEo21Nm7lpgMM) в Figma Desktop.
3. В Figma Desktop откройте: `Plugins → Development → Import plugin from manifest…`.
4. Выберите файл `figma-plugin/manifest.json`.
5. Запустите `Academy Shop — Full Site Prototype Builder v6`.
6. Оставьте `Показать зоны клика` выключенным для чистого прототипа и нажмите `Собрать прототип`.
7. Дождитесь сообщения `проверено 3453/3453 переходов`.
8. Плагин выделит `01 / Главная`; запустите `Present`, не меняя выделение.

Плагин не обращается к сети. SVG помещается в отдельный top-level Screen Frame, а кликабельные прямоугольники создаются поверх `ARTWORK`. До сборки карта проверяется на неизвестные экраны и недопустимую self-navigation. После сборки плагин пересчитывает reactions и завершает работу только при совпадении с картой переходов. При повторном запуске он удаляет только собственные верхнеуровневые слои.

Если Figma попросит зарегистрированный ID для публикации, создайте новый development plugin в Figma и замените только значение `id` в `manifest.json` на выданное Figma. Для локального запуска остальной код менять не нужно.
