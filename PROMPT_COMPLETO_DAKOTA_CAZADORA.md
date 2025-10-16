# PROMPT COMPLETO: Dakota Cazadora - E-commerce de Joyería Italiana

## 📋 DESCRIPCIÓN GENERAL

Crear un e-commerce de lujo llamado **"Dakota Cazadora"** para joyería artesanal italiana. La marca fue fundada por Mar Company y está ubicada en **Buenos Aires, Argentina** (NO Roma, Italia).

El proyecto debe ser una aplicación web full-stack con arquitectura monorepo que combina frontend (Next.js/React) y backend (Express/Node.js) en el mismo repositorio.

---

## 🎨 ESPECIFICACIONES DE DISEÑO

### Filosofía de Diseño
- **Estilo**: Minimalista, elegante, exclusivo
- **Paleta de colores**:
  - Cream (fondo principal): `#F5F5DC`
  - Beige (contenedores/tarjetas): `#E1C699`
  - Sand (acentos sutiles): `#D2B48C`
  - Nude (acentos secundarios): `#FFE5B4`
  - Deep Brown (texto/elementos importantes): `#5C4033`
  - Brown Light: `#8B6F47`
  - Brown Dark: `#3D2A1F`

### Tipografía
- **Títulos (h1-h6)**: Playfair Display (Serif) - weight 400, 500, 600, 700
- **Cuerpo de texto**: Montserrat (Sans-serif) - weight 300, 400, 500, 600, 700
- Importar desde Google Fonts

### Responsividad
- Diseño completamente responsive
- Mobile-first approach
- Breakpoints estándar de Tailwind

---

## 🛠️ STACK TECNOLÓGICO (Versiones exactas)

### Frontend
```json
{
  "next": "^15.5.4",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "tailwindcss": "^4.1.14",
  "@tailwindcss/postcss": "^4.1.14",
  "postcss": "^8.5.6",
  "autoprefixer": "^10.4.21"
}
```

### Backend
```json
{
  "express": "^5.1.0",
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "bcryptjs": "^3.0.2",
  "jsonwebtoken": "^9.0.2",
  "ws": "^8.18.3"
}
```

### Base de Datos
```json
{
  "pg": "^8.16.3",
  "@neondatabase/serverless": "^1.0.2",
  "drizzle-orm": "^0.44.6",
  "drizzle-kit": "^0.31.5"
}
```

### Pagos
```json
{
  "mercadopago": "^2.9.0"
}
```

### Gestión de Imágenes
```json
{
  "@google-cloud/storage": "^7.17.2",
  "@uppy/core": "^5.0.2",
  "@uppy/react": "^5.1.0",
  "@uppy/dashboard": "^5.0.2",
  "@uppy/aws-s3": "^5.0.1"
}
```

---

## 📁 ESTRUCTURA DE CARPETAS COMPLETA

