import React, { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      fetch('/tasks.json')
        .then(res => res.json())
        .then(data => {
          setTasks(data);
          localStorage.setItem('tasks', JSON.stringify(data));
        });
    }
  }, []);

  const addTask = () => {
    if (newTask.trim()) {
      const task = { id: Date.now(), text: newTask, completed: false };
      const updatedTasks = [...tasks, task];
      setTasks(updatedTasks);
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
        <div className="mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <button onClick={addTask} className="mt-2 w-full bg-blue-500 text-white p-2 rounded">Add Task</button>
        </div>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks found</p>
        ) : (
          <ul>
            {tasks.map(task => (
              <li key={task.id} className="flex items-center justify-between p-2 border-b">
                <span className={task.completed ? 'line-through text-gray-500' : ''}>{task.text}</span>
                <div>
                  <button onClick={() => toggleTask(task.id)} className="mr-2 text-green-500">✓</button>
                  <button onClick={() => deleteTask(task.id)} className="text-red-500">✕</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
