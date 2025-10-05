import Link from 'next/link';

export default function Navbar() {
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
            <Link href="/colecciones" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
              Colecciones
            </Link>
            <Link href="/sobre-nosotros" className="text-dakota-brown hover:text-dakota-sand transition-colors font-medium">
              Sobre Nosotros
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-dakota-brown hover:text-dakota-sand transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="text-dakota-brown hover:text-dakota-sand transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
