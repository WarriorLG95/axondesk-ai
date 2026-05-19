# PLAN DE IMPLEMENTACIÓN — AXONDESK AI

---

# OBJETIVO GENERAL

Construir un SaaS de soporte moderno, mantenible y profesional utilizando:

* NestJS
* Next.js
* Prisma
* PostgreSQL
* OpenAI API

El objetivo NO es crear:

* arquitectura extrema,
* sistemas distribuidos,
* microservices,
* infraestructura compleja.

El objetivo es:

```txt id="w5x2qp"
un SaaS limpio, terminado, deployado y profesional
```

---

# PRINCIPIOS DEL PROYECTO

Durante todo el desarrollo:

* mantener scope controlado,
* evitar sobreingeniería,
* construir vertical slices,
* priorizar mantenibilidad,
* deployar temprano,
* evitar rediseños constantes.

La arquitectura debe mantenerse:

```txt id="x8q4wr"
simple modular architecture
```

NO:

```txt id="p3m7zx"
ultimate architecture
```

---

# FASE 1 — FOUNDATION

Objetivo:
dejar la base técnica estable para desarrollo real.

Todavía NO construir features complejas.

---

## Repository Structure

Usar estructura fullstack simple:

```txt id="z4x9qp"
axondesk-ai/
├── backend/
├── frontend/
├── docs/
├── docker/
```

NO implementar todavía:

* Turborepo
* Nx
* workspaces
* shared packages

---

## Backend Initialization

Inicializar:

* NestJS
* TypeScript
* Prisma
* PostgreSQL

Instalar:

* class-validator
* class-transformer
* @nestjs/config
* @nestjs/swagger
* passport
* passport-jwt
* bcrypt
* helmet
* @nestjs/throttler

---

## Frontend Initialization

Inicializar:

* Next.js
* TypeScript
* Tailwind CSS
* shadcn/ui

Configurar:

* dark theme
* layout base
* routing
* estructura modular simple

NO construir UI compleja todavía.

---

## Environment Strategy

Configurar desde el inicio:

```txt id="n2q7wr"
.env
.env.example
```

Agregar validación de variables usando:

* Joi
  o
* Zod

Variables mínimas:

```txt id="f8x1qp"
DATABASE_URL
JWT_ACCESS_SECRET
OPENAI_API_KEY
```

---

## Code Quality Setup

Configurar:

* ESLint
* Prettier
* strict mode TypeScript
* lint scripts

Opcional después:

* Husky
* lint-staged

---

## Docker Setup

Inicialmente levantar únicamente:

* PostgreSQL

Redis puede esperar.

---

## Backend Global Configuration

Implementar:

* ValidationPipe global
* ExceptionFilter global
* Helmet
* Swagger
* ConfigModule
* CORS
* structured logging

Usar:

* logger estructurado NestJS,
* Pino,
* o Winston.

NO usar:

```txt id="m7q2wr"
console.log
```

---

## Swagger

Implementar Swagger temprano,
pero sin sobreinvertir tiempo.

Usar únicamente:

* decorators básicos,
* DTOs documentados,
* endpoints principales.

---

# FASE 2 — DATABASE & PRISMA

Objetivo:
tener persistencia estable y estructura de datos funcional.

---

## Prisma Setup

Configurar:

```txt id="g5x9wr"
users
tickets
comments
audit_logs
refresh_tokens
```

`comments` debe mantenerse como subestructura del módulo de tickets.
NO crear módulo independiente complejo.

---

## Initial Migration

```bash id="d2x8qp"
npx prisma migrate dev
```

---

## Seed Data

Crear usuarios iniciales:

* ADMIN
* AGENT
* USER

Muy importante para testing rápido.

---

## Audit Logs

Implementar desde esta fase.

Registrar:

* login,
* ticket creation,
* status updates,
* role changes.

NO dejar auditoría para el final.

---

# FASE 3 — AUTH MVP

Objetivo:
autenticación funcional rápida y estable.

NO complicar auth demasiado temprano.

---

## Primera Iteración

Implementar:

* register
* login
* JWT access token
* roles básicos

RBAC SIMPLE:

```txt id="v7m1qp"
ADMIN
AGENT
USER
```

NO implementar:

* ACL complejas
* permission matrices
* policies dinámicas

---

## Segunda Iteración

Agregar después:

* refresh token
* logout
* secure cookies
* token revocation

---

## Security

Implementar:

* bcrypt
* guards
* decorators
* role validation

---

## Deploy Temprano Backend

Después de auth funcional:

* deploy backend básico
* probar env vars
* probar Prisma
* probar builds
* probar networking

Deployment NO es fase final.

Debe hacerse temprano.

---

# FASE 4 — FRONTEND AUTH + LAYOUT

Objetivo:
ver producto funcionando rápidamente.

NO dejar frontend para el final.

---

## Construir

* login page
* register page
* dashboard layout
* sidebar
* navbar
* protected routes

---

## Deploy Temprano Frontend

Deployar:

* login
* dashboard básico

Validar:

* frontend builds
* API connection
* auth flow
* deployment pipeline

---

# FASE 5 — TICKETS MODULE

Core principal del sistema.

Aquí sí invertir tiempo.

---

## Backend

Implementar:

* create ticket
* list tickets
* ticket detail
* update status
* priorities
* assignment
* comments

---

## Audit Integration

Registrar automáticamente:

* creación,
* cambios de estado,
* asignaciones,
* comentarios.

---

## Frontend

Construir:

* tickets table
* ticket detail
* comments UI
* ticket forms

---

# FASE 6 — AI INTEGRATION

Solo cuando tickets ya funcionen correctamente.

La IA es enhancement,
NO core mágico del sistema.

---

## IA MVP

Implementar wrappers simples:

```txt id="j8q4wr"
classifyTicket()
generateSummary()
suggestPriority()
suggestResponse()
```

NO implementar:

* embeddings
* vector DB
* RAG
* agents
* fine tuning
* chatbots
* prompts complejos

El objetivo es demostrar:

```txt id="s4x9qp"
integración IA profesional
```

NO investigación IA.

---

# FASE 7 — DASHBOARD

Última fase funcional.

Mantener simple.

---

## Implementar

* open tickets
* critical tickets
* ticket counts
* métricas básicas

NO analytics complejos todavía.

---

# FASE 8 — TESTING BÁSICO

Objetivo:
demostrar cultura de testing sin sobreinvertir.

Regla principal:

```txt id="t7m2qp"
test critical flows only
```

---

## Unit Tests

Implementar algunos tests para:

* auth service
* tickets service

---

## E2E Tests

Implementar:

* auth flow
* ticket creation flow

NO buscar:

* 90% coverage
* TDD completo
* testing enterprise

---

# FASE 9 — POLISH FINAL

Última etapa.

---

## Completar

* screenshots
* README final
* Swagger básico completo
* documentación limpia
* datos demo
* loading states
* error states
* responsive fixes

---

# PRIORIDADES REALES

## MÁS IMPORTANTE

* scope controlado
* arquitectura clara
* mantenibilidad
* deploy funcional
* consistencia
* vertical slices

---

## MENOS IMPORTANTE

* microservices
* Kubernetes
* CQRS
* event-driven architecture
* Clean Architecture extrema
* DevOps complejo

Todavía NO se necesitas.

