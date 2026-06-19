import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, Leaf, Puzzle, Trophy, Star, Award } from "lucide-react";
import { getLoggedInUser, updateUserXP } from "../../utils/storage";

const quizData = [
  {
    question: "Which gas is responsible for global warming?",
    options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
    answer: "Carbon Dioxide",
  },
  {
    question: "Which of these is a renewable energy source?",
    options: ["Coal", "Wind", "Petrol", "Diesel"],
    answer: "Wind",
  },
  {
    question: "Which practice helps reduce waste?",
    options: ["Burning trash", "Recycling", "Throwing in rivers", "Littering"],
    answer: "Recycling",
  },
  {
    question: "What is the main source of energy for Earth?",
    options: ["The Moon", "The Sun", "The Oceans", "Volcanoes"],
    answer: "The Sun",
  },
  {
    question: "Which of the following contributes to deforestation?",
    options: [
      "Tree planting",
      "Logging",
      "Forest protection",
      "Recycling paper",
    ],
    answer: "Logging",
  },
  {
    question: "What can we use instead of plastic bags?",
    options: ["Paper bags", "Metal bags", "Glass bottles", "Plastic bottles"],
    answer: "Paper bags",
  },
  {
    question: "Which process converts waste materials into new materials?",
    options: ["Refining", "Recycling", "Evaporation", "Deforestation"],
    answer: "Recycling",
  },
  {
    question: "What is the largest source of renewable energy on Earth?",
    options: ["Wind", "Hydropower", "Solar", "Geothermal"],
    answer: "Solar",
  },
  {
    question: "Which of these causes air pollution?",
    options: [
      "Planting trees",
      "Burning fossil fuels",
      "Using solar panels",
      "Walking",
    ],
    answer: "Burning fossil fuels",
  },
  {
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
    answer: "Carbon Dioxide",
  },
  {
    question: "What is the term for saving and using water wisely?",
    options: [
      "Water harvesting",
      "Water pollution",
      "Water conservation",
      "Water erosion",
    ],
    answer: "Water conservation",
  },
  {
    question: "What type of waste is biodegradable?",
    options: ["Plastic", "Glass", "Fruit peels", "Metal cans"],
    answer: "Fruit peels",
  },
  {
    question: "Which of these is an example of e-waste?",
    options: ["Old laptop", "Banana peel", "Glass bottle", "Newspaper"],
    answer: "Old laptop",
  },
  {
    question: "What can individuals do to reduce their carbon footprint?",
    options: [
      "Use public transport",
      "Burn more fuel",
      "Cut more trees",
      "Waste electricity",
    ],
    answer: "Use public transport",
  },
  {
    question: "Which of these animals is endangered due to melting ice caps?",
    options: ["Polar bear", "Elephant", "Kangaroo", "Tiger"],
    answer: "Polar bear",
  },
];

const riddles = [
  {
    question: "I’m green but not a leaf, I grow but need no soil. What am I?",
    answer: "Algae",
  },
  {
    question: "I clean the air but cannot move. I drink sunlight. What am I?",
    answer: "Tree",
  },
];

const puzzles = [
  {
    title: "Eco Match",
    desc: "Match the green habits with their benefits (coming soon!)",
  },
  {
    title: "Recycle Rush",
    desc: "Sort items into correct bins (coming soon!)",
  },
];

