# Dakota Cazadora - E-commerce de Bijouterie Italiana

## Descripción del Proyecto
Sitio web de e-commerce de lujo para "Dakota Cazadora", una marca de joyería artesanal italiana. El diseño es minimalista, elegante y transmite exclusividad.

## Stack Tecnológico

### Frontend
- **Next.js 15** - Framework React para aplicaciones web
- **Tailwind CSS 4** - Framework de CSS con configuración mediante `@theme`
- **React 19** - Biblioteca de UI

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web para Node.js
- **PostgreSQL** - Base de datos relacional
- **Drizzle ORM** - ORM para TypeScript/JavaScript

### Integraciones
- **Mercado Pago SDK** - Pasarela de pagos
- **bcryptjs** - Hashing de contraseñas
- **jsonwebtoken** - Autenticación JWT

## Paleta de Colores
- **Fondo Principal:** Crema (`#F5F5DC`)
- **Contenedores/Tarjetas:** Beige (`#E1C699`)
- **Acentos sutiles:** Marrón claro/Arena (`#D2B48C`)
- **Acentos secundarios:** Nude/Tono piel suave (`#FFE5B4`)
- **Texto y elementos importantes:** Marrón profundo (`#5C4033`)

## Tipografía
- **Títulos:** Playfair Display (Serif)
- **Cuerpo de texto:** Montserrat (Sans-serif)

## Estructura del Proyecto

```
/
├── components/           # Componentes React reutilizables
│   ├── Navbar.js        # Barra de navegación con autenticación
│   └── Footer.js        # Pie de página
├── context/             # Contextos de React
│   └── AuthContext.js  # Contexto de autenticación global
├── pages/               # Páginas de Next.js
│   ├── api/            # API Routes (proxies al backend)
│   │   ├── auth/       # Endpoints de autenticación
│   │   │   ├── login.js
│   │   │   └── registro.js
│   │   └── productos/  # Endpoints de productos
│   ├── _app.js         # Configuración global con AuthProvider
│   ├── _document.js    # Documento HTML personalizado
│   ├── index.js        # Página de inicio
│   ├── tienda.js       # Catálogo de productos
│   ├── login.js        # Página de inicio de sesión
│   ├── registro.js     # Página de registro
│   ├── perfil.js       # Página de perfil (protegida)
│   └── producto/[id].js # Página de detalle de producto
├── server/              # Backend Express
│   ├── index.js        # Servidor principal
│   ├── db.ts           # Configuración de base de datos
│   ├── middleware/     # Middlewares
│   │   └── auth.js     # Verificación JWT
│   └── routes/         # Rutas de la API
│       ├── productos.routes.js
│       ├── pagos.routes.js
│       └── auth.routes.js
├── shared/              # Código compartido
│   └── schema.ts       # Esquema de Drizzle ORM (usuarios, ordenes, productos)
├── styles/              # Estilos globales
│   └── globals.css     # CSS con Tailwind
└── drizzle.config.ts   # Configuración de Drizzle
```

## Endpoints API

### Autenticación
- `POST /api/auth/registro` - Registrar nuevo usuario (hashea password con bcrypt, retorna JWT)
- `POST /api/auth/login` - Iniciar sesión (valida credenciales, retorna JWT)

### Productos
- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener un producto específico

### Pagos (Mercado Pago)
- `POST /api/crear-preferencia-pago` - Crear preferencia de pago
- `POST /api/webhook-mercadopago` - Webhook para notificaciones de pago

## Páginas del Sitio

1. **Página de Inicio** (`/`)
   - Hero section con título y descripción
   - Galería de productos destacados
   - Sección sobre artesanía italiana
   - Navbar con Login/Registro o Perfil/Logout según estado de autenticación

2. **Tienda** (`/tienda`)
   - Catálogo completo de productos
   - Filtros por categoría (preparado para futuras implementaciones)
   - Ordenamiento de productos

3. **Detalle de Producto** (`/producto/[id]`)
   - Galería de imágenes del producto
   - Descripción detallada
   - Selector de cantidad
   - Botón "Añadir al Carrito"
   - Información de stock

4. **Login** (`/login`)
   - Formulario de inicio de sesión
   - Validación de credenciales
   - Redirección automática después de login exitoso

5. **Registro** (`/registro`)
   - Formulario de registro de usuario
   - Validación de campos
   - Redirección automática después de registro exitoso

6. **Perfil** (`/perfil`) - Ruta Protegida
   - Información del usuario
   - Placeholder para historial de pedidos
   - Redirección automática a login si no hay sesión activa

## Variables de Entorno Necesarias

```
DATABASE_URL=<url_de_postgresql>
SESSION_SECRET=<secret_para_jwt>
MERCADOPAGO_ACCESS_TOKEN=<token_de_mercado_pago>
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:3001
```

## Comandos Disponibles

```bash
# Frontend (Next.js)
npm run dev          # Iniciar servidor de desarrollo en puerto 5000
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción

# Base de Datos
npm run db:push      # Sincronizar esquema con la base de datos
npm run db:studio    # Abrir Drizzle Studio (GUI para la BD)

# Backend se ejecuta automáticamente via workflow
```

## Workflows Configurados

1. **Backend** - Puerto 3001
   - Comando: `node server/index.js`
   - Tipo: Console

2. **Frontend** - Puerto 5000
   - Comando: `npm run dev`
   - Tipo: Webview

## Sistema de Autenticación

### Implementación Completa ✅
- **Backend**: Rutas seguras de registro y login con bcrypt y JWT
- **Frontend**: Context de autenticación global con React Context API
- **Páginas**: Login, Registro y Perfil (protegida)
- **Navbar**: Dinámica según estado de autenticación
- **Base de Datos**: Tablas usuarios y ordenes con relaciones

### Flujo de Autenticación
1. Usuario se registra → Password hasheado con bcrypt → JWT generado (7 días)
2. Usuario inicia sesión → Validación con bcrypt.compare() → JWT generado
3. JWT almacenado en localStorage del navegador
4. Rutas protegidas verifican JWT antes de permitir acceso
5. Logout limpia localStorage y estado global

### Middleware de Protección
- `verificarToken`: Middleware para proteger rutas del backend
- Verifica JWT en header Authorization
- Agrega userId al request para uso en rutas protegidas

## Próximas Funcionalidades

- Carrito de compras funcional con persistencia
- Flujo completo de checkout con Mercado Pago
- Vincular órdenes con usuarios autenticados
- Historial de pedidos en el perfil
- Panel de administración
- Sistema de filtros y búsqueda avanzada
- Gestión de pedidos y estados de envío

## Notas de Desarrollo

- El proyecto usa Tailwind CSS 4 con sintaxis `@theme` en lugar de `tailwind.config.js`
- Los colores personalizados están definidos como variables CSS (`--color-dakota-*`)
- Las fuentes se cargan desde Google Fonts en `_document.js`
- El diseño es completamente responsive
- Las imágenes de productos usan URLs de Unsplash como placeholder
