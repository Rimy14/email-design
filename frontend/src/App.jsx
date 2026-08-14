import React, { useState } from 'react';
import TemplateList from './TemplateList';
import EditorPage from './EditorPage';
import ApiKeyManager from './ApiKeyManager';
import { Mail, List, PlusCircle, Key } from 'lucide-react';

const App = () => {
  const [view, setView] = useState('list'); // 'list', 'editor', or 'api'
  const [activeTemplateId, setActiveTemplateId] = useState(null);

  const handleEditTemplate = (id) => {
    setActiveTemplateId(id);
    setView('editor');
  };

  const handleCreateNew = () => {
    setActiveTemplateId(null);
    setView('editor');
  };

  const handleBackToList = () => {
    setView('list');
    setActiveTemplateId(null);
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="brand-section" onClick={handleBackToList} style={{ cursor: 'pointer' }}>
          <div className="brand-logo">
            <Mail size={18} />
          </div>
        </div>
        
        <div className="nav-links">
          <button 
            className={`nav-button ${view === 'list' ? 'active' : ''}`}
            onClick={handleBackToList}
          >
            <List size={16} />
            Saved Templates
          </button>
          
          <button 
            className={`nav-button ${view === 'editor' && !activeTemplateId ? 'active' : ''}`}
            onClick={handleCreateNew}
          >
            <PlusCircle size={16} />
            New Email
          </button>

          <button 
            className={`nav-button ${view === 'api' ? 'active' : ''}`}
            onClick={() => setView('api')}
          >
            <Key size={16} />
            Developer API
          </button>
        </div>
      </nav>

      {/* Main Content Workspace */}
      <main className="main-content">
        {view === 'list' ? (
          <TemplateList 
            onEditTemplate={handleEditTemplate}
            onCreateNew={handleCreateNew}
          />
        ) : view === 'api' ? (
          <ApiKeyManager />
        ) : (
          /* 
            Using template ID as a React key forces a clean unmount and remount 
            of the visual editor canvas when changing template contexts, preventing iframe bugs.
          */
          <EditorPage 
            key={activeTemplateId || 'new'}
            templateId={activeTemplateId}
            onBackToList={handleBackToList}
          />
        )}
      </main>
    </div>
  );
};

export default App;
