import React, { useState, useEffect } from 'react';
import { summaryAPI } from '../services/api';

const SummaryHistory = ({ isOpen, onClose }) => {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadSummaries();
    }
  }, [isOpen, currentPage]);

  const loadSummaries = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await summaryAPI.getSummaries(currentPage, 10);
      
      if (response.success) {
        setSummaries(response.data.summaries);
        setTotalPages(response.data.pagination.pages);
      } else {
        setError(response.error || 'Failed to load summaries');
      }
    } catch (error) {
      setError('Failed to load summaries. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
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
        maxWidth: '800px',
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
            📚 Summary History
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
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{
              display: 'inline-block',
              width: '32px',
              height: '32px',
              border: '3px solid #f3f3f3',
              borderTop: '3px solid #667eea',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ marginTop: '16px', color: '#6c757d' }}>Loading summaries...</p>
          </div>
        ) : error ? (
          <div style={{
            background: '#f8d7da',
            color: '#721c24',
            padding: '16px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        ) : summaries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
            <h3 style={{ margin: '0 0 16px 0', color: '#333' }}>No Summaries Yet</h3>
            <p style={{ color: '#6c757d', marginBottom: '24px' }}>
              Generate your first AI summary to see it here!
            </p>
            <button
              onClick={onClose}
              className="btn btn-primary"
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            {/* Summaries List */}
            <div style={{ marginBottom: '24px' }}>
              {summaries.map((summary, index) => (
                <div
                  key={summary._id}
                  style={{
                    border: '1px solid #e9ecef',
                    borderRadius: '12px',
                    padding: '20px',
                    marginBottom: '16px',
                    background: '#f8f9fa'
                  }}
                >
                  {/* Summary Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}>
                    <div>
                      <h4 style={{
                        margin: '0 0 4px 0',
                        color: '#333',
                        fontSize: '16px'
                      }}>
                        📅 {formatDate(summary.date)}
                      </h4>
                      <p style={{
                        margin: 0,
                        color: '#6c757d',
                        fontSize: '14px'
                      }}>
                        {summary.taskCount} task{summary.taskCount !== 1 ? 's' : ''} completed
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(summary.aiSummary)}
                      style={{
                        background: 'none',
                        border: '1px solid #dee2e6',
                        borderRadius: '6px',
                        padding: '6px 12px',
                        fontSize: '12px',
                        color: '#6c757d',
                        cursor: 'pointer'
                      }}
                    >
                      📋 Copy
                    </button>
                  </div>

                  {/* AI Summary */}
                  <div style={{
                    background: 'white',
                    padding: '16px',
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                  }}>
                    <p style={{
                      margin: 0,
                      lineHeight: '1.5',
                      color: '#555',
                      fontSize: '14px'
                    }}>
                      {summary.aiSummary}
                    </p>
                  </div>

                  {/* Completed Tasks Preview */}
                  {summary.completedTasks && summary.completedTasks.length > 0 && (
                    <div style={{
                      marginTop: '12px',
                      padding: '12px',
                      background: '#e8f5e8',
                      borderRadius: '8px'
                    }}>
                      <p style={{
                        margin: '0 0 8px 0',
                        color: '#155724',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        ✅ Completed Tasks:
                      </p>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '6px'
                      }}>
                        {summary.completedTasks.slice(0, 3).map((task, taskIndex) => (
                          <span
                            key={taskIndex}
                            style={{
                              background: '#28a745',
                              color: 'white',
                              padding: '2px 8px',
                              borderRadius: '12px',
                              fontSize: '11px'
                            }}
                          >
                            {task.title}
                          </span>
                        ))}
                        {summary.completedTasks.length > 3 && (
                          <span style={{
                            background: '#6c757d',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '11px'
                          }}>
                            +{summary.completedTasks.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '12px',
                marginTop: '24px'
              }}>
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="btn btn-secondary"
                  style={{
                    padding: '8px 16px',
                    fontSize: '14px',
                    opacity: currentPage === 1 ? 0.5 : 1
                  }}
                >
                  Previous
                </button>
                <span style={{
                  color: '#6c757d',
                  fontSize: '14px'
                }}>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="btn btn-secondary"
                  style={{
                    padding: '8px 16px',
                    fontSize: '14px',
                    opacity: currentPage === totalPages ? 0.5 : 1
                  }}
                >
                  Next
                </button>
              </div>
            )}

            {/* Close Button */}
            <div style={{
              textAlign: 'center',
              marginTop: '24px'
            }}>
              <button
                onClick={onClose}
                className="btn btn-primary"
                style={{ padding: '12px 24px' }}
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

export default SummaryHistory;


