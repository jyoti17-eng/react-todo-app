import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import TodoList from './TodoList';
import SummaryModal from './SummaryModal';
import SummaryHistory from './SummaryHistory';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showSummaryHistory, setShowSummaryHistory] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const handleSummaryGenerated = (summary) => {
    // You could add a toast notification here
    console.log('Summary generated:', summary);
  };

  return (
    <div>
      {/* Header */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h1>Welcome back, {user?.name}!</h1>
            <p style={{ color: '#6c757d', margin: 0 }}>
              Manage your tasks and stay productive
            </p>
          </div>
          <div className="d-flex gap-2">
            <div style={{ 
              textAlign: 'right',
              marginRight: '20px'
            }}>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>
                {user?.email}
              </div>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => setShowSummaryModal(true)}
              style={{ 
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                border: 'none'
              }}
            >
              🤖 AI Summary
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setShowSummaryHistory(true)}
            >
              📚 History
            </button>
            <button
              className="btn btn-secondary"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Todo List */}
      <TodoList />

      {/* AI Summary Modal */}
      <SummaryModal
        isOpen={showSummaryModal}
        onClose={() => setShowSummaryModal(false)}
        onSummaryGenerated={handleSummaryGenerated}
      />

      {/* Summary History Modal */}
      <SummaryHistory
        isOpen={showSummaryHistory}
        onClose={() => setShowSummaryHistory(false)}
      />
    </div>
  );
};

export default Dashboard;




