import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import AnimatedGradientText from '../components/magicui/AnimatedGradientText';
import './AgentLibrary.css';

const initialWorkflows = [
  {
    id: 1,
    title: "LinkedIn Auto Apply Bot",
    description: "Automatically apply to jobs matching your criteria on LinkedIn. Includes resume parsing, cover letter generation, and application tracking.",
    category: "Job Search",
    icon: "💼",
    downloads: 2847,
    rating: 4.9,
    fileSize: "45 KB",
    author: "@rahuldevops",
    videoUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-1/download",
    tags: ['automation', 'linkedin', 'job-search', 'ai-powered'],
    lastUpdated: "2024-11-10"
  },
  {
    id: 2,
    title: "Email Campaign Automation",
    description: "Send personalized email campaigns with A/B testing, scheduling, and analytics. Integrates with Gmail, Outlook, and Mailchimp.",
    category: "Marketing",
    icon: "📧",
    downloads: 1923,
    rating: 4.8,
    fileSize: "38 KB",
    author: "@priyatech",
    videoUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    imageUrl: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-2/download",
    tags: ['email', 'marketing', 'automation', 'analytics'],
    lastUpdated: "2024-11-08"
  },
  {
    id: 3,
    title: "Social Media Content Scheduler",
    description: "Schedule posts across Twitter, LinkedIn, Instagram, and Facebook. Auto-optimize posting times and track engagement metrics.",
    category: "Social Media",
    icon: "📱",
    downloads: 1654,
    rating: 4.7,
    fileSize: "52 KB",
    author: "@socialai",
    videoUrl: "",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-3/download",
    tags: ['social-media', 'scheduling', 'content', 'analytics'],
    lastUpdated: "2024-11-12"
  },
  {
    id: 4,
    title: "Customer Support Chatbot",
    description: "AI-powered chatbot that handles FAQs, ticket creation, and escalation. Integrates with Zendesk, Intercom, and Slack.",
    category: "Customer Service",
    icon: "🤖",
    downloads: 1432,
    rating: 4.6,
    fileSize: "67 KB",
    author: "@aihelper",
    videoUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-4/download",
    tags: ['chatbot', 'customer-service', 'ai', 'automation'],
    lastUpdated: "2024-11-05"
  },
  {
    id: 5,
    title: "Data Scraper & Analyzer",
    description: "Scrape data from websites, clean and analyze it, then export to Google Sheets or CSV. Includes scheduling and monitoring.",
    category: "Analytics",
    icon: "📊",
    downloads: 1287,
    rating: 4.8,
    fileSize: "41 KB",
    author: "@datawhiz",
    videoUrl: "",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-5/download",
    tags: ['data', 'scraping', 'analytics', 'automation'],
    lastUpdated: "2024-11-09"
  },
  {
    id: 6,
    title: "Invoice Generator & Sender",
    description: "Automatically generate professional invoices, send to clients, track payments, and send reminders. Integrates with PayPal and Stripe.",
    category: "Finance",
    icon: "💰",
    downloads: 1156,
    rating: 4.9,
    fileSize: "33 KB",
    author: "@financeflow",
    videoUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-6/download",
    tags: ['invoice', 'finance', 'automation', 'payments'],
    lastUpdated: "2024-11-11"
  },
  {
    id: 7,
    title: "Meeting Notes & Summary Bot",
    description: "Join Zoom/Google Meet calls, transcribe conversations, generate summaries, and extract action items automatically.",
    category: "Productivity",
    icon: "📝",
    downloads: 1045,
    rating: 4.7,
    fileSize: "58 KB",
    author: "@prodmaster",
    videoUrl: "",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-7/download",
    tags: ['meetings', 'transcription', 'productivity', 'ai'],
    lastUpdated: "2024-11-07"
  },
  {
    id: 8,
    title: "SEO Content Optimizer",
    description: "Analyze content for SEO, suggest improvements, track keyword rankings, and generate meta descriptions. Integrates with WordPress.",
    category: "Marketing",
    icon: "🔍",
    downloads: 934,
    rating: 4.5,
    fileSize: "44 KB",
    author: "@seoguru",
    videoUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    imageUrl: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=500&h=300&fit=crop",
    downloadUrl: "https://drive.google.com/file/d/example-workflow-8/download",
    tags: ['seo', 'content', 'marketing', 'optimization'],
    lastUpdated: "2024-11-06"
  }
];

