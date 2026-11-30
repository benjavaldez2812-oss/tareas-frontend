import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Register() {
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api('/auth/register', { method: 'POST', body: f });
      setOk(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  if (ok)
    return (
      <div className="card narrow">
        <h1>¡Listo!</h1>
        <p>{ok}</p>
        <Link to="/login">Ir a iniciar sesion</Link>
      </div>
    );
  return (
    <form className="card form narrow" onSubmit={submit}>
      <h1>Crear cuenta</h1>
      {error && <p className="error">{error}</p>}
      <label>Nombre<input required minLength={2} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
      <label>Email<input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      <label>Contrasena (min. 8)<input type="password" required minLength={8} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
      <button className="btn" disabled={loading}>{loading ? 'Creando...' : 'Registrarme'}</button>
      <p className="muted">¿Ya tenes cuenta? <Link to="/login">Ingresa</Link></p>
    </form>
  );
}
