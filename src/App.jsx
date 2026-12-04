import { useState } from 'react';
import './App.css';

const initialTasks = [
  { id: 1, title: 'Set up React + Vite project', status: 'Done' },
  { id: 2, title: 'Build Task Tracker UI with status badges', status: 'In Progress' },
  { id: 3, title: 'Test app and log 3 AI-fixed bugs', status: 'To Do' },
];

const badgeColors = {
  'To Do': { backgroundColor: '#e2e8f0', color: '#1e293b' },
  'In Progress': { backgroundColor: '#fef08a', color: '#854d0e' },
  'Done': { backgroundColor: '#bbf7d0', color: '#166534' },
};

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('To Do');
  const [error, setError] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a task title before clicking Add Task.');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      status,
    };

    setTasks([newTask, ...tasks]);
    setTitle('');
    setStatus('To Do');
    setError('');
  };

  const handleStatusChange = (id, newStatus) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, status: newStatus } : task))
    );
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <h1>Intern Task Tracker</h1>

      {/* Add-Task Form */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          style={{ flex: 1, padding: '8px' }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '8px' }}>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Add Task
        </button>
      </form>

      {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '16px' }}>{error}</p>}

      {/* Task List */}
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
            }}
          >
            <span>{task.title}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  ...badgeColors[task.status],
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                {task.status}
              </span>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
                style={{ padding: '4px' }}
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
