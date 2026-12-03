import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { Empty, ErrorMessage, Loading, Notice } from '../components/Feedback';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';
import { useFetch } from '../hooks/useFetch';
import { formatDate, stars } from '../utils';

export default function BookDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { has, add, remove } = useReadingList();
  const { data: book, loading, error } = useFetch(`/books/${id}`);
  const reviews = useFetch(`/books/${id}/reviews`);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [saved, setSaved] = useState('');

  if (loading) return <Loading text="Loading book…" />;
  if (error) return <ErrorMessage message={error} />;

  const submitReview = async (e) => {
    e.preventDefault();
    setFormError('');
    setSaved('');
    try {
      await api(`/books/${id}/reviews`, {
        method: 'POST',
        body: { rating: Number(rating), ...(comment.trim() && { comment: comment.trim() }) },
      });
      setSaved('Thanks! Your review was saved.');
      setComment('');
      reviews.reload();
    } catch (err) {
      setFormError(err.message);
    }
  };

  const inList = has(book.id);
  const summary = reviews.data;

  return (
    <article>
      <Link to="/">← Back to catalog</Link>
      <div className="detail">
        <div className="cover big" aria-hidden="true">📖</div>
        <div>
          <span className="tag">{book.genre?.name}</span>
          <h1>{book.title}</h1>
          <p className="muted">by {book.author}{book.publishedYear ? ` · ${book.publishedYear}` : ''}</p>
          {book.isbn && <p className="muted small-text">ISBN {book.isbn}</p>}
          <p>{book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'} in the library</p>
          {summary?.averageRating != null && (
            <p aria-label={`Average rating ${summary.averageRating} out of 5`}>
              <span className="stars">{stars(summary.averageRating)}</span> {summary.averageRating} ({summary.count})
            </p>
          )}
          <button className={`btn ${inList ? 'secondary' : ''}`} onClick={() => (inList ? remove(book.id) : add(book))}>
            {inList ? 'Remove from reading list' : '+ Add to reading list'}
          </button>
        </div>
      </div>

      <section>
        <h2>Reviews</h2>
        {reviews.loading && <Loading text="Loading reviews…" />}
        {reviews.error && <ErrorMessage message={reviews.error} />}
        {!reviews.loading && !reviews.error && !summary?.data.length && <Empty text="No reviews yet. Be the first!" />}
        {summary?.data.map((r) => (
          <div className="review" key={r.id}>
            <strong>{r.user?.name}</strong> <span className="stars">{stars(r.rating)}</span>
            <span className="muted small-text"> · {formatDate(r.createdAt)}</span>
            {r.comment && <p>{r.comment}</p>}
          </div>
        ))}

        {user ? (
          <form className="form" onSubmit={submitReview}>
            <h3>Rate this book</h3>
            <p className="muted small-text">You can review books you have borrowed.</p>
            <label>
              Rating
              <select className="input" value={rating} onChange={(e) => setRating(e.target.value)}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} — {stars(n)}</option>)}
              </select>
            </label>
            <label>
              Comment (optional)
              <textarea className="input" rows="3" maxLength="500" value={comment} onChange={(e) => setComment(e.target.value)} />
            </label>
            <ErrorMessage message={formError} />
            <Notice message={saved} />
            <button className="btn" type="submit">Submit review</button>
          </form>
        ) : (
          <p className="muted"><Link to="/login">Log in</Link> to leave a review.</p>
        )}
      </section>
    </article>
  );
}
