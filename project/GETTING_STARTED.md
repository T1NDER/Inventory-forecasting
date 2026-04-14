# SmartStock – Быстрый старт

## Требования

Перед запуском убедитесь, что у вас установлены:

- **Node.js 20+** – [скачать](https://nodejs.org/)
- **PostgreSQL 15+** – [скачать](https://www.postgresql.org/download/windows/)
- **Python 3.11+** (опционально, для ML сервиса) – [скачать](https://www.python.org/downloads/)

## Пошаговая установка

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка PostgreSQL

1. Установите PostgreSQL если ещё не установлен
2. Создайте базу данных `smartstock`:
   ```sql
   CREATE DATABASE smartstock;
   ```
3. Обновите `DATABASE_URL` в файле `.env`:
   ```
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/smartstock?schema=public"
   ```

### 3. Инициализация базы данных

```bash
# Генерация Prisma клиента
npm run db:generate

# Применение схемы к базе данных
npm run db:migrate

# Заполнение демо-данными (опционально)
npm run db:seed
```

### 4. Запуск приложения

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

## Запуск ML сервиса (опционально)

### Вариант 1: Использование батника

```bash
run-ml-service.bat
```

### Вариант 2: Вручную

```bash
cd ml-service
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

ML API будет доступен на [http://localhost:8000](http://localhost:8000)
Документация API: [http://localhost:8000/docs](http://localhost:8000/docs)

## Доступные команды

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск dev сервера (webpack) |
| `npm run build` | Production сборка |
| `npm run start` | Запуск production сервера |
| `npm run db:generate` | Генерация Prisma клиента |
| `npm run db:migrate` | Применение миграций БД |
| `npm run db:push` | Push схемы без миграций |
| `npm run db:seed` | Заполнение демо-данными |
| `npm run db:studio` | Открыть Prisma Studio (GUI для БД) |
| `npm run ml:install` | Установка Python зависимостей |
| `npm run ml:dev` | Запуск ML сервиса |

## Структура модулей

После запуска доступны следующие страницы:

| URL | Модуль |
|-----|--------|
| `/` | Главная страница (дашборд) |
| `/inventory` | Учёт движения товаров |
| `/forecasting` | Прогнозирование спроса |
| `/optimization` | Оптимизация запасов |
| `/warehouse` | Управление размещением |
| `/analytics` | Аналитика и отчёты |
| `/integrations` | Интеграции и API |

## API Endpoints

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/products` | Список товаров |
| POST | `/api/products` | Создать товар |
| GET | `/api/products/[id]` | Получить товар по ID |
| PUT | `/api/products/[id]` | Обновить товар |
| DELETE | `/api/products/[id]` | Удалить товар |
| GET | `/api/movements` | История движений |
| POST | `/api/movements` | Создать движение |
| GET | `/api/zones` | Список зон |
| POST | `/api/zones` | Создать зону |
| GET | `/api/forecast` | Получить прогнозы |
| POST | `/api/forecast` | Запустить прогнозирование |
| GET | `/api/analytics/dashboard` | Дашборд аналитики |

## Возможные проблемы

### Ошибка Turbopack с кириллицей

Если путь к проекту содержит кириллицу, Turbopack может не работать. Используйте:
```bash
npm run dev  # по умолчанию использует webpack
```

### Ошибка подключения к PostgreSQL

1. Проверьте, что PostgreSQL запущен
2. Проверьте `DATABASE_URL` в `.env`
3. Создайте базу данных: `CREATE DATABASE smartstock;`

### Ошибка при seed

Убедитесь, что миграции применены:
```bash
npm run db:migrate
npm run db:seed
```

## Дальнейшие шаги

1. Настройте аутентификацию (JWT, роли)
2. Подключите реальные данные из ERP/WMS
3. Обучите ML модели на исторических данных
4. Настройте расписание для автоматического прогнозирования
