# LeadFinder - Freelancer Order Matching Platform

A backend platform that matches freelancers with orders based on professions and tags.

## Tech Stack
- Java 17
- Spring Boot 3
- PostgreSQL
- Liquibase
- Docker & Docker Compose
- Spring Security (JWT)

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Java 17 (optional, if using Docker for everything)

### Running with Docker

1. Build and start the application:
   ```bash
   docker-compose up --build
   ```
2. The API will be available at `http://localhost:8888`.
3. Swagger UI documentation: `http://localhost:8888/swagger-ui/index.html`.

### API Usage Flow

1. **Register a Freelancer:** `POST /auth/register`
   Body:
   ```json
   {
     "email": "freelancer@example.com",
     "password": "password",
     "role": "FREELANCER"
   }
   ```

2. **Login:** `POST /auth/login` (returns JWT token)

3. **Update Freelancer Profile:** `PUT /freelancers/me`
   Headers: `Authorization: Bearer <token>`
   Body:
   ```json
   {
     "displayName": "John Doe",
     "professionId": 1,
     "tagIds": [1, 2]
   }
   ```

4. **Register a Customer:** `POST /auth/register` (role: CUSTOMER)

5. **Create an Order (as Customer):** `POST /orders`
   Headers: `Authorization: Bearer <customer_token>`
   Body:
   ```json
   {
     "professionId": 1,
     "title": "Need Java Backend",
     "description": "Build a REST API",
     "budget": 1000,
     "tagIds": [1]
   }
   ```

6. **Get Recommended Orders (as Freelancer):** `GET /freelancers/me/orders/recommended`
   Headers: `Authorization: Bearer <freelancer_token>`

## Development

- **Build:** `./mvnw clean package`
- **Run Tests:** `./mvnw test`

## Frontend (React + Vite + MUI)

Located in `frontend/`.

### Setup
```bash
cd frontend
npm install
```

### Development
```bash
npm run dev
```
The dev server runs on `http://localhost:8889` and talks to backend at `http://localhost:8888`.

### Build
```bash
npm run build
```

### Что реализовано во фронтенде
- Публичная лента заказов (видна без входа).
- Рекомендации для фрилансера («Подходящие мне») — после входа.
- Модальное окно входа/регистрации (кнопки в шапке).
- Профиль фрилансера: имя, bio, профессия, выбор тегов, сохранение.
- Размещение заказа (доступно после входа; бэкенд проверяет роль заказчика).
- Шапка: «Найти заказ», «Разместить заказ», профиль/выход.

