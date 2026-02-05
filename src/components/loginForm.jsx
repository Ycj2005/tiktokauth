import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("tiktok_token");

  useEffect(() => {
    if (token) {
      navigate("/createads");
    }
  }, [navigate]);
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;

  const onSubmit = (data) => {
    console.log("FORM DATA:", data);
  };

  const handleTiktokAuth = () => {
    window.location.href =
      "/callback?tiktok_auth=success&token=fake_tiktok_token_123";
  };
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans">
      <div className="w-full md:w-1/2 flex flex-col px-8 md:px-24 py-12 justify-center">
        <div className="max-w-md w-full mx-auto md:mx-0">
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-pink-600">Log in</span> to your TikTok for
            Business account
          </h2>
          <p className="text-gray-600 mb-6 text-sm leading-relaxed">
            Enter here to access TikTok Ads Manager, Business Center and TikTok
            One. <br />
            Don't have an account yet?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Sign up now
            </a>
          </p>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-gray-800">
                  Email
                </label>
                <button
                  type="button"
                  className="text-sm text-blue-600 font-medium"
                >
                  Use phone
                </button>
              </div>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-pink-500"
                {...register("email", {
                  required: "Email is required",
                  maxLength: {
                    value: 50,
                    message: "Email must be maximum 50 characters",
                  },
                  pattern: {
                    value: emailRegex,
                    message: "Enter valid email address",
                  },
                })}
              />

              {/* {errors.email?.type === "required" && (
                <span className="text-red-500 text-sm">Email is required</span>
              )}

              {errors.email?.type === "pattern" && (
                <span className="text-red-500 text-sm">
                  Enter valid email address
                </span>
              )}

              {errors.email?.type === "maxLength" && (
                <span className="text-red-500 text-sm">
                  Email must be maximum 50 characters
                </span>
              )} */}
              {errors.email && (
                <span className="text-red-500 text-sm">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-gray-800">
                  Password
                </label>
                <button
                  type="button"
                  className="text-sm text-blue-600 font-medium"
                >
                  Forgot password
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-pink-500"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 4,
                      message: "Password must be minimum 4 characters",
                    },
                    maxLength: {
                      value: 10,
                      message: "Password must be maximum 10 characters",
                    },
                  })}
                />

                {/* {errors.password?.type === "required" && (
                  <span className="text-red-500 text-sm">
                    Password is required
                  </span>
                )}

                {errors.password?.type === "minLength" && (
                  <span className="text-red-500 text-sm">
                    Password must be minimum 4 characters
                  </span>
                )}

                {errors.password?.type === "maxLength" && (
                  <span className="text-red-500 text-sm">
                    Password must be maximum 10 characters
                  </span>
                )} */}
                {errors.password && (
                  <span className="text-red-500 text-sm">
                    {errors.password.message}
                  </span>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#fe2c55] text-white font-bold py-3 rounded hover:bg-[#e0264d] transition-colors"
            >
              Log in
            </button>

            <div className="flex items-center my-6">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="px-4 text-gray-400 text-xs uppercase">Or</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <button
              className="w-full border border-gray-300 py-3 rounded flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
              onClick={handleTiktokAuth}
            >
              <span className="text-black font-semibold">
                Connect TikTok Ads Account
              </span>
            </button>
          </form>

          <button className="mt-8 text-sm text-blue-600 hover:underline w-full text-center md:text-left">
            Having problems logging in with TikTok?
          </button>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-12 flex flex-wrap gap-4 text-xs text-gray-400">
          <span>©2026 TikTok for Business</span>
          <a href="#" className="hover:underline">
            Help
          </a>
          <a href="#" className="hover:underline">
            Terms & Policies
          </a>
          <a href="#" className="hover:underline">
            TikTok for Business
          </a>
        </div>
      </div>

      <div className="hidden md:flex w-1/2  items-start justify-center p-12 relative overflow-hidden">
        <div className="relative w-full max-w-lg aspect-[4/5]">
          <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80"
              alt="Creators"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute top-10 -right-6 bg-white p-5 rounded-2xl shadow-2xl w-52 border border-gray-100 z-20">
            <div className="h-2 w-24 bg-gray-100 rounded-full mb-2"></div>
            <div className="h-2 w-16 bg-gray-100 rounded-full mb-6"></div>

            <div className="h-16 w-full flex items-end gap-2 px-1">
              {[40, 70, 45, 90, 65, 50].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 bg-pink-100 rounded-t-md transition-all hover:bg-pink-200"
                ></div>
              ))}
            </div>
            <div className="absolute top-4 right-4 text-green-500 font-bold">
              ↗
            </div>
          </div>

          <div className="absolute bottom-12 -left-8 bg-white p-6 rounded-2xl shadow-2xl w-72 border border-gray-100 z-20">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
                    Budget
                  </p>
                  <div className="w-3 h-3 rounded-full border-2 border-pink-500"></div>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full relative">
                  <div className="h-full w-2/3 bg-pink-500 rounded-full"></div>
                  <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-pink-500 rounded-full shadow-md"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
                    Duration
                  </p>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full relative">
                  <div className="h-full w-1/2 bg-pink-500 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-pink-500 rounded-full shadow-md"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
