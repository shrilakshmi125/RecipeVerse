import { useState } from 'react';
import { X } from 'lucide-react';
import { api } from '../api.js';

export default function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const { user } = await api(`/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        body: JSON.stringify({ name: form.get('name'), email: form.get('email'), password: form.get('password') })
      });
      onSuccess(user);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="auth-modal" aria-labelledby="auth-title" role="dialog" aria-modal="true">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <span className="eyebrow">A seat at the table</span>
        <h2 id="auth-title">{mode === 'login' ? 'Welcome back.' : 'Come on in.'}</h2>
        <p>{mode === 'login' ? 'Sign in to save, share and cook along.' : 'Join a community that believes the best recipes are shared.'}</p>
        <form className="stack-form" onSubmit={submit}>
          {mode === 'register' && <label>Your name<input name="name" required minLength="2" maxLength="60" placeholder="How should we call you?" /></label>}
          <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
          <label>Password<input name="password" type="password" required minLength="8" maxLength="128" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="At least 8 characters" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary button-wide" disabled={busy}>{busy ? 'One moment…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
        </form>
        <p className="auth-switch">{mode === 'login' ? 'New around here?' : 'Already part of the table?'}{' '}
          <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
            {mode === 'login' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </section>
    </div>
  );
}
