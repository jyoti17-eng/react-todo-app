import React, { useState } from 'react';
import { useTodo } from '../contexts/TodoContext';
import TodoForm from './TodoForm';

const TodoItem = ({ todo }) => {
  const [showEditForm, setShowEditForm] = useState(false);
  const { toggleTodo, deleteTodo } = useTodo();

  const handleToggle = async () => {
    await toggleTodo(todo._id);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(todo._id);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getPriorityLabel = (priority) => {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !todo.completed;
  };

  return (
    <>
      <div className={`card ${todo.completed ? 'opacity-75' : ''}`}>
        <div className="d-flex align-items-start gap-3">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            style={{ 
              width: '20px', 
              height: '20px', 
              marginTop: '4px',
              cursor: 'pointer'
            }}
          />
          
          <div style={{ flex: 1 }}>
            <h3 
              style={{ 
                margin: '0 0 8px 0',
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#6c757d' : '#333'
              }}
            >
              {todo.title}
            </h3>
            
            {todo.description && (
              <p 
                style={{ 
                  margin: '0 0 12px 0',
                  color: todo.completed ? '#6c757d' : '#666',
                  lineHeight: '1.5'
                }}
              >
                {todo.description}
              </p>
            )}
            
            {/* Priority and Due Date */}
            <div style={{ 
              display: 'flex',
              gap: '12px',
              marginBottom: '12px',
              flexWrap: 'wrap'
            }}>
              <div style={{
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '600',
                backgroundColor: getPriorityColor(todo.priority),
                color: 'white'
              }}>
                {getPriorityLabel(todo.priority)} Priority
              </div>
              
              {todo.dueDate && (
                <div style={{
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  backgroundColor: isOverdue(todo.dueDate) ? '#dc3545' : '#6c757d',
                  color: 'white'
                }}>
                  Due: {formatDueDate(todo.dueDate)}
                  {isOverdue(todo.dueDate) && ' (Overdue)'}
                </div>
              )}
            </div>
            
            <div style={{ 
              fontSize: '14px', 
              color: '#6c757d',
              marginBottom: '12px'
            }}>
              Created: {formatDate(todo.createdAt)}
              {todo.updatedAt !== todo.createdAt && (
                <span> • Updated: {formatDate(todo.updatedAt)}</span>
              )}
            </div>
            
            <div className="d-flex gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setShowEditForm(true)}
                style={{ padding: '6px 12px', fontSize: '14px' }}
              >
                Edit
              </button>
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                style={{ padding: '6px 12px', fontSize: '14px' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEditForm && (
        <TodoForm
          editTodo={todo}
          onClose={() => setShowEditForm(false)}
        />
      )}
    </>
  );
};

export default TodoItem;
