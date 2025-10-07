import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export default function Registro() {
  const router = useRouter();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register(formData.nombre, formData.email, formData.password);

    if (result.success) {
      router.push('/');
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center px-4 py-16 bg-gradient-to-br from-dakota-cream via-dakota-cream to-dakota-beige/30">
        <div className="w-full max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Benefits */}
            <div className="hidden md:block">
              <h1 className="font-playfair text-5xl lg:text-6xl text-dakota-brown mb-6 leading-tight">
                Únete a<br/>Dakota Cazadora
              </h1>
              <p className="text-dakota-brown/70 text-lg font-montserrat leading-relaxed mb-12">
                Crea tu cuenta y descubre un mundo de elegancia artesanal
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-dakota-beige rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎁</span>
                  </div>
                  <p className="text-dakota-brown/80 font-montserrat">Acceso exclusivo a nuevas colecciones</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-dakota-beige rounded-full flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                  <p className="text-dakota-brown/80 font-montserrat">Seguimiento de tus pedidos</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-dakota-beige rounded-full flex items-center justify-center">
                    <span className="text-2xl">💌</span>
                  </div>
                  <p className="text-dakota-brown/80 font-montserrat">Ofertas especiales personalizadas</p>
                </div>
              </div>
            </div>

            {/* Right Side - Registration Form */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-dakota-sand/20 p-8 md:p-10">
              <div className="text-center md:text-left mb-8">
                <h2 className="font-playfair text-3xl md:text-4xl text-dakota-brown mb-3">
                  Crear Cuenta
                </h2>
                <p className="text-dakota-brown/60 font-montserrat">
                  Comienza tu experiencia
                </p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">⚠️</span>
                    <span className="font-montserrat text-sm">{error}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-semibold text-dakota-brown mb-2 font-montserrat">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-dakota-sand/30 rounded-xl focus:outline-none focus:border-dakota-brown focus:ring-4 focus:ring-dakota-brown/10 transition-all duration-200 font-montserrat"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-dakota-brown mb-2 font-montserrat">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-dakota-sand/30 rounded-xl focus:outline-none focus:border-dakota-brown focus:ring-4 focus:ring-dakota-brown/10 transition-all duration-200 font-montserrat"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-dakota-brown mb-2 font-montserrat">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength="6"
                    className="w-full px-4 py-3 border-2 border-dakota-sand/30 rounded-xl focus:outline-none focus:border-dakota-brown focus:ring-4 focus:ring-dakota-brown/10 transition-all duration-200 font-montserrat"
                    placeholder="Mínimo 6 caracteres"
                  />
                  <p className="mt-2 text-xs text-dakota-brown/50 font-montserrat">
                    Usa al menos 6 caracteres para mayor seguridad
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-dakota-brown text-dakota-cream py-4 rounded-xl hover:bg-dakota-brown/90 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl font-montserrat hover:scale-[1.02]"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-dakota-cream border-t-transparent rounded-full animate-spin"></div>
                      Creando cuenta...
                    </span>
                  ) : (
                    'Crear Cuenta'
                  )}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-dakota-brown/70 text-sm font-montserrat">
                  ¿Ya tienes una cuenta?{' '}
                  <Link href="/login" className="text-dakota-brown font-semibold hover:underline">
                    Inicia sesión aquí
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
