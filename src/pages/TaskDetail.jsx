import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { STATUS, fmtDate } from '../utils.js';

export default function TaskDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [task, setTask] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/tasks/${id}`).then(setTask).catch((e) => setError(e.message));
  }, [id]);

  async function remove() {
    if (!confirm('¿Eliminar esta tarea?')) return;
    try {
      await api(`/tasks/${id}`, { method: 'DELETE' });
      nav('/');
    } catch (e) {
      setError(e.message);
    }
  }
  if (error) return <p className="error">{error}</p>;
  if (!task) return <p>Cargando...</p>;
  return (
    <div className="card">
      <h1>{task.title}</h1>
      <p className="row wrap">
        <span className={`badge ${task.status}`}>{STATUS[task.status]}</span>
        {task.category && <span className="badge" style={{ background: task.category.color, color: '#fff' }}>{task.category.name}</span>}
      </p>
      <p>{task.description || <span className="muted">Sin descripcion</span>}</p>
      <p className="muted">Vence: {fmtDate(task.dueDate)}</p>
      <div className="row">
        <Link to="/" className="btn small">Volver</Link>
        <Link to={`/tasks/${id}/edit`} className="btn small">Editar</Link>
        <button className="btn small danger" onClick={remove}>Borrar</button>
      </div>
    </div>
  );
}
