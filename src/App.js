import { useState } from 'react';
import CurrentDate from './components/CurrentDate';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import './App.css';

function App() {
  // Состояние: список задач
  const [tasks, setTasks] = useState([]);
  
  // Состояние: текущий фильтр
  const [filter, setFilter] = useState('All');

  // Функция добавления новой задачи
  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  // Функция изменения статуса задачи
  const updateStatus = (id, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, status: newStatus } : task
    ));
  };

  // Функция удаления задачи (дополнительно, для расширения)
  const deleteTask = (id) => {
    if (window.confirm('Удалить задачу?')) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  // Фильтрация задач по выбранному статусу
  const filteredTasks = filter === 'All' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  // Подсчёт задач по статусам
  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'To Do').length,
    progress: tasks.filter(t => t.status === 'In Progress').length,
    done: tasks.filter(t => t.status === 'Done').length
  };

  return (
    <div className="App">
      <h1 style={{ 
        textAlign: 'center', 
        color: '#333',
        marginBottom: '20px'
      }}>
        📝 Менеджер задач
      </h1>
      
      <CurrentDate />
      
      <TaskForm onAdd={addTask} />
      
      {/* Статистика */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        margin: '20px 0',
        padding: '15px',
        backgroundColor: '#e9ecef',
        borderRadius: '8px'
      }}>
        <div>📊 Всего: {stats.total}</div>
        <div>📋 К выполнению: {stats.todo}</div>
        <div>⚙️ В процессе: {stats.progress}</div>
        <div>✅ Выполнено: {stats.done}</div>
      </div>
      
      <Filter filter={filter} setFilter={setFilter} />
      
      <h2 style={{ textAlign: 'center', margin: '20px 0 10px' }}>
        Список задач ({filteredTasks.length})
      </h2>
      
      <TaskList 
        tasks={filteredTasks} 
        onStatusChange={updateStatus}
      />
    </div>
  );
}

export default App;