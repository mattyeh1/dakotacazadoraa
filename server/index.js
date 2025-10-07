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
