const express = require('express');
const { Pool, neonConfig } = require('@neondatabase/serverless');
const ws = require('ws');
const router = express.Router();
const { verificarToken } = require('../middleware/auth');

neonConfig.webSocketConstructor = ws;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

router.post('/crear', verificarToken, async (req, res) => {
  const client = await pool.connect();
  try {
    const { items } = req.body;
    const usuarioId = req.userId;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío' });
    }

    let total = 0;
    items.forEach(item => {
      total += parseFloat(item.precio) * item.cantidad;
    });

    await client.query('BEGIN');

    const ordenResult = await client.query(
      'INSERT INTO ordenes (usuario_id, total, estado) VALUES ($1, $2, $3) RETURNING id, total',
      [usuarioId, total.toFixed(2), 'pendiente']
    );

    const orden = ordenResult.rows[0];

    for (const item of items) {
      await client.query(
        'INSERT INTO items_orden (orden_id, producto_id, cantidad, precio_unitario, subtotal) VALUES ($1, $2, $3, $4, $5)',
        [orden.id, item.id, item.cantidad, item.precio, (parseFloat(item.precio) * item.cantidad).toFixed(2)]
      );
    }

    await client.query('COMMIT');

    res.json({ 
      success: true, 
      ordenId: orden.id,
      total: orden.total
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creando orden:', error);
    res.status(500).json({ error: 'Error al crear la orden' });
  } finally {
    client.release();
  }
});

router.get('/mis-ordenes', verificarToken, async (req, res) => {
  const client = await pool.connect();
  try {
    const usuarioId = req.userId;

    const ordenesResult = await client.query(
      'SELECT id, total, estado, mercadopago_id, created_at FROM ordenes WHERE usuario_id = $1 ORDER BY created_at DESC',
      [usuarioId]
    );

    const ordenesConItems = await Promise.all(
      ordenesResult.rows.map(async (orden) => {
        const itemsResult = await client.query(
          `SELECT 
            io.id,
            io.cantidad,
            io.precio_unitario,
            io.subtotal,
            p.id as producto_id,
            p.nombre as producto_nombre,
            p.imagen_principal as producto_imagen,
            p.categoria as producto_categoria
          FROM items_orden io
          INNER JOIN productos p ON io.producto_id = p.id
          WHERE io.orden_id = $1`,
          [orden.id]
        );

        return {
          id: orden.id,
          total: orden.total,
          estado: orden.estado,
          mercadopagoId: orden.mercadopago_id,
          createdAt: orden.created_at,
          items: itemsResult.rows.map(item => ({
            id: item.id,
            cantidad: item.cantidad,
            precioUnitario: item.precio_unitario,
            subtotal: item.subtotal,
            producto: {
              id: item.producto_id,
              nombre: item.producto_nombre,
              imagenPrincipal: item.producto_imagen,
              categoria: item.producto_categoria
            }
          }))
        };
      })
    );

    res.json(ordenesConItems);

  } catch (error) {
    console.error('Error obteniendo órdenes:', error);
    res.status(500).json({ error: 'Error al obtener las órdenes' });
  } finally {
    client.release();
  }
});

router.patch('/:id/estado', verificarToken, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { estado, mercadopagoId } = req.body;
    const usuarioId = req.userId;

    const ordenExistenteResult = await client.query(
      'SELECT * FROM ordenes WHERE id = $1',
      [parseInt(id)]
    );

    if (ordenExistenteResult.rows.length === 0) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    const ordenExistente = ordenExistenteResult.rows[0];

    if (ordenExistente.usuario_id !== usuarioId) {
      return res.status(403).json({ error: 'No autorizado' });
    }

    if (mercadopagoId) {
      await client.query(
        'UPDATE ordenes SET estado = $1, mercadopago_id = $2 WHERE id = $3',
        [estado, mercadopagoId, parseInt(id)]
      );
    } else {
      await client.query(
        'UPDATE ordenes SET estado = $1 WHERE id = $2',
        [estado, parseInt(id)]
      );
    }

    res.json({ success: true });

  } catch (error) {
    console.error('Error actualizando orden:', error);
    res.status(500).json({ error: 'Error al actualizar la orden' });
  } finally {
    client.release();
  }
});

module.exports = router;
