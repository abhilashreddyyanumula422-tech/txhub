import { useEffect, useState } from "react";
import logo from "../assets/logo.png"; // ✅ adjust path if needed

const SplashScreen = ({ onFinish }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);

    const timer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500">
      
      {/* 🔥 BOOM RIPPLE EFFECT */}
      <div className="absolute flex items-center justify-center">
        <div
          className={`absolute w-40 h-40 bg-white rounded-full blur-3xl opacity-30 transition-all duration-1000 ${
            animate ? "scale-[8] opacity-0" : "scale-0"
          }`}
        ></div>

        <div
          className={`absolute w-40 h-40 bg-blue-300 rounded-full blur-2xl opacity-20 transition-all duration-1000 delay-200 ${
            animate ? "scale-[10] opacity-0" : "scale-0"
          }`}
        ></div>
      </div>

      {/* 🌟 LOGO + TEXT */}
      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-700 ${
          animate ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        {/* Logo with glow */}
        <img
          src={logo}
          alt="TXhub"
          className="w-20 h-20 mb-3 object-contain animate-pulse drop-shadow-[0_0_25px_rgba(255,255,255,0.7)]"
        />

        <h1 className="text-2xl font-bold text-white tracking-wide">
          TXhub
        </h1>

        <p className="text-sm text-white/80 mt-1">
          Learning Platform
        </p>

        {/* ⏳ Loading Dots */}
        <div className="mt-3 flex gap-1">
          <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
          <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></span>
          <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></span>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;