```
proyecto-raiz/
│
├── components/              # Componentes reutilizables
│   ├── Navbar.js           # Barra de navegación principal
│   ├── Footer.js           # Pie de página
│   ├── AdminLayout.js      # Layout para panel admin
│   ├── ImageSelector.js    # Selector de imágenes para admin
│   └── ObjectUploader.js   # Uploader con Uppy
│
├── context/                # Contextos de React (estado global)
│   ├── AuthContext.js      # Autenticación de usuarios
│   └── CartContext.js      # Carrito de compras
│
├── pages/                  # Páginas de Next.js
│   ├── _app.js            # Configuración global de la app
│   ├── _document.js       # Configuración del HTML base
│   ├── index.js           # Página de inicio (home)
│   ├── tienda.js          # Catálogo de productos
│   ├── nosotros.js        # Página "Sobre nosotros"
│   ├── cuidados.js        # Guía de cuidados de joyería
│   ├── login.js           # Página de inicio de sesión
│   ├── registro.js        # Página de registro
│   ├── perfil.js          # Perfil de usuario
│   ├── carrito.js         # Página del carrito
│   ├── checkout.js        # Proceso de checkout
│   ├── pago-exitoso.js    # Confirmación de pago exitoso
│   ├── pago-fallido.js    # Página de pago fallido
│   ├── pago-pendiente.js  # Página de pago pendiente
│   │
│   ├── producto/
│   │   └── [id].js        # Página de detalle de producto (dinámica)
│   │
│   ├── admin/             # Panel de administración
│   │   ├── index.js       # Dashboard principal
│   │   ├── usuarios.js    # Gestión de usuarios
│   │   ├── productos.js   # Gestión de productos
│   │   ├── ordenes.js     # Gestión de órdenes
│   │   └── imagenes.js    # Gestión de imágenes
│   │
│   └── api/               # API Routes de Next.js (proxies al backend)
│       ├── auth/
│       │   ├── login.js
│       │   └── registro.js
│       ├── productos/
│       │   ├── index.js
│       │   └── [id].js
│       ├── ordenes/
│       │   ├── crear.js
│       │   └── mis-ordenes.js
│       ├── imagenes/
│       │   └── serve/
│       │       └── [...path].js
│       └── admin/
│           ├── stats.js
│           ├── usuarios.js
│           ├── productos.js
│           ├── ordenes.js
│           ├── imagenes.js
│           └── imagenes/
│               └── upload-url.js
│
├── server/                 # Backend Express
│   ├── index.js           # Punto de entrada del servidor
│   ├── db.ts              # Configuración de Drizzle ORM
│   ├── seed.js            # Script de seed para la BD
│   ├── objectStorage.js   # Servicio de almacenamiento de objetos
│   │
│   ├── middleware/
│   │   └── auth.js        # Middleware de autenticación JWT
│   │
│   └── routes/            # Rutas del servidor Express
│       ├── auth.routes.js
│       ├── productos.routes.js
│       ├── ordenes.routes.js
│       ├── pagos.routes.js
│       ├── admin.routes.js
│       └── imagenes.routes.js
│
├── shared/                 # Código compartido frontend/backend
│   └── schema.ts          # Schema de Drizzle (tablas de la BD)
│
├── styles/                # Estilos globales
│   └── globals.css        # CSS con configuración de Tailwind
│
├── public/                # Archivos estáticos públicos
│   └── mar-company.jpg    # Logo de la marca
│
├── drizzle.config.ts      # Configuración de Drizzle ORM
├── next.config.js         # Configuración de Next.js
├── postcss.config.js      # Configuración de PostCSS
└── package.json           # Dependencias y scripts
```

---

## 🗄️ SCHEMA DE BASE DE DATOS (PostgreSQL con Drizzle ORM)

### Archivo: `shared/schema.ts`

```typescript
import { pgTable, serial, varchar, text, numeric, timestamp, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Tabla: usuarios
export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  rol: varchar('rol', { length: 20 }).notNull().default('usuario'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Tabla: ordenes
export const ordenes = pgTable('ordenes', {
  id: serial('id').primaryKey(),
  usuarioId: integer('usuario_id').references(() => usuarios.id, { onDelete: 'cascade' }).notNull(),
  total: numeric('total', { precision: 10, scale: 2 }).notNull(),
  estado: varchar('estado', { length: 50 }).notNull().default('pendiente'),
  mercadopagoId: varchar('mercadopago_id', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Tabla: productos
export const productos = pgTable('productos', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  descripcion: text('descripcion').notNull(),
  precio: numeric('precio', { precision: 10, scale: 2 }).notNull(),
  imagenPrincipal: text('imagen_principal').notNull(),
  imagenesSecundarias: text('imagenes_secundarias').array(),
  categoria: varchar('categoria', { length: 100 }),
  stock: integer('stock').notNull().default(0),
  destacado: integer('destacado').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Tabla: items_orden
export const itemsOrden = pgTable('items_orden', {
  id: serial('id').primaryKey(),
  ordenId: integer('orden_id').references(() => ordenes.id, { onDelete: 'cascade' }).notNull(),
  productoId: integer('producto_id').references(() => productos.id, { onDelete: 'cascade' }).notNull(),
  cantidad: integer('cantidad').notNull(),
  precioUnitario: numeric('precio_unitario', { precision: 10, scale: 2 }).notNull(),
  subtotal: numeric('subtotal', { precision: 10, scale: 2 }).notNull(),
});

// Tabla: imagenes
export const imagenes = pgTable('imagenes', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  url: text('url').notNull(),
  usuarioId: integer('usuario_id').references(() => usuarios.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// RELACIONES
export const usuariosRelations = relations(usuarios, ({ many }) => ({
  ordenes: many(ordenes),
}));

export const ordenesRelations = relations(ordenes, ({ one, many }) => ({
  usuario: one(usuarios, {
    fields: [ordenes.usuarioId],
    references: [usuarios.id],
  }),
  items: many(itemsOrden),
}));

export const itemsOrdenRelations = relations(itemsOrden, ({ one }) => ({
  orden: one(ordenes, {
    fields: [itemsOrden.ordenId],
    references: [ordenes.id],
  }),
  producto: one(productos, {
    fields: [itemsOrden.productoId],
    references: [productos.id],
  }),
}));

// TIPOS TypeScript
export type Usuario = typeof usuarios.$inferSelect;
export type InsertUsuario = typeof usuarios.$inferInsert;
export type Orden = typeof ordenes.$inferSelect;
export type InsertOrden = typeof ordenes.$inferInsert;
export type Producto = typeof productos.$inferSelect;
export type InsertProducto = typeof productos.$inferInsert;
export type ItemOrden = typeof itemsOrden.$inferSelect;
export type InsertItemOrden = typeof itemsOrden.$inferInsert;
export type Imagen = typeof imagenes.$inferSelect;
export type InsertImagen = typeof imagenes.$inferInsert;
```

