import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import Tasks from './pages/Tasks.jsx';
import TaskDetail from './pages/TaskDetail.jsx';
import TaskForm from './pages/TaskForm.jsx';
import Categories from './pages/Categories.jsx';

function Private({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { user, logout } = useAuth();
  return (
    <>
      <header className="nav">
        <Link to="/" className="brand">Tareas</Link>
        <nav>
          {user ? (
            <>
              <Link to="/">Tareas</Link>
              <Link to="/categories">Categorias</Link>
              <span className="muted">{user.name}</span>
              <button className="btn small" onClick={logout}>Salir</button>
            </>
          ) : (
            <>
              <Link to="/login">Ingresar</Link>
              <Link to="/register">Registrarse</Link>
            </>
          )}
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/" element={<Private><Tasks /></Private>} />
          <Route path="/tasks/new" element={<Private><TaskForm /></Private>} />
          <Route path="/tasks/:id" element={<Private><TaskDetail /></Private>} />
          <Route path="/tasks/:id/edit" element={<Private><TaskForm /></Private>} />
          <Route path="/categories" element={<Private><Categories /></Private>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
