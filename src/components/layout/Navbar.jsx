// src/components/layout/Navbar.jsx
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <div className="navbar__brand-icon">✍️</div>
          My Blog
        </NavLink>

        <div className="navbar__right">
          <ul className="navbar__links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  'navbar__link' + (isActive ? ' navbar__link--active' : '')
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  'navbar__link' + (isActive ? ' navbar__link--active' : '')
                }
              >
                Blog Posts
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  'navbar__link' + (isActive ? ' navbar__link--active' : '')
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Authentication Buttons */}
          {user ? (
            <div className="navbar__auth">
              <span className="navbar__user-greeting">👋 {user.username}</span>
              <button
                className="navbar__auth-btn navbar__auth-btn--logout"
                onClick={handleLogout}
                title="Sign out"
              >
                🚪 Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className="navbar__auth-btn navbar__auth-btn--login"
            >
              🔑 Login
            </NavLink>
          )}

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;