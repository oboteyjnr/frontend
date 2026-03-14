import { useEffect, useState } from 'react';
import { getTasks } from '../api';
import TaskItem from './TaskItem';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const result = await getTasks();
        if (result.success) {
          setTasks(result.data);
        } else {
          setError(result.message || 'Failed to load tasks');
        }
      } catch (err) {
        setError('Error loading tasks: ' + err.message);
        console.error('Load error:', err);
      }
    }
    load();
  }, []);

  function updateTaskStatus(id, status) {
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status } : t))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t._id !== id));
  }

  return (
    <div>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      {tasks.length === 0 ? (
        <p>No tasks yet. Create one above!</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onStatusChange={updateTaskStatus}
            onDelete={removeTask}
          />
        ))
      )}
    </div>
  );
}