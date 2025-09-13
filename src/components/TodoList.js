import React, { useState } from 'react';
import { useTodo } from '../contexts/TodoContext';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';

const TodoList = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState('today'); // today, upcoming, completed
  const { todos, clearCompleted, loading } = useTodo();

  // Helper functions for grouping
  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    const todoDate = new Date(date);
    return todoDate.toDateString() === today.toDateString();
  };

  const isUpcoming = (date) => {
    if (!date) return false;
    const today = new Date();
    const todoDate = new Date(date);
    return todoDate > today;
  };

  // Group todos
  const todayTodos = todos.filter(todo => !todo.completed && isToday(todo.dueDate));
  const upcomingTodos = todos.filter(todo => !todo.completed && isUpcoming(todo.dueDate));
  const completedTodos = todos.filter(todo => todo.completed);

  // Get current todos based on active tab
  const getCurrentTodos = () => {
    switch (activeTab) {
      case 'today':
        return todayTodos;
      case 'upcoming':
        return upcomingTodos;
      case 'completed':
        return completedTodos;
      default:
        return todos;
    }
  };

  const currentTodos = getCurrentTodos();

  const handleClearCompleted = async () => {
    if (completedTodos.length > 0 && window.confirm('Are you sure you want to clear all completed todos?')) {
      await clearCompleted();
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1>My Todos</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(true)}
          >
            Add Todo
          </button>
        </div>

        {/* Group Tabs with Count Badges */}
        <div className="d-flex gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
          <button
            className={`btn ${activeTab === 'today' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('today')}
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            Today's Focus ({todayTodos.length})
          </button>
          <button
            className={`btn ${activeTab === 'upcoming' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('upcoming')}
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            Upcoming ({upcomingTodos.length})
          </button>
          <button
            className={`btn ${activeTab === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('completed')}
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            Completed ({completedTodos.length})
          </button>
          {completedTodos.length > 0 && (
            <button
              className="btn btn-danger"
              onClick={handleClearCompleted}
              style={{ padding: '8px 16px', fontSize: '14px' }}
            >
              Clear Completed
            </button>
          )}
        </div>

        {/* Loading indicator */}
        {loading && (
          <div className="text-center mb-3">
            <div style={{ 
              display: 'inline-block',
              width: '20px',
              height: '20px',
              border: '2px solid #f3f3f3',
              borderTop: '2px solid #667eea',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <span style={{ marginLeft: '10px' }}>Loading...</span>
          </div>
        )}

        {/* Section Header */}
        {activeTab === 'today' && todayTodos.length > 0 && (
          <div style={{ 
            marginBottom: '20px',
            padding: '16px',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
            borderRadius: '12px',
            color: 'white'
          }}>
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '600' }}>
              🎯 Today's Focus
            </h2>
            <p style={{ margin: '8px 0 0 0', opacity: 0.9 }}>
              {todayTodos.length} task{todayTodos.length !== 1 ? 's' : ''} due today
            </p>
          </div>
        )}

        {/* Todo List */}
        {currentTodos.length === 0 ? (
          <div className="text-center" style={{ padding: '40px 20px' }}>
            <h3 style={{ color: '#6c757d', marginBottom: '16px' }}>
              {activeTab === 'today' ? 'No tasks due today' : 
               activeTab === 'upcoming' ? 'No upcoming tasks' : 
               'No completed tasks'}
            </h3>
            <p style={{ color: '#6c757d' }}>
              {activeTab === 'today' ? 'Great! You have no tasks due today. 🎉' : 
               activeTab === 'upcoming' ? 'All your tasks are either due today or completed!' : 
               'Complete some tasks to see them here.'}
            </p>
            {activeTab !== 'completed' && (
              <button
                className="btn btn-primary mt-3"
                onClick={() => setShowAddForm(true)}
              >
                Add New Task
              </button>
            )}
          </div>
        ) : (
          <div>
            {currentTodos.map(todo => (
              <TodoItem key={todo._id} todo={todo} />
            ))}
          </div>
        )}
      </div>

      {/* Add Todo Form Modal */}
      {showAddForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{ 
            maxWidth: '500px', 
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <TodoForm onClose={() => setShowAddForm(false)} />
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default TodoList;




