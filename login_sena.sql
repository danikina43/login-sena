-- Crear base de datos
CREATE DATABASE IF NOT EXISTS login_sena;
USE login_sena;

-- Crear tabla
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    password VARCHAR(100)
);

-- Datos de prueba (opcional pero recomendado)
INSERT INTO users (username, password) VALUES 
('daniel', '123456'),
('admin', 'admin123');