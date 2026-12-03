import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'readingList';
const ReadingListContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      return state.some((b) => b.id === action.book.id) ? state : [...state, action.book];
    case 'REMOVE_BOOK':
      return state.filter((b) => b.id !== action.id);
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
}

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [list, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  }, [list]);

  const value = {
    list,
    count: list.length,
    has: (id) => list.some((b) => b.id === id),
    // Only keep what the list needs, not the whole API object.
    add: (book) => dispatch({ type: 'ADD_BOOK', book: { id: book.id, title: book.title, author: book.author } }),
    remove: (id) => dispatch({ type: 'REMOVE_BOOK', id }),
    clear: () => dispatch({ type: 'CLEAR_LIST' }),
  };

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>;
}

export const useReadingList = () => useContext(ReadingListContext);
