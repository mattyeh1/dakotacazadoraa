import AdminLayout from '../../components/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';

export default function AdminUsuarios() {
  const { token, user: currentUser } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', email: '', rol: '', password: '' });

  useEffect(() => {
    if (token) {
      fetchUsuarios();
    }
  }, [token]);

  const fetchUsuarios = async () => {
    try {
      const response = await fetch('/api/admin/usuarios', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUsuarios(data);
      }
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (usuario) => {
    setEditingUser(usuario);
    setFormData({
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
      password: ''
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/admin/usuarios', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: editingUser.id,
          ...formData
        })
      });

      if (response.ok) {
        await fetchUsuarios();
        setEditingUser(null);
        setFormData({ nombre: '', email: '', rol: '', password: '' });
      } else {
        const data = await response.json();
        alert(data.error || 'Error al actualizar usuario');
      }
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      alert('Error al actualizar usuario');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) {
      return;
    }

    try {
      const response = await fetch('/api/admin/usuarios', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id })
      });

      if (response.ok) {
        await fetchUsuarios();
      } else {
        const data = await response.json();
        alert(data.error || 'Error al eliminar usuario');
      }
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      alert('Error al eliminar usuario');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="font-playfair text-4xl text-dakota-marron">Gestión de Usuarios</h1>

        {editingUser && (
          <div className="bg-dakota-beige p-6 rounded-lg shadow-md">
            <h2 className="font-playfair text-2xl text-dakota-marron mb-4">Editar Usuario</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-dakota-marron mb-2">Nombre</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  required
                />
              </div>
              <div>
                <label className="block text-dakota-marron mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  required
                />
              </div>
              <div>
                <label className="block text-dakota-marron mb-2">Rol</label>
                <select
                  value={formData.rol}
                  onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  required
                >
                  <option value="usuario">Usuario</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-dakota-marron mb-2">Nueva Contraseña (dejar vacío para no cambiar)</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full p-3 rounded-lg bg-dakota-crema text-dakota-marron"
                  placeholder="Solo si deseas cambiarla"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-dakota-marron text-dakota-crema rounded-lg hover:opacity-90"
                >
                  Guardar Cambios
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingUser(null);
                    setFormData({ nombre: '', email: '', rol: '', password: '' });
                  }}
                  className="px-6 py-3 bg-dakota-arena text-dakota-marron rounded-lg hover:opacity-90"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-dakota-beige rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <p className="text-dakota-marron">Cargando usuarios...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dakota-arena">
                  <tr>
                    <th className="p-4 text-left text-dakota-marron font-semibold">ID</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Nombre</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Email</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Rol</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Fecha</th>
                    <th className="p-4 text-left text-dakota-marron font-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((usuario) => (
                    <tr key={usuario.id} className="border-t border-dakota-arena hover:bg-dakota-nude">
                      <td className="p-4 text-dakota-marron">{usuario.id}</td>
                      <td className="p-4 text-dakota-marron">{usuario.nombre}</td>
                      <td className="p-4 text-dakota-marron">{usuario.email}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          usuario.rol === 'admin' 
                            ? 'bg-dakota-marron text-dakota-crema' 
                            : 'bg-dakota-nude text-dakota-marron'
                        }`}>
                          {usuario.rol}
                        </span>
                      </td>
                      <td className="p-4 text-dakota-marron">
                        {new Date(usuario.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(usuario)}
                            className="px-3 py-1 bg-dakota-arena text-dakota-marron rounded hover:opacity-80"
                          >
                            Editar
                          </button>
                          {usuario.id !== currentUser?.id && (
                            <button
                              onClick={() => handleDelete(usuario.id)}
                              className="px-3 py-1 bg-red-600 text-white rounded hover:opacity-80"
                            >
                              Eliminar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
