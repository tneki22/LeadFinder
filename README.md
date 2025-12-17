## LeadFinder

LeadFinder — учебное веб‑приложение (семестровый проект) “биржа заказов”: **заказчики** публикуют задания, **фрилансеры** откликаются, сохраняют заказы в **избранное/скрытые**, а также получают **персональные рекомендации** по профессии и тегам.

### Демо-сценарий

- **Публичная часть**: открыть `Главная` → увидеть ленту заказов (без авторизации работает `GET /orders`, `GET /professions`).
- **Регистрация**: создать пользователя как **FREELANCER** → токен сохраняется на фронте → появляются вкладки профиля/рекомендаций.
- **Профиль фрилансера**: выбрать профессию + теги → сохранить → перейти на “Подходящие мне” → увидеть рекомендованные заказы.
- **Отклик**: в ленте нажать “Откликнуться” → отправить сообщение → в профиле увидеть “Мои отклики”.
- **Заказчик**: в профиле нажать “Переключиться на Заказчика” → создать заказ → затем открыть “Отклики” на своём заказе.
- **Избранное/скрытые**: отметить заказ сердцем, скрыть/вернуть из скрытых (в ленте есть вкладки “Избранное/Скрытые”).

### Возможности

- **Роли**: `CUSTOMER` (заказчик) / `FREELANCER` (фрилансер). Роль хранится в JWT и используется и на фронте, и на бэке.
- **Заказы**:
  - лента с фильтрами по профессии и тегам
  - создание заказа (только `CUSTOMER`)
- **Отклики**:
  - `FREELANCER` откликается на заказ с сообщением
  - `CUSTOMER` смотрит отклики на свой заказ
  - фрилансер видит список “Мои отклики”
- **Избранное и скрытые** заказы на пользователя
- **Профиль**:
  - freelancer: display name, bio, профессия, теги
  - customer: имя/компания и контакты
- **Рекомендации**: “совпадение” по профессии + пересечение тегов (ранжирование по количеству совпавших тегов)

### Технологии

- **Backend**: Java 17, Spring Boot 3 (Web, Validation, Data JPA), Spring Security (JWT, stateless), springdoc-openapi (Swagger UI)
- **DB**: PostgreSQL 15, **Liquibase** (миграции/сид-данные, `ddl-auto: validate`)
- **Frontend**: React + Vite + TypeScript + MUI, axios (интерсепторы), react-router
- **Infra**: Docker / Docker Compose, Nginx для SPA

### Архитектура (кратко)

- **Frontend** (`frontend/src/*`): страницы (`Home`, `CreateOrder`, `Recommended`, `Profile`), контекст `AuthContext` (JWT в `localStorage`), API-клиент `axios` с добавлением `Authorization: Bearer <token>`.
- **Backend** (`src/main/java/com/leadfinder/*`): контроллеры + сервисы + репозитории + сущности JPA. Авторизация через `JwtAuthenticationFilter`.
- **DB** (`src/main/resources/db/changelog/*`): Liquibase “форматированный SQL” + мастер‑changelog.

### Запуск (Docker Compose) — рекомендовано для проверки/PR

Требования: установленный Docker + Docker Compose v2.

```bash
docker compose up --build
```

- **Frontend**: `http://localhost:8889`
- **Backend API**: `http://localhost:8888`
- **Swagger UI**: `http://localhost:8888/swagger-ui/index.html`

Остановить:

```bash
docker compose down
```

Сбросить БД (удалит docker volume):

```bash
docker compose down -v
```

### Локальная разработка (без Docker)

#### Backend

- Требования: Java 17 + Maven, локальный PostgreSQL (`leadfinder`, `postgres/password`)
- Конфиг: `src/main/resources/application.yml` (порт `8888`)

```bash
mvn -q clean spring-boot:run
```

#### Frontend

- Требования: Node.js LTS + npm

```bash
cd frontend
npm install
npm run dev
```

Dev-сервер: `http://localhost:8889` (Vite).

### База данных и миграции (Liquibase)

Liquibase запускается при старте приложения. Основные изменения схемы/сидов лежат в:

- `src/main/resources/db/changelog/db.changelog-master.yaml`
- `src/main/resources/db/changelog/changes/*.sql`

Ключевые таблицы:

- `users` — аккаунты (email, bcrypt‑password, role)
- `customer_profiles`, `freelancer_profiles` — профили по ролям (1‑к‑1 с `users`)
- `orders` — заказы (ссылка на customer profile, profession, статус, даты)
- `tags`, `professions` + связи `profession_tags`, `order_tags`, `freelancer_tags`
- `order_applications` — отклики (order + user + message)
- `favorite_orders`, `hidden_orders` — избранное/скрытые (композитный ключ user_id+order_id)

### API (основное)

Полная спецификация доступна в Swagger UI. Самые используемые эндпоинты:

- **Auth**:
  - `POST /auth/register`
  - `POST /auth/login`
- **Заказы**:
  - `GET /orders` (публично; фильтры: `professionId`, `tagIds`)
  - `POST /orders` (только `CUSTOMER`)
- **Отклики**:
  - `POST /applications/orders/{orderId}` (только `FREELANCER`)
  - `GET /applications/me` (мои отклики)
  - `GET /applications/orders/{orderId}` (только владелец заказа)
- **Избранное/скрытые**:
  - `POST /orders/{id}/favorite`
  - `POST /orders/{id}/hide`
  - `DELETE /orders/{id}/hide`
  - `GET /orders/favorites`
  - `GET /orders/hidden`
- **Профили**:
  - `GET/PUT /freelancers/me`
  - `GET/PUT /customers/me`
- **Смена роли**:
  - `POST /users/switch-role` → возвращает новый JWT с обновлённой ролью
- **Справочники**:
  - `GET /professions`
  - `GET /professions/{id}/tags`

### Безопасность (JWT)

- Приложение **stateless**: сервер не хранит сессии.
- JWT передаётся в `Authorization: Bearer ...`.
- В токен также кладутся `role` и `userId` (используются фронтом для UI‑логики).
- Общий доступ:
  - публично: `/auth/**`, Swagger, `GET /orders/**`, `GET /professions/**`
  - всё остальное: только с JWT

### Траблшутинг

#### Liquibase checksum error / миграции “не сходятся”

Если вы меняли миграции, а в docker volume уже есть старая БД, проще всего сбросить volume:

```bash
docker compose down -v
docker compose up --build
```

#### 401/403 на фронте

JWT может быть истёкшим/некорректным. Фронтенд при `401` очищает токен, после чего нужно войти заново.

#### Docker on Windows: `dockerDesktopLinuxEngine ... The system cannot find the file specified`

Это означает, что **Docker Desktop / Linux engine** не запущен (или выключен WSL2 backend). Решение: запустить Docker Desktop и повторить команду.

#### Лента заказов пустая после первого запуска

В проекте нет “жёсткого” сид‑пользователя/заказов по умолчанию: часть демо‑заказов в миграциях добавляется только при наличии пользователя `test@mail.ru`.
Самый простой способ для проверки — **зарегистрироваться как заказчик и создать заказ через UI**.