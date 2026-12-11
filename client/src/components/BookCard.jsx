
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function BookCard({ book }) {
  const { has, add, remove } = useReadingList();
  const inList = has(book.id);

  return (
    <article className="card book-card">
      <div className="cover" aria-hidden="true">
        <span className="cover-mark">READ</span>
        <strong>DISCOVER</strong>
        <span className="cover-mark">GROW</span>
      </div>

      <span className="tag">
        {book.genre?.name || 'General'}
      </span>

      <h3>
        <Link to={`/books/${book.id}`}>
          {book.title}
        </Link>
      </h3>

      <p className="muted">{book.author}</p>

      <p className="muted small-text">
        {book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'} available
      </p>

      <button
        type="button"
        className={`btn ${inList ? 'secondary' : ''}`}
        onClick={() => (inList ? remove(book.id) : add(book))}
      >
        {inList ? 'Remove from list' : '+ Add to reading list'}
      </button>
    </article>
  );
}
