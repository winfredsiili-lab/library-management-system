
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
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">YOUR COMMUNITY LIBRARY</span>

          <h1>
            Discover stories.
            <br />
            Unlock knowledge.
          </h1>

          <p>
            Explore our collection, find your next favourite book,
            and create a space to learn, grow and achieve.
          </p>

          <a href="#catalogue" className="hero-button">
            Explore the collection <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="book-illustration">
            <span>READ</span>
            <strong>LEARN</strong>
            <span>GROW</span>
          </div>
        </div>
      </section>

      <section className="catalogue-section" id="catalogue">
        <div className="section-heading">
          <div>
            <span className="section-label">FIND YOUR NEXT READ</span>
            <h2>Explore our collection</h2>
            <p>
              Search, browse and discover books across different genres.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <SearchBar
            onSearch={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />

          <select
            className="input"
            value={genreId}
            onChange={(e) => {
              setGenreId(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by genre"
          >
            <option value="">All genres</option>
            {genres?.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <BookGrid
          genreId={genreId}
          search={search}
          page={page}
          onPageChange={setPage}
        />
      </section>

      <section className="community-banner">
        <div>
          <span className="section-label">LEARNING FOR EVERYONE</span>
          <h2>Knowledge opens doors.</h2>
          <p>
            Supporting inclusive and equitable quality education
            through access to books and learning spaces.
          </p>
        </div>

        <span className="sdg-number">SDG 04</span>
      </section>
    </main>
  );
}
