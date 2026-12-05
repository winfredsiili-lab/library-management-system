
import { useFetch } from '../../hooks/useFetch'
import Navbar from '../../components/Navbar'
import '../../index.css'

function formatDate(value) {
  if (!value) return '—'

  return new Date(value).toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatTime(value) {
  if (!value) return '—'

  return new Date(value).toLocaleTimeString('en-ZA', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function AdminBookings() {
  const { data, loading, error, reload } = useFetch('/bookings')

  const bookings = Array.isArray(data)
    ? data
    : data?.data || []

  const confirmed = bookings.filter(
    (booking) => booking.status === 'CONFIRMED',
  ).length

  const cancelled = bookings.filter(
    (booking) => booking.status === 'CANCELLED',
  ).length

  return (
    <>
      <Navbar />

      <main className="page-container">
        <section className="section-heading">
          <div>
            <span className="section-label">LIBRARIAN DASHBOARD</span>
            <h1>Space bookings</h1>
            <p>
              View and monitor study room and facility reservations.
            </p>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={reload}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh bookings'}
          </button>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Total bookings</span>
            <strong>{bookings.length}</strong>
          </article>

          <article className="stat-card">
            <span>Confirmed</span>
            <strong>{confirmed}</strong>
          </article>

          <article className="stat-card">
            <span>Cancelled</span>
            <strong>{cancelled}</strong>
          </article>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <h2>All reservations</h2>
              <p>Booking records submitted by library members.</p>
            </div>
          </div>

          {loading && <p>Loading bookings...</p>}

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {!loading && !error && bookings.length === 0 && (
            <div className="empty-state">
              <h3>No bookings found</h3>
              <p>Reservations will appear here when members book a space.</p>
            </div>
          )}

          {!loading && !error && bookings.length > 0 && (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Booking</th>
                    <th>Member</th>
                    <th>Space</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>#{booking.id}</td>
                      <td>{booking.user?.name || 'Unknown member'}</td>
                      <td>{booking.space?.name || 'Unknown space'}</td>
                      <td>{formatDate(booking.date)}</td>
                      <td>
                        {formatTime(booking.startTime)}
                        {' – '}
                        {formatTime(booking.endTime)}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            booking.status === 'CONFIRMED'
                              ? 'status-success'
                              : 'status-muted'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  )
}

export default AdminBookings
