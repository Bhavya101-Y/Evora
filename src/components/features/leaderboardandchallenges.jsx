// LeaderboardAndCompetition.jsx
import {
  getLoggedInUser,
  joinCampaign,
  updateUserStats,
  hasJoinedChallenge,
} from "../../utils/storage";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Award, Clock, Leaf, Users } from "lucide-react";


ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

const LeaderboardAndCompetition = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  const activityData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Challenges Completed",
        data: [2, 5, 4, 6, 8, 10, 9],
        borderColor: "#39ff14",
        tension: 0.3,
      },
    ],
  };

  const pollutionData = {
    labels: [
      "Air Pollution",
      "Water Pollution",
      "Plastic Waste",
      "Carbon Emission",
    ],
    datasets: [
      {
        label: "Before Evora",
        data: [70, 60, 80, 75],
        backgroundColor: "rgba(255, 0, 0, 0.5)",
      },
      {
        label: "After Evora",
        data: [45, 35, 40, 30],
        backgroundColor: "rgba(57, 255, 20, 0.6)",
      },
    ],
  };

  const challenges = [
    { id: 1, title: "Plant 10 Trees", reward: "120 Eco Coins", time: "2 days" },
    {
      id: 2,
      title: "Recycle 5kg Plastic",
      reward: "80 Eco Coins",
      time: "2 days",
    },
    {
      id: 3,
      title: "Avoid Cars for a Week",
      reward: "150 Eco Coins",
      time: "3 days",
    },
    {
      id: 4,
      title: "Clean Your Campus",
      reward: "200 Eco Coins",
      time: "2 days",
    },
    {
      id: 5,
      title: "Organize Awareness Drive",
      reward: "250 Eco Coins",
      time: "4 days",
    },
    {
      id: 6,
      title: "Water Conservation Pledge",
      reward: "100 Eco Coins",
      time: "2 days",
    },
    {
      id: 7,
      title: "Switch to LED Lights",
      reward: "50 Eco Coins",
      time: "1 day",
    },
    {
      id: 8,
      title: "E-Waste Disposal",
      reward: "120 Eco Coins",
      time: "3 days",
    },
    { id: 9, title: "Beach Cleaning", reward: "220 Eco Coins", time: "3 days" },
    {
      id: 10,
      title: "Reduce Food Waste",
      reward: "130 Eco Coins",
      time: "2 days",
    },
  ];

  const leaderboard = [
    {
      name: "Aarav Sharma",
      school: "Delhi Public School",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      coins: 3280,
    },
    {
      name: "Isha Mehta",
      school: "La Martiniere College",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      coins: 2950,
    },
    {
      name: "Rohit Verma",
      school: "Modern School",
      avatar: "https://randomuser.me/api/portraits/men/12.jpg",
      coins: 2670,
    },
  ];

  const handleJoinChallenge = (challenge) => {
    setSelectedChallenge(challenge);
    setShowModal(true);
  };

const [user, setUser] = useState(getLoggedInUser());

useEffect(() => {
  if (user?.joinedCampaigns) {
    const joined = {};
    user.joinedCampaigns.forEach((id) => (joined[id] = true));
    setJoinedChallenges(joined);
  }
}, [user]);

