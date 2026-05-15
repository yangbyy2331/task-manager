export default function Filter({ filter, setFilter }) {
  // Доступные фильтры
  const filters = [
    { value: 'All', label: 'Все', icon: '📋' },
    { value: 'To Do', label: 'К выполнению', icon: '⏰' },
    { value: 'In Progress', label: 'В процессе', icon: '⚙️' },
    { value: 'Done', label: 'Выполнено', icon: '✅' }
  ];
  
  return (
    <div style={{ 
      textAlign: 'center', 
      margin: '20px 0',
      padding: '10px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px'
    }}>
      <strong style={{ marginRight: '10px' }}>Фильтр:</strong>
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          style={{
            margin: '5px',
            padding: '8px 16px',
            backgroundColor: filter === f.value ? '#007bff' : '#e9ecef',
            color: filter === f.value ? 'white' : '#495057',
            border: 'none',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '14px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            if (filter !== f.value) {
              e.target.style.backgroundColor = '#dee2e6';
            }
          }}
          onMouseLeave={(e) => {
            if (filter !== f.value) {
              e.target.style.backgroundColor = '#e9ecef';
            }
          }}
        >
          {f.icon} {f.label}
        </button>
      ))}
    </div>
  );
}