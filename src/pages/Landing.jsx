import { Link } from 'react-router-dom';
import AuroraText from '../components/magicui/AuroraText';
import AnimatedGradientText from '../components/magicui/AnimatedGradientText';
import NumberTicker from '../components/magicui/NumberTicker';
import HeroVideoDialog from '../components/magicui/HeroVideoDialog';
import { Marquee } from "@/components/ui/marquee";
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-container">
      {/* Light Beam Effect */}
      <div className="light-beam"></div>
      <div className="radial-glow"></div>
      
      {/* Hero Section - Centered */}
      <div className="hero-section-centered">
        {/* Animated Badge */}
        <div className="hero-badge">
          <AnimatedGradientText>
            ✨ Introducing custom AI automations
          </AnimatedGradientText>
        </div>

        {/* Aurora Text Title */}
        <AuroraText className="hero-title-wrapper">
          Everything AI Agent<br />for your automation
        </AuroraText>
        
        {/* Subtitle */}
        <p className="hero-subtitle-centered">
          AI assistant designed to streamline your digital workflows and handle
          mundane tasks, so you can focus on what truly matters
        </p>
        
        {/* CTA Buttons */}
        <div className="cta-buttons">
          <Link to="/marketplace" className="cta-button primary">
            Try for Free
          </Link>
          <Link to="/about" className="cta-button secondary">
            Learn More
          </Link>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-item">
            <div className="stat-number">
              <NumberTicker value={1000} />+
            </div>
            <div className="stat-label">Active Agents</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              <NumberTicker value={5000} />+
            </div>
            <div className="stat-label">Downloads</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              <NumberTicker value={500} />+
            </div>
            <div className="stat-label">Happy Users</div>
          </div>
        </div>

        {/* Hero Video */}
        <HeroVideoDialog
          videoSrc="https://www.youtube.com/embed/Wgn4JeYI9lY?si=LZspNhbZR3ypLYO6"
          thumbnailSrc="https://img.youtube.com/vi/Wgn4JeYI9lY/sddefault.jpg"
          className="hero-video"
        />

        {/* Bento Grid Section */}
        <div className="bento-section">
          <h2 className="bento-title">Unmatched productivity</h2>
          <p className="bento-subtitle">
            AI-powered automation platform that streamlines your workflow and handles repetitive tasks,
            so you can focus on what truly matters - growing your business.
          </p>

          <div className="bento-grid">
            <div className="bento-card card-1">
              <div className="bento-card-visual">
                <div className="icon-large">🤖</div>
              </div>
              <div className="bento-card-content">
                <h3>Pre-built AI Agents</h3>
                <p>Access 1000+ ready-to-use AI agents for marketing, customer service, data analysis, and more. Deploy instantly without coding.</p>
              </div>
            </div>

            <div className="bento-card card-2">
              <div className="bento-card-visual">
                <div className="icon-large">💰</div>
              </div>
              <div className="bento-card-content">
                <h3>SOL Payment System</h3>
                <p>Fast, secure cryptocurrency payments with QR codes. Buy and sell AI agents using Solana blockchain technology.</p>
              </div>
            </div>

            <div className="bento-card card-3">
              <div className="bento-card-visual">
                <div className="icon-large">⚡</div>
              </div>
              <div className="bento-card-content">
                <h3>Free n8n Workflows</h3>
                <p>Download open-source automation workflows. Transform daily tasks into structured plans with drag-and-drop scheduling.</p>
              </div>
            </div>

            <div className="bento-card card-4">
              <div className="bento-card-visual">
                <div className="icon-large">🏆</div>
              </div>
              <div className="bento-card-content">
                <h3>Community Voting</h3>
                <p>Shape the future by voting on new features. Top contributors get recognized on the leaderboard.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Winners Section */}
        <div className="winners-section">
          <h2 className="winners-title">🏆 Monthly Champions</h2>
          <p className="winners-subtitle">
            Top-rated AI agents from this month's community competition
          </p>

          <div className="winners-grid">
            {/* First Place */}
            <div className="winner-card first-place">
              <div className="winner-badge">
                <span className="badge-icon">👑</span>
                <span className="badge-text">1st Place</span>
              </div>
              <div className="winner-avatar">📧</div>
              <h3 className="winner-name">LinkedIn Email Sender Pro</h3>
              <p className="winner-category">Job Applications & Networking</p>
              <p className="winner-description">
                Automated email outreach for job referrals and applications. Personalized messages with smart follow-ups, tracking, and A/B testing for better response rates.
              </p>
              <div className="winner-stats">
                <div className="stat">
                  <span className="stat-value">2,847</span>
                  <span className="stat-label">Votes</span>
                </div>
                <div className="stat">
                  <span className="stat-value">4.9</span>
                  <span className="stat-label">Rating</span>
                </div>
                <div className="stat">
                  <span className="stat-value">8.5K</span>
                  <span className="stat-label">Downloads</span>
                </div>
              </div>
              <div className="winner-author">by @rahuldevops</div>
            </div>

            {/* Second Place */}
            <div className="winner-card second-place">
              <div className="winner-badge">
                <span className="badge-icon">🥈</span>
                <span className="badge-text">2nd Place</span>
              </div>
              <div className="winner-avatar">💼</div>
              <h3 className="winner-name">LinkedIn Job Applier Agent</h3>
              <p className="winner-category">Automated Job Applications</p>
              <p className="winner-description">
                Auto-apply to matching jobs on LinkedIn with custom cover letters and resume optimization for each position. Saves 20+ hours per week.
              </p>
              <div className="winner-stats">
                <div className="stat">
                  <span className="stat-value">2,389</span>
                  <span className="stat-label">Votes</span>
                </div>
                <div className="stat">
                  <span className="stat-value">4.8</span>
                  <span className="stat-label">Rating</span>
                </div>
                <div className="stat">
                  <span className="stat-value">7.2K</span>
                  <span className="stat-label">Downloads</span>
                </div>
              </div>
              <div className="winner-author">by @priyatech</div>
            </div>

            {/* Third Place */}
            <div className="winner-card third-place">
              <div className="winner-badge">
                <span className="badge-icon">🥉</span>
                <span className="badge-text">3rd Place</span>
              </div>
              <div className="winner-avatar">📮</div>
              <h3 className="winner-name">Email Manager AI</h3>
              <p className="winner-category">Email Automation</p>
              <p className="winner-description">
                Smart email categorization, auto-responses, and priority inbox management with AI-powered spam filtering. Achieve inbox zero effortlessly.
              </p>
              <div className="winner-stats">
                <div className="stat">
                  <span className="stat-value">1,967</span>
                  <span className="stat-label">Votes</span>
                </div>
                <div className="stat">
                  <span className="stat-value">4.7</span>
                  <span className="stat-label">Rating</span>
                </div>
                <div className="stat">
                  <span className="stat-value">5.8K</span>
                  <span className="stat-label">Downloads</span>
                </div>
              </div>
              <div className="winner-author">by @ankit_codes</div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="testimonials-section">
          <div className="testimonials-badge">
            <span>❤️ REVIEWS</span>
          </div>
          <h2 className="testimonials-title">
            Trusted by <span className="italic-text">Visionaries</span>
          </h2>
          <p className="testimonials-subtitle">
            Hear from real users who achieved success with our automation
          </p>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <img src="https://i.pravatar.cc/150?img=12" alt="Arjun Mehta" className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>Arjun Mehta</h4>
                  <p>Software Engineer, Bangalore</p>
                </div>
              </div>
              <p className="testimonial-text">
                "The LinkedIn Job Applier Agent saved me countless hours! Got 5 interviews in 2 weeks. Worth every rupee spent. Highly recommend to job seekers!"
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <img src="https://i.pravatar.cc/150?img=45" alt="Priya Sharma" className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>Priya Sharma</h4>
                  <p>Marketing Manager, Mumbai</p>
                </div>
              </div>
              <p className="testimonial-text">
                "Email Manager AI is a game-changer! My inbox went from 200+ unread to zero. The automation is seamless and the SOL payment was instant. Love this platform!"
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <img src="https://i.pravatar.cc/150?img=32" alt="Rohit Desai" className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>Rohit Desai</h4>
                  <p>Startup Founder, Pune</p>
                </div>
              </div>
              <p className="testimonial-text">
                "No login, no subscription hassle - just pure value! Bought 3 agents for my team. The n8n workflows are well-documented and easy to customize. Best purchase ever!"
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <img src="https://i.pravatar.cc/150?img=68" alt="Vikram Singh" className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>Vikram Singh</h4>
                  <p>Data Analyst, Delhi</p>
                </div>
              </div>
              <p className="testimonial-text">
                "The LinkedIn Email Sender Pro increased my referral response rate by 3x! Personalization is on point. Community voting system is genius. Thank you!"
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <img src="https://i.pravatar.cc/150?img=20" alt="Sneha Reddy" className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>Sneha Reddy</h4>
                  <p>HR Professional, Hyderabad</p>
                </div>
              </div>
              <p className="testimonial-text">
                "Finally, a platform that respects privacy! No unnecessary data collection. Agents work flawlessly. SOL payments are quick and secure. 10/10 experience!"
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-header">
                <img src="https://i.pravatar.cc/150?img=15" alt="Karthik Iyer" className="testimonial-avatar" />
                <div className="testimonial-info">
                  <h4>Karthik Iyer</h4>
                  <p>Freelance Developer, Chennai</p>
                </div>
              </div>
              <p className="testimonial-text">
                "Bought the Email Manager AI last week - already saved 10+ hours! The free n8n workflows are incredibly helpful. Great community and transparent pricing!"
              </p>
            </div>
          </div>

          {/* Company Logos */}
          <div className="company-logos">
            <Marquee className="[--duration:40s]" pauseOnHover={false}>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>TechVista</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>CloudNine Solutions</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>PixelForge</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>NexaCore</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>DataSphere</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>InnovateHub</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>CreativeMinds</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>TechVista</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>CloudNine Solutions</span>
              </div>
              <div className="logo-item">
                <span className="logo-icon"></span>
                <span>PixelForge</span>
              </div>
            </Marquee>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;