const confirmJoin = () => {
  joinCampaign(selectedChallenge.id);
  updateUserStats(50, 100); // example reward increment
  setUser(getLoggedInUser());
  setJoinedChallenges({
    ...joinedChallenges,
    [selectedChallenge.id]: true,
  });
  setShowModal(false);
};

  const [paused, setPaused] = useState(false);
  const [joinedChallenges, setJoinedChallenges] = useState({});
  return (
    <div className="min-h-screen bg-black text-white p-10 relative overflow-x-hidden">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mt-10 mb-12"
      >
        <h1 className="text-5xl font-bold text-neon-green drop-shadow-[0_0_15px_#39ff14]">
          Evora Leaderboard & Competitions 🌱
        </h1>
        <p className="text-gray-400 mt-4 text-lg">
          Track your journey, rise on the leaderboard, and take on eco
          challenges!
        </p>
      </motion.div>

      {/* Personal Dashboard */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-black/70 border border-neon-green rounded-2xl p-8 mb-16 shadow-[0_0_20px_#39ff14]"
      >
        <h2 className="text-2xl font-semibold text-neon-green mb-6 flex items-center gap-2">
          <Leaf /> Your Eco Dashboard
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg mb-2">Badges:</h3>
            <div className="flex flex-wrap gap-3">
              {/* {user.badges && user.badges.map((b, i) => (
                <span
                  key={i}
                  className="bg-neon-green/20 text-neon-green px-3 py-1 rounded-full border border-neon-green text-sm"
                >
                  {b}
                </span>
              ))} */}
            </div>
          </div>
          <div>
            <h3 className="text-lg mb-2">EXP:</h3>
            <p className="text-xl text-gray-300">{user ? user.ecoXP : 0}</p>
          </div>
          <div>
            <h3 className="text-lg mb-2">Eco Coins:</h3>
            <p className="text-xl text-gray-300">{user ? user.ecoPoints : 0}</p>
          </div>
        </div>

        {/* Activity Line Chart */}
        <div className="mt-10">
          <Line data={activityData} />
        </div>

        {/* Contribution Heatmap */}
        <div className="mt-10">
          <h3 className="text-lg mb-3">Daily Activity Overview</h3>
          <div className="grid grid-cols-14 gap-1">
            {Array.from({ length: 70 }).map((_, i) => {
              const intensity = Math.floor(Math.random() * 5);
              return (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-sm ${
                    intensity === 0
                      ? "bg-gray-800"
                      : `bg-neon-green/${intensity * 20}`
                  }`}
                ></div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* State Leaderboard */}
      <div className="mb-16">
        <h2 className="text-3xl font-semibold text-neon-green mb-6 flex items-center gap-2">
          <Users /> State Leaderboard
        </h2>
        <div className="flex flex-wrap gap-6">
          {leaderboard.map((person, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              animate={{
                y: index < 3 ? [0, -10, 0] : 0,
              }}
              transition={{
                repeat: Infinity,
                duration: 3 + index,
              }}
              className={`relative bg-black/60 border border-neon-green rounded-2xl p-6 w-64 text-center shadow-[0_0_20px_#39ff14] ${
                index === 0
                  ? "text-yellow-400"
                  : index === 1
                  ? "text-gray-300"
                  : index === 2
                  ? "text-orange-500"
                  : "text-white"
              }`}
            >
              <img
                src={person.avatar}
                alt={person.name}
                className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-neon-green"
              />
              <h3 className="font-bold text-xl">{person.name}</h3>
              <p className="text-gray-400 text-sm">{person.school}</p>
              <p className="mt-2 text-neon-green">{person.coins} Coins</p>
              {index < 3 && (
                <div className="absolute top-2 right-2">
                  <Award />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Challenges Section */}
      <div className="mb-20">
        <h2 className="text-3xl font-semibold text-neon-green mb-6">
          Challenges
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {challenges.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ scale: 1.03 }}
              className="bg-black/60 border border-neon-green p-6 rounded-2xl shadow-[0_0_20px_#39ff14]"
            >
              <h3 className="text-xl font-bold text-neon-green mb-2">
                {c.title}
              </h3>
              <p className="text-gray-400 mb-4">
                Reward: {c.reward} | Duration: {c.time}
              </p>
              {!joinedChallenges[c.id] ? (
                <button
                  onClick={() => handleJoinChallenge(c)}
                  className="bg-neon-green/20 border border-neon-green text-neon-green px-4 py-2 rounded hover:bg-neon-green/30 transition-all"
                >
                  Take Challenge
                </button>
              ) : (
                <div className="text-sm text-gray-400 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Time Left: {c.time}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🌿 State Environmental Impact Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-zinc-900 border border-green-500/30 p-5 rounded-2xl shadow-[0_0_12px_#00ff7f40]"
      >
        <h2 className="text-2xl font-bold text-green-400 mb-3">
          State Environmental Impact
        </h2>
        <p className="text-gray-300 text-sm mb-5">
          A quick look at how your state’s green actions are reducing
          environmental damage and improving sustainability this month.
        </p>

        <div className="space-y-4">
          {[
            {
              label: "Air Pollution Reduced",
              value: 72,
              desc: "Cleaner air quality due to increased tree plantation and reduced vehicle use.",
            },
            {
              label: "Water Conservation",
              value: 65,
              desc: "Improved water-saving practices and awareness in schools.",
            },
            {
              label: "Plastic Waste Reduced",
              value: 80,
              desc: "High reduction achieved through active recycling drives.",
            },
            {
              label: "E-Waste Managed",
              value: 58,
              desc: "Collection campaigns and recycling centers are growing steadily.",
            },
            {
              label: "Energy Saved",
              value: 75,
              desc: "Lower electricity consumption through awareness and green tech.",
            },
          ].map((impact, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="text-green-300 text-sm font-semibold">
                  {impact.label}
                </span>
                <span className="text-green-400 text-sm font-semibold">
                  {impact.value}%
                </span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-green-500 shadow-[0_0_8px_#00ff7f]"
                  style={{ width: `${impact.value}%` }}
                ></div>
              </div>
              <p className="text-gray-400 text-xs mt-1">{impact.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ✅ Live Achievements (Framer Motion Marquee with Hover Pause) */}
      <section className="mt-10 bg-black/30 rounded-xl p-4 shadow-lg border border-green-600/30">
        <h2 className="text-xl font-semibold mb-3 text-green-400">
          🌱 Live Achievements
        </h2>
        <div
          className="overflow-hidden relative whitespace-nowrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.div
            animate={{ x: paused ? 0 : ["0%", "-100%"] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-10 text-green-300 text-base font-medium glow-text"
          >
            {[
              "Ananya Sharma completed 'Clean Park Drive' challenge 🧹",
              "Rohan Verma planted 10 trees in Dehradun 🌳",
              "Kavya Singh recycled 5kg plastic waste ♻️",
              "Aman Patel joined 'Save Water' campaign 💧",
              "Sneha Joshi completed 'No Car Day' challenge 🚲",
              "Raj Mehta hosted an eco-awareness event 🎤",
              "Isha Kapoor reduced her carbon footprint by 15% 🌿",
              "Vikas Gupta earned Eco Warrior badge 🏅",
            ].map((achievement, index) => (
              <span
                key={index}
                className="px-6 text-glow"
                style={{
                  textShadow: "0 0 8px rgba(0,255,100,0.6)",
                }}
              >
                {achievement}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Join Challenge Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-black/80 border border-neon-green rounded-xl p-8 w-[400px] shadow-[0_0_30px_#39ff14] text-center">
            <h2 className="text-2xl mb-4 text-neon-green font-semibold">
              Join Challenge?
            </h2>
            <p className="text-gray-400 mb-4">
              Are you sure you want to take part in{" "}
              <span className="text-neon-green">{selectedChallenge.title}</span>
              ?
            </p>
            <p className="text-gray-500 mb-6">
              Reward after completion: {selectedChallenge.reward}
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmJoin}
                className="bg-neon-green/30 border border-neon-green text-neon-green px-4 py-2 rounded hover:bg-neon-green/40"
              >
                Confirm
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="border border-gray-500 text-gray-300 px-4 py-2 rounded hover:bg-gray-700/30"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaderboardAndCompetition;
