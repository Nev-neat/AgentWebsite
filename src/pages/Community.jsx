import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import AnimatedGradientText from '../components/magicui/AnimatedGradientText';
import './Community.css';

const initialIdeas = [
  {
    id: 1,
    title: "Instagram Automation Agent",
    description: "Auto-engage with posts using specific hashtags, send DMs to new followers, and schedule content. Would save hours of manual work!",
    author: "@socialmarketer",
    votes: 247,
    category: "Social Media",
    createdAt: "2024-11-10",
    formUrl: "https://forms.google.com/example1"
  },
  {
    id: 2,
    title: "Resume Builder AI",
    description: "Automatically generate ATS-friendly resumes from LinkedIn profiles with keyword optimization and multiple templates.",
    author: "@careerboost",
    votes: 189,
    category: "Job Search",
    createdAt: "2024-11-09",
    formUrl: ""
  },
  {
    id: 3,
    title: "Expense Tracker Bot",
    description: "Parse bank statements, categorize expenses, generate monthly reports, and send budget alerts. Integrate with Google Sheets.",
    author: "@financegeek",
    votes: 156,
    category: "Finance",
    createdAt: "2024-11-11",
    formUrl: "https://forms.google.com/example3"
  },
  {
    id: 4,
    title: "YouTube Script Generator",
    description: "AI-powered script generation based on trending topics, with SEO optimization and thumbnail suggestions.",
    author: "@contentcreator",
    votes: 134,
    category: "Content Creation",
    createdAt: "2024-11-08",
    formUrl: ""
  },
  {
    id: 5,
    title: "Meeting Scheduler Agent",
    description: "Auto-schedule meetings by analyzing calendar availability, sending invites, and handling rescheduling requests.",
    author: "@prodlife",
    votes: 112,
    category: "Productivity",
    createdAt: "2024-11-12",
    formUrl: "https://forms.google.com/example5"
  },
  {
    id: 6,
    title: "Code Review Assistant",
    description: "Automatically review pull requests, suggest improvements, check for security issues, and ensure coding standards.",
    author: "@devops_ninja",
    votes: 98,
    category: "Development",
    createdAt: "2024-11-07",
    formUrl: ""
  }
];

