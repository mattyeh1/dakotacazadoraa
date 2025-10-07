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

  const cargarImagenes = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/api/imagenes', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setImagenes(data);
    } catch (error) {
      console.error('Error cargando imágenes:', error);
    } finally {
      setLoadingImages(false);
    }
  };

  const handleGetUploadParameters = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:3001/api/imagenes/upload-url', {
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

      if (!nombreImagen) {
        alert('Por favor ingresa un nombre para la imagen');
        return;
      }

      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3001/api/imagenes/register', {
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
          alert('Imagen subida exitosamente');
          setNombreImagen('');
          cargarImagenes();
        } else {
          alert('Error al registrar imagen');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Error al procesar la imagen');
      }
    }
  };

  const eliminarImagen = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta imagen?')) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/api/imagenes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        alert('Imagen eliminada');
        cargarImagenes();
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al eliminar imagen');
    }
  };

  const copiarURL = (url) => {
    const fullURL = `http://localhost:3001/api/imagenes/serve${url.replace('/objects/', '/')}`;
    navigator.clipboard.writeText(fullURL);
    alert('URL copiada al portapapeles');
  };

  if (loading || !user || user.rol !== 'admin') {
    return null;
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-dakota-brown mb-6">Gestión de Imágenes</h1>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-dakota-brown mb-4">Subir Nueva Imagen</h2>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-dakota-brown mb-2">
                Nombre de la imagen
              </label>
              <input
                type="text"
                value={nombreImagen}
                onChange={(e) => setNombreImagen(e.target.value)}
                className="w-full px-4 py-2 border border-dakota-sand rounded-sm focus:outline-none focus:ring-2 focus:ring-dakota-brown/50"
                placeholder="Ej: Anillo Firenze Principal"
              />
            </div>
            <ObjectUploader
              maxNumberOfFiles={1}
              maxFileSize={5242880}
              onGetUploadParameters={handleGetUploadParameters}
              onComplete={handleComplete}
            >
              <span>📁 Subir Imagen</span>
            </ObjectUploader>
          </div>
        </div>

        {/* Images Grid */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-dakota-brown mb-4">Imágenes Disponibles</h2>
          
          {loadingImages ? (
            <p className="text-center py-8 text-dakota-brown/60">Cargando...</p>
          ) : imagenes.length === 0 ? (
            <p className="text-center py-8 text-dakota-brown/60">No hay imágenes subidas</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {imagenes.map((imagen) => (
                <div key={imagen.id} className="border border-dakota-sand rounded-sm overflow-hidden">
                  <div className="relative h-48 bg-dakota-beige">
                    <img
                      src={`http://localhost:3001/api/imagenes/serve${imagen.url.replace('/objects/', '/')}`}
                      alt={imagen.nombre}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-dakota-brown mb-2">{imagen.nombre}</h3>
                    <p className="text-xs text-dakota-brown/60 mb-3 break-all">{imagen.url}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copiarURL(imagen.url)}
                        className="flex-1 bg-dakota-sand/30 text-dakota-brown px-3 py-2 rounded-sm text-sm hover:bg-dakota-sand/50 transition-colors"
                      >
                        Copiar URL
                      </button>
                      <button
                        onClick={() => eliminarImagen(imagen.id)}
                        className="bg-red-500/10 text-red-600 px-3 py-2 rounded-sm text-sm hover:bg-red-500/20 transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
