import { useState } from 'react';

export default function AuthScreen({ onLogin }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h3>Вход в Real-Time доску</h3>
      <p>Введите ваше имя (ID) для подключения к WebSocket</p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <input
          type="text"
          placeholder="Например: Alex"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '8px', fontSize: '16px' }}
          required
        />
        <button type="submit" style={{ padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}>
          Войти
        </button>
      </form>
    </div>
  );
}
