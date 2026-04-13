// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <div className="footer__brand">✍️ My Blog</div>
          <div className="footer__brand-tagline">Thoughts worth sharing</div>
        </div>
        <ul className="footer__links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="footer__copy">
          &copy; {year} My Blog. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;