import { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import clsx from 'clsx';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(todo._id, { title: editTitle.trim(), description: editDescription.trim() });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  return (
    <div className={clsx('todo-item', { done: todo.done })}>
      {!isEditing && (
        <div className="checkbox-container" onClick={() => onToggle(todo._id, !todo.done)}>
          <div className="checkbox">
            {todo.done && <Check size={14} />}
          </div>
        </div>
      )}

      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            className="input-field"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="input-field"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={2}
          />
          <div className="edit-actions">
            <button className="btn btn-icon" onClick={handleCancel} title="Cancel">
              <X size={18} />
            </button>
            <button className="btn btn-icon" onClick={handleSave} title="Save" disabled={!editTitle.trim()}>
              <Check size={18} style={{ color: 'var(--success)' }} />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="todo-content">
            <h3>{todo.title}</h3>
            {todo.description && <p>{todo.description}</p>}
          </div>
          <div className="todo-actions">
            <button className="btn btn-icon" onClick={() => setIsEditing(true)} title="Edit">
              <Edit2 size={18} />
            </button>
            <button className="btn btn-icon btn-danger" onClick={() => onDelete(todo._id)} title="Delete">
              <Trash2 size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
