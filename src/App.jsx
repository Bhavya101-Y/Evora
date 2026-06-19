import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "./App.css";

import Home from "./components/Home/Home.jsx";
import EcoLearning from "./pages/ecoleaning/index.jsx";
import Lessons from "./pages/ecoleaning/lessons.jsx";
import Navbar from "./components/Home/Navbar.jsx";
import Maps from "./components/features/maps.jsx";
import Games from "./pages/ecoleaning/games.jsx";
import Footer from "./components/Home/footer.jsx";
import Ar from "./components/features/ar.jsx";
import Campaign from "./components/features/campaign.jsx";
import Rewards from "./components/features/reward.jsx";
import RewardStore from "./components/features/rewardstore.jsx";
import LeaderboardandChallenges from "./components/features/leaderboardandchallenges.jsx";
import Loader from "./loader.jsx";
import { initializeDefaultUser } from "./utils/storage";
import Auth from "./components/Auth.jsx";
import Feed from "./components/features/feed.jsx";
// import MissionAndQuest from "./components/features/missionAndQuest.jsx";
import ComingSoon from "./comingSoon.jsx";
import Chatbot from "./components/features/chatbot.jsx";

initializeDefaultUser(); // ensures default user exists in localStorage


function App() {
  const [loading, setLoading] = useState(true);

  // Simulate a short backend load (replace this with actual data fetching if needed)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader /> // 🌱 Show loader until content is ready
      ) : (
        <div className="transition-opacity duration-700 ease-in-out opacity-100">
          <Navbar />
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ecolearning" element={<EcoLearning />} />
              <Route path="/lessons" element={<Lessons />} />
              <Route path="/games" element={<Games />} />
              <Route path="/map" element={<Maps />} />
              <Route path="/ar" element={<Ar />} />
              <Route path="/campaign" element={<Campaign />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/rewardstore" element={<RewardStore />} />
              <Route
                path="/leaderboardandchallenges"
                element={<LeaderboardandChallenges />}
              />
              <Route path="/login" element={<Auth/>}/>
              <Route path="/feed" element={<Feed/>}/>
              <Route path='/comingSoon' element={<ComingSoon/>}/>
              <Route path="/missionandquest" element={<ComingSoon/>}/>
              <Route path="/chatbot" element={<Chatbot/>}/>
              <Route path="*" element={<Home />} />
            </Routes> 
          </Router>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
