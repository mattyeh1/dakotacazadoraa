const express = require('express');
const { Pool, neonConfig } = require('@neondatabase/serverless');
const ws = require('ws');
const router = express.Router();

neonConfig.webSocketConstructor = ws;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

router.get('/', async (req, res) => {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT * FROM productos ORDER BY id');
    const productos = result.rows.map(row => ({
      id: row.id,
      nombre: row.nombre,
      descripcion: row.descripcion,
      precio: row.precio,
      imagenPrincipal: row.imagen_principal,
      imagenesSecundarias: row.imagenes_secundarias || [],
      categoria: row.categoria,
      stock: row.stock,
      destacado: row.destacado
    }));
    res.json(productos);
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  } finally {
    client.release();
  }
});

router.get('/:id', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const result = await client.query('SELECT * FROM productos WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const row = result.rows[0];
    const producto = {
      id: row.id,
      nombre: row.nombre,
      descripcion: row.descripcion,
      precio: row.precio,
      imagenPrincipal: row.imagen_principal,
      imagenesSecundarias: row.imagenes_secundarias || [],
      categoria: row.categoria,
      stock: row.stock,
      destacado: row.destacado
    };

    res.json(producto);
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  } finally {
    client.release();
  }
});

module.exports = router;
