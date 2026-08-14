import React, { useRef, useState, useEffect } from 'react';
import EmailEditor from 'react-email-editor';
import axios from 'axios';
import { ArrowLeft, Save, Send, AlertCircle, CheckCircle, Info, FileText, ShoppingBag, SendHorizontal, Sparkles, Percent, Smartphone, GlassWater, Calendar, Receipt, Star, UserPlus, ShoppingCart, Flame, BookOpen, Search } from 'lucide-react';
import { 
  announcementTemplate, 
  eCommerceShowcaseTemplate, 
  summerJuiceTemplate, 
  webinarifyTemplate, 
  fashionSaleTemplate, 
  appPromoTemplate, 
  skincareBrandTemplate,
  orderConfirmationTemplate,
  feedbackSurveyTemplate,
  welcomeOnboardingTemplate,
  abandonedCartTemplate,
  blackFridayTemplate,
  blogDigestTemplate
} from './prebuiltTemplates';

const templatesCatalog = [
  { id: 'blank', name: 'Blank Canvas', category: 'Blank', desc: 'Start from scratch with a completely empty editor.', layout: null, isBlank: true },
  { id: 'weekly', name: 'Weekly Update', category: 'Newsletter', desc: 'A clean newsletter layout with logo, title, and a CTA button.', layout: announcementTemplate, iconType: 'weekly', gradient: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)' },
  { id: 'ecom', name: 'eCommerce Promo', category: 'eCommerce', desc: 'A product showcase featuring a MacBook Pro, specs, and pricing.', layout: eCommerceShowcaseTemplate, iconType: 'ecom', gradient: 'linear-gradient(135deg, #db2777 0%, #ec4899 100%)' },
  { id: 'joosy', name: 'Joosy Campaign', category: 'Promo', desc: 'A bright beverage promotion featuring orange juice cans.', layout: summerJuiceTemplate, iconType: 'joosy', gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)' },
  { id: 'webinar', name: 'Webinar Invite', category: 'Event', desc: 'An event invitation featuring speaker bios and schedule.', layout: webinarifyTemplate, iconType: 'webinar', gradient: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)' },
  { id: 'fashion', name: 'Fashion Flash Sale', category: 'Promo', desc: 'A bold retail style layout with promo code and outfits.', layout: fashionSaleTemplate, iconType: 'fashion', gradient: 'linear-gradient(135deg, #be185d 0%, #d946ef 100%)' },
  { id: 'app', name: 'App Announcement', category: 'Newsletter', desc: 'A modern app release layout showing features and badges.', layout: appPromoTemplate, iconType: 'app', gradient: 'linear-gradient(135deg, #4338ca 0%, #4f46e5 100%)' },
  { id: 'skin', name: 'Luxury Skincare', category: 'Promo', desc: 'A premium, minimalist design perfect for cosmetic brands.', layout: skincareBrandTemplate, iconType: 'skin', gradient: 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)' },
  { id: 'receipt', name: 'Order Confirmation', category: 'Transactional', desc: 'Clean purchase receipt invoice showing item totals and tax info.', layout: orderConfirmationTemplate, iconType: 'receipt', gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' },
  { id: 'survey', name: 'Feedback Survey', category: 'Transactional', desc: 'Interactive style review email with star ratings and comments prompt.', layout: feedbackSurveyTemplate, iconType: 'survey', gradient: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)' },
  { id: 'welcome', name: 'Welcome Checklist', category: 'Transactional', desc: 'Step-by-step onboarding guide checklist for welcoming new signups.', layout: welcomeOnboardingTemplate, iconType: 'welcome', gradient: 'linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)' },
  { id: 'cart', name: 'Abandoned Cart', category: 'eCommerce', desc: 'Friendly cart recovery layout reminding customers of products left.', layout: abandonedCartTemplate, iconType: 'cart', gradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)' },
  { id: 'bf', name: 'Black Friday Sale', category: 'Promo', desc: 'High-contrast dark layout template for major holiday store events.', layout: blackFridayTemplate, iconType: 'bf', gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' },
  { id: 'blog', name: 'Blog Digest', category: 'Newsletter', desc: 'Multi-column featured articles update newsletter template.', layout: blogDigestTemplate, iconType: 'blog', gradient: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)' }
];

const renderCardVisual = (template) => {
  let Icon = FileText;
  if (template.iconType === 'weekly') Icon = SendHorizontal;
  else if (template.iconType === 'ecom') Icon = ShoppingBag;
  else if (template.iconType === 'joosy') Icon = GlassWater;
  else if (template.iconType === 'webinar') Icon = Calendar;
  else if (template.iconType === 'fashion') Icon = Percent;
  else if (template.iconType === 'app') Icon = Smartphone;
  else if (template.iconType === 'skin') Icon = Sparkles;
  else if (template.iconType === 'receipt') Icon = Receipt;
  else if (template.iconType === 'survey') Icon = Star;
  else if (template.iconType === 'welcome') Icon = UserPlus;
  else if (template.iconType === 'cart') Icon = ShoppingCart;
  else if (template.iconType === 'bf') Icon = Flame;
  else if (template.iconType === 'blog') Icon = BookOpen;

  const isBlank = template.isBlank;
  const gradient = isBlank ? 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)' : template.gradient;
  const iconColor = isBlank ? '#64748b' : (template.iconType === 'bf' ? '#facc15' : '#ffffff');

  return (
    <div style={{ 
      width: '100%', 
      height: '130px', 
      borderRadius: '0.5rem', 
      marginBottom: '1rem', 
      border: '1px solid rgba(0, 0, 0, 0.04)', 
      background: gradient, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      boxShadow: 'inset 0 -10px 20px rgba(0, 0, 0, 0.03)'
    }}>
      <div style={{
        background: isBlank ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.18)',
        backdropFilter: 'blur(4px)',
        padding: '0.75rem',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)'
      }}>
        <Icon size={28} style={{ color: iconColor }} />
      </div>
    </div>
  );
};

