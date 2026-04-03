import { useState } from 'react';
import { toast } from 'react-toastify';
import AnimatedGradientText from '../components/magicui/AnimatedGradientText';
import './About.css';

const About = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceType: 'custom-agent',
    budget: '',
    timeline: '',
    description: ''
  });

  const pricingPackages = [
    {
      id: 'starter',
      name: 'Starter',
      icon: '🚀',
      price: '$500',
      duration: 'one-time',
      description: 'Perfect for simple automation needs',
      features: [
        'Single platform automation (Instagram, Twitter, etc.)',
        'Up to 3 workflow steps',
        'Basic error handling',
        'Documentation included',
        '2 weeks delivery',
        '1 month support',
        'n8n workflow file'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      icon: '⚡',
      price: '$1,500',
      duration: 'one-time',
      description: 'Advanced multi-platform AI agents',
      features: [
        'Multi-platform integration',
        'AI-powered (GPT-4, Claude)',
        'Up to 10 workflow steps',
        'Advanced error handling & retries',
        'Database integration',
        'Custom scheduling',
        '3 weeks delivery',
        '3 months support',
        'Source code + documentation'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: '💼',
      price: '$5,000+',
      duration: 'project-based',
      description: 'Complex autonomous agent systems',
      features: [
        'Multi-agent orchestration',
        'Custom AI model fine-tuning',
        'Unlimited workflow complexity',
        'Real-time monitoring dashboard',
        'Database design & setup',
        'API development',
        'Security audit included',
        '6 months support',
        'Priority updates',
        'Dedicated Slack channel'
      ],
      popular: false
    }
  ];

  const hourlyRates = [
    {
      service: 'AI Agent Development',
      rate: '$75-150/hr',
      description: 'Custom automation workflows with AI integration'
    },
    {
      service: 'n8n Workflow Creation',
      rate: '$60-100/hr',
      description: 'Build and optimize n8n automations'
    },
    {
      service: 'Consultation & Strategy',
      rate: '$100-200/hr',
      description: 'AI automation strategy and planning'
    },
    {
      service: 'Bug Fixes & Optimization',
      rate: '$50-80/hr',
      description: 'Fix and improve existing agents'
    },
    {
      service: 'Training & Workshops',
      rate: '$150-300/hr',
      description: 'Team training on AI automation'
    }
  ];

  const services = [
    {
      icon: '🤖',
      title: 'Custom AI Agent Development',
      description: 'End-to-end development of autonomous agents tailored to your business needs',
      examples: ['Social media management bots', 'Customer support automation', 'Data extraction agents', 'Content creation pipelines']
    },
    {
      icon: '⚙️',
      title: 'Workflow Automation',
      description: 'Streamline your business processes with intelligent automation',
      examples: ['n8n workflow design', 'Multi-platform integrations', 'API connections', 'Database automation']
    },
    {
      icon: '🎯',
      title: 'AI Integration',
      description: 'Integrate GPT-4, Claude, Gemini into your existing systems',
      examples: ['Chatbot development', 'Document analysis', 'Content generation', 'Sentiment analysis']
    },
    {
      icon: '🔧',
      title: 'Maintenance & Support',
      description: 'Ongoing support to keep your agents running smoothly',
      examples: ['24/7 monitoring', 'Performance optimization', 'Feature updates', 'Bug fixes']
    }
  ];

  const technologies = [
    { name: 'n8n', category: 'Automation' },
    { name: 'OpenAI GPT-4', category: 'AI' },
    { name: 'LangChain', category: 'AI Framework' },
    { name: 'Claude 3.5', category: 'AI' },
    { name: 'Make/Zapier', category: 'Automation' },
    { name: 'Python', category: 'Backend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Pinecone', category: 'Vector DB' },
    { name: 'Supabase', category: 'Backend' },
    { name: 'APIs Integration', category: 'Integration' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    console.log('Form submitted:', formData);
    toast.success('🎉 Request submitted! We\'ll contact you within 24 hours.');
    setShowContactForm(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      serviceType: 'custom-agent',
      budget: '',
      timeline: '',
      description: ''
    });
  };

  const handlePackageSelect = (packageId) => {
    setFormData(prev => ({ ...prev, serviceType: packageId }));
    setShowContactForm(true);
  };

  return (
    <div className="hire-page">
      <div className="hire-hero">
        <div className="hero-badge">
          <AnimatedGradientText>
            💼 Professional AI Agent Development
          </AnimatedGradientText>
        </div>
        <h1 className="hire-title">Hire Expert AI Developers</h1>
        <p className="hire-subtitle">
          Transform your business with custom AI agents. From simple automations to complex multi-agent systems.
          Trusted by 50+ businesses worldwide.
        </p>
        <button className="cta-btn-hero" onClick={() => setShowContactForm(true)}>
          Start Your Project →
        </button>
      </div>

      {/* Pricing Packages */}
      <div className="pricing-section">
        <h2 className="section-title">Project-Based Packages</h2>
        <p className="section-subtitle">Choose a package that fits your needs or request custom pricing</p>
        
        <div className="pricing-grid">
          {pricingPackages.map(pkg => (
            <div key={pkg.id} className={`pricing-card ${pkg.popular ? 'popular' : ''}`}>
              {pkg.popular && <div className="popular-badge">Most Popular</div>}
              <div className="package-header">
                <span className="package-icon">{pkg.icon}</span>
                <h3 className="package-name">{pkg.name}</h3>
                <div className="package-price">
                  <span className="price">{pkg.price}</span>
                  <span className="duration">{pkg.duration}</span>
                </div>
                <p className="package-description">{pkg.description}</p>
              </div>
              <ul className="package-features">
                {pkg.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button 
                className={`package-btn ${pkg.popular ? 'primary' : 'secondary'}`}
                onClick={() => handlePackageSelect(pkg.id)}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Hourly Rates */}
      <div className="rates-section">
        <h2 className="section-title">Hourly Consulting Rates</h2>
        <p className="section-subtitle">Flexible hourly rates for ongoing projects and consultations</p>
        
        <div className="rates-grid">
          {hourlyRates.map((rate, index) => (
            <div key={index} className="rate-card">
              <div className="rate-header">
                <h3 className="rate-service">{rate.service}</h3>
                <span className="rate-price">{rate.rate}</span>
              </div>
              <p className="rate-description">{rate.description}</p>
            </div>
          ))}
        </div>
        <p className="rates-note">
          * Rates vary based on project complexity and timeline. Discounts available for long-term contracts.
        </p>
      </div>

      {/* Services */}
      <div className="services-section">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <span className="service-icon">{service.icon}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-examples">
                {service.examples.map((example, i) => (
                  <li key={i}>{example}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <div className="tech-section">
        <h2 className="section-title">Technologies We Use</h2>
        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-badge">
              <span className="tech-name">{tech.name}</span>
              <span className="tech-category">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="why-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="why-grid">
          <div className="why-card">
            <span className="why-icon">⚡</span>
            <h3>Fast Delivery</h3>
            <p>Average 2-3 week turnaround for most projects. Rush delivery available.</p>
          </div>
          <div className="why-card">
            <span className="why-icon">🎯</span>
            <h3>Proven Expertise</h3>
            <p>Built 100+ AI agents across various industries. 5+ years experience.</p>
          </div>
          <div className="why-card">
            <span className="why-icon">💬</span>
            <h3>Clear Communication</h3>
            <p>Daily updates, dedicated Slack channel, transparent progress tracking.</p>
          </div>
          <div className="why-card">
            <span className="why-icon">🔒</span>
            <h3>100% Secure</h3>
            <p>NDA signed, secure development practices, data privacy guaranteed.</p>
          </div>
          <div className="why-card">
            <span className="why-icon">📚</span>
            <h3>Full Documentation</h3>
            <p>Comprehensive guides, video tutorials, and source code included.</p>
          </div>
          <div className="why-card">
            <span className="why-icon">🛠️</span>
            <h3>Ongoing Support</h3>
            <p>Post-launch support, bug fixes, and feature updates included.</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="final-cta">
        <h2>Ready to Automate Your Business?</h2>
        <p>Let's discuss your project and find the perfect solution for your needs.</p>
        <div className="cta-buttons">
          <button className="cta-btn primary" onClick={() => setShowContactForm(true)}>
            Request a Quote
          </button>
          <a href="/marketplace" className="cta-btn secondary">Browse Pre-Built Agents</a>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="modal-overlay" onClick={() => setShowContactForm(false)}>
          <div className="modal-content contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowContactForm(false)}>×</button>
            <h2>Start Your Project</h2>
            <p className="modal-subtitle">Tell us about your automation needs and we'll get back to you within 24 hours</p>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@company.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your Company (Optional)"
                  />
                </div>
                <div className="form-group">
                  <label>Service Type *</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="custom-agent">Custom AI Agent</option>
                    <option value="workflow">Workflow Automation</option>
                    <option value="integration">AI Integration</option>
                    <option value="consultation">Consultation</option>
                    <option value="support">Support & Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                  >
                    <option value="">Select budget...</option>
                    <option value="under-1k">Under $1,000</option>
                    <option value="1k-5k">$1,000 - $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-plus">$10,000+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Timeline</label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                  >
                    <option value="">Select timeline...</option>
                    <option value="urgent">Urgent (1-2 weeks)</option>
                    <option value="standard">Standard (2-4 weeks)</option>
                    <option value="flexible">Flexible (1-3 months)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Project Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your project, goals, and specific requirements..."
                  rows={6}
                  required
                />
                <span className="char-count">{formData.description.length}/1000</span>
              </div>

              <button type="submit" className="submit-btn">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
