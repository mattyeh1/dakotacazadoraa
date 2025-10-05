import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Tienda() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/productos')
      .then(res => res.json())
      .then(data => {
        setProductos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error cargando productos:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow">
        <div className="bg-dakota-beige py-16 px-6">
          <div className="max-w-container mx-auto text-center">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-dakota-brown mb-4">
              Nuestra Colección
            </h1>
            <p className="text-dakota-brown/70 text-lg max-w-2xl mx-auto">
              Explora nuestra selección exclusiva de joyería artesanal italiana
            </p>
          </div>
        </div>

        <div className="max-w-container mx-auto px-6 py-16">
          <div className="mb-8 flex justify-between items-center">
            <p className="text-dakota-brown/70">
              {productos.length} {productos.length === 1 ? 'producto' : 'productos'}
            </p>
            
            <div className="flex gap-4">
              <select className="bg-dakota-beige border border-dakota-sand text-dakota-brown px-4 py-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-dakota-sand">
                <option value="">Todas las categorías</option>
                <option value="anillos">Anillos</option>
                <option value="collares">Collares</option>
                <option value="pulseras">Pulseras</option>
                <option value="aretes">Aretes</option>
              </select>
              
              <select className="bg-dakota-beige border border-dakota-sand text-dakota-brown px-4 py-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-dakota-sand">
                <option value="">Ordenar por</option>
                <option value="precio-asc">Precio: Menor a Mayor</option>
                <option value="precio-desc">Precio: Mayor a Menor</option>
                <option value="nombre">Nombre A-Z</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-dakota-brown/60 text-lg">Cargando productos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {productos.map(producto => (
                <Link href={`/producto/${producto.id}`} key={producto.id} className="group">
                  <div className="bg-dakota-beige rounded-sm overflow-hidden transition-transform hover:-translate-y-1 duration-300">
                    <div className="aspect-square overflow-hidden bg-dakota-nude">
                      <img 
                        src={producto.imagenPrincipal} 
                        alt={producto.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-serif text-xl font-semibold text-dakota-brown">
                          {producto.nombre}
                        </h3>
                        {producto.destacado === 1 && (
                          <span className="text-xs bg-dakota-brown text-dakota-cream px-2 py-1 rounded-full">
                            Destacado
                          </span>
                        )}
                      </div>
                      <p className="text-dakota-brown/60 text-sm mb-1">
                        {producto.categoria}
                      </p>
                      <p className="text-dakota-brown/70 text-sm mb-3 line-clamp-2">
                        {producto.descripcion}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-dakota-brown font-semibold text-lg">
                          ${producto.precio}
                        </p>
                        <p className="text-dakota-brown/60 text-sm">
                          Stock: {producto.stock}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
