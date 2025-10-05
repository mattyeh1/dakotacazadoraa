import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Cuidados() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="relative py-20 bg-dakota-beige">
        <div className="max-w-container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-dakota-brown mb-6">
            Cuidado de tus Joyas
          </h1>
          <p className="text-xl text-dakota-brown/80 max-w-3xl mx-auto">
            Mantén la belleza y el brillo de tus piezas Dakota Cazadora por generaciones
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-container mx-auto">
          <div className="mb-20">
            <h2 className="font-serif text-4xl font-semibold text-dakota-brown mb-8 text-center">
              Guía de Cuidado Esencial
            </h2>
            <p className="text-dakota-brown/80 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
              Nuestras joyas artesanales están elaboradas con materiales de la más alta calidad. Con el cuidado adecuado, conservarán su belleza original durante años.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-dakota-beige p-8 rounded-sm">
              <div className="w-16 h-16 bg-dakota-brown rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-4">Limpieza Regular</h3>
              <ul className="space-y-3 text-dakota-brown/80">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Limpia tus joyas con un paño suave y seco después de cada uso</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Usa agua tibia con jabón neutro para una limpieza profunda mensual</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Seca completamente con un paño de microfibra para evitar manchas</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Evita productos químicos agresivos o limpiadores abrasivos</span>
                </li>
              </ul>
            </div>

            <div className="bg-dakota-beige p-8 rounded-sm">
              <div className="w-16 h-16 bg-dakota-brown rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-4">Almacenamiento Adecuado</h3>
              <ul className="space-y-3 text-dakota-brown/80">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Guarda cada pieza en su estuche o bolsa individual</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Mantén las joyas en un lugar fresco y seco, alejado de la luz solar directa</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Evita apilar las piezas para prevenir rayones</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Usa cajas con compartimentos forrados en terciopelo</span>
                </li>
              </ul>
            </div>

            <div className="bg-dakota-beige p-8 rounded-sm">
              <div className="w-16 h-16 bg-dakota-brown rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-4">Qué Evitar</h3>
              <ul className="space-y-3 text-dakota-brown/80">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Retira tus joyas antes de nadar, ducharte o hacer ejercicio</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>No uses joyas al aplicar perfumes, lociones o productos para el cabello</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Evita el contacto con productos de limpieza domésticos</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>No expongas las piezas a temperaturas extremas</span>
                </li>
              </ul>
            </div>

            <div className="bg-dakota-beige p-8 rounded-sm">
              <div className="w-16 h-16 bg-dakota-brown rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-dakota-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-dakota-brown mb-4">Uso Diario</h3>
              <ul className="space-y-3 text-dakota-brown/80">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Ponte las joyas después de maquillarte y peinarte</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Retíralas antes de acostarte para evitar deformaciones</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Revisa periódicamente los engarces y cierres</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Alterna el uso de tus piezas para prolongar su vida útil</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-dakota-sand/30 rounded-sm p-12 mb-16">
            <h2 className="font-serif text-3xl font-semibold text-dakota-brown mb-6 text-center">
              Cuidados Específicos por Material
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-4">Oro</h3>
                <p className="text-dakota-brown/80 text-sm leading-relaxed">
                  El oro no se oxida, pero puede rayarse. Límpialo con agua tibia y jabón neutro. Para piezas con diamantes, usa un cepillo suave.
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-4">Plata</h3>
                <p className="text-dakota-brown/80 text-sm leading-relaxed">
                  La plata puede oscurecerse con el tiempo. Usa un paño especial para plata o una solución suave. Guárdala en bolsas anti-empañamiento.
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-4">Piedras Preciosas</h3>
                <p className="text-dakota-brown/80 text-sm leading-relaxed">
                  Cada piedra tiene sus necesidades. Evita ultrasonidos para piedras delicadas. Limpia con agua tibia y seca inmediatamente.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-dakota-beige rounded-sm p-12 text-center">
            <h2 className="font-serif text-3xl font-semibold text-dakota-brown mb-6">
              Mantenimiento Profesional
            </h2>
            <p className="text-dakota-brown/80 max-w-3xl mx-auto mb-8 leading-relaxed">
              Recomendamos llevar tus joyas a un joyero profesional al menos una vez al año para una limpieza profunda, revisión de engarces y pulido. Esto garantizará que tus piezas Dakota Cazadora mantengan su belleza y seguridad.
            </p>
            <div className="inline-flex items-center gap-2 bg-dakota-brown/10 px-6 py-3 rounded-sm">
              <svg className="w-5 h-5 text-dakota-brown" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-dakota-brown font-medium">
                Ante cualquier daño, consulta con un especialista antes de intentar reparaciones caseras
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-dakota-nude/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-semibold text-dakota-brown mb-4">
            Cuidar tus Joyas es Preservar su Historia
          </h2>
          <p className="text-dakota-brown/80 mb-8 leading-relaxed">
            Cada pieza Dakota Cazadora está hecha para durar generaciones. Con estos cuidados simples, tus joyas seguirán contando tu historia por años.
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
