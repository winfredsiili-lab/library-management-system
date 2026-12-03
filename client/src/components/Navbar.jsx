import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const { user, isLibrarian, logout } = useAuth();
  const { count } = useReadingList();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">📚 Community Library</NavLink>
      <nav>
        <NavLink to="/">Catalog</NavLink>
        {user && <NavLink to="/spaces">Study spaces</NavLink>}
        {user && <NavLink to="/my-activity">My activity</NavLink>}
        <NavLink to="/reading-list">Reading list ({count})</NavLink>
        {isLibrarian && <NavLink to="/admin/books">Admin: Books</NavLink>}
        {isLibrarian && <NavLink to="/admin/borrow-requests">Admin: Requests</NavLink>}
        {isLibrarian && <NavLink to="/admin/bookings">Admin: Bookings</NavLink>}
      </nav>
      <div className="auth">
        {user ? (
          <>
            <span className="muted">Hi, {user.name}</span>
            <button className="btn small" onClick={() => { logout(); navigate('/'); }}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register" className="btn small">Sign up</NavLink>
          </>
        )}
      </div>
    </header>
  );
}
