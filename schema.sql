-- Primetrade API Database Schema
-- Created for internship assignment

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tasks table
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_users_email ON users(email);

-- Insert default admin user (password: admin123)
-- In production, use proper bcrypt hash
INSERT INTO users (username, email, password_hash, role) 
VALUES ('admin', 'admin@primetrade.ai', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert sample tasks for admin
INSERT INTO tasks (title, description, status, priority, user_id) 
VALUES 
    ('Setup project repository', 'Initialize Git repo and push to GitHub', 'completed', 'high', 1),
    ('Design database schema', 'Create PostgreSQL tables and relationships', 'completed', 'high', 1),
    ('Implement JWT auth', 'Add login and register with token handling', 'in_progress', 'high', 1),
    ('Build task CRUD APIs', 'Create endpoints for task management', 'pending', 'medium', 1),
    ('Write Swagger docs', 'Document all API endpoints', 'pending', 'low', 1);
