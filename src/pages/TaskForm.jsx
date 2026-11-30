import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import { STATUS } from '../utils.js';

export default function TaskForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [f, setF] = useState({ title: '', description: '', status: 'pending', dueDate: '', category: '' });
  const [cats, setCats] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api('/categories').then(setCats).catch((e) => setError(e.message));
    if (id)
      api(`/tasks/${id}`)
        .then((t) =>
          setF({
            title: t.title,
            description: t.description || '',
            status: t.status,
            dueDate: t.dueDate ? t.dueDate.slice(0, 10) : '',
            category: t.category?._id || '',
          })
        )
        .catch((e) => setError(e.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    const body = { ...f, dueDate: f.dueDate || null, category: f.category || null };
    try {
      await api(id ? `/tasks/${id}` : '/tasks', { method: id ? 'PUT' : 'POST', body });
      nav('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }
  return (
    <form className="card form narrow" onSubmit={submit}>
      <h1>{id ? 'Editar tarea' : 'Nueva tarea'}</h1>
      {error && <p className="error">{error}</p>}
      <label>Titulo<input required maxLength={120} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
      <label>Descripcion<textarea rows={4} maxLength={1000} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></label>
      <label>Estado
        <select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label>Fecha limite<input type="date" value={f.dueDate} onChange={(e) => setF({ ...f, dueDate: e.target.value })} /></label>
      <label>Categoria
        <select value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>
          <option value="">Sin categoria</option>
          {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </label>
      <div className="row">
        <button className="btn" disabled={saving}>{saving ? 'Guardando...' : 'Guardar'}</button>
        <Link to="/" className="btn small">Cancelar</Link>
      </div>
    </form>
  );
}
