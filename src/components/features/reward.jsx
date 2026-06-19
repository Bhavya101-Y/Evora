import React, { useState, useEffect} from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { AlertCircle, Repeat } from "lucide-react";
import { getUserField, updateUserData } from "../../utils/storage";

export default function Rewards() {
  const { width, height } = useWindowSize();
  const [ecoCoins, setEcoCoins] = useState(JSON.parse(localStorage.getItem("evora_loggedInUser"))?.ecoPoints || 0);
  const [exp, setExp] = useState(JSON.parse(localStorage.getItem("ecoXP")));
  const [ownedBadges, setOwnedBadges] = useState([]);
  
  const [showConfetti, setShowConfetti] = useState(false);
  const [modal, setModal] = useState({ show: false, message: "" });

  useEffect(() => {
    updateUserData({ ecoCoins, ecoXP: exp, badges: ownedBadges });
  }, [ecoCoins, exp, ownedBadges]);

  // 50 badges – gradually increasing costs up to 22,040,000
  const badges = [
    {
      id: 1,
      name: "Eco Learner",
      cost: 150,
      color: "text-green-400",
      icon: "🌱",
    },
    {
      id: 2,
      name: "Recycle Hero",
      cost: 300,
      color: "text-blue-400",
      icon: "♻️",
    },
    {
      id: 3,
      name: "Water Saver",
      cost: 420,
      color: "text-cyan-400",
      icon: "💧",
    },
    {
      id: 4,
      name: "Tree Guardian",
      cost: 500,
      color: "text-emerald-400",
      icon: "🌳",
    },
    {
      id: 5,
      name: "Solar Ambassador",
      cost: 620,
      color: "text-yellow-400",
      icon: "☀️",
    },
    {
      id: 6,
      name: "Plastic Buster",
      cost: 700,
      color: "text-pink-400",
      icon: "🚯",
    },
    {
      id: 7,
      name: "Wildlife Protector",
      cost: 850,
      color: "text-orange-400",
      icon: "🦜",
    },
    {
      id: 8,
      name: "Green Innovator",
      cost: 950,
      color: "text-lime-400",
      icon: "💡",
    },
    {
      id: 9,
      name: "Compost Champ",
      cost: 1100,
      color: "text-teal-400",
      icon: "🪱",
    },
    {
      id: 10,
      name: "Earth Guardian",
      cost: 1300,
      color: "text-violet-400",
      icon: "🌎",
    },
    {
      id: 11,
      name: "Sustainability Guru",
      cost: 1600,
      color: "text-purple-400",
      icon: "🧘‍♂️",
    },
    {
      id: 12,
      name: "Eco Warrior",
      cost: 2204,
      color: "text-amber-400",
      icon: "⚔️",
    },
    {
      id: 13,
      name: "Forest Friend",
      cost: 5000,
      color: "text-green-300",
      icon: "🌲",
    },
    {
      id: 14,
      name: "Ocean Keeper",
      cost: 12000,
      color: "text-blue-300",
      icon: "🌊",
    },
    {
      id: 15,
      name: "Wind Whisperer",
      cost: 25000,
      color: "text-cyan-300",
      icon: "🌬️",
    },
    {
      id: 16,
      name: "Planet Healer",
      cost: 52000,
      color: "text-emerald-300",
      icon: "🌿",
    },
    {
      id: 17,
      name: "Eco Visionary",
      cost: 100000,
      color: "text-lime-300",
      icon: "🧠",
    },
    {
      id: 18,
      name: "Climate Warrior",
      cost: 250000,
      color: "text-red-400",
      icon: "🔥",
    },
    {
      id: 19,
      name: "Biodiversity Guardian",
      cost: 500000,
      color: "text-orange-400",
      icon: "🦋",
    },
    {
      id: 20,
      name: "Eco Architect",
      cost: 750000,
      color: "text-sky-400",
      icon: "🏗️",
    },
    {
      id: 21,
      name: "Solar Expert",
      cost: 1000000,
      color: "text-yellow-300",
      icon: "🔆",
    },
    {
      id: 22,
      name: "Carbon Neutralizer",
      cost: 1500000,
      color: "text-teal-300",
      icon: "🌫️",
    },
    {
      id: 23,
      name: "Planet Savior",
      cost: 2200000,
      color: "text-emerald-400",
      icon: "🛡️",
    },
    {
      id: 24,
      name: "Eco Philosopher",
      cost: 3200000,
      color: "text-fuchsia-400",
      icon: "📜",
    },
    {
      id: 25,
      name: "Zero Waste Master",
      cost: 4200000,
      color: "text-green-300",
      icon: "🗑️",
    },
    {
      id: 26,
      name: "Terra Guardian",
      cost: 5200000,
      color: "text-cyan-400",
      icon: "🪐",
    },
    {
      id: 27,
      name: "Gaia Defender",
      cost: 6200000,
      color: "text-indigo-400",
      icon: "🌏",
    },
    {
      id: 28,
      name: "Energy Sage",
      cost: 7200000,
      color: "text-yellow-400",
      icon: "🔋",
    },
    {
      id: 29,
      name: "Eco Engineer",
      cost: 8200000,
      color: "text-lime-400",
      icon: "🛠️",
    },
    {
      id: 30,
      name: "Nature Knight",
      cost: 9200000,
      color: "text-green-400",
      icon: "🛡️",
    },
    {
      id: 31,
      name: "Global Healer",
      cost: 10200000,
      color: "text-teal-400",
      icon: "🌎",
    },
    {
      id: 32,
      name: "Solar Sentinel",
      cost: 11200000,
      color: "text-yellow-300",
      icon: "☀️",
    },
    {
      id: 33,
      name: "Hydro Hero",
      cost: 12200000,
      color: "text-blue-300",
      icon: "💦",
    },
    {
      id: 34,
      name: "Eco Titan",
      cost: 13200000,
      color: "text-purple-400",
      icon: "🦾",
    },
    {
      id: 35,
      name: "Planet Crusader",
      cost: 14200000,
      color: "text-rose-400",
      icon: "🛡️",
    },
    {
      id: 36,
      name: "Nature Monarch",
      cost: 15200000,
      color: "text-green-400",
      icon: "👑",
    },
    {
      id: 37,
      name: "Galactic Recycler",
      cost: 16200000,
      color: "text-cyan-400",
      icon: "🛰️",
    },
    {
      id: 38,
      name: "Atmosphere Alchemist",
      cost: 17200000,
      color: "text-indigo-300",
      icon: "⚗️",
    },
    {
      id: 39,
      name: "Sustainability Saint",
      cost: 18200000,
      color: "text-violet-400",
      icon: "🕊️",
    },
    {
      id: 40,
      name: "Eco Supreme",
      cost: 19200000,
      color: "text-lime-400",
      icon: "🌟",
    },
    {
      id: 41,
      name: "Terra Commander",
      cost: 20200000,
      color: "text-orange-400",
      icon: "🪖",
    },
    {
      id: 42,
      name: "Planet Emperor",
      cost: 21000000,
      color: "text-yellow-400",
      icon: "👑",
    },
    {
      id: 43,
      name: "Eco Ascendant",
      cost: 21400000,
      color: "text-green-300",
      icon: "🧬",
    },
    {
      id: 44,
      name: "Gaia Emperor",
      cost: 21600000,
      color: "text-emerald-400",
      icon: "🪷",
    },
    {
      id: 45,
      name: "Universal Healer",
      cost: 21800000,
      color: "text-sky-400",
      icon: "🌌",
    },
    {
      id: 46,
      name: "Planetary Legend",
      cost: 21900000,
      color: "text-teal-400",
      icon: "🪙",
    },
    {
      id: 47,
      name: "Eco Eternity",
      cost: 21950000,
      color: "text-green-400",
      icon: "♾️",
    },
    {
      id: 48,
      name: "Gaia Luminary",
      cost: 21990000,
      color: "text-fuchsia-400",
      icon: "🌠",
    },
    {
      id: 49,
      name: "Solar Infinity",
      cost: 22020000,
      color: "text-yellow-400",
      icon: "🌞",
    },
    {
      id: 50,
      name: "Earth Legend",
      cost: 22040000,
      color: "text-emerald-400",
      icon: "🌍",
    },
  ];

  const handleExchange = () => {
    if (exp >= 506) {
      const ecoToAdd = 10;
      const usedExp = 506;
      setExp((prev) => prev - usedExp);
      setEcoCoins((prev) => prev + ecoToAdd);
    } else {
      setModal({
        show: true,
        message: "You need at least 506 EXP to exchange for 10 EcoCoins!",
      });
    }
  };

  // Buy badge
  const handleBuy = (badge) => {
    if (ownedBadges.includes(badge.id)) return;
    if (ecoCoins < badge.cost) {
      setModal({
        show: true,
        message: `You don't have enough EcoCoins to buy the "${badge.name}" badge.`,
      });
      return;
    }

    setEcoCoins((prev) => prev - badge.cost);
    setOwnedBadges((prev) => [...prev, badge.id]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-16 py-12 relative overflow-hidden">
      {showConfetti && (
        <Confetti width={width} height={height} recycle={false} />
      )}

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mt-10 mb-12"
      >
        <h1 className="text-5xl font-bold text-green-400 mb-2">
          Rewards & Badges
        </h1>
        <p className="text-gray-400 text-lg">
          Earn badges and rewards for your eco-friendly achievements 🌍
        </p>

        <div className="mt-8 flex flex-col md:flex-row justify-center gap-8">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-60">
            <p className="text-gray-400 text-sm">EcoCoins</p>
            <h2 className="text-3xl font-bold text-green-400">{ecoCoins}</h2>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-60">
            <p className="text-gray-400 text-sm">Experience (EXP)</p>
            <h2 className="text-3xl font-bold text-blue-400">{exp}</h2>
            <button
              onClick={handleExchange}
              className="mt-3 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 
             text-black font-semibold py-2 rounded-full transition-all"
            >
              <Repeat className="w-5 h-5 rounded-full" /> EXP → EcoCoins
            </button>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-60">
            <p className="text-gray-400 text-sm">Badges Owned</p>
            <h2 className="text-3xl font-bold text-amber-400">
              {ownedBadges.length}
            </h2>
          </div>
        </div>
      </motion.section>

      {/* Badges Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            whileHover={{ scale: 1.05 }}
            className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col items-center text-center shadow-lg hover:shadow-green-500/30 transition-all"
          >
            <div className="text-6xl mb-3">{badge.icon}</div>
            <h3 className={`text-xl font-semibold ${badge.color}`}>
              {badge.name}
            </h3>
            <p className="text-gray-400 mt-2 mb-4">
              {badge.cost.toLocaleString()} EcoCoins
            </p>

            <button
              onClick={() => handleBuy(badge)}
              disabled={ownedBadges.includes(badge.id)}
              className={`w-full py-2 rounded-lg font-semibold transition-all ${
                ownedBadges.includes(badge.id)
                  ? "bg-green-900 text-green-400 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-400 text-black"
              }`}
            >
              {ownedBadges.includes(badge.id) ? "Owned ✅" : "Buy Badge"}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Owned Badges Section */}
      {ownedBadges.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold text-green-400 mb-4">
            Your Badges
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {badges
              .filter((b) => ownedBadges.includes(b.id))
              .map((b) => (
                <motion.div
                  key={b.id}
                  whileHover={{ rotate: 5 }}
                  className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center gap-2"
                >
                  <span className="text-3xl">{b.icon}</span>
                  <span className={`${b.color} font-semibold`}>{b.name}</span>
                </motion.div>
              ))}
          </div>
        </motion.div>
      )}

      {/* ⚠️ Error Modal */}
      <AnimatePresence>
        {modal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-zinc-900 border border-red-500/40 p-8 rounded-2xl max-w-md text-center shadow-lg"
            >
              <AlertCircle className="text-red-400 w-10 h-10 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-red-400 mb-2">
                Insufficient Balance
              </h3>
              <p className="text-gray-300 mb-6">{modal.message}</p>
              <button
                onClick={() => setModal({ show: false, message: "" })}
                className="px-6 py-2 bg-red-500 hover:bg-red-400 text-black rounded-lg font-semibold"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
