export default async function handler(req, res) {
  try {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:3001';
    const response = await fetch(`${backendUrl}/api/productos`);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
}