const AgentLibrary = () => {
  const [workflows, setWorkflows] = useState(initialWorkflows);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingWorkflow, setEditingWorkflow] = useState(null);
  const [adminMode, setAdminMode] = useState(false);

  // Expose admin toggle to console
  useEffect(() => {
    const enableAdmin = () => {
      setAdminMode(true);
      console.log('🔓 Library Admin mode enabled - Edit/Delete buttons now visible');
    };
    
    const disableAdmin = () => {
      setAdminMode(false);
      console.log('🔒 Library Admin mode disabled');
    };
    
    const checkAdmin = () => {
      console.log('Current admin mode state:', adminMode);
      return adminMode;
    };

    window.enableLibraryAdminMode = enableAdmin;
    window.disableLibraryAdminMode = disableAdmin;
    window.checkLibraryAdminMode = checkAdmin;

    console.log('👉 Type enableLibraryAdminMode() in console to enable admin features');

    // Cleanup
    return () => {
      delete window.enableLibraryAdminMode;
      delete window.disableLibraryAdminMode;
      delete window.checkLibraryAdminMode;
    };
  }, [adminMode]);

  const categories = ['all', 'Job Search', 'Marketing', 'Social Media', 'Customer Service', 'Analytics', 'Finance', 'Productivity'];

  const handleDownload = (workflow) => {
    setWorkflows(prevWorkflows =>
      prevWorkflows.map(w =>
        w.id === workflow.id
          ? { ...w, downloads: w.downloads + 1 }
          : w
      )
    );
    
    if (workflow.downloadUrl) {
      // Open download URL in new tab
      window.open(workflow.downloadUrl, '_blank');
      console.log('Downloading workflow:', workflow.title, workflow.downloadUrl);
    } else {
      toast.info('📥 Workflow downloaded! Check your downloads folder for the n8n JSON file.');
      console.log('Downloaded workflow ID:', workflow.id);
    }
  };

  const handleAddWorkflow = (workflowData, isEdit = false) => {
    if (isEdit) {
      setWorkflows(prevWorkflows => prevWorkflows.map(workflow =>
        workflow.id === workflowData.id ? workflowData : workflow
      ));
      toast.success('✅ Workflow updated successfully!');
    } else {
      setWorkflows(prevWorkflows => [workflowData, ...prevWorkflows]);
      toast.success('✅ Your workflow has been added to the library!');
    }
  };

  const handleEditWorkflow = (workflowId) => {
    const workflow = workflows.find(w => w.id === workflowId);
    if (workflow) {
      setEditingWorkflow(workflow);
      setShowAddForm(true);
      console.log('Editing workflow:', workflow);
    }
  };

  const handleDeleteWorkflow = (workflowId) => {
    if (window.confirm('Are you sure you want to delete this workflow?')) {
      setWorkflows(prevWorkflows => prevWorkflows.filter(workflow => workflow.id !== workflowId));
      console.log('Workflow deleted:', workflowId);
      toast.success('🗑️ Workflow deleted successfully!');
    }
  };

  // Filter and sort workflows
  let filteredWorkflows = workflows.filter(workflow => {
    const matchesCategory = filterCategory === 'all' || workflow.category === filterCategory;
    const matchesSearch = searchQuery === '' ||
      workflow.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workflow.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workflow.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Sort workflows
  filteredWorkflows = [...filteredWorkflows].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.downloads - a.downloads;
      case 'rating':
        return b.rating - a.rating;
      case 'recent':
        return new Date(b.lastUpdated) - new Date(a.lastUpdated);
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return (
    <div className="library-page">
      {/* Hero Section */}
      <div className="library-hero">
        <div className="hero-badge-library">
          <AnimatedGradientText>
            📚 Free n8n Workflow Library
          </AnimatedGradientText>
        </div>
        <h1 className="library-title">Agent Library</h1>
        <p className="library-subtitle">
          Download free n8n workflows, learn automation, and join the community.
          All workflows are open-source and ready to use.
        </p>

        <div className="library-stats-inline">
          <div className="stat-inline">
            <span className="stat-value-inline">{workflows.length}+</span>
            <span className="stat-label-inline">Workflows</span>
          </div>
          <div className="stat-inline">
            <span className="stat-value-inline">{workflows.reduce((sum, w) => sum + w.downloads, 0).toLocaleString()}+</span>
            <span className="stat-label-inline">Downloads</span>
          </div>
          <div className="stat-inline">
            <span className="stat-value-inline">100%</span>
            <span className="stat-label-inline">Free</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-container">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search workflows by name, category, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="category-pills">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-pill ${filterCategory === cat ? 'active' : ''}`}
            onClick={() => setFilterCategory(cat)}
          >
            {cat === 'all' ? '🌟 All' : cat}
          </button>
        ))}
      </div>

      {/* Filters and Sort */}
      <div className="filters-section">
        <div className="filters-left">
          <div className="sort-dropdown">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="recent">Recently Updated</option>
              <option value="alphabetical">A-Z</option>
            </select>
          </div>
        </div>

        <button className="add-listing-btn" onClick={() => setShowAddForm(true)}>
          <span className="btn-icon">+</span> List Your Workflow
        </button>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>Showing <strong>{filteredWorkflows.length}</strong> {filteredWorkflows.length === 1 ? 'workflow' : 'workflows'}</p>
      </div>

      {/* Workflow Grid */}
      <div className="workflows-grid">
        {filteredWorkflows.length > 0 ? (
          filteredWorkflows.map(workflow => (
            <div key={workflow.id} className="workflow-card">
              {/* Admin Controls */}
              {adminMode && (
                <div className="admin-controls">
                  <button
                    className="edit-listing-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditWorkflow(workflow.id);
                    }}
                    title="Edit workflow"
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-listing-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteWorkflow(workflow.id);
                    }}
                    title="Delete workflow"
                  >
                    🗑️
                  </button>
                </div>
              )}

              <div className="workflow-image">
                <img src={workflow.imageUrl} alt={workflow.title} />
                <div className="workflow-icon-overlay">{workflow.icon}</div>
              </div>

              <div className="workflow-content">
                <span className="workflow-category">{workflow.category}</span>

                <h3 className="workflow-title">{workflow.title}</h3>
                <p className="workflow-description">{workflow.description}</p>

                {/* Tags */}
                <div className="workflow-tags">
                  {workflow.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="workflow-tag">#{tag}</span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="workflow-metrics">
                  <div className="metric">
                    <span className="metric-icon">⭐</span>
                    <span className="metric-value">{workflow.rating}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-icon">📥</span>
                    <span className="metric-value">{workflow.downloads.toLocaleString()}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-icon">📦</span>
                    <span className="metric-value">{workflow.fileSize}</span>
                  </div>
                </div>

                <div className="workflow-footer">
                  <span className="workflow-author">{workflow.author}</span>

                  <button
                    className="download-btn"
                    onClick={() => handleDownload(workflow)}
                  >
                    <span>📥</span> Download
                  </button>
                </div>

                {workflow.videoUrl && (
                  <a href={workflow.videoUrl} target="_blank" rel="noopener noreferrer" className="video-link">
                    🎥 Watch Tutorial
                  </a>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No workflows found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Workflow Form Modal */}
      {showAddForm && (
        <WorkflowForm
          onAdd={handleAddWorkflow}
          onClose={() => {
            setShowAddForm(false);
            setEditingWorkflow(null);
          }}
          editMode={!!editingWorkflow}
          existingWorkflow={editingWorkflow}
        />
      )}
    </div>
  );
};

