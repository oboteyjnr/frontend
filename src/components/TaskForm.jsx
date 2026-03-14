import { useState } from 'react';
import { createTask } from '../api';

export default function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await createTask({ title, description, assignedTo, status });

      if (result.success) {
        setTitle('');
        setDescription('');
        setAssignedTo('');
        setStatus('Pending');
        onTaskCreated(result.data);
        alert('Task created successfully!');
      } else {
        setError(result.message || 'Failed to create task');
      }
    } catch (err) {
      setError('Error: ' + err.message);
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Task</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
      <input value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="Assigned To" required />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Task'}</button>
    </form>
  );
}