export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:3001';
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    const response = await fetch(`${backendUrl}/api/ordenes/mis-ordenes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.status(200).json(data);
  } catch (error) {
    console.error('Error en API route mis-ordenes:', error);
    res.status(500).json({ error: 'Error al obtener las órdenes' });
  }
}
