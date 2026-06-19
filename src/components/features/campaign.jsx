// src/pages/Campaigns.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

export default function Campaigns() {
  const { width, height } = useWindowSize();

  const [joinedCampaigns, setJoinedCampaigns] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [ecoCoins, setEcoCoins] = useState(0);

  // ✅ Retrieve logged-in user data on load
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("evora_loggedInUser"));
    if (userData) {
      setEcoCoins(userData.ecoPoints || 0);
      setJoinedCampaigns(userData.joinedCampaigns || []);
    }
  }, []);

  const campaigns = [
    {
      id: 1,
      title: "Environment Day Marathon",
      description:
        "Join our annual run to spread awareness about clean air and sustainable fitness habits.",
      reward: "500 EcoCoins + Marathon Shirt",
      progress: 40,
      institutions: [
        { name: "IIT Delhi", students: 120 },
        { name: "Delhi University", students: 200 },
      ],
      image:
        "https://images.unsplash.com/photo-1570004119777-2b1786b0e5bd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    },
    {
      id: 2,
      title: "Monsoon Water-Saving Challenge",
      description:
        "Learn and apply creative ways to conserve water this monsoon. Track and share your daily water usage!",
      reward: "350 EcoCoins + Eco Water Bottle",
      progress: 65,
      institutions: [
        { name: "NIT Trichy", students: 90 },
        { name: "VIT Vellore", students: 150 },
      ],
      image:
        "https://images.unsplash.com/photo-1495774539583-885e02cca8c2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    },
    {
      id: 3,
      title: "Bird Migration Spotting Season",
      description:
        "Document bird migrations in your local area and contribute to our biodiversity database.",
      reward: "600 EcoCoins + Nature Journal",
      progress: 30,
      institutions: [
        { name: "IISc Bangalore", students: 75 },
        { name: "BITS Pilani", students: 110 },
      ],
      image:
        "https://images.unsplash.com/photo-1571871100521-c98f9130a027?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2071",
    },
    {
      id: 4,
      title: "Beach Cleanup Week",
      description:
        "Participate in cleaning local beaches and help restore marine habitats.",
      reward: "700 EcoCoins + Volunteer Certificate",
      progress: 75,
      institutions: [
        { name: "Goa University", students: 180 },
        { name: "Mumbai University", students: 210 },
      ],
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 5,
      title: "E-Waste Recycling Drive",
      description:
        "Collect and recycle your old electronics responsibly. Help reduce landfill waste!",
      reward: "400 EcoCoins + Recycle Kit",
      progress: 55,
      institutions: [
        { name: "Amity University", students: 160 },
        { name: "SRM Institute", students: 190 },
      ],
      image:
        "https://images.unsplash.com/photo-1759500657339-6e11b99a8882?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
    },
    {
      id: 6,
      title: "Tree Plantation Week",
      description:
        "Join forces to plant trees in your community and make your city greener.",
      reward: "500 EcoCoins + Seed Pack",
      progress: 80,
      institutions: [
        { name: "Lovely Professional University", students: 230 },
        { name: "Anna University", students: 170 },
      ],
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    },
    {
      id: 7,
      title: "Plastic-Free Campus Drive",
      description:
        "Pledge to eliminate single-use plastics from your campus and daily life.",
      reward: "450 EcoCoins + Tote Bag",
      progress: 70,
      institutions: [
        { name: "Christ University", students: 190 },
        { name: "Manipal University", students: 150 },
      ],
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
    },
    {
      id: 8,
      title: "Solar Energy Awareness",
      description:
        "Attend online seminars and learn the power of solar energy for sustainable living.",
      reward: "300 EcoCoins + Solar Badge",
      progress: 20,
      institutions: [
        { name: "IIT Bombay", students: 95 },
        { name: "Jadavpur University", students: 130 },
      ],
      image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1",
    },
    {
      id: 9,
      title: "Green Coding Hackathon",
      description:
        "Build eco-friendly tech solutions with low-energy algorithms to minimize power consumption.",
      reward: "1000 EcoCoins + Swag Kit",
      progress: 50,
      institutions: [
        { name: "IIIT Hyderabad", students: 120 },
        { name: "MIT-WPU", students: 150 },
      ],
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7",
    },
    {
      id: 10,
      title: "Composting at Home Workshop",
      description:
        "Learn how to compost organic waste efficiently and turn it into garden gold.",
      reward: "250 EcoCoins + Gardening Kit",
      progress: 45,
      institutions: [
        { name: "Delhi Technical University", students: 140 },
        { name: "Pune University", students: 100 },
      ],
      image: "https://images.unsplash.com/photo-1562095241-8c6714fd4178",
    },
  ];

  const leaderboard = [
    { name: "IIT Delhi", score: 9200 },
    { name: "VIT Vellore", score: 8700 },
    { name: "BITS Pilani", score: 8500 },
    { name: "IISc Bangalore", score: 8200 },
    { name: "NIT Trichy", score: 7900 },
  ];

  // ✅ Handle join campaign and update localStorage
  const handleJoin = (id) => {
    const userData = JSON.parse(localStorage.getItem("evora_loggedInUser"));

    if (!userData) {
      alert("Please login to join campaigns!");
      return;
    }

    if (!joinedCampaigns.includes(id)) {
      const campaign = campaigns.find((c) => c.id === id);
      const newJoined = [...joinedCampaigns, id];
      const updatedCoins = ecoCoins + (campaign.ecoReward || 0);

      // Update local state
      setJoinedCampaigns(newJoined);
      setEcoCoins(updatedCoins);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);

      // ✅ Update in localStorage
      const updatedUser = {
        ...userData,
        ecoPoints: updatedCoins,
        joinedCampaigns: newJoined,
      };
      localStorage.setItem("evora_loggedInUser", JSON.stringify(updatedUser));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 relative overflow-hidden">
      {showConfetti && <Confetti width={width} height={height} />}

      {/* Hero Section */}
      <section className="mb-12 mt-10">
        <h1 className="text-5xl font-bold text-green-400 mb-4">
          Eco Campaigns
        </h1>
        <p className="text-gray-300 max-w-2xl">
          Participate in impactful environmental campaigns and earn rewards
          while helping the planet.
        </p>
        <div className="mt-4 flex gap-6 text-gray-400">
          <p>🌿 Joined: {joinedCampaigns.length}</p>
          <p>🏆 Completed: 0</p>
          <p>💰 Rewards Earned: {ecoCoins} EcoCoins</p>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Campaign Cards */}
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          {campaigns.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ scale: 1.03 }}
              className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-green-500/30 transition-all duration-300 border border-zinc-800"
            >
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-5">
                <h2 className="text-xl font-semibold text-green-400">
                  {c.title}
                </h2>
                <p className="text-gray-400 text-sm mt-2 mb-4">
                  {c.description}
                </p>

                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden mb-4">
                  <div
                    className="bg-green-400 h-full"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>

                <p className="text-sm text-gray-400 mb-2">
                  🎁 <span className="text-green-300">{c.reward}</span>
                </p>

                <h4 className="font-semibold text-gray-300 mb-2">
                  Participating Institutions:
                </h4>
                <ul className="text-sm text-gray-400 space-y-1 mb-4">
                  {c.institutions.map((i, idx) => (
                    <li key={idx}>
                      {i.name} — {i.students} students
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleJoin(c.id)}
                  disabled={joinedCampaigns.includes(c.id)}
                  className={`w-full py-2 rounded-lg font-semibold transition-all ${
                    joinedCampaigns.includes(c.id)
                      ? "bg-green-900 text-green-400 cursor-not-allowed"
                      : "bg-green-500 text-black hover:bg-green-400"
                  }`}
                >
                  {joinedCampaigns.includes(c.id)
                    ? "Joined ✅"
                    : "Join Campaign"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leaderboard */}
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 h-fit">
          <h3 className="text-2xl font-bold text-green-400 mb-4">
            Leaderboard
          </h3>
          <ul className="space-y-3">
            {leaderboard.map((item, index) => (
              <li
                key={index}
                className={`flex justify-between py-2 px-3 rounded-lg ${
                  index === 0
                    ? "bg-yellow-500/20 text-yellow-400"
                    : index === 1
                    ? "bg-gray-400/20 text-gray-300"
                    : index === 2
                    ? "bg-orange-500/20 text-orange-400"
                    : "bg-zinc-800 text-gray-300"
                }`}
              >
                <span>{item.name}</span>
                <span>{item.score} pts</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
