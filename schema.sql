-- schema.sql

-- Tabla para usuarios
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);

INSERT INTO users (username, password_hash, email, role) VALUES
('admin', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36c6f6H8yF5aH8r9qZ4h5eW', 'admin@example.com', 'admin123'),
('Alcides Gonzalez', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36c6f6H8yF5aH8r9qZ4h5eW', 'alcides@example.com', 'alcides123');
-- Tabla para roles
CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);

-- Tabla para estados en general
CREATE TABLE IF NOT EXISTS status (
    id SERIAL PRIMARY KEY,
    status_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);

-- Tabla para metodos de pago
CREATE TABLE IF NOT EXISTS payment_methods (
    id SERIAL PRIMARY KEY,
    method_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);

-- Tabla para tarifas
CREATE TABLE IF NOT EXISTS tariff (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    cost DECIMAL(10, 2) NOT NULL,
    description TEXT,
    status_id INTEGER NOT NULL REFERENCES status (id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para tasas bancarias
CREATE TABLE IF NOT EXISTS rates_bank (
    id SERIAL PRIMARY KEY,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(5) NOT NULL, -- No debe referenciar a payment_methods
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para clientes
CREATE TABLE IF NOT EXISTS clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    status_id INTEGER NOT NULL REFERENCES status (id),
    client_type VARCHAR(50) NOT NULL CHECK (client_type IN ('Principal', 'Secundario')),
    days_service VARCHAR(100) NOT NULL, -- Se cambió a VARCHAR para permitir múltiples días (ej: 'L,M,V')
    tariff_id INTEGER NOT NULL REFERENCES tariff (id), -- Se corrigió la referencia a la tabla 'tariff'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER NOT NULL REFERENCES users (id)
);

-- Tabla para facturas
CREATE TABLE IF NOT EXISTS invoices (
    id SERIAL PRIMARY KEY,
    client_id INTEGER NOT NULL REFERENCES clients (id),
    emission_date DATE NOT NULL,
    expiration_date DATE NOT NULL,
    amount_usd DECIMAL(10, 2) NOT NULL, -- Monto en USD
    amount_bs DECIMAL(10, 2) NOT NULL, -- Monto en Bs
    iva_usd DECIMAL(10, 2),
    iva_bs DECIMAL(10, 2),
    subtotal_usd DECIMAL(10, 2),
    subtotal_bs DECIMAL(10, 2),
    status_id INTEGER NOT NULL REFERENCES status (id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    count_service_days INTEGER NOT NULL,
    tariff_id INTEGER NOT NULL REFERENCES tariff (id),
    rate_id INTEGER NOT NULL REFERENCES rates_bank (id)
);

-- Tabla para pagos
CREATE TABLE IF NOT EXISTS payments (
    id SERIAL PRIMARY KEY,
    invoice_id INTEGER NOT NULL REFERENCES invoices (id),
    date DATE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method_id INTEGER NOT NULL REFERENCES payment_methods (id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para recordatorios
CREATE TABLE IF NOT EXISTS reminders (
    id SERIAL PRIMARY KEY,
    client_id INTEGER NOT NULL REFERENCES clients (id),
    since DATE NOT NULL,
    until DATE NOT NULL,
    description TEXT NOT NULL,
    status_reminder BOOLEAN DEFAULT FALSE
);