import React, { useState } from 'react';

export default function PasswordInput({
  value,
  onChange,
  name = 'password',
  placeholder = 'Password',
  required = true,
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="input-group">
      <input
        className="input"
        type={show ? 'text' : 'password'}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete="current-password"
      />
      <button
        type="button"
        className="icon-btn"
        aria-label={show ? 'Hide password' : 'Show password'}
        onClick={() => setShow((s) => !s)}
        title={show ? 'Hide password' : 'Show password'}
      >
        <span className="eye">{show ? '👁️' : '🙈'}</span>
      </button>
    </div>
  );
}
