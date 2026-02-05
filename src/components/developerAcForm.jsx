import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateAds = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("tiktok_token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex">
      <div className="w-64 bg-white border-r border-gray-200 hidden lg:block p-6">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
            <span className="text-white text-xs">🎵</span>
          </div>
          <span className="font-bold text-sm tracking-tight">Ads Manager</span>
        </div>

        <nav className="space-y-8">
          <div className="relative">
            <div className="flex items-center gap-3 text-pink-600 font-semibold text-sm">
              <span className="w-6 h-6 rounded-full border-2 border-pink-600 flex items-center justify-center text-xs">
                1
              </span>
              Campaign
            </div>
            <div className="ml-3 mt-2 h-10 border-l-2 border-gray-200"></div>
          </div>
          <div className="flex items-center gap-3 text-gray-400 text-sm">
            <span className="w-6 h-6 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs">
              2
            </span>
            Ad Group
          </div>
          <div className="flex items-center gap-3 text-gray-400 text-sm">
            <span className="w-6 h-6 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs">
              3
            </span>
            Ad
          </div>
        </nav>
      </div>

      <div className="flex-1 flex flex-col">
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <h2 className="text-sm font-bold text-gray-800">
            Create New Campaign
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 font-medium italic underline">
              Draft saved at 10:24 AM
            </span>
            <button className="text-sm text-gray-600 font-medium">
              Cancel
            </button>
          </div>
        </header>

        <main className="p-8 max-w-4xl mx-auto w-full">
          <form onSubmit={handleSubmit} className="space-y-6">
            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <h3 className="text-lg font-bold text-gray-800 mb-6">
                Campaign Settings
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Advertising Objective
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      className="flex flex-col p-4 border-2 border-pink-500 bg-pink-50 rounded-lg text-left"
                    >
                      <span className="font-bold text-sm text-pink-700">
                        Traffic
                      </span>
                      <span className="text-xs text-pink-600">
                        Send more people to a destination
                      </span>
                    </button>
                    <button
                      type="button"
                      className="flex flex-col p-4 border border-gray-200 hover:border-pink-200 rounded-lg text-left"
                    >
                      <span className="font-bold text-sm text-gray-700">
                        Conversions
                      </span>
                      <span className="text-xs text-gray-400">
                        Drive valuable actions on your site
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Campaign Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Summer_Collection_2026"
                    className="w-full p-2.5 border border-gray-300 rounded focus:ring-1 focus:ring-pink-500 focus:outline-none text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <h3 className="text-lg font-bold text-gray-800 mb-6">
                Ad Content
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ad Text
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Write something catchy for your audience..."
                    className="w-full p-2.5 border border-gray-300 rounded focus:ring-1 focus:ring-pink-500 focus:outline-none text-sm"
                  />
                  <p className="text-[11px] text-gray-400 mt-1 text-right">
                    0/100 characters
                  </p>
                </div>
              </div>
            </section>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                className="px-6 py-2 bg-white border border-gray-300 text-gray-700 font-bold rounded hover:bg-gray-50 transition-all text-sm"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                className={`px-10 py-2 ${loading ? "bg-pink-400" : "bg-[#fe2c55]"} text-white font-bold rounded hover:bg-[#e0264d] transition-all text-sm`}
              >
                {loading ? "Processing..." : "Next"}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default CreateAds;
