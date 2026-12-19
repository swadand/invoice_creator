import { lazy, Suspense, useState } from 'react';
import { flushSync } from 'react-dom';
import { LockKeyhole } from 'lucide-react';

const App = lazy(() => import('../App.jsx'));
const PASSWORD_BASE64 = 'YWRtaW5vdG0=';

export default function AuthGate() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (event) => {
    event.preventDefault();
    setError('');
    if (password === atob(PASSWORD_BASE64)) {
      setAuthenticated(true);
    } else {
      setError('Incorrect password.');
    }
    setPassword('');
  };

  const handleLogout = () => {
    flushSync(() => document.activeElement?.blur());
    setAuthenticated(false);
    setPassword('');
    setError('');
  };

  if (authenticated) {
    return <Suspense fallback={<div className="login-screen" role="status">Loading invoice creator…</div>}>
      <App onLogout={handleLogout} />
    </Suspense>;
  }

  return (
    <main className="login-screen">
      <form className="login-card" onSubmit={handleLogin}>
        <div className="login-icon"><LockKeyhole size={26} /></div>
        <h1>Lysto Invoice Creator</h1>
        <p>Sign in to create invoices and quotations.</p>
        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        {error && <p className="login-error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit">Sign in</button>
      </form>
    </main>
  );
}
