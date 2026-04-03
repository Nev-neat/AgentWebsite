import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AnimatedGradientText from '../components/magicui/AnimatedGradientText';
import { useAuth } from '../context/AuthContext';
import './Community.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Community = () => {
  const navigate = useNavigate();
  const { isAuthenticated, token } = useAuth();

  const [ideas, setIdeas] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [sortBy, setSortBy] = useState('votes');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [votesByIdea, setVotesByIdea] = useState({});
  const [dailyVoteLimit, setDailyVoteLimit] = useState(3);
  const [remainingVotes, setRemainingVotes] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['all', 'Social Media', 'Job Search', 'Finance', 'Content Creation', 'Productivity', 'Development', 'Marketing', 'Analytics'];

  const requireAuth = (feature) => {
    toast.info(`Please log in to ${feature}.`);
    navigate('/login', { state: { from: '/community' } });
  };

  const loadIdeas = async () => {
    try {
      const response = await fetch(`${API_BASE}/community/ideas`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load community ideas.');
      }

      setIdeas(data.ideas || []);
      setDailyVoteLimit(data.dailyVoteLimit || 3);
    } catch (error) {
      toast.error(error.message || 'Unable to load community ideas.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadIdeas();
  }, []);

  useEffect(() => {
    const syncVoteState = async () => {
      if (!isAuthenticated || !token) {
        setVotesByIdea({});
        setRemainingVotes(0);
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/community/vote-state`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Unable to load vote state.');
        }

        setVotesByIdea(data.votesByIdea || {});
        setDailyVoteLimit(data.dailyVoteLimit || 3);
        setRemainingVotes(data.remainingVotes || 0);
      } catch {
        setVotesByIdea({});
        setRemainingVotes(0);
      }
    };

    syncVoteState();
  }, [isAuthenticated, token]);

  const handleVote = async (ideaId, voteType) => {
    if (!isAuthenticated || !token) {
      requireAuth('vote on ideas');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/community/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ideaId, voteType }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to register vote.');
      }

      setIdeas((prevIdeas) =>
        prevIdeas.map((idea) => (idea.id === data.idea.id ? data.idea : idea))
      );
      setVotesByIdea(data.votesByIdea || {});
      setDailyVoteLimit(data.dailyVoteLimit || 3);
      setRemainingVotes(data.remainingVotes || 0);
    } catch (error) {
      toast.warning(error.message || 'Unable to register vote.');
    }
  };

  const handleAddIdea = async (newIdea) => {
    if (!isAuthenticated || !token) {
      requireAuth('post ideas');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/community/ideas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newIdea),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to post idea.');
      }

      setIdeas((prev) => [data.idea, ...prev]);
      setShowAddForm(false);
      toast.success('Your idea has been posted to the community.');
    } catch (error) {
      toast.error(error.message || 'Unable to post idea.');
    }
  };

  const filteredIdeas = useMemo(() => {
    const items = ideas.filter((idea) => {
      const matchesCategory = filterCategory === 'all' || idea.category === filterCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery === '' ||
        idea.title.toLowerCase().includes(query) ||
        idea.description.toLowerCase().includes(query) ||
        idea.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    return [...items].sort((a, b) => {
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
  }, [ideas, filterCategory, searchQuery, sortBy]);

  const leaderboard = useMemo(
    () =>
      ideas
        .reduce((acc, idea) => {
          const existing = acc.find((entry) => entry.author === idea.author);
          if (existing) {
            existing.totalVotes += idea.votes;
            existing.ideasCount += 1;
          } else {
            acc.push({
              author: idea.author,
              totalVotes: idea.votes,
              ideasCount: 1,
            });
          }
          return acc;
        }, [])
        .sort((a, b) => b.totalVotes - a.totalVotes)
        .slice(0, 5),
    [ideas]
  );

  return (
    <div className="community-page">
      <div className="community-hero">
        <div className="hero-badge-community">
          <AnimatedGradientText>
            Community Innovation Hub
          </AnimatedGradientText>
        </div>
        <h1 className="community-title">Community Ideas</h1>
        <p className="community-subtitle">
          Share your AI agent ideas, vote on suggestions, and collaborate with the community.
          Help shape the future of automation together.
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
        {categories.map((cat) => (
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
                {isAuthenticated
                  ? `Votes left today: ${remainingVotes}/${dailyVoteLimit}`
                  : 'Log in to vote and post ideas'}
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
              <button
                className="post-idea-btn"
                onClick={() => (isAuthenticated ? setShowAddForm(true) : requireAuth('post ideas'))}
              >
                + Post Idea
              </button>
            </div>
          </div>

          <div className="ideas-list">
            {isLoading ? (
              <div className="no-results">
                <p>Loading ideas...</p>
              </div>
            ) : filteredIdeas.length > 0 ? (
              filteredIdeas.map((idea) => {
                const currentVote = votesByIdea[String(idea.id)] || null;

                return (
                  <div key={idea.id} className="idea-card">
                    <div className="idea-vote">
                      <div className="idea-vote-buttons">
                        <button
                          className={`vote-btn vote-up ${currentVote === 'up' ? 'voted' : ''}`}
                          onClick={() => handleVote(idea.id, 'up')}
                          title="Upvote"
                        >
                          ▲
                        </button>
                        <button
                          className={`vote-btn vote-down ${currentVote === 'down' ? 'voted' : ''}`}
                          onClick={() => handleVote(idea.id, 'down')}
                          title="Downvote"
                        >
                          ▼
                        </button>
                      </div>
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
                            Fill Form
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="no-results">
                <p>No ideas found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>

        <div className="community-sidebar">
          <div className="leaderboard-card">
            <h3 className="leaderboard-title">Top Contributors</h3>
            <div className="leaderboard-list">
              {leaderboard.map((entry, index) => (
                <div key={entry.author} className="leaderboard-item">
                  <span className="leaderboard-rank">#{index + 1}</span>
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
            <h3 className="trending-title">Trending Ideas</h3>
            <div className="trending-list">
              {[...ideas]
                .sort((a, b) => b.votes - a.votes)
                .slice(0, 3)
                .map((idea) => (
                  <div key={idea.id} className="trending-item">
                    <span className="trending-votes">{idea.votes}</span>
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
  const [category, setCategory] = useState('Social Media');
  const [formUrl, setFormUrl] = useState('');

  const categories = ['Social Media', 'Job Search', 'Finance', 'Content Creation', 'Productivity', 'Development', 'Marketing', 'Analytics'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      onSubmit({ title, description, category, formUrl });
    } else {
      toast.error('Please fill in all required fields (title and description).');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content idea-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Post Your Idea</h2>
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
              {categories.map((cat) => (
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
            <label>Google Form Link (Optional)</label>
            <input
              type="url"
              value={formUrl}
              onChange={(e) => setFormUrl(e.target.value)}
              placeholder="https://forms.google.com/..."
            />
            <small>Add a Google Form to collect more details from interested users.</small>
          </div>

          <button type="submit" className="submit-btn">Post Idea</button>
        </form>
      </div>
    </div>
  );
};

export default Community;
