const express = require('express');
const router = express.Router();

router.post('/crear-preferencia-pago', async (req, res) => {
  try {
    const { MercadoPagoConfig, Preference } = require('mercadopago');
    
    if (!process.env.MERCADOPAGO_ACCESS_TOKEN) {
      return res.status(500).json({ 
        error: 'MERCADOPAGO_ACCESS_TOKEN no configurado. Por favor, configura tu Access Token de Mercado Pago en las variables de entorno.' 
      });
    }

    const client = new MercadoPagoConfig({ 
      accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
    });
    const preference = new Preference(client);

    const { items, payer, ordenId } = req.body;

    const preferenceData = {
      items: items.map(item => ({
        title: item.title,
        quantity: item.quantity,
        unit_price: parseFloat(item.unit_price),
        currency_id: 'USD'
      })),
      payer: payer || {},
      back_urls: {
        success: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/pago-exitoso`,
        failure: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/pago-fallido`,
        pending: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/pago-pendiente`
      },
      auto_return: 'approved',
      notification_url: `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/webhook-mercadopago`,
      external_reference: ordenId ? ordenId.toString() : null,
      metadata: {
        orden_id: ordenId
      }
    };

    const result = await preference.create({ body: preferenceData });

    res.json({
      id: result.id,
      init_point: result.init_point,
      sandbox_init_point: result.sandbox_init_point
    });

  } catch (error) {
    console.error('Error creando preferencia de pago:', error);
    res.status(500).json({ 
      error: 'Error al crear preferencia de pago',
      details: error.message 
    });
  }
});

router.post('/webhook-mercadopago', async (req, res) => {
  try {
    const { type, data } = req.body;
    
    if (type === 'payment') {
      console.log('Notificación de pago recibida:', data);
      
      if (data && data.id) {
        const { MercadoPagoConfig, Payment } = require('mercadopago');
        const { db } = require('../db');
        const { ordenes } = require('../../shared/schema');
        const { eq } = require('drizzle-orm');
        
        const client = new MercadoPagoConfig({ 
          accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
        });
        const payment = new Payment(client);
        
        const paymentInfo = await payment.get({ id: data.id });
        
        if (paymentInfo && paymentInfo.external_reference) {
          const ordenId = parseInt(paymentInfo.external_reference);
          let nuevoEstado = 'pendiente';
          
          if (paymentInfo.status === 'approved') {
            nuevoEstado = 'pagado';
          } else if (paymentInfo.status === 'rejected') {
            nuevoEstado = 'rechazado';
          } else if (paymentInfo.status === 'cancelled') {
            nuevoEstado = 'cancelado';
          }
          
          await db
            .update(ordenes)
            .set({ 
              estado: nuevoEstado,
              mercadopagoId: data.id.toString()
            })
            .where(eq(ordenes.id, ordenId));
          
          console.log(`Orden ${ordenId} actualizada a estado: ${nuevoEstado}`);
        }
      }
    }
    
    res.status(200).send('OK');
  } catch (error) {
    console.error('Error procesando webhook:', error);
    res.status(500).send('Error');
  }
});

module.exports = router;