### Estados de Orden
- `pendiente`: Orden creada, esperando pago
- `pagado`: Pago confirmado por Mercado Pago
- `rechazado`: Pago rechazado
- `cancelado`: Orden cancelada
- `enviado`: Orden enviada (manualmente por admin)
- `entregado`: Orden entregada (manualmente por admin)

### Roles de Usuario
- `usuario`: Usuario normal
- `admin`: Administrador con acceso completo al panel

---

## 🔐 VARIABLES DE ENTORNO

### Desarrollo (archivo `.env.local`)
```env
# Base de Datos
DATABASE_URL=postgresql://user:password@localhost:5432/dakota_cazadora

# JWT Secret
SESSION_SECRET=your_super_secret_jwt_key_here

# Backend URL (para API routes de Next.js)
BACKEND_URL=http://localhost:3001

# Frontend URL (para redirects de Mercado Pago)
FRONTEND_URL=http://localhost:5000

# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=TEST-1234567890-your-access-token

# Object Storage (Google Cloud Storage compatible)
DEFAULT_OBJECT_STORAGE_BUCKET_ID=your-bucket-id
PRIVATE_OBJECT_DIR=private
PUBLIC_OBJECT_SEARCH_PATHS=public
```

### Producción
Todas las variables anteriores más:
- `BACKEND_URL` y `FRONTEND_URL` deben apuntar a la misma URL pública del deployment
- Usar token PRODUCTION de Mercado Pago (no TEST)

---

## 🎯 LÓGICA DE NEGOCIO ESPECÍFICA

### 1. AUTENTICACIÓN (AuthContext)

**Archivo: `context/AuthContext.js`**

```javascript
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de un AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const register = async (nombre, email, password) => {
    const response = await fetch('/api/auth/registro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Error al registrarse');
    
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return { success: true };
  };

  const login = async (email, password) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Error al iniciar sesión');
    
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

**JWT en Backend:**
- Secret: `process.env.SESSION_SECRET`
- Payload: `{ id: usuario.id, rol: usuario.rol }`
- Expiración: No especificada (considerar 7d en producción)
- Header: `Authorization: Bearer <token>`

**Middleware de Verificación (`server/middleware/auth.js`):**
```javascript
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.SESSION_SECRET;

const verificarToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No se proporcionó token de autenticación' });
  }
  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    req.userRol = decoded.rol;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expirado' });
    }
    return res.status(401).json({ error: 'Token inválido' });
  }
};

const verificarAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No se proporcionó token de autenticación' });
  }
  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.rol !== 'admin') {
      return res.status(403).json({ error: 'Acceso denegado. Se requieren permisos de administrador' });
    }
    req.userId = decoded.id;
    req.userRol = decoded.rol;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

