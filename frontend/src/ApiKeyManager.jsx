import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Key, Plus, Trash2, Copy, Check, Terminal, ExternalLink, RefreshCw, AlertCircle, Eye, EyeOff } from 'lucide-react';

const ApiKeyManager = () => {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newKeyName, setNewKeyName] = useState('');
  const [generatedKey, setGeneratedKey] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [visibleKeys, setVisibleKeys] = useState({});
  const [error, setError] = useState(null);

  const toggleKeyVisibility = (id) => {
    setVisibleKeys(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Fetch generated keys from backend
  const fetchKeys = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/api/keys');
      setKeys(response.data);
    } catch (err) {
      console.error('Error fetching API keys:', err);
      setError('Could not load developer API keys. Please verify your backend server connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleGenerateKey = async (e) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    setSubmitting(true);
    setError(null);
    try {
      const response = await axios.post('/api/keys', { name: newKeyName });
      setGeneratedKey(response.data.apiKey);
      setShowKey(false);
      setNewKeyName('');
      // Refresh key lists
      fetchKeys();
    } catch (err) {
      console.error('Error generating API key:', err);
      setError(err.response?.data?.error || 'Failed to generate API Key. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevokeKey = async (id) => {
    if (!window.confirm('Are you sure you want to permanently revoke this API key? Any applications currently using this key will immediately lose access.')) {
      return;
    }

    try {
      await axios.delete(`/api/keys/${id}`);
      setKeys(keys.filter(k => k._id !== id));
    } catch (err) {
      console.error('Error revoking API key:', err);
      alert('Failed to revoke API Key. Please try again.');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Developer API</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Generate API keys to programmatically send visual templates from your own applications.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={fetchKeys} title="Refresh Keys">
          <RefreshCw size={16} className={loading ? 'spinner' : ''} />
        </button>
      </div>

      {error && (
        <div className="alert alert-error" style={{ display: 'flex', gap: '0.75rem' }}>
          <AlertCircle size={20} className="alert-icon" />
          <div>{error}</div>
        </div>
      )}

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        
        {/* API Key Generation Box */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Key size={18} style={{ color: 'var(--primary-color)' }} />
            Create new API Key
          </h2>
          
          <form onSubmit={handleGenerateKey} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '250px' }}>
              <label className="form-label">Key Name / Description</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Next.js ERP System"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                disabled={submitting}
                required
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting || !newKeyName.trim()}>
              <Plus size={16} />
              {submitting ? 'Generating...' : 'Generate API Key'}
            </button>
          </form>

          {/* Single Reveal Modal for Generated API Key */}
          {generatedKey && (
            <div style={{ 
              marginTop: '1.5rem', 
              padding: '1.25rem', 
              background: 'rgba(79, 70, 229, 0.05)', 
              borderRadius: '0.5rem', 
              border: '1px solid rgba(79, 70, 229, 0.2)' 
            }}>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                ⚠️ Copy Your API Key
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                For security reasons, this key will only be shown to you **once**. Be sure to store it somewhere safe!
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <code style={{ 
                  flex: 1,
                  padding: '0.625rem 1rem', 
                  background: '#ffffff', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '0.375rem',
                  fontSize: '0.9rem',
                  color: 'var(--text-primary)',
                  fontFamily: 'monospace',
                  overflowX: 'auto',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>{showKey ? generatedKey : '••••••••••••••••••••••••••••••••••••••••••••••••'}</span>
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      marginLeft: '1rem',
                      padding: '0.2rem'
                    }}
                    title={showKey ? "Hide API Key" : "Show API Key"}
                  >
                    {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </code>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => copyToClipboard(generatedKey)}
                  style={{ minWidth: '90px' }}
                >
                  {copied ? <Check size={14} style={{ color: 'var(--success-color)' }} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button className="btn btn-secondary" onClick={() => setGeneratedKey(null)} style={{ fontSize: '0.8rem' }}>
                  Dismiss
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Existing Keys Table */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Active Keys</h2>
          
          {loading ? (
            <div className="loading-container" style={{ padding: '2rem' }}>
              <div className="spinner"></div>
            </div>
          ) : keys.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
              No API keys generated yet. Use the form above to create your first key.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Name</th>
                    <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>API Token</th>
                    <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Created At</th>
                    <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Last Used</th>
                    <th style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)', fontWeight: 600, textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {keys.map((k) => (
                    <tr key={k._id} style={{ borderBottom: '1px solid rgba(0,0,0,0.02)' }}>
                      <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>{k.name}</td>
                      <td style={{ padding: '1rem 0.5rem', fontFamily: 'monospace', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <code>{visibleKeys[k._id] ? (k.rawKey || k.apiKey) : (k.keyPreview || 'codos_••••••••••••••••')}</code>
                          <button
                            type="button"
                            onClick={() => toggleKeyVisibility(k._id)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              color: 'var(--text-muted)',
                              display: 'flex',
                              alignItems: 'center',
                              padding: '0.2rem'
                            }}
                            title={visibleKeys[k._id] ? "Hide API Key" : "Show API Key"}
                          >
                            {visibleKeys[k._id] ? <EyeOff size={13} /> : <Eye size={13} />}
                          </button>
                        </div>
                      </td>
                      <td style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)' }}>{formatDate(k.createdAt)}</td>
                      <td style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)' }}>
                        {k.lastUsedAt ? formatDate(k.lastUsedAt) : 'Never'}
                      </td>
                      <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                        <button 
                          className="btn btn-danger" 
                          onClick={() => handleRevokeKey(k._id)}
                          style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                        >
                          <Trash2 size={13} />
                          Revoke
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* API Usage Examples documentation */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Terminal size={18} style={{ color: 'var(--primary-color)' }} />
            API Quickstart Guide
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Send a `POST` request to `/api/public/send` to deliver visual email templates programmatically.
          </p>

          <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Request Headers</h3>
          <pre style={{ 
            background: 'var(--bg-app)', 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            border: '1px solid var(--border-color)',
            fontFamily: 'monospace',
            fontSize: '0.825rem',
            overflowX: 'auto',
            marginBottom: '1.5rem',
            color: 'var(--text-primary)'
          }}>
{`Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`}
          </pre>

          <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>cURL Example (Recommended - Dynamic by Name)</h3>
          <pre style={{ 
            background: 'var(--bg-app)', 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            border: '1px solid var(--border-color)',
            fontFamily: 'monospace',
            fontSize: '0.825rem',
            overflowX: 'auto',
            marginBottom: '1.5rem',
            color: 'var(--text-primary)'
          }}>
{`curl -X POST http://localhost:5000/api/public/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "templateName": "Weekly Update",
    "to": "customer@domain.com",
    "subject": "Thank You for Your Order!",
    "variables": {
      "customer_name": "Rimaz Nowfel",
      "discount_percentage": "15%"
    }
  }'`}
          </pre>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '-0.5rem', marginBottom: '1.5rem' }}>
            💡 *Note: You can also pass `"templateId": "DATABASE_TEMPLATE_ID"` instead of `"templateName"` if you prefer referencing database records strictly.*
          </p>
        </div>

      </div>
    </div>
  );
};

export default ApiKeyManager;
