import MovieCard from './MovieCard';

const MovieGrid = ({ movies, onView, onEdit, onDelete }) => {
  if (!movies.length) {
    return (
      <div className="text-center text-slate-400 border border-dashed border-slate-700 rounded-lg p-6">
        No movies found. Try adding one!
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default MovieGrid;

