# Проект автоматизированного тестирования с Playwright

Этот проект предназначен для автоматизированного тестирования веб-приложений с использованием Playwright и JavaScript с применением паттерна Page Object.

## Начало работы

### Установка зависимостей

```bash
npm install
```

### Запуск тестов

```bash
# Запуск всех тестов в headless режиме
npm test

# Запуск тестов в режиме с графическим интерфейсом
npm run test:headed

# Запуск тестов с интерактивным пользовательским интерфейсом
npm run test:ui

# Запуск тестов в режиме отладки
npm run test:debug

# Запуск тестов по тест-кейсам (9 из 10 тестов проходят успешно)
npx playwright test tests/test-cases.spec.js
```

## Структура проекта

- `playwright.config.js` - Конфигурационный файл Playwright
- `tests/` - Папка с тестами
- `pages/` - Папка с Page Object классами
- `test-results/` - Папка с результатами тестов (создается после первого запуска)

## Паттерн Page Object

В проекте используется паттерн Page Object для улучшения структуры и поддержки тестов:

1. **HomePage.js** - Объект для главной страницы
2. **LoginPage.js** - Объект для страницы логина/регистрации
3. **SignupPage.js** - Объект для страницы регистрации аккаунта
4. **ContactUsPage.js** - Объект для страницы контактов
5. **TestCasesPage.js** - Объект для страницы тест-кейсов
6. **ProductsPage.js** - Объект для страницы продуктов

## Типы тестов

В проекте представлены тесты, соответствующие официальным тест-кейсам automationexercise.com:

1. **Тесты по тест-кейсам** (`test-cases.spec.js`) - Тесты, соответствующие официальным тест-кейсам automationexercise.com (9 из 10 тестов проходят успешно)

## Написание тестов

Тесты пишутся в формате Jest с использованием Playwright и паттерна Page Object. Примеры можно найти в папках `tests/` и `pages/`.

### Базовый пример теста с Page Object

```javascript
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Пример теста', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
  // Дальнейшие действия с использованием методов Page Object
});
```

## Документация

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Test Runner API](https://playwright.dev/docs/api/class-test)
- [Assertions](https://playwright.dev/docs/test-assertions)