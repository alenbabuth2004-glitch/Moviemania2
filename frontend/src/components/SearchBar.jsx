const SearchBar = ({ value, onChange }) => (
  <div className="flex items-center gap-3">
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      placeholder="Search by title or genre..."
    />
  </div>
);

export default SearchBar;

