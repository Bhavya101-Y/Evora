import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { Gift, AlertCircle } from "lucide-react";

export default function RewardStore() {
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(false);
  const [modal, setModal] = useState({ show: false, message: "", type: "" });

  // 🟢 Dummy Owned Badges
  const ownedBadges = ["Eco Learner", "Tree Guardian", "Plastic Buster", "Green Innovator"];

  // 🏷️ Mock Reward Store Data
  const rewards = [
    {
      id: 1,
      name: "Google Play ₹200 Coupon",
      badgeRequired: "Green Innovator",
      value: "₹200",
      description: "Redeem for app and game purchases on Google Play.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg",
    },
    {
      id: 2,
      name: "Amazon ₹300 Gift Card",
      badgeRequired: "Plastic Buster",
      value: "₹300",
      description: "Shop anything you like on Amazon with this card.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },
    {
      id: 3,
      name: "MakeMyTrip ₹500 Off",
      badgeRequired: "Travel Saver",
      value: "₹500",
      description: "Enjoy discounts on flights and hotels.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Makemytrip_logo.svg/500px-Makemytrip_logo.svg.png",
    },
    {
      id: 4,
      name: "Swiggy ₹150 Discount",
      badgeRequired: "Food Rescuer",
      value: "₹150",
      description: "Save on your next online food order.",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/Swiggy_Logo.svg/500px-Swiggy_Logo.svg.png",
    },
    {
      id: 5,
      name: "Flipkart ₹250 Gift Card",
      badgeRequired: "Earth Guardian",
      value: "₹250",
      description: "Redeem for electronics, fashion, and more.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Flipkart_Logo_as_of_2025.png/500px-Flipkart_Logo_as_of_2025.png",
    },
    {
      id: 6,
      name: "Netflix 1-Month Subscription",
      badgeRequired: "Sustainability Guru",
      value: "₹499",
      description: "Enjoy your favorite shows and movies ad-free.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
    },
    {
      id: 7,
      name: "Spotify 3-Month Premium",
      badgeRequired: "Tree Guardian",
      value: "₹299",
      description: "Stream unlimited music with no ads.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    },
    {
      id: 8,
      name: "Myntra ₹400 Coupon",
      badgeRequired: "Eco Learner",
      value: "₹400",
      description: "Shop trendy fashion sustainably.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/65c5da9f878952603e370d03_Myntra-Logo_1.svg/500px-65c5da9f878952603e370d03_Myntra-Logo_1.svg.png",
    },
    {
      id: 9,
      name: "Zomato Gold 1 Month",
      badgeRequired: "Compost Champ",
      value: "₹200",
      description: "Exclusive dining and delivery offers.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Zomato_Logo.svg/500px-Zomato_Logo.svg.png",
    },
    {
      id: 10,
      name: "Google Cloud $25 Credits",
      badgeRequired: "Eco Warrior",
      value: "$25",
      description: "Redeem credits for developer and cloud services.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/500px-Google_Cloud_logo.svg.png",
    },
  ];

  const handleRedeem = (reward) => {
    if (!ownedBadges.includes(reward.badgeRequired)) {
      setModal({
        show: true,
        message: `You need the "${reward.badgeRequired}" badge to redeem this reward.`,
        type: "error",
      });
      return;
    }

    setShowConfetti(true);
    setModal({
      show: true,
      message: `🎉 Congratulations! You’ve successfully redeemed the ${reward.name}. Enjoy your ${reward.value} reward!`,
      type: "success",
    });
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-16 py-16 relative overflow-hidden">
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} tweenDuration={200} />}

      {/* 🏆 Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 mt-10"
      >
        <h1 className="text-5xl font-bold text-green-400 mb-3">Reward Store</h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          Exchange your <span className="text-green-400 font-semibold">eco badges</span> for
          exclusive real-world rewards and discounts from your favorite brands.
        </p>
      </motion.div>

      {/* 🪙 Owned Badges Display */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-semibold text-amber-400 mb-3">Your Owned Badges</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {ownedBadges.map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full text-sm text-green-400 shadow-md"
            >
              {badge}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🎁 Rewards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {rewards.map((reward) => {
          const isEligible = ownedBadges.includes(reward.badgeRequired);
          return (
            <motion.div
              key={reward.id}
              whileHover={{ scale: 1.03 }}
              className={`relative bg-zinc-900 border ${
                isEligible ? "border-green-500/40" : "border-zinc-700"
              } p-6 rounded-2xl shadow-lg hover:shadow-green-500/20 transition-all`}
            >
              <img
                src={reward.logo}
                alt={reward.name}
                className="h-12 mx-auto mb-4 object-contain"
              />
              <h3 className="text-xl font-semibold text-green-400 mb-2">{reward.name}</h3>
              <p className="text-gray-400 text-sm mb-3">{reward.description}</p>
              <p className="text-amber-400 font-semibold text-sm mb-4">
                Requires Badge: {reward.badgeRequired}
              </p>
              <button
                onClick={() => handleRedeem(reward)}
                disabled={!isEligible}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg font-semibold transition-all ${
                  isEligible
                    ? "bg-green-500 hover:bg-green-400 text-black"
                    : "bg-gray-700 text-gray-400 cursor-not-allowed"
                }`}
              >
                <Gift className="w-5 h-5" />
                {isEligible ? "Redeem Reward" : "Badge Required"}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* ⚠️ Modal */}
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
              className={`p-8 rounded-2xl max-w-md text-center shadow-lg ${
                modal.type === "success"
                  ? "bg-zinc-900 border border-green-500/40"
                  : "bg-zinc-900 border border-red-500/40"
              }`}
            >
              {modal.type === "success" ? (
                <Gift className="text-green-400 w-10 h-10 mx-auto mb-4" />
              ) : (
                <AlertCircle className="text-red-400 w-10 h-10 mx-auto mb-4" />
              )}
              <p
                className={`text-lg font-semibold mb-4 ${
                  modal.type === "success" ? "text-green-400" : "text-red-400"
                }`}
              >
                {modal.type === "success" ? "Reward Redeemed!" : "Cannot Redeem"}
              </p>
              <p className="text-gray-300 mb-6">{modal.message}</p>
              <button
                onClick={() => setModal({ show: false, message: "", type: "" })}
                className={`px-6 py-2 rounded-lg font-semibold ${
                  modal.type === "success"
                    ? "bg-green-500 hover:bg-green-400 text-black"
                    : "bg-red-500 hover:bg-red-400 text-black"
                }`}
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
