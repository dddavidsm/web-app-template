# Northwind Orders CRUD app

Proyecto de ejemplo: backend Node.js + Express + PostgreSQL (Northwind) + frontend Vite TypeScript.

## Estructura

- `api/`: servidor backend Express/TypeScript
- `web/`: cliente web Vite/TypeScript

## Requisitos previos

- Node.js >= 18
- npm
- PostgreSQL instalado y en ejecución
- Base de datos `northwind` cargada

## Configuración de la base de datos

1. Crear base de datos:
   - `createdb northwind` (o pgAdmin)
2. Cargar dump Northwind (según tu fuente local)
3. Parámetros en `api/engine/database.ts`:
   - host: `127.0.0.1`
   - port: `5432`
   - user: `postgres`
   - password: `1234` (ajusta si tu usuario tiene otra)

## Arrancar backend

```bash
cd api
npm install
npx ts-node api.ts
```

La API quedará en `http://localhost:3000`.

Endpoints disponibles:
- `GET  /api/customers` y `GET /api/clientes`
- `GET  /api/employees` y `GET /api/vendedores`
- `GET  /api/orders` y `GET /api/facturas`
- `GET  /api/orders/:id` y `/api/facturas/:id`
- `POST /api/orders` y `/api/facturas`
- `PUT  /api/orders/:id` y `/api/facturas/:id`
- `DELETE /api/orders/:id` y `/api/facturas/:id`

## Arrancar frontend

```bash
cd web
npm install
npm run dev
```

Visita la URL que indique Vite (por ejemplo `http://localhost:5173`).

## Funcionalidades implementadas

- CRUD completo en `orders` (facturas)
- Comunicación API con `fetch()`
- Spinner `Carregant dades...` en cada carga
- Paginación (10 registros por página)
- Filtro de texto en frontend (busca por código, fecha, cliente, vendedor, IVA)
- Estilo visual mejorado (tabla, modal, botones)

## Comprobaciones rápidas

```bash
node -e "fetch('http://localhost:3000/api/orders').then(r=>r.json()).then(x=>console.log(x.length))"
``` 

Debería devolver al menos un valor si la BD está correcta.

## Estado del proyecto

- ✅ API funcionando
- ✅ Frontend funcionando
- ✅ Cumple requisitos de examen (Northwind + CRUD + spinner + paginación + filtro)
