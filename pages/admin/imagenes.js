import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/router';
import AdminLayout from '../../components/AdminLayout';
import { ObjectUploader } from '../../components/ObjectUploader';

export default function ImagenesAdmin() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [imagenes, setImagenes] = useState([]);
  const [loadingImages, setLoadingImages] = useState(true);
  const [nombreImagen, setNombreImagen] = useState('');
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!loading && (!user || user.rol !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user && user.rol === 'admin') {
      cargarImagenes();
    }
  }, [user]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const cargarImagenes = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/admin/imagenes', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setImagenes(data);
    } catch (error) {
      console.error('Error cargando imágenes:', error);
      showToast('Error al cargar imágenes', 'error');
    } finally {
      setLoadingImages(false);
    }
  };

  const handleGetUploadParameters = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/admin/imagenes/upload-url', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    return {
      method: 'PUT',
      url: data.uploadURL,
    };
  };

  const handleComplete = async (result) => {
    if (result.successful && result.successful.length > 0) {
      const uploadedFile = result.successful[0];
      const uploadURL = uploadedFile.uploadURL;

      if (!nombreImagen.trim()) {
        showToast('Por favor ingresa un nombre para la imagen', 'error');
        return;
      }

      setUploading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/admin/imagenes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            nombre: nombreImagen,
            url: uploadURL
          })
        });

        if (res.ok) {
          showToast('¡Imagen subida exitosamente!', 'success');
          setNombreImagen('');
          await cargarImagenes();
        } else {
          showToast('Error al registrar imagen', 'error');
        }
      } catch (error) {
        console.error('Error:', error);
        showToast('Error al procesar la imagen', 'error');
      } finally {
        setUploading(false);
      }
    }
  };

  const eliminarImagen = async (id) => {
    setDeleting(id);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/admin/imagenes', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id })
      });

      if (res.ok) {
        showToast('Imagen eliminada correctamente', 'success');
        setImagenes(imagenes.filter(img => img.id !== id));
        setSelectedImage(null);
      } else {
        showToast('Error al eliminar imagen', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      showToast('Error al eliminar imagen', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const copiarURL = (url) => {
    const fullURL = `/api/imagenes/serve${url.replace('/objects/', '/')}`;
    navigator.clipboard.writeText(fullURL);
    showToast('URL copiada al portapapeles', 'success');
  };

  if (loading || !user || user.rol !== 'admin') {
    return null;
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-dakota-cream via-dakota-cream to-dakota-beige/30 p-4 md:p-8">
        
        {/* Toast Notification */}
        {toast.show && (
          <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-2xl transform transition-all duration-300 ${
            toast.type === 'success' ? 'bg-green-50 text-green-800 border-l-4 border-green-500' : 'bg-red-50 text-red-800 border-l-4 border-red-500'
          }`}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{toast.type === 'success' ? '✓' : '✕'}</span>
              <span className="font-medium">{toast.message}</span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-playfair text-4xl md:text-5xl text-dakota-brown mb-3">
            Galería de Imágenes
          </h1>
          <p className="text-dakota-brown/60 font-montserrat">
            Administra las imágenes de tus productos
          </p>
        </div>

        {/* Upload Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-dakota-sand/20 p-6 md:p-8 mb-8 transition-all duration-300 hover:shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-dakota-beige rounded-xl flex items-center justify-center">
              <span className="text-2xl">📸</span>
            </div>
            <div>
              <h2 className="font-playfair text-2xl text-dakota-brown">Nueva Imagen</h2>
              <p className="text-sm text-dakota-brown/50">Sube imágenes de alta calidad</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-dakota-brown mb-2 font-montserrat">
                Nombre de la imagen
              </label>
              <input
                type="text"
                value={nombreImagen}
                onChange={(e) => setNombreImagen(e.target.value)}
                className="w-full px-4 py-3 border-2 border-dakota-sand/30 rounded-xl focus:outline-none focus:border-dakota-brown focus:ring-4 focus:ring-dakota-brown/10 transition-all duration-200 font-montserrat"
                placeholder="Ej: Collar Venezia - Vista Principal"
                disabled={uploading}
              />
            </div>
            
            <div className="flex items-center justify-center">
              <ObjectUploader
                maxNumberOfFiles={1}
                maxFileSize={5242880}
                onGetUploadParameters={handleGetUploadParameters}
                onComplete={handleComplete}
                disabled={uploading || !nombreImagen.trim()}
              >
                <div className={`px-8 py-4 bg-dakota-brown text-dakota-cream rounded-xl font-semibold transition-all duration-300 ${
                  uploading || !nombreImagen.trim() 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:bg-dakota-brown/90 hover:shadow-lg hover:scale-105 cursor-pointer'
                }`}>
                  {uploading ? '⏳ Subiendo...' : '📁 Seleccionar y Subir Imagen'}
                </div>
              </ObjectUploader>
            </div>
          </div>
        </div>

        {/* Images Grid */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-dakota-sand/20 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-dakota-beige rounded-xl flex items-center justify-center">
                <span className="text-2xl">🖼️</span>
              </div>
              <div>
                <h2 className="font-playfair text-2xl text-dakota-brown">Biblioteca</h2>
                <p className="text-sm text-dakota-brown/50">{imagenes.length} imagen{imagenes.length !== 1 ? 'es' : ''} disponible{imagenes.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>
          
          {loadingImages ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-dakota-beige border-t-dakota-brown mb-4"></div>
              <p className="text-dakota-brown/60 font-montserrat">Cargando imágenes...</p>
            </div>
          ) : imagenes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-24 h-24 bg-dakota-beige/30 rounded-full flex items-center justify-center mb-4">
                <span className="text-5xl opacity-50">📷</span>
              </div>
              <p className="text-dakota-brown/60 font-montserrat text-lg">No hay imágenes subidas</p>
              <p className="text-dakota-brown/40 font-montserrat text-sm mt-2">Comienza subiendo tu primera imagen</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {imagenes.map((imagen) => (
                <div
                  key={imagen.id}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-dakota-sand/20"
                  onClick={() => setSelectedImage(imagen)}
                >
                  <div className="relative h-56 bg-gradient-to-br from-dakota-beige to-dakota-sand/50 overflow-hidden">
                    <img
                      src={`/api/imagenes/serve${imagen.url.replace('/objects/', '/')}`}
                      alt={imagen.nombre}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-semibold text-sm line-clamp-2">{imagen.nombre}</p>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-dakota-brown line-clamp-1 mb-1 font-montserrat">{imagen.nombre}</h3>
                    <p className="text-xs text-dakota-brown/40 font-montserrat">
                      {new Date(imagen.createdAt).toLocaleDateString('es-ES', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>

                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copiarURL(imagen.url);
                      }}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-dakota-brown hover:text-white transition-all duration-200 shadow-lg"
                      title="Copiar URL"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('¿Eliminar esta imagen?')) {
                          eliminarImagen(imagen.id);
                        }
                      }}
                      disabled={deleting === imagen.id}
                      className="p-2 bg-red-500/90 backdrop-blur-sm text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-lg disabled:opacity-50"
                      title="Eliminar"
                    >
                      {deleting === imagen.id ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Image Detail Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
            onClick={() => setSelectedImage(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl transform transition-all duration-300 scale-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={`/api/imagenes/serve${selectedImage.url.replace('/objects/', '/')}`}
                  alt={selectedImage.nombre}
                  className="w-full h-96 object-contain bg-gradient-to-br from-dakota-beige to-dakota-sand/30"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-dakota-brown hover:text-white transition-all duration-200 shadow-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="p-8">
                <h3 className="font-playfair text-3xl text-dakota-brown mb-3">{selectedImage.nombre}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-dakota-brown/60 mb-6 font-montserrat">
                  <span>📅 {new Date(selectedImage.createdAt).toLocaleDateString('es-ES', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}</span>
                  <span>🔗 ID: {selectedImage.id}</span>
                </div>
                
                <div className="bg-dakota-cream/50 rounded-xl p-4 mb-6">
                  <p className="text-xs text-dakota-brown/50 mb-1 font-montserrat">URL de la imagen</p>
                  <p className="text-sm text-dakota-brown font-mono break-all">{selectedImage.url}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => copiarURL(selectedImage.url)}
                    className="flex-1 px-6 py-3 bg-dakota-brown text-white rounded-xl hover:bg-dakota-brown/90 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
                  >
                    📋 Copiar URL
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('¿Estás seguro de eliminar esta imagen?')) {
                        eliminarImagen(selectedImage.id);
                      }
                    }}
                    disabled={deleting === selectedImage.id}
                    className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50"
                  >
                    {deleting === selectedImage.id ? '⏳ Eliminando...' : '🗑️ Eliminar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </AdminLayout>
  );
}
