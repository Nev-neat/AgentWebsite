import { useState } from 'react';
import './AgentDetailModal.css';

const AgentDetailModal = ({ agent, onClose, onBuy, canBuy = false, isAuthenticated = false }) => {
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');

  if (!agent) return null;

  const { title, description, price, imageUrl, screenshots, youtubeUrl, qrCodeUrl, creator, status } = agent;
  const isSold = status === 'sold';

  const handleSubmitPayment = (e) => {
    e.preventDefault();
    if (transactionId.trim() && buyerEmail.trim()) {
      onBuy(agent.id, { transactionId, buyerEmail });
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <h2>{title}</h2>
          {isSold && <span className="sold-tag">SOLD</span>}
        </div>

        <div className="modal-body">
          {/* Main Image */}
          <div className="detail-image">
            <img src={imageUrl} alt={title} />
          </div>

          {/* Description */}
          <div className="detail-section">
            <h3>Description</h3>
            <p>{description}</p>
            <p className="creator-info">Created by: <strong>{creator}</strong></p>
          </div>

          {/* Screenshots */}
          {screenshots && screenshots.length > 0 && (
            <div className="detail-section">
              <h3>Screenshots</h3>
              <div className="screenshots-grid">
                {screenshots.map((screenshot, index) => (
                  <img key={index} src={screenshot} alt={`Screenshot ${index + 1}`} />
                ))}
              </div>
            </div>
          )}

          {/* YouTube Video */}
          {youtubeUrl && (
            <div className="detail-section">
              <h3>Demo Video</h3>
              <div className="video-container">
                <iframe
                  src={youtubeUrl}
                  title="Agent Demo"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          {/* Purchase Section */}
          {!isSold && (
            <div className="detail-section purchase-section">
              <h3>Purchase this Agent</h3>
              <div className="price-display">
                <span className="price-label">Price:</span>
                <span className="price-value">{price} SOL</span>
              </div>

              {!canBuy ? (
                <div className="sold-notice">
                  <p>
                    {isAuthenticated
                      ? 'Only buyer accounts can purchase agents. Please use a buyer account to continue.'
                      : 'Please log in with a buyer account to purchase this agent.'}
                  </p>
                </div>
              ) : !showPaymentForm ? (
                <div className="qr-section">
                  <p className="instructions">Scan the QR code below to pay with SOL cryptocurrency:</p>
                  <img src={qrCodeUrl} alt="Payment QR Code" className="qr-code" />
                  <button 
                    className="payment-btn"
                    onClick={() => setShowPaymentForm(true)}
                  >
                    I've Made the Payment
                  </button>
                </div>
              ) : (
                <form className="payment-form" onSubmit={handleSubmitPayment}>
                  <h4>Submit Transaction Details</h4>
                  <div className="form-group">
                    <label>Transaction ID *</label>
                    <input
                      type="text"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="Enter your transaction ID"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email (for confirmation) *</label>
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div className="form-actions">
                    <button type="button" onClick={() => setShowPaymentForm(false)} className="cancel-btn">
                      Back
                    </button>
                    <button type="submit" className="submit-btn">
                      Complete Purchase
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {isSold && (
            <div className="detail-section sold-notice">
              <p>⚠️ This agent has been sold and is no longer available for purchase.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentDetailModal;
