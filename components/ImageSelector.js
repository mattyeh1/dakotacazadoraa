import { useState, useEffect } from 'react';

export default function ImageSelector({ value, onChange, label, token }) {
  const [imagenes, setImagenes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (showModal) {
      cargarImagenes();
    }
  }, [showModal]);

  const cargarImagenes = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/imagenes', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setImagenes(data);
    } catch (error) {
      console.error('Error cargando imágenes:', error);
    } finally {
      setLoading(false);
    }
  };

  const seleccionarImagen = (url) => {
    const fullURL = `/api/imagenes/serve${url.replace('/objects/', '/')}`;
    onChange(fullURL);
    setShowModal(false);
    setSearchTerm('');
  };

  const imagenesFilteradas = imagenes.filter(img => 
    img.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <label className="block text-sm font-semibold text-dakota-brown mb-2 font-montserrat">
        {label}
      </label>
      <div className="flex gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-4 py-3 border-2 border-dakota-sand/30 rounded-xl focus:outline-none focus:border-dakota-brown focus:ring-4 focus:ring-dakota-brown/10 transition-all duration-200 font-montserrat text-sm"
          placeholder="URL de la imagen o selecciona de la biblioteca"
        />
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-6 py-3 bg-dakota-brown text-dakota-cream rounded-xl font-semibold hover:bg-dakota-brown/90 transition-all duration-300 hover:shadow-lg hover:scale-105 whitespace-nowrap"
        >
          🖼️ Biblioteca
        </button>
      </div>

      {value && (
        <div className="mt-4 p-4 bg-dakota-cream/50 rounded-xl border border-dakota-sand/20">
          <p className="text-xs text-dakota-brown/50 mb-2 font-montserrat">Vista previa</p>
          <img 
            src={value} 
            alt="Preview" 
            className="w-full max-w-xs h-48 object-cover rounded-lg shadow-md"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
          <div className="hidden w-full max-w-xs h-48 bg-dakota-beige/30 rounded-lg items-center justify-center">
            <span className="text-dakota-brown/40">⚠️ Error al cargar imagen</span>
          </div>
        </div>
      )}

      {showModal && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={() => {
            setShowModal(false);
            setSearchTerm('');
          }}
        >
          <div 
            className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl transform transition-all duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-dakota-beige to-dakota-sand/50 p-6 border-b border-dakota-sand/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                    <span className="text-2xl">🖼️</span>
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl text-dakota-brown">Biblioteca de Imágenes</h3>
                    <p className="text-sm text-dakota-brown/60">Selecciona una imagen para tu producto</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSearchTerm('');
                  }}
                  className="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-dakota-brown hover:text-white transition-all duration-200 shadow-md"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Search Bar */}
              <div className="mt-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar imágenes..."
                    className="w-full px-4 py-3 pl-12 bg-white border-2 border-dakota-sand/30 rounded-xl focus:outline-none focus:border-dakota-brown focus:ring-4 focus:ring-dakota-brown/10 transition-all duration-200 font-montserrat"
                  />
                  <svg className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-dakota-brown/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)] bg-gradient-to-br from-dakota-cream to-dakota-beige/20">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-dakota-beige border-t-dakota-brown mb-4"></div>
                  <p className="text-dakota-brown/60 font-montserrat">Cargando imágenes...</p>
                </div>
              ) : imagenesFilteradas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="w-24 h-24 bg-dakota-beige/30 rounded-full flex items-center justify-center mb-4">
                    <span className="text-5xl opacity-50">📷</span>
                  </div>
                  <p className="text-dakota-brown/60 font-montserrat text-lg">
                    {searchTerm ? 'No se encontraron imágenes' : 'No hay imágenes disponibles'}
                  </p>
                  <p className="text-dakota-brown/40 font-montserrat text-sm mt-2">
                    {searchTerm ? 'Intenta con otro término de búsqueda' : 'Ve a la sección de Imágenes para subir algunas'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {imagenesFilteradas.map((imagen) => (
                    <div
                      key={imagen.id}
                      onClick={() => seleccionarImagen(imagen.url)}
                      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-dakota-brown"
                    >
                      <div className="relative h-40 bg-gradient-to-br from-dakota-beige to-dakota-sand/50 overflow-hidden">
                        <img
                          src={`/api/imagenes/serve${imagen.url.replace('/objects/', '/')}`}
                          alt={imagen.nombre}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                          <p className="text-white font-semibold text-sm line-clamp-2">{imagen.nombre}</p>
                        </div>
                        <div className="absolute inset-0 border-4 border-dakota-brown opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                      </div>
                      
                      <div className="p-3 bg-white">
                        <h3 className="font-semibold text-dakota-brown text-sm line-clamp-1 font-montserrat">{imagen.nombre}</h3>
                        <p className="text-xs text-dakota-brown/40 mt-1 font-montserrat">
                          {new Date(imagen.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>

                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <div className="w-8 h-8 bg-dakota-brown text-white rounded-full flex items-center justify-center shadow-lg">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-gradient-to-r from-dakota-beige/50 to-dakota-sand/20 px-6 py-4 border-t border-dakota-sand/20">
              <div className="flex items-center justify-between text-sm text-dakota-brown/60 font-montserrat">
                <span>
                  {imagenesFilteradas.length} imagen{imagenesFilteradas.length !== 1 ? 'es' : ''} 
                  {searchTerm && ' encontrada' + (imagenesFilteradas.length !== 1 ? 's' : '')}
                </span>
                <span>Haz clic en una imagen para seleccionarla</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
