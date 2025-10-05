const express = require('express');
const bcrypt = require('bcryptjs');
const { Pool, neonConfig } = require('@neondatabase/serverless');
const ws = require('ws');
const { verificarAdmin } = require('../middleware/auth');
const router = express.Router();

neonConfig.webSocketConstructor = ws;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

router.get('/stats', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const [usuarios, productos, ordenes, ingresos] = await Promise.all([
      client.query('SELECT COUNT(*) as total FROM usuarios'),
      client.query('SELECT COUNT(*) as total FROM productos'),
      client.query('SELECT COUNT(*) as total FROM ordenes'),
      client.query("SELECT COALESCE(SUM(total), 0) as total FROM ordenes WHERE estado = 'pagado'")
    ]);

    res.json({
      totalUsuarios: parseInt(usuarios.rows[0].total),
      totalProductos: parseInt(productos.rows[0].total),
      totalOrdenes: parseInt(ordenes.rows[0].total),
      ingresosTotales: parseFloat(ingresos.rows[0].total)
    });
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  } finally {
    client.release();
  }
});

router.get('/usuarios', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT id, nombre, email, rol, created_at FROM usuarios ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  } finally {
    client.release();
  }
});

router.patch('/usuarios/:id', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { nombre, email, rol, password } = req.body;

    let query = 'UPDATE usuarios SET nombre = $1, email = $2, rol = $3';
    let params = [nombre, email, rol];

    if (password && password.trim() !== '') {
      const hashedPassword = await bcrypt.hash(password, 10);
      query += ', password = $4';
      params.push(hashedPassword);
      query += ' WHERE id = $5 RETURNING id, nombre, email, rol';
      params.push(id);
    } else {
      query += ' WHERE id = $4 RETURNING id, nombre, email, rol';
      params.push(id);
    }

    const result = await client.query(query, params);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ error: 'Error al actualizar usuario' });
  } finally {
    client.release();
  }
});

router.delete('/usuarios/:id', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;

    if (parseInt(id) === req.userId) {
      return res.status(400).json({ error: 'No puedes eliminar tu propia cuenta' });
    }

    const result = await client.query(
      'DELETE FROM usuarios WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ success: true, message: 'Usuario eliminado' });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({ error: 'Error al eliminar usuario' });
  } finally {
    client.release();
  }
});

router.get('/productos', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT * FROM productos ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  } finally {
    client.release();
  }
});

router.post('/productos', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const {
      nombre,
      descripcion,
      precio,
      imagenPrincipal,
      imagenesSecundarias,
      categoria,
      stock,
      destacado
    } = req.body;

    const result = await client.query(
      `INSERT INTO productos (
        nombre, descripcion, precio, imagen_principal, 
        imagenes_secundarias, categoria, stock, destacado
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
      RETURNING *`,
      [
        nombre,
        descripcion,
        precio,
        imagenPrincipal,
        imagenesSecundarias || [],
        categoria || null,
        stock || 0,
        destacado || 0
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({ error: 'Error al crear producto' });
  } finally {
    client.release();
  }
});

router.patch('/productos/:id', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const {
      nombre,
      descripcion,
      precio,
      imagenPrincipal,
      imagenesSecundarias,
      categoria,
      stock,
      destacado
    } = req.body;

    const result = await client.query(
      `UPDATE productos SET
        nombre = $1,
        descripcion = $2,
        precio = $3,
        imagen_principal = $4,
        imagenes_secundarias = $5,
        categoria = $6,
        stock = $7,
        destacado = $8
      WHERE id = $9
      RETURNING *`,
      [
        nombre,
        descripcion,
        precio,
        imagenPrincipal,
        imagenesSecundarias || [],
        categoria || null,
        stock || 0,
        destacado || 0,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({ error: 'Error al actualizar producto' });
  } finally {
    client.release();
  }
});

router.delete('/productos/:id', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;

    const result = await client.query(
      'DELETE FROM productos WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ success: true, message: 'Producto eliminado' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({ error: 'Error al eliminar producto' });
  } finally {
    client.release();
  }
});

router.get('/ordenes', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const result = await client.query(`
      SELECT 
        o.id,
        o.total,
        o.estado,
        o.mercadopago_id,
        o.created_at,
        u.id as usuario_id,
        u.nombre as usuario_nombre,
        u.email as usuario_email,
        json_agg(
          json_build_object(
            'id', io.id,
            'cantidad', io.cantidad,
            'precio_unitario', io.precio_unitario,
            'subtotal', io.subtotal,
            'producto_id', p.id,
            'producto_nombre', p.nombre,
            'producto_imagen', p.imagen_principal
          )
        ) as items
      FROM ordenes o
      LEFT JOIN usuarios u ON o.usuario_id = u.id
      LEFT JOIN items_orden io ON o.id = io.orden_id
      LEFT JOIN productos p ON io.producto_id = p.id
      GROUP BY o.id, u.id
      ORDER BY o.created_at DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener órdenes:', error);
    res.status(500).json({ error: 'Error al obtener órdenes' });
  } finally {
    client.release();
  }
});

router.patch('/ordenes/:id/estado', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { estado } = req.body;

    if (!['pendiente', 'pagado', 'rechazado', 'cancelado', 'enviado', 'entregado'].includes(estado)) {
      return res.status(400).json({ error: 'Estado inválido' });
    }

    const result = await client.query(
      'UPDATE ordenes SET estado = $1 WHERE id = $2 RETURNING *',
      [estado, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al actualizar orden:', error);
    res.status(500).json({ error: 'Error al actualizar orden' });
  } finally {
    client.release();
  }
});

router.delete('/ordenes/:id', verificarAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;

    const result = await client.query(
      'DELETE FROM ordenes WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    res.json({ success: true, message: 'Orden eliminada' });
  } catch (error) {
    console.error('Error al eliminar orden:', error);
    res.status(500).json({ error: 'Error al eliminar orden' });
  } finally {
    client.release();
  }
});

module.exports = router;
