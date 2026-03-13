import { useState, useReducer, useCallback, useMemo } from 'react';
import SearchBar from './components/SearchBar';
import Gallery from './components/Gallery';
import useFetchPhotos from './hooks/useFetchPhotos';
import {
  favouriteReducer,
  initialState,
  TOGGLE_FAVOURITE,
} from './reducers/favouriteReducer';

function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState('');
  const [favourites, dispatch] = useReducer(favouriteReducer, initialState);

  // useCallback prevents unnecessary re-renders of SearchBar
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  // useMemo memoizes filtered results so they are only recalculated
  // when photos or searchTerm change
  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  const handleToggleFavourite = useCallback((photo) => {
    dispatch({ type: TOGGLE_FAVOURITE, payload: photo });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-8">
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Photo Gallery
        </h1>
        <p className="text-center text-gray-400 mt-2 text-sm">
          Browse, search & save your favourite photos
        </p>
      </header>

      <SearchBar onSearch={handleSearch} />

      <Gallery
        filteredPhotos={filteredPhotos}
        favourites={favourites}
        onToggleFavourite={handleToggleFavourite}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default App;
