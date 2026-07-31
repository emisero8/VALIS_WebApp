import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { login as apiLogin } from '../api/adminApi';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiLogin(username, password);
      login(data.token, data.username);
      navigate('/admin/dashboard');
    } catch {
      setError('Credenciales incorrectas. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <div className="admin-login__logo">
          <div className="admin-login__logo-mark">V</div>
          <div className="admin-login__logo-text">
            <strong>VALIS</strong>
            <span>Panel de Administración</span>
          </div>
        </div>

        <h1 className="admin-login__title">Acceso Admin</h1>
        <p className="admin-login__subtitle">Ingresá tus credenciales para continuar</p>

        <form className="admin-login__form" onSubmit={handleSubmit}>
          {error && (
            <div className="admin-login__error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          <div className="adm-field">
            <label className="adm-label required">Usuario</label>
            <div className="adm-input-group">
              <svg className="adm-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <input
                id="admin-username"
                type="text"
                className="adm-input"
                placeholder="usuario"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label required">Contraseña</label>
            <div className="adm-input-group">
              <svg className="adm-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <input
                id="admin-password"
                type="password"
                className="adm-input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button
            id="admin-login-btn"
            type="submit"
            className="adm-btn adm-btn-primary"
            disabled={loading}
            style={{ marginTop: 8, width: '100%', justifyContent: 'center', padding: '12px' }}
          >
            {loading ? (
              <>
                <div className="adm-spinner" style={{ width: 16, height: 16 }} />
                Verificando...
              </>
            ) : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}