// Workflow Form Component
const WorkflowForm = ({ onAdd, onClose, editMode = false, existingWorkflow = null }) => {
  const [formData, setFormData] = useState(editMode && existingWorkflow ? {
    title: existingWorkflow.title || '',
    description: existingWorkflow.description || '',
    category: existingWorkflow.category || 'Productivity',
    icon: existingWorkflow.icon || '🤖',
    author: existingWorkflow.author || '',
    fileSize: existingWorkflow.fileSize || '',
    imageUrl: existingWorkflow.imageUrl || '',
    videoUrl: existingWorkflow.videoUrl || '',
    downloadUrl: existingWorkflow.downloadUrl || '',
    tags: existingWorkflow.tags?.join(', ') || '',
    rating: existingWorkflow.rating || 4.5,
    downloads: existingWorkflow.downloads || 0,
    lastUpdated: existingWorkflow.lastUpdated || new Date().toISOString().split('T')[0]
  } : {
    title: '',
    description: '',
    category: 'Productivity',
    icon: '🤖',
    author: '',
    fileSize: '',
    imageUrl: '',
    videoUrl: '',
    downloadUrl: '',
    tags: '',
    rating: 4.5,
    downloads: 0,
    lastUpdated: new Date().toISOString().split('T')[0]
  });

  const EMOJI_OPTIONS = ['💼', '📧', '📱', '🤖', '📊', '💰', '📝', '🔍', '⚡', '🎯', '📦', '📚', '🎨', '🔔', '📅', '🚀'];
  const CATEGORY_OPTIONS = ['Job Search', 'Marketing', 'Social Media', 'Customer Service', 'Analytics', 'Finance', 'Productivity', 'SEO'];
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEmojiSelect = (emoji) => {
    setFormData(prev => ({ ...prev, icon: emoji }));
    setShowEmojiPicker(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const workflowData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      id: editMode && existingWorkflow ? existingWorkflow.id : Date.now()
    };

    onAdd(workflowData, editMode);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="form-modal-content workflow-form" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="form-header">
          <h2>{editMode ? '✏️ Edit Workflow' : '📚 List Your Workflow'}</h2>
          <p>{editMode ? 'Update workflow details' : 'Share your n8n workflow with the community'}</p>
        </div>

        <form className="add-agent-form" onSubmit={handleSubmit}>
          {/* Icon Selection */}
          <div className="form-group">
            <label>Workflow Icon</label>
            <div className="icon-selector">
              <button
                type="button"
                className="selected-icon"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              >
                <span className="icon-display">{formData.icon}</span>
                <span className="icon-label">Choose Icon</span>
              </button>

              {showEmojiPicker && (
                <div className="emoji-picker">
                  {EMOJI_OPTIONS.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      className="emoji-option"
                      onClick={() => handleEmojiSelect(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Title and Category Row */}
          <div className="form-row">
            <div className="form-group">
              <label>Workflow Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="LinkedIn Auto Apply Bot"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                {CATEGORY_OPTIONS.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what your workflow does and its key features..."
              required
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="automation, ai-powered, time-saver"
            />
            <small>Enter tags separated by commas</small>
          </div>

          {/* Author and File Size Row */}
          <div className="form-row">
            <div className="form-group">
              <label>Author Handle *</label>
              <div className="creator-input-wrapper">
                <span className="creator-prefix">@</span>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="yourusername"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>File Size *</label>
              <input
                type="text"
                name="fileSize"
                value={formData.fileSize}
                onChange={handleChange}
                placeholder="45 KB"
                required
              />
            </div>
          </div>

          {/* Image and Video URLs */}
          <div className="form-group">
            <label>Cover Image URL *</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/photo-..."
              required
            />
          </div>

          <div className="form-group">
            <label>Workflow Download Link *</label>
            <input
              type="url"
              name="downloadUrl"
              value={formData.downloadUrl}
              onChange={handleChange}
              placeholder="https://drive.google.com/file/d/.../download"
              required
            />
            <small>📥 Direct download link to your n8n workflow JSON file (Google Drive, Dropbox, GitHub, etc.)</small>
          </div>

          <div className="form-group">
            <label>Tutorial Video URL (Optional)</label>
            <input
              type="url"
              name="videoUrl"
              value={formData.videoUrl}
              onChange={handleChange}
              placeholder="https://www.youtube.com/embed/VIDEO_ID"
            />
            <small>🎥 YouTube embed URL for tutorial video</small>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              <span>{editMode ? '💾' : '📚'}</span> {editMode ? 'Save Changes' : 'List Workflow'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AgentLibrary;
