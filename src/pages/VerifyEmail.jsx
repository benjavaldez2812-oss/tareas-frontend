import { useEffect, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../api.js';

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const [state, setState] = useState({ loading: true, msg: '', error: false });
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    api(`/auth/verify-email?token=${encodeURIComponent(params.get('token') || '')}`)
      .then((d) => setState({ loading: false, msg: d.message, error: false }))
      .catch((e) => setState({ loading: false, msg: e.message, error: true }));
  }, [params]);

  return (
    <div className="card narrow">
      <h1>Verificacion de email</h1>
      {state.loading ? <p>Verificando...</p> : <p className={state.error ? 'error' : 'ok'}>{state.msg}</p>}
      <Link to="/login">Ir a iniciar sesion</Link>
    </div>
  );
}
