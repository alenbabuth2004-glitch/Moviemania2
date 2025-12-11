const fallbackPoster =
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80';

const MovieDetailsModal = ({ movie, onClose }) => {
  if (!movie) return null;
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-3xl w-full mx-4 overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row">
          <img
            src={movie.poster_url || fallbackPoster}
            alt={movie.title}
            className="w-full md:w-1/3 object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = fallbackPoster;
            }}
          />
          <div className="p-6 space-y-3 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">{movie.title}</h3>
              <span className="text-sm px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-500/40">
                {movie.genre}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">{movie.description}</p>
            <p className="text-slate-200 font-semibold">Rating: ⭐ {Number(movie.rating).toFixed(1)}</p>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsModal;

