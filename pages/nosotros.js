import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Nosotros() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="relative py-20 bg-dakota-beige">
        <div className="max-w-container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-dakota-brown mb-6">
            Sobre Nosotros
          </h1>
          <p className="text-xl text-dakota-brown/80 max-w-3xl mx-auto">
            Una historia de pasión, artesanía y elegancia italiana
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="font-serif text-4xl font-semibold text-dakota-brown mb-6">
                Nuestra Historia
              </h2>
              <p className="text-dakota-brown/80 mb-4 leading-relaxed">
                Dakota Cazadora nace de la pasión por la joyería artesanal italiana y el deseo de crear piezas únicas que cuenten historias. Cada una de nuestras creaciones es el resultado de años de tradición orfebre italiana combinada con un diseño contemporáneo.
              </p>
              <p className="text-dakota-brown/80 leading-relaxed">
                Inspirados en la elegancia atemporal y la artesanía meticulosa, trabajamos con los mejores materiales para ofrecerte joyas que no solo complementan tu estilo, sino que se convierten en parte de tu identidad.
              </p>
            </div>
            <div className="bg-dakota-nude rounded-sm h-96 flex items-center justify-center">
              <div className="text-center text-dakota-brown/40">
                <svg className="w-32 h-32 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <p className="text-sm">Tradición Italiana</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
            <div className="order-2 md:order-1 bg-dakota-nude rounded-sm h-96 flex items-center justify-center">
              <div className="text-center text-dakota-brown/40">
                <svg className="w-32 h-32 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <p className="text-sm">Diseño Contemporáneo</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-4xl font-semibold text-dakota-brown mb-6">
                Nuestra Filosofía
              </h2>
              <p className="text-dakota-brown/80 mb-4 leading-relaxed">
                Creemos que la joyería es más que un accesorio: es una expresión de personalidad, un recuerdo de momentos especiales y una inversión en belleza duradera.
              </p>
              <p className="text-dakota-brown/80 leading-relaxed">
                Por eso, cada pieza de Dakota Cazadora es creada con atención meticulosa al detalle, utilizando técnicas tradicionales italianas y materiales de la más alta calidad.
              </p>
            </div>
          </div>

          <div className="bg-dakota-beige rounded-sm p-12 text-center">
            <h2 className="font-serif text-4xl font-semibold text-dakota-brown mb-8">
              Nuestros Valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <div className="w-20 h-20 bg-dakota-brown rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Calidad</h3>
                <p className="text-dakota-brown/70 text-sm">
                  Solo trabajamos con materiales premium y técnicas artesanales probadas por generaciones
                </p>
              </div>
              <div>
                <div className="w-20 h-20 bg-dakota-brown rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Autenticidad</h3>
                <p className="text-dakota-brown/70 text-sm">
                  Cada pieza es única y refleja la verdadera tradición de la orfebrería italiana
                </p>
              </div>
              <div>
                <div className="w-20 h-20 bg-dakota-brown rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Pasión</h3>
                <p className="text-dakota-brown/70 text-sm">
                  El amor por la joyería guía cada decisión y cada detalle de nuestras creaciones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-dakota-sand/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-semibold text-dakota-brown mb-6">
            Comprometidos con la Excelencia
          </h2>
          <p className="text-dakota-brown/80 text-lg mb-8 leading-relaxed">
            En Dakota Cazadora, no solo vendemos joyas; creamos conexiones emocionales que duran toda la vida. Cada cliente es único, y nuestro compromiso es ofrecerte piezas que reflejen tu esencia y celebren tus momentos más importantes.
          </p>
          <a 
            href="/tienda" 
            className="inline-block bg-dakota-brown text-dakota-cream px-10 py-4 rounded-sm hover:bg-dakota-brown/90 transition-colors font-medium"
          >
            Explorar Colección
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
