import { useEffect, useState } from 'react';

export default function CurrentDate() {
  // Состояние для хранения текущей даты
  const [date, setDate] = useState(new Date());
  
  // useEffect запускается один раз при загрузке компонента
  useEffect(() => {
    // Устанавливаем интервал - обновляем дату каждую минуту (60000 миллисекунд)
    const interval = setInterval(() => {
      setDate(new Date()); // Обновляем дату
    }, 60000);
    
    // Очищаем интервал при удалении компонента (чтобы не было утечек памяти)
    return () => clearInterval(interval);
  }, []); // Пустой массив означает "выполнить только один раз"
  
  return (
    <div style={{ 
      textAlign: 'center', 
      fontSize: '20px', 
      margin: '10px',
      padding: '10px',
      backgroundColor: '#f0f0f0',
      borderRadius: '8px'
    }}>
      📅 {date.toLocaleDateString()} {date.toLocaleTimeString()}
    </div>
  );
}