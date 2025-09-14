import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import PasswordInput from '../components/PasswordInput';

export default function Login() {
  const { login, flash } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = login(form.username.trim(), form.password);
    if (ok) {
      navigate('/home', { replace: true });
    } else {
      setError('Check your credentials or sign up first.');
    }
  };

  return (
    <main className="page">
      {flash && <div className={`flash flash--${flash.type}`}>{flash.message}</div>}
      {error && <div className="flash flash--error">{error}</div>}
      <section className="card">
        <h1>Log in</h1>

        <form className="form" onSubmit={onSubmit}>
          <label className="label">
            Username
            <input
              className="input"
              name="username"
              value={form.username}
              onChange={onChange}
              placeholder="Your username"
              required
              autoComplete="username"
            />
          </label>

          <label className="label">
            Password
            <PasswordInput
              name="password"
              value={form.password}
              onChange={onChange}
              placeholder="Your password"
            />
          </label>

          <button type="submit" className="btn btn--primary">Login</button>
        </form>

        <div className="muted">
          New here? <Link className="link" to="/signup">Create an account</Link>
        </div>
      </section>
    </main>
  );
}
