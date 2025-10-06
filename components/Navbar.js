import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const itemCount = getCartItemsCount();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-dakota-cream/95 backdrop-blur-md border-b border-dakota-brown/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl md:text-4xl font-bold text-dakota-brown tracking-tight hover:text-dakota-brown-light transition-all duration-300">
            Dakota Cazadora
          </Link>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="relative text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm uppercase tracking-wide group">
              Inicio
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-dakota-brown group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/tienda" className="relative text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm uppercase tracking-wide group">
              Tienda
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-dakota-brown group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/nosotros" className="relative text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm uppercase tracking-wide group">
              Nosotros
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-dakota-brown group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/cuidados" className="relative text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm uppercase tracking-wide group">
              Cuidados
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-dakota-brown group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/carrito" className="text-dakota-brown hover:text-dakota-brown-light transition-all hover:scale-110 duration-300 relative group">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-dakota-brown text-dakota-cream text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <>
                <Link href="/perfil" className="hidden md:inline-flex items-center gap-2 text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm group">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Perfil
                </Link>
                {user.rol === 'admin' && (
                  <Link href="/admin" className="hidden md:inline-flex items-center gap-2 text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm bg-dakota-beige px-3 py-1.5 rounded-full hover:bg-dakota-sand">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Admin
                  </Link>
                )}
                <button 
                  onClick={logout}
                  className="hidden md:inline-block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm"
                >
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="hidden md:inline-block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium text-sm">
                  Iniciar Sesión
                </Link>
                <Link href="/registro" className="hidden md:inline-block bg-dakota-brown text-dakota-cream px-6 py-2.5 rounded-full hover:bg-dakota-brown-dark hover:shadow-lg transition-all duration-300 font-medium text-sm active:scale-95">
                  Registrarse
                </Link>
              </>
            )}
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-dakota-brown hover:text-dakota-brown-light transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-dakota-brown/10 bg-dakota-cream/98 backdrop-blur-lg">
          <div className="px-6 py-4 space-y-3">
            <Link 
              href="/" 
              className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link 
              href="/tienda" 
              className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tienda
            </Link>
            <Link 
              href="/nosotros" 
              className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nosotros
            </Link>
            <Link 
              href="/cuidados" 
              className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cuidados
            </Link>
            
            {user ? (
              <>
                <Link 
                  href="/perfil" 
                  className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Mi Perfil
                </Link>
                {user.rol === 'admin' && (
                  <Link 
                    href="/admin" 
                    className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Panel Admin
                  </Link>
                )}
                <button 
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="block text-dakota-brown hover:text-dakota-brown-light transition-colors font-medium py-2 border-b border-dakota-brown/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Iniciar Sesión
                </Link>
                <Link 
                  href="/registro" 
                  className="block bg-dakota-brown text-dakota-cream text-center px-6 py-3 rounded-full hover:bg-dakota-brown-dark transition-all duration-300 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
