import React, { useState } from 'react';
import { summaryAPI } from '../services/api';

const SummaryModal = ({ isOpen, onClose, onSummaryGenerated }) => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [error, setError] = useState('');

  const generateSummary = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await summaryAPI.generateSummary();
      
      if (response.success) {
        setSummary(response.data.summary);
        setMotivationalMessage(response.data.motivationalMessage || '');
        
        if (response.data.isNew && onSummaryGenerated) {
          onSummaryGenerated(response.data.summary);
        }
      } else {
        setError(response.error || 'Failed to generate summary');
      }
    } catch (error) {
      setError('Failed to generate summary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!isOpen) return null;

  return (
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
        background: 'white',
        borderRadius: '16px',
        padding: '30px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: '600',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            🤖 AI Daily Summary
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#6c757d',
              padding: '4px'
            }}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        {!summary ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '16px'
            }}>
              🎯
            </div>
            <h3 style={{
              margin: '0 0 16px 0',
              color: '#333',
              fontSize: '20px'
            }}>
              Generate Your Daily Summary
            </h3>
            <p style={{
              color: '#6c757d',
              marginBottom: '24px',
              lineHeight: '1.5'
            }}>
              Get an AI-powered summary of your completed tasks today with motivational insights!
            </p>
            
            {error && (
              <div style={{
                background: '#f8d7da',
                color: '#721c24',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px',
                border: '1px solid #f5c6cb'
              }}>
                {error}
              </div>
            )}

            <button
              onClick={generateSummary}
              disabled={loading}
              className="btn btn-primary"
              style={{
                padding: '12px 32px',
                fontSize: '16px',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? (
                <>
                  <span style={{
                    display: 'inline-block',
                    width: '16px',
                    height: '16px',
                    border: '2px solid #f3f3f3',
                    borderTop: '2px solid #667eea',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginRight: '8px'
                  }}></span>
                  Generating Summary...
                </>
              ) : (
                'Generate Summary'
              )}
            </button>
          </div>
        ) : (
          <div>
            {/* Summary Header */}
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '24px'
            }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>
                📅 {formatDate(summary.date)}
              </h3>
              <p style={{ margin: 0, opacity: 0.9 }}>
                {summary.taskCount} task{summary.taskCount !== 1 ? 's' : ''} completed
              </p>
            </div>

            {/* AI Summary */}
            <div style={{
              background: '#f8f9fa',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '20px',
              border: '1px solid #e9ecef'
            }}>
              <h4 style={{
                margin: '0 0 12px 0',
                color: '#333',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                🤖 AI Summary
              </h4>
              <p style={{
                margin: 0,
                lineHeight: '1.6',
                color: '#555',
                fontSize: '15px'
              }}>
                {summary.aiSummary}
              </p>
              <button
                onClick={() => copyToClipboard(summary.aiSummary)}
                style={{
                  background: 'none',
                  border: '1px solid #dee2e6',
                  borderRadius: '6px',
                  padding: '6px 12px',
                  fontSize: '12px',
                  color: '#6c757d',
                  cursor: 'pointer',
                  marginTop: '12px'
                }}
              >
                📋 Copy Summary
              </button>
            </div>

            {/* Motivational Message */}
            {motivationalMessage && (
              <div style={{
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                color: 'white',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '20px'
              }}>
                <h4 style={{
                  margin: '0 0 8px 0',
                  fontSize: '14px',
                  opacity: 0.9
                }}>
                  💪 Motivational Message
                </h4>
                <p style={{ margin: 0, fontSize: '14px' }}>
                  {motivationalMessage}
                </p>
              </div>
            )}

            {/* Completed Tasks */}
            {summary.completedTasks && summary.completedTasks.length > 0 && (
              <div style={{
                background: '#e8f5e8',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '20px'
              }}>
                <h4 style={{
                  margin: '0 0 12px 0',
                  color: '#155724',
                  fontSize: '14px'
                }}>
                  ✅ Completed Tasks
                </h4>
                <ul style={{
                  margin: 0,
                  paddingLeft: '20px',
                  color: '#155724'
                }}>
                  {summary.completedTasks.map((task, index) => (
                    <li key={index} style={{ marginBottom: '4px', fontSize: '14px' }}>
                      {task.title}
                      {task.priority && (
                        <span style={{
                          background: task.priority === 'high' ? '#dc3545' : 
                                     task.priority === 'medium' ? '#ffc107' : '#28a745',
                          color: 'white',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontSize: '10px',
                          marginLeft: '8px'
                        }}>
                          {task.priority}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => copyToClipboard(`${summary.aiSummary}\n\n${motivationalMessage}`)}
                className="btn btn-secondary"
                style={{ padding: '8px 16px', fontSize: '14px' }}
              >
                📋 Copy All
              </button>
              <button
                onClick={onClose}
                className="btn btn-primary"
                style={{ padding: '8px 16px', fontSize: '14px' }}
              >
                Close
              </button>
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
    </div>
  );
};

export default SummaryModal;


