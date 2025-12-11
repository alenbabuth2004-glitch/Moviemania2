import { NavLink } from 'react-router-dom';
import { FaFilm, FaPlusCircle, FaStar } from 'react-icons/fa';

const linkClass =
  'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors';

const Navbar = () => (
  <nav className="bg-slate-900/60 backdrop-blur border-b border-slate-800">
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-indigo-300 font-bold text-lg">
        <FaFilm />
        <span>MovieMania</span>
      </div>
      <div className="flex items-center gap-1">
        <NavLink to="/" className={linkClass}>
          <FaFilm /> Home
        </NavLink>
        <NavLink to="/add" className={linkClass}>
          <FaPlusCircle /> Add Movie
        </NavLink>
        <NavLink to="/reviews" className={linkClass}>
          <FaStar /> Reviews
        </NavLink>
      </div>
    </div>
  </nav>
);

export default Navbar;