const Community = () => {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [showAddForm, setShowAddForm] = useState(false);
  const [sortBy, setSortBy] = useState('votes');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [votedIdeas, setVotedIdeas] = useState(() => {
    const saved = localStorage.getItem('votedIdeas');
    return saved ? JSON.parse(saved) : [];
  });

  const [dailyVotes, setDailyVotes] = useState(() => {
    const saved = localStorage.getItem('dailyVotes');
    if (saved) {
      const data = JSON.parse(saved);
      const today = new Date().toDateString();
      // Reset if it's a new day
      if (data.date !== today) {
        return { date: today, count: 0 };
      }
      return data;
    }
    return { date: new Date().toDateString(), count: 0 };
  });

  const categories = ['all', 'Social Media', 'Job Search', 'Finance', 'Content Creation', 'Productivity', 'Development', 'Marketing', 'Analytics'];

  useEffect(() => {
    localStorage.setItem('votedIdeas', JSON.stringify(votedIdeas));
  }, [votedIdeas]);

  useEffect(() => {
    localStorage.setItem('dailyVotes', JSON.stringify(dailyVotes));
  }, [dailyVotes]);

  const handleVote = (ideaId) => {
    const today = new Date().toDateString();
    
    // Check if it's a new day and reset
    if (dailyVotes.date !== today) {
      setDailyVotes({ date: today, count: 0 });
    }

    if (votedIdeas.includes(ideaId)) {
      // Unvote - doesn't affect daily limit
      setIdeas(prevIdeas =>
        prevIdeas.map(idea =>
          idea.id === ideaId ? { ...idea, votes: idea.votes - 1 } : idea
        )
      );
      setVotedIdeas(votedIdeas.filter(id => id !== ideaId));
    } else {
      // Check daily vote limit
      if (dailyVotes.count >= 3) {
        toast.warning('⚠️ Daily vote limit reached! You can cast 3 votes per day. Your limit will reset tomorrow.');
        return;
      }

      // Vote
      setIdeas(prevIdeas =>
        prevIdeas.map(idea =>
          idea.id === ideaId ? { ...idea, votes: idea.votes + 1 } : idea
        )
      );
      setVotedIdeas([...votedIdeas, ideaId]);
      setDailyVotes(prev => ({ ...prev, count: prev.count + 1 }));
    }
  };

  const handleAddIdea = (newIdea) => {
    const idea = {
      ...newIdea,
      id: Date.now(),
      votes: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setIdeas([idea, ...ideas]);
    toast.success('💡 Your idea has been posted to the community!');
  };

  let filteredIdeas = ideas.filter(idea => {
    const matchesCategory = filterCategory === 'all' || idea.category === filterCategory;
    const matchesSearch = searchQuery === '' ||
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  filteredIdeas = [...filteredIdeas].sort((a, b) => {
    switch (sortBy) {
      case 'votes':
        return b.votes - a.votes;
      case 'recent':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const leaderboard = ideas.reduce((acc, idea) => {
    const existing = acc.find(entry => entry.author === idea.author);
    if (existing) {
      existing.totalVotes += idea.votes;
      existing.ideasCount += 1;
    } else {
      acc.push({
        author: idea.author,
        totalVotes: idea.votes,
        ideasCount: 1
      });
    }
    return acc;
  }, []).sort((a, b) => b.totalVotes - a.totalVotes).slice(0, 5);

  return (
    <div className="community-page">
      <div className="community-hero">
        <div className="hero-badge-community">
          <AnimatedGradientText>
            💡 Community Innovation Hub
          </AnimatedGradientText>
        </div>
        <h1 className="community-title">Community Ideas</h1>
        <p className="community-subtitle">
          Share your AI agent ideas, vote on suggestions, and collaborate with the community.
          Help shape the future of automation together!
        </p>

        <div className="community-stats-inline">
          <div className="stat-inline">
            <span className="stat-value-inline">{ideas.length}</span>
            <span className="stat-label-inline">Ideas</span>
          </div>
          <div className="stat-inline">
            <span className="stat-value-inline">{ideas.reduce((sum, i) => sum + i.votes, 0)}</span>
            <span className="stat-label-inline">Total Votes</span>
          </div>
          <div className="stat-inline">
            <span className="stat-value-inline">{leaderboard.length}</span>
            <span className="stat-label-inline">Contributors</span>
          </div>
        </div>
      </div>

      <div className="search-section">
        <div className="search-container">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search ideas by title, description, or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="category-section">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-pill ${filterCategory === cat ? 'active' : ''}`}
            onClick={() => setFilterCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="community-main">
        <div className="community-content">
          <div className="ideas-header">
            <h2>All Ideas ({filteredIdeas.length})</h2>
            <div className="ideas-controls">
              <div className="votes-remaining">
                🗳️ {3 - dailyVotes.count}/3 votes left today
              </div>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="votes">Most Voted</option>
                <option value="recent">Most Recent</option>
                <option value="alphabetical">Alphabetical</option>
              </select>
              <button className="post-idea-btn" onClick={() => setShowAddForm(true)}>
                + Post Idea
              </button>
            </div>
          </div>

          <div className="ideas-list">
            {filteredIdeas.map(idea => (
              <div key={idea.id} className="idea-card">
                <div className="idea-vote">
                  <button
                    className={`vote-btn ${votedIdeas.includes(idea.id) ? 'voted' : ''}`}
                    onClick={() => handleVote(idea.id)}
                  >
                    ▲
                  </button>
                  <span className="vote-count">{idea.votes}</span>
                </div>
                <div className="idea-content">
                  <div className="idea-header-row">
                    <h3 className="idea-title">{idea.title}</h3>
                    <span className="idea-category-badge">{idea.category}</span>
                  </div>
                  <p className="idea-description">{idea.description}</p>
                  <div className="idea-footer">
                    <span className="idea-author">{idea.author}</span>
                    <span className="idea-date">{new Date(idea.createdAt).toLocaleDateString()}</span>
                    {idea.formUrl && (
                      <a href={idea.formUrl} target="_blank" rel="noopener noreferrer" className="idea-form-link">
                        📋 Fill Form
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="community-sidebar">
          <div className="leaderboard-card">
            <h3 className="leaderboard-title">🏆 Top Contributors</h3>
            <div className="leaderboard-list">
              {leaderboard.map((entry, index) => (
                <div key={entry.author} className="leaderboard-item">
                  <span className="leaderboard-rank">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                  </span>
                  <div className="leaderboard-info">
                    <span className="leaderboard-author">{entry.author}</span>
                    <span className="leaderboard-stats">
                      {entry.totalVotes} votes • {entry.ideasCount} ideas
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="trending-card">
            <h3 className="trending-title">🔥 Trending Ideas</h3>
            <div className="trending-list">
              {ideas.sort((a, b) => b.votes - a.votes).slice(0, 3).map(idea => (
                <div key={idea.id} className="trending-item">
                  <span className="trending-votes">{idea.votes} ▲</span>
                  <span className="trending-title-text">{idea.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showAddForm && (
        <IdeaForm
          onSubmit={handleAddIdea}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

const IdeaForm = ({ onSubmit, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Social Media');
  const [formUrl, setFormUrl] = useState('');

  const categories = ['Social Media', 'Job Search', 'Finance', 'Content Creation', 'Productivity', 'Development', 'Marketing', 'Analytics'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim() && author.trim()) {
      onSubmit({ title, description, author, category, formUrl });
      onClose();
    } else {
      toast.error('Please fill in all required fields (title, description, author)');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content idea-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Post Your Idea 💡</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Instagram Automation Agent"
              maxLength={100}
              required
            />
            <span className="char-count">{title.length}/100</span>
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your idea in detail. What problem does it solve? How would it work?"
              rows={5}
              maxLength={500}
              required
            />
            <span className="char-count">{description.length}/500</span>
          </div>

          <div className="form-group">
            <label>Your Name/Handle *</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="@yourhandle or Your Name"
              maxLength={50}
              required
            />
          </div>

          <div className="form-group">
            <label>Google Form Link (Optional)</label>
            <input
              type="url"
              value={formUrl}
              onChange={(e) => setFormUrl(e.target.value)}
              placeholder="https://forms.google.com/..."
            />
            <small>Add a Google Form to collect more details from interested users</small>
          </div>

          <button type="submit" className="submit-btn">Post Idea</button>
        </form>
      </div>
    </div>
  );
};

export default Community;
