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
│   ├── AuthContext.js  # Contexto de autenticación global
│   └── CartContext.js  # Contexto del carrito de compras
├── pages/               # Páginas de Next.js
│   ├── api/            # API Routes (proxies al backend)
│   │   ├── auth/       # Endpoints de autenticación
│   │   │   ├── login.js
│   │   │   └── registro.js
│   │   ├── ordenes/    # Endpoints de órdenes
│   │   │   ├── crear.js
│   │   │   └── mis-ordenes.js
│   │   └── productos/  # Endpoints de productos
│   ├── _app.js         # Configuración global con AuthProvider
│   ├── _document.js    # Documento HTML personalizado
│   ├── index.js        # Página de inicio
│   ├── tienda.js       # Catálogo de productos
│   ├── login.js        # Página de inicio de sesión
│   ├── registro.js     # Página de registro
│   ├── perfil.js       # Página de perfil (protegida)
│   ├── carrito.js      # Página del carrito de compras
│   ├── checkout.js     # Página de checkout y pago
│   ├── pago-exitoso.js # Resultado pago exitoso
│   ├── pago-fallido.js # Resultado pago fallido
│   ├── pago-pendiente.js # Resultado pago pendiente
│   └── producto/[id].js # Página de detalle de producto
├── server/              # Backend Express
│   ├── index.js        # Servidor principal
│   ├── db.ts           # Configuración de base de datos
│   ├── middleware/     # Middlewares
│   │   └── auth.js     # Verificación JWT
│   └── routes/         # Rutas de la API
│       ├── productos.routes.js
│       ├── pagos.routes.js
│       ├── auth.routes.js
│       └── ordenes.routes.js
├── shared/              # Código compartido
│   └── schema.ts       # Esquema de Drizzle ORM (usuarios, ordenes, items_orden, productos)
├── styles/              # Estilos globales
│   └── globals.css     # CSS con Tailwind
└── drizzle.config.ts   # Configuración de Drizzle
```

## Endpoints API

### Autenticación
- `POST /api/auth/registro` - Registrar nuevo usuario (hashea password con bcrypt, retorna JWT)
- `POST /api/auth/login` - Iniciar sesión (valida credenciales, retorna JWT)

### Órdenes
- `POST /api/ordenes/crear` - Crear nueva orden con items del carrito (requiere autenticación)
- `GET /api/ordenes/mis-ordenes` - Obtener historial de pedidos del usuario (requiere autenticación)
- `PATCH /api/ordenes/:id/estado` - Actualizar estado de orden (usado por webhook)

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

2. **Nosotros** (`/nosotros`)
   - Historia auténtica de Mar Company (fundadora)
   - Transformación desde finanzas a diseño de moda
   - Viaje de especialización: Barcelona, Madrid, París e Italia
   - Foto profesional de Mar Company integrada
   - Sección de visión: fusión de pasiones y tendencias
   - Valores: Pasión, Sofisticación, Creatividad

3. **Cuidados** (`/cuidados`)
   - Título: "El arte de cuidar tus joyas"
   - Introducción sobre filosofía Dakota y joyas bañadas en oro
   - 9 consejos específicos de cuidado con diseño de tarjetas
   - Cierre emotivo sobre el cuidado como disfrute
   - Diseño minimalista con bullets especiales (・)

4. **Tienda** (`/tienda`)
   - Catálogo completo de productos
   - Filtros por categoría (preparado para futuras implementaciones)
   - Ordenamiento de productos

4. **Detalle de Producto** (`/producto/[id]`)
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
   - Historial completo de pedidos con detalles
   - Visualización de items por orden
   - Estados de pedidos (pendiente, pagado, rechazado)
   - Redirección automática a login si no hay sesión activa

7. **Carrito** (`/carrito`)
   - Visualización de productos agregados
   - Modificar cantidades
   - Eliminar productos
   - Resumen de total
   - Botón para proceder al pago

8. **Checkout** (`/checkout`) - Ruta Protegida
   - Resumen final del pedido
   - Creación de orden en base de datos
   - Integración con Mercado Pago
   - Redirección a pasarela de pago

9. **Resultados de Pago**
   - `/pago-exitoso` - Confirmación de pago exitoso
   - `/pago-fallido` - Notificación de pago rechazado
   - `/pago-pendiente` - Estado de pago en proceso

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

## Sistema de Carrito de Compras ✅

### Implementación Completa
- **CartContext**: Contexto global para manejo del carrito con persistencia en localStorage
- **Funcionalidades**: Agregar, eliminar, actualizar cantidad, limpiar carrito
- **Contador en Navbar**: Badge visual mostrando cantidad de items
- **Página de Carrito**: Vista completa con gestión de productos y totales
- **Persistencia**: Los productos se mantienen entre sesiones

### Base de Datos
- **Tabla ordenes**: Almacena información de pedidos (usuario_id, total, estado, mercadopago_id)
- **Tabla items_orden**: Detalles de productos por orden (orden_id, producto_id, cantidad, precio, subtotal)
- **Relaciones**: ordenes ↔ items_orden ↔ productos con referencias correctas

### Flujo de Checkout Completo ✅
1. **Agregar al carrito** → Productos se guardan con cantidad y precio
2. **Ver carrito** → Modificar cantidades, eliminar items, ver total
3. **Proceder al pago** → Verificar autenticación (redirige a login si es necesario)
4. **Crear orden** → Se guarda en BD con todos los items
5. **Generar preferencia Mercado Pago** → Se crea link de pago con metadata de orden
6. **Pago** → Usuario completa pago en Mercado Pago
7. **Webhook** → Backend actualiza estado de orden automáticamente
8. **Confirmación** → Usuario ve resultado y puede ver historial en perfil

### Webhook de Mercado Pago ✅
- **Endpoint**: `/api/webhook-mercadopago`
- **Funcionalidad**: Actualiza automáticamente el estado de órdenes cuando se confirma el pago
- **Estados**: pendiente → pagado / rechazado / cancelado
- **Seguridad**: Verifica datos de pago con API de Mercado Pago

## Panel de Administración ✅

### Sistema Completo Implementado
El sistema de administración permite gestionar usuarios, productos y órdenes desde una interfaz dedicada con protección de acceso.

### Usuario Administrador
- **Username**: marelevadm
- **Email**: marelevadm@dakota.com
- **Contraseña**: marielacompelev18!!
- **Rol**: admin

### Características del Panel
- **Dashboard Principal** (`/admin`): Estadísticas generales (usuarios, productos, órdenes, ingresos)
- **Gestión de Usuarios** (`/admin/usuarios`): CRUD completo, edición de roles, cambio de contraseñas
- **Gestión de Productos** (`/admin/productos`): Crear, editar, eliminar productos con formulario completo
- **Gestión de Órdenes** (`/admin/ordenes`): Ver todas las órdenes, cambiar estados, eliminar órdenes

### Seguridad
- **Middleware verificarAdmin**: Protege todas las rutas del backend
- **JWT con rol**: Token incluye el rol del usuario para verificación
- **Protección Frontend**: AdminLayout redirige a home si el usuario no es admin
- **Navbar Dinámica**: Muestra enlace "Admin" solo a usuarios administradores

### Endpoints Admin (Backend)
- `GET /api/admin/stats` - Obtener estadísticas generales
- `GET /api/admin/usuarios` - Listar usuarios
- `PATCH /api/admin/usuarios/:id` - Actualizar usuario
- `DELETE /api/admin/usuarios/:id` - Eliminar usuario
- `GET /api/admin/productos` - Listar productos
- `POST /api/admin/productos` - Crear producto
- `PATCH /api/admin/productos/:id` - Actualizar producto
- `DELETE /api/admin/productos/:id` - Eliminar producto
- `GET /api/admin/ordenes` - Listar todas las órdenes
- `PATCH /api/admin/ordenes/:id/estado` - Actualizar estado de orden
- `DELETE /api/admin/ordenes/:id` - Eliminar orden

### Estados de Orden Disponibles
- `pendiente` - Orden creada, pago no confirmado
- `pagado` - Pago confirmado por Mercado Pago
- `rechazado` - Pago rechazado
- `cancelado` - Orden cancelada
- `enviado` - Orden enviada al cliente
- `entregado` - Orden entregada

## Próximas Funcionalidades

- Sistema de filtros y búsqueda avanzada en tienda
- Notificaciones por email de confirmación de pedido
- Sistema de cupones de descuento
- Reportes y análisis avanzados en dashboard admin

## Notas de Desarrollo

- El proyecto usa Tailwind CSS 4 con sintaxis `@theme` en lugar de `tailwind.config.js`
- Los colores personalizados están definidos como variables CSS (`--color-dakota-*`)
- Las fuentes se cargan desde Google Fonts en `_document.js`
- El diseño es completamente responsive
- Las imágenes de productos usan URLs de Unsplash como placeholder
