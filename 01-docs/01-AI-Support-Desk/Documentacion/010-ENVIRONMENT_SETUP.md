# Configuración del Entorno - AxonDesk AI

## Requisitos Previos
*   **Node.js:** v18 o superior.
*   **Docker & Docker Compose:** Para base de datos y caché.
*   **NPM o PNPM:** Gestor de paquetes.

## Pasos de Instalación

### 1. Clonar y Preparar
```bash
git clone <repositorio>
cd axon-desk-ai
cp .env.example .env
```

### 2. Levantar Infraestructura
```bash
docker-compose up -d
```
*Esto iniciará los contenedores de PostgreSQL y Redis.*

### 3. Instalar Dependencias
```bash
npm install
```

### 4. Configurar Base de Datos
```bash
npx prisma migrate dev
npx prisma db seed
```

### 5. Iniciar Aplicación
*   **Backend:** `npm run start:dev` (en `/api`)
*   **Frontend:** `npm run dev` (en `/client`)

## Variables de Entorno Clave
*   `DATABASE_URL`: Conexión a Postgres.
*   `JWT_SECRET`: Secreto para tokens de acceso.
*   `OPENAI_API_KEY`: Clave para funciones de IA.
*   `REDIS_URL`: Conexión a Redis.

## Scripts Útiles
*   `npm run lint`: Ejecuta el linter.
*   `npm run test`: Ejecuta las pruebas unitarias.
*   `npx prisma studio`: Interfaz visual para la base de datos.