const EditorPage = ({ templateId, onBackToList }) => {
  const emailEditorRef = useRef(null);
  const [editorReady, setEditorReady] = useState(false);
  const [currentTemplateId, setCurrentTemplateId] = useState(templateId);
  
  // Starting Layout Selector (Only for new templates)
  const [hasSelectedStarter, setHasSelectedStarter] = useState(!!templateId);
  const [selectedStarterJson, setSelectedStarterJson] = useState(null);
  
  // Search and Category states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Form States
  const [templateName, setTemplateName] = useState('Untitled Template');
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  
  // Status States
  const [loading, setLoading] = useState(!!templateId);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);
  const [alertMessage, setAlertMessage] = useState(null);

  // Load existing template data if templateId is provided
  useEffect(() => {
    if (!currentTemplateId) return;

    const fetchTemplateDetails = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/templates/${currentTemplateId}`);
        const { name, designJson } = response.data;
        setTemplateName(name);
        
        if (editorReady && emailEditorRef.current) {
          emailEditorRef.current.editor.loadDesign(designJson);
        }
      } catch (err) {
        console.error('Error fetching template details:', err);
        showAlert('error', 'Could not load template details. Please verify your backend server connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchTemplateDetails();
  }, [currentTemplateId]);

  // Called when the Unlayer editor is fully initialized
  const onReady = () => {
    setEditorReady(true);
    
    // Case A: Editing an existing saved template
    if (currentTemplateId) {
      axios.get(`/api/templates/${currentTemplateId}`)
        .then((response) => {
          emailEditorRef.current?.editor?.loadDesign(response.data.designJson);
        })
        .catch((err) => {
          console.error('Error loading design in onReady:', err);
        });
    } 
    // Case B: Starting a new template with a pre-selected starter layout
    else if (selectedStarterJson) {
      emailEditorRef.current?.editor?.loadDesign(selectedStarterJson);
    }
  };

  const showAlert = (type, text) => {
    setAlertMessage({ type, text });
    setTimeout(() => {
      setAlertMessage((current) => (current && current.text === text ? null : current));
    }, 10000);
  };

  const selectStarterLayout = (json, name) => {
    setSelectedStarterJson(json);
    setTemplateName(name);
    setHasSelectedStarter(true);
  };

  const handleSave = () => {
    if (!templateName.trim()) {
      showAlert('error', 'Please enter a template name.');
      return;
    }

    if (!editorReady || !emailEditorRef.current) {
      showAlert('error', 'Email editor is not fully loaded. Please wait a moment.');
      return;
    }

    setSaving(true);
    setAlertMessage(null);

    emailEditorRef.current.editor.exportHtml(async (data) => {
      const { design, html } = data;

      try {
        if (currentTemplateId) {
          const response = await axios.put(`/api/templates/${currentTemplateId}`, {
            name: templateName,
            designJson: design,
            htmlOutput: html
          });
          showAlert('success', `Template "${response.data.name}" updated successfully!`);
        } else {
          const response = await axios.post('/api/templates', {
            name: templateName,
            designJson: design,
            htmlOutput: html
          });
          setCurrentTemplateId(response.data._id);
          showAlert('success', `Template "${response.data.name}" saved successfully!`);
        }
      } catch (err) {
        console.error('Error saving template:', err);
        showAlert('error', 'Failed to save template. Please try again.');
      } finally {
        setSaving(false);
      }
    });
  };

  const handleSend = () => {
    if (!recipient.trim()) {
      showAlert('error', 'Please enter a recipient email address.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recipient)) {
      showAlert('error', 'Please enter a valid email address.');
      return;
    }

    if (!subject.trim()) {
      showAlert('error', 'Please enter an email subject.');
      return;
    }

    if (!editorReady || !emailEditorRef.current) {
      showAlert('error', 'Email editor is not fully loaded. Please wait a moment.');
      return;
    }

    setSending(true);
    setAlertMessage(null);

    emailEditorRef.current.editor.exportHtml(async (data) => {
      const { html } = data;

      try {
        const response = await axios.post('/api/send', {
          to: recipient,
          subject: subject,
          html: html
        });
        
        if (response.data.mock) {
          showAlert('success', response.data.message);
        } else {
          showAlert('success', 'Email sent successfully via Resend!');
        }
      } catch (err) {
        console.error('Error sending email:', err);
        const backendError = err.response?.data?.error || 'Failed to send email. Check your server logs.';
        showAlert('error', `Send error: ${backendError}`);
      } finally {
        setSending(false);
      }
    });
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <button 
          className="btn btn-secondary" 
          onClick={() => {
            // If editing a new template and already in editor, go back to template selector
            if (!currentTemplateId && hasSelectedStarter) {
              setHasSelectedStarter(false);
            } else {
              onBackToList();
            }
          }} 
          title="Back"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <div>
          <h1 className="page-title">{currentTemplateId ? 'Edit Email Design' : 'Create New Email'}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {currentTemplateId ? `Template ID: ${currentTemplateId}` : 'Design templates visually using modular layouts'}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-container glass-card">
          <div className="spinner" style={{ width: '2.5rem', height: '2.5rem' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading design from database...</p>
        </div>
      ) : !hasSelectedStarter ? (
        /* Starter Template Grid Overlay */
        <div className="glass-card" style={{ padding: '2.5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', textAlign: 'center', fontWeight: 800 }}>Choose a Starting Template</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
            Select from 14 premade layouts or search/filter by category to kickstart your email design
          </p>

          {/* Search and Filters Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {['All', 'Newsletter', 'eCommerce', 'Promo', 'Transactional', 'Event', 'Blank'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.5rem 1.15rem',
                    borderRadius: '9999px',
                    fontSize: '0.825rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    border: selectedCategory === cat ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                    background: selectedCategory === cat ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.6)',
                    color: selectedCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                    boxShadow: selectedCategory === cat ? '0 4px 10px rgba(79, 70, 229, 0.15)' : 'none'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
              <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 1rem 0.55rem 2.5rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  outline: 'none',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.2s'
                }}
              />
            </div>
          </div>
          
          {/* Templates Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem' }}>
            {templatesCatalog
              .filter((tpl) => {
                const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                     tpl.desc.toLowerCase().includes(searchQuery.toLowerCase());
                const matchesCat = selectedCategory === 'All' || tpl.category === selectedCategory;
                return matchesSearch && matchesCat;
              })
              .map((template) => (
                <div 
                  key={template.id}
                  className="template-card" 
                  onClick={() => selectStarterLayout(template.layout, template.name)}
                  style={{ 
                    cursor: 'pointer', 
                    height: '270px', 
                    padding: '1.25rem', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'flex-start',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '0.75rem',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {renderCardVisual(template)}
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '0.35rem', fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center' }}>
                    {template.name}
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center', lineHeight: '1.4' }}>
                    {template.desc}
                  </p>
                </div>
              ))}
          </div>

          {templatesCatalog.filter((tpl) => {
            const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 tpl.desc.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCat = selectedCategory === 'All' || tpl.category === selectedCategory;
            return matchesSearch && matchesCat;
          }).length === 0 && (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No templates found matching your search. Try adjusting your query or category filters.
            </div>
          )}
        </div>
      ) : (
        /* Visual Editor UI */
        <div className="editor-layout">
          {/* Settings Sidebar */}
          <div className="settings-sidebar glass-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              Configurations
            </h3>

            {/* Status Alerts */}
            {alertMessage && (
              <div className={`alert alert-${alertMessage.type}`} style={{ padding: '0.75rem 1rem', fontSize: '0.85rem' }}>
                {alertMessage.type === 'success' ? (
                  <CheckCircle size={16} className="alert-icon" />
                ) : (
                  <AlertCircle size={16} className="alert-icon" />
                )}
                <div>{alertMessage.text}</div>
              </div>
            )}

            {/* Template Details Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Template Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. August Promotion"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                />
              </div>
              
              <button 
                className="btn btn-primary" 
                onClick={handleSave} 
                disabled={saving || !editorReady}
                style={{ width: '100%' }}
              >
                {saving ? (
                  <div className="spinner" style={{ width: '1rem', height: '1rem' }}></div>
                ) : (
                  <Save size={16} />
                )}
                {currentTemplateId ? 'Update Design' : 'Save Design'}
              </button>
            </div>

            {/* Email Dispatch Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 600 }}>Test Delivery</h4>
              
              <div className="form-group">
                <label className="form-label">Recipient Email</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="e.g. manager@domain.com"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Subject</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Special Offer Inside!"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <button 
                className="btn btn-secondary" 
                onClick={handleSend} 
                disabled={sending || !editorReady}
                style={{ width: '100%', background: 'linear-gradient(to right, rgba(99, 102, 241, 0.05), rgba(236, 72, 153, 0.05))', border: '1px solid var(--border-color)' }}
              >
                {sending ? (
                  <div className="spinner" style={{ width: '1rem', height: '1rem' }}></div>
                ) : (
                  <Send size={16} style={{ color: 'var(--primary-color)' }} />
                )}
                Send Test Email
              </button>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.02)', borderRadius: '0.375rem', border: '1px solid var(--border-color)' }}>
                <Info size={14} style={{ color: 'var(--text-secondary)', flexShrink: 0, marginTop: '0.1rem' }} />
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  If the Resend API Key is not configured in backend logs, this will mock deliver and output the email's raw HTML structure to the server terminal.
                </p>
              </div>
            </div>
          </div>

          {/* Unlayer Editor Canvas */}
          <div className="editor-canvas-container">
            <div className="editor-canvas-header">
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: editorReady ? 'var(--success-color)' : 'orange' }}></span>
                {editorReady ? 'Canvas Ready (Unlayer Editor)' : 'Initializing visual designer...'}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Drag elements from the right panel to build your email
              </span>
            </div>
            
            <EmailEditor
              ref={emailEditorRef}
              onReady={onReady}
              minHeight="100%"
              style={{ display: 'flex', flex: 1, minHeight: '650px' }}
              options={{
                projectId: import.meta.env.VITE_UNLAYER_PROJECT_ID ? Number(import.meta.env.VITE_UNLAYER_PROJECT_ID) : undefined,
                appearance: {
                  theme: 'modern_light'
                },
                locale: 'en-US',
                features: {
                  stockImages: true
                },
                tabs: {
                  templates: {
                    enabled: true
                  }
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorPage;
