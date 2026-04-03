import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import AgentCard from '../components/AgentCard';
import AgentDetailModal from '../components/AgentDetailModal';
import AddAgentForm from '../components/AddAgentForm';
import AnimatedGradientText from '../components/magicui/AnimatedGradientText';
import { useAuth } from '../context/AuthContext';
import './Marketplace.css';

// Realistic AI agent data
const initialAgents = [
  {
    id: 1,
    title: "LinkedIn Email Sender Pro",
    description: "Automated email outreach for job referrals and applications. Personalized messages with smart follow-ups, tracking, and A/B testing for better response rates.",
    category: "Job Search",
    price: "2.5",
    rating: 4.9,
    downloads: 8500,
    icon: "📧",
    imageUrl: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=500&h=300&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
    ],
    youtubeUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress123",
    creator: "@rahuldevops",
    status: "available",
    featured: true
  },
  {
    id: 2,
    title: "LinkedIn Job Applier Agent",
    description: "Auto-apply to matching jobs on LinkedIn with custom cover letters and resume optimization for each position. Saves 20+ hours per week.",
    category: "Job Search",
    price: "3.0",
    rating: 4.8,
    downloads: 7200,
    icon: "💼",
    imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&h=300&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=400&h=300&fit=crop"
    ],
    youtubeUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress456",
    creator: "@priyatech",
    status: "available",
    featured: true
  },
  {
    id: 3,
    title: "Email Manager AI",
    description: "Smart email categorization, auto-responses, and priority inbox management with AI-powered spam filtering. Achieve inbox zero effortlessly.",
    category: "Productivity",
    price: "2.2",
    rating: 4.7,
    downloads: 5800,
    icon: "📮",
    imageUrl: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500&h=300&fit=crop",
    screenshots: [],
    youtubeUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress789",
    creator: "@ankit_codes",
    status: "available",
    featured: true
  },
  {
    id: 4,
    title: "Social Media Content Scheduler",
    description: "Schedule posts across multiple platforms, analyze best posting times, and track engagement metrics automatically with AI insights.",
    category: "Marketing",
    price: "1.8",
    rating: 4.6,
    downloads: 4200,
    icon: "📱",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop",
    screenshots: [],
    youtubeUrl: "",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress101",
    creator: "@socialai",
    status: "available"
  },
  {
    id: 5,
    title: "Customer Support Chatbot",
    description: "AI-powered chatbot that handles customer inquiries 24/7, learns from interactions, and escalates complex issues to human agents seamlessly.",
    category: "Customer Service",
    price: "3.5",
    rating: 4.5,
    downloads: 3900,
    icon: "🤖",
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500&h=300&fit=crop",
    screenshots: [],
    youtubeUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress202",
    creator: "@aihelper",
    status: "available"
  },
  {
    id: 6,
    title: "SEO Content Optimizer",
    description: "Analyze and optimize content for search engines. Get keyword suggestions, readability scores, and competitive analysis in real-time.",
    category: "Marketing",
    price: "2.8",
    rating: 4.4,
    downloads: 3100,
    icon: "🔍",
    imageUrl: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=500&h=300&fit=crop",
    screenshots: [],
    youtubeUrl: "",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress303",
    creator: "@seomaster",
    status: "sold"
  },
  {
    id: 7,
    title: "Data Analytics Dashboard",
    description: "Visualize business metrics, generate reports, and get AI-powered insights from your data. Connects with 50+ data sources.",
    category: "Analytics",
    price: "4.0",
    rating: 4.8,
    downloads: 2800,
    icon: "📊",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    screenshots: [],
    youtubeUrl: "https://www.youtube.com/embed/Wgn4JeYI9lY",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress404",
    creator: "@datawhiz",
    status: "available"
  },
  {
    id: 8,
    title: "Meeting Transcription Bot",
    description: "Automatically join meetings, transcribe conversations, extract action items, and send summaries to all participants.",
    category: "Productivity",
    price: "1.5",
    rating: 4.3,
    downloads: 2500,
    icon: "🎙️",
    imageUrl: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=500&h=300&fit=crop",
    screenshots: [],
    youtubeUrl: "",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SolanaWalletAddress505",
    creator: "@meetingai",
    status: "available"
  }
];

