# Panini Album API - Mundial 2026 ⚽🏆

API RESTful para el álbum digital Panini del Mundial de Fútbol 2026.

## 📋 Descripción

Esta API permite gestionar selecciones de fútbol y sus jugadores con todas las estadísticas necesarias para el álbum digital Panini.

## ✨ Características

### Selecciones (Teams)
- ✅ Listar todas las selecciones con paginación
- ✅ Ver detalles de una selección (por ID, slug o país)
- ✅ Crear nuevas selecciones
- ✅ Actualizar información de selecciones
- ✅ Eliminar selecciones
- **Campos incluidos:**
  - País
  - Confederación (CONMEBOL, CONCACAF, UEFA, CAF, AFC, OFC)
  - Número de títulos mundiales
  - URL del escudo

### Jugadores (Players)
- ✅ Listar todos los jugadores con paginación
- ✅ Ver detalles de un jugador
- ✅ Listar jugadores por selección
- ✅ Crear nuevos jugadores
- ✅ Actualizar información de jugadores
- ✅ Eliminar jugadores
- **Campos incluidos:**
  - Nombre, Edad, Equipo de club, URL de imagen
  - Estadísticas: Dribling, Velocidad, Regate, Tiro, Pase, Defensa, Físico

## 🚀 Instalación

\`\`\`bash
# Instalar dependencias
npm install

# Configurar variables de entorno
# Ya existe el archivo .env configurado
\`\`\`

## 🐳 Configuración de Base de Datos

### Iniciar PostgreSQL con Docker

\`\`\`bash
# Iniciar contenedor de base de datos
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener contenedor
docker-compose down
\`\`\`

La base de datos estará disponible en `localhost:5433`

## ▶️ Ejecución

\`\`\`bash
# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod
\`\`\`

**La API estará disponible en:** `http://localhost:3001/api`

## 📚 Documentación API (Swagger)

Una vez iniciada la aplicación, la documentación interactiva está disponible en:

### 🔗 **http://localhost:3001/api/docs**

## 🛣️ Endpoints Principales

### Teams
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/teams` | Listar selecciones (?limit=10&offset=0) |
| GET | `/api/teams/:term` | Obtener selección por ID/slug/país |
| POST | `/api/teams` | Crear selección |
| PATCH | `/api/teams/:id` | Actualizar selección |
| DELETE | `/api/teams/:id` | Eliminar selección |

### Players
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/players` | Listar jugadores (?limit=10&offset=0) |
| GET | `/api/players/:id` | Obtener jugador por ID |
| GET | `/api/players/team/:teamId` | Jugadores de una selección |
| POST | `/api/players` | Crear jugador |
| PATCH | `/api/players/:id` | Actualizar jugador |
| DELETE | `/api/players/:id` | Eliminar jugador |

## 🔧 Tecnologías

- **NestJS 10** - Framework Node.js
- **TypeORM** - ORM para TypeScript
- **PostgreSQL 14.3** - Base de datos
- **Swagger/OpenAPI** - Documentación API
- **Class Validator** - Validación de DTOs
- **Docker** - Contenedorización

## 📝 Autor

Proyecto desarrollado para la materia de Desarrollo Web Full Stack
