import React, { useState } from 'react';

export default function TaskDashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Initialize Git repository', priority: 'High', completed: true },
    { id: 2, title: 'Create React frontend component', priority: 'Medium', completed: false },
    { id: 3, title: 'Push code to GitHub', priority: 'High', completed: false },
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: newTitle.trim(),
      priority,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTitle('');
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'All') return true;
    return task.priority === filter;
  });

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Task Tracker</h2>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: '8px' }}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>

      <div style={{ marginBottom: '12px' }}>
        <label>Filter by Priority: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            onClick={() => toggleComplete(task.id)}
            style={{
              padding: '10px',
              borderBottom: '1px solid #ddd',
              cursor: 'pointer',
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#888' : '#000',
            }}
          >
            <strong>[{task.priority}]</strong> {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
