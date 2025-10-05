const { Pool, neonConfig } = require('@neondatabase/serverless');
const ws = require('ws');
require('dotenv').config();

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function seed() {
  const client = await pool.connect();
  
  try {
    const productosEjemplo = [
      {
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

    const existingCount = await client.query('SELECT COUNT(*) FROM productos');
    if (parseInt(existingCount.rows[0].count) > 0) {
      console.log('✓ La base de datos ya contiene productos');
      return;
    }

    for (const producto of productosEjemplo) {
      await client.query(
        'INSERT INTO productos (nombre, descripcion, precio, imagen_principal, imagenes_secundarias, categoria, stock, destacado) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
        [producto.nombre, producto.descripcion, producto.precio, producto.imagenPrincipal, producto.imagenesSecundarias, producto.categoria, producto.stock, producto.destacado]
      );
    }

    console.log('✓ Base de datos poblada con productos de ejemplo');
  } catch (error) {
    console.error('Error al poblar la base de datos:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
