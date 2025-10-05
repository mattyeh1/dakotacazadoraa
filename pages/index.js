import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  const [productosDestacados, setProductosDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/productos')
      .then(res => res.json())
      .then(data => {
        const destacados = data.filter(p => p.destacado === 1).slice(0, 4);
        setProductosDestacados(destacados);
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
      
      <section className="relative h-[600px] bg-dakota-beige flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dakota-cream/30"></div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="font-serif text-6xl md:text-7xl font-bold text-dakota-brown mb-6 tracking-tight">
            Dakota Cazadora
          </h1>
          <p className="text-xl md:text-2xl text-dakota-brown/80 mb-8 font-light">
            Bijouterie Italiana de Lujo
          </p>
          <p className="text-lg text-dakota-brown/70 mb-10 max-w-2xl mx-auto">
            Descubre nuestra exclusiva colección de joyería artesanal, donde la elegancia italiana se encuentra con el diseño contemporáneo.
          </p>
          <Link href="/tienda" className="inline-block bg-dakota-brown text-dakota-cream px-10 py-4 rounded-sm hover:bg-dakota-brown/90 transition-colors font-medium tracking-wide">
            Explorar Colección
          </Link>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-dakota-brown mb-4">
              Piezas Destacadas
            </h2>
            <p className="text-dakota-brown/70 text-lg max-w-2xl mx-auto">
              Selección especial de nuestras creaciones más exclusivas
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-dakota-brown/60">Cargando productos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {productosDestacados.map(producto => (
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
                      <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-2">
                        {producto.nombre}
                      </h3>
                      <p className="text-dakota-brown/70 text-sm mb-3 line-clamp-2">
                        {producto.descripcion}
                      </p>
                      <p className="text-dakota-brown font-semibold text-lg">
                        ${producto.precio}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/tienda" className="inline-block border-2 border-dakota-brown text-dakota-brown px-8 py-3 rounded-sm hover:bg-dakota-brown hover:text-dakota-cream transition-colors font-medium">
              Ver Toda la Colección
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-dakota-beige py-20 px-6">
        <div className="max-w-container mx-auto text-center">
          <h2 className="font-serif text-4xl font-semibold text-dakota-brown mb-6">
            Artesanía Italiana
          </h2>
          <p className="text-dakota-brown/80 text-lg max-w-3xl mx-auto leading-relaxed">
            Cada pieza de Dakota Cazadora es creada a mano por artesanos italianos, 
            combinando técnicas tradicionales con diseños contemporáneos. 
            Nuestra joyería no solo complementa tu estilo, sino que cuenta una historia de dedicación y excelencia.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
