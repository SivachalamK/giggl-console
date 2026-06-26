import React, { useState } from "react";

// Mock list of Tamil Nadu districts for our city map dropdown/grid
const TAMIL_NADU_DISTRICTS = [
  "Coimbatore",
  "Chennai",
  "Madurai",
  "Trichy",
  "Salem",
  "Tirunelveli",
  "Thanjavur",
  "Vellore",
  "Erode",
  "Tuticorin",
];

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null,
  );
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [isBusAnimating, setIsBusAnimating] = useState<boolean>(false);
  const [currentScreen, setCurrentScreen] = useState<
    "login" | "map" | "street"
  >("login");

  // Simulate a quick Google Sign-In sequence
  const handleGoogleSignIn = () => {
    setUser({ name: "K.sivachalam", email: "developer@spretech.com" });
    setCurrentScreen("map");
  };

  // Triggers the animated Giggl bus ride into the city street
  const handleDistrictSelect = (district: string) => {
    setSelectedDistrict(district);
    setIsBusAnimating(true);

    // Hold screen for 2.5 seconds to show the bus moving across the grid
    setTimeout(() => {
      setIsBusAnimating(false);
      setCurrentScreen("street");
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 font-sans flex flex-col relative overflow-hidden">
      {/* SCREEN 1: GOOGLE SIGN-IN INTERFACE */}
      {currentScreen === "login" && (
        <div className="flex-1 flex flex-col justify-center items-center px-6 text-center z-10">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-black text-2xl text-white shadow-xl shadow-indigo-500/20 mb-6 animate-bounce">
            G
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
            Welcome to Giggl City
          </h1>
          <p className="text-slate-400 text-sm max-w-sm mb-8">
            Experience a gamified service marketplace decorated with rich local
            cultural aesthetics.
          </p>

          <button
            onClick={handleGoogleSignIn}
            className="flex items-center gap-3 bg-white text-slate-900 font-semibold px-6 py-3.5 rounded-xl shadow-lg hover:bg-slate-100 transition-all active:scale-95 duration-200 cursor-pointer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.58 14.96 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.86 3C6.32 7.76 8.95 5.04 12 5.04z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.25c0-.82-.07-1.6-.2-2.35H12v4.46h6.46c-.28 1.48-1.12 2.73-2.38 3.58l3.7 2.87c2.16-2 3.72-4.94 3.72-8.56z"
              />
              <path
                fill="#FBBC05"
                d="M5.36 14.5c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3L1.5 6.9C.54 8.84 0 11.02 0 13.3s.54 4.46 1.5 6.4l3.86-3.2z"
              />
              <path
                fill="#34A853"
                d="M12 23c3.24 0 5.97-1.08 7.96-2.91l-3.7-2.87c-1.03.69-2.35 1.1-4.26 1.1-3.05 0-5.68-2.72-6.64-5.46L1.5 16.06C3.4 19.92 7.35 23 12 23z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>
      )}

      {/* SCREEN 2: GRAPHICAL MAP & DISTRICT SELECTOR */}
      {currentScreen === "map" && !isBusAnimating && (
        <div className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 flex flex-col justify-center">
          <div className="text-center mb-10">
            <span className="text-xs font-bold font-mono tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Gate Terminal
            </span>
            <h2 className="text-3xl font-bold text-white mt-3">
              Where inside Giggl City are we going?
            </h2>
            <p class="text-slate-400 text-sm mt-1">
              Select your deployment district grid to schedule transport.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {TAMIL_NADU_DISTRICTS.map((district) => (
              <button
                key={district}
                onClick={() => handleDistrictSelect(district)}
                className="p-4 rounded-xl border border-slate-800 bg-[#111726]/40 text-center hover:border-indigo-500 hover:bg-[#131C32] hover:-translate-y-1 transition-all duration-300 cursor-pointer text-sm font-medium text-slate-300 hover:text-white"
              >
                📍 {district}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* BUS TRANSITION ANIMATION LAYER */}
      {isBusAnimating && (
        <div className="flex-1 flex flex-col justify-center items-center bg-[#090D16] z-50">
          <div className="w-full max-w-md px-8 text-center animate-pulse mb-6">
            <p className="text-xs font-mono text-indigo-400 tracking-wider">
              ROUTING EXPRESS INTERCEPTOR TO
            </p>
            <h3 className="text-2xl font-bold text-white uppercase mt-1">
              {selectedDistrict}
            </h3>
          </div>

          {/* Animated Bus Track */}
          <div className="w-full relative h-20 bg-slate-900/40 border-y border-slate-800 flex items-center overflow-hidden">
            <div className="absolute text-3xl animate-[marquee_2.5s_linear_infinite] whitespace-nowrap left-0 transform translate-x-full">
              🚌{" "}
              <span className="text-xs bg-indigo-500 text-white font-bold px-2 py-0.5 rounded ml-[-6px] uppercase shadow-md font-mono">
                Giggl Express
              </span>
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-500 font-mono">
            Steering into local cultural district boundaries...
          </div>
        </div>
      )}

      {/* SCREEN 3: DISTRICT STREET LOOK (MOCK) */}
      {currentScreen === "street" && (
        <div className="flex-1 flex flex-col justify-center items-center text-center p-6 bg-gradient-to-b from-[#0B0F19] to-[#0d1527]">
          <div className="text-6xl mb-4">🏮</div>
          <h2 className="text-3xl font-extrabold text-white">
            Welcome to the {selectedDistrict} Hub!
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-md">
            The street is dressed in local cultural decorations. Your customized
            shop fronts are setting up nodes right now.
          </p>

          <button
            onClick={() => setCurrentScreen("map")}
            className="mt-8 px-4 py-2 text-xs font-mono border border-slate-800 bg-slate-900/60 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition"
          >
            ← Change District
          </button>
        </div>
      )}

      {/* Custom Keyframe Styles injected directly for the Bus Marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}</style>
    </div>
  );
}
