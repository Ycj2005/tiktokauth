import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("tiktok_token");

  useEffect(() => {
    if (token) {
      navigate("/createads");
    }
  }, [navigate]);
  return (
    <main>
      <section className="relative homeheight bg-black overflow-hidden flex flex-col lg:flex-row items-center justify-between px-6 lg:px-24 py-12 lg:py-0">
        {/* Background Decorative Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#df0043]/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full"></div>

        {/* Left Content */}
        <div className="relative z-10 flex flex-col items-start max-w-2xl">
          <div className="inline-block px-3 py-1 mb-6 border border-gray-700 rounded-full bg-white/5 backdrop-blur-sm">
            <span className="text-gray-300 text-xs font-medium tracking-widest uppercase">
              Platform for Growth
            </span>
          </div>

          <h1 className="font-extrabold text-white text-5xl lg:text-7xl leading-[1.1] tracking-tight">
            Grow your business <br />
            with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#df0043] to-[#ff4d7d]">
              TikTok ads
            </span>
          </h1>

          <p className="text-gray-400 mt-8 text-lg lg:text-xl max-w-lg leading-relaxed">
            You've got business goals. TikTok Ads Manager is built to help you
            reach them. Simply create, manage, and optimize campaigns all in one
            place.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 bg-[#df0043] text-white rounded-full font-bold text-lg hover:bg-[#ff1a5e] hover:scale-105 transition-all duration-300 text-center shadow-[0_0_20px_rgba(223,0,67,0.4)]"
            >
              Get Started
            </Link>
        
          </div>

          <div className="flex items-center gap-6 mt-12 pt-8 border-t border-gray-800 w-full">
            <div>
              <p className="text-white font-bold text-xl">1B+</p>
              <p className="text-gray-500 text-xs uppercase tracking-wider">
                Active Users
              </p>
            </div>
            <div className="h-8 border-l border-gray-800"></div>
            <div>
              <p className="text-white font-bold text-xl">150+</p>
              <p className="text-gray-500 text-xs uppercase tracking-wider">
                Countries
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-16 lg:mt-0 w-full lg:w-1/2 flex justify-center items-center">
          <div className="absolute w-[110%] h-[110%] border border-gray-800 rounded-full animate-[spin_20s_linear_infinite] hidden lg:block"></div>

          <div className="relative z-10 w-full max-w-md lg:max-w-xl group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:rotate-2 transition-transform duration-500">
              <img
                src="/images/jasmin.jpg"
                alt="TikTok Creator"
                className="w-full h-auto object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-2xl animate-bounce duration-[3000ms] hidden sm:block">
              <div className="flex items-center gap-2">
                <div className="w-8 h-2 bg-pink-500 rounded-full"></div>
                <div className="w-4 h-2 bg-pink-200 rounded-full"></div>
              </div>
              <p className="text-[10px] font-bold text-black mt-2">
                CONVERSIONS +24%
              </p>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-2xl hidden sm:block">
              <div className="flex gap-1 items-end h-8">
                <div className="w-2 h-4 bg-gray-200 rounded-sm"></div>
                <div className="w-2 h-6 bg-gray-200 rounded-sm"></div>
                <div className="w-2 h-8 bg-[#df0043] rounded-sm"></div>
                <div className="w-2 h-5 bg-gray-200 rounded-sm"></div>
              </div>
              <p className="text-[10px] font-bold text-black mt-2 uppercase tracking-tighter">
                Daily Reach
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
