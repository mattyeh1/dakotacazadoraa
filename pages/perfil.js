import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export default function Perfil() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [loadingOrdenes, setLoadingOrdenes] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      const token = localStorage.getItem('token');
      fetch('/api/ordenes/mis-ordenes', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
        .then(res => res.json())
        .then(data => {
          setOrdenes(data);
          setLoadingOrdenes(false);
        })
        .catch(error => {
          console.error('Error cargando órdenes:', error);
          setLoadingOrdenes(false);
        });
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-dakota-brown/60">Cargando...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow px-6 py-12 bg-dakota-cream">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-8">
            Mi Perfil
          </h1>

          <div className="bg-white p-8 rounded-sm shadow-sm mb-8">
            <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
              Información Personal
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dakota-brown/70 mb-1">
                  Nombre
                </label>
                <p className="text-lg text-dakota-brown">{user.nombre}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-dakota-brown/70 mb-1">
                  Email
                </label>
                <p className="text-lg text-dakota-brown">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-sm shadow-sm">
            <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
              Historial de Pedidos
            </h2>
            
            {loadingOrdenes ? (
              <p className="text-dakota-brown/60">Cargando pedidos...</p>
            ) : ordenes.length === 0 ? (
              <p className="text-dakota-brown/60">No tienes pedidos todavía.</p>
            ) : (
              <div className="space-y-6">
                {ordenes.map(orden => (
                  <div key={orden.id} className="border border-dakota-sand rounded-sm p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-dakota-brown/60 mb-1">
                          Pedido #{orden.id}
                        </p>
                        <p className="text-sm text-dakota-brown/60">
                          {new Date(orden.createdAt).toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          orden.estado === 'pagado' ? 'bg-green-100 text-green-800' :
                          orden.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                          orden.estado === 'rechazado' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {orden.estado === 'pagado' ? 'Pagado' :
                           orden.estado === 'pendiente' ? 'Pendiente' :
                           orden.estado === 'rechazado' ? 'Rechazado' :
                           orden.estado}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      {orden.items && orden.items.map(item => (
                        <div key={item.id} className="flex gap-4">
                          <div className="w-16 h-16 bg-dakota-beige rounded-sm overflow-hidden flex-shrink-0">
                            <img 
                              src={item.producto.imagenPrincipal}
                              alt={item.producto.nombre}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-medium text-dakota-brown">{item.producto.nombre}</h4>
                            <p className="text-sm text-dakota-brown/60">
                              Cantidad: {item.cantidad} × ${item.precioUnitario}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-dakota-brown">${item.subtotal}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-dakota-sand pt-4 flex justify-between items-center">
                      <p className="text-dakota-brown/70">Total</p>
                      <p className="text-xl font-bold text-dakota-brown">${orden.total}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
