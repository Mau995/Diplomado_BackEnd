-- Script PostgreSQL para proyecto api-encomiendas
-- Base de datos objetivo: backend
--
-- Uso recomendado:
-- 1) Crear DB (si aun no existe): CREATE DATABASE backend;
-- 2) Conectarse a la DB backend.
-- 3) Ejecutar este archivo completo.

-- =========================
-- CREACION DE TABLAS
-- =========================

-- CLIENTES Y SUCURSALES
CREATE TABLE cliente (
 id SERIAL PRIMARY KEY,
 nombre VARCHAR(100) NOT NULL,
 apellido VARCHAR(100) NOT NULL,
 ci VARCHAR(20) UNIQUE,
 telefono VARCHAR(20),
 email VARCHAR(100),
 direccion TEXT,
 fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sucursal (
 id SERIAL PRIMARY KEY,
 nombre VARCHAR(100) NOT NULL,
 direccion TEXT NOT NULL,
 ciudad VARCHAR(100),
 telefono VARCHAR(20)
);

CREATE TABLE contacto_cliente (
 id SERIAL PRIMARY KEY,
 cliente_id INT REFERENCES cliente(id) ON DELETE CASCADE,
 tipo VARCHAR(50),
 nombre VARCHAR(100),
 telefono VARCHAR(20)
);

CREATE TABLE cliente_sucursal (
 cliente_id INT REFERENCES cliente(id) ON DELETE CASCADE,
 sucursal_id INT REFERENCES sucursal(id) ON DELETE CASCADE,
 PRIMARY KEY (cliente_id, sucursal_id)
);

-- ENCOMIENDAS
CREATE TABLE tipo_paquete (
 id SERIAL PRIMARY KEY,
 nombre VARCHAR(50),
 descripcion TEXT
);

CREATE TABLE encomienda (
 id SERIAL PRIMARY KEY,
 codigo VARCHAR(50) UNIQUE NOT NULL,
 remitente_id INT REFERENCES cliente(id),
 destinatario_id INT REFERENCES cliente(id),
 descripcion TEXT,
 peso DECIMAL(10,2),
 volumen DECIMAL(10,2),
 valor_declarado DECIMAL(10,2),
 fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE detalle_encomienda (
 id SERIAL PRIMARY KEY,
 encomienda_id INT REFERENCES encomienda(id) ON DELETE CASCADE,
 tipo_id INT REFERENCES tipo_paquete(id),
 cantidad INT,
 observaciones TEXT
);

CREATE TABLE seguro (
 id SERIAL PRIMARY KEY,
 encomienda_id INT UNIQUE REFERENCES encomienda(id) ON DELETE CASCADE,
 monto DECIMAL(10,2),
 descripcion TEXT
);

-- OPERACIONES
CREATE TABLE estado_envio (
 id SERIAL PRIMARY KEY,
 nombre VARCHAR(50)
);

CREATE TABLE envio (
 id SERIAL PRIMARY KEY,
 encomienda_id INT UNIQUE REFERENCES encomienda(id),
 sucursal_origen_id INT REFERENCES sucursal(id),
 sucursal_destino_id INT REFERENCES sucursal(id),
 fecha_envio TIMESTAMP,
 fecha_estimada TIMESTAMP,
 costo DECIMAL(10,2),
 estado_id INT REFERENCES estado_envio(id)
);

CREATE TABLE seguimiento (
 id SERIAL PRIMARY KEY,
 envio_id INT REFERENCES envio(id) ON DELETE CASCADE,
 estado_id INT REFERENCES estado_envio(id),
 ubicacion TEXT,
 fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 observaciones TEXT
);

CREATE TABLE entrega (
 id SERIAL PRIMARY KEY,
 envio_id INT UNIQUE REFERENCES envio(id) ON DELETE CASCADE,
 fecha_entrega TIMESTAMP,
 nombre_recibe VARCHAR(100),
 ci_recibe VARCHAR(20),
 firma TEXT
);

-- ADMINISTRACION
CREATE TABLE usuario (
 id SERIAL PRIMARY KEY,
 nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
 password TEXT NOT NULL,
 rol VARCHAR(50),
 estado BOOLEAN DEFAULT TRUE
);

CREATE TABLE empleado (
 id SERIAL PRIMARY KEY,
 nombre VARCHAR(100),
 apellido VARCHAR(100),
 cargo VARCHAR(100),
 telefono VARCHAR(20),
 sucursal_id INT REFERENCES sucursal(id)
);

CREATE TABLE pago (
 id SERIAL PRIMARY KEY,
 envio_id INT REFERENCES envio(id),
 monto DECIMAL(10,2),
 metodo VARCHAR(50),
 fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE factura (
 id SERIAL PRIMARY KEY,
 pago_id INT UNIQUE REFERENCES pago(id),
 numero_factura VARCHAR(50),
 nit VARCHAR(20),
 razon_social VARCHAR(150),
 fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- INSERTS (DATOS DE PRUEBA)
-- =========================

-- CLIENTES
INSERT INTO cliente (nombre, apellido, ci, telefono, email, direccion) VALUES
('Juan', 'Perez', '123456', '77711111', 'juan@gmail.com', 'La Paz'),
('Maria', 'Lopez', '654321', '77722222', 'maria@gmail.com', 'Cochabamba'),
('Carlos', 'Quispe', '987654', '77733333', 'carlos@gmail.com', 'Oruro');

-- SUCURSALES
INSERT INTO sucursal (nombre, direccion, ciudad, telefono) VALUES
('Sucursal Central', 'Av. Siempre Viva', 'La Paz', '2221111'),
('Sucursal Norte', 'Zona Norte', 'Cochabamba', '3332222'),
('Sucursal Sur', 'Zona Sur', 'Santa Cruz', '4443333');

-- CONTACTOS
INSERT INTO contacto_cliente (cliente_id, tipo, nombre, telefono) VALUES
(1, 'Emergencia', 'Ana Perez', '70000001'),
(2, 'Familiar', 'Luis Lopez', '70000002');

-- RELACION
INSERT INTO cliente_sucursal VALUES
(1,1),(1,2),
(2,2),
(3,1),(3,3);

-- TIPOS
INSERT INTO tipo_paquete (nombre, descripcion) VALUES
('Caja', 'Caja de carton'),
('Sobre', 'Documentos'),
('Paquete', 'General');

-- ENCOMIENDAS
INSERT INTO encomienda (codigo, remitente_id, destinatario_id, descripcion, peso, volumen, valor_declarado) VALUES
('ENC001', 1, 2, 'Ropa', 5.5, 0.3, 200),
('ENC002', 2, 3, 'Documentos', 1.0, 0.1, 50),
('ENC003', 3, 1, 'Electronicos', 3.0, 0.2, 500);

-- DETALLE
INSERT INTO detalle_encomienda VALUES
(1,1,1,2,'Cajas medianas'),
(2,2,2,5,'Sobres sellados'),
(3,3,3,1,'Equipo delicado');

-- SEGURO
INSERT INTO seguro (encomienda_id, monto, descripcion) VALUES
(1, 20, 'Basico'),
(3, 50, 'Completo');

-- ESTADOS
INSERT INTO estado_envio (nombre) VALUES
('Registrado'),
('En transito'),
('Entregado');

-- ENVIOS
INSERT INTO envio (encomienda_id, sucursal_origen_id, sucursal_destino_id, fecha_envio, fecha_estimada, costo, estado_id) VALUES
(1,1,2,NOW(), NOW() + INTERVAL '2 days',50,2),
(2,2,3,NOW(), NOW() + INTERVAL '3 days',30,1),
(3,1,3,NOW(), NOW() + INTERVAL '1 day',70,3);

-- SEGUIMIENTO
INSERT INTO seguimiento (envio_id, estado_id, ubicacion, observaciones) VALUES
(1,1,'La Paz','Recepcion'),
(1,2,'En camino','Transporte terrestre'),
(3,3,'Santa Cruz','Entregado');

-- ENTREGA
INSERT INTO entrega (envio_id, fecha_entrega, nombre_recibe, ci_recibe, firma) VALUES
(3, NOW(), 'Juan Perez', '123456', 'FirmaDigital');

-- PAGOS
INSERT INTO pago (envio_id, monto, metodo) VALUES
(1,50,'Efectivo'),
(2,30,'QR'),
(3,70,'Tarjeta');

-- FACTURAS
INSERT INTO factura (pago_id, numero_factura, nit, razon_social) VALUES
(1,'F001','1234567','Juan Perez'),
(3,'F002','7654321','Carlos Quispe');
