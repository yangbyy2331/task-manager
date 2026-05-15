import TaskCard from './TaskCard';

export default function TaskList({ tasks, onStatusChange }) {
  // Если задач нет - показываем сообщение
  if (tasks.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px',
        color: '#999',
        fontSize: '18px'
      }}>
        📭 Нет задач. Добавьте первую задачу!
      </div>
    );
  }
  
  // Если задачи есть - отображаем каждую
  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '0 auto',
      padding: '10px'
    }}>
      {tasks.map(task => (
        <TaskCard
          key={task.id}  // key обязателен для списков в React
          task={task}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}