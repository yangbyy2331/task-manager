import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  // Состояния для полей формы
  const [title, setTitle] = useState('');      // Название задачи
  const [deadline, setDeadline] = useState(''); // Дедлайн (дата)

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
    
    // Проверка: поля не должны быть пустыми
    if (!title.trim()) {
      alert('Введите название задачи!');
      return;
    }
    
    if (!deadline) {
      alert('Выберите дату дедлайна!');
      return;
    }
    
    // Создаём новую задачу
    const newTask = {
      id: Date.now(),           // Уникальный ID (время в миллисекундах)
      title: title,             // Название
      deadline: deadline,       // Дедлайн в формате YYYY-MM-DD
      status: 'To Do',          // Начальный статус
      createdAt: new Date().toISOString() // Время создания
    };
    
    // Вызываем функцию, переданную из App.js
    onAdd(newTask);
    
    // Очищаем форму
    setTitle('');
    setDeadline('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ 
      margin: '20px', 
      textAlign: 'center',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px'
    }}>
      <input
        type="text"
        placeholder="📝 Что нужно сделать?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ 
          margin: '5px', 
          padding: '10px',
          width: '250px',
          fontSize: '16px',
          border: '1px solid #ddd',
          borderRadius: '4px'
        }}
      />
      
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        style={{ 
          margin: '5px', 
          padding: '10px',
          fontSize: '16px',
          border: '1px solid #ddd',
          borderRadius: '4px'
        }}
      />
      
      <button 
        type="submit" 
        style={{ 
          margin: '5px', 
          padding: '10px 20px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        ➕ Добавить задачу
      </button>
    </form>
  );
}