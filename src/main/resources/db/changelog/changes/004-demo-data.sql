-- liquibase formatted sql

-- changeset leadfinder:4
-- Дополнительные справочные данные (БЕЗ демо-пользователей и заказов).

-- 1. Add new Tags
INSERT INTO tags (name, description) VALUES
('Docker', 'Containerization platform'),
('Kubernetes', 'Container orchestration'),
('PostgreSQL', 'Relational database'),
('Python', 'Programming language'),
('Django', 'Python web framework'),
('Node.js', 'JavaScript runtime'),
('Vue.js', 'JavaScript framework'),
('AWS', 'Cloud services'),
('DevOps', 'Development and Operations'),
('Mobile', 'Mobile app development'),
('Swift', 'iOS development'),
('Kotlin', 'Android development'),
('CI/CD', 'Continuous Integration/Deployment');

-- 2. Map Tags to Fullstack Developer (and others)
-- Fullstack: React, Java, Spring Boot, Node.js, PostgreSQL, Docker
INSERT INTO profession_tags (profession_id, tag_id)
SELECT p.id, t.id FROM professions p, tags t
WHERE p.name = 'Fullstack Developer' AND t.name IN ('React', 'Java', 'Spring Boot', 'Node.js', 'PostgreSQL', 'Docker');

-- Backend: Python, Django, PostgreSQL, Docker, Kubernetes
INSERT INTO profession_tags (profession_id, tag_id)
SELECT p.id, t.id FROM professions p, tags t
WHERE p.name = 'Backend Developer' AND t.name IN ('Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes');
