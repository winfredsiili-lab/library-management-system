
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

  if (loading) return <Loading text="Loading book..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!book) return <Empty text="Book not found." />;

  const submitReview = async (e) => {
    e.preventDefault();
    setFormError('');
    setSaved('');

    try {
      await api(`/books/${id}/reviews`, {
        method: 'POST',
        body: {
          rating: Number(rating),
          ...(comment.trim() && { comment: comment.trim() }),
        },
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
    <main className="book-detail-page">
      <Link to="/" className="back-link">
        ← Back to catalogue
      </Link>

      <article className="detail book-detail">
        <div className="cover big" aria-hidden="true">
          <span className="cover-mark">READ</span>
          <strong>DISCOVER</strong>
          <span className="cover-mark">GROW</span>
        </div>

        <div className="detail-content">
          <span className="tag">
            {book.genre?.name || 'General'}
          </span>

          <h1>{book.title}</h1>

          <p className="book-author">
            By {book.author}
          </p>

          {book.publishedYear && (
            <p className="muted">Published {book.publishedYear}</p>
          )}

          {book.isbn && (
            <p className="muted small-text">ISBN: {book.isbn}</p>
          )}

          <div className="book-availability">
            <strong>{book.totalCopies}</strong>
            <span>
              {book.totalCopies === 1 ? 'copy' : 'copies'} in the library
            </span>
          </div>

          {summary?.averageRating != null && (
            <p className="rating-summary">
              <span className="stars">
                {stars(summary.averageRating)}
              </span>
              <strong>{summary.averageRating}/5</strong>
              <span className="muted">
                ({summary.count} reviews)
              </span>
            </p>
          )}

          <button
            type="button"
            className={`btn ${inList ? 'secondary' : ''}`}
            onClick={() => (inList ? remove(book.id) : add(book))}
          >
            {inList ? 'Remove from reading list' : '+ Add to reading list'}
          </button>
        </div>
      </article>

      <section className="reviews-section">
        <div className="section-heading">
          <div>
            <span className="section-label">COMMUNITY FEEDBACK</span>
            <h2>Reader reviews</h2>
            <p>See what other readers think about this book.</p>
          </div>
        </div>

        {reviews.loading && <Loading text="Loading reviews..." />}
        {reviews.error && <ErrorMessage message={reviews.error} />}

        {!reviews.loading &&
          !reviews.error &&
          !summary?.data?.length && (
            <Empty text="No reviews yet. Be the first to review this book!" />
          )}

        {summary?.data?.map((r) => (
          <article className="review" key={r.id}>
            <div className="review-header">
              <strong>{r.user?.name || 'Library member'}</strong>
              <span className="stars">{stars(r.rating)}</span>
            </div>

            <span className="muted small-text">
              {formatDate(r.createdAt)}
            </span>

            {r.comment && <p>{r.comment}</p>}
          </article>
        ))}

        {user ? (
          <form className="form review-form" onSubmit={submitReview}>
            <h3>Share your review</h3>
            <p className="muted small-text">
              You can review books you have borrowed.
            </p>

            <label>
              Your rating
              <select
                className="input"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} — {stars(n)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Your comments (optional)
              <textarea
                className="input"
                rows="4"
                maxLength="500"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What did you think about this book?"
              />
            </label>

            <ErrorMessage message={formError} />
            <Notice message={saved} />

            <button className="btn" type="submit">
              Submit review
            </button>
          </form>
        ) : (
          <p className="muted">
            <Link to="/login">Log in</Link> to leave a review.
          </p>
        )}
      </section>
    </main>
  );
}
