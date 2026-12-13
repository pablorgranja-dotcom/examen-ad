-- Script de referencia del esquema de la base de datos pedidosr
-- Nota: En el despliegue con Docker Compose, Knex ejecuta las migraciones y seeds automáticamente.

CREATE DATABASE IF NOT EXISTS pedidosr CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pedidosr;

CREATE TABLE IF NOT EXISTS paises (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  capital VARCHAR(100) NOT NULL,
  continente VARCHAR(50) NOT NULL,
  codigo_iso CHAR(3) NOT NULL UNIQUE,
  moneda VARCHAR(50) NOT NULL,
  idioma VARCHAR(50) NOT NULL,
  poblacion BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
