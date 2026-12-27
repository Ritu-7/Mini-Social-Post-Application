import { useState } from 'react';
import { api } from '../api.js';

export default function Auth({ onLogin }) {
  const [isSignup, setSignup] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const field = (name, type, label) => (
    <input type={type} placeholder={label} aria-label={label} required value={form[name]}
      onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
  );

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try { onLogin(await api(isSignup ? '/signup' : '/login', form)); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <form className="card auth" onSubmit={submit}>
      <h2>{isSignup ? 'Create account' : 'Log in'}</h2>
      {isSignup && field('username', 'text', 'Username')}
      {field('email', 'email', 'Email')}
      {field('password', 'password', 'Password')}
      {error && <p className="error">{error}</p>}
      <button disabled={busy}>{busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}</button>
      <button type="button" className="link" onClick={() => { setSignup(!isSignup); setError(''); }}>
        {isSignup ? 'I already have an account' : 'Create a new account'}
      </button>
    </form>
  );
}
