import { useState } from 'react';
import { updateStatus, deleteTask } from '../api';

export default function TaskItem({ task, onStatusChange, onDelete }) {
  const [error, setError] = useState('');

  async function handleStatusChange(e) {
    const newStatus = e.target.value;
    try {
      const result = await updateStatus(task._id, newStatus);

      if (result.success) {
        onStatusChange(task._id, newStatus);
        setError('');
      } else {
        setError(result.message || 'Failed to update status');
      }
    } catch (err) {
      setError('Error: ' + err.message);
      console.error('Status update error:', err);
    }
  }

  async function handleDelete() {
    try {
      const result = await deleteTask(task._id);
      if (result.success) {
        onDelete(task._id);
        setError('');
      } else {
        setError(result.message || 'Failed to delete task');
      }
    } catch (err) {
      setError('Error: ' + err.message);
      console.error('Delete error:', err);
    }
  }

  return (
    <div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Assigned To: {task.assignedTo}</p>
      <p>Created: {new Date(task.createdAt).toLocaleString()}</p>

      <select value={task.status} onChange={handleStatusChange}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}