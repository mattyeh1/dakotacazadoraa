export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { path } = req.query;
    const objectPath = Array.isArray(path) ? path.join('/') : path;

    const backendUrl = process.env.BACKEND_URL || 'http://localhost:3001';

    const response = await fetch(`${backendUrl}/api/imagenes/serve/${objectPath}`);

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Imagen no encontrada' });
    }

    const contentType = response.headers.get('content-type');
    const imageBuffer = await response.arrayBuffer();

    res.setHeader('Content-Type', contentType || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(Buffer.from(imageBuffer));
  } catch (error) {
    console.error('Error sirviendo imagen:', error);
    res.status(500).json({ error: 'Error sirviendo imagen' });
  }
}
