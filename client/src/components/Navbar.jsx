import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const { user, isLibrarian, logout } = useAuth();
  const { count } = useReadingList();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `nav-link${isActive ? ' active' : ''}`;

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-icon">📚</span>
        <span>Community Library</span>
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" className={linkClass} end>
          Catalogue
        </NavLink>

        {user && (
          <NavLink to="/spaces" className={linkClass}>
            Study Spaces
          </NavLink>
        )}

        {user && (
          <NavLink to="/my-activity" className={linkClass}>
            My Activity
          </NavLink>
        )}

        <NavLink to="/reading-list" className={linkClass}>
          Reading List <span className="nav-count">{count}</span>
        </NavLink>

        {isLibrarian && (
          <NavLink to="/admin/books" className={linkClass}>
            Admin: Books
          </NavLink>
        )}

        {isLibrarian && (
          <NavLink to="/admin/borrow-requests" className={linkClass}>
            Admin: Requests
          </NavLink>
        )}

        {isLibrarian && (
          <NavLink to="/admin/bookings" className={linkClass}>
            Admin: Bookings
          </NavLink>
        )}
      </nav>

      <div className="auth">
        {user ? (
          <>
            <span className="user-greeting">
              Hi, {user.name}
            </span>
            <button
              className="btn small"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={linkClass}>
              Log in
            </NavLink>
            <NavLink to="/register" className="btn small">
              Sign up
            </NavLink>
          </>
        )}
      </div>
    </header>
  );
}
