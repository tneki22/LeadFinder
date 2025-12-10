-- liquibase formatted sql

-- changeset leadfinder:2
INSERT INTO professions (name, description) VALUES
('Backend Developer', 'Server-side development'),
('Frontend Developer', 'Client-side development'),
('Fullstack Developer', 'Both server and client side'),
('Designer', 'UI/UX Design'),
('Copywriter', 'Content writing');

INSERT INTO tags (name, description) VALUES
('Java', 'Java programming language'),
('Spring Boot', 'Spring Boot framework'),
('React', 'React.js library'),
('Angular', 'Angular framework'),
('Figma', 'Design tool'),
('Photoshop', 'Image editing'),
('SEO', 'Search Engine Optimization');

-- Map professions to tags (mock data)
INSERT INTO profession_tags (profession_id, tag_id) VALUES
((SELECT id FROM professions WHERE name = 'Backend Developer'), (SELECT id FROM tags WHERE name = 'Java')),
((SELECT id FROM professions WHERE name = 'Backend Developer'), (SELECT id FROM tags WHERE name = 'Spring Boot')),
((SELECT id FROM professions WHERE name = 'Frontend Developer'), (SELECT id FROM tags WHERE name = 'React')),
((SELECT id FROM professions WHERE name = 'Frontend Developer'), (SELECT id FROM tags WHERE name = 'Angular')),
((SELECT id FROM professions WHERE name = 'Designer'), (SELECT id FROM tags WHERE name = 'Figma'));

