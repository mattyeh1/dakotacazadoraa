import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  const [productosDestacados, setProductosDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/productos')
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
    <div className="min-h-screen flex flex-col bg-dakota-cream">
      <Navbar />
      
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dakota-beige via-dakota-nude to-dakota-sand"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,229,180,0.3),transparent_50%)]"></div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl animate-fade-in">
          <div className="mb-6">
            <span className="inline-block text-dakota-brown/60 tracking-[0.3em] text-sm font-medium uppercase mb-4">
              Bijouterie Italiana de Lujo
            </span>
          </div>
          <h1 className="font-serif font-bold text-dakota-brown mb-8 tracking-tight leading-[1.1] text-balance">
            Dakota Cazadora
          </h1>
          <p className="text-xl md:text-2xl text-dakota-brown/75 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Descubre nuestra exclusiva colección de joyería artesanal, donde la elegancia italiana se encuentra con el diseño contemporáneo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/tienda" className="btn-primary">
              Explorar Colección
            </Link>
            <Link href="/nosotros" className="btn-secondary">
              Nuestra Historia
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-dakota-brown/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section className="section-spacing px-6">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <span className="inline-block text-dakota-brown/50 tracking-[0.2em] text-xs font-medium uppercase mb-3">
              Selección Exclusiva
            </span>
            <h2 className="font-serif font-semibold text-dakota-brown mb-4">
              Piezas Destacadas
            </h2>
            <div className="w-20 h-1 bg-dakota-brown/20 mx-auto mb-6"></div>
            <p className="text-dakota-brown/70 text-lg max-w-2xl mx-auto">
              Cada pieza es una obra de arte única, creada con dedicación y pasión
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-dakota-brown/20 border-t-dakota-brown"></div>
              <p className="text-dakota-brown/60 mt-4">Cargando productos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {productosDestacados.map((producto, index) => (
                <Link 
                  href={`/producto/${producto.id}`} 
                  key={producto.id} 
                  className="group animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="card-product">
                    <div className="aspect-square overflow-hidden bg-gradient-to-br from-dakota-nude to-dakota-sand relative">
                      <img 
                        src={producto.imagenPrincipal} 
                        alt={producto.nombre}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-dakota-brown/0 group-hover:bg-dakota-brown/10 transition-colors duration-300"></div>
                    </div>
                    <div className="p-6 bg-white">
                      <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-2 group-hover:text-dakota-brown-light transition-colors">
                        {producto.nombre}
                      </h3>
                      <p className="text-dakota-brown/60 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {producto.descripcion}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-dakota-brown font-bold text-xl">
                          ${producto.precio}
                        </p>
                        <span className="text-dakota-brown/40 group-hover:text-dakota-brown transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <Link href="/tienda" className="btn-secondary inline-flex items-center gap-2">
              Ver Toda la Colección
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative section-spacing px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dakota-beige to-dakota-sand opacity-50"></div>
        
        <div className="relative z-10 max-w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block text-dakota-brown/50 tracking-[0.2em] text-xs font-medium uppercase mb-4">
                Tradición y Excelencia
              </span>
              <h2 className="font-serif font-semibold text-dakota-brown mb-6">
                Artesanía Italiana
              </h2>
              <div className="w-20 h-1 bg-dakota-brown/20 mb-8"></div>
              <p className="text-dakota-brown/80 text-lg mb-6 leading-relaxed">
                Cada pieza de Dakota Cazadora es creada a mano por maestros artesanos italianos, 
                combinando técnicas ancestrales con diseños contemporáneos.
              </p>
              <p className="text-dakota-brown/70 mb-8 leading-relaxed">
                Nuestra joyería no solo complementa tu estilo, sino que cuenta una historia de 
                dedicación, pasión y excelencia transmitida de generación en generación.
              </p>
              <Link href="/nosotros" className="inline-flex items-center gap-2 text-dakota-brown font-medium hover:gap-4 transition-all">
                Conoce Nuestra Historia
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              <div className="aspect-square bg-gradient-to-br from-dakota-nude to-dakota-sand rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-500"></div>
              <div className="aspect-square bg-gradient-to-br from-dakota-sand to-dakota-beige rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-500 translate-y-8"></div>
              <div className="aspect-square bg-gradient-to-br from-dakota-beige to-dakota-nude rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-500 -translate-y-8"></div>
              <div className="aspect-square bg-gradient-to-br from-dakota-nude/60 to-dakota-sand/60 rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing px-6 bg-white">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-dakota-brown/50 tracking-[0.2em] text-xs font-medium uppercase mb-3">
              ¿Por qué elegirnos?
            </span>
            <h2 className="font-serif font-semibold text-dakota-brown mb-4">
              La Diferencia Dakota
            </h2>
            <div className="w-20 h-1 bg-dakota-brown/20 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-dakota-beige rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-dakota-brown transition-all duration-300 shadow-md group-hover:shadow-xl">
                <svg className="w-10 h-10 text-dakota-brown group-hover:text-dakota-cream transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Calidad Premium</h3>
              <p className="text-dakota-brown/70 leading-relaxed">
                Materiales nobles y técnicas artesanales que garantizan piezas de máxima calidad
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-dakota-beige rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-dakota-brown transition-all duration-300 shadow-md group-hover:shadow-xl">
                <svg className="w-10 h-10 text-dakota-brown group-hover:text-dakota-cream transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Tradición Italiana</h3>
              <p className="text-dakota-brown/70 leading-relaxed">
                Herencia artesanal transmitida por generaciones de maestros joyeros
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-dakota-beige rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-dakota-brown transition-all duration-300 shadow-md group-hover:shadow-xl">
                <svg className="w-10 h-10 text-dakota-brown group-hover:text-dakota-cream transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Diseño Único</h3>
              <p className="text-dakota-brown/70 leading-relaxed">
                Piezas exclusivas que expresan personalidad y se convierten en atemporales
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
