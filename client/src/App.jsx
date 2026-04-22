import { useState, useEffect } from 'react';
import api from './api';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import { LayoutList, Loader2 } from 'lucide-react';

function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await api.get('/todos');
      setTodos(response.data);
    } catch (err) {
      setError('Failed to load todos. Please check if the server is running.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async (todoData) => {
    try {
      setError('');
      const response = await api.post('/todos', todoData);
      setTodos([response.data, ...todos]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add todo');
      console.error(err);
    }
  };

  const handleToggleTodo = async (id, done) => {
    // Optimistic update
    setTodos(todos.map(t => t._id === id ? { ...t, done } : t));
    try {
      await api.patch(`/todos/${id}/done`, { done });
    } catch (err) {
      // Revert on failure
      setTodos(todos.map(t => t._id === id ? { ...t, done: !done } : t));
      setError('Failed to update status');
      console.error(err);
    }
  };

  const handleEditTodo = async (id, updatedData) => {
    const originalTodos = [...todos];
    // Optimistic update
    setTodos(todos.map(t => t._id === id ? { ...t, ...updatedData } : t));
    try {
      const response = await api.put(`/todos/${id}`, updatedData);
      // Ensure we have the latest from server (e.g. updated timestamp)
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (err) {
      // Revert on failure
      setTodos(originalTodos);
      setError('Failed to edit todo');
      console.error(err);
    }
  };

  const handleDeleteTodo = async (id) => {
    const originalTodos = [...todos];
    // Optimistic update
    setTodos(todos.filter(t => t._id !== id));
    try {
      await api.delete(`/todos/${id}`);
    } catch (err) {
      // Revert on failure
      setTodos(originalTodos);
      setError('Failed to delete todo');
      console.error(err);
    }
  };

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">
          <LayoutList size={36} style={{ verticalAlign: 'text-bottom', marginRight: '8px' }} />
          TODO Tasker
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Stay organized, focused, and get things done.</p>
      </header>

      {error && <div className="error-message">{error}</div>}

      <TodoForm onSubmit={handleAddTodo} isLoading={isLoading} />

      <div className="glass-panel">
        {isLoading && todos.length === 0 ? (
          <div className="loading-spinner">
            <Loader2 className="animate-spin" size={32} />
          </div>
        ) : todos.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Add one above to get started!</p>
          </div>
        ) : (
          <div className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onEdit={handleEditTodo}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
