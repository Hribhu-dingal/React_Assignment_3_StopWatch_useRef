import { useState, useRef, useEffect } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isStarted, setIsStarted] = useState<boolean>(false);


  const intervalRef = useRef<number | null>(null);

  const hours = String(Math.floor(time / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  const startTimer = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = window.setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    setIsRunning(true);
    setIsStarted(true);
  };

  const handleStart = () => {
    if (!isStarted) {
      startTimer();
    }
  };

  const handleResume = () => {
    if (!isRunning) {
      startTimer();
    }
  };

  const handlePause = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setTime(0);
    setIsRunning(false);
    setIsStarted(false);
  };


  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
   <>

  <div className="min-h-screen flex items-center justify-center  bg-gradient-to-br from-orange-400 via-pink-400 to-yellow-300">

    <div className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-12 w-[420px] text-center">

      <h1 className="text-3xl font-semibold text-white tracking-widest mb-8">
        STOPWATCH
      </h1>


      <div className="relative mb-10">
        <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full"></div>

        <h2 className="relative text-6xl font-mono text-white tracking-wider bg-white/10 rounded-2xl py-6 shadow-inner">
          {hours}:{minutes}:{seconds}
        </h2>
      </div>

      <div className="flex justify-center gap-6">

        <button
          onClick={handleStart}
          disabled={isStarted}
          className={`px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-300
          ${
            isStarted
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 active:scale-95 shadow-lg shadow-orange-400/40"
          }`}
        >
          Start
        </button>

        {isRunning && (
          <button
            onClick={handlePause}
            className="px-6 py-3 rounded-xl text-lg font-semibold bg-pink-500 text-white hover:bg-pink-600 hover:scale-105 active:scale-95 shadow-lg shadow-pink-400/40 transition-all duration-300"
          >
            Pause
          </button>
        )}

        {!isRunning && isStarted && (
          <button
            onClick={handleResume}
            className="px-6 py-3 rounded-xl text-lg font-semibold bg-yellow-400 text-orange-900 hover:bg-yellow-300 hover:scale-105 active:scale-95 shadow-lg shadow-yellow-300/40 transition-all duration-300"
          >
            Resume
          </button>
        )}

        <button
          onClick={handleReset}
          className="px-6 py-3 rounded-xl text-lg font-semibold bg-white/50 text-orange-800 border border-orange-300 hover:bg-orange-200 hover:scale-105 active:scale-95 shadow-lg shadow-orange-200/40 transition-all duration-300"
        >
          Reset
        </button>

      </div>
    </div>
  </div>
</>
   
  );
};

export default Stopwatch;