# 💎 Dakota Cazadora - E-commerce de Joyería Italiana

<div align="center">
  <img src="public/mar-company.jpg" alt="Dakota Cazadora Logo" width="200"/>
  
  ### Plataforma de E-commerce de Lujo para Joyería Artesanal Italiana
  
  **Fundada por Mar Company | Buenos Aires, Argentina**
  
  [![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2.0-blue)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-20-green)](https://nodejs.org/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)](https://www.postgresql.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.14-38B2AC)](https://tailwindcss.com/)
</div>

---

## 📋 Descripción

**Dakota Cazadora** es una plataforma de e-commerce de lujo especializada en joyería artesanal italiana. El proyecto combina elegancia minimalista con tecnología moderna para ofrecer una experiencia de compra exclusiva y sofisticada.

### ✨ Características Principales

- 🛍️ **Catálogo de Productos**: Navegación elegante con filtros y búsqueda
- 🛒 **Carrito de Compras**: Gestión de carrito con persistencia en localStorage
- 💳 **Pagos Integrados**: Procesamiento de pagos con Mercado Pago
- 🔐 **Autenticación**: Sistema seguro con JWT y bcrypt
- 👨‍💼 **Panel de Administración**: CRUD completo para usuarios, productos y órdenes
- 📸 **Gestión de Imágenes**: Upload y administración con Object Storage
- 📱 **Responsive Design**: Totalmente optimizado para móviles

---

## 🎨 Diseño

### Paleta de Colores
- **Cream** (`#F5F5DC`) - Fondo principal
- **Beige** (`#E1C699`) - Contenedores
- **Sand** (`#D2B48C`) - Acentos sutiles
- **Deep Brown** (`#5C4033`) - Texto y elementos principales

### Tipografía
- **Títulos**: Playfair Display (Serif)
- **Cuerpo**: Montserrat (Sans-serif)

---

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 15** - Framework de React con Server-Side Rendering
- **React 19** - Biblioteca de UI
- **Tailwind CSS 4** - Framework de estilos utility-first
- **Context API** - Gestión de estado global

### Backend
- **Node.js** - Runtime de JavaScript
- **Express 5** - Framework de servidor web
- **PostgreSQL** - Base de datos relacional
- **Drizzle ORM** - ORM TypeScript-first

### Integraciones
- **Mercado Pago SDK** - Procesamiento de pagos
- **Google Cloud Storage** - Almacenamiento de imágenes
- **Uppy** - Upload de archivos
- **JWT** - Autenticación segura
- **bcryptjs** - Hash de contraseñas

---

## 📁 Estructura del Proyecto

```
dakota-cazadora/
├── components/         # Componentes reutilizables de React
├── context/           # Contextos de estado global (Auth, Cart)
├── pages/             # Páginas de Next.js y API routes
│   ├── api/          # API routes (proxies al backend)
│   ├── admin/        # Panel de administración
│   └── producto/     # Páginas dinámicas de productos
├── server/            # Backend Express
│   ├── middleware/   # Middleware de autenticación
│   └── routes/       # Rutas del API
├── shared/            # Código compartido (schema de BD)
├── styles/            # Estilos globales
└── public/            # Archivos estáticos
```

---

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 20 o superior
- PostgreSQL 14 o superior
- Cuenta de Mercado Pago (para pagos)
- Bucket de Object Storage (Google Cloud Storage o compatible)

### Paso 1: Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/dakota-cazadora-ecommerce.git
cd dakota-cazadora-ecommerce
```

### Paso 2: Instalar Dependencias
```bash
npm install
```

### Paso 3: Configurar Variables de Entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Base de Datos
DATABASE_URL=postgresql://user:password@localhost:5432/dakota_cazadora

# JWT Secret
SESSION_SECRET=tu_secret_jwt_super_seguro_aqui

# URLs
BACKEND_URL=http://localhost:3001
FRONTEND_URL=http://localhost:5000

# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=TEST-tu-access-token-aqui

# Object Storage
DEFAULT_OBJECT_STORAGE_BUCKET_ID=tu-bucket-id
PRIVATE_OBJECT_DIR=private
PUBLIC_OBJECT_SEARCH_PATHS=public
```

### Paso 4: Configurar la Base de Datos
```bash
# Crear las tablas en PostgreSQL
npm run db:push

# (Opcional) Seed de datos de ejemplo
node server/seed.js
```

### Paso 5: Ejecutar en Desarrollo
Necesitás dos terminales:

**Terminal 1 - Backend:**
```bash
npm run backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Abre tu navegador en: `http://localhost:5000`

---

## 🏭 Deployment (Producción)

### Build
```bash
npm run build
```

### Run
```bash
bash -c "node server/index.js & npm start"
```

### Variables de Entorno de Producción
⚠️ **Importante**: En producción, configura estas variables:

- `BACKEND_URL`: Tu URL pública de deployment (ej: `https://tu-app.com`)
- `FRONTEND_URL`: La misma URL pública (para redirects de Mercado Pago)
- `MERCADOPAGO_ACCESS_TOKEN`: Token de PRODUCCIÓN (no TEST)
- `SESSION_SECRET`: String aleatorio seguro
- `DATABASE_URL`: URL de tu base de datos de producción

**Deployment Type**: VM (no Autoscale, requiere mantener backend corriendo)

---

## 📊 Base de Datos

### Tablas
- **usuarios**: Gestión de usuarios y roles
- **productos**: Catálogo de productos
- **ordenes**: Órdenes de compra
- **items_orden**: Items de cada orden
- **imagenes**: Registro de imágenes en Object Storage

### Estados de Orden
- `pendiente`: Esperando pago
- `pagado`: Pago confirmado
- `rechazado`: Pago rechazado
- `cancelado`: Orden cancelada
- `enviado`: Orden enviada
- `entregado`: Orden entregada

---

## 🔐 Autenticación

### Roles
- **usuario**: Usuario normal (puede comprar)
- **admin**: Administrador (acceso al panel admin)

### Credenciales de Admin por Defecto
Después de ejecutar el seed:
- **Email**: `admin@dakotacazadora.com`
- **Password**: `admin123`

⚠️ **Cambiar inmediatamente en producción**

---

## 💳 Integración de Mercado Pago

### Flujo de Pago
1. Usuario agrega productos al carrito
2. Usuario procede al checkout
3. Se crea una orden en la base de datos
4. Se genera una preferencia de pago en Mercado Pago
5. Usuario es redirigido a Mercado Pago para pagar
6. Mercado Pago procesa el pago
7. Webhook actualiza el estado de la orden
8. Usuario es redirigido a página de confirmación

### Webhooks
El endpoint `/api/webhook-mercadopago` recibe notificaciones de Mercado Pago y actualiza automáticamente el estado de las órdenes.

**Importante**: En producción, `BACKEND_URL` debe ser una URL pública accesible para que los webhooks funcionen.

---

## 📸 Gestión de Imágenes

Las imágenes se almacenan en Google Cloud Storage (o compatible con S3). El panel de administración incluye:

- Upload de imágenes con Uppy
- Galería de imágenes disponibles
- Selector de imágenes para productos
- Eliminación de imágenes

---

## 🧪 Testing

### Verificar Backend
```bash
curl http://localhost:3001/api/health
```

Respuesta esperada:
```json
{
  "status": "ok",
  "message": "Backend Dakota Cazadora funcionando correctamente"
}
```

---

## 📝 Scripts Disponibles

```json
{
  "dev": "Ejecuta Next.js en modo desarrollo (puerto 5000)",
  "build": "Construye la aplicación para producción",
  "start": "Ejecuta la aplicación en modo producción",
  "backend": "Ejecuta el servidor Express (puerto 3001)",
  "db:push": "Sincroniza el schema de Drizzle con la BD",
  "db:studio": "Abre Drizzle Studio para gestionar la BD"
}
```

---

## 🤝 Contribuir

Este es un proyecto privado de Dakota Cazadora - Mar Company. Para contribuciones o consultas, contactar a través de nuestras redes sociales.

---

## 📧 Contacto

- **Instagram**: [@dakotacazadora](https://instagram.com/dakotacazadora)
- **Ubicación**: Buenos Aires, Argentina
- **Fundador**: Mar Company

---

## 📄 Licencia

Este proyecto es propiedad de Dakota Cazadora - Mar Company. Todos los derechos reservados.

---

## 🙏 Agradecimientos

- Diseño inspirado en la elegancia italiana
- Desarrollado con pasión en Buenos Aires
- Impulsado por la visión de Mar Company

---

<div align="center">
  <strong>💎 Dakota Cazadora - Donde la artesanía italiana se encuentra con la tecnología moderna</strong>
</div>
