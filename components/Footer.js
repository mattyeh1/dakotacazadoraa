import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-dakota-beige via-dakota-sand to-dakota-beige mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,229,180,0.3),transparent_50%)]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block font-serif text-3xl font-bold mb-6 text-dakota-brown hover:text-dakota-brown-light transition-colors">
              Dakota Cazadora
            </Link>
            <p className="text-dakota-brown/80 text-sm leading-relaxed mb-6 max-w-md">
              Joyería artesanal italiana que combina la elegancia clásica con el diseño contemporáneo. 
              Cada pieza cuenta una historia de dedicación y excelencia.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-dakota-brown hover:bg-dakota-brown hover:text-dakota-cream transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-dakota-brown hover:bg-dakota-brown hover:text-dakota-cream transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-dakota-brown hover:bg-dakota-brown hover:text-dakota-cream transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
                aria-label="Pinterest"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.85-.17-2.18 0-3.12.18-.83 1.14-4.83 1.14-4.83a3.77 3.77 0 0 1-.31-1.53c0-1.44.83-2.52 1.87-2.52a1.3 1.3 0 0 1 1.31 1.46c0 .89-.57 2.22-.86 3.45a1.5 1.5 0 0 0 1.53 1.87c1.83 0 3.25-1.93 3.25-4.72a4.08 4.08 0 0 0-4.33-4.15 4.36 4.36 0 0 0-4.54 4.37 3.63 3.63 0 0 0 .7 2.07.36.36 0 0 1 .08.35c-.09.37-.29 1.16-.33 1.32-.05.22-.17.27-.39.16a3.38 3.38 0 0 1-1.56-3.18c0-3.03 2.2-5.82 6.35-5.82a5.37 5.37 0 0 1 5.67 5.41c0 3.23-2 5.83-4.76 5.83a2.45 2.45 0 0 1-2.11-1.05s-.46 1.75-.57 2.18a8.68 8.68 0 0 1-1 2.36A12 12 0 1 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-dakota-brown">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-dakota-brown/70 hover:text-dakota-brown transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-dakota-brown group-hover:w-4 transition-all duration-300"></span>
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/tienda" className="text-dakota-brown/70 hover:text-dakota-brown transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-dakota-brown group-hover:w-4 transition-all duration-300"></span>
                  Tienda
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="text-dakota-brown/70 hover:text-dakota-brown transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-dakota-brown group-hover:w-4 transition-all duration-300"></span>
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/cuidados" className="text-dakota-brown/70 hover:text-dakota-brown transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-dakota-brown group-hover:w-4 transition-all duration-300"></span>
                  Cuidados
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-dakota-brown">Contacto</h4>
            <ul className="space-y-3 text-sm text-dakota-brown/70">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-dakota-brown mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Roma, Italia</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-dakota-brown mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@dakotacazadora.com</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-dakota-brown mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+39 06 1234 5678</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dakota-brown/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dakota-brown/60 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Dakota Cazadora. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-dakota-brown/60 hover:text-dakota-brown transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-dakota-brown/60 hover:text-dakota-brown transition-colors">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