module.exports = { verificarToken, verificarAdmin };
```

### 2. CARRITO DE COMPRAS (CartContext)

**Archivo: `context/CartContext.js`**

```javascript
import { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Cargar carrito desde localStorage al montar
  useEffect(() => {
    const savedCart = localStorage.getItem('dakota_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error al cargar el carrito:', error);
        localStorage.removeItem('dakota_cart');
      }
    }
  }, []);

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('dakota_cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('dakota_cart');
    }
  }, [cart]);

  const addToCart = (producto, cantidad = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === producto.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      }
      return [...prevCart, { ...producto, cantidad }];
    });
  };

  const removeFromCart = (productoId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productoId));
  };

  const updateQuantity = (productoId, cantidad) => {
    if (cantidad <= 0) {
      removeFromCart(productoId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productoId ? { ...item, cantidad } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('dakota_cart');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      return total + (parseFloat(item.precio) * item.cantidad);
    }, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.cantidad, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartItemsCount
    }}>
      {children}
    </CartContext.Provider>
  );
}
```

**Key localStorage**: `dakota_cart`
**Estructura de item**: `{ ...producto, cantidad: number }`

### 3. INTEGRACIÓN DE MERCADO PAGO

**Archivo: `server/routes/pagos.routes.js`**

**Endpoint 1: Crear Preferencia de Pago**
```javascript
POST /api/crear-preferencia-pago

Body:
{
  "items": [
    {
      "title": "Producto",
      "quantity": 1,
      "unit_price": 100.00
    }
  ],
  "payer": { "email": "user@example.com" },
  "ordenId": 123
}

Response:
{
  "id": "preference_id",
  "init_point": "https://www.mercadopago.com/checkout/v1/redirect?pref_id=...",
  "sandbox_init_point": "https://sandbox.mercadopago.com/checkout/v1/redirect?pref_id=..."
}
```

**Configuración de Preferencia:**
- `currency_id`: "USD"
- `back_urls`:
  - `success`: `${FRONTEND_URL}/pago-exitoso`
  - `failure`: `${FRONTEND_URL}/pago-fallido`
  - `pending`: `${FRONTEND_URL}/pago-pendiente`
- `auto_return`: "approved"
- `notification_url`: `${BACKEND_URL}/api/webhook-mercadopago`
- `external_reference`: ID de la orden
- `metadata.orden_id`: ID de la orden

**Endpoint 2: Webhook de Mercado Pago**
```javascript
POST /api/webhook-mercadopago

Body (enviado por Mercado Pago):
{
  "type": "payment",
  "data": { "id": "payment_id" }
}

Lógica:
1. Recibir notificación de pago
2. Consultar información del pago con Payment API de Mercado Pago
3. Extraer external_reference (ordenId)
4. Actualizar estado de la orden según paymentInfo.status:
   - "approved" → "pagado"
   - "rejected" → "rechazado"
   - "cancelled" → "cancelado"
   - otro → "pendiente"
5. Guardar mercadopagoId en la orden
```

### 4. FLUJO COMPLETO DE CHECKOUT

**Paso 1: Usuario en `/checkout`**
- Validar que el usuario esté autenticado
- Mostrar resumen del carrito
- Botón "Proceder al Pago"

**Paso 2: Crear Orden**
```javascript
POST /api/ordenes/crear
Headers: { Authorization: Bearer <token> }
Body: {
  "items": [
    { "id": 1, "nombre": "Producto", "precio": "100.00", "cantidad": 2 }
  ]
}

