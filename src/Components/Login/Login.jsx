import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaFilm, FaPlay, FaSpinner } from "react-icons/fa";
import BrandLogo from "../Brand/BrandLogo";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlelogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const response = await axios.post(
        "https://netflix-clone-backend-vas2.onrender.com/api/auth/login",
        { email, password }
      );

      if (response.data.success && response.data.token) {
        localStorage.setItem("token", response.data.token);
        navigate("/home");
      } else {
        setError(response.data.message || "Invalid email or password");
      }
    } catch (err) {
      console.log("Logging error: ", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Error logging in. Server may be waking up—please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#06080f] text-white font-stylish flex flex-col justify-between">
      {/* Ambient Animated Cinema Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-28 w-96 h-96 rounded-full bg-amber-500/20 blur-[120px] animate-float-slow" />
        <div
          className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-500/15 blur-[130px] animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-orange-600/15 blur-[130px] animate-float-slow"
          style={{ animationDelay: "4s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      {/* Top Brand Header */}
      <header className="relative z-10 px-6 md:px-12 pt-6 flex items-center justify-between">
        <BrandLogo size="lg" />
        <Link
          to="/signup"
          className="px-4 py-2 rounded-full text-xs md:text-sm font-medium bg-white/5 hover:bg-white/15 border border-white/10 transition-all duration-300"
        >
          Create Account
        </Link>
      </header>

      {/* Main Split Showcase + Sign In Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Cinematic Pitch */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 text-xs font-medium tracking-wide">
              <FaFilm className="text-amber-400" />
              <span>CURATED MOVIE TRAILERS</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Every Big Screen{" "}
              <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
                Trailer
              </span>{" "}
              in One Vault.
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Skip the endless scrolling. Step into Trailer-Box for handpicked blockbusters, trending previews, and an immersive theater-mode player.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <FaPlay className="text-amber-400 text-[10px]" /> HD YouTube Trailers
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                ★ Theater Lights-Off Mode
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                ⚡ Blockbuster & Exclusive Picks
              </span>
            </div>
          </div>

          {/* Right Sign In Glass Card */}
          <div
            className="lg:col-span-6 w-full max-w-md mx-auto animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            <div className="relative rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-white/10 p-7 sm:p-8 shadow-2xl shadow-black/60">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-white">
                  Welcome back
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Sign in to enter the Trailer-Box theater
                </p>
              </div>

              <form onSubmit={handlelogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Enter your password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all"
                  />
                </div>

                {error && (
                  <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-300">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-semibold py-3 text-sm shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Entering Theater...</span>
                    </>
                  ) : (
                    <span>Sign In</span>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>New to Trailer-Box?</span>
                <Link
                  to="/signup"
                  className="font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Create an account →
                </Link>
              </div>

              <p className="mt-4 text-[11px] text-slate-400/90 leading-relaxed">
                Note: Hosted on an open-source backend, so the very first login may take a moment while the server wakes up.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
