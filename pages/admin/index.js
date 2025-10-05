import AdminLayout from '../../components/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchStats();
    }
  }, [token]);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="font-playfair text-4xl text-dakota-marron">Dashboard de Administración</h1>
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-dakota-marron">Cargando estadísticas...</p>
          </div>
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-dakota-beige p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-dakota-marron opacity-75 text-sm">Total Usuarios</p>
                  <p className="font-playfair text-3xl text-dakota-marron mt-2">
                    {stats.totalUsuarios}
                  </p>
                </div>
                <div className="text-4xl">👥</div>
              </div>
            </div>

            <div className="bg-dakota-beige p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-dakota-marron opacity-75 text-sm">Total Productos</p>
                  <p className="font-playfair text-3xl text-dakota-marron mt-2">
                    {stats.totalProductos}
                  </p>
                </div>
                <div className="text-4xl">💍</div>
              </div>
            </div>

            <div className="bg-dakota-beige p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-dakota-marron opacity-75 text-sm">Total Órdenes</p>
                  <p className="font-playfair text-3xl text-dakota-marron mt-2">
                    {stats.totalOrdenes}
                  </p>
                </div>
                <div className="text-4xl">📦</div>
              </div>
            </div>

            <div className="bg-dakota-beige p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-dakota-marron opacity-75 text-sm">Ingresos Totales</p>
                  <p className="font-playfair text-3xl text-dakota-marron mt-2">
                    ${parseFloat(stats.ingresosTotales).toFixed(2)}
                  </p>
                </div>
                <div className="text-4xl">💰</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-dakota-marron">No se pudieron cargar las estadísticas</p>
          </div>
        )}

        <div className="bg-dakota-beige p-8 rounded-lg shadow-md mt-8">
          <h2 className="font-playfair text-2xl text-dakota-marron mb-4">Bienvenido al Panel de Administración</h2>
          <p className="text-dakota-marron opacity-75">
            Desde aquí puedes gestionar usuarios, productos y órdenes de tu tienda Dakota Cazadora.
            Utiliza el menú lateral para navegar entre las diferentes secciones.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
