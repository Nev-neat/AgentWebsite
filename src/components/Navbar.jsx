import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navLinks = [
    { path: '/marketplace', label: 'Marketplace' },
    { path: '/library', label: 'Agent Library' },
    { path: '/community', label: 'Community' },
    { path: '/hire', label: 'Hire' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Only show navbar when at the very top of the page
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else {
        // Hide navbar when scrolling down or when not at top
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav 
      className={`navbar ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`} 
      style={{ background: 'transparent', backgroundColor: 'transparent' }}
    >
      <div className="navbar-container" style={{ background: 'transparent', backgroundColor: 'transparent' }}>
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="AgenticAI" className="logo-image" />
          <span className="logo-text">AgenticAI</span>
        </Link>
        
        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
