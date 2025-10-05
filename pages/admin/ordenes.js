import AdminLayout from '../../components/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';

export default function AdminOrdenes() {
  const { token } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrden, setSelectedOrden] = useState(null);

  useEffect(() => {
    if (token) {
      fetchOrdenes();
    }
  }, [token]);

  const fetchOrdenes = async () => {
    try {
      const response = await fetch('/api/admin/ordenes', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setOrdenes(data);
      }
    } catch (error) {
      console.error('Error al cargar órdenes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEstadoChange = async (ordenId, nuevoEstado) => {
    try {
      const response = await fetch('/api/admin/ordenes', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: ordenId, estado: nuevoEstado })
      });

      if (response.ok) {
        await fetchOrdenes();
        if (selectedOrden?.id === ordenId) {
          const updated = ordenes.find(o => o.id === ordenId);
          if (updated) {
            setSelectedOrden({ ...updated, estado: nuevoEstado });
          }
        }
      } else {
        const data = await response.json();
        alert(data.error || 'Error al actualizar estado');
      }
    } catch (error) {
      console.error('Error al actualizar estado:', error);
      alert('Error al actualizar estado');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta orden?')) {
      return;
    }

    try {
      const response = await fetch('/api/admin/ordenes', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id })
      });

      if (response.ok) {
        await fetchOrdenes();
        if (selectedOrden?.id === id) {
          setSelectedOrden(null);
        }
      } else {
        const data = await response.json();
        alert(data.error || 'Error al eliminar orden');
      }
    } catch (error) {
      console.error('Error al eliminar orden:', error);
      alert('Error al eliminar orden');
    }
  };

  const getEstadoBadgeColor = (estado) => {
    const colors = {
      pendiente: 'bg-yellow-500 text-white',
      pagado: 'bg-green-600 text-white',
      rechazado: 'bg-red-600 text-white',
      cancelado: 'bg-gray-600 text-white',
      enviado: 'bg-blue-600 text-white',
      entregado: 'bg-purple-600 text-white'
    };
    return colors[estado] || 'bg-gray-400 text-white';
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="font-playfair text-4xl text-dakota-marron">Gestión de Órdenes</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-dakota-beige rounded-lg shadow-md overflow-hidden">
            {loading ? (
              <div className="p-8 text-center">
                <p className="text-dakota-marron">Cargando órdenes...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-dakota-arena">
                    <tr>
                      <th className="p-4 text-left text-dakota-marron font-semibold">ID</th>
                      <th className="p-4 text-left text-dakota-marron font-semibold">Usuario</th>
                      <th className="p-4 text-left text-dakota-marron font-semibold">Total</th>
                      <th className="p-4 text-left text-dakota-marron font-semibold">Estado</th>
                      <th className="p-4 text-left text-dakota-marron font-semibold">Fecha</th>
                      <th className="p-4 text-left text-dakota-marron font-semibold">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ordenes.map((orden) => (
                      <tr 
                        key={orden.id} 
                        className={`border-t border-dakota-arena hover:bg-dakota-nude cursor-pointer ${
                          selectedOrden?.id === orden.id ? 'bg-dakota-nude' : ''
                        }`}
                        onClick={() => setSelectedOrden(orden)}
                      >
                        <td className="p-4 text-dakota-marron">{orden.id}</td>
                        <td className="p-4 text-dakota-marron">
                          <div className="text-sm">
                            <div>{orden.usuario_nombre}</div>
                            <div className="opacity-60">{orden.usuario_email}</div>
                          </div>
                        </td>
                        <td className="p-4 text-dakota-marron font-semibold">
                          ${parseFloat(orden.total).toFixed(2)}
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${getEstadoBadgeColor(orden.estado)}`}>
                            {orden.estado}
                          </span>
                        </td>
                        <td className="p-4 text-dakota-marron text-sm">
                          {new Date(orden.created_at).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(orden.id);
                            }}
                            className="px-3 py-1 bg-red-600 text-white rounded hover:opacity-80"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="bg-dakota-beige rounded-lg shadow-md p-6">
            {selectedOrden ? (
              <div className="space-y-4">
                <h2 className="font-playfair text-2xl text-dakota-marron">
                  Detalle de Orden #{selectedOrden.id}
                </h2>

                <div className="space-y-2 text-dakota-marron">
                  <div>
                    <span className="font-semibold">Usuario:</span> {selectedOrden.usuario_nombre}
                  </div>
                  <div>
                    <span className="font-semibold">Email:</span> {selectedOrden.usuario_email}
                  </div>
                  <div>
                    <span className="font-semibold">Total:</span> ${parseFloat(selectedOrden.total).toFixed(2)}
                  </div>
                  <div>
                    <span className="font-semibold">Fecha:</span> {new Date(selectedOrden.created_at).toLocaleString()}
                  </div>
                  {selectedOrden.mercadopago_id && (
                    <div className="text-sm">
                      <span className="font-semibold">MP ID:</span> {selectedOrden.mercadopago_id}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-dakota-marron font-semibold mb-2">Cambiar Estado:</label>
                  <select
                    value={selectedOrden.estado}
                    onChange={(e) => handleEstadoChange(selectedOrden.id, e.target.value)}
                    className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="pagado">Pagado</option>
                    <option value="rechazado">Rechazado</option>
                    <option value="cancelado">Cancelado</option>
                    <option value="enviado">Enviado</option>
                    <option value="entregado">Entregado</option>
                  </select>
                </div>

                <div className="border-t border-dakota-arena pt-4">
                  <h3 className="font-semibold text-dakota-marron mb-3">Productos:</h3>
                  <div className="space-y-3">
                    {selectedOrden.items?.map((item, index) => (
                      <div key={index} className="flex gap-3 bg-dakota-crema p-3 rounded-lg">
                        <img 
                          src={item.producto_imagen} 
                          alt={item.producto_nombre}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1 text-sm">
                          <div className="font-semibold text-dakota-marron">
                            {item.producto_nombre}
                          </div>
                          <div className="text-dakota-marron opacity-75">
                            Cantidad: {item.cantidad} × ${parseFloat(item.precio_unitario).toFixed(2)}
                          </div>
                          <div className="font-semibold text-dakota-marron">
                            Subtotal: ${parseFloat(item.subtotal).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-dakota-marron opacity-75 py-12">
                Selecciona una orden para ver los detalles
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
