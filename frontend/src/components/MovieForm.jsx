import { useEffect, useState } from 'react';

const emptyMovie = {
  title: '',
  genre: '',
  description: '',
  poster_url: '',
  rating: '',
};

const MovieForm = ({ mode = 'create', initialData = emptyMovie, onSubmit, loading }) => {
  const [form, setForm] = useState(initialData);

  useEffect(() => {
    setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <label className="text-sm font-semibold text-slate-200 space-y-2">
          Title
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Movie title"
          />
        </label>
        <label className="text-sm font-semibold text-slate-200 space-y-2">
          Genre
          <input
            required
            name="genre"
            value={form.genre}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="e.g. Action, Drama"
          />
        </label>
      </div>
      <label className="text-sm font-semibold text-slate-200 space-y-2 block">
        Description
        <textarea
          required
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Brief summary..."
        />
      </label>
      <div className="grid md:grid-cols-2 gap-4">
        <label className="text-sm font-semibold text-slate-200 space-y-2">
          Poster URL
          <input
            required
            name="poster_url"
            value={form.poster_url}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="https://image.tmdb.org/..."
          />
        </label>
        <label className="text-sm font-semibold text-slate-200 space-y-2">
          Rating (0-10)
          <input
            required
            type="number"
            name="rating"
            min="0"
            max="10"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="px-5 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-md font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Saving...' : mode === 'create' ? 'Add Movie' : 'Update Movie'}
      </button>
    </form>
  );
};

export default MovieForm;

