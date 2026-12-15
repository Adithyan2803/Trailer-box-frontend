import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { FaChevronDown, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import BrandLogo from "../Brand/BrandLogo";

const NAV_ITEMS = [
  { label: "Home", path: "/home" },
  { label: "Blockbuster", path: "/bk" },
  { label: "Exclusive Picks", path: "/onlyflix" },
];

const Navbar = () => {
  const [isprofiledrop, setisprofiledrop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const toggledrop = () => {
    setisprofiledrop((prev) => !prev);
  };

  const togglemenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handlelogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-slate-950/65 backdrop-blur-xl border-b border-white/10 text-white font-stylish">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/home" className="shrink-0">
            <BrandLogo />
          </Link>
          <div className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-semibold shadow-md shadow-amber-500/25"
                      : "text-slate-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="relative flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-all"
            onClick={toggledrop}
            onMouseEnter={() => setisprofiledrop(true)}
            onMouseLeave={() => setisprofiledrop(false)}
          >
            <FaUserCircle className="text-xl text-amber-400" />
            <FaChevronDown
              className={`text-[10px] text-slate-300 transition-transform duration-200 ${
                isprofiledrop ? "rotate-180" : ""
              }`}
            />
            {isprofiledrop && (
              <div className="absolute top-full right-0 pt-2 z-20 min-w-[8.5rem]">
                <div className="rounded-xl bg-slate-900/95 backdrop-blur-xl border border-white/10 shadow-2xl p-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-2 hover:bg-amber-400 hover:text-slate-950 text-sm px-3 py-2 rounded-lg text-left w-full font-medium transition-colors"
                    onClick={handlelogout}
                  >
                    <FaSignOutAlt className="text-xs" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={togglemenu}
            className="text-2xl md:hidden p-1.5 rounded-lg bg-white/5 border border-white/10"
          >
            {isMenuOpen ? <IoClose /> : <IoMdMenu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden flex flex-col gap-2 px-4 pb-4 pt-2 bg-slate-950/95 border-t border-white/10 animate-fade-up">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-semibold"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