Response: {
  "success": true,
  "ordenId": 123,
  "total": "200.00"
}
```

**Paso 3: Crear Preferencia de Pago**
```javascript
POST /api/crear-preferencia-pago
Body: {
  "items": [
    {
      "title": "Producto",
      "quantity": 2,
      "unit_price": 100.00
    }
  ],
  "payer": { "email": "user@example.com" },
  "ordenId": 123
}
```

**Paso 4: Redirigir a Mercado Pago**
- Usar `init_point` (producción) o `sandbox_init_point` (testing)
- Redirigir con `window.location.href = init_point`

**Paso 5: Usuario Paga en Mercado Pago**
- Usuario completa el pago
- Mercado Pago redirige según resultado:
  - Éxito → `/pago-exitoso?collection_id=XXX&...`
  - Fallo → `/pago-fallido`
  - Pendiente → `/pago-pendiente`

**Paso 6: Webhook Actualiza Estado**
- Mercado Pago envía notificación a `/api/webhook-mercadopago`
- Backend actualiza estado de la orden a "pagado"
- (Opcional) Enviar email de confirmación

**Paso 7: Página de Confirmación**
- Mostrar mensaje de éxito/fallo
- Limpiar carrito (solo en éxito): `clearCart()`
- Botón para ver "Mis Órdenes"

### 5. PANEL DE ADMINISTRACIÓN

**Rutas protegidas con `verificarAdmin`:**

**Dashboard (`/admin`):**
- Estadísticas:
  - Total usuarios
  - Total productos
  - Total órdenes
  - Ingresos totales (solo órdenes con estado "pagado")

**Gestión de Usuarios (`/admin/usuarios`):**
- Listar todos los usuarios
- Editar: nombre, email, rol, password (opcional)
- Eliminar usuario (con confirmación)

**Gestión de Productos (`/admin/productos`):**
- Crear producto:
  - Campos: nombre, descripcion, precio, imagenPrincipal, imagenesSecundarias[], categoria, stock, destacado
  - Usar ImageSelector para seleccionar imágenes del storage
- Editar producto (todos los campos)
- Eliminar producto (con confirmación)
- Toggle destacado (0 o 1)

**Gestión de Órdenes (`/admin/ordenes`):**
- Listar todas las órdenes
- Ver detalles: usuario, items, total, estado, mercadopagoId
- Cambiar estado manualmente (ej: "enviado", "entregado")
- Eliminar orden (con confirmación)

**Gestión de Imágenes (`/admin/imagenes`):**
- Subir imágenes con Uppy (conectado a Object Storage)
- Listar todas las imágenes
- Ver URL de cada imagen
- Eliminar imágenes (con confirmación)
- Endpoint para obtener upload URL: `/api/imagenes/upload-url`

### 6. SISTEMA DE IMÁGENES (Object Storage)

**Componente: `ObjectUploader.js`**
- Usa Uppy Dashboard
- Configuración S3-compatible
- Al subir:
  1. Obtener URL de subida: `POST /api/imagenes/upload-url`
  2. Uppy sube la imagen
  3. Registrar en BD: `POST /api/imagenes/register`
  4. Callback con imagen registrada

**Servir Imágenes:**
- API Route: `/api/imagenes/serve/[...path]`
- Usa ObjectStorageService para generar signed URLs
- Cachea URLs por 1 hora

**ImageSelector:**
- Muestra todas las imágenes disponibles
- Permite seleccionar una o múltiples
- Retorna URL(s) seleccionada(s)

---

## 🎨 CONFIGURACIÓN DE TAILWIND CSS 4

**Archivo: `styles/globals.css`**

```css
@import "tailwindcss";

