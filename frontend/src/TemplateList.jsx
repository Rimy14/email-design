import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit3, Calendar, Mail, AlertCircle, RefreshCw } from 'lucide-react';

const TemplateList = ({ onEditTemplate, onCreateNew }) => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchTemplates = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/api/templates');
      setTemplates(response.data);
    } catch (err) {
      console.error('Error fetching templates:', err);
      setError('Could not load email templates. Please check that the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation(); // Prevent card click
    if (!window.confirm('Are you sure you want to permanently delete this email template?')) {
      return;
    }
    
    setDeleteId(id);
    try {
      await axios.delete(`/api/templates/${id}`);
      setTemplates(templates.filter((temp) => temp._id !== id));
    } catch (err) {
      console.error('Error deleting template:', err);
      alert('Failed to delete the template. Please try again.');
    } finally {
      setDeleteId(null);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Saved Email Templates</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage, edit, and send your visual templates
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={fetchTemplates} title="Refresh Templates">
            <RefreshCw size={16} className={loading ? 'spinner' : ''} />
          </button>
          <button className="btn btn-primary" onClick={onCreateNew}>
            <Plus size={16} />
            Create Template
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} className="alert-icon" />
          <div>{error}</div>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner" style={{ width: '2.5rem', height: '2.5rem' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading templates from database...</p>
        </div>
      ) : templates.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Mail size={48} />
          </div>
          <h3 className="empty-state-title">No Templates Saved Yet</h3>
          <p className="empty-state-desc">
            Get started by creating a new email template in our visual drag-and-drop designer.
          </p>
          <button className="btn btn-primary" onClick={onCreateNew}>
            <Plus size={16} />
            Design Your First Email
          </button>
        </div>
      ) : (
        <div className="templates-grid">
          {templates.map((template) => (
            <div 
              key={template._id} 
              className="template-card"
              onClick={() => onEditTemplate(template._id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="template-card-header">
                <h3 className="template-card-title">{template.name}</h3>
                <div className="template-card-date">
                  <Calendar size={13} />
                  <span>Updated: {formatDate(template.updatedAt || template.createdAt)}</span>
                </div>
              </div>
              <div className="template-card-actions">
                <button 
                  className="btn btn-secondary" 
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditTemplate(template._id);
                  }}
                  style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                >
                  <Edit3 size={14} />
                  Edit
                </button>
                <button 
                  className="btn btn-danger" 
                  onClick={(e) => handleDelete(template._id, e)}
                  disabled={deleteId === template._id}
                  style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                >
                  {deleteId === template._id ? (
                    <div className="spinner" style={{ width: '0.8rem', height: '0.8rem' }}></div>
                  ) : (
                    <Trash2 size={14} />
                  )}
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateList;
