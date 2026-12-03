import { useFetch } from '../hooks/useFetch';
import BookCard from './BookCard';
import { Empty, ErrorMessage, Loading } from './Feedback';

export default function BookGrid({ genreId, search, page, onPageChange }) {
  const params = new URLSearchParams({ page: String(page), limit: '12' });
  if (genreId) params.set('genreId', genreId);
  if (search) params.set('search', search);

  const { data, loading, error } = useFetch(`/books?${params}`);

  if (loading) return <Loading text="Loading books…" />;
  if (error) return <ErrorMessage message={error} />;
  if (!data?.data.length) return <Empty text="No books match your search. Try a different word or genre." />;

  const { totalPages, total } = data.meta;
  return (
    <>
      <p className="muted">{total} {total === 1 ? 'book' : 'books'} found</p>
      <div className="grid">
        {data.data.map((book) => <BookCard key={book.id} book={book} />)}
      </div>
      {totalPages > 1 && (
        <div className="pager">
          <button className="btn secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button className="btn secondary" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
        </div>
      )}
    </>
  );
}
