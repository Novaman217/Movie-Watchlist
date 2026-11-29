import type { Movie } from '../types/movie';

interface ListMoviesProps {
  movies: Movie[];
  onToggleWatched: (id: string) => void;
  onRemoveMovie: (id: string) => void;
  onMarkAllWatched: () => void;
  onClearAll: () => void;
}

export function ListMovies({
  movies,
  onToggleWatched,
  onRemoveMovie,
  onMarkAllWatched,
  onClearAll,
}: ListMoviesProps) {
  const watchedCount = movies.filter((movie) => movie.watched).length;
  const allWatched = movies.length > 0 && watchedCount === movies.length;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="text-sm text-slate-400">
          Watched:{' '}
          <strong className="text-emerald-400 font-semibold">
            {watchedCount} / {movies.length}
          </strong>
        </span>

        {movies.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllWatched}
              disabled={allWatched}
              className="rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-40 disabled:pointer-events-none text-emerald-300 px-3 py-1.5 text-xs font-medium transition cursor-pointer"
            >
              Mark All Watched
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 px-3 py-1.5 text-xs font-medium transition cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {movies.length === 0 ? (
        <div className="text-center py-10 px-4 rounded-xl border border-dashed border-slate-800 bg-slate-950/50">
          <p className="text-slate-400 text-sm">No movies yet</p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {movies.map((movie) => (
            <li
              key={movie.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-slate-800/80 border border-slate-700/70 px-4 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={movie.watched}
                  onChange={() => onToggleWatched(movie.id)}
                  aria-label={`Mark ${movie.title} as watched`}
                  className="h-4 w-4 rounded accent-indigo-500 cursor-pointer shrink-0"
                />
                <span
                  className={`text-sm font-medium truncate ${
                    movie.watched
                      ? 'line-through text-slate-400'
                      : 'text-slate-100'
                  }`}
                >
                  {movie.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleWatched(movie.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    movie.watched
                      ? 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                      : 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                  }`}
                >
                  {movie.watched ? 'Mark Unwatched' : 'Mark Watched'}
                </button>

                <button
                  type="button"
                  onClick={() => onRemoveMovie(movie.id)}
                  className="rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 px-2.5 py-1 text-xs font-medium transition cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

