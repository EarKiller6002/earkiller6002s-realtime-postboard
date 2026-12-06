import { useState } from 'react';

export default function CreateItemForm({ userId }) {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('author_id', userId);
    if (file) {
      formData.append('file', file);
    }

    try {
      await fetch('http://localhost:8000/api/items/', {
        method: 'POST',
        body: formData,
      });
      setTitle('');
      setFile(null);
      e.target.reset();
    } catch (error) {
      console.error('Ошибка при отправке:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>Новая карточка</h3>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Опишите задачу или новость..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '95%', padding: '8px' }}
          required
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </div>
      <button type="submit" disabled={loading} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        {loading ? 'Загрузка и сжатие...' : 'Опубликовать'}
      </button>
    </form>
  );
}
