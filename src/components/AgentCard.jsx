import './AgentCard.css';

const AgentCard = ({ agent, onViewDetails, onDelete, onEdit, isAdmin }) => {
  const { id, title, description, price, imageUrl, status, creator, rating, downloads, icon, category, featured } = agent;
  const isSold = status === 'sold';

  return (
    <div className={`agent-card ${isSold ? 'sold' : ''} ${featured ? 'featured' : ''}`}>
      {isSold && <div className="sold-badge">SOLD</div>}
      {featured && !isSold && <div className="featured-badge">⭐ Featured</div>}
      
      {/* Admin Controls */}
      {isAdmin && (
        <div className="admin-controls">
          {onEdit && (
            <button 
              className="edit-listing-btn" 
              onClick={(e) => {
                e.stopPropagation();
                onEdit(id);
              }}
              title="Edit listing"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button 
              className="delete-listing-btn" 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(id);
              }}
              title="Delete listing"
            >
              🗑️
            </button>
          )}
        </div>
      )}
      
      <div className="agent-image">
        <img src={imageUrl} alt={title} />
        <div className="agent-icon-overlay">{icon}</div>
      </div>
      
      <div className="agent-content">
        {category && <span className="agent-category">{category}</span>}
        
        <h3 className="agent-title">{title}</h3>
        <p className="agent-description">{description}</p>
        
        {/* Rating and Downloads */}
        {(rating || downloads) && (
          <div className="agent-metrics">
            {rating && (
              <div className="metric">
                <span className="metric-icon">⭐</span>
                <span className="metric-value">{rating}</span>
              </div>
            )}
            {downloads && (
              <div className="metric">
                <span className="metric-icon">📈</span>
                <span className="metric-value">{downloads.toLocaleString()}</span>
              </div>
            )}
          </div>
        )}
        
        <div className="agent-footer">
          <div className="agent-meta">
            <span className="agent-creator">{creator}</span>
            <span className="agent-price">{price} SOL</span>
          </div>
          
          <button 
            className="view-details-btn"
            onClick={() => onViewDetails(agent)}
            disabled={isSold}
          >
            {isSold ? 'View Details' : 'View & Buy'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
