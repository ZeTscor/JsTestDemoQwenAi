# Инструкция по публикации проекта на GitHub

## Шаги для публикации проекта:

1. Создайте новый репозиторий на GitHub:
   - Перейдите на https://github.com
   - Нажмите "New" для создания нового репозитория
   - Введите название, например "playwright-automationexercise-tests"
   - Добавьте описание
   - Выберите видимость (Public/Private)
   - Не инициализируйте с README, .gitignore или лицензией
   - Нажмите "Create repository"

2. Подключите локальный репозиторий к удаленному:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

3. Отправьте код на GitHub:
   ```bash
   git push -u origin master
   ```

## Альтернативный способ (если у вас уже есть репозиторий):

Если вы уже создали репозиторий на GitHub, просто выполните:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## После публикации:

Ваш проект будет доступен по адресу:
https://github.com/YOUR_USERNAME/YOUR_REPO_NAME

В репозитории будут включены:
- Все тесты в папке `tests/`
- Page Object классы в папке `pages/`
- Конфигурационный файл Playwright
- Файл package.json с зависимостями
- Документация по проекту