const Marketplace = () => {
  const navigate = useNavigate();
  const { isAuthenticated, currentUser } = useAuth();
  const [agents, setAgents] = useState(initialAgents);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAgent, setEditingAgent] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // featured, price-low, price-high, rating, popular
  const [adminMode, setAdminMode] = useState(false);
  const userRole = currentUser?.role || 'buyer';
  const canListAgents = isAuthenticated && (userRole === 'seller' || userRole === 'admin');
  const canBuyAgents = isAuthenticated && (userRole === 'buyer' || userRole === 'admin');

  // Expose admin toggle to console
  useEffect(() => {
    const enableAdmin = () => {
      setAdminMode(true);
      console.log('🔓 Admin mode enabled - Delete/Edit buttons now visible');
    };
    
    const disableAdmin = () => {
      setAdminMode(false);
      console.log('🔒 Admin mode disabled');
    };

    window.enableAdminMode = enableAdmin;
    window.disableAdminMode = disableAdmin;

    console.log('👉 Type enableAdminMode() in console to enable admin features');

    // Cleanup
    return () => {
      delete window.enableAdminMode;
      delete window.disableAdminMode;
    };
  }, []);

  const categories = ['all', 'Job Search', 'Productivity', 'Marketing', 'Customer Service', 'Analytics'];

  const handleViewDetails = (agent) => {
    setSelectedAgent(agent);
  };

  const handleCloseModal = () => {
    setSelectedAgent(null);
  };

  const handleBuy = (agentId, paymentInfo) => {
    if (!canBuyAgents) {
      toast.info('Only buyers can purchase agents. Please log in with a buyer account.');
      return;
    }

    setAgents(prevAgents =>
      prevAgents.map(agent =>
        agent.id === agentId
          ? { ...agent, status: 'sold', paymentInfo }
          : agent
      )
    );
    console.log('Purchase completed:', { agentId, paymentInfo });
    toast.success('Thank you for your purchase! The seller will be notified.');
  };

  const handleOpenAddForm = () => {
    if (!isAuthenticated) {
      toast.info('Please log in to list an agent.');
      navigate('/login', { state: { from: '/marketplace' } });
      return;
    }

    if (!canListAgents) {
      toast.warning('Your account is a buyer account. Switch to a seller account to list agents.');
      return;
    }

    setShowAddForm(true);
  };

  const handleAddAgent = (agentData, isEdit = false) => {
    if (isEdit) {
      setAgents(prevAgents => prevAgents.map(agent => 
        agent.id === agentData.id ? agentData : agent
      ));
      toast.success('✅ Listing updated successfully!');
    } else {
      setAgents(prevAgents => [agentData, ...prevAgents]);
      toast.success('🎉 Your agent has been listed successfully!');
    }
  };

  const handleDeleteAgent = (agentId) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      setAgents(prevAgents => prevAgents.filter(agent => agent.id !== agentId));
      console.log('Agent deleted:', agentId);
      toast.success('🗑️ Listing deleted successfully!');
    }
  };

  const handleEditAgent = (agentId) => {
    const agent = agents.find(a => a.id === agentId);
    if (agent) {
      setEditingAgent(agent);
      setShowAddForm(true);
      console.log('Editing agent:', agent);
    }
  };

  // Filter and sort agents
  let filteredAgents = agents.filter(agent => {
    const matchesStatus = filterStatus === 'all' || agent.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || agent.category === filterCategory;
    const matchesSearch = searchQuery === '' || 
      agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.creator.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesCategory && matchesSearch;
  });

  // Sort agents
  filteredAgents = [...filteredAgents].sort((a, b) => {
    switch(sortBy) {
      case 'featured':
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      case 'price-low':
        return parseFloat(a.price) - parseFloat(b.price);
      case 'price-high':
        return parseFloat(b.price) - parseFloat(a.price);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'popular':
        return (b.downloads || 0) - (a.downloads || 0);
      default:
        return 0;
    }
  });

  return (
    <div className="marketplace-page">
      {/* Hero Section */}
      <div className="marketplace-hero">
        <div className="hero-badge-marketplace">
          <AnimatedGradientText>
            💎 Premium AI Agent Marketplace
          </AnimatedGradientText>
        </div>
        <h1 className="marketplace-title">Discover AI Agents</h1>
        <p className="marketplace-subtitle">
          Browse, buy, and sell powerful AI automation agents. Secure payments with Solana blockchain.
        </p>
        
        <div className="marketplace-stats-inline">
          <div className="stat-inline">
            <span className="stat-value-inline">{agents.length}+</span>
            <span className="stat-label-inline">Agents</span>
          </div>
          <div className="stat-inline">
            <span className="stat-value-inline">{agents.filter(a => a.status === 'available').length}</span>
            <span className="stat-label-inline">Available</span>
          </div>
          <div className="stat-inline">
            <span className="stat-value-inline">12K+</span>
            <span className="stat-label-inline">Downloads</span>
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
            className="search-input"
            placeholder="Search agents by name, creator, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="marketplace-controls">
        <div className="filters-section">
          {/* Category Filter */}
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <div className="category-pills">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`category-pill ${filterCategory === cat ? 'active' : ''}`}
                  onClick={() => setFilterCategory(cat)}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div className="filter-group">
            <label className="filter-label">Status</label>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                onClick={() => setFilterStatus('all')}
              >
                All
              </button>
              <button
                className={`filter-btn ${filterStatus === 'available' ? 'active' : ''}`}
                onClick={() => setFilterStatus('available')}
              >
                Available ({agents.filter(a => a.status === 'available').length})
              </button>
              <button
                className={`filter-btn ${filterStatus === 'sold' ? 'active' : ''}`}
                onClick={() => setFilterStatus('sold')}
              >
                Sold ({agents.filter(a => a.status === 'sold').length})
              </button>
            </div>
          </div>
        </div>

        <div className="controls-right">
          {/* Sort Dropdown */}
          <div className="sort-dropdown">
            <label className="filter-label">Sort by</label>
            <select 
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {isAuthenticated && (
            <button className="add-listing-btn" onClick={handleOpenAddForm}>
              <span className="btn-icon">+</span> List Your Agent
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>Showing <strong>{filteredAgents.length}</strong> {filteredAgents.length === 1 ? 'agent' : 'agents'}</p>
      </div>

      <div className="agents-grid">
        {filteredAgents.length > 0 ? (
          filteredAgents.map(agent => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onViewDetails={handleViewDetails}
              onDelete={adminMode ? handleDeleteAgent : null}
              onEdit={adminMode ? handleEditAgent : null}
              isAdmin={adminMode}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No agents found in this category.</p>
          </div>
        )}
      </div>

      {selectedAgent && (
        <AgentDetailModal
          agent={selectedAgent}
          onClose={handleCloseModal}
          onBuy={handleBuy}
          canBuy={canBuyAgents}
          isAuthenticated={isAuthenticated}
        />
      )}

      {showAddForm && (
        <AddAgentForm
          onAdd={handleAddAgent}
          onClose={() => {
            setShowAddForm(false);
            setEditingAgent(null);
          }}
          editMode={!!editingAgent}
          existingAgent={editingAgent}
        />
      )}
    </div>
  );
};

export default Marketplace;
