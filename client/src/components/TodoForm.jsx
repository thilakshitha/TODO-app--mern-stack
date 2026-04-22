import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const TodoForm = ({ onSubmit, isLoading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setError('');
    onSubmit({ title: title.trim(), description: description.trim() });
    setTitle('');
    setDescription('');
  };

  return (
    <div className="glass-panel todo-form">
      {error && <div className="error-message" style={{marginBottom: 0}}>{error}</div>}
      <form onSubmit={handleSubmit} className="form-row">
        <div style={{ flex: 2 }}>
          <input
            type="text"
            className="input-field"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isLoading}
            autoFocus
          />
        </div>
        <div style={{ flex: 3 }}>
          <input
            type="text"
            className="input-field"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={isLoading || !title.trim()}>
          <PlusCircle size={20} />
          Add
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
