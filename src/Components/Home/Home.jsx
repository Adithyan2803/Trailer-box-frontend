import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Title_Card from "../Title_Card/Title_Card";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaCrown, FaFire, FaPlay } from "react-icons/fa";

const Home = () => {
  const [home, setHome] = useState([]);
  const [loadingHero, setLoadingHero] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function homedata() {
      try {
        const response = await axios.get(
          "https://netflix-clone-backend-vas2.onrender.com/api/home/homemovie"
        );
        setHome(response.data || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoadingHero(false);
      }
    }
    homedata();
  }, []);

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

  return (
    <div className="min-h-screen bg-[#06080f] text-white font-stylish">
      <Navbar />

      {/* Featured Cinema Hero */}
      {loadingHero ? (
        <div className="relative h-[68vh] w-full cinema-skeleton flex items-end">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-10 pb-14 space-y-4">
            <div className="h-6 w-40 rounded-full bg-white/10" />
            <div className="h-14 w-72 rounded-xl bg-white/10" />
            <div className="h-16 w-96 max-w-full rounded-xl bg-white/10" />
          </div>
        </div>
      ) : (
        home.map((card, index) => (
          <section
            key={card._id || index}
            className="relative min-h-[72vh] w-full overflow-hidden flex items-end"
          >
            <img
              src={card.bgimage}
              alt="Featured Trailer"
              className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080f] via-[#06080f]/60 to-slate-950/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06080f]/95 via-[#06080f]/45 to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-14 md:py-20 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Featured Premiere</span>
              </div>

              {card.titleimage && (
                <img
                  src={card.titleimage}
                  alt="Featured Title"
                  className="w-[62vw] sm:w-[42vw] md:w-[28rem] max-h-36 object-contain object-left mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
                />
              )}

              <p className="max-w-xl text-sm md:text-base text-slate-200 leading-relaxed mb-7">
                {card.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleclick(card.matchstring)}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/30 hover:brightness-110 hover:scale-105 active:scale-95 transition-all animate-pulse-ring"
                >
                  <FaPlay className="text-xs transition-transform group-hover:translate-x-0.5" />
                  <span>Watch Trailer Now</span>
                </button>

                <Link
                  to="/bk"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-sm font-medium text-white transition-all"
                >
                  <FaFire className="text-orange-400" />
                  <span>Explore Blockbusters</span>
                </Link>
              </div>
            </div>
          </section>
        ))
      )}

      {/* Trending Trailers Shelf */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-6 pb-10">
        <Title_Card title="Trending Trailers" />
      </div>

      {/* Interactive Vault Collections */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <div className="mb-5">
          <span className="text-[11px] uppercase tracking-[0.22em] text-cyan-400 font-semibold">
            Curated Rooms
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mt-0.5">
            Explore More Trailer Vaults
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/bk"
            className="group relative overflow-hidden rounded-2xl p-7 bg-gradient-to-br from-amber-500/15 via-slate-900/90 to-slate-950 border border-amber-400/25 hover:border-amber-400/60 transition-all duration-300 hover:-translate-y-1 shadow-xl"
          >
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-amber-500/20 blur-2xl group-hover:bg-amber-400/30 transition-all" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  <FaFire /> Box Office Hits
                </span>
                <h3 className="font-display text-2xl font-bold mt-2 group-hover:text-amber-300 transition-colors">
                  Blockbuster Vault
                </h3>
                <p className="text-sm text-slate-300 mt-2 max-w-md">
                  High-octane action, crowd-pleasing spectacles, and massive theatrical trailers ready to stream.
                </p>
              </div>
              <span className="shrink-0 w-10 h-10 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-all">
                →
              </span>
            </div>
          </Link>

          <Link
            to="/onlyflix"
            className="group relative overflow-hidden rounded-2xl p-7 bg-gradient-to-br from-cyan-500/15 via-slate-900/90 to-slate-950 border border-cyan-400/25 hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-1 shadow-xl"
          >
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-cyan-500/20 blur-2xl group-hover:bg-cyan-400/30 transition-all" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                  <FaCrown /> Handpicked Cinema
                </span>
                <h3 className="font-display text-2xl font-bold mt-2 group-hover:text-cyan-300 transition-colors">
                  Exclusive Picks
                </h3>
                <p className="text-sm text-slate-300 mt-2 max-w-md">
                  Standout storytelling, critically acclaimed gems, and captivating previews curated for film lovers.
                </p>
              </div>
              <span className="shrink-0 w-10 h-10 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all">
                →
              </span>
            </div>
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        Trailer-Box — Built for Movie Trailer Lovers
      </footer>
    </div>
  );
};

export default Home;
