import { useState, FormEvent } from 'react';

interface AddMovieProps {
  onAddMovie: (title: string) => void;
}

export function AddMovie({ onAddMovie }: AddMovieProps) {
  const [title, setTitle] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a movie title.');
      return;
    }

    onAddMovie(trimmedTitle);
    setTitle('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6" noValidate>
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="Enter a movie title..."
          aria-label="Movie title"
          className="flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white transition cursor-pointer"
        >
          Add Movie
        </button>
      </div>

      {error && (
        <p className="mt-2 text-sm text-rose-400" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}