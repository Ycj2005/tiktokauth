import React from "react";

const GeoRestriction = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="text-center max-w-lg p-8 bg-[#111] rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-red-500 mb-4">
          Service Not Available
        </h1>

        <p className="text-gray-300 mb-4">
          TikTok Ads API is currently not available in your region.
        </p>

        <p className="text-gray-400 text-sm mb-6">
          This may be due to geo-restrictions or limited developer access.
          Please try using a supported region or VPN (US, Singapore).
        </p>

        <button
          onClick={() => (window.location.href = "/")}
          className="bg-pink-600 px-6 py-3 rounded font-semibold hover:bg-pink-700"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default GeoRestriction;
