import { useState, useEffect } from 'react';

export default function ImageSelector({ value, onChange, label, token }) {
  const [imagenes, setImagenes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showModal) {
      cargarImagenes();
    }
  }, [showModal]);

  const cargarImagenes = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/imagenes', {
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
    const fullURL = `http://localhost:3001/api/imagenes/serve${url.replace('/objects/', '/')}`;
    onChange(fullURL);
    setShowModal(false);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-dakota-brown mb-2">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-4 py-2 border border-dakota-sand rounded-sm focus:outline-none focus:ring-2 focus:ring-dakota-brown/50"
          placeholder="URL de la imagen"
        />
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-dakota-brown text-dakota-cream rounded-sm hover:bg-dakota-brown/90 transition-colors"
        >
          🖼️ Seleccionar
        </button>
      </div>

      {value && (
        <div className="mt-2">
          <img 
            src={value} 
            alt="Preview" 
            className="h-32 w-32 object-cover rounded-sm border border-dakota-sand"
            onError={(e) => e.target.style.display = 'none'}
          />
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden flex flex-col">
            <div className="p-4 border-b border-dakota-sand flex justify-between items-center">
              <h3 className="text-xl font-semibold text-dakota-brown">Seleccionar Imagen</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-dakota-brown hover:text-dakota-brown/70 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              {loading ? (
                <p className="text-center py-8 text-dakota-brown/60">Cargando...</p>
              ) : imagenes.length === 0 ? (
                <p className="text-center py-8 text-dakota-brown/60">
                  No hay imágenes disponibles. Ve a la sección de Imágenes para subir algunas.
                </p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {imagenes.map((imagen) => (
                    <div
                      key={imagen.id}
                      onClick={() => seleccionarImagen(imagen.url)}
                      className="cursor-pointer border border-dakota-sand rounded-sm overflow-hidden hover:ring-2 hover:ring-dakota-brown transition-all"
                    >
                      <div className="relative h-32 bg-dakota-beige">
                        <img
                          src={`http://localhost:3001/api/imagenes/serve${imagen.url.replace('/objects/', '/')}`}
                          alt={imagen.nombre}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2">
                        <p className="text-sm text-dakota-brown truncate">{imagen.nombre}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
