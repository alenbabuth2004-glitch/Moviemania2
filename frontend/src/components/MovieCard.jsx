const fallbackPoster =
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80';

const MovieCard = ({ movie, onView, onEdit, onDelete }) => (
  <article className="group relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-200">
    <div className="relative">
      <img
        src={movie.poster_url || fallbackPoster}
        alt={movie.title}
        loading="lazy"
        className="h-56 w-full object-cover"
        onError={(e) => {
          e.currentTarget.src = fallbackPoster;
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <button
        onClick={() => onView(movie)}
        className="absolute bottom-3 left-3 px-3 py-1 text-xs font-semibold bg-white/10 border border-white/30 backdrop-blur rounded-full text-white hover:bg-white/20"
      >
        View
      </button>
    </div>
    <div className="p-4 space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">{movie.title}</h3>
        <span className="text-xs px-2 py-1 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/40">
          {movie.genre}
        </span>
      </div>
      <p className="text-sm text-slate-400 h-10 overflow-hidden text-ellipsis">
        {movie.description}
      </p>
      <div className="flex items-center justify-between pt-2 text-sm text-slate-300">
        <span className="font-semibold">⭐ {Number(movie.rating || 0).toFixed(1)}</span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(movie)}
            className="text-xs px-3 py-1 rounded-md border border-slate-700 hover:border-indigo-400 hover:text-indigo-200 transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(movie.id)}
            className="text-xs px-3 py-1 rounded-md border border-slate-700 hover:border-red-500 hover:text-red-300 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </article>
);

export default MovieCard;

