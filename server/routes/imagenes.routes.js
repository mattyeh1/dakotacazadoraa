// Reference: blueprint:javascript_object_storage
const express = require('express');
const { ObjectStorageService, ObjectNotFoundError } = require('../objectStorage');
const { db } = require('../db');
const { imagenes } = require('../../shared/schema');
const { desc, eq } = require('drizzle-orm');
const { verificarAdmin } = require('../middleware/auth');

const router = express.Router();

// Endpoint para obtener URL de subida
router.post('/upload-url', verificarAdmin, async (req, res) => {
  try {
    const objectStorageService = new ObjectStorageService();
    const uploadURL = await objectStorageService.getObjectEntityUploadURL();
    res.json({ uploadURL });
  } catch (error) {
    console.error('Error getting upload URL:', error);
    res.status(500).json({ error: 'Error al obtener URL de subida' });
  }
});

// Endpoint para registrar imagen en la BD después de subirla
router.post('/register', verificarAdmin, async (req, res) => {
  try {
    const { nombre, url } = req.body;
    
    if (!nombre || !url) {
      return res.status(400).json({ error: 'Nombre y URL son requeridos' });
    }

    const objectStorageService = new ObjectStorageService();
    const normalizedPath = objectStorageService.normalizeObjectEntityPath(url);

    const [nuevaImagen] = await db.insert(imagenes).values({
      nombre,
      url: normalizedPath,
      usuarioId: req.userId,
    }).returning();

    res.status(201).json(nuevaImagen);
  } catch (error) {
    console.error('Error registering image:', error);
    res.status(500).json({ error: 'Error al registrar imagen' });
  }
});

// Endpoint para listar todas las imágenes
router.get('/', verificarAdmin, async (req, res) => {
  try {
    const todasLasImagenes = await db
      .select()
      .from(imagenes)
      .orderBy(desc(imagenes.createdAt));
    
    res.json(todasLasImagenes);
  } catch (error) {
    console.error('Error listing images:', error);
    res.status(500).json({ error: 'Error al listar imágenes' });
  }
});

// Endpoint para eliminar imagen
router.delete('/:id', verificarAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    await db.delete(imagenes).where(eq(imagenes.id, parseInt(id)));
    
    res.json({ message: 'Imagen eliminada correctamente' });
  } catch (error) {
    console.error('Error deleting image:', error);
    res.status(500).json({ error: 'Error al eliminar imagen' });
  }
});

// Endpoint para servir imágenes desde object storage
router.get('/serve/:objectPath(*)', async (req, res) => {
  const objectStorageService = new ObjectStorageService();
  try {
    const objectFile = await objectStorageService.getObjectEntityFile(
      `/objects/${req.params.objectPath}`
    );
    objectStorageService.downloadObject(objectFile, res);
  } catch (error) {
    console.error('Error serving object:', error);
    if (error instanceof ObjectNotFoundError) {
      return res.sendStatus(404);
    }
    return res.sendStatus(500);
  }
});

module.exports = router;
