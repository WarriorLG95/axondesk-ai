# Module Boundaries - AxonDesk AI

## Overview

Este documento define las responsabilidades de cada módulo para evitar acoplamiento excesivo y mantener separación clara entre módulos.

---

## Auth Module

* **Puede:** Autenticar usuarios, emitir tokens, refrescar sesiones y validar contraseñas.
* **No puede:** Gestionar información de negocio relacionada con usuarios.

---

## Users Module

* **Puede:** Gestionar perfiles, roles y metadatos de usuario.
* **No puede:** Emitir tokens JWT o gestionar tickets o comentarios.

---

## Tickets Module

* **Puede:** Gestionar creación de tickets, estados, prioridades, comentarios y asignaciones.
* **No puede:** Ejecutar lógica de autenticación.

---

## AI Module

* **Puede:** Analizar texto, sugerir categorías y prioridades, generar resúmenes y sugerencias automatizadas.
* **No puede:** Persistir cambios directamente en el módulo de tickets.

---

## Audit Module

* **Puede:** Registrar eventos críticos y acciones sensibles.
* **No puede:** Interrumpir flujos principales de negocio o modificar registros existentes.

---

## Dependency Rules

1. Los módulos de negocio (Tickets, Users) pueden depender de módulos compartidos (Common, Audit).
2. Las dependencias circulares están estrictamente prohibidas.
3. Los módulos deben comunicarse mediante servicios claramente definidos.
4. Ningún módulo debe acceder directamente a la lógica interna de otro módulo.