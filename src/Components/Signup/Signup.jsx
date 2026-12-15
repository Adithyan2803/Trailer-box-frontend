import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";
import BrandLogo from "../Brand/BrandLogo";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post(
        "https://netflix-clone-backend-vas2.onrender.com/api/createauth/signup",
        { email, password }
      );
      setEmail("");
      setPassword("");
      toast.success("SignUp Successful!", {
        autoClose: 2500,
      });
      setTimeout(() => {
        navigate("/");
      }, 2800);
    } catch (error) {
      console.log(error, "error inserting");
      const msg =
        error?.response?.data?.message || "Could not create account. Please try again.";
      toast.error(msg, { autoClose: 3000 });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#06080f] text-white font-stylish flex flex-col justify-between">
      {/* Ambient Animated Cinema Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 right-10 w-96 h-96 rounded-full bg-cyan-500/15 blur-[130px] animate-float-slow" />
        <div
          className="absolute -bottom-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-amber-500/20 blur-[130px] animate-float-slow"
          style={{ animationDelay: "2.5s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      {/* Top Brand Header */}
      <header className="relative z-10 px-6 md:px-12 pt-6 flex items-center justify-between">
        <BrandLogo size="lg" />
        <Link
          to="/"
          className="px-4 py-2 rounded-full text-xs md:text-sm font-medium bg-white/5 hover:bg-white/15 border border-white/10 transition-all duration-300"
        >
          Sign In
        </Link>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md animate-fade-up">
          <div className="rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-white/10 p-7 sm:p-8 shadow-2xl shadow-black/60">
            <div className="mb-6">
              <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold mb-1">
                Join Trailer-Box
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Create your pass
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Unlock instant access to trending & blockbuster movie trailers
              </p>
            </div>

            <form onSubmit={handlesubmit} className="space-y-4">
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
                  placeholder="Create a password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-semibold py-3 text-sm shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <span>Sign Up</span>
                )}
              </button>
              <ToastContainer theme="dark" />
            </form>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Already a member?</span>
              <Link
                to="/"
                className="font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                Sign In →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Signup;
