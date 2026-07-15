# Как загрузить проект в GitHub

Этот архив уже подготовлен как корень репозитория.

## Рекомендуемый способ — GitHub Desktop

1. Распакуйте архив.
2. Откройте GitHub Desktop.
3. Выберите **File → Add local repository**.
4. Укажите распакованную папку `academy-shop-ai-product-prototype`.
5. Если GitHub Desktop предложит создать Git-репозиторий, нажмите **Create a repository**.
6. В поле имени оставьте `academy-shop-ai-product-prototype`.
7. Выполните первый коммит с сообщением:

   `Initial release: Academy Shop AI Product Prototype v6`

8. Нажмите **Publish repository** или **Push origin**.
9. Проверьте, что репозиторий публичный, если он используется в портфолио.

## Если пустой репозиторий уже создан на GitHub

1. В GitHub Desktop выберите **File → Clone repository** и клонируйте пустой репозиторий.
2. Скопируйте содержимое этой папки в папку клонированного репозитория.
3. В GitHub Desktop выполните **Commit to main**.
4. Нажмите **Push origin**.

## Важно

- Не загружайте ZIP как единственный файл: GitHub не распакует его в структуру проекта.
- Загружайте распакованное содержимое папки.
- Не создавайте дополнительную вложенность вида `academy-shop-ai-product-prototype/academy-shop-ai-product-prototype/...`.
- Файл `figma-plugin/ui.html` весит около 35 МБ. Через GitHub Desktop он загружается, но браузерная форма GitHub его не примет.
- Для GitHub Pages файл `index.html` уже находится в корне проекта.

## Публикация сайта через GitHub Pages

После загрузки откройте в репозитории:

**Settings → Pages → Deploy from a branch → main → /(root) → Save**

Ожидаемый адрес:

`https://ВАШ-ЛОГИН.github.io/academy-shop-ai-product-prototype/`
