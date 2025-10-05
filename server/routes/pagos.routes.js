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

    const { items, payer } = req.body;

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
      notification_url: `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/webhook-mercadopago`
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
    }
    
    res.status(200).send('OK');
  } catch (error) {
    console.error('Error procesando webhook:', error);
    res.status(500).send('Error');
  }
});

module.exports = router;
