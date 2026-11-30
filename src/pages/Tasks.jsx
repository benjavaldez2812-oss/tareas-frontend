import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { STATUS, fmtDate } from '../utils.js';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [cats, setCats] = useState([]);
  const [filters, setFilters] = useState({ status: '', category: '', q: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/categories').then(setCats).catch((e) => setError(e.message));
  }, []);
  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
    api(`/tasks${qs ? `?${qs}` : ''}`)
      .then(setTasks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [filters]);

  async function remove(id) {
    if (!confirm('¿Eliminar esta tarea?')) return;
    try {
      await api(`/tasks/${id}`, { method: 'DELETE' });
      setTasks((t) => t.filter((x) => x._id !== id));
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <>
      <div className="row between">
        <h1>Mis tareas</h1>
        <Link to="/tasks/new" className="btn">+ Nueva tarea</Link>
      </div>
      <div className="filters">
        <input placeholder="Buscar..." value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">Todos los estados</option>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="">Todas las categorias</option>
          {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {loading ? <p>Cargando...</p> : tasks.length === 0 ? <p className="muted">No hay tareas.</p> : (
        <div className="grid">
          {tasks.map((t) => (
            <article key={t._id} className="card">
              <h3><Link to={`/tasks/${t._id}`}>{t.title}</Link></h3>
              <p className="row wrap">
                <span className={`badge ${t.status}`}>{STATUS[t.status]}</span>
                {t.category && <span className="badge" style={{ background: t.category.color, color: '#fff' }}>{t.category.name}</span>}
              </p>
              <p className="muted">Vence: {fmtDate(t.dueDate)}</p>
              <div className="row">
                <Link to={`/tasks/${t._id}/edit`} className="btn small">Editar</Link>
                <button className="btn small danger" onClick={() => remove(t._id)}>Borrar</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
