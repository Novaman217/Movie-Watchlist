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
    <div>
      <div>
        <div>
          <h1>
            Movie Watchlist
          </h1>
          <p>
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