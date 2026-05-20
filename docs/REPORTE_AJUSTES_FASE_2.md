# Reporte de Ajustes - Fase 2

Este documento detalla los ajustes realizados sobre la implementación inicial de la Fase 2, con el fin de alinear la documentación y el código con los estándares de precisión y calidad técnica requeridos.

## Ajustes en Documentación

1.  **Clarificación de Auditoría:** Se actualizó la descripción de la tabla `audit_logs` de "tabla inmutable" a "tabla de auditoría de acciones críticas", reflejando mejor su propósito funcional.
2.  **Semplificación de Relaciones:** Se eliminaron menciones a "estrategias de integridad referencial" adicionales, aclarando que la integridad se mantiene mediante foreign keys y referencias tipadas nativas de Prisma.
3.  **Refinamiento de Términos:** Se eliminaron términos como "optimizado" y "gestión moderna" para mantener un tono técnico y factual.
4.  **Estado de Migraciones:** Se especificó explícitamente que las migraciones están preparadas en el esquema pero no han sido ejecutadas, a la espera de la disponibilidad del entorno PostgreSQL.
5.  **Configuración de Prisma:** Se ajustó la descripción para destacar el uso de `prisma.config.ts` como herramienta para desacoplar la configuración de la fuente de datos.

## Ajustes en Código (Auth Service & Database Service)

1.  **Inyección de Dependencias (Auth):** Se cambiaron todos los modificadores de acceso en el constructor a `private readonly`.
2.  **Limpieza de Dependencias (Auth):** Se eliminó `ConfigService` al no ser utilizado en el servicio actual.
3.  **Operadores de Coalescencia (Auth):** Se reemplazó el uso del operador OR (`||`) por el operador de coalescencia nula (`??`) para el manejo de `profile_data`.
4.  **Extracción de Constantes (Auth):** Se movió el valor de salt para bcrypt a una constante `SALT_ROUNDS`.
5.  **Validación de Usuario (Auth):** Se implementó una verificación obligatoria de la propiedad `is_active` durante el proceso de login.
6.  **Refinamiento de PrismaService:** Se aplicó el uso de tipos de retorno explícitos (`Promise<void>`) en los métodos de ciclo de vida `onModuleInit` y `onModuleDestroy`, asegurando compatibilidad con TypeScript estricto. Se omitió el uso de `override` ya que estos métodos implementan interfaces de NestJS y no sobreescriben métodos de la clase base `PrismaClient`.
7.  **Configuración de TypeScript:** Se añadió la opción `"ignoreDeprecations": "5.0"` en `tsconfig.json` para silenciar la advertencia de desuso de `baseUrl`, preparando el proyecto para futuras versiones del compilador y manteniendo la estabilidad del entorno de desarrollo.

---
*Este reporte complementa al Informe de Implementación de la Fase 2.*
