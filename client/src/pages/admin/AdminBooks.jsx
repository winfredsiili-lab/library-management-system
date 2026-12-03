import { useState } from 'react';
import { api } from '../../api/client';
import { Empty, ErrorMessage, Loading, Notice } from '../../components/Feedback';
import { useFetch } from '../../hooks/useFetch';

const EMPTY = { title: '', author: '', isbn: '', publishedYear: '', totalCopies: 1, genreId: '' };

export default function AdminBooks() {
  const books = useFetch('/books?limit=100');
  const { data: genres } = useFetch('/genres');
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const create = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    const body = {
      title: form.title.trim(),
      author: form.author.trim(),
      totalCopies: Number(form.totalCopies),
      genreId: Number(form.genreId),
      ...(form.isbn.trim() && { isbn: form.isbn.trim() }),
      ...(form.publishedYear && { publishedYear: Number(form.publishedYear) }),
    };
    try {
      await api('/books', { method: 'POST', body });
      setForm(EMPTY);
      setMessage('Book added.');
      books.reload();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (book) => {
    if (!window.confirm(`Delete "${book.title}"?`)) return;
    setError('');
    setMessage('');
    try {
      await api(`/books/${book.id}`, { method: 'DELETE' });
      setMessage('Book deleted.');
      books.reload();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1>Manage books</h1>
      <form className="form" onSubmit={create}>
        <h2>Add a book</h2>
        <div className="row">
          <label className="grow">Title<input className="input" required value={form.title} onChange={set('title')} /></label>
          <label className="grow">Author<input className="input" required value={form.author} onChange={set('author')} /></label>
        </div>
        <div className="row">
          <label className="grow">ISBN (optional)<input className="input" value={form.isbn} onChange={set('isbn')} /></label>
          <label className="grow">Year (optional)<input className="input" type="number" min="0" value={form.publishedYear} onChange={set('publishedYear')} /></label>
          <label className="grow">Copies<input className="input" type="number" min="1" required value={form.totalCopies} onChange={set('totalCopies')} /></label>
          <label className="grow">
            Genre
            <select className="input" required value={form.genreId} onChange={set('genreId')}>
              <option value="">Choose…</option>
              {genres?.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </label>
        </div>
        <ErrorMessage message={error} />
        <Notice message={message} />
        <button className="btn" type="submit">Add book</button>
      </form>

      <h2>All books</h2>
      {books.loading && <Loading />}
      <ErrorMessage message={books.error} />
      {books.data && !books.data.data.length && <Empty text="No books yet." />}
      {books.data?.data.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Title</th><th>Author</th><th>Genre</th><th>Copies</th><th /></tr></thead>
            <tbody>
              {books.data.data.map((b) => (
                <tr key={b.id}>
                  <td>{b.title}</td><td>{b.author}</td><td>{b.genre?.name}</td><td>{b.totalCopies}</td>
                  <td><button className="btn small danger" onClick={() => remove(b)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
