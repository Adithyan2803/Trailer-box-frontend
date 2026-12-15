import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaPlay, FaSearch, FaStar } from "react-icons/fa";
import Navbar from "../Navbar/Navbar";

const MovieGridPage = ({
  badge,
  title,
  subtitle,
  listEndpoint,
  detailEndpointPrefix,
  listDataKey,
  detailRoute,
  accent = "amber",
}) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchMovies() {
      try {
        const result = await axios.get(listEndpoint);
        const items = listDataKey ? result.data?.[listDataKey] : result.data;
        setMovies(Array.isArray(items) ? items : []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMovies();
  }, [listEndpoint, listDataKey]);

  const visibleMovies = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? movies.filter((m) =>
          `${m.name || ""} ${m.director || ""} ${m.cast || ""}`
            .toLowerCase()
            .includes(q)
        )
      : [...movies];

    if (sortBy === "rating") {
      filtered.sort(
        (a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0)
      );
    } else if (sortBy === "year") {
      filtered.sort(
        (a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0)
      );
    }
    return filtered;
  }, [movies, query, sortBy]);

  const openTrailer = async (movieId) => {
    try {
      const response = await axios.get(`${detailEndpointPrefix}/${movieId}`);
      if (response.status === 200) {
        navigate(detailRoute, { state: { array: response.data } });
      }
    } catch (err) {
      console.log("error fetching movie", err);
    }
  };

  const badgeStyles =
    accent === "cyan"
      ? "bg-cyan-500/15 border-cyan-400/30 text-cyan-300"
      : "bg-amber-500/15 border-amber-400/30 text-amber-300";

  return (
    <div className="min-h-screen bg-[#06080f] text-white font-stylish">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        {/* Page Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 animate-fade-up">
          <div>
            <span
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider mb-3 ${badgeStyles}`}
            >
              {badge}
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
              {title}
            </h1>
            <p className="text-sm text-slate-400 mt-1.5 max-w-xl">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, director, cast..."
                className="w-full sm:w-64 rounded-full bg-white/5 border border-white/10 pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-all"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full bg-slate-900 border border-white/10 px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="default">Sort: Featured</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="year">Sort: Newest Year</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl cinema-skeleton border border-white/5"
              />
            ))}
          </div>
        ) : visibleMovies.length === 0 ? (
          <div className="rounded-2xl bg-white/5 border border-white/10 p-12 text-center text-slate-400">
            No trailers found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleMovies.map((card, index) => (
              <div
                key={card._id || index}
                onClick={() => openTrailer(card._id)}
                style={{ animationDelay: `${Math.min(index * 50, 350)}ms` }}
                className="group relative rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10 hover:border-amber-400/60 shadow-xl hover:shadow-amber-500/10 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 flex flex-col animate-fade-up"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent opacity-80" />

                  {card.rating && (
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-amber-300">
                      <FaStar className="text-amber-400 text-[10px]" />
                      {card.rating}
                    </span>
                  )}

                  {card.year && (
                    <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs text-slate-300">
                      {card.year}
                    </span>
                  )}

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-bold shadow-xl shadow-amber-500/40">
                      <FaPlay className="text-[10px]" />
                      <span>Watch Trailer</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {card.name}
                    </h2>
                    {card.description && (
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                        {card.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {card.duration || "HD Trailer"}
                    </span>
                    <span className="font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
                      Play Trailer →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MovieGridPage;
