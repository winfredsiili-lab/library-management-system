import { Empty, ErrorMessage, Loading } from '../components/Feedback';
import { useFetch } from '../hooks/useFetch';
import { formatDate, formatTime } from '../utils';

export default function MyActivityPage() {
  const requests = useFetch('/borrow-requests/mine');
  const bookings = useFetch('/bookings/mine');

  return (
    <>
      <h1>My activity</h1>

      <h2>Borrow requests</h2>
      {requests.loading && <Loading />}
      <ErrorMessage message={requests.error} />
      {requests.data && !requests.data.length && <Empty text="You have not requested any books yet." />}
      {requests.data?.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Book</th><th>Status</th><th>Requested</th><th>Due</th><th>Fine (KES)</th></tr></thead>
            <tbody>
              {requests.data.map((r) => (
                <tr key={r.id}>
                  <td>{r.book?.title}</td>
                  <td><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
                  <td>{formatDate(r.requestedAt)}</td>
                  <td>{formatDate(r.dueDate)}</td>
                  <td>{r.fineAmount > 0 ? r.fineAmount : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2>Study space bookings</h2>
      {bookings.loading && <Loading />}
      <ErrorMessage message={bookings.error} />
      {bookings.data && !bookings.data.length && <Empty text="You have no bookings yet." />}
      {bookings.data?.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Space</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
            <tbody>
              {bookings.data.map((b) => (
                <tr key={b.id}>
                  <td>{b.space?.name}</td>
                  <td>{formatDate(b.date)}</td>
                  <td>{formatTime(b.startTime)} – {formatTime(b.endTime)}</td>
                  <td><span className={`badge ${b.status.toLowerCase()}`}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