@theme {
  /* Fuentes */
  --font-serif: "Playfair Display", Georgia, serif;
  --font-sans: "Montserrat", system-ui, sans-serif;
  
  /* Colores Dakota */
  --color-dakota-cream: #F5F5DC;
  --color-dakota-beige: #E1C699;
  --color-dakota-sand: #D2B48C;
  --color-dakota-nude: #FFE5B4;
  --color-dakota-brown: #5C4033;
  --color-dakota-brown-light: #8B6F47;
  --color-dakota-brown-dark: #3D2A1F;
  
  /* Espaciado */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;
  --spacing-2xl: 4rem;
  --spacing-3xl: 6rem;
  
  /* Border Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
  
  /* Sombras */
  --shadow-sm: 0 1px 2px 0 rgb(92 64 51 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(92 64 51 / 0.1), 0 2px 4px -2px rgb(92 64 51 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(92 64 51 / 0.1), 0 4px 6px -4px rgb(92 64 51 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(92 64 51 / 0.1), 0 8px 10px -6px rgb(92 64 51 / 0.1);
}

@layer base {
  * {
    @apply border-dakota-brown/10;
  }
  
  body {
    font-family: var(--font-sans);
    font-size: 16px;
    line-height: 1.6;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-serif);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }
}

@layer components {
  .btn-primary {
    @apply bg-dakota-brown text-dakota-cream px-8 py-3 rounded-sm font-medium shadow-md;
    @apply hover:bg-dakota-brown-dark hover:shadow-lg active:scale-95 transition-all duration-300;
  }
  
  .btn-secondary {
    @apply border-2 border-dakota-brown text-dakota-brown px-8 py-3 rounded-sm font-medium;
    @apply hover:bg-dakota-brown hover:text-dakota-cream active:scale-95 transition-all duration-300;
  }
  
  .card-product {
    @apply bg-white rounded-md overflow-hidden shadow-md transition-all duration-300;
  }
  
  .card-product:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 25px -5px rgb(92 64 51 / 0.1);
  }
  
  .input-field {
    @apply w-full px-4 py-3 border-2 border-dakota-brown/20 rounded-sm;
    @apply focus:border-dakota-brown focus:ring-2 focus:ring-dakota-brown/20;
    @apply transition-all duration-300 outline-none;
  }
}
```

**Clases personalizadas disponibles:**
- Colores: `bg-dakota-cream`, `text-dakota-brown`, etc.
- Botones: `.btn-primary`, `.btn-secondary`
- Cards: `.card-product`
- Inputs: `.input-field`

---

## 📱 COMPONENTES PRINCIPALES

### Navbar.js
**Funcionalidades:**
- Logo Dakota Cazadora (link a home)
- Links: Inicio, Tienda, Nosotros, Cuidados
- Carrito con badge de cantidad de items
- Si user está logueado:
  - Mostrar nombre de usuario
  - Link a Perfil
  - Si es admin: Link a Panel Admin
  - Botón Cerrar Sesión
- Si no está logueado:
  - Link a Login
  - Link a Registro
- Responsive: menú hamburguesa en móvil

### Footer.js
**Contenido:**
- Descripción breve de Dakota Cazadora
- Links rápidos: Tienda, Nosotros, Cuidados, Contacto
- Social Media: **SOLO Instagram** (icono con link)
- Ubicación: **Buenos Aires, Argentina** (NO Roma, Italia)
- **NO incluir número de teléfono**
- Copyright: © 2025 Dakota Cazadora. Mar Company.

### AdminLayout.js
**Estructura:**
- Sidebar con navegación:
  - Dashboard
  - Usuarios
  - Productos
  - Órdenes
  - Imágenes
  - Volver al sitio
- Content area para children
- Header con título de sección
- Botón cerrar sesión

---

## 📝 PÁGINAS CLAVE

### index.js (Home)
- Hero section con imagen destacada
- Sección "Productos Destacados" (destacado = 1)
- Sección "Sobre Nosotros" (breve)
- CTA "Ver Catálogo Completo"

### tienda.js
- Grid de productos
- Filtro por categoría (opcional)
- Ordenar por: precio, nombre, fecha
- Click en producto → `/producto/[id]`

### producto/[id].js
- Galería de imágenes (principal + secundarias)
- Nombre, precio, descripción
- Selector de cantidad
- Botón "Agregar al Carrito"
- Sección "Productos Relacionados" (misma categoría)

### carrito.js
- Lista de items con imagen, nombre, precio, cantidad
- Controles para actualizar cantidad o eliminar
- Total del carrito
- Botón "Proceder al Checkout" (solo si hay items)
- Si carrito vacío: mensaje + link a tienda

### checkout.js
- Protegido: requiere autenticación
- Resumen de compra
- Formulario de datos de envío (opcional)
- Botón "Pagar con Mercado Pago"
- Al click:
  1. Crear orden
  2. Crear preferencia de pago
  3. Redirigir a Mercado Pago

### login.js
**Layout de dos columnas:**
- Columna izquierda: Formulario de login (email, password)
- Columna derecha: Imagen decorativa o mensaje de marca
- Link a registro
- Responsive: en móvil, solo formulario

### registro.js
**Layout de dos columnas:**
- Columna izquierda: Formulario de registro (nombre, email, password, confirmar password)
- Columna derecha: Imagen decorativa o mensaje de marca
- Link a login
- Responsive: en móvil, solo formulario

### perfil.js
- Protegido: requiere autenticación
- Mostrar datos del usuario
- Sección "Mis Órdenes" con tabla de órdenes
- Para cada orden:
  - ID, fecha, total, estado
  - Ver detalles (expandible o modal)

### nosotros.js
**Contenido:**
- Historia de Dakota Cazadora
- Fundada por Mar Company
- Ubicación: Buenos Aires, Argentina
- Filosofía de diseño italiano
- Compromiso con calidad artesanal
- Imágenes del equipo o taller (si disponibles)

### cuidados.js
**Contenido:**
- Guía de cuidado para joyería
- Cómo limpiar
- Cómo almacenar
- Evitar contacto con químicos
- Recomendaciones de mantenimiento

---

## 🚀 CONFIGURACIÓN DE SCRIPTS

**package.json:**
```json
{
  "scripts": {
    "dev": "next dev -p 5000",
    "build": "next build",
    "start": "next start -p 5000",
    "backend": "node server/index.js",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio"
  }
}
```

**Desarrollo:**
- Terminal 1: `npm run backend` (Express en puerto 3001)
- Terminal 2: `npm run dev` (Next.js en puerto 5000)

**Producción:**
- Build: `npm run build`
- Run: `bash -c "node server/index.js & npm start"`
- Deployment type: **VM** (no Autoscale, necesita mantener backend corriendo)

---

## 🔧 CONFIGURACIONES ADICIONALES

### drizzle.config.ts
```typescript
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './shared/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

### next.config.js
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'], // Agregar dominio de Object Storage si es necesario
  },
}

