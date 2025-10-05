import AdminLayout from '../../components/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';

export default function AdminProductos() {
  const { token } = useAuth();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    imagenPrincipal: '',
    imagenesSecundarias: '',
    categoria: '',
    stock: '',
    destacado: '0'
  });

  useEffect(() => {
    if (token) {
      fetchProductos();
    }
  }, [token]);

  const fetchProductos = async () => {
    try {
      const response = await fetch('/api/admin/productos', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProductos(data);
      }
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      precio: '',
      imagenPrincipal: '',
      imagenesSecundarias: '',
      categoria: '',
      stock: '',
      destacado: '0'
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleEdit = (producto) => {
    setEditingProduct(producto);
    setFormData({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      imagenPrincipal: producto.imagen_principal,
      imagenesSecundarias: producto.imagenes_secundarias?.join(', ') || '',
      categoria: producto.categoria || '',
      stock: producto.stock,
      destacado: producto.destacado
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      precio: parseFloat(formData.precio),
      imagenPrincipal: formData.imagenPrincipal,
      imagenesSecundarias: formData.imagenesSecundarias 
        ? formData.imagenesSecundarias.split(',').map(url => url.trim())
        : [],
      categoria: formData.categoria || null,
      stock: parseInt(formData.stock),
      destacado: parseInt(formData.destacado)
    };

    try {
      let response;
      if (editingProduct) {
        response = await fetch('/api/admin/productos', {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ id: editingProduct.id, ...productData })
        });
      } else {
        response = await fetch('/api/admin/productos', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(productData)
        });
      }

      if (response.ok) {
        await fetchProductos();
        resetForm();
      } else {
        const data = await response.json();
        alert(data.error || 'Error al guardar producto');
      }
    } catch (error) {
      console.error('Error al guardar producto:', error);
      alert('Error al guardar producto');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) {
      return;
    }

    try {
      const response = await fetch('/api/admin/productos', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id })
      });

      if (response.ok) {
        await fetchProductos();
      } else {
        const data = await response.json();
        alert(data.error || 'Error al eliminar producto');
      }
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      alert('Error al eliminar producto');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="font-playfair text-4xl text-dakota-marron">Gestión de Productos</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-dakota-marron text-dakota-crema rounded-lg hover:opacity-90"
          >
            {showForm ? 'Cancelar' : '+ Nuevo Producto'}
          </button>
        </div>

        {showForm && (
          <div className="bg-dakota-beige p-6 rounded-lg shadow-md">
            <h2 className="font-playfair text-2xl text-dakota-marron mb-4">
              {editingProduct ? 'Editar Producto' : 'Crear Nuevo Producto'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-dakota-marron mb-2">Nombre *</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                    required
                  />
                </div>
                <div>
                  <label className="block text-dakota-marron mb-2">Precio *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precio}
                    onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                    className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-dakota-marron mb-2">Descripción *</label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron h-32"
                  required
                />
              </div>

              <div>
                <label className="block text-dakota-marron mb-2">Imagen Principal (URL) *</label>
                <input
                  type="url"
                  value={formData.imagenPrincipal}
                  onChange={(e) => setFormData({ ...formData, imagenPrincipal: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  required
                />
              </div>

              <div>
                <label className="block text-dakota-marron mb-2">Imágenes Secundarias (URLs separadas por comas)</label>
                <input
                  type="text"
                  value={formData.imagenesSecundarias}
                  onChange={(e) => setFormData({ ...formData, imagenesSecundarias: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  placeholder="https://ejemplo.com/img1.jpg, https://ejemplo.com/img2.jpg"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-dakota-marron mb-2">Categoría</label>
                  <input
                    type="text"
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                    placeholder="Anillos, Collares, etc."
                  />
                </div>
                <div>
                  <label className="block text-dakota-marron mb-2">Stock *</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                    required
                  />
                </div>
                <div>
                  <label className="block text-dakota-marron mb-2">Destacado</label>
                  <select
                    value={formData.destacado}
                    onChange={(e) => setFormData({ ...formData, destacado: e.target.value })}
                    className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  >
                    <option value="0">No</option>
                    <option value="1">Sí</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-dakota-marron text-dakota-crema rounded-lg hover:opacity-90"
                >
                  {editingProduct ? 'Guardar Cambios' : 'Crear Producto'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 bg-dakota-arena text-dakota-marron rounded-lg hover:opacity-90"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-dakota-beige rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <p className="text-dakota-marron">Cargando productos...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dakota-arena">
                  <tr>
                    <th className="p-4 text-left text-dakota-marron font-semibold">ID</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Imagen</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Nombre</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Precio</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Stock</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Destacado</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((producto) => (
                    <tr key={producto.id} className="border-t border-dakota-arena hover:bg-dakota-nude">
                      <td className="p-4 text-dakota-marron">{producto.id}</td>
                      <td className="p-4">
                        <img 
                          src={producto.imagen_principal} 
                          alt={producto.nombre}
                          className="w-16 h-16 object-cover rounded"
                        />
                      </td>
                      <td className="p-4 text-dakota-marron">{producto.nombre}</td>
                      <td className="p-4 text-dakota-marron">${parseFloat(producto.precio).toFixed(2)}</td>
                      <td className="p-4 text-dakota-marron">{producto.stock}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          producto.destacado === 1
                            ? 'bg-dakota-marron text-dakota-crema' 
                            : 'bg-dakota-nude text-dakota-marron'
                        }`}>
                          {producto.destacado === 1 ? 'Sí' : 'No'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(producto)}
                            className="px-3 py-1 bg-dakota-arena text-dakota-marron rounded hover:opacity-80"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(producto.id)}
                            className="px-3 py-1 bg-red-600 text-white rounded hover:opacity-80"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
