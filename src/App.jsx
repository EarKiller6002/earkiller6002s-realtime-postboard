import { useState, useEffect } from 'react';
import AuthScreen from './components/AuthScreen';
import CreateItemForm from './components/CreateItemForm';
import LiveBoard from './components/LiveBoard';

export default function App() {
  const [userId, setUserId] = useState('');
  const [items, setItems] = useState([]);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!userId) return;

    fetch('http://localhost:8000/api/items/')
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error('Ошибка загрузки:', err));

    const ws = new WebSocket(`ws://localhost:8000/ws/${userId}`);

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);

      if (message.type === 'NEW_ITEM') {
        setItems((prev) => [message.data, ...prev]);
      }

      if (message.type === 'NOTIFICATION') {
        setNotification(message.text);
        setTimeout(() => setNotification(null), 5000);
      }
    };

    return () => ws.close();
  }, [userId]);

  if (!userId) {
    return <AuthScreen onLogin={(name) => setUserId(name)} />;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Вы вошли как: {userId}</h2>
        <button onClick={() => setUserId('')}>Выйти</button>
      </header>

      {notification && (
        <div style={{ background: '#4caf50', color: '#fff', padding: '12px', borderRadius: '6px', marginBottom: '15px' }}>
          {notification}
        </div>
      )}

      <CreateItemForm userId={userId} />

      <LiveBoard items={items} />
    </div>
  );
}
