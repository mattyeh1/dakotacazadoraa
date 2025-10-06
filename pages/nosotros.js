import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';

export default function Nosotros() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-dakota-cream via-dakota-sand to-dakota-nude">
        <div className="max-w-container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-dakota-brown mb-4">
            Nuestra Historia
          </h1>
          <p className="text-xl text-dakota-brown/70 max-w-2xl mx-auto">
            Una transformación que se entrelaza con las calles de Buenos Aires, la sofisticación de Europa y la pasión por el detalle.
          </p>
        </div>
      </section>

      {/* Mar's Story - Hero Section with Image */}
      <section className="py-20 px-6">
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative h-[500px] lg:h-[700px] rounded-sm overflow-hidden shadow-lg">
              <Image
                src="/mar-company.jpg"
                alt="Mar Company - Fundadora de Dakota Cazadora"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Story */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-6">
                  Mar Company
                </h2>
                <p className="text-lg text-dakota-brown/80 leading-relaxed">
                  En el corazón de nuestra marca late la historia de una transformación.
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-dakota-brown/80 leading-relaxed">
                  Mar no siempre se dedicó a la moda. Su camino comenzó en el mundo de las finanzas, donde se graduó como Contadora Pública y Licenciada en Administración de Empresas. Sin embargo, tras diez años en el sector bancario, sintió el llamado de su verdadera vocación y en 2014 se sumergió de lleno en el estudio del Diseño de Indumentaria.
                </p>

                <p className="text-dakota-brown/80 leading-relaxed">
                  Buscando inspiración y nuevas perspectivas, Mar se estableció en Barcelona en 2021. Su viaje la llevó a especializarse en moda entre Madrid y París, absorbiendo las últimas tendencias y perfeccionando su visión.
                </p>

                <p className="text-dakota-brown/80 leading-relaxed">
                  Fue un viaje a Italia en 2023 el que encendió una nueva pasión: la Bijouterie Italiana. Allí, no solo aprendió las técnicas de especialización y comercialización de joyas, sino que también encontró una nueva forma de expresión.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 px-6 bg-dakota-beige/40">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown text-center mb-8">
              Nuestra Visión
            </h2>

            <p className="text-lg text-dakota-brown/80 leading-relaxed">
              En 2025, Mar regresa a Buenos Aires para dar vida a su proyecto más personal. Esta colección es el resultado de su viaje, una fusión de sus pasiones que dialoga con las tendencias que marcan el pulso de la ciudad.
            </p>

            <p className="text-lg text-dakota-brown/80 leading-relaxed">
              Verás reflejado el espíritu bohemio y femenino en la delicadeza de nuestras piezas, así como la audacia del "color block" en nuestras combinaciones más atrevidas. Inspirada en el maximalismo que hoy es tendencia, te invitamos a superponer y mezclar nuestras joyas, creando un look único que cuente tu propia historia.
            </p>

            <p className="text-lg text-dakota-brown/80 leading-relaxed">
              Cada accesorio está diseñado para la mujer contemporánea, aquella que valora tanto la elegancia atemporal como la libertad de expresar su individualidad.
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 px-6">
        <div className="max-w-container mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown text-center mb-16">
            Nuestros Valores
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-dakota-brown rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Pasión</h3>
              <p className="text-dakota-brown/70">
                Un testimonio de que nunca es tarde para seguir tus pasiones
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-dakota-brown rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Sofisticación</h3>
              <p className="text-dakota-brown/70">
                Influencias de Barcelona, Madrid, París e Italia
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-dakota-brown rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-3">Creatividad</h3>
              <p className="text-dakota-brown/70">
                Fusión de tradición italiana y tendencias contemporáneas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-dakota-sand via-dakota-nude to-dakota-beige">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif text-2xl md:text-3xl text-dakota-brown mb-8 italic">
            "Una colección que es más que moda, es un testimonio de que nunca es tarde para seguir tus pasiones."
          </p>
          <a 
            href="/tienda" 
            className="inline-block bg-dakota-brown text-dakota-cream px-12 py-4 rounded-sm hover:bg-dakota-brown/90 transition-all duration-300 hover:shadow-lg font-medium text-lg"
          >
            Descubrir la Colección
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
