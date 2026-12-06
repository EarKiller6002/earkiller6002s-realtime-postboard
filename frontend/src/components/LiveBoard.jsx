export default function LiveBoard({ items }) {
  return (
    <div>
      <h3>Лента обновлений ({items.length})</h3>
      {items.length === 0 ? (
        <p style={{ color: '#777' }}>Пока нет карточек. Создайте первую!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {items.map((item) => (
            <div key={item.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                Автор: <strong>{item.author_id}</strong>
              </div>
              <p style={{ margin: '0 0 10px 0', fontSize: '16px' }}>{item.title}</p>
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  style={{ maxWidth: '100%', borderRadius: '6px', border: '1px solid #eee' }}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
