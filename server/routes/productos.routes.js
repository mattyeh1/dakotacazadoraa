const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const productosEjemplo = [
      {
        id: 1,
        nombre: "Anillo Firenze",
        descripcion: "Elegante anillo de plata italiana con acabado artesanal, inspirado en la arquitectura renacentista de Florencia.",
        precio: "89.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
        imagenesSecundarias: [
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
          "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
        ],
        categoria: "Anillos",
        stock: 15,
        destacado: 1
      },
      {
        id: 2,
        nombre: "Collar Venezia",
        descripcion: "Collar de cadena fina con colgante de piedra natural, diseño minimalista y sofisticado.",
        precio: "125.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
        imagenesSecundarias: [
          "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80"
        ],
        categoria: "Collares",
        stock: 8,
        destacado: 1
      },
      {
        id: 3,
        nombre: "Pulsera Milano",
        descripcion: "Pulsera de eslabones delicados con cierre de seguridad, perfecta para uso diario o especial.",
        precio: "75.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
        imagenesSecundarias: [],
        categoria: "Pulseras",
        stock: 20,
        destacado: 0
      },
      {
        id: 4,
        nombre: "Aretes Roma",
        descripcion: "Aretes colgantes con diseño geométrico inspirado en el arte romano clásico.",
        precio: "95.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
        imagenesSecundarias: [
          "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80"
        ],
        categoria: "Aretes",
        stock: 12,
        destacado: 1
      },
      {
        id: 5,
        nombre: "Anillo Capri",
        descripcion: "Anillo apilable con textura artesanal, ideal para combinar con otras piezas.",
        precio: "65.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&q=80",
        imagenesSecundarias: [],
        categoria: "Anillos",
        stock: 25,
        destacado: 0
      },
      {
        id: 6,
        nombre: "Collar Positano",
        descripcion: "Collar de cadena gruesa con acabado pulido, pieza statement para ocasiones especiales.",
        precio: "150.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
        imagenesSecundarias: [],
        categoria: "Collares",
        stock: 5,
        destacado: 1
      }
    ];

    res.json(productosEjemplo);
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const productosEjemplo = [
      {
        id: 1,
        nombre: "Anillo Firenze",
        descripcion: "Elegante anillo de plata italiana con acabado artesanal, inspirado en la arquitectura renacentista de Florencia.",
        precio: "89.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
        imagenesSecundarias: [
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
          "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
        ],
        categoria: "Anillos",
        stock: 15,
        destacado: 1
      },
      {
        id: 2,
        nombre: "Collar Venezia",
        descripcion: "Collar de cadena fina con colgante de piedra natural, diseño minimalista y sofisticado.",
        precio: "125.00",
        imagenPrincipal: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
        imagenesSecundarias: [
          "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80"
        ],
        categoria: "Collares",
        stock: 8,
        destacado: 1
      }
    ];

    const producto = productosEjemplo.find(p => p.id === parseInt(id));
    
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});

module.exports = router;
