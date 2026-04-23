# API Encomiendas

API REST para gestión de encomiendas, desarrollada con NestJS, TypeORM y PostgreSQL como proyecto del Diplomado de Desarrollo Backend.

## Estudiantes
Nashira Belen Bascon Flores
Rodrigo Cristian Valverde Huarachi
Mauricio David Gordillo Herbas
Miguel Angel Zubieta Fernandez 


## Tecnologías usadas

- NestJS
- TypeORM
- PostgreSQL
- Swagger

## Requisitos

- Node.js v18+
- PostgreSQL corriendo localmente
- Base de datos `backend` creada con el script SQL del proyecto

## Instalación

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz con esto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=123456
DB_NAME=backend
PORT=3000
```

## Correr el proyecto

```bash
npm run start:dev
```

## Documentación Swagger

Una vez corriendo, abrir en el navegador:

```
http://localhost:3000/api
```

## Módulos disponibles

| Módulo | Ruta |
|--------|------|
| Clientes | `/clientes` |
| Empleados | `/empleados` |
| Sucursales | `/sucursales` |
| Tipos de Paquete | `/tipos-paquete` |
| Encomiendas | `/encomiendas` |
| Estados de Envío | `/estados-envio` |
| Envíos | `/envios` |
| Seguimientos | `/seguimientos` |
| Pagos | `/pagos` |
| Facturas | `/facturas` |
| Usuarios | `/usuarios` |

## Pruebas
```bash
$ npm install
```

## Compile and run the project

```bash
$ npm run start

$ npm run start:dev

