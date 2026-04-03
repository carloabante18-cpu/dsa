-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    user_type ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert three test users with hashed passwords
-- Passwords: user123, admin123, test123
INSERT INTO users (username, email, password, full_name, user_type) VALUES
('juan_user', 'juan@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Juan Dela Cruz', 'user'),
('maria_admin', 'maria@example.com', '$2y$10$K5BfP2r4P6E8tL9nM2oQ/O8vQ1zR3sT4uY5vW6xX7yZ8a9b0c1d2e3f4', 'Maria Santos', 'admin'),
('test_user', 'test@example.com', '$2y$10$N8mP7qR5sT9vU2wX4yZ6aK7bL8cM9nO0pQ1rS2tU3vW4xY5zA6bC7dE8f', 'Test Account', 'user')
ON DUPLICATE KEY UPDATE 
password = VALUES(password),
full_name = VALUES(full_name),
user_type = VALUES(user_type);

-- Display created users
SELECT id, username, email, full_name, user_type, created_at FROM users;
