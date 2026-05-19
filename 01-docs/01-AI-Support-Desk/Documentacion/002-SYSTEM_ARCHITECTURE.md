```md id="n5v2qx"
# System Architecture - AxonDesk AI

## Estilo Arquitectónico

El sistema está construido bajo un enfoque de **Monolito Modular**, manteniendo separación clara entre módulos.

* **Patrón:** Estructura orientada a características (Feature-First).
* **Metodología:** Arquitectura modular inspirada en principios DDD.

---

## Principios Core

1. **Separación de responsabilidades:** Cada módulo maneja su propia lógica, validación y acceso a datos.
2. **Flujo de request controlado:** Request → Guard → Controller → Service → Prisma ORM → Response.
3. **Bajo acoplamiento:** Los módulos deben minimizar dependencias directas entre sí.
4. **Alta cohesión:** La lógica relacionada con una funcionalidad específica debe mantenerse dentro de su módulo.

---

## Capas del Sistema

### 1. Capa de Presentación (Controllers / Pages)

Maneja requests HTTP, validación de entrada mediante DTOs y respuestas estandarizadas.

### 2. Capa de Aplicación (Services)

Contiene la lógica de negocio y orquesta el flujo de datos entre módulos e infraestructura.

### 3. Capa de Dominio (Tipos y contratos)

Define contratos internos, tipos compartidos y estructuras utilizadas por el sistema.

### 4. Capa de Infraestructura (Prisma / APIs Externas)

Maneja persistencia con PostgreSQL, caching con Redis e integraciones externas como OpenAI API.

---

## Módulos Principales

* **Módulo de Autenticación (Auth):** Estrategia JWT, Refresh Tokens y RBAC.
* **Módulo de Usuarios:** Gestión de perfiles y configuración de cuenta.
* **Módulo de Tickets:** Creación, gestión de ciclo de vida y comentarios.
* **Módulo de IA:** Integración con OpenAI para clasificación y sugerencias automatizadas.
* **Módulo de Auditoría:** Registro de acciones sensibles del sistema.

---

## Flujo de Datos

1. El cliente envía un request utilizando un DTO.
2. Los **Guards** verifican autenticación y autorización.
3. Los **Pipes** validan estructura y tipos del payload.
4. El **Controller** invoca el **Service** correspondiente.
5. El **Service** ejecuta lógica de negocio e interactúa con Prisma ORM.
6. El **Service** opcionalmente interactúa con servicios de IA.
7. Un **Interceptor** formatea la respuesta final.

---

## Estrategia de Seguridad

* **Autenticación:** Estrategia Access Token + Refresh Token.
* **Autorización:** RBAC implementado mediante Guards de NestJS.

---

## Estrategia de Escalabilidad

* **Escalabilidad horizontal:** El backend permite múltiples instancias detrás de un balanceador de carga.
* **Caching:** Redis para almacenamiento temporal y caching.
* **Procesamiento en background:** Las tareas relacionadas con IA deben optimizarse para evitar bloqueo de operaciones críticas.

---

## Architectural Goals

* Mantener bajo acoplamiento entre módulos
* Facilitar mantenibilidad y testing
* Centralizar validación y manejo de errores
* Mantener estructura consistente y mantenible
```
