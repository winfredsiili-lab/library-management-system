import { Empty, ErrorMessage, Loading } from '../../components/Feedback';
import { useFetch } from '../../hooks/useFetch';
import { formatDate, formatTime } from '../../utils';

export default function AdminBookings() {
  const { data, loading, error } = useFetch('/bookings');

  return (
    <>
      <h1>Space bookings</h1>
      {loading && <Loading />}
      <ErrorMessage message={error} />
      {data && !data.length && <Empty text="No bookings yet." />}
      {data?.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Space</th><th>Patron</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
            <tbody>
              {data.map((b) => (
                <tr key={b.id}>
                  <td>{b.space?.name}</td>
                  <td>{b.user?.name}</td>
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
