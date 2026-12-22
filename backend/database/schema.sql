CREATE DATABASE IF NOT EXISTS factoryflow_db;
USE factoryflow_db;

-- Hibernate automatically creates/updates the `projects` and `notifications`
-- tables when the Spring Boot backend starts (spring.jpa.hibernate.ddl-auto=update).
-- Initial sample records are inserted once into MySQL if the tables are empty.
