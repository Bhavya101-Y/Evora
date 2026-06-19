import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { PlayCircle, Gift, XCircle } from "lucide-react";
import { getUserData, setUserData } from "../../utils/storage";

const lessonsData = [
  {
    id: 1,
    title: "Introduction to Environment",
    desc: "The environment is everything around us...",
    url: "https://www.youtube.com/embed/gEk6JLJNg0U",
    duration: "2:58",
  },
  {
    id: 2,
    title: "Water Cycle?",
    desc: "The water cycle is the continuous movement of water...",
    url: "https://www.youtube.com/embed/zBnKgwnn7i4",
    duration: "1:48",
  },
  {
    id: 3,
    title: "Ecosystem and Biodiversity",
    desc: "Explains what an ecosystem is and how components interact.",
    url: "https://www.youtube.com/embed/lYt99p1OWjg",
    duration: "2:05",
  },
  {
    id: 4,
    title: "Soil, Plants and Food System",
    desc: "Soil provides nutrients and support for plants to grow.",
    url: "https://www.youtube.com/embed/4Hhiy9HYIQ8",
    duration: "00:40",
  },
  {
    id: 5,
    title: "Pollution",
    desc: "Air, water, and land pollution occur when harmful substances contaminate the environment.",
    url: "https://www.youtube.com/embed/J3Df0-ZJ_WA",
    duration: "2:04",
  },
];

const Lessons = () => {
  const [currentLesson, setCurrentLesson] = useState(lessonsData[0]);
  const [ecoPoints, setEcoPoints] = useState(0);
  const [watchedLessons, setWatchedLessons] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const playerRef = useRef(null);

  // Load user data
  useEffect(() => {
    const user = getUserData();
    if (user) {
      setEcoPoints(user.ecoPoints || 0);
      setWatchedLessons(user.watchedLessons || []);
    }
  }, []);

  // Load YouTube IFrame API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      window.document.body.appendChild(tag);
    } else {
      loadPlayer(currentLesson);
    }

    window.onYouTubeIframeAPIReady = () => loadPlayer(currentLesson);

    return () => {
      if (playerRef.current) playerRef.current.destroy();
    };
    // eslint-disable-next-line
  }, [currentLesson]);

  // Load and initialize player
  const loadPlayer = (lesson) => {
    if (!lesson) return;
    if (playerRef.current) playerRef.current.destroy();

    playerRef.current = new window.YT.Player("yt-player", {
      height: "400",
      width: "100%",
      videoId: extractVideoId(lesson.url),
      playerVars: { autoplay: 1, controls: 1, rel: 0, modestbranding: 1 },
      events: {
        onStateChange: onPlayerStateChange,
      },
    });
  };

  // Extract video ID from embed URL
  const extractVideoId = (url) => {
    const match = url.match(/embed\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : "";
  };

  // Detect video end
  const onPlayerStateChange = (event) => {
    if (event.data === window.YT.PlayerState.ENDED) {
      handleLessonComplete();
    }
  };

  // Reward logic
  const handleLessonComplete = () => {
    const user = getUserData();
    if (!user) return alert("Please log in first!");

    if (watchedLessons.includes(currentLesson.id)) return;

    const newPoints = ecoPoints + 5;
    const updatedWatched = [...watchedLessons, currentLesson.id];
    const updatedUser = {
      ...user,
      ecoPoints: newPoints,
      watchedLessons: updatedWatched,
    };

    setEcoPoints(newPoints);
    setWatchedLessons(updatedWatched);
    setUserData(updatedUser);

    // Show reward modal
    setShowModal(true);

    // Auto-hide modal after 3 seconds
    setTimeout(() => setShowModal(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      {/* Reward Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-gray-900 border border-green-500/40 rounded-2xl p-6 shadow-lg text-center max-w-sm w-full mx-4"
          >
            <div className="flex justify-end">
              <button onClick={() => setShowModal(false)}>
                <XCircle className="w-6 h-6 text-gray-400 hover:text-white transition" />
              </button>
            </div>

            <Gift className="w-14 h-14 text-neon-green mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-neon-green mb-2">
              +5 Eco Points!
            </h2>
            <p className="text-gray-300">
              You’ve completed <span className="text-green-400">{currentLesson.title}</span> 🌿
            </p>
          </motion.div>
        </div>
      )}

      {/* Video Section */}
      <div className="flex-1 mt-15 p-6 md:p-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-4 text-neon-green"
        >
          {currentLesson.title}
        </motion.h1>

        <div className="rounded-2xl overflow-hidden shadow-lg border border-neon-green/40">
          <div id="yt-player" className="rounded-xl w-full md:h-[60vh] h-[40vh]" />
        </div>

        <p className="mt-6 text-gray-300 max-w-3xl">{currentLesson.desc}</p>

        <div className="mt-8 p-6 bg-black/60 border border-neon-green/30 rounded-2xl">
          <div className="flex items-center gap-4 mb-4">
            <Gift className="w-8 h-8 text-neon-green" />
            <h2 className="text-2xl font-semibold text-neon-green">
              Eco Points: {ecoPoints}
            </h2>
          </div>
          <p className="text-gray-400">
            Watch full lessons to automatically earn{" "}
            <span className="text-neon-green font-semibold">+5 Eco Points</span> each!
          </p>
        </div>
      </div>

      {/* Sidebar */}
      <div className="md:w-96 mt-15 w-full bg-black/70 border-l border-neon-green/20 p-6 space-y-5 overflow-y-auto">
        <h2 className="text-2xl font-semibold text-neon-green mb-2">
          Lessons
        </h2>
        {lessonsData.map((lesson) => (
          <motion.div
            key={lesson.id}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(57,255,20,0.05)" }}
            transition={{ duration: 0.2 }}
            onClick={() => setCurrentLesson(lesson)}
            className={`cursor-pointer p-4 rounded-xl border ${
              currentLesson.id === lesson.id
                ? "border-neon-green bg-neon-green/10"
                : "border-gray-800"
            }`}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">{lesson.title}</h3>
              <PlayCircle className="w-5 h-5 text-neon-green" />
            </div>
            <p className="text-gray-400 text-sm mt-1">{lesson.desc}</p>
            <span className="text-xs text-gray-500 mt-2 block">
              Duration: {lesson.duration}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Lessons;
