import { useEffect, useState } from 'react';

const initial = {
  name: '',
  email: '',
  movieTitle: '',
  rating: '',
  comments: '',
};

const ReviewForm = () => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setCoords({ error: 'Location permission denied' })
    );
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name required';
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = 'Valid email required';
    if (!form.movieTitle.trim()) next.movieTitle = 'Movie title required';
    const ratingVal = Number(form.rating);
    if (Number.isNaN(ratingVal) || ratingVal < 1 || ratingVal > 10) next.rating = 'Rating 1-10';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log('Review submitted', form);
    setStatus('Thanks for your feedback!');
    setForm(initial);
  };

  return (
    <section id="feedback" className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-indigo-300 mb-1">Share your thoughts</p>
          <h2 className="text-2xl font-bold text-white">Movie Reviews</h2>
        </div>
        {coords && (
          <div className="text-right text-sm text-slate-300">
            {coords.error ? (
              <span>{coords.error}</span>
            ) : (
              <>
                <p className="font-semibold text-white">Your Location</p>
                <p>Lat: {coords.lat.toFixed(3)}</p>
                <p>Lng: {coords.lng.toFixed(3)}</p>
              </>
            )}
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-200 space-y-2 block">
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                placeholder="Jane Doe"
              />
            </label>
            {errors.name && <p className="text-xs text-red-300 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-200 space-y-2 block">
              Email
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                placeholder="you@example.com"
              />
            </label>
            {errors.email && <p className="text-xs text-red-300 mt-1">{errors.email}</p>}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-200 space-y-2 block">
              Movie Title Reviewed
              <input
                name="movieTitle"
                value={form.movieTitle}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                placeholder="Inception"
              />
            </label>
            {errors.movieTitle && <p className="text-xs text-red-300 mt-1">{errors.movieTitle}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-200 space-y-2 block">
              Rating (1-10)
              <input
                type="number"
                min="1"
                max="10"
                name="rating"
                value={form.rating}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </label>
            {errors.rating && <p className="text-xs text-red-300 mt-1">{errors.rating}</p>}
          </div>
        </div>
        <label className="text-sm font-semibold text-slate-200 space-y-2 block">
          Comments
          <textarea
            name="comments"
            value={form.comments}
            onChange={handleChange}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 h-24 focus:ring-2 focus:ring-indigo-400"
            placeholder="What did you love or hate?"
          />
        </label>
        <button
          type="submit"
          className="px-5 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-md font-semibold transition-colors"
        >
          Submit Review
        </button>
        {status && <p className="text-sm text-green-300">{status}</p>}
      </form>
    </section>
  );
};

export default ReviewForm;

