-- liquibase formatted sql
--
-- changeset leadfinder:5
-- Demo orders for each profession (3 per profession) for existing user test@mail.ru.
-- IMPORTANT: do NOT overwrite existing user/password. Only create missing customer profile and seed orders once.

-- 1) Ensure customer profile exists for test@mail.ru (do not touch password/role)
INSERT INTO customer_profiles (user_id, name, contacts)
SELECT u.id, 'Test Customer', 'Email: test@mail.ru'
FROM users u
WHERE u.email = 'test@mail.ru'
  AND NOT EXISTS (SELECT 1 FROM customer_profiles cp WHERE cp.user_id = u.id);

-- 2) Seed orders (3 per profession)
-- Backend Developer
INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Backend: REST API для каталога товаров',
       'Нужен небольшой REST API (CRUD) + валидация, логирование, README. PostgreSQL, миграции. Сроки гибкие.',
       350.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '14 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Backend Developer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Backend: интеграция оплаты (sandbox)',
       'Интегрировать оплату в sandbox-режиме (webhook + статус заказа). Нужны тесты на основные кейсы.',
       500.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '21 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Backend Developer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Backend: оптимизация запросов и индексы',
       'Есть медленные запросы. Нужно проанализировать EXPLAIN, добавить индексы, поправить N+1 и улучшить время ответа.',
       420.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '10 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Backend Developer'
WHERE u.email = 'test@mail.ru';

-- Frontend Developer
INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Frontend: страница профиля и настройки',
       'Сделать страницу профиля с валидацией форм, аккуратным UI и сохранением через API. React + MUI.',
       250.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '7 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Frontend Developer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Frontend: фильтры по тегам и профессиям',
       'Улучшить фильтры в ленте заказов: мультиселект тегов, сохранение параметров в URL, быстрые пресеты.',
       300.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '9 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Frontend Developer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Frontend: адаптивная вёрстка и улучшение UX',
       'Привести интерфейс к аккуратному адаптиву под мобильные, поправить отступы, состояния загрузки и пустые списки.',
       180.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '5 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Frontend Developer'
WHERE u.email = 'test@mail.ru';

-- Fullstack Developer
INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Fullstack: мини‑CRM для заявок',
       'Нужен небольшой CRUD для заявок: список/создание/статусы, простая авторизация, деплой в Docker.',
       800.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '30 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Fullstack Developer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Fullstack: доработка поиска и рекомендаций',
       'Улучшить поиск: ранжирование по тегам, пагинация, кеширование. Плюс минимальные метрики.',
       650.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '18 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Fullstack Developer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Fullstack: настройка CI/CD',
       'Собрать пайплайн CI/CD: линт, тесты, сборка Docker, автодеплой на сервер (можно через GitHub Actions).',
       550.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '12 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Fullstack Developer'
WHERE u.email = 'test@mail.ru';

-- Designer
INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Designer: редизайн карточки заказа',
       'Нужен современный редизайн карточки заказа и деталей: цвета, типографика, состояния, компоненты в Figma.',
       220.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '8 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Designer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Designer: дизайн лендинга (1 экран + преимущества)',
       'Нарисовать 1-й экран + блок преимуществ + CTA. Нужны исходники и базовый UI-kit.',
       300.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '11 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Designer'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Designer: иконки и иллюстрации',
       'Набор простых иконок/иллюстраций под веб. Стиль минималистичный, 10–15 штук.',
       160.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '6 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Designer'
WHERE u.email = 'test@mail.ru';

-- Copywriter
INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Copywriter: тексты для лендинга',
       'Написать тексты для лендинга: УТП, преимущества, FAQ. Тон — дружелюбный, без канцелярита.',
       140.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '7 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Copywriter'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Copywriter: описания профессий и тегов',
       'Нужно улучшить описания профессий и тегов (кратко, ясно) — чтобы пользователям было понятнее, что выбирать.',
       120.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '10 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Copywriter'
WHERE u.email = 'test@mail.ru';

INSERT INTO orders (customer_id, profession_id, title, description, budget, status, deadline)
SELECT cp.id, p.id,
       'Copywriter: SEO‑статья для блога',
       'Нужна SEO‑статья (2000–3000 знаков) на тему фриланса: структура, подзаголовки, ключи без спама.',
       110.00, 'PUBLISHED', (CURRENT_TIMESTAMP + INTERVAL '9 days')
FROM customer_profiles cp
JOIN users u ON u.id = cp.user_id
JOIN professions p ON p.name = 'Copywriter'
WHERE u.email = 'test@mail.ru';

-- 3) Attach tags (varied per order)
-- Backend tags
INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('Java', 'Spring Boot')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Backend: REST API для каталога товаров';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('PostgreSQL', 'Docker')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Backend: интеграция оплаты (sandbox)';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('PostgreSQL', 'Kubernetes')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Backend: оптимизация запросов и индексы';

-- Frontend tags
INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('React', 'Figma')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Frontend: страница профиля и настройки';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('React', 'Angular')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Frontend: фильтры по тегам и профессиям';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('Vue.js', 'Mobile')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Frontend: адаптивная вёрстка и улучшение UX';

-- Fullstack tags
INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('Node.js', 'PostgreSQL', 'Docker')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Fullstack: мини‑CRM для заявок';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('React', 'DevOps')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Fullstack: доработка поиска и рекомендаций';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('CI/CD', 'Docker', 'AWS')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Fullstack: настройка CI/CD';

-- Designer tags
INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('Figma', 'Photoshop')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Designer: редизайн карточки заказа';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('Figma', 'SEO')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Designer: дизайн лендинга (1 экран + преимущества)';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('Photoshop', 'Mobile')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Designer: иконки и иллюстрации';

-- Copywriter tags
INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('SEO', 'React')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Copywriter: тексты для лендинга';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('SEO', 'Docker')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Copywriter: описания профессий и тегов';

INSERT INTO order_tags (order_id, tag_id)
SELECT o.id, t.id
FROM orders o
JOIN customer_profiles cp ON cp.id = o.customer_id
JOIN users u ON u.id = cp.user_id
JOIN tags t ON t.name IN ('SEO', 'PostgreSQL')
WHERE u.email = 'test@mail.ru'
  AND o.title = 'Copywriter: SEO‑статья для блога';


