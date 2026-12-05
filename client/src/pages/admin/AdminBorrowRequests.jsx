
import { useState } from 'react';
import { api } from '../../api/client';
import { Empty, ErrorMessage, Loading } from '../../components/Feedback';
import { useFetch } from '../../hooks/useFetch';
import { formatDate } from '../../utils';

const ACTIONS = {
  PENDING: [['APPROVED', 'Approve'], ['REJECTED', 'Reject']],
  APPROVED: [['BORROWED', 'Mark borrowed'], ['RETURNED', 'Mark returned']],
  BORROWED: [['RETURNED', 'Mark returned']],
};

const STATUSES = [
  'PENDING',
  'APPROVED',
  'BORROWED',
  'RETURNED',
  'REJECTED',
];

export default function AdminBorrowRequests() {
  const { data, loading, error, reload } = useFetch('/borrow-requests');

  const [actionError, setActionError] = useState('');
  const [filter, setFilter] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const update = async (id, status) => {
    setActionError('');
    setUpdatingId(id);

    try {
      await api(`/borrow-requests/${id}`, {
        method: 'PATCH',
        body: { status },
      });

      reload();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const rows = data?.filter(
    (request) => !filter || request.status === filter
  ) ?? [];

  return (
    <main className="admin-requests-page">
      <div className="section-heading">
        <div>
          <span className="section-label">LIBRARY ADMINISTRATION</span>
          <h1>Borrow Requests</h1>
          <p>Review patron requests and manage book borrowing activity.</p>
        </div>
      </div>

      <section className="admin-request-controls">
        <div className="activity-heading">
          <div>
            <h2>All Requests</h2>
            <p className="muted">Filter requests by their current status.</p>
          </div>

          {data && (
            <span className="tag">
              {rows.length} {rows.length === 1 ? 'request' : 'requests'}
            </span>
          )}
        </div>

        <label className="request-filter">
          Filter by status
          <select
            className="input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </section>

      <ErrorMessage message={actionError} />

      {loading && <Loading />}
      <ErrorMessage message={error} />

      {data && !rows.length && (
        <Empty text="No borrow requests match this selection." />
      )}

      {rows.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patron</th>
                <th>Book</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Fine (KES)</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((request) => (
                <tr key={request.id}>
                  <td>
                    <strong>{request.user?.name || 'Unknown patron'}</strong>
                  </td>

                  <td>{request.book?.title || 'Unknown book'}</td>

                  <td>
                    <span className={`badge ${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </td>

                  <td>{formatDate(request.dueDate)}</td>

                  <td>
                    {request.fineAmount > 0
                      ? request.fineAmount
                      : '—'}
                  </td>

                  <td>
                    <div className="actions">
                      {(ACTIONS[request.status] || []).map(
                        ([status, label]) => (
                          <button
                            key={status}
                            type="button"
                            className="btn small"
                            onClick={() => update(request.id, status)}
                            disabled={updatingId === request.id}
                          >
                            {updatingId === request.id
                              ? 'Updating...'
                              : label}
                          </button>
                        )
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
