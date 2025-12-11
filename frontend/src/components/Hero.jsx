const featured = [
  {
    title: 'Inception',
    tagline: 'Dream within a dream.',
    img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
  },
  {
    title: 'Interstellar',
    tagline: 'Go beyond the stars.',
    img: 'https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
  },
  {
    title: 'Spirited Away',
    tagline: 'A magical journey awaits.',
    img: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
  },
];

const Hero = () => (
  <section className="bg-gradient-to-br from-slate-900 via-slate-950 to-black border-b border-slate-800">
    <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-8 items-center">
      <div>
        <p className="uppercase tracking-[0.2em] text-indigo-300 text-xs mb-3">MovieMania</p>
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
          Dive into Cinematic Worlds
        </h1>
        <p className="text-slate-300 max-w-xl mb-6">
          Discover, track, and review your favorite films. Fetch live data, browse curated picks, and
          build your personal watchlist — all in one place.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#movies"
            className="px-5 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-md text-sm font-semibold transition-colors"
          >
            Explore Movies
          </a>
          <a
            href="#feedback"
            className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-sm font-semibold transition-colors"
          >
            Leave a Review
          </a>
        </div>
      </div>
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-xl border border-slate-800 shadow-2xl shadow-indigo-900/30">
          <iframe
            className="w-full h-64 md:h-72"
            src="https://www.youtube.com/embed/EXeTwQWrcwY"
            title="Featured Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {featured.map((item) => (
            <div
              key={item.title}
              className="min-w-[180px] bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hover:-translate-y-1 transition transform duration-200"
            >
              <img src={item.img} alt={item.title} className="h-28 w-full object-cover" loading="lazy" />
              <div className="p-3">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-slate-400">{item.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