module.exports = nextConfig
```

### postcss.config.js
```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

### pages/_app.js
```javascript
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-dakota-cream text-dakota-brown">
          <Navbar />
          <main className="flex-grow">
            <Component {...pageProps} />
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
```

### pages/_document.js
```javascript
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <body className="bg-dakota-cream text-dakota-brown font-sans">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
```

### server/index.js (Express Setup)
```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const productosRoutes = require('./routes/productos.routes');
const pagosRoutes = require('./routes/pagos.routes');
const authRoutes = require('./routes/auth.routes');
const ordenesRoutes = require('./routes/ordenes.routes');
const adminRoutes = require('./routes/admin.routes');
const imagenesRoutes = require('./routes/imagenes.routes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/productos', productosRoutes);
app.use('/api', pagosRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ordenes', ordenesRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/imagenes', imagenesRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend Dakota Cazadora funcionando correctamente' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Express corriendo en puerto ${PORT}`);
});
```

---

## 📊 DATOS DE SEED (Ejemplos)

### Usuario Admin
```sql
INSERT INTO usuarios (nombre, email, password, rol)
VALUES ('Admin', 'admin@dakotacazadora.com', '$2a$10$hashedpassword', 'admin');
```

### Productos de Ejemplo
```sql
INSERT INTO productos (nombre, descripcion, precio, imagen_principal, categoria, stock, destacado)
VALUES 
  ('Anillo de Plata Florentino', 'Anillo artesanal de plata 925 con diseño florentino clásico', 89.99, 'https://example.com/anillo1.jpg', 'Anillos', 15, 1),
  ('Collar Cadena Veneziana', 'Collar de oro 18k con cadena estilo veneziano, 45cm', 299.99, 'https://example.com/collar1.jpg', 'Collares', 8, 1),
  ('Aros Perla Cultivada', 'Aros de plata con perlas cultivadas AAA', 129.99, 'https://example.com/aros1.jpg', 'Aros', 20, 0);
