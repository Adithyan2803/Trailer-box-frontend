import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheck,
  FaClock,
  FaFilm,
  FaLightbulb,
  FaPlay,
  FaShareAlt,
  FaStar,
} from "react-icons/fa";
import Navbar from "../Navbar/Navbar";

const RATINGS_STORAGE_KEY = "trailerbox_user_ratings";

const convertToEmbedUrl = (url) => {
  if (!url) return "";
  if (url.includes("watch?v=")) {
    return `https://www.youtube.com/embed/${
      url.split("watch?v=")[1].split("&")[0]
    }`;
  }
  if (url.includes("youtu.be/")) {
    return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]}`;
  }
  return url;
};

const getSavedRating = (movieKey) => {
  if (!movieKey) return 0;
  try {
    const saved = JSON.parse(localStorage.getItem(RATINGS_STORAGE_KEY) || "{}");
    return saved[movieKey] || 0;
  } catch {
    return 0;
  }
};

const saveUserRating = (movieKey, score) => {
  if (!movieKey) return;
  try {
    const saved = JSON.parse(localStorage.getItem(RATINGS_STORAGE_KEY) || "{}");
    saved[movieKey] = score;
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // ignore storage quota errors
  }
};

const TrailerDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const movieData = location.state?.array || null;

  const [theaterMode, setTheaterMode] = useState(false);
  const [hoverStar, setHoverStar] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [copied, setCopied] = useState(false);
  const [upNext, setUpNext] = useState([]);

  const movieKey = movieData?._id || movieData?.name || "";

  useEffect(() => {
    setUserRating(getSavedRating(movieKey));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [movieKey]);

  useEffect(() => {
    async function fetchSuggestions() {
      try {
        const res = await axios.get(
          "https://netflix-clone-backend-vas2.onrender.com/api/popular/movies"
        );
        const list = Array.isArray(res.data) ? res.data : [];
        setUpNext(
          list.filter((item) => item._id !== movieData?._id).slice(0, 6)
        );
      } catch (err) {
        console.log("error fetching suggestions", err);
      }
    }
    fetchSuggestions();
  }, [movieData?._id]);

  if (!movieData) {
    return (
      <div className="min-h-screen bg-[#06080f] text-white font-stylish">
        <Navbar />
        <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">
            No Trailer Selected
          </h1>
          <p className="text-sm text-slate-400">
            Pick a movie from the Trailer-Box vault to start watching its trailer.
          </p>
          <button
            type="button"
            onClick={() => navigate("/home")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-semibold text-sm"
          >
            <FaArrowLeft />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    );
  }

  const trailerUrl = convertToEmbedUrl(movieData.trailerurl);

  const handleRate = (score) => {
    setUserRating(score);
    saveUserRating(movieKey, score);
  };

  const handleCopyLink = async () => {
    const shareTarget = movieData.trailerurl || window.location.href;
    try {
      await navigator.clipboard.writeText(shareTarget);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const openSuggested = async (movieId) => {
    try {
      const response = await axios.get(
        `https://netflix-clone-backend-vas2.onrender.com/api/popular/movies/${movieId}`
      );
      if (response.status === 200) {
        navigate("/moviepage", { state: { array: response.data } });
      }
    } catch (err) {
      console.log("error loading suggested trailer", err);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 font-stylish ${
        theaterMode ? "bg-black" : "bg-[#06080f]"
      } text-white`}
    >
      {!theaterMode && <Navbar />}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-10">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 animate-fade-up">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition-all"
          >
            <FaArrowLeft className="text-[11px]" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition-all"
            >
              {copied ? (
                <>
                  <FaCheck className="text-emerald-400" />
                  <span>Trailer Link Copied</span>
                </>
              ) : (
                <>
                  <FaShareAlt className="text-cyan-400" />
                  <span>Share Trailer</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTheaterMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                theaterMode
                  ? "bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30"
                  : "bg-amber-500/15 text-amber-300 border-amber-400/30 hover:bg-amber-500/25"
              }`}
            >
              <FaLightbulb />
              <span>{theaterMode ? "Lights On" : "Theater Mode"}</span>
            </button>
          </div>
        </div>

        {/* Title & Rating Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 transition-opacity duration-500 ${
            theaterMode ? "opacity-45 hover:opacity-100" : "opacity-100"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              {movieData.year && (
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                  {movieData.year}
                </span>
              )}
              {movieData.duration && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                  <FaClock className="text-amber-400 text-[10px]" />
                  {movieData.duration}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-semibold text-amber-300">
                <FaFilm className="text-[10px]" /> Official Trailer
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              {movieData.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {movieData.rating && (
              <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Critic Score
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <FaStar className="text-amber-400" />
                  <span className="font-display text-lg font-bold">
                    {movieData.rating}
                  </span>
                  <span className="text-xs text-slate-400">/10</span>
                </div>
              </div>
            )}

            <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Your Rating {userRating > 0 ? `(${userRating}/5)` : ""}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (hoverStar || userRating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Rate ${star} stars`}
                      onMouseEnter={() => setHoverStar(star)}
                      onMouseLeave={() => setHoverStar(0)}
                      onClick={() => handleRate(star)}
                      className="transition-transform hover:scale-125"
                    >
                      <FaStar
                        className={`text-base transition-colors ${
                          active ? "text-amber-400" : "text-slate-600"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Poster + Theater Stage */}
        <div
          className={`grid gap-6 items-stretch ${
            theaterMode ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {!theaterMode && movieData.image && (
            <div className="lg:col-span-4 rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10 shadow-2xl">
              <img
                src={movieData.image}
                alt={movieData.name}
                className="w-full h-full max-h-[460px] object-cover"
              />
            </div>
          )}

          <div
            className={`${
              theaterMode ? "max-w-5xl w-full mx-auto" : "lg:col-span-8"
            } relative rounded-2xl overflow-hidden bg-slate-950 border border-amber-400/25 shadow-[0_0_50px_rgba(245,158,11,0.12)]`}
          >
            {trailerUrl ? (
              <div className="aspect-video w-full">
                <iframe
                  src={trailerUrl}
                  title={`${movieData.name} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="aspect-video w-full flex items-center justify-center text-rose-400 text-sm">
                Trailer not available
              </div>
            )}
          </div>
        </div>

        {/* Synopsis & Credits */}
        <div
          className={`mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-opacity duration-500 ${
            theaterMode ? "opacity-35 hover:opacity-100" : "opacity-100"
          }`}
        >
          <div className="lg:col-span-7 rounded-2xl bg-white/5 border border-white/10 p-6">
            <h2 className="font-display text-lg font-bold text-amber-300 mb-2">
              Storyline
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {movieData.description}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-cyan-300">
              Credits
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Director
                </p>
                <p className="text-white font-medium mt-0.5">
                  {movieData.director || "—"}
                </p>
              </div>
              <div className="border-t border-white/10 pt-3">
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Writers
                </p>
                <p className="text-white font-medium mt-0.5">
                  {movieData.writers || "—"}
                </p>
              </div>
              <div className="border-t border-white/10 pt-3">
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Stars
                </p>
                <p className="text-white font-medium mt-0.5">
                  {movieData.cast || "—"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Up Next Trailers */}
        {upNext.length > 0 && !theaterMode && (
          <section className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-amber-400 font-semibold">
                  Keep Watching
                </span>
                <h2 className="font-display text-2xl font-bold mt-0.5">
                  Up Next in Trailer-Box
                </h2>
              </div>
            </div>

            <div className="scr flex gap-4 overflow-x-auto pb-3">
              {upNext.map((item) => (
                <div
                  key={item._id}
                  onClick={() => openSuggested(item._id)}
                  className="group shrink-0 w-56 rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10 hover:border-amber-400/60 cursor-pointer transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg">
                        <FaPlay className="ml-0.5 text-xs" />
                      </span>
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="font-display text-sm font-semibold truncate group-hover:text-amber-300 transition-colors">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {item.year || "Trailer"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default TrailerDetail;
