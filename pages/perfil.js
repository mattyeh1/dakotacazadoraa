import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export default function Perfil() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-dakota-brown/60">Cargando...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow px-6 py-12 bg-dakota-cream">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dakota-brown mb-8">
            Mi Perfil
          </h1>

          <div className="bg-white p-8 rounded-sm shadow-sm mb-8">
            <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
              Información Personal
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dakota-brown/70 mb-1">
                  Nombre
                </label>
                <p className="text-lg text-dakota-brown">{user.nombre}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-dakota-brown/70 mb-1">
                  Email
                </label>
                <p className="text-lg text-dakota-brown">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-sm shadow-sm">
            <h2 className="font-serif text-2xl font-semibold text-dakota-brown mb-6">
              Historial de Pedidos
            </h2>
            <p className="text-dakota-brown/60">
              Próximamente podrás ver tu historial de pedidos aquí.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
