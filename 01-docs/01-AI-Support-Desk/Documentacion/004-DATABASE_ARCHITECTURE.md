# Database Architecture - AxonDesk AI

## Database Engines

* **Base de Datos Principal:** PostgreSQL
* **Redis:** Caching y almacenamiento temporal

---

## ORM & Schema Management

* **Prisma:** Utilizado para acceso a base de datos con tipado seguro, migraciones y gestión de esquemas.

---

## Naming Conventions

* **Tablas:** `snake_case` y nombres en plural  
  Ejemplo: `users`, `tickets`

* **Columnas:** `snake_case`  
  Ejemplo: `first_name`, `is_active`

* **Claves foráneas:** `entity_id`  
  Ejemplo: `user_id`, `ticket_id`

---

## Core Entities

### users

```txt
id
email
password_hash
role
profile_data
is_active
created_at
updated_at
deleted_at
```

### tickets

```txt
id
title
description
status
priority
user_id
agent_id
category
created_at
updated_at
deleted_at
```

### comments

```txt
id
ticket_id
user_id
content
is_internal
created_at
```

### audit_logs

```txt
id
user_id
action
entity_type
entity_id
old_values
new_values
ip_address
created_at
```

### refresh_tokens

```txt
id
user_id
token_hash
expires_at
is_revoked
created_at
```

---

## Relationships

* Usuario → Tickets: Uno a Muchos
* Agente → Tickets: Uno a Muchos
* Ticket → Comentarios: Uno a Muchos
* Usuario → Comentarios: Uno a Muchos

---

## Audit Strategy

* Cada cambio crítico (actualización de estado, asignación, eliminación) debe registrarse en la tabla `audit_logs`.
* Es una tabla de auditoría de acciones críticas para mantener la trazabilidad del sistema.
* Los audit logs deben incluir actor, acción, entidad afectada y timestamp.

---

## Soft Deletes

* Las entidades críticas utilizan una marca de tiempo `deleted_at`.
* Los datos se filtran por defecto en las consultas para evitar exposición accidental de registros eliminados.

---

## Performance

* Índices en `email`, `status`, `priority` y claves foráneas.
* Índices en campos frecuentemente consultados.
* Middleware de Prisma para timestamps automáticos y filtrado de soft deletes.

---

## Future Considerations

* Background job processing
* Full-text search
* Database query optimization
* Read replicas si el crecimiento lo requiere