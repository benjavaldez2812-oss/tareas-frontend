import { useEffect, useState } from 'react';
import { api } from '../api.js';

const empty = { name: '', color: '#6366f1' };

export default function Categories() {
  const [cats, setCats] = useState([]);
  const [f, setF] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const load = () => api('/categories').then(setCats).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      await api(editId ? `/categories/${editId}` : '/categories', { method: editId ? 'PUT' : 'POST', body: f });
      setF(empty);
      setEditId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }
  async function remove(id) {
    if (!confirm('¿Eliminar categoria? Las tareas quedaran sin categoria.')) return;
    try {
      await api(`/categories/${id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <>
      <h1>Categorias</h1>
      {error && <p className="error">{error}</p>}
      <form className="card row wrap" onSubmit={submit}>
        <input required maxLength={40} placeholder="Nombre" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input type="color" value={f.color} onChange={(e) => setF({ ...f, color: e.target.value })} />
        <button className="btn">{editId ? 'Guardar' : 'Agregar'}</button>
        {editId && <button type="button" className="btn small" onClick={() => { setEditId(null); setF(empty); }}>Cancelar</button>}
      </form>
      <div className="grid">
        {cats.map((c) => (
          <article key={c._id} className="card row between">
            <span className="badge" style={{ background: c.color, color: '#fff' }}>{c.name}</span>
            <div className="row">
              <button className="btn small" onClick={() => { setEditId(c._id); setF({ name: c.name, color: c.color }); }}>Editar</button>
              <button className="btn small danger" onClick={() => remove(c._id)}>Borrar</button>
            </div>
          </article>
        ))}
        {cats.length === 0 && <p className="muted">Todavia no hay categorias.</p>}
      </div>
    </>
  );
}