export default function Games() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [section, setSection] = useState("quiz");

  // 🌱 Gamification States
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [badges, setBadges] = useState([]);

  // 🎯 Load progress
  useEffect(() => {
    const savedXP = localStorage.getItem("ecoXP");
    const savedLevel = localStorage.getItem("ecoLevel");
    const savedBadges = localStorage.getItem("ecoBadges");
    if (savedXP) setXp(parseInt(savedXP));
    if (savedLevel) setLevel(parseInt(savedLevel));
    if (savedBadges) setBadges(JSON.parse(savedBadges));
  }, []);

  // 💾 Save progress
  useEffect(() => {
    localStorage.setItem("ecoXP", xp);
    localStorage.setItem("ecoLevel", level);
    localStorage.setItem("ecoBadges", JSON.stringify(badges));
  }, [xp, level, badges]);

  const currentQuestion = quizData[current];

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === currentQuestion.answer) {
      setScore((prev) => prev + 1);
      addXP(13);
    }
    setTimeout(() => {
      if (current + 1 < quizData.length) {
        setCurrent((prev) => prev + 1);
        setSelected("");
      } else {
        setFinished(true);
        addXP(20);
      }
    }, 1000);
  };

  // 🏆 Add XP + handle level-ups + badges
  const addXP = (amount) => {
    setXp((prevXP) => {
      const newXP = prevXP + amount;

      // 💾 Update logged-in user XP in localStorage
      updateUserXP(amount);

      if (newXP >= level * 200) {
        setLevel((lvl) => lvl + 1);
        unlockBadge(`Level ${level + 1} Achieved`);
      }
      return newXP;
    });
  };

  const unlockBadge = (badgeName) => {
    if (!badges.includes(badgeName)) {
      setBadges((prev) => [...prev, badgeName]);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center py-16">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl mt-15 font-bold mb-8 text-neon-green drop-shadow-[0_0_8px_#39ff14]"
      >
        EcoLearning Games 🎮
      </motion.h1>

      {/* 🎮 Gamification Dashboard */}
      <div className="w-full max-w-4xl mb-12 text-center">
        <div className="flex justify-around items-center flex-wrap gap-6">
          <div className="p-4 bg-black/60 border border-gray-800 rounded-2xl w-48 shadow-lg">
            <h3 className="text-gray-400 text-sm mb-1">Level</h3>
            <p className="text-3xl font-bold text-neon-green">{level}</p>
          </div>
          <div className="p-4 bg-black/60 border border-gray-800 rounded-2xl w-48 shadow-lg">
            <h3 className="text-gray-400 text-sm mb-1">XP</h3>
            <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden">
              <div
                className="bg-neon-green h-3"
                style={{ width: `${(xp % (level * 200)) / 2}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-400 mt-1">{xp} XP</p>
          </div>
          <div className="p-4 bg-black/60 border border-gray-800 rounded-2xl w-48 shadow-lg">
            <h3 className="text-gray-400 text-sm mb-1">Badges</h3>
            <div className="flex justify-center gap-2 flex-wrap">
              {badges.length === 0 ? (
                <p className="text-gray-600 text-sm">No badges yet 🕹️</p>
              ) : (
                badges.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="bg-neon-green/20 border border-neon-green rounded-full px-3 py-1 text-xs font-semibold"
                  >
                    {b}
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-6 mb-10">
        {[
          { id: "quiz", label: "Quizzes", icon: Brain },
          { id: "riddle", label: "Riddles", icon: Leaf },
          { id: "puzzle", label: "Puzzles", icon: Puzzle },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setSection(tab.id);
              setCurrent(0);
              setScore(0);
              setFinished(false);
            }}
            className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border transition-all ${
              section === tab.id
                ? "border-neon-green bg-neon-green/10 text-neon-green"
                : "border-gray-700 text-gray-400 hover:text-white"
            }`}
          >
            <tab.icon className="w-5 h-5" />
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-3xl text-center"
      >
        {/* 🧠 Quiz Section */}
        {section === "quiz" && (
          <div className="p-6 bg-black/60 border border-gray-800 rounded-2xl shadow-lg">
            {!finished ? (
              <>
                <h2 className="text-xl font-semibold mb-4">
                  {quizData[current].question}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quizData[current].options.map((opt) => (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      key={opt}
                      onClick={() => handleAnswer(opt)}
                      disabled={selected !== ""}
                      className={`p-3 rounded-xl border text-sm transition-all duration-300 ${
                        selected
                          ? opt === quizData[current].answer
                            ? "border-neon-green bg-neon-green/10"
                            : "border-red-600 bg-red-600/10"
                          : "border-gray-700 hover:border-neon-green"
                      }`}
                    >
                      {opt}
                    </motion.button>
                  ))}
                </div>
                <p className="text-gray-400 mt-4">
                  Question {current + 1} / {quizData.length}
                </p>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-center"
              >
                <Trophy className="w-12 h-12 text-neon-green mx-auto mb-3" />
                <h2 className="text-2xl font-semibold">
                  You scored {score} / {quizData.length} 🥳
                </h2>
                <p className="text-sm text-gray-400 mt-2">
                  +100 XP Reward Earned!
                </p>
                <button
                  onClick={() => {
                    setCurrent(0);
                    setScore(0);
                    setFinished(false);
                  }}
                  className="mt-4 px-6 py-2 bg-neon-green text-black rounded-full font-semibold"
                >
                  Play Again
                </button>
              </motion.div>
            )}
          </div>
        )}

        {/* 🌿 Riddle Section */}
        {section === "riddle" && (
          <div className="space-y-6">
            {riddles.map((r, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="p-5 bg-black/60 border border-gray-800 rounded-2xl shadow-lg"
              >
                <p className="text-lg font-medium mb-3">{r.question}</p>
                <details className="cursor-pointer text-gray-400">
                  <summary className="text-neon-green font-semibold">
                    Reveal Answer
                  </summary>
                  <p className="mt-2">{r.answer}</p>
                </details>
              </motion.div>
            ))}
          </div>
        )}

        {/* 🧩 Puzzle Section */}
        {section === "puzzle" && (
          <div className="grid sm:grid-cols-2 gap-6">
            {puzzles.map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="p-6 border border-gray-800 bg-black/60 rounded-2xl shadow-lg"
              >
                <h3 className="text-xl font-semibold text-neon-green mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-400">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* 🏆 Eco Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-4xl mt-20 bg-black/60 border border-gray-800 rounded-2xl shadow-lg p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-neon-green drop-shadow-[0_0_8px_#39ff14]">
          🌿 Eco Leaderboard
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-neon-green">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">School</th>
                <th className="py-3 px-4 text-right">EcoPoints</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  rank: 1,
                  name: "Akshat",
                  school: "The Asian School, Dehradun",
                  points: 1500,
                },
                {
                  rank: 2,
                  name: "Riya Sharma",
                  school: "Doon International School",
                  points: 1350,
                },
                {
                  rank: 3,
                  name: "Aarav Singh",
                  school: "St. Joseph’s Academy",
                  points: 1220,
                },
                {
                  rank: 4,
                  name: "Ishita Verma",
                  school: "The Heritage School",
                  points: 1100,
                },
                {
                  rank: 5,
                  name: "Vihaan Rawat",
                  school: "DAV Public School",
                  points: 980,
                },
                {
                  rank: 6,
                  name: "Kriti Joshi",
                  school: "Brightlands School",
                  points: 940,
                },
                {
                  rank: 7,
                  name: "Ananya Mehta",
                  school: "Carman School Dalanwala",
                  points: 870,
                },
                {
                  rank: 8,
                  name: "Aditya Negi",
                  school: "The Aryan School",
                  points: 830,
                },
                {
                  rank: 9,
                  name: "Sneha Thapa",
                  school: "Marshall School",
                  points: 770,
                },
                {
                  rank: 10,
                  name: "Karan Bisht",
                  school: "Scholars Home",
                  points: 720,
                },
              ].map((user, i) => {
                let rowStyle =
                  "border-b border-gray-800 hover:bg-neon-green/10 transition-colors";

                if (user.rank === 1)
                  rowStyle += " bg-yellow-500/20 text-yellow-400 font-semibold";
                else if (user.rank === 2)
                  rowStyle += " bg-gray-400/20 text-gray-300 font-semibold";
                else if (user.rank === 3)
                  rowStyle += " bg-amber-700/20 text-amber-400 font-semibold";

                return (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className={rowStyle}
                  >
                    <td className="py-3 px-4">{user.rank}</td>
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.school}</td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {user.points}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-500 text-sm mt-4">
          Showing top 10 out of 500 eco-students 🌱
        </p>
      </motion.div>
    </div>
  );
}
