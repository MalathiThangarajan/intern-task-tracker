import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import './App.css';

const badgeColors = {
  'To Do': { backgroundColor: '#e2e8f0', color: '#1e293b' },
  'In Progress': { backgroundColor: '#fef08a', color: '#854d0e' },
  'Done': { backgroundColor: '#bbf7d0', color: '#166534' },
};

export default function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('To Do');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [dbError, setDbError] = useState('');

  // Track Supabase auth session
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load tasks when user logs in
  useEffect(() => {
    if (session) fetchTasks();
    else setTasks([]);
  }, [session]);

  // READ tasks
  const fetchTasks = async () => {
    setLoading(true);
    setDbError('');
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setDbError('Fetch Error: ' + error.message);
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  };

  // Auth handlers
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  };

  const handleSignUp = async () => {
    setAuthError('');
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setAuthError(error.message);
    else alert('Account created! Now click Log In.');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // CREATE task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setDbError('');

    const { data, error } = await supabase
      .from('tasks')
      .insert([{ title: title.trim(), status, user_id: session.user.id }])
      .select();

    if (error) {
      setDbError('Insert Error: ' + error.message);
    } else if (data && data.length > 0) {
      setTasks([data[0], ...tasks]);
      setTitle('');
      setStatus('To Do');
    } else {
      setDbError('Task inserted, but RLS blocked reading it back. Check your SELECT policy in Supabase.');
    }
  };

  // UPDATE task status
  const handleStatusChange = async (id, newStatus) => {
    setDbError('');
    const { error } = await supabase
      .from('tasks')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      setDbError('Update Status Error: ' + error.message);
    } else {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    }
  };

  // UPDATE task title
  const handleSaveEdit = async (id) => {
    if (!editTitle.trim()) return;
    setDbError('');
    const { error } = await supabase
      .from('tasks')
      .update({ title: editTitle.trim() })
      .eq('id', id);

    if (error) {
      setDbError('Edit Error: ' + error.message);
    } else {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, title: editTitle.trim() } : t)));
      setEditingId(null);
    }
  };

  // DELETE task
  const handleDeleteTask = async (id) => {
    setDbError('');
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) {
      setDbError('Delete Error: ' + error.message);
    } else {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  // LOGIN / SIGN UP VIEW
  if (!session) {
    return (
      <div style={{ maxWidth: '400px', margin: '60px auto', fontFamily: 'sans-serif', padding: '24px', border: '1px solid #cbd5e1', borderRadius: '8px' }}>
        <h2>Intern Task Tracker Login</h2>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            type="email"
            placeholder="Email (e.g., user1@test.com)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: '10px' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ padding: '10px' }}
          />
          {authError && <p style={{ color: '#dc2626', fontSize: '14px', margin: 0 }}>{authError}</p>}
          <button type="submit" style={{ padding: '10px', cursor: 'pointer', fontWeight: 'bold' }}>
            Log In
          </button>
          <button type="button" onClick={handleSignUp} style={{ padding: '10px', cursor: 'pointer' }}>
            Sign Up
          </button>
        </form>
      </div>
    );
  }

  // AUTHENTICATED TASK TRACKER VIEW
  return (
    <div style={{ maxWidth: '650px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Intern Task Tracker (v1.1)</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '13px', color: '#475569' }}>{session.user.email}</span>
          <button onClick={handleLogout} style={{ padding: '6px 12px', cursor: 'pointer' }}>
            Log Out
          </button>
        </div>
      </div>

      {/* Add-Task Form */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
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

      {dbError && (
        <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '10px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>
          {dbError}
        </div>
      )}

      {/* Task List */}
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p style={{ color: '#64748b' }}>No tasks found for {session.user.email}. Add your first task above!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
                gap: '8px',
              }}
            >
              {editingId === task.id ? (
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{ flex: 1, padding: '6px' }}
                />
              ) : (
                <span style={{ flex: 1 }}>{task.title}</span>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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

                {editingId === task.id ? (
                  <button onClick={() => handleSaveEdit(task.id)} style={{ padding: '4px 8px', cursor: 'pointer' }}>
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(task.id);
                      setEditTitle(task.title);
                    }}
                    style={{ padding: '4px 8px', cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => handleDeleteTask(task.id)}
                  style={{ padding: '4px 8px', cursor: 'pointer', color: '#dc2626' }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
