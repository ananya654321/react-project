import React from 'react';
import { useAuth } from '../auth/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return (
    <main className="page">
      <section className="card">
        <h1>Home</h1>
        <p>Welcome, <strong>{user?.username || 'friend'}</strong> 🎉</p>
        <p>This is a protected page. Use the navbar to log out.</p>
      </section>
    </main>
  );
}
