import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Cuidados() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-dakota-cream via-dakota-sand to-dakota-nude">
        <div className="max-w-container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-dakota-brown">
            El arte de cuidar tus joyas
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-dakota-brown/80 leading-relaxed text-center mb-8">
            En Dakota, cada pieza es una celebración de lo esencial: elegancia sutil, formas atemporales y detalles pensados con intención.
          </p>
          <p className="text-lg md:text-xl text-dakota-brown/80 leading-relaxed text-center">
            Para conservar su belleza intacta a lo largo del tiempo, es fundamental acompañarlas con cuidado, especialmente si se trata de joyas bañadas o enchapadas en oro.
          </p>
        </div>
      </section>

      {/* Care Tips Section */}
      <section className="py-20 px-6 bg-dakota-beige/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown text-center mb-16">
            Consejos de cuidado
          </h2>

          <div className="space-y-8">
            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">Evitá el contacto con perfumes, cremas y aerosoles.</h3>
                  <p className="text-dakota-brown/70">Aplicalos antes de colocarte tus joyas para prevenir reacciones con los metales.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">Retirá tus anillos al lavarte las manos.</h3>
                  <p className="text-dakota-brown/70">El jabón y el agua constante pueden dañar el baño dorado con el tiempo.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">No uses tus joyas en la ducha, piscina ni en el mar.</h3>
                  <p className="text-dakota-brown/70">La humedad, el cloro y la sal afectan el color y la durabilidad del baño de oro.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">Secá siempre tus piezas si entran en contacto con agua.</h3>
                  <p className="text-dakota-brown/70">Usá un paño limpio y suave, sin frotar con fuerza.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">Evitá dormir con tus joyas puestas.</h3>
                  <p className="text-dakota-brown/70">El roce constante puede opacar el brillo o generar marcas.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">Guardalas siempre en su bolsa de pana Dakota cuando no las uses.</h3>
                  <p className="text-dakota-brown/70">Esto evita rayaduras, exposición al aire y la acumulación de humedad o polvo.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">No las mezcles con otras piezas al guardarlas.</h3>
                  <p className="text-dakota-brown/70">Pueden rozarse entre sí y dañarse.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">No uses limpiadores químicos ni abrasivos.</h3>
                  <p className="text-dakota-brown/70">Para la limpieza, un paño seco de microfibra es suficiente.</p>
                </div>
              </div>
            </div>

            <div className="bg-dakota-cream/50 backdrop-blur-sm p-8 rounded-sm border border-dakota-sand/30">
              <div className="flex items-start gap-4">
                <span className="text-dakota-brown/40 text-2xl mt-1">・</span>
                <div>
                  <h3 className="font-medium text-dakota-brown mb-2">Manipulá tus joyas con las manos limpias y secas.</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Message */}
      <section className="py-20 px-6 bg-gradient-to-br from-dakota-sand via-dakota-nude to-dakota-beige">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif text-2xl md:text-3xl text-dakota-brown italic leading-relaxed">
            Cuidarlas también es una forma de disfrutarlas. Porque cuando una joya se cuida, su historia se prolonga.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
