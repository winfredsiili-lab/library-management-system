import { useEffect, useState } from 'react';

// Waits 400 ms after the last keystroke before calling onSearch.
export default function SearchBar({ onSearch, placeholder = 'Search by title or author…' }) {
  const [text, setText] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => onSearch(text.trim()), 400);
    return () => clearTimeout(timer);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <input
      type="search"
      className="input grow"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder={placeholder}
      aria-label="Search books"
    />
  );
}
