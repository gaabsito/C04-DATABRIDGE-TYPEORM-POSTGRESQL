# Entrega CRUD01 · Backend TypeORM

Backend NestJS con PostgreSQL para gestionar empleados y sus departamentos. Incluye las seis funciones de la tarea. Cada operación usa los datos recibidos, y el cambio de departamento conserva el ID del empleado.

## Requisitos

Node.js, npm y PostgreSQL. Crea la base de datos vacía:

```sql
CREATE DATABASE crud01;
```

La conexión de aula usa `localhost:5432`, usuario `postgres` y contraseña `postgres`. Si tu PostgreSQL usa otros valores, cambia `backend/src/app.module.ts`.

## Arrancar

```sh
cd backend
npm ci
npm run start:dev
```

NestJS escucha en `http://localhost:3025`. TypeORM crea las tablas a partir de las Entities al iniciar.

## Funciones requeridas

| Criterio | Ruta | Qué hace |
| --- | --- | --- |
| F1 | `POST /empleados` | Crea un empleado con nombre, puesto y `departamentoId` recibidos en el Body. |
| F2 | `GET /empleados` | Lista los empleados de PostgreSQL e incluye el departamento relacionado. |
| F3 | `DELETE /empleados/:id` | Elimina el empleado indicado por el Path Param. Devuelve 204. |
| F4 | `PATCH /empleados/:id` | Modifica nombre y/o puesto con valores recibidos; mantiene el ID. |
| F5 | `PATCH /empleados/:id/departamento` | Cambia la asociación usando el `departamentoId` recibido; mantiene el empleado. |
| F6 | `GET /empleados/por-departamento/:departamentoId` | Usa INNER JOIN y un WHERE parametrizado para devolver empleados de ese departamento. |

Rutas auxiliares para poder crear y consultar los departamentos:

- `POST /departamentos` crea un departamento con `{ "nombre": "Desarrollo" }`.
- `GET /departamentos` devuelve los departamentos guardados y sus IDs.

## Prueba de extremo a extremo

Cada petición usa valores nuevos y devuelve datos guardados. Sustituye los IDs de ejemplo por los que devuelvan tus propias peticiones.

1. Crea dos departamentos con POST `/departamentos`, por ejemplo `{"nombre":"Desarrollo"}` y `{"nombre":"Diseño"}`.
2. Crea un empleado con POST `/empleados` y JSON `{"nombre":"Marta","puesto":"Analista","departamentoId":1}`.
3. Comprueba GET `/empleados`: debe mostrar el empleado y el objeto departamento.
4. Cambia solo el puesto con PATCH `/empleados/1` y JSON `{"puesto":"Desarrolladora"}`. El ID y el resto de campos se conservan.
5. Cambia la relación con PATCH `/empleados/1/departamento` y JSON `{"departamentoId":2}`. Comprueba que el ID del empleado sigue siendo 1.
6. Consulta GET `/empleados/por-departamento/2`. Devuelve los empleados asociados al departamento 2 mediante INNER JOIN y filtro parametrizado.
7. Elimina el empleado con DELETE `/empleados/1`; la respuesta es 204 y deja de aparecer en el listado.

La base empieza vacía; no se reemplazan los valores recibidos por datos de ejemplo fijos. Si un ID no existe, la API devuelve 404. Los IDs de ruta y los campos de texto inválidos devuelven 400. Un empleado requiere un departamento existente.

