-- liquibase formatted sql

-- changeset leadfinder:1
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE professions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    active BOOLEAN DEFAULT TRUE
);

CREATE TABLE tags (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE profession_tags (
    profession_id BIGINT NOT NULL REFERENCES professions(id),
    tag_id BIGINT NOT NULL REFERENCES tags(id),
    PRIMARY KEY (profession_id, tag_id)
);

CREATE TABLE customer_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id),
    name VARCHAR(255),
    contacts TEXT
);

CREATE TABLE freelancer_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id),
    display_name VARCHAR(255),
    profession_id BIGINT REFERENCES professions(id),
    bio TEXT
);

CREATE TABLE freelancer_tags (
    freelancer_id BIGINT NOT NULL REFERENCES freelancer_profiles(id),
    tag_id BIGINT NOT NULL REFERENCES tags(id),
    PRIMARY KEY (freelancer_id, tag_id)
);

CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL REFERENCES customer_profiles(id),
    profession_id BIGINT REFERENCES professions(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    budget DECIMAL(19, 2),
    status VARCHAR(50) DEFAULT 'PUBLISHED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deadline TIMESTAMP
);

CREATE TABLE order_tags (
    order_id BIGINT NOT NULL REFERENCES orders(id),
    tag_id BIGINT NOT NULL REFERENCES tags(id),
    PRIMARY KEY (order_id, tag_id)
);

CREATE TABLE freelancer_order_interests (
    id BIGSERIAL PRIMARY KEY,
    freelancer_id BIGINT NOT NULL REFERENCES freelancer_profiles(id),
    order_id BIGINT NOT NULL REFERENCES orders(id),
    interest_type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

