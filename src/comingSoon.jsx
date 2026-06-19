import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ComingSoon = ({ title = "Coming Soon" }) => {
  const [countdown, setCountdown] = useState({
    days: 2,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          seconds = 59;
          minutes--;
        } else if (hours > 0) {
          seconds = 59;
          minutes = 59;
          hours--;
        } else if (days > 0) {
          seconds = 59;
          minutes = 59;
          hours = 23;
          days--;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center relative overflow-hidden">
      {/* Glowing radial background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,153,0.08),transparent_70%)] pointer-events-none" />

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold text-green-400 drop-shadow-[0_0_15px_#00ff99]"
      >
        {title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-gray-400 text-lg mt-4 max-w-xl"
      >
        We’re crafting something special for you. Stay tuned for the launch!
      </motion.p>

      {/* Countdown Timer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex gap-6 text-green-400 text-3xl font-semibold mt-10"
      >
        <div className="flex flex-col items-center">
          <span>{countdown.days}</span>
          <span className="text-sm text-gray-400">Days</span>
        </div>
        <div className="flex flex-col items-center">
          <span>{countdown.hours}</span>
          <span className="text-sm text-gray-400">Hours</span>
        </div>
        <div className="flex flex-col items-center">
          <span>{countdown.minutes}</span>
          <span className="text-sm text-gray-400">Mins</span>
        </div>
        <div className="flex flex-col items-center">
          <span>{countdown.seconds}</span>
          <span className="text-sm text-gray-400">Secs</span>
        </div>
      </motion.div>

      {/* Neon line divider */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "60%" }}
        transition={{ delay: 1.2, duration: 1 }}
        className="h-[2px] bg-green-500/40 mt-12 mb-6"
      />

      {/* Small caption */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="text-sm text-gray-500"
      >
        © 2025 Evora | All Rights Reserved 🌿
      </motion.p>
    </div>
  );
};

export default ComingSoon;
