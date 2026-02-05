import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("tiktok_token");
  const path = location.pathname;

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("tiktok_token");
    navigate("/login");
  };

  return (
    <nav className="w-full px-4 md:px-8 h-16 flex items-center justify-between sticky top-0 bg-white border-b border-gray-100 z-[100]">
      <div className="flex items-center gap-8">
        <Link to="/" className="h-8 md:h-9">
          <img
            src="https://getstarted.tiktok.com/logo-big.png"
            alt="logo"
            className="h-full object-contain"
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-6">
          {["Advertise", "Products", "Resources"].map((item) => (
            <li
              key={item}
              className={`font-semibold text-sm hover:text-[#df0043] transition-colors cursor-pointer ${
                path === "/login" ? "hidden" : ""
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-3">
          {!token && path !== "/login" && (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-full font-bold text-sm border border-[#df0043] text-[#df0043] hover:bg-pink-50 transition-all"
              >
                Log In
              </Link>
              <Link
                to="/login"
                className={`px-5 py-2 rounded-full font-bold text-sm bg-[#df0043] text-white hover:bg-[#c4003a] transition-all shadow-sm ${path === "/login" || token ? "" : "hidden"}`}
              >
                Get Started
              </Link>
            </>
          )}

          {token && (
            <button
              onClick={handleLogout}
              className="text-sm font-semibold text-gray-500 hover:text-red-500"
            >
              Logout
            </button>
          )}

          <div className="font-semibold text-sm text-gray-500 cursor-pointer hover:text-black transition-colors ml-2">
            English
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white border-b border-gray-200 shadow-xl lg:hidden flex flex-col p-6 gap-6 animate-in slide-in-from-top duration-300">
          <ul className={`space-y-4 ${path === "/login" && "hidden"}`}>
            {["Advertise", "Products", "Resources"].map((item) => (
              <li
                key={item}
                className="text-lg font-bold text-gray-800 border-b border-gray-50 pb-2"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            {!token ? (
              <>
                <Link
                  to="/login"
                  className={`w-full py-3 text-center rounded-xl font-bold border border-[#df0043] text-[#df0043] ${path === "/login" || token ? "hidden" : ""}`}
                >
                  Log In
                </Link>
                <Link
                  to="/login"
                  className={`w-full py-3 text-center rounded-xl font-bold bg-[#df0043] text-white ${path === "/login" || token ? "hidden" : ""}`}
                >
                  Get Started
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full py-3 text-center rounded-xl font-bold bg-gray-100 text-gray-800"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
