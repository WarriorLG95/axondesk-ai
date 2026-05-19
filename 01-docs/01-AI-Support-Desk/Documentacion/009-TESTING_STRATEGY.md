# Estrategia de Pruebas - AxonDesk AI

## Objetivos
Garantizar la estabilidad de las reglas de negocio críticas y prevenir regresiones en el flujo de soporte impulsado por IA.

## Pirámide de Pruebas
1.  **Pruebas Unitarias (60%):** Centradas en servicios y lógica de dominio. Uso de **Jest**.
2.  **Pruebas de Integración (30%):** Verificación de la interacción con la base de datos (Prisma) y APIs externas.
3.  **Pruebas E2E (10%):** Flujos críticos de usuario (ej: creación de ticket y login). Uso de **Cypress** o **Playwright**.

## Herramientas
*   **Jest:** Framework principal de pruebas.
*   **Supertest:** Para pruebas de integración de endpoints.
*   **Prisma Client Rust:** Para bases de datos efímeras en pruebas.

## Reglas de Testing
*   No se permiten pruebas que dependan de la red externa (usar Mocks para OpenAI).
*   Las pruebas deben ser independientes y repetibles.
*   El código de infraestructura (controladores, guards) debe tener al menos pruebas de integración básicas.

## Prioridades de Cobertura
1.  Lógica de autenticación y autorización (RBAC).
2.  Ciclo de vida del ticket (transiciones de estado).
3.  Cálculo de prioridades y clasificación.
4.  Validación de DTOs.
