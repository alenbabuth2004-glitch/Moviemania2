import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieGrid from './components/MovieGrid';
import MovieForm from './components/MovieForm';
import MovieDetailsModal from './components/MovieDetailsModal';
import ReviewForm from './components/ReviewForm';
import SearchBar from './components/SearchBar';
import { api } from './api';

const HomePage = ({
  movies,
  loading,
  search,
  setSearch,
  onView,
  onEdit,
  onDelete,
  editMovie,
  onUpdateMovie,
  updating,
  suggestions,
  fetchSuggestions,
}) => (
  <main className="space-y-10">
    <Hero />
    <section id="movies" className="max-w-6xl mx-auto px-4 space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-indigo-300 mb-1">Browse</p>
          <h2 className="text-2xl font-bold text-white">Movie Library</h2>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {editMovie && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-white">Edit: {editMovie.title}</h3>
            <button
              onClick={() => onEdit(null)}
              className="text-sm text-slate-300 hover:text-white underline"
            >
              Cancel
            </button>
          </div>
          <MovieForm
            mode="edit"
            initialData={editMovie}
            onSubmit={onUpdateMovie}
            loading={updating}
          />
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-300">{movies.length} results</p>
        <button
          onClick={() => fetchSuggestions(search || 'popular')}
          className="text-sm px-3 py-2 rounded-md border border-slate-700 hover:border-indigo-400 hover:text-indigo-200 transition"
        >
          Fetch external picks
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-white">External suggestions</h4>
            <button onClick={() => fetchSuggestions('')} className="text-xs text-slate-300 underline">
              Clear
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {suggestions.map((item, idx) => (
              <div key={`${item.title}-${idx}`} className="border border-slate-800 rounded-lg p-3 bg-slate-950">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-slate-400">{item.genre}</p>
                <p className="text-xs text-slate-300 h-10 overflow-hidden text-ellipsis">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-10 text-slate-400">Loading movies...</div>
      ) : (
        <MovieGrid movies={movies} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      )}
    </section>
  </main>
);

const AddMoviePage = ({ onCreate, creating }) => (
  <main className="max-w-5xl mx-auto px-4 py-10 space-y-4">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
      <p className="text-xs uppercase tracking-[0.2em] text-indigo-300">Add Movie</p>
      <h2 className="text-2xl font-bold text-white">Submit a new title</h2>
      <MovieForm onSubmit={onCreate} loading={creating} />
    </div>
  </main>
);

const ReviewsPage = () => (
  <main className="max-w-5xl mx-auto px-4 py-10">
    <ReviewForm />
  </main>
);

const AppShell = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [editMovie, setEditMovie] = useState(null);
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchMovies = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/movies');
      setMovies(res.data);
    } catch (err) {
      console.error('Load movies failed', err);
      setError('Could not load movies. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return movies.filter(
      (m) => m.title.toLowerCase().includes(term) || m.genre.toLowerCase().includes(term)
    );
  }, [search, movies]);

  const handleCreate = async (payload) => {
    setCreating(true);
    try {
      const res = await api.post('/movies', payload);
      setMovies((prev) => [res.data, ...prev]);
      navigate('/');
    } catch {
      setError('Failed to add movie');
    } finally {
      setCreating(false);
    }
  };

  const handleUpdate = async (payload) => {
    if (!editMovie) return;
    setUpdating(true);
    try {
      await api.put(`/movies/${editMovie.id}`, payload);
      setMovies((prev) => prev.map((m) => (m.id === editMovie.id ? { ...m, ...payload } : m)));
      setEditMovie(null);
    } catch {
      setError('Failed to update movie');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    try {
      await api.delete(`/movies/${id}`);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch {
      setError('Failed to delete movie');
    }
  };

  const fetchSuggestions = async (query) => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await api.get('/movies/enrich/search', { params: { q: query } });
      setSuggestions(res.data);
    } catch {
      setSuggestions([]);
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-100 px-4 py-2 text-center">
          {error}
        </div>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              movies={filtered}
              loading={loading}
              search={search}
              setSearch={setSearch}
              onView={setSelectedMovie}
              onEdit={setEditMovie}
              onDelete={handleDelete}
              editMovie={editMovie}
              onUpdateMovie={handleUpdate}
              updating={updating}
              suggestions={suggestions}
              fetchSuggestions={fetchSuggestions}
            />
          }
        />
        <Route path="/add" element={<AddMoviePage onCreate={handleCreate} creating={creating} />} />
        <Route path="/reviews" element={<ReviewsPage />} />
      </Routes>
      <MovieDetailsModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      <footer className="text-center text-xs text-slate-500 py-6">MovieMania • Local stack demo</footer>
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);

export default App;
