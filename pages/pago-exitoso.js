import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PagoExitoso() {
  const router = useRouter();
  const { payment_id, status, merchant_order_id } = router.query;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center px-6">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-4">
              ¡Pago Exitoso!
            </h1>
            
            <p className="text-dakota-brown/80 text-lg mb-8">
              Tu pedido ha sido procesado correctamente. Recibirás un email de confirmación con los detalles de tu compra.
            </p>

            {payment_id && (
              <div className="bg-dakota-beige p-6 rounded-sm mb-8">
                <p className="text-dakota-brown/70 text-sm mb-2">ID de Pago</p>
                <p className="text-dakota-brown font-mono font-semibold">{payment_id}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/perfil"
              className="inline-block bg-dakota-brown text-dakota-cream px-8 py-3 rounded-sm font-medium hover:bg-dakota-brown/90 transition-colors"
            >
              Ver Mis Pedidos
            </Link>
            <Link 
              href="/tienda"
              className="inline-block bg-dakota-beige text-dakota-brown px-8 py-3 rounded-sm font-medium hover:bg-dakota-sand transition-colors"
            >
              Continuar Comprando
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
