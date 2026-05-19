# Registro de Decisiones de Arquitectura (ADR) - AxonDesk AI

Este documento registra las decisiones técnicas significativas, sus motivos y el contexto en el que se tomaron.

## ADR-001: Uso de Monolito Modular en lugar de Microservicios
*   **Estado:** Aceptado.
*   **Contexto:** Se requiere una arquitectura que permita separar dominios de negocio pero sin la complejidad operativa de los microservicios para un MVP.
*   **Decisión:** Implementar un Monolito Modular utilizando los módulos nativos de NestJS.
*   **Consecuencias:** Desarrollo más rápido, despliegue simplificado, pero requiere disciplina para mantener los límites de los módulos.

## ADR-002: Elección de Prisma como ORM
*   **Estado:** Aceptado.
*   **Contexto:** Necesitamos seguridad de tipos de extremo a extremo y migraciones fáciles de gestionar.
*   **Decisión:** Utilizar Prisma ORM por su excelente integración con TypeScript y su motor de generación de tipos.
*   **Consecuencias:** Dependencia del ecosistema Prisma, pero aumento significativo en la velocidad de desarrollo y calidad del código.

## ADR-003: Estrategia de Autenticación de Doble Token
*   **Estado:** Aceptado.
*   **Contexto:** Se busca un equilibrio entre seguridad y experiencia de usuario para un entorno SaaS.
*   **Decisión:** Usar un Access Token de corta duración (en memoria/header) y un Refresh Token de larga duración (en cookie HttpOnly).
*   **Consecuencias:** Mayor protección contra XSS y CSRF, aunque requiere lógica adicional en el cliente para gestionar la renovación.

## ADR-004: Integración Directa con la API de OpenAI (sin Wrappers)
*   **Estado:** Aceptado.
*   **Contexto:** Mantener el control total sobre los prompts y reducir dependencias innecesarias.
*   **Decisión:** Usar el SDK oficial de OpenAI directamente en un módulo dedicado.
*   **Consecuencias:** Requiere mayor gestión manual de prompts, pero evita limitaciones de librerías de terceros.
