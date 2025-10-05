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
│   ├── Navbar.js        # Barra de navegación
│   └── Footer.js        # Pie de página
├── pages/               # Páginas de Next.js
│   ├── _app.js         # Configuración global de la app
│   ├── _document.js    # Documento HTML personalizado
│   ├── index.js        # Página de inicio
│   ├── tienda.js       # Catálogo de productos
│   └── producto/[id].js # Página de detalle de producto
├── server/              # Backend Express
│   ├── index.js        # Servidor principal
│   ├── db.ts           # Configuración de base de datos
│   └── routes/         # Rutas de la API
│       ├── productos.routes.js
│       └── pagos.routes.js
├── shared/              # Código compartido
│   └── schema.ts       # Esquema de Drizzle ORM
├── styles/              # Estilos globales
│   └── globals.css     # CSS con Tailwind
└── drizzle.config.ts   # Configuración de Drizzle
```

## Endpoints API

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

## Variables de Entorno Necesarias

```
DATABASE_URL=<url_de_postgresql>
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

## Próximas Funcionalidades

- Carrito de compras funcional con persistencia
- Flujo completo de checkout con Mercado Pago
- Panel de administración
- Sistema de filtros y búsqueda avanzada
- Gestión de pedidos y estados de envío

## Notas de Desarrollo

- El proyecto usa Tailwind CSS 4 con sintaxis `@theme` en lugar de `tailwind.config.js`
- Los colores personalizados están definidos como variables CSS (`--color-dakota-*`)
- Las fuentes se cargan desde Google Fonts en `_document.js`
- El diseño es completamente responsive
- Las imágenes de productos usan URLs de Unsplash como placeholder
