import React, { useState } from 'react';
import { useTodo } from '../contexts/TodoContext';

const TodoForm = ({ onClose, editTodo = null }) => {
  const [formData, setFormData] = useState({
    title: editTodo?.title || '',
    description: editTodo?.description || '',
    dueDate: editTodo?.dueDate ? new Date(editTodo.dueDate).toISOString().split('T')[0] : '',
    priority: editTodo?.priority || 'medium'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { addTodo, updateTodo } = useTodo();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.title.trim()) {
      setError('Title is required');
      setLoading(false);
      return;
    }

    let result;
    if (editTodo) {
      result = await updateTodo(editTodo._id, {
        title: formData.title,
        description: formData.description,
        dueDate: formData.dueDate || null,
        priority: formData.priority
      });
    } else {
      result = await addTodo(
        formData.title, 
        formData.description, 
        formData.dueDate || null, 
        formData.priority
      );
    }
    
    if (result.success) {
      onClose();
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="card">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>{editTodo ? 'Edit Todo' : 'Add New Todo'}</h2>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClose}
          style={{ padding: '8px 12px' }}
        >
          ✕
        </button>
      </div>

      {error && (
        <div className="text-danger text-center mb-3">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title" className="form-label">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            className="form-input"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter todo title"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            id="description"
            name="description"
            className="form-textarea"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter todo description (optional)"
            maxLength={500}
          />
        </div>

        <div className="form-group">
          <label htmlFor="dueDate" className="form-label">Due Date</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            className="form-input"
            value={formData.dueDate}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority" className="form-label">Priority</label>
          <select
            id="priority"
            name="priority"
            className="form-input"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : (editTodo ? 'Update Todo' : 'Add Todo')}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;




