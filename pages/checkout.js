import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=/checkout');
    }
    if (cart.length === 0) {
      router.push('/carrito');
    }
  }, [user, cart, router]);

  const handleProcesarPago = async () => {
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      
      const ordenRes = await fetch('/api/ordenes/crear', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ items: cart })
      });

      if (!ordenRes.ok) {
        throw new Error('Error al crear la orden');
      }

      const { ordenId, total } = await ordenRes.json();

      const items = cart.map(item => ({
        title: item.nombre,
        quantity: item.cantidad,
        unit_price: parseFloat(item.precio)
      }));

      const pagoRes = await fetch('/api/crear-preferencia-pago', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items,
          payer: {
            name: user.nombre,
            email: user.email
          },
          ordenId
        })
      });

      if (!pagoRes.ok) {
        throw new Error('Error al crear preferencia de pago');
      }

      const { init_point, sandbox_init_point } = await pagoRes.json();

      clearCart();

      window.location.href = sandbox_init_point || init_point;

    } catch (err) {
      console.error('Error en checkout:', err);
      setError('Hubo un error al procesar el pago. Por favor, intenta nuevamente.');
      setLoading(false);
    }
  };

  if (!user || cart.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-12">
            Finalizar Compra
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
                Resumen de Productos
              </h2>
              
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b border-dakota-sand">
                    <div className="w-20 h-20 bg-dakota-beige rounded-sm overflow-hidden flex-shrink-0">
                      <img 
                        src={item.imagenPrincipal}
                        alt={item.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-medium text-dakota-brown">{item.nombre}</h3>
                      <p className="text-dakota-brown/60 text-sm">Cantidad: {item.cantidad}</p>
                      <p className="text-dakota-brown font-semibold mt-1">
                        ${(parseFloat(item.precio) * item.cantidad).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-dakota-beige p-8 rounded-sm">
                <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
                  Total del Pedido
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-dakota-brown/80">
                    <span>Subtotal</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-dakota-brown/80">
                    <span>Envío</span>
                    <span>Gratis</span>
                  </div>
                  <div className="border-t border-dakota-sand pt-4 flex justify-between text-dakota-brown font-semibold text-2xl">
                    <span>Total</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-sm mb-4">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleProcesarPago}
                  disabled={loading}
                  className="w-full bg-dakota-brown text-dakota-cream py-4 rounded-sm font-medium text-lg hover:bg-dakota-brown/90 transition-colors disabled:bg-dakota-brown/50 disabled:cursor-not-allowed mb-4"
                >
                  {loading ? 'Procesando...' : 'Pagar con Mercado Pago'}
                </button>

                <div className="text-center">
                  <p className="text-dakota-brown/60 text-sm mb-2">Pago seguro mediante</p>
                  <p className="text-dakota-brown font-semibold">Mercado Pago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
