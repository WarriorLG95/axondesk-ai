# Flujo de Trabajo de Desarrollo - AxonDesk AI

## Estrategia de Ramas (Git Flow Simplificado)
*   **`main`:** Rama de producción. Solo código estable y probado.
*   **`develop`:** Rama de integración. Donde se fusionan las características terminadas.
*   **`feature/*`:** Ramas para nuevas funcionalidades (ej: `feature/ai-classification`).
*   **`fix/*`:** Ramas para corrección de errores (ej: `fix/auth-token-refresh`).

## Proceso de Desarrollo
1.  **Crear rama:** Desde `develop`, crear una rama con nombre descriptivo.
2.  **Implementar:** Seguir las convenciones de ingeniería y estándares de API.
3.  **Probar:** Ejecutar tests unitarios locales.
4.  **Commits:** Usar Conventional Commits (`feat:`, `fix:`, etc.).
5.  **Pull Request:** Abrir PR hacia `develop`.
6.  **Merge:** Usar `Squash and Merge` para mantener un historial limpio.

## Estándares de Revisión
*   El código debe pasar el Linter sin errores.
*   No debe haber secretos ni variables de entorno hardcodeadas.
*   Cada nueva funcionalidad debe incluir su correspondiente DTO y validación.

## Lanzamientos (Releases)
*   Se utilizarán etiquetas (tags) de versión siguiendo **Semantic Versioning** (ej: `v1.0.0`).
