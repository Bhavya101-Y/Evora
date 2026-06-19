import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Gamepad2 } from "lucide-react";

const Ecolearning = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* ✨ Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,100,0.1),transparent_40%)] animate-pulse" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />

      {/* 🌱 Title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold mb-10 text-neon-green drop-shadow-[0_0_10px_#39ff14]"
      >
        EcoLearning Hub 🌱
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-gray-400 text-center max-w-xl mb-12"
      >
        Learn and play your way to a greener planet! Choose how you’d like to start — through interactive lessons or fun eco-games.
      </motion.p>

      {/* 📘 Cards */}
      <div className="flex flex-col md:flex-row gap-10 z-20">
        {/* Lessons Card */}
        <a href="/lessons">
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px #39ff14" }}
            whileTap={{ scale: 0.97 }}
            className="w-72 h-60 bg-black/70 border border-neon-green rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-neon-green/10"
          >
            <BookOpen className="w-16 h-16 text-neon-green mb-4" />
            <h1 className="text-2xl font-semibold text-neon-green">Lessons</h1>
            <p className="text-gray-400 text-sm mt-3 px-4 text-center">
              Watch curated videos and learn about the environment interactively.
            </p>
            <span className="mt-3 text-neon-green underline text-sm">
              View Lessons →
            </span>
          </motion.div>
        </a>

        {/* Games Card */}
        <Link to="/games">
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px #39ff14" }}
            whileTap={{ scale: 0.97 }}
            className="w-72 h-60 bg-black/70 border border-neon-green rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-neon-green/10"
          >
            <Gamepad2 className="w-16 h-16 text-neon-green mb-4" />
            <h2 className="text-2xl font-semibold text-neon-green">Games</h2>
            <p className="text-gray-400 text-sm mt-3 px-4 text-center">
              Test your eco-knowledge with quizzes, puzzles, and riddles!
            </p>
            <span className="mt-3 text-neon-green underline text-sm">
              Play Now →
            </span>
          </motion.div>
        </Link>
      </div>

      {/* 🌍 CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-gray-500 text-sm"
      >
        🌍 Join our movement towards a sustainable tomorrow.
      </motion.div>
    </div>
  );
};

export default Ecolearning;
