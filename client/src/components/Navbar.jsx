import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">AbhayBlog</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <div className="theme-toggle-track">
              <span className={`theme-toggle-icon ${theme === 'dark' ? 'active' : ''}`}>🌙</span>
              <span className={`theme-toggle-icon ${theme === 'light' ? 'active' : ''}`}>☀️</span>
            </div>
            <div className="theme-toggle-thumb" />
          </button>

          {user ? (
            <>
              <Link to="/my-posts" className="nav-link">My Posts</Link>
              <Link to="/create-post" className="nav-link nav-link-create">
                + New Post
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link nav-link-admin">
                  Admin
                </Link>
              )}
              <div className="nav-user">
                <span className="nav-user-name">{user.name}</span>
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link nav-link-create">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
