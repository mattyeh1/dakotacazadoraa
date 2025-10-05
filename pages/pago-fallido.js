import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PagoFallido() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center px-6">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-4">
              Pago No Procesado
            </h1>
            
            <p className="text-dakota-brown/80 text-lg mb-8">
              Hubo un problema al procesar tu pago. No se ha realizado ningún cargo. Por favor, intenta nuevamente o contacta con soporte.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/carrito"
              className="inline-block bg-dakota-brown text-dakota-cream px-8 py-3 rounded-sm font-medium hover:bg-dakota-brown/90 transition-colors"
            >
              Volver al Carrito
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
