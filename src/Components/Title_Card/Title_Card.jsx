import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaRandom,
  FaSearch,
  FaStar,
} from "react-icons/fa";

const Title_Card = ({ title }) => {
  const [data, setdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchdata() {
      try {
        const response = await axios.get(
          "https://netflix-clone-backend-vas2.onrender.com/api/popular/movies"
        );
        setdata(response.data || []);
      } catch (err) {
        console.log("error in the data fetch title_Card", err);
      } finally {
        setLoading(false);
      }
    }
    fetchdata();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((m) =>
      `${m.name || ""} ${m.director || ""} ${m.cast || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [data, query]);

  const handleclick = async (movieid) => {
    try {
      const response = await axios.get(
        `https://netflix-clone-backend-vas2.onrender.com/api/popular/movies/${movieid}`
      );

      if (response.status === 200) {
        navigate("/moviepage", { state: { array: response.data } });
      }
    } catch (err) {
      console.log("error in the obtaining data", err);
    }
  };

  const handleSurpriseMe = () => {
    if (!data.length) return;
    const randomMovie = data[Math.floor(Math.random() * data.length)];
    if (randomMovie?._id) {
      handleclick(randomMovie._id);
    }
  };

  const scrollShelf = (direction) => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -420 : 420;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="text-white font-stylish">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-amber-400 font-semibold">
            Now Playing in Vault
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mt-0.5">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:flex-initial">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter trailers..."
              className="w-full sm:w-52 rounded-full bg-white/5 border border-white/10 pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-all"
            />
          </div>

          <button
            type="button"
            onClick={handleSurpriseMe}
            disabled={!data.length}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-amber-500/20 hover:from-cyan-500/35 hover:to-amber-500/35 border border-amber-400/30 text-xs font-semibold text-amber-200 transition-all hover:scale-105 disabled:opacity-50"
          >
            <FaRandom className="text-amber-400" />
            <span>Surprise Me</span>
          </button>

          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollShelf("left")}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/10 flex items-center justify-center transition-all"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollShelf("right")}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/10 flex items-center justify-center transition-all"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex gap-4 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="shrink-0 w-60 sm:w-64 h-44 rounded-2xl cinema-skeleton border border-white/5"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white/5 border border-white/10 p-8 text-center text-sm text-slate-400">
          No trailers match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="scr flex gap-4 overflow-x-auto pb-4 scroll-smooth"
        >
          {filtered.map((card, index) => (
            <div
              key={card._id || index}
              onClick={() => handleclick(card._id)}
              style={{ animationDelay: `${Math.min(index * 55, 350)}ms` }}
              className="group relative shrink-0 w-64 sm:w-72 rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10 hover:border-amber-400/60 shadow-lg hover:shadow-amber-500/15 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 animate-fade-up"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {card.rating && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-amber-300">
                    <FaStar className="text-amber-400 text-[10px]" />
                    {card.rating}
                  </span>
                )}

                {card.year && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
                    {card.year}
                  </span>
                )}

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                  <span className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/40">
                    <FaPlay className="ml-0.5 text-sm" />
                  </span>
                </div>
              </div>

              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-white truncate group-hover:text-amber-300 transition-colors">
                    {card.name}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">
                    {card.duration || "Watch Trailer"}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-semibold text-amber-400 opacity-80 group-hover:opacity-100">
                  Play →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Title_Card;
