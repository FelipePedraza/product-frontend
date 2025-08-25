# Product Frontend

Frontend de Angular para la gestión de productos.

## Requisitos Previos

- Node.js (versión 18 o superior)
- Angular CLI
- Backend Spring Boot ejecutándose en `http://localhost:8080`

## Instalación

1. Instalar dependencias:
```bash
npm install
```

## Desarrollo

1. Asegúrate de que el backend esté ejecutándose en `http://localhost:8080`

2. Ejecuta el frontend en modo desarrollo:
```bash
npm start
```

El frontend estará disponible en `http://localhost:4200`

## Rutas Disponibles

- `/` - Redirige a `/productos`
- `/productos` - Lista de productos
- `/**` - Redirige a `/productos`

## Estructura del Proyecto

- `src/app/components/` - Componentes de la aplicación
- `src/app/services/` - Servicios para comunicación con la API
- `src/app/models/` - Interfaces y modelos de datos
- `src/environments/` - Configuración de entornos

## Configuración

El proyecto está configurado para usar un proxy durante el desarrollo, que redirige las llamadas `/api/*` al backend en `http://localhost:8080`.
