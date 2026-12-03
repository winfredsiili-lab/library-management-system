import { useState } from 'react';
import { api } from '../../api/client';
import { Empty, ErrorMessage, Loading } from '../../components/Feedback';
import { useFetch } from '../../hooks/useFetch';
import { formatDate } from '../../utils';

// Which next statuses a librarian can choose for each current status.
const ACTIONS = {
  PENDING: [['APPROVED', 'Approve'], ['REJECTED', 'Reject']],
  APPROVED: [['BORROWED', 'Mark borrowed'], ['RETURNED', 'Mark returned']],
  BORROWED: [['RETURNED', 'Mark returned']],
};

export default function AdminBorrowRequests() {
  const { data, loading, error, reload } = useFetch('/borrow-requests');
  const [actionError, setActionError] = useState('');
  const [filter, setFilter] = useState('');

  const update = async (id, status) => {
    setActionError('');
    try {
      await api(`/borrow-requests/${id}`, { method: 'PATCH', body: { status } });
      reload();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const rows = data?.filter((r) => !filter || r.status === filter) ?? [];

  return (
    <>
      <h1>Borrow requests</h1>
      <select className="input" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
        <option value="">All statuses</option>
        {['PENDING', 'APPROVED', 'BORROWED', 'RETURNED', 'REJECTED'].map((s) => <option key={s}>{s}</option>)}
      </select>
      <ErrorMessage message={actionError} />
      {loading && <Loading />}
      <ErrorMessage message={error} />
      {data && !rows.length && <Empty text="No requests to show." />}
      {rows.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patron</th><th>Book</th><th>Status</th><th>Due</th><th>Fine (KES)</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.user?.name}</td>
                  <td>{r.book?.title}</td>
                  <td><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
                  <td>{formatDate(r.dueDate)}</td>
                  <td>{r.fineAmount > 0 ? r.fineAmount : '—'}</td>
                  <td className="actions">
                    {(ACTIONS[r.status] || []).map(([status, label]) => (
                      <button key={status} className="btn small" onClick={() => update(r.id, status)}>{label}</button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
