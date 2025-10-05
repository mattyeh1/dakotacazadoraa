export default async function handler(req, res) {
  try {
    const response = await fetch('http://localhost:3001/api/productos');
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
}
