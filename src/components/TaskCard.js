export default function TaskCard({ task, onStatusChange }) {
  // Проверка на просрочку:
  // 1. Дедлайн меньше сегодняшней даты
  // 2. Задача НЕ выполнена (статус не 'Done')
  const today = new Date();
  const deadlineDate = new Date(task.deadline);
  const isOverdue = deadlineDate < today && task.status !== 'Done';
  
  // Функция для получения цвета статуса
  const getStatusColor = (status) => {
    switch(status) {
      case 'To Do': return '#ffc107';      // Желтый
      case 'In Progress': return '#17a2b8'; // Голубой
      case 'Done': return '#28a745';       // Зеленый
      default: return '#6c757d';
    }
  };
  
  // Функция для получения текста статуса на русском
  const getStatusText = (status) => {
    switch(status) {
      case 'To Do': return '📋 К выполнению';
      case 'In Progress': return '⚙️ В процессе';
      case 'Done': return '✅ Выполнено';
      default: return status;
    }
  };
  
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px 0',
      backgroundColor: isOverdue ? '#ffe6e6' : 'white',
      borderLeft: isOverdue ? '4px solid red' : `4px solid ${getStatusColor(task.status)}`,
      transition: 'all 0.3s ease'
    }}>
      <h3 style={{ margin: '0 0 10px 0' }}>{task.title}</h3>
      
      <div style={{ margin: '10px 0' }}>
        <strong>📅 Дедлайн:</strong> {task.deadline}
      </div>
      
      {/* Отображение просрочки */}
      {isOverdue && (
        <div style={{ 
          color: 'red', 
          fontWeight: 'bold',
          backgroundColor: '#ffebee',
          padding: '5px',
          borderRadius: '4px',
          margin: '10px 0'
        }}>
          ⚠️ ПРОСРОЧЕНО! Сдайте задачу!
        </div>
      )}
      
      <div style={{ margin: '10px 0' }}>
        <strong>Статус:</strong>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          style={{
            marginLeft: '10px',
            padding: '5px 10px',
            backgroundColor: getStatusColor(task.status),
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          <option value="To Do">📋 К выполнению</option>
          <option value="In Progress">⚙️ В процессе</option>
          <option value="Done">✅ Выполнено</option>
        </select>
      </div>
    </div>
  );
}