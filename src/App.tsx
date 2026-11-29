import { useState } from 'react';
import type { Movie } from './types/movie';
import { AddMovie } from './Components/AddMovie';
import { ListMovies } from './Components/ListMovies';

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const handleAddMovie = (title: string) => {
    const newMovie: Movie = {
      id: crypto.randomUUID(),
      title,
      watched: false,
    };

    setMovies((prevMovies) => [...prevMovies, newMovie]);
  };

  const handleToggleWatched = (id: string) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  const handleRemoveMovie = (id: string) => {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
  };

  const handleMarkAllWatched = () => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) => ({ ...movie, watched: true }))
    );
  };

  const handleClearAll = () => {
    setMovies([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4">
      <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Movie Watchlist
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Watched/Future Movies.
          </p>
        </div>

        <AddMovie onAddMovie={handleAddMovie} />

        <ListMovies
          movies={movies}
          onToggleWatched={handleToggleWatched}
          onRemoveMovie={handleRemoveMovie}
          onMarkAllWatched={handleMarkAllWatched}
          onClearAll={handleClearAll}
        />
      </div>
    </div>
  );
}

export default App;