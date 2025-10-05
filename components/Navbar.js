import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const itemCount = getCartItemsCount();

  return (
    <nav className="bg-dakota-cream border-b border-dakota-sand">
      <div className="max-w-container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-3xl font-semibold text-dakota-brown tracking-tight hover:text-dakota-sand transition-colors">
            Dakota Cazadora
          </Link>
          
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/tienda" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
              Tienda
            </Link>
            <Link href="/nosotros" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
              Nosotros
            </Link>
            <Link href="/cuidados" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
              Cuidados
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-dakota-brown hover:text-dakota-sand transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <Link href="/carrito" className="text-dakota-brown hover:text-dakota-sand transition-colors relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-dakota-brown text-dakota-cream text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <>
                <Link href="/perfil" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
                  Perfil
                </Link>
                {user.rol === 'admin' && (
                  <Link href="/admin" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
                    Admin
                  </Link>
                )}
                <button 
                  onClick={logout}
                  className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
                  Iniciar Sesión
                </Link>
                <Link href="/registro" className="bg-dakota-brown text-dakota-cream px-6 py-2 rounded-sm hover:bg-dakota-brown/90 transition-colors font-medium">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
