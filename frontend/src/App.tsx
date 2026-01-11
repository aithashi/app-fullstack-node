import { useEffect, useState } from 'react';
import { getTasks, createTask, type Task } from './api/tasksApi';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  const handleCreate = async () => {
    if (!title.trim()) return;
    await createTask(title);
    setTitle('');
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Tasks</h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button onClick={handleCreate}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title} {task.completed ? '✅' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
