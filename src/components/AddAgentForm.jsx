import { useState } from 'react';
import './AddAgentForm.css';

const EMOJI_OPTIONS = ['📧', '💼', '📮', '🤖', '📱', '💰', '⚡', '🏆', '📊', '🎯', '🔔', '📅', '🎨', '🔍', '💡', '🚀'];
const CATEGORY_OPTIONS = ['Job Search', 'Productivity', 'Marketing', 'Customer Service', 'Analytics', 'Social Media', 'Sales', 'Finance', 'Design', 'Development'];
const COMMON_TAGS = ['automation', 'ai-powered', 'time-saver', 'easy-to-use', 'customizable', 'analytics', 'integration', 'real-time', 'cloud-based', 'no-code'];

const AddAgentForm = ({ onAdd, onClose, editMode = false, existingAgent = null }) => {
  const [formData, setFormData] = useState(editMode && existingAgent ? {
    title: existingAgent.title || '',
    description: existingAgent.description || '',
    price: existingAgent.price || '',
    category: existingAgent.category || 'Productivity',
    icon: existingAgent.icon || '🤖',
    imageUrl: existingAgent.imageUrl || '',
    screenshots: existingAgent.screenshots?.length ? [...existingAgent.screenshots, '', '', ''].slice(0, 3) : ['', '', ''],
    youtubeUrl: existingAgent.youtubeUrl || '',
    qrCodeUrl: existingAgent.qrCodeUrl || '',
    solWalletAddress: existingAgent.solWalletAddress || '',
    creator: existingAgent.creator || '',
    sellerEmail: existingAgent.sellerEmail || '',
    rating: existingAgent.rating || 4.5,
    downloads: existingAgent.downloads || 0
  } : {
    title: '',
    description: '',
    price: '',
    category: 'Productivity',
    icon: '🤖',
    imageUrl: '',
    screenshots: ['', '', ''],
    youtubeUrl: '',
    qrCodeUrl: '',
    solWalletAddress: '',
    creator: '',
    sellerEmail: '',
    rating: 4.5,
    downloads: 0
  });

  const [tags, setTags] = useState(editMode && existingAgent?.tags ? existingAgent.tags : []);
  const [tagInput, setTagInput] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Auto-generate QR code URL when wallet address changes
  const handleWalletAddressChange = (e) => {
    const walletAddress = e.target.value;
    setFormData(prev => ({
      ...prev,
      solWalletAddress: walletAddress,
      // Auto-generate QR code using QR Server API
      qrCodeUrl: walletAddress ? `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(walletAddress)}` : ''
    }));
  };

  const handleScreenshotChange = (index, value) => {
    const newScreenshots = [...formData.screenshots];
    newScreenshots[index] = value;
    setFormData(prev => ({ ...prev, screenshots: newScreenshots }));
  };

  const handleEmojiSelect = (emoji) => {
    setFormData(prev => ({ ...prev, icon: emoji }));
    setShowEmojiPicker(false);
  };

  const handleAddTag = (tag) => {
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags([...tags, tag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag(tagInput.trim().toLowerCase());
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const screenshots = formData.screenshots.filter(url => url.trim() !== '');
    
    const agentData = {
      ...formData,
      screenshots,
      tags,
      status: formData.status || 'available',
      featured: formData.featured || false,
      id: editMode && existingAgent ? existingAgent.id : Date.now()
    };
    
    onAdd(agentData, editMode);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="form-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="form-header">
          <h2>{editMode ? '✏️ Edit AI Agent' : '🚀 List Your AI Agent'}</h2>
          <p>{editMode ? 'Update your agent details and save changes' : 'Share your automation with the community and start earning SOL'}</p>
        </div>

        <form className="add-agent-form" onSubmit={handleSubmit}>
          {/* Agent Icon Selection */}
          <div className="form-group">
            <label>Agent Icon</label>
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
              <label>Agent Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., LinkedIn Email Sender Pro"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="category-select"
                required
              >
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
              placeholder="Describe what your agent does, key features, and benefits. Be detailed and specific..."
              rows="5"
              required
            />
            <small>{formData.description.length}/500 characters</small>
          </div>

          {/* Tags */}
          <div className="form-group">
            <label>Tags (up to 5)</label>
            <div className="tags-container">
              {tags.map(tag => (
                <span key={tag} className="tag">
                  {tag}
                  <button 
                    type="button" 
                    className="tag-remove"
                    onClick={() => handleRemoveTag(tag)}
                  >
                    ×
                  </button>
                </span>
              ))}
              {tags.length < 5 && (
                <input
                  type="text"
                  className="tag-input"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagInputKeyDown}
                  placeholder="Add tag..."
                />
              )}
            </div>
            <div className="common-tags">
              <small>Quick add:</small>
              {COMMON_TAGS.filter(tag => !tags.includes(tag)).slice(0, 5).map(tag => (
                <button
                  key={tag}
                  type="button"
                  className="common-tag-btn"
                  onClick={() => handleAddTag(tag)}
                  disabled={tags.length >= 5}
                >
                  + {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Price and Creator */}
          <div className="form-row">
            <div className="form-group">
              <label>Price (SOL) *</label>
              <div className="price-input-wrapper">
                <span className="price-icon">💰</span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="2.5"
                  step="0.1"
                  min="0.1"
                  required
                />
                <span className="price-suffix">SOL</span>
              </div>
            </div>

            <div className="form-group">
              <label>Creator Handle *</label>
              <div className="creator-input-wrapper">
                <span className="creator-prefix">@</span>
                <input
                  type="text"
                  name="creator"
                  value={formData.creator}
                  onChange={handleChange}
                  placeholder="yourhandle"
                  required
                />
              </div>
            </div>
          </div>

          {/* Seller Email */}
          <div className="form-group">
            <label>Seller Email *</label>
            <div className="email-input-wrapper">
              <span className="email-icon">📧</span>
              <input
                type="email"
                name="sellerEmail"
                value={formData.sellerEmail}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>
            <small>💡 We'll use this to notify you of purchases and inquiries</small>
          </div>

          {/* Image URLs */}
          <div className="form-group">
            <label>Main Cover Image *</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/photo-..."
              required
            />
            <small>💡 Use Unsplash, Imgur, or any image hosting service</small>
          </div>

          <div className="form-group">
            <label>Screenshots (Optional)</label>
            {formData.screenshots.map((screenshot, index) => (
              <input
                key={index}
                type="url"
                value={screenshot}
                onChange={(e) => handleScreenshotChange(index, e.target.value)}
                placeholder={`Screenshot ${index + 1} URL`}
                className="screenshot-input"
              />
            ))}
            <small>Add up to 3 screenshots to showcase your agent</small>
          </div>

          {/* YouTube Demo */}
          <div className="form-group">
            <label>YouTube Demo (Optional)</label>
            <input
              type="url"
              name="youtubeUrl"
              value={formData.youtubeUrl}
              onChange={handleChange}
              placeholder="https://www.youtube.com/embed/VIDEO_ID"
            />
            <small>🎥 Show your agent in action with a demo video</small>
          </div>

          {/* Payment Section */}
          <div className="payment-section">
            <h3 className="section-title">💳 Payment Information</h3>
            
            <div className="form-group">
              <label>Solana Wallet Address *</label>
              <div className="wallet-input-wrapper">
                <span className="wallet-icon">💰</span>
                <input
                  type="text"
                  name="solWalletAddress"
                  value={formData.solWalletAddress}
                  onChange={handleWalletAddressChange}
                  placeholder="YourSolanaWalletAddressHere..."
                  required
                />
              </div>
              <small>🔐 Your SOL wallet address where you'll receive payments</small>
            </div>

            {formData.qrCodeUrl && (
              <div className="form-group">
                <label>✅ Payment QR Code (Auto-Generated)</label>
                <div className="qr-preview">
                  <img src={formData.qrCodeUrl} alt="Payment QR Code" className="qr-image" />
                  <p className="qr-info">
                    ✨ QR code automatically generated from your wallet address
                  </p>
                </div>
                <input
                  type="hidden"
                  name="qrCodeUrl"
                  value={formData.qrCodeUrl}
                />
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              <span>{editMode ? '💾' : '🚀'}</span> {editMode ? 'Save Changes' : 'List Agent'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAgentForm;
