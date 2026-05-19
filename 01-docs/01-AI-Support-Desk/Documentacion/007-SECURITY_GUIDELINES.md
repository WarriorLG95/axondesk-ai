# Security Guidelines - AxonDesk AI

## JWT Strategy

### Access Token

* Utilizado para autenticación de requests.
* Tiempo de expiración recomendado: `15 minutos`.
* Contiene información mínima de autenticación (`userId`, `role`).

### Refresh Token

* Utilizado para renovación de sesiones.
* Almacenado mediante cookies HTTP-only y seguras.
* Tiempo de expiración recomendado: `7 días`.
* Tokens revocados deben invalidarse mediante Redis o almacenamiento persistente.

---

## Password Hashing

* Utilizar `bcrypt` para hashing de contraseñas.
* Configuración recomendada: `12 salt rounds`.
* Nunca almacenar contraseñas en texto plano.
* El hashing debe ejecutarse exclusivamente en el backend.

---

## Role-Based Access Control (RBAC)

Roles iniciales del sistema:

* `ADMIN`
* `AGENT`
* `USER`

Los permisos deben restringir:

* Gestión de usuarios
* Acceso a tickets
* Acceso a audit logs
* Acceso a funcionalidades asistidas por IA

---

## Input Validation

* Todos los payloads deben validarse mediante DTOs y `class-validator`.
* Nunca confiar en datos enviados por el cliente.
* Validación y sanitización de datos externos.
* Evitar consultas SQL crudas.
* Utilizar Prisma ORM para reducir riesgos de SQL Injection.

---

## Security Headers

La aplicación debe utilizar headers de seguridad mediante `Helmet`.

Headers recomendados:

* `Content-Security-Policy`
* `X-Frame-Options`
* `X-Content-Type-Options`
* `Referrer-Policy`

---

## Environment Variables

* Nunca almacenar secretos directamente en el código fuente.
* Utilizar archivos `.env` para desarrollo local.
* Secretos de producción deben gestionarse fuera del repositorio.
* Variables sensibles:
  * JWT secrets
  * Database credentials (DATABASE_URL)
  * OpenAI API keys (OPENAI_API_KEY)
  * Redis credentials (REDIS_URL)

---

## Rate Limiting

La API debe implementar limitación de solicitudes para prevenir:

* abuso de endpoints
* fuerza bruta
* sobrecarga de solicitudes

Límites recomendados:

* Auth endpoints → `20 requests / 15 min`
* Public endpoints → `100 requests / 15 min`

---

## Audit Logging

El sistema debe registrar eventos críticos de seguridad:

* Inicio de sesión
* Intentos fallidos de autenticación
* Cambios de contraseña
* Actualización de roles
* Revocación de tokens
* Acciones administrativas críticas

Los logs deben incluir:

* Usuario
* Acción ejecutada
* Dirección IP
* Timestamp

---

## General Security Practices

* Utilizar HTTPS en producción
* Nunca exponer stack traces al cliente
* Validar autorización en cada endpoint protegido
* Mantener dependencias actualizadas
* Evitar exponer información sensible en logs
* Centralizar manejo de excepciones
* Deshabilitar `X-Powered-By`