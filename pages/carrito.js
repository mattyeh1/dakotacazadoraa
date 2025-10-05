import { useRouter } from 'next/router';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Carrito() {
  const router = useRouter();
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { user } = useAuth();

  const handleCheckout = () => {
    if (!user) {
      router.push('/login?redirect=/carrito');
      return;
    }
    router.push('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center px-6">
          <div className="text-center max-w-md">
            <h1 className="font-serif text-4xl font-bold text-dakota-brown mb-4">
              Tu carrito está vacío
            </h1>
            <p className="text-dakota-brown/70 mb-8">
              Descubre nuestra exclusiva colección de joyería artesanal italiana
            </p>
            <Link 
              href="/tienda"
              className="inline-block bg-dakota-brown text-dakota-cream px-8 py-3 rounded-sm font-medium hover:bg-dakota-brown/90 transition-colors"
            >
              Explorar Productos
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow">
        <div className="max-w-container mx-auto px-6 py-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-12">
            Carrito de Compras
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {cart.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-dakota-beige p-6 rounded-sm flex flex-col sm:flex-row gap-6"
                  >
                    <div className="w-full sm:w-32 h-32 bg-dakota-sand rounded-sm overflow-hidden flex-shrink-0">
                      <img 
                        src={item.imagenPrincipal}
                        alt={item.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-2">
                          {item.nombre}
                        </h3>
                        <p className="text-dakota-brown/70 text-sm mb-3">
                          {item.categoria}
                        </p>
                        <p className="text-lg font-semibold text-dakota-brown">
                          ${item.precio}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                            className="w-8 h-8 bg-dakota-sand text-dakota-brown rounded-sm hover:bg-dakota-nude transition-colors font-medium"
                          >
                            -
                          </button>
                          <span className="text-dakota-brown font-medium w-8 text-center">
                            {item.cantidad}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                            className="w-8 h-8 bg-dakota-sand text-dakota-brown rounded-sm hover:bg-dakota-nude transition-colors font-medium"
                            disabled={item.cantidad >= item.stock}
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-dakota-brown/60 hover:text-dakota-brown transition-colors text-sm"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>

                    <div className="text-right sm:text-left sm:pl-6 border-t sm:border-t-0 sm:border-l border-dakota-sand pt-4 sm:pt-0">
                      <p className="text-sm text-dakota-brown/60 mb-1">Subtotal</p>
                      <p className="text-xl font-bold text-dakota-brown">
                        ${(parseFloat(item.precio) * item.cantidad).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-dakota-beige p-8 rounded-sm sticky top-6">
                <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
                  Resumen del Pedido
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
                  <div className="border-t border-dakota-sand pt-4 flex justify-between text-dakota-brown font-semibold text-xl">
                    <span>Total</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-dakota-brown text-dakota-cream py-4 rounded-sm font-medium text-lg hover:bg-dakota-brown/90 transition-colors mb-4"
                >
                  Proceder al Pago
                </button>

                <Link 
                  href="/tienda"
                  className="block text-center text-dakota-brown/70 hover:text-dakota-brown transition-colors text-sm"
                >
                  ← Continuar Comprando
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
