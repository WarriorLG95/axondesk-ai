````md id="hy4v2p"
# API Standards - AxonDesk AI

## REST Principles

Todos los endpoints deben seguir una estructura orientada a recursos y utilizar métodos HTTP estándar.

* `GET`: Recuperar datos.
* `POST`: Crear nuevos recursos.
* `PUT/PATCH`: Actualizar recursos existentes.
* `DELETE`: Eliminar recursos.
* Evitar verbos en rutas.

Ejemplo correcto:

```txt
/api/v1/tickets
```

Ejemplo incorrecto:

```txt
/api/v1/getTickets
```

---

## Versionado

La API utiliza versionado por URL para mantener compatibilidad hacia atrás.

* URL Base: `/api/v1`

---

## Formato de Respuesta

La API utiliza una estructura JSON consistente para todas las respuestas.

### Respuesta Exitosa

```json
{
  "success": true,
  "data": {},
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  },
  "timestamp": "2026-05-11T10:00:00Z"
}
```

### Respuesta de Error

```json
{
  "success": false,
  "error": {
    "code": "TICKET_NOT_FOUND",
    "message": "El ticket solicitado no existe.",
    "statusCode": 404,
    "timestamp": "2026-05-11T10:00:00Z"
  }
}
```

---

## Pagination

Paginación estandarizada para todos los endpoints de listado.

* Parámetros de consulta: `?page=1&limit=10`
* Límite máximo recomendado: `limit=100`
* La respuesta debe incluir un objeto `meta` con página actual, límite y total de resultados.

---

## Errores de Validación

Cuando un payload falla la validación (`400 Bad Request`), la respuesta debe incluir detalles específicos de validación.

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Bad Request",
    "statusCode": 400,
    "details": [
      {
        "field": "email",
        "issue": "Debe ser un correo electrónico válido"
      }
    ]
  }
}
```

---

## Authentication

* Utilizar Bearer Authentication con JWT.
* Cabecera requerida:

```txt
Authorization: Bearer <token>
```

* Los endpoints protegidos deben requerir JWT válido.

---

## Rate Limiting

Para prevenir abuso y sobrecarga:

* Endpoints públicos: `100 requests / 15 min`
* Endpoints de autenticación: `20 requests / 15 min`
* Endpoints de IA: límites específicos según consumo.

---

## HTTP Status Codes

* `200` - OK
* `201` - Created
* `400` - Bad Request
* `401` - Unauthorized
* `403` - Forbidden
* `404` - Not Found
* `409` - Conflict
* `500` - Internal Server Error

---

## Naming Conventions

* Utilizar kebab-case en rutas.
* Utilizar nombres plurales para recursos.

Ejemplos:

```txt
/api/v1/tickets
/api/v1/audit-logs
```

---

## API Security

* Validación global de payloads
* Sanitización básica de entrada
* Manejo centralizado de excepciones
* Validación mediante DTOs
* Configuración basada en entornos
* Rate limiting global
* Helmet security headers
````
