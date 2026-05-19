````md id="y3j6pt"
# AxonDesk AI

Sistema de gestión de tickets de soporte construido con NestJS, Next.js y OpenAI API.

AxonDesk AI está enfocado en arquitectura backend modular, autenticación segura, audit logging y automatización de workflows asistidos por IA.

---

## Overview

AxonDesk AI proporciona un flujo estructurado de soporte con gestión de tickets, autorización basada en roles, trazabilidad de acciones y automatización asistida por inteligencia artificial.

El proyecto está planteado intencionalmente como un monolito modular mantenible diseñado para demostrar prácticas modernas de ingeniería backend y full stack.

---

## Project Goals

- Demostrar arquitectura modular monolítica con NestJS
- Implementar workflows de soporte asistidos por IA
- Aplicar patrones mantenibles de backend
- Implementar autenticación y autorización RBAC
- Construir una aplicación full stack mantenible con TypeScript
- Exponer una API REST estructurada con documentación OpenAPI

---

## Features

### Authentication & Authorization

- Autenticación JWT
- Estrategia Access Token + Refresh Token
- Role-Based Access Control (RBAC)
- Protección de rutas y authorization guards

### Ticket Management

- Creación y gestión de tickets
- Workflow de estados
- Gestión de prioridades
- Comentarios internos e historial de actividad

### AI Assistance

- Clasificación automática de tickets
- Sugerencia automática de prioridad
- Resumen automático de tickets
- Generación asistida de respuestas

### Audit Logging

- Registro de acciones
- Historial de actividad de usuarios
- Logs de cambios en tickets

### Dashboard

- Vista general de tickets abiertos
- Monitoreo de tickets críticos
- Métricas operativas básicas

---

## Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Redis

### Infrastructure

- Docker
- Docker Compose
- GitHub Actions
- Swagger / OpenAPI

### AI

- Integración con OpenAI API

---

## Architecture

El proyecto sigue una arquitectura de monolito modular utilizando un enfoque feature-first.

El backend está organizado en módulos de negocio aislados para mejorar mantenibilidad, extensibilidad y separación modular sin introducir complejidad innecesaria de sistemas distribuidos.

El proyecto evita intencionalmente la complejidad de microservicios en favor de una arquitectura modular monolítica mantenible.

### Architecture Principles

- Organización modular feature-first
- Servicios compartidos de infraestructura
- Validación basada en DTOs
- Manejo centralizado de excepciones
- Autorización RBAC
- Documentación API basada en OpenAPI
- Configuración basada en entornos

Más detalles de arquitectura estarán documentados en:

```bash
/docs/SYSTEM_ARCHITECTURE.md
````

---

## Project Structure

```bash
axondesk-ai/
│
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   ├── common/
│   │   ├── infrastructure/
│   │   ├── config/
│   │   └── main.ts
│   │
│   ├── prisma/
│   └── test/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── features/
│   │   ├── shared/
│   │   ├── widgets/
│   │   ├── entities/
│   │   └── services/
│
├── docs/
├── docker/
└── README.md
```

---

## Backend Modules

Separación inicial de módulos backend:

```bash
src/modules/

├── auth/
├── users/
├── tickets/
├── comments/
├── ai/
├── audit/
├── dashboard/
└── health/
```

---

## Security

* Autenticación JWT
* Hashing de contraseñas con bcrypt
* Autorización basada en roles
* Validación de DTOs mediante Validation Pipes
* Manejo centralizado de excepciones
* Configuración basada en entornos
* HTTP security headers

---

## Development Workflow

* Arquitectura feature-first
* Separación modular por features
* Conventional commits
* Validación basada en DTOs
* Validation Pipes
* Manejo centralizado de errores
* Workflow de migraciones con Prisma
* Servicios de infraestructura dockerizados
* Desarrollo type-safe con TypeScript

---

## API Documentation

La documentación Swagger estará disponible en:

```bash
http://localhost:3000/api/docs
```

---

## Environment Variables

Variables de entorno principales:

```env
# Backend
DATABASE_URL=
REDIS_URL=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

OPENAI_API_KEY=

# Frontend
NEXT_PUBLIC_API_URL=
```

---

## Installation

### Clonar repositorio

```bash
git clone https://github.com/yourusername/axondesk-ai.git
```

### Instalar dependencias

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Levantar servicios de infraestructura

```bash
docker-compose up -d
```

### Ejecutar backend

```bash
npm run start:dev
```

### Ejecutar frontend

```bash
npm run dev
```

---

## Technical Highlights

* Arquitectura modular monolítica
* Sistema de autorización RBAC
* Estrategia Access Token + Refresh Token
* Workflows asistidos por IA
* Integración con Prisma ORM
* Infraestructura dockerizada
* Documentación OpenAPI con Swagger
* Desarrollo full stack type-safe

---

## Screenshots

Las capturas y previews de interfaz serán añadidas durante la implementación.

---

## Future Improvements

* Notificaciones por email
* Automatización SLA
* Integración con base de conocimiento asistida por IA
* Analíticas avanzadas
* Automatización de asignación de tickets
* Rate limiting y protección contra abuso
* Procesamiento de tareas en background

---

## Status

Fase actual:

```txt
Architecture & initial backend setup
```

---

## License

MIT License.

```
```
