import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminLayout({ children }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!loading && (!user || user.rol !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-dakota-crema">
        <div className="text-dakota-marron text-xl">Cargando...</div>
      </div>
    );
  }

  if (!user || user.rol !== 'admin') {
    return null;
  }

  const menuItems = [
    { name: 'Dashboard', href: '/admin', icon: '📊' },
    { name: 'Usuarios', href: '/admin/usuarios', icon: '👥' },
    { name: 'Productos', href: '/admin/productos', icon: '💍' },
    { name: 'Órdenes', href: '/admin/ordenes', icon: '📦' },
  ];

  return (
    <div className="flex h-screen bg-dakota-crema">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-dakota-beige transition-all duration-300 flex flex-col shadow-lg`}>
        <div className="p-6 border-b border-dakota-arena">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <Link href="/" className="hover:opacity-80 transition-opacity">
                <Image 
                  src="/logo.png" 
                  alt="Dakota Cazadora" 
                  width={160} 
                  height={40}
                  className="h-8 w-auto logo-filter"
                />
              </Link>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-dakota-marron hover:text-dakota-arena transition-colors"
            >
              {sidebarOpen ? '◀' : '▶'}
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center p-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-dakota-nude text-dakota-marron shadow-md'
                    : 'text-dakota-marron hover:bg-dakota-arena'
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                {sidebarOpen && <span className="ml-3 font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-dakota-arena">
          <div className={`${sidebarOpen ? 'block' : 'hidden'} mb-3`}>
            <p className="text-sm text-dakota-marron opacity-75">
              {user.nombre}
            </p>
            <p className="text-xs text-dakota-marron opacity-60">
              {user.email}
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="w-full flex items-center justify-center p-2 bg-dakota-marron text-dakota-crema rounded-lg hover:opacity-90 transition-opacity"
          >
            {sidebarOpen ? 'Cerrar Sesión' : '🚪'}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
