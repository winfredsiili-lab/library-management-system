
import { Empty, ErrorMessage, Loading } from '../components/Feedback';
import { useFetch } from '../hooks/useFetch';
import { formatDate, formatTime } from '../utils';

export default function MyActivityPage() {
  const requests = useFetch('/borrow-requests/mine');
  const bookings = useFetch('/bookings/mine');

  return (
    <main className="activity-page">
      <div className="section-heading">
        <div>
          <span className="section-label">YOUR LIBRARY DASHBOARD</span>
          <h1>My Activity</h1>
          <p>Keep track of your book requests and study space bookings.</p>
        </div>
      </div>

      <section className="activity-section">
        <div className="activity-heading">
          <h2>Borrow Requests</h2>
          <span className="section-label">BOOK TRACKING</span>
        </div>

        {requests.loading && <Loading />}
        <ErrorMessage message={requests.error} />

        {requests.data && requests.data.length === 0 && (
          <Empty text="You haven't requested any books yet." />
        )}

        {requests.data?.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Status</th>
                  <th>Requested</th>
                  <th>Due date</th>
                  <th>Fine (KES)</th>
                </tr>
              </thead>
              <tbody>
                {requests.data.map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.book?.title || 'Unknown book'}</strong></td>
                    <td>
                      <span className={`badge ${r.status.toLowerCase()}`}>
                        {r.status}
                      </span>
                    </td>
                    <td>{formatDate(r.requestedAt)}</td>
                    <td>{formatDate(r.dueDate)}</td>
                    <td>{r.fineAmount > 0 ? r.fineAmount : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="activity-section">
        <div className="activity-heading">
          <h2>Study Space Bookings</h2>
          <span className="section-label">YOUR RESERVATIONS</span>
        </div>

        {bookings.loading && <Loading />}
        <ErrorMessage message={bookings.error} />

        {bookings.data && bookings.data.length === 0 && (
          <Empty text="You don't have any study space bookings yet." />
        )}

        {bookings.data?.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Study space</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.data.map((b) => (
                  <tr key={b.id}>
                    <td><strong>{b.space?.name || 'Unknown space'}</strong></td>
                    <td>{formatDate(b.date)}</td>
                    <td>
                      {formatTime(b.startTime)} – {formatTime(b.endTime)}
                    </td>
                    <td>
                      <span className={`badge ${b.status.toLowerCase()}`}>
                        {b.status}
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
  );
}
