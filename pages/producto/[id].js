import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';

export default function ProductoDetalle() {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imagenActual, setImagenActual] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    if (id) {
      fetch(`/api/productos/${id}`)
        .then(res => res.json())
        .then(data => {
          setProducto(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error cargando producto:', error);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-dakota-brown/60 text-lg">Cargando producto...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-dakota-brown/60 text-lg">Producto no encontrado</p>
        </div>
        <Footer />
      </div>
    );
  }

  const todasLasImagenes = [
    producto.imagenPrincipal,
    ...(producto.imagenesSecundarias || [])
  ];

  const handleAddToCart = () => {
    addToCart(producto, cantidad);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow">
        <div className="max-w-container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="aspect-square bg-dakota-beige rounded-sm overflow-hidden mb-4">
                <img 
                  src={todasLasImagenes[imagenActual]} 
                  alt={producto.nombre}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {todasLasImagenes.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {todasLasImagenes.map((imagen, index) => (
                    <button
                      key={index}
                      onClick={() => setImagenActual(index)}
                      className={`aspect-square bg-dakota-beige rounded-sm overflow-hidden border-2 transition-colors ${
                        imagenActual === index ? 'border-dakota-brown' : 'border-transparent'
                      }`}
                    >
                      <img 
                        src={imagen} 
                        alt={`${producto.nombre} - Vista ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <div className="mb-6">
                <p className="text-dakota-brown/60 text-sm mb-2 uppercase tracking-wider">
                  {producto.categoria}
                </p>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-4">
                  {producto.nombre}
                </h1>
                <p className="text-3xl font-semibold text-dakota-brown">
                  ${producto.precio}
                </p>
              </div>

              <div className="mb-8">
                <p className="text-dakota-brown/80 text-lg leading-relaxed">
                  {producto.descripcion}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-dakota-brown/70 mb-2">
                  Disponibilidad: {' '}
                  <span className={producto.stock > 0 ? 'text-green-700' : 'text-red-700'}>
                    {producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado'}
                  </span>
                </p>
              </div>

              <div className="mb-8">
                <label className="block text-dakota-brown font-medium mb-3">
                  Cantidad
                </label>
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                    className="w-10 h-10 bg-dakota-beige text-dakota-brown rounded-sm hover:bg-dakota-sand transition-colors font-medium"
                  >
                    -
                  </button>
                  <span className="text-dakota-brown font-medium text-lg w-12 text-center">
                    {cantidad}
                  </span>
                  <button 
                    onClick={() => setCantidad(Math.min(producto.stock, cantidad + 1))}
                    className="w-10 h-10 bg-dakota-beige text-dakota-brown rounded-sm hover:bg-dakota-sand transition-colors font-medium"
                    disabled={cantidad >= producto.stock}
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                onClick={handleAddToCart}
                disabled={producto.stock === 0}
                className="w-full bg-dakota-brown text-dakota-cream py-4 rounded-sm font-medium text-lg hover:bg-dakota-brown/90 transition-colors disabled:bg-dakota-brown/50 disabled:cursor-not-allowed mb-4"
              >
                {agregado ? '✓ Agregado al carrito' : producto.stock > 0 ? 'Añadir al Carrito' : 'Agotado'}
              </button>

              <div className="border-t border-dakota-sand pt-6 mt-6">
                <h3 className="font-serif text-xl font-semibold text-dakota-brown mb-4">
                  Detalles del Producto
                </h3>
                <ul className="space-y-2 text-dakota-brown/80">
                  <li>✓ Joyería artesanal italiana</li>
                  <li>✓ Materiales de alta calidad</li>
                  <li>✓ Diseño exclusivo</li>
                  <li>✓ Empaque de lujo incluido</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
