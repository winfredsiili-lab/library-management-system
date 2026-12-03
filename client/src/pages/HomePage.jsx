import { useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';
import { useFetch } from '../hooks/useFetch';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [page, setPage] = useState(1);
  const { data: genres } = useFetch('/genres');

  return (
    <>
      <section className="hero">
        <h1>Knowledge should be within everyone's reach</h1>
        <p>
          Find a book, reserve it, and book a quiet place to study, free for the whole community.
          Built for UN SDG 4: inclusive and equitable quality education.
        </p>
      </section>

      <div className="toolbar">
        <SearchBar onSearch={(value) => { setSearch(value); setPage(1); }} />
        <select
          className="input"
          value={genreId}
          onChange={(e) => { setGenreId(e.target.value); setPage(1); }}
          aria-label="Filter by genre"
        >
          <option value="">All genres</option>
          {genres?.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>

      <BookGrid genreId={genreId} search={search} page={page} onPageChange={setPage} />
    </>
  );
}