```

---

## ✅ CHECKLIST DE IMPLEMENTACIÓN

### Fase 1: Setup Inicial
- [ ] Crear proyecto Next.js 15
- [ ] Instalar todas las dependencias
- [ ] Configurar PostgreSQL local
- [ ] Crear archivo `.env.local` con variables
- [ ] Configurar Drizzle ORM
- [ ] Ejecutar `npm run db:push` para crear tablas
- [ ] Seed de datos iniciales

### Fase 2: Autenticación
- [ ] Implementar AuthContext
- [ ] Crear middleware de verificación JWT
- [ ] Crear rutas de registro y login (backend)
- [ ] Crear API routes de Next.js (proxies)
- [ ] Crear páginas de login y registro (frontend)
- [ ] Proteger rutas que requieren autenticación

### Fase 3: Productos y Catálogo
- [ ] Crear rutas de productos (backend)
- [ ] Crear API routes de productos (Next.js)
- [ ] Implementar página de tienda
- [ ] Implementar página de detalle de producto
- [ ] Implementar filtros y búsqueda

### Fase 4: Carrito
- [ ] Implementar CartContext
- [ ] Crear página de carrito
- [ ] Funcionalidades: agregar, remover, actualizar cantidad
- [ ] Persistencia en localStorage
- [ ] Indicador de cantidad en Navbar

### Fase 5: Órdenes y Checkout
- [ ] Crear rutas de órdenes (backend)
- [ ] Crear página de checkout
- [ ] Integrar creación de orden
- [ ] Implementar transacciones de BD para órdenes

### Fase 6: Mercado Pago
- [ ] Configurar SDK de Mercado Pago
- [ ] Implementar creación de preferencia de pago
- [ ] Implementar webhook de notificaciones
- [ ] Crear páginas de confirmación (éxito/fallo/pendiente)
- [ ] Actualización automática de estados de orden

### Fase 7: Panel de Administración
- [ ] Crear AdminLayout
- [ ] Dashboard con estadísticas
- [ ] CRUD de usuarios
- [ ] CRUD de productos
- [ ] Gestión de órdenes
- [ ] Proteger rutas con verificarAdmin

### Fase 8: Gestión de Imágenes
- [ ] Configurar Object Storage (Google Cloud Storage o compatible)
- [ ] Implementar ObjectUploader con Uppy
- [ ] Implementar ImageSelector
- [ ] Crear rutas de imágenes (backend)
- [ ] Crear página de gestión de imágenes (admin)

### Fase 9: Páginas Informativas
- [ ] Crear página "Nosotros"
- [ ] Crear página "Cuidados"
- [ ] Crear página de perfil de usuario
- [ ] Crear sección "Mis Órdenes"

### Fase 10: Estilos y UX
- [ ] Configurar Tailwind CSS 4
- [ ] Implementar diseño responsivo
- [ ] Crear Navbar con todas las funcionalidades
- [ ] Crear Footer (solo Instagram, Buenos Aires)
- [ ] Animaciones y transiciones
- [ ] Optimizar imágenes

### Fase 11: Testing y Deployment
- [ ] Probar flujo completo de compra
- [ ] Probar autenticación y autorización
- [ ] Probar panel de administración
- [ ] Configurar variables de entorno de producción
- [ ] Build de producción: `npm run build`
- [ ] Deployment con comando: `bash -c "node server/index.js & npm start"`
- [ ] Verificar endpoint `/api/health`

---

## 🎯 NOTAS FINALES CRÍTICAS

1. **BACKEND_URL y FRONTEND_URL en Producción:**
   - Ambos deben apuntar a la misma URL pública del deployment
   - BACKEND_URL es crítico para webhooks de Mercado Pago (debe ser accesible públicamente)

2. **Mercado Pago:**
   - En desarrollo: usar credenciales TEST
   - En producción: usar credenciales PRODUCTION
   - Webhook debe estar accesible públicamente

3. **Object Storage:**
   - Configurar bucket público para imágenes de productos
   - Usar signed URLs para servir imágenes privadas

4. **Seguridad:**
   - Nunca exponer SESSION_SECRET
   - Validar y sanitizar inputs del usuario
   - Usar HTTPS en producción
   - Implementar rate limiting en endpoints críticos

5. **Performance:**
   - Implementar caché de imágenes
   - Optimizar queries de BD (usar índices)
   - Lazy loading de imágenes
   - Code splitting de Next.js

6. **Accesibilidad:**
   - Usar etiquetas semánticas HTML
   - Alt text en todas las imágenes
   - Navegación por teclado
   - Contraste de colores WCAG AA

7. **SEO:**
   - Meta tags en todas las páginas
   - Sitemap.xml
   - robots.txt
   - Open Graph tags para redes sociales

---

## 📧 CONTACTO Y MARCA

- **Nombre**: Dakota Cazadora
- **Fundador**: Mar Company
- **Ubicación**: Buenos Aires, Argentina
- **Redes Sociales**: Instagram (único)
- **Estilo**: Joyería artesanal italiana de lujo
- **Idioma**: Español (es)

---

**FIN DEL PROMPT COMPLETO**

Este prompt contiene toda la información técnica, de diseño, lógica de negocio y estructura necesaria para reconstruir el proyecto completo de Dakota Cazadora en cualquier IDE o plataforma de desarrollo.
