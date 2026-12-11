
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
    <main className="bg-cream">
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-900 text-white">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-forest-700/40 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-forest-500/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest-100">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Your community library
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Every book opens a{' '}
              <span className="text-emerald-300">new world.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-forest-100/80">
              Discover stories, explore new ideas and unlock your potential.
              Your next great read starts here.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#catalogue"
                className="rounded-xl bg-white px-7 py-4 text-sm font-bold text-forest-900 shadow-lg transition hover:-translate-y-1 hover:bg-forest-50"
              >
                Explore the collection <span aria-hidden="true">→</span>
              </a>

              <a
                href="#community"
                className="rounded-xl border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Our community
              </a>
            </div>

            <div className="mt-14 grid max-w-md grid-cols-2 gap-8 border-t border-white/15 pt-7">
              <div>
                <p className="text-3xl font-bold">Read.</p>
                <p className="mt-1 text-sm text-forest-100/70">
                  Discover something new
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold">Grow.</p>
                <p className="mt-1 text-sm text-forest-100/70">
                  Build your knowledge
                </p>
              </div>
            </div>
          </div>

          {/* Decorative book composition */}
          <div className="relative mx-auto hidden h-[430px] w-full max-w-lg items-center justify-center lg:flex">
            <div className="absolute h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute h-[420px] w-[420px] rounded-full border border-white/10" />

            <div className="relative flex h-72 w-52 -rotate-12 flex-col justify-between rounded-r-2xl rounded-l-md bg-emerald-200 p-7 text-forest-900 shadow-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.3em]">
                The art of
              </span>
              <div>
                <p className="text-4xl font-black leading-tight">Learning</p>
                <div className="mt-4 h-1 w-16 bg-forest-700" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest">
                Read • Explore • Grow
              </span>
            </div>

            <div className="absolute right-3 top-12 flex h-56 w-40 rotate-12 flex-col justify-between rounded-r-xl bg-amber-200 p-5 text-amber-950 shadow-xl">
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Stories
              </span>
              <p className="text-3xl font-black leading-tight">
                Beyond the pages
              </p>
              <span className="text-xs font-semibold">Volume 01</span>
            </div>

            <div className="absolute bottom-5 left-4 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-sm font-bold">A place to discover</p>
              <p className="mt-1 text-xs text-forest-100/70">
                Knowledge for everyone
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section
        id="catalogue"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 sm:px-10 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-forest-600">
              Find your next read
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Explore our collection
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-500">
              From timeless classics to fresh perspectives, find books that
              inspire curiosity and encourage lifelong learning.
            </p>
          </div>

          <span className="w-fit rounded-full bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-700">
            Discover. Read. Repeat.
          </span>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_240px] md:items-center">
            <div className="min-w-0">
              <SearchBar
                onSearch={(value) => {
                  setSearch(value);
                  setPage(1);
                }}
              />
            </div>

            <select
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20"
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
        </div>

        <div className="mt-10">
          <BookGrid
            genreId={genreId}
            search={search}
            page={page}
            onPageChange={setPage}
          />
        </div>
      </section>

      {/* Community / SDG */}
      <section id="community" className="px-6 pb-20 sm:px-10 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-forest-800 px-8 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                Learning for everyone
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Knowledge opens doors.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-forest-100/80">
                We believe everyone deserves access to knowledge and
                opportunities to learn. Together, we support inclusive and
                equitable quality education.
              </p>
            </div>

            <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl bg-emerald-400 text-center text-forest-950 shadow-xl">
              <span className="text-3xl font-black">04</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">
                Quality education
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
