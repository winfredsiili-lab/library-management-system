import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { Empty } from '../components/Feedback';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { list, remove, clear } = useReadingList();
  const [results, setResults] = useState([]); // [{ id, title, ok, message }]
  const [busy, setBusy] = useState(false);

  // One borrow request per book. Failures (e.g. already requested) are shown per book.
  const submit = async () => {
    setBusy(true);
    const outcome = [];
    for (const book of list) {
      try {
        await api('/borrow-requests', { method: 'POST', body: { bookId: book.id } });
        outcome.push({ id: book.id, title: book.title, ok: true, message: 'Request sent' });
        remove(book.id);
      } catch (err) {
        outcome.push({ id: book.id, title: book.title, ok: false, message: err.message });
      }
    }
    setResults(outcome);
    setBusy(false);
  };

  return (
    <>
      <h1>My reading list</h1>
      {!list.length && !results.length && (
        <Empty text="Your list is empty. Browse the catalog and add books you want to read." />
      )}

      {list.length > 0 && (
        <>
          <ul className="rows">
            {list.map((b) => (
              <li key={b.id}>
                <span><Link to={`/books/${b.id}`}>{b.title}</Link> <span className="muted">— {b.author}</span></span>
                <button className="btn small secondary" onClick={() => remove(b.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="actions">
            <button className="btn" onClick={submit} disabled={busy}>
              {busy ? 'Sending…' : `Request to borrow (${list.length})`}
            </button>
            <button className="btn secondary" onClick={clear} disabled={busy}>Clear list</button>
          </div>
        </>
      )}

      {results.length > 0 && (
        <section>
          <h2>Results</h2>
          <ul className="rows">
            {results.map((r) => (
              <li key={r.id} className={r.ok ? 'ok' : 'bad'}>
                <span>{r.title}</span><span>{r.ok ? '✓ ' : '✗ '}{r.message}</span>
              </li>
            ))}
          </ul>
          <Link to="/my-activity">Track your requests →</Link>
        </section>
      )}
    </>
  );
}
