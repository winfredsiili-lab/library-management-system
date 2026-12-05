
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { Empty } from '../components/Feedback';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { list, remove, clear } = useReadingList();
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    const outcome = [];

    for (const book of list) {
      try {
        await api('/borrow-requests', {
          method: 'POST',
          body: { bookId: book.id },
        });

        outcome.push({
          id: book.id,
          title: book.title,
          ok: true,
          message: 'Request sent successfully',
        });

        remove(book.id);
      } catch (err) {
        outcome.push({
          id: book.id,
          title: book.title,
          ok: false,
          message: err.message,
        });
      }
    }

    setResults(outcome);
    setBusy(false);
  };

  return (
    <main className="reading-list-page">
      <div className="section-heading">
        <div>
          <span className="section-label">YOUR PERSONAL COLLECTION</span>
          <h1>My Reading List</h1>
          <p>Keep track of the books you want to read next.</p>
        </div>
      </div>

      {!list.length && !results.length && (
        <Empty text="Your reading list is empty. Browse the catalogue and add books you want to read." />
      )}

      {list.length > 0 && (
        <section className="reading-list-section">
          <div className="activity-heading">
            <h2>Saved Books</h2>
            <span className="tag">{list.length} {list.length === 1 ? 'book' : 'books'}</span>
          </div>

          <ul className="rows">
            {list.map((book) => (
              <li key={book.id}>
                <div className="reading-book-info">
                  <Link to={`/books/${book.id}`}>
                    <strong>{book.title}</strong>
                  </Link>
                  <span className="muted">by {book.author}</span>
                </div>

                <button
                  type="button"
                  className="btn small secondary"
                  onClick={() => remove(book.id)}
                  disabled={busy}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="actions">
            <button
              type="button"
              className="btn"
              onClick={submit}
              disabled={busy || !list.length}
            >
              {busy ? 'Sending requests...' : `Request to borrow (${list.length})`}
            </button>

            <button
              type="button"
              className="btn secondary"
              onClick={clear}
              disabled={busy}
            >
              Clear list
            </button>
          </div>
        </section>
      )}

      {results.length > 0 && (
        <section className="reading-results">
          <div className="section-heading">
            <div>
              <span className="section-label">REQUEST SUMMARY</span>
              <h2>Borrow Request Results</h2>
            </div>
          </div>

          <ul className="rows">
            {results.map((result) => (
              <li key={result.id} className={result.ok ? 'ok' : 'bad'}>
                <strong>{result.title}</strong>
                <span>
                  {result.ok ? '✓ ' : '✕ '}
                  {result.message}
                </span>
              </li>
            ))}
          </ul>

          <Link to="/my-activity">
            Track your borrow requests →
          </Link>
        </section>
      )}
    </main>
  );
}
