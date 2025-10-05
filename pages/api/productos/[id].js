export default async function handler(req, res) {
  const { id } = req.query;
  
  try {
    const response = await fetch(`http://localhost:3001/api/productos/${id}`);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error('Error fetching producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
}
