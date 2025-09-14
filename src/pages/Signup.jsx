import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import PasswordInput from '../components/PasswordInput';

export default function Signup() {
  const { signup, flash } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    signup(form.username.trim(), form.password);
    navigate('/login', { replace: true });
  };

  return (
    <main className="page">
      {flash && <div className={`flash flash--${flash.type}`}>{flash.message}</div>}
      <section className="card">
        <h1>Sign up</h1>

        <form className="form" onSubmit={onSubmit}>
          <label className="label">
            Username
            <input
              className="input"
              name="username"
              value={form.username}
              onChange={onChange}
              placeholder="Enter username"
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
              placeholder="Create a password"
            />
          </label>

          <button type="submit" className="btn btn--primary">Create account</button>
        </form>

        <div className="muted">
          Already have an account? <Link className="link" to="/login">Log in</Link>
        </div>
      </section>
    </main>
  );
}
