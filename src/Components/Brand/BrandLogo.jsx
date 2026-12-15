import React from "react";
import { FaPlay } from "react-icons/fa";

const BrandLogo = ({ size = "md" }) => {
  const isLarge = size === "lg";
  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <div
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-lg shadow-amber-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 ${
          isLarge ? "w-11 h-11" : "w-9 h-9"
        }`}
      >
        <FaPlay className={`text-slate-950 ml-0.5 ${isLarge ? "text-base" : "text-sm"}`} />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-transparent ${
            isLarge ? "text-2xl" : "text-lg md:text-xl"
          }`}
        >
          TRAILER<span className="text-amber-400">BOX</span>
        </span>
        <span className="text-[9px] tracking-[0.26em] uppercase text-slate-400 font-medium">
          Cinema Vault
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;
