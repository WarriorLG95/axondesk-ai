# Reporte de Ajustes - Fase 3

Este documento detalla los ajustes realizados sobre la implementación inicial de la Fase 3, centrados en mejorar la robustez de la autenticación y la calidad del código en el servicio de autenticación.

## Ajustes en Código (Auth Service & Auth Controller)

### Auth Service
1.  **Normalización de Email:** Se centralizó la normalización de correos electrónicos en un método privado `normalizeEmail` que aplica `toLowerCase().trim()`. Esto asegura consistencia en el registro y login, evitando duplicados por casing o espacios.
2.  **Tipos de Retorno Explícitos:** Se implementó la interfaz `AuthResponse` para tipar formalmente las respuestas de `register` y `login`, garantizando un contrato de datos claro.
3.  **Refactorización de JWT:** Se extrajo la generación de Access Tokens al método privado `generateAccessToken(user: User)`, centralizando la generación del payload y firma JWT, facilitando futuras expansiones.
4.  **Uso de Entidades Prisma:** Se utiliza el tipo `User` de `@prisma/client` para la inyección del objeto completo en el generador de tokens, mejorando la mantenibilidad.
5.  **Flujo de Registro Consistente:** El proceso de registro utiliza el email normalizado para invocar internamente al método de login tras una creación exitosa.

### Auth Controller
1.  **DTO de Respuesta Swagger:** Se creó `AuthResponseDto` utilizando decoradores de `@nestjs/swagger` (`@ApiProperty`) para documentar correctamente la estructura de respuesta en la UI de Swagger. Se evitó el uso de interfaces para este propósito.
2.  **Tipos de Retorno Explícitos:** Se añadieron tipos de retorno `Promise<AuthResponseDto>` en los métodos `register` y `login` del controlador.
3.  **Mejora de Documentación API:** Se integró el parámetro `type: AuthResponseDto` en los decoradores `@ApiResponse`, permitiendo que Swagger genere esquemas de respuesta precisos para los endpoints de autenticación.


### Auth Module & JWT Strategy

#### Auth Module
1.  **Validación Estricta de Entorno:** Se reemplazó `configService.get` por `configService.getOrThrow` al recuperar `JWT_ACCESS_SECRET` en la configuración de `JwtModule`. Esto garantiza que la aplicación no inicie si falta esta variable crítica, siguiendo un patrón de "fail-fast".

#### JWT Strategy
1.  **Inyección Readonly:** Se añadió el modificador `private readonly` al `ConfigService` en el constructor de la estrategia.
2.  **Validación de Secreto:** Se implementó `getOrThrow` para asegurar la presencia del secreto JWT durante la inicialización de la estrategia.
3.  **Interfaz de Usuario Autenticado:** Se creó la interfaz `JwtUser` para tipar formalmente el objeto que Passport inyectará en el request tras una validación exitosa.
4.  **Validación Asíncrona:** El método `validate` se convirtió en asíncrono (`async`) y se añadió el tipo de retorno `Promise<JwtUser>`, preparando el terreno para futuras validaciones contra base de datos (como verificación de estado activo o revocación de tokens).

#### JWT Auth Guard
1.  **Inyección Readonly:** Se añadieron los modificadores `private readonly` a todas las dependencias del constructor (`JwtService`, `Reflector`, `ConfigService`).
2.  **Validación Estricta:** Se utiliza `getOrThrow` para asegurar la presencia del secreto JWT durante la verificación asíncrona.
3.  **Centralización de Contratos:** Se extrajo la interfaz `JwtPayload` a un archivo compartido (`interfaces/jwt-payload.interface.ts`), eliminando definiciones redundantes y asegurando consistencia entre el Guard y la Estrategia.
4.  **Tipado de Request:** Se creó la interfaz `AuthenticatedRequest` para tipar formalmente el objeto `request` de Express que contiene al usuario autenticado, mejorando la seguridad de tipos en la capa de infraestructura.

#### Roles Guard
1.  **Inyección Readonly:** Se añadió el modificador `private readonly` al `Reflector`.
2.  **Desacoplamiento de Contratos:** Se eliminó la importación redundante de `JwtPayload` desde el guard de autenticación, sustituyéndola por la interfaz centralizada `AuthenticatedRequest`.
3.  **Protección de Rutas Públicas:** Se añadió una verificación redundante de `IS_PUBLIC_KEY` para asegurar que el guard de roles no bloquee accidentalmente endpoints marcados como públicos cuando se ejecutan como guards globales.
4.  **Helper de Validación:** Se extrajo la lógica de comparación de roles al método privado `hasRequiredRole`, mejorando la legibilidad del flujo principal.

#### Decoradores
1.  **Tipado Fuerte de Roles:** Se creó `backend/src/modules/auth/enums/role.enum.ts` para centralizar los roles disponibles (`ADMIN`, `AGENT`, `USER`). El decorador `@Roles` fue actualizado para aceptar únicamente valores de este Enum, eliminando el uso de strings genéricos y mejorando la seguridad de tipos en los controladores.

## Ajustes en Código (Users Module)

### Users Service
1.  **Inyección Readonly:** Se añadió el modificador `private readonly` al `PrismaService`.
2.  **Soporte para Soft Delete (Optimizado):** Se restauró el uso de `findUnique` en `findByEmail` y `findOneById` para aprovechar los índices únicos de la base de datos. El filtrado de usuarios eliminados se realiza mediante una validación manual de `deleted_at` en la capa de servicio, garantizando que los registros marcados como eliminados no sean devueltos ni puedan autenticarse.
3.  **Semántica de Métodos:** Se renombró `findOneByEmail` a `findByEmail` para reflejar con mayor precisión su comportamiento (devolver null si no se encuentra el registro, sin lanzar excepción).

### DTOs (Data Transfer Objects)
1.  **Login DTO:**
    *   Se aplicaron aserciones de asignación definitiva (`!`) para compatibilidad con `strictPropertyInitialization`.
    *   Se eliminó `@IsNotEmpty` en el campo `email` por ser redundante con `@IsEmail`.
    *   Se integró `@Transform(({ value }) => value?.trim())` para sanitizar la entrada de correo electrónico desde la capa de validación.
2.  **Register DTO:**
    *   Se aplicaron aserciones de asignación definitiva (`!`) para compatibilidad con `strict mode`.
    *   Se eliminó `@IsNotEmpty` en el campo `email` (redundante con `@IsEmail`).
    *   Se integró `@Transform` para sanitizar el email.
    *   Se reemplazó `Record<string, any>` por `Record<string, unknown>` en `profile_data` para evitar el uso de `any` y se añadió `@IsObject()` para mayor seguridad en la validación.

### Configuración Global
1.  **Centralización de JWT (Refinamiento Enterprise):** Se creó `backend/src/config/jwt.config.ts` utilizando un patrón de factory (`createJwtConfig`) con tipado explícito `JwtModuleOptions`. Se externalizó el tiempo de expiración del token a la variable de entorno `JWT_ACCESS_EXPIRES_IN`, eliminando valores hardcodeados y permitiendo una gestión de sesiones dinámica y profesional.

---
*Este reporte complementa al Informe de Implementación de la Fase 3.*
