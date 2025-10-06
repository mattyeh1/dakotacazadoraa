import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Tienda() {
  const [productos, setProductos] = useState([]);
  const [productosFiltrados, setProductosFiltrados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('');
  const [ordenSeleccionado, setOrdenSeleccionado] = useState('');

  useEffect(() => {
    fetch('/api/productos')
      .then(res => res.json())
      .then(data => {
        setProductos(data);
        setProductosFiltrados(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error cargando productos:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let resultado = [...productos];

    if (categoriaSeleccionada) {
      resultado = resultado.filter(p => 
        p.categoria.toLowerCase() === categoriaSeleccionada.toLowerCase()
      );
    }

    if (ordenSeleccionado === 'precio-asc') {
      resultado.sort((a, b) => parseFloat(a.precio) - parseFloat(b.precio));
    } else if (ordenSeleccionado === 'precio-desc') {
      resultado.sort((a, b) => parseFloat(b.precio) - parseFloat(a.precio));
    } else if (ordenSeleccionado === 'nombre') {
      resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    setProductosFiltrados(resultado);
  }, [categoriaSeleccionada, ordenSeleccionado, productos]);

  return (
    <div className="min-h-screen flex flex-col bg-dakota-cream">
      <Navbar />
      
      <div className="flex-grow">
        <div className="relative bg-gradient-to-br from-dakota-beige via-dakota-nude to-dakota-sand py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,229,180,0.4),transparent_50%)]"></div>
          <div className="relative z-10 max-w-container mx-auto text-center">
            <span className="inline-block text-dakota-brown/60 tracking-[0.3em] text-sm font-medium uppercase mb-4">
              Colección Exclusiva
            </span>
            <h1 className="font-serif font-bold text-dakota-brown mb-6 text-balance">
              Nuestra Colección
            </h1>
            <p className="text-dakota-brown/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Explora nuestra selección exclusiva de joyería artesanal italiana, creada con pasión y dedicación
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-dakota-brown font-medium text-lg mb-2">
                {productosFiltrados.length} {productosFiltrados.length === 1 ? 'Pieza' : 'Piezas'}
              </p>
              <p className="text-dakota-brown/60 text-sm">
                {categoriaSeleccionada ? `Categoría: ${categoriaSeleccionada}` : 'Todas las categorías'}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <select 
                value={categoriaSeleccionada}
                onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                className="input-field cursor-pointer"
              >
                <option value="">Todas las categorías</option>
                <option value="anillos">Anillos</option>
                <option value="collares">Collares</option>
                <option value="pulseras">Pulseras</option>
                <option value="aretes">Aretes</option>
              </select>
              
              <select 
                value={ordenSeleccionado}
                onChange={(e) => setOrdenSeleccionado(e.target.value)}
                className="input-field cursor-pointer"
              >
                <option value="">Ordenar por</option>
                <option value="precio-asc">Precio: Menor a Mayor</option>
                <option value="precio-desc">Precio: Mayor a Menor</option>
                <option value="nombre">Nombre A-Z</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-32">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-dakota-brown/20 border-t-dakota-brown"></div>
              <p className="text-dakota-brown/60 text-lg mt-6">Cargando colección...</p>
            </div>
          ) : productosFiltrados.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-dakota-beige rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-dakota-brown/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">
                No hay productos en esta categoría
              </h3>
              <p className="text-dakota-brown/60 mb-8">
                Intenta seleccionar otra categoría o ver toda la colección
              </p>
              <button 
                onClick={() => setCategoriaSeleccionada('')}
                className="btn-secondary"
              >
                Ver Todos los Productos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {productosFiltrados.map((producto, index) => (
                <Link 
                  href={`/producto/${producto.id}`} 
                  key={producto.id} 
                  className="group animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="card-product h-full flex flex-col">
                    <div className="aspect-square overflow-hidden bg-gradient-to-br from-dakota-nude to-dakota-sand relative">
                      {producto.destacado === 1 && (
                        <div className="absolute top-4 right-4 z-10">
                          <span className="inline-flex items-center gap-1 bg-dakota-brown text-dakota-cream text-xs font-medium px-3 py-1.5 rounded-full shadow-lg">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            Destacado
                          </span>
                        </div>
                      )}
                      <img 
                        src={producto.imagenPrincipal} 
                        alt={producto.nombre}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-dakota-brown/0 group-hover:bg-dakota-brown/10 transition-colors duration-300"></div>
                      
                      {producto.stock < 5 && producto.stock > 0 && (
                        <div className="absolute bottom-4 left-4">
                          <span className="inline-block bg-dakota-nude/90 text-dakota-brown text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                            ¡Últimas unidades!
                          </span>
                        </div>
                      )}
                      
                      {producto.stock === 0 && (
                        <div className="absolute inset-0 bg-dakota-brown/50 flex items-center justify-center">
                          <span className="bg-white text-dakota-brown text-sm font-semibold px-6 py-2 rounded-full">
                            Agotado
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6 bg-white flex-grow flex flex-col">
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-serif text-xl font-semibold text-dakota-brown group-hover:text-dakota-brown-light transition-colors flex-grow pr-2">
                            {producto.nombre}
                          </h3>
                        </div>
                        <p className="text-dakota-brown/50 text-xs uppercase tracking-wider mb-3 font-medium">
                          {producto.categoria}
                        </p>
                        <p className="text-dakota-brown/60 text-sm mb-4 line-clamp-2 leading-relaxed">
                          {producto.descripcion}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-dakota-brown/10">
                        <div>
                          <p className="text-dakota-brown font-bold text-2xl">
                            ${producto.precio}
                          </p>
                          <p className="text-dakota-brown/40 text-xs mt-1">
                            Stock: {producto.stock}
                          </p>
                        </div>
                        <div className="text-dakota-brown/40 group-hover:text-dakota-brown group-hover:translate-x-1 transition-all">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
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
