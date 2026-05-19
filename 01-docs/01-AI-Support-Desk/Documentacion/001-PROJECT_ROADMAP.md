# Project Roadmap - AxonDesk AI

## Overview

Este roadmap define las etapas principales de implementación del proyecto.

---

## Phase 1 — Foundation

* Configuración inicial del monorepo
* Dockerización del entorno (PostgreSQL, Redis)
* Inicialización de proyectos NestJS y Next.js
* Configuración de Prisma y esquema inicial
* Implementación de logging estructurado
* Implementación de filtros globales de excepciones
* Configuración de Validation Pipes
* Configuración base de variables de entorno
* Configuración inicial de Swagger/OpenAPI

---

## Phase 2 — Authentication & RBAC

* Implementación de JWT (Access & Refresh Tokens)
* Registro e inicio de sesión
* Implementación de roles (ADMIN, AGENT, USER)
* Protección de rutas y endpoints
* Guards y decorators personalizados
* Persistencia de refresh tokens

---

## Phase 3 — Ticket Management

* Implementación de CRUD de tickets
* Gestión de estados y prioridades
* Sistema de comentarios internos
* Asignación de agentes
* Historial de actividad
* Audit logging de acciones críticas

---

## Phase 4 — AI Integration

* Clasificación automática de tickets
* Generación automática de resúmenes
* Sugerencias de respuesta para agentes
* Integración desacoplada con OpenAI API

---

## Phase 5 — Dashboard & Metrics

* Métricas operativas básicas
* Dashboard administrativo
* Vistas especializadas por rol
* Visualización de tickets prioritarios

---

## Out of Scope (MVP)

* Automatización avanzada de SLA
* Soporte multi-tenant
* Aplicación móvil nativa
* Integraciones externas (Slack, WhatsApp)
* Microservices
* WebSockets en tiempo real

---

## Current Status

```txt
Foundation phase in progress