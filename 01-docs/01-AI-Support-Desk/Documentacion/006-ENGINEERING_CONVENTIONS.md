# Engineering Conventions - AxonDesk AI

## Naming Conventions

* **Archivos y carpetas:** `kebab-case`  
  Ejemplo: `ticket.controller.ts`, `auth.service.ts`

* **Clases e interfaces:** `PascalCase`  
  Ejemplo: `CreateTicketDto`, `TicketService`

* **Variables, métodos y propiedades:** `camelCase`  
  Ejemplo: `getTicketById`, `isValid`

* **Constantes:** `UPPER_SNAKE_CASE`  
  Ejemplo: `MAX_RETRY_ATTEMPTS`

* **Tablas de base de datos:** `snake_case` y nombres en plural  
  Ejemplo: `audit_logs`, `refresh_tokens`

---

## Backend Structure

```txt
src/
├── modules/
│   ├── tickets/
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── types/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── tickets.module.ts
│
├── common/
│   ├── decorators/
│   ├── guards/
│   ├── filters/
│   ├── interceptors/
│   └── middleware/
│
├── config/
├── prisma/
└── main.ts
```

---

## DTO Standards

* Cada payload de solicitud debe tener una clase DTO.
* Uso obligatorio de `class-validator` para validación en tiempo de ejecución.
* Utilizar `@ApiProperty` para documentación Swagger.
* Nunca exponer entidades de base de datos directamente.

---

## API Standards

* Seguir principios RESTful.
* Los Controllers deben mantenerse delgados; la lógica de negocio reside en los Services.
* Utilizar códigos de estado HTTP estándar.

---

## Error Handling

* Nunca devolver errores crudos de base de datos al cliente.
* Utilizar un `ExceptionFilter` global para capturar y formatear errores.
* Los logs internos deben incluir stack trace, mientras el cliente recibe mensajes controlados.
* Nunca utilizar bloques try/catch innecesarios en controllers.

---

## Branch Strategy

* `main`
* `develop`
* `feature/*`
* `hotfix/*`

---

## Commit Convention

Seguir el estándar **Conventional Commits**:

* `feat:` Nueva funcionalidad
* `fix:` Corrección de errores
* `docs:` Cambios de documentación
* `refactor:` Refactorización sin cambios funcionales
* `test:` Agregar o actualizar pruebas
* `chore:` Tareas de mantenimiento

---

## Clean Code Rules

1. **SOLID:** Los principios deben aplicarse consistentemente.
2. **KISS:** Mantener soluciones simples y legibles.
3. **DRY:** Evitar duplicación innecesaria de lógica.
4. **Métodos enfocados:** Cada método debe enfocarse en una sola responsabilidad.
5. **Tipado seguro:** Evitar el uso de `any`. Utilizar configuración strict mode en TypeScript.

---

## Security Rules

* Nunca almacenar secretos en el repositorio
* Utilizar variables de entorno
* Validar todos los inputs
* Sanitizar datos externos
* Utilizar hashing seguro para contraseñas

---

## Logging Standards

* Utilizar logs estructurados
* Evitar `console.log` en producción
* Registrar errores críticos y eventos relevantes