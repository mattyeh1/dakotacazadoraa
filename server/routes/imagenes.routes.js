// Reference: blueprint:javascript_object_storage
const express = require('express');
const { ObjectStorageService, ObjectNotFoundError } = require('../objectStorage');
const { Pool, neonConfig } = require('@neondatabase/serverless');
const { drizzle } = require('drizzle-orm/neon-serverless');
const { pgTable, serial, varchar, text, integer, timestamp } = require('drizzle-orm/pg-core');
const { desc, eq } = require('drizzle-orm');
const ws = require('ws');
const { verificarAdmin } = require('../middleware/auth');

neonConfig.webSocketConstructor = ws;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

// Define imagenes table inline
const imagenes = pgTable('imagenes', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 255 }).notNull(),
  url: text('url').notNull(),
  usuarioId: integer('usuario_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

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
    
    // First, get the image record to retrieve the object path
    const [imagen] = await db
      .select()
      .from(imagenes)
      .where(eq(imagenes.id, parseInt(id)))
      .limit(1);
    
    if (!imagen) {
      return res.status(404).json({ error: 'Imagen no encontrada' });
    }
    
    // Delete the object from storage
    const objectStorageService = new ObjectStorageService();
    let storageDeleted = false;
    try {
      const result = await objectStorageService.deleteObject(imagen.url);
      storageDeleted = result.existed;
      if (!result.existed) {
        console.warn(`Image ${id}: object not found in storage, cleaning up DB record`);
      }
    } catch (storageError) {
      // Log the error but don't fail the deletion if the object is already missing
      console.error('Error deleting object from storage:', storageError);
      // If it's a fatal storage error (not just missing file), still proceed with DB cleanup
      // to avoid orphaned records
    }
    
    // Delete from database regardless of storage result
    // This ensures DB cleanup even if file is already gone
    await db.delete(imagenes).where(eq(imagenes.id, parseInt(id)));
    
    res.json({ message: 'Imagen eliminada correctamente' });
  } catch (error) {
    console.error('Error deleting image:', error);
    res.status(500).json({ error: 'Error al eliminar imagen' });
  }
});

// Endpoint para servir imágenes desde object storage
router.get(/^\/serve\/(.+)/, async (req, res) => {
  const objectStorageService = new ObjectStorageService();
  try {
    const objectPath = req.params[0];
    const objectFile = await objectStorageService.getObjectEntityFile(
      `/objects/${objectPath}`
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
