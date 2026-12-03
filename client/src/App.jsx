import { Link, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ReadingListProvider } from './context/ReadingListContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import MyActivityPage from './pages/MyActivityPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import AdminBooks from './pages/admin/AdminBooks';
import AdminBorrowRequests from './pages/admin/AdminBorrowRequests';
import AdminBookings from './pages/admin/AdminBookings';

function Layout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        Built for UN Sustainable Development Goal 4: Quality Education: free, fair access to books and study space.
      </footer>
    </>
  );
}

const NotFound = () => (
  <div className="state">
    <h2>Page not found</h2>
    <Link to="/">Back to the catalog</Link>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <ReadingListProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ProtectedRoute><ReadingListPage /></ProtectedRoute>} />
            <Route path="/my-activity" element={<ProtectedRoute><MyActivityPage /></ProtectedRoute>} />
            <Route path="/spaces" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
            <Route path="/admin/books" element={<ProtectedRoute role="LIBRARIAN"><AdminBooks /></ProtectedRoute>} />
            <Route path="/admin/borrow-requests" element={<ProtectedRoute role="LIBRARIAN"><AdminBorrowRequests /></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute role="LIBRARIAN"><AdminBookings /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ReadingListProvider>
    </AuthProvider>
  );
}
