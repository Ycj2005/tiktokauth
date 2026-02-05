
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Callback = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("connecting"); // connecting | success | error

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const auth = params.get("tiktok_auth");
    const token = params.get("token");

    if (!auth || !token || auth !== "success") {
      setStatus("error");
      return;
    }

    const timer = setTimeout(() => {
      localStorage.setItem("tiktok_token", token);

      setStatus("success");

      setTimeout(() => {
        navigate("/createads");
      }, 1500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
      <div className="bg-zinc-900 p-10 rounded-2xl shadow-xl text-center max-w-md w-full">
        <div className="flex justify-center mb-6">
          {status === "connecting" && (
            <div className="relative">
              <div className="w-16 h-16 border-4 border-pink-100 border-t-pink-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl">🎵</span>
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
              <svg
                className="w-8 h-8 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          )}

          {status === "error" && (
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-500"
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
            </div>
          )}
        </div>

        <h2 className="text-2xl font-bold text-gray-200 mb-2">
          {status === "connecting" && "Connecting TikTok"}
          {status === "success" && "TikTok Connected!"}
          {status === "error" && "Connection Failed"}
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          {status === "connecting" &&
            "We're linking your account to TikTok Ads Manager. Please don't close this window."}
          {status === "success" &&
            "Your account has been successfully linked. Redirecting you to the create ads..."}
          {status === "error" &&
            "We couldn't retrieve the token. Please try logging in again."}
        </p>

        {status === "error" && (
          <button
            onClick={() => navigate("/")}
            className="mt-4 w-full py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold transition-colors"
          >
            Go Back
          </button>
        )}
      </div>
    </div>
  );
};

export default Callback;
