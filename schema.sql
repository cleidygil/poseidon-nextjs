-- schema.sql
-- Tabla para roles
CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);
INSERT INTO roles (id, role_name, description) VALUES
(1, 'Administradores', 'Usuario con todos los permisos'),
(2, 'Usuarios', 'Usuario limitado')
ON CONFLICT (id) DO UPDATE
SET role_name = EXCLUDED.role_name,
    description = EXCLUDED.description,
    updated_at = CURRENT_TIMESTAMP;

-- Tabla para usuarios
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role INTEGER NOT NULL REFERENCES roles(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);

INSERT INTO users (username, password_hash, email, role) VALUES
('admin', 'admin123', 'admin@example.com', 1),
('Alcides Gonzalez', 'alcides123', 'alcides@example.com', 1)
ON CONFLICT (username) DO UPDATE
SET password_hash = EXCLUDED.password_hash,
    email = EXCLUDED.email,
    role = EXCLUDED.role,
    updated_at = CURRENT_TIMESTAMP;

-- Tabla para estados en general
CREATE TABLE IF NOT EXISTS status (
    id SERIAL PRIMARY KEY,
    status_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);

INSERT INTO status (id, status_name, description) VALUES
(1, 'ACTIVO', 'ACTIVO'),
(2, 'INACTIVO', 'INACTIVO'),
(3, 'RETIRADO', 'RETIRADO'),
(4, 'MOROSO', 'MOROSO'),
(5, 'NO PAGO', 'NO PAGO'),
(6, 'ABONO', 'ABONO'),
(7, 'PAGADO', 'PAGADO')
ON CONFLICT (id) DO UPDATE
SET status_name = EXCLUDED.status_name,
    description = EXCLUDED.description,
    updated_at = CURRENT_TIMESTAMP;

-- Tabla para metodos de pago
CREATE TABLE IF NOT EXISTS payment_methods (
    id SERIAL PRIMARY KEY,
    method_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Removido ON UPDATE
);
INSERT INTO payment_methods (id, method_name, description) VALUES
(1, 'BOLIVARES', 'BOLIVARES'),
(2, 'PAGO MOVIL', 'PAGO MOVIL'),
(3, 'DIVISAS', 'DIVISAS')
ON CONFLICT (id) DO UPDATE
SET method_name = EXCLUDED.method_name,
    description = EXCLUDED.description,
    updated_at = CURRENT_TIMESTAMP;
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
INSERT INTO tariff (id, name, cost, description, status_id)
VALUES (3, 'Tarifa Básica', 2.00, 'Tarifa para clientes principales', 1)
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    cost = EXCLUDED.cost,
    description = EXCLUDED.description,
    status_id = EXCLUDED.status_id,
    updated_at = CURRENT_TIMESTAMP;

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
    client_type VARCHAR(50) NOT NULL CHECK (client_type IN ('Principal', 'Secundario')),
    days_service VARCHAR(100) NOT NULL, -- Se cambió a VARCHAR para permitir múltiples días (ej: 'L,M,V')
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER NOT NULL REFERENCES users (id),
    status_id INTEGER NOT NULL REFERENCES status (id),
    tariff_id INTEGER NOT NULL REFERENCES tariff (id)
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
    start_time TIME NOT NULL DEFAULT '08:00',
    end_time TIME NOT NULL DEFAULT '09:00',
    recurrence VARCHAR(10) NOT NULL DEFAULT 'none'
        CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly', 'yearly')),
    description TEXT NOT NULL,
    status_reminder BOOLEAN DEFAULT FALSE
);

ALTER TABLE reminders
    ADD COLUMN IF NOT EXISTS start_time TIME NOT NULL DEFAULT '08:00';

ALTER TABLE reminders
    ADD COLUMN IF NOT EXISTS end_time TIME NOT NULL DEFAULT '09:00';

ALTER TABLE reminders
    ADD COLUMN IF NOT EXISTS recurrence VARCHAR(10) NOT NULL DEFAULT 'none'
        CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly', 'yearly'));