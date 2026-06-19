import React, { useState, useEffect } from "react";

/**
 * Feed.jsx
 * - Three-column layout: Left (profile), Center (feed), Right (activity status)
 * - Dark + neon-green theme consistent with Eco-Connect
 * - Likes, comments (press Enter to post)
 * - Shows logged-in user's ecoCoins from localStorage
 * - Right column: live nearby activities (dummy data), with small chips and timestamps
 */

const Feed = () => {
  // logged-in user's ecoCoins (read from localStorage)
  const [ecoCoins, setEcoCoins] = useState(0);

  // feed interactions
  const [likedPosts, setLikedPosts] = useState([]);
  const [commentToggles, setCommentToggles] = useState({});
  const [comments, setComments] = useState({});

  // sample posts (center column)
  const posts = [
    {
      id: 1,
      name: "Akshat Kala",
      title: "Planted 5 new saplings in my backyard 🌱",
      image:
        "https://media.istockphoto.com/id/1462151150/photo/hands-growing-a-young-plant.webp?a=1&b=1&s=612x612&w=0&k=20&c=bsWF6pxHjLHxNcRK5NR2p429QAFDaW_H3kQH6q0EIvE=",
      ecoPoints: 50,
      profile: "https://i.pravatar.cc/150?img=1",
      time: "2h",
    },
    {
      id: 2,
      name: "Priya Sharma",
      title: "Hosted a zero-plastic event at my college ♻️",
      image:
        "https://media.istockphoto.com/id/1192722940/photo/close-up-of-male-hands-that-opening-bottle.webp?a=1&b=1&s=612x612&w=0&k=20&c=E7xzsauKX24tAWr8Zph5x-QYyq2Azy_3szv5qfAUfYA=",
      ecoPoints: 80,
      profile: "https://i.pravatar.cc/150?img=2",
      time: "6h",
    },
    {
      id: 3,
      name: "Ravi Patel",
      title: "Built a home compost pit to manage kitchen waste 🍃",
      image:
        "https://images.unsplash.com/photo-1576083983802-7ac0103c9d23?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9tZSUyMGNvbXBvc3QlMjBwaXQlMjB0byUyMG1hbmFnZSUyMGtpdGNoZW4lMjB3YXN0ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      ecoPoints: 60,
      profile: "https://i.pravatar.cc/150?img=3",
      time: "1d",
    },
    {
      id: 4,
      name: "Sneha Verma",
      title: "Reused bottles to create planters 🌼",
      image:
        "https://images.unsplash.com/photo-1669065514419-8490bf3730f4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFJldXNlZCUyMGJvdHRsZXMlMjB0byUyMGNyZWF0ZSUyMHBsYW50ZXJzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      ecoPoints: 40,
      profile: "https://i.pravatar.cc/150?img=4",
      time: "1d",
    },
    {
      id: 5,
      name: "Rohit Mehta",
      title: "Organized a community cleanup drive 🌏",
      image:
        "https://plus.unsplash.com/premium_photo-1681152760811-5f0f6e0b7f0a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8T3JnYW5pemVkJTIwYSUyMGNvbW11bml0eSUyMGNsZWFudXAlMjBkcml2ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      ecoPoints: 100,
      profile: "https://i.pravatar.cc/150?img=5",
      time: "2d",
    },
  ];

  // right-side live activities (nearby)
  const nearbyActivities = [
    {
      id: 1,
      text: "Tree plantation at Central Park — 24 volunteers",
      time: "10m ago",
      type: "plant",
    },
    {
      id: 2,
      text: "Beach Cleanup started at Marina Beach",
      time: "30m ago",
      type: "cleanup",
    },
    {
      id: 3,
      text: "Community Workshop: Composting Basics",
      time: "1h ago",
      type: "workshop",
    },
    {
      id: 4,
      text: "Solar panel demo at City Library",
      time: "3h ago",
      type: "solar",
    },
    {
      id: 5,
      text: "E-waste collection drive at Market Street",
      time: "5h ago",
      type: "ewaste",
    },
    {
      id: 6,
      text: "Cycling rally for Low-Emission Day",
      time: "Yesterday",
      type: "rally",
    },
  ];

  useEffect(() => {
    const coins =
      localStorage.getItem("ecoCoins") ||
      (localStorage.getItem("evora_loggedInUser") &&
        (() => {
          try {
            const u = JSON.parse(localStorage.getItem("evora_loggedInUser"));
            return u?.ecoPoints ?? 0;
          } catch {
            return 0;
          }
        })());
    // coins might be string or number; coerce safely
    const val = coins ? parseInt(coins) : 0;
    setEcoCoins(Number.isNaN(val) ? 0 : val);
  }, []);

  // Like toggle
  const toggleLike = (id) => {
    setLikedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  // Comments toggle and add
  const toggleComments = (id) => {
    setCommentToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addComment = (id, text) => {
    if (!text || !text.trim()) return;
    setComments((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), text.trim()],
    }));
  };

  // map activity type to icon/color
  const activityIcon = (type) => {
    switch (type) {
      case "plant":
        return { emoji: "🌳", color: "bg-green-700/40" };
      case "cleanup":
        return { emoji: "🧹", color: "bg-blue-700/30" };
      case "workshop":
        return { emoji: "🧑‍🏫", color: "bg-yellow-700/30" };
      case "solar":
        return { emoji: "☀️", color: "bg-orange-700/30" };
      case "ewaste":
        return { emoji: "🔋", color: "bg-purple-700/30" };
      case "rally":
        return { emoji: "🚴", color: "bg-cyan-700/30" };
      default:
        return { emoji: "📣", color: "bg-gray-700/30" };
    }
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white px-4 md:px-8 lg:px-12 py-8">
      <div className="max-w-7xl mx-auto mt-15 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: Profile / Quick Actions - hidden on small screens */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-8 space-y-6">
            <div className="bg-[#070707]/80 border border-green-500/10 p-5 rounded-2xl shadow-[0_0_20px_#004d00]">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/150?img=8"
                  alt="user"
                  className="w-14 h-14 rounded-full border-2 border-green-400 shadow-sm"
                />
                <div>
                  <div className="text-lg font-semibold text-green-300">
                    You
                  </div>
                  <div className="text-xs text-gray-400">Eco-Connector</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between"></div>

              <div className="mt-4 space-y-2">
                <button className="w-full text-left bg-[#0b0b0b]/60 border border-green-500/10 px-3 py-2 rounded-lg hover:bg-green-800/10 transition">
                  ✨ My Activities
                </button>
                <button className="w-full text-left bg-[#0b0b0b]/60 border border-green-500/10 px-3 py-2 rounded-lg hover:bg-green-800/10 transition">
                  🏆 Achievements
                </button>
                <button className="w-full text-left bg-[#0b0b0b]/60 border border-green-500/10 px-3 py-2 rounded-lg hover:bg-green-800/10 transition">
                  ⚙️ Settings
                </button>
              </div>
            </div>

            <div className="bg-[#070707]/80 border border-green-500/10 p-4 rounded-2xl">
              <h3 className="text-sm text-gray-300 font-semibold mb-3">
                Quick Tips
              </h3>
              <ul className="text-xs text-gray-400 space-y-2">
                <li>• Use the Appreciate button to support posts</li>
                <li>• Join nearby events shown on the right</li>
                <li>• Exchange EXP for EcoCoins in Rewards</li>
              </ul>
            </div>
          </div>
        </aside>

        {/* CENTER: Feed */}
        <main className="col-span-1 lg:col-span-6 flex flex-col items-center gap-6">
          <div className="w-full max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold neon-text">
                Social and Peer Interaction
              </h2>
              <div className="hidden sm:flex items-center gap-3">
                <button className="text-sm bg-[#0b0b0b]/60 px-3 py-2 rounded-full border border-green-500/10 hover:bg-green-800/10 transition">
                  Following
                </button>
                <button className="text-sm bg-[#0b0b0b]/60 px-3 py-2 rounded-full border border-green-500/10 hover:bg-green-800/10 transition">
                  Nearby
                </button>
              </div>
            </div>

            {/* posts */}
            {posts.map((post) => (
              <article
                key={post.id}
                className="mb-6 bg-[#070707]/80 border border-green-500/10 rounded-2xl overflow-hidden shadow-[0_8px_30px_#00330033] hover:shadow-green-600/30 transition"
              >
                {/* header */}
                <div className="flex items-center gap-3 px-4 py-3">
                  <img
                    src={post.profile}
                    alt={post.name}
                    className="w-11 h-11 rounded-full border border-green-400/30"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-green-300">
                          {post.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {post.time} • {post.ecoPoints} pts
                        </p>
                      </div>
                      <span className="text-xs text-green-200/80 bg-green-900/10 px-3 py-1 rounded-full">
                        {post.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* image */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-72 object-cover border-t border-b border-green-500/6"
                />

                {/* body */}
                <div className="px-4 py-3">
                  <p className="text-gray-200 mb-3">{post.title}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={`rounded-full p-2 transition ${
                          likedPosts.includes(post.id)
                            ? "bg-red-700/20 text-red-400"
                            : "hover:bg-green-800/10 text-gray-300"
                        }`}
                        aria-label="like"
                      >
                        <svg
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill={
                            likedPosts.includes(post.id)
                              ? "currentColor"
                              : "none"
                          }
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M12 21s-7-4.35-9-7.5C1.5 10.5 3 6 7 5c2-0.5 4 1 5 2 1-1 3-2.5 5-2 4 1 5.5 5.5 4 8.5C19 16.65 12 21 12 21z" />
                        </svg>
                      </button>

                      <button
                        onClick={() => toggleComments(post.id)}
                        className="rounded-full p-2 hover:bg-green-800/10 text-gray-300 transition"
                        aria-label="comment"
                      >
                        <svg
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M21 15a4 4 0 0 1-4 4H8l-5 4V5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                        </svg>
                      </button>

                      <button
                        className="rounded-full p-2 hover:bg-green-800/10 text-gray-300 transition"
                        aria-label="share"
                        onClick={() =>
                          alert("Share functionality coming soon!")
                        }
                      >
                        <svg
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M4 12v7a1 1 0 0 0 1 1h7" />
                          <path d="M20 7l-8-4-8 4" />
                          <path d="M12 3v13" />
                        </svg>
                      </button>
                    </div>

                    <div className="text-sm text-green-300 font-medium">
                      {likedPosts.includes(post.id)
                        ? "Liked"
                        : `${Math.floor(Math.random() * 120) + 10} likes`}
                    </div>
                  </div>

                  {/* comments area */}
                  {commentToggles[post.id] && (
                    <div className="mt-3">
                      <input
                        type="text"
                        placeholder="Write a comment and press Enter..."
                        className="w-full bg-transparent border-b border-green-500/20 py-2 px-1 text-sm placeholder:text-gray-500 focus:outline-none"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            addComment(post.id, e.target.value);
                            e.target.value = "";
                          }
                        }}
                      />
                      <div className="mt-2 space-y-2 max-h-40 overflow-auto">
                        {(comments[post.id] || []).map((c, i) => (
                          <div
                            key={i}
                            className="text-sm text-green-200/90 bg-[#0b0b0b]/60 p-2 rounded"
                          >
                            {c}
                          </div>
                        ))}
                        {(!comments[post.id] ||
                          comments[post.id].length === 0) && (
                          <div className="text-xs text-gray-500 pt-1">
                            No comments yet — be the first!
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </main>

        {/* RIGHT: Activity Status (Nearby) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-8 space-y-6">
            <div className="bg-[#070707]/80 border border-green-500/10 p-4 rounded-2xl shadow-[0_0_20px_#002200]">
              <h3 className="text-sm text-gray-300 font-semibold mb-3">
                Nearby Activity
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Live events and actions happening near you
              </p>

              <div className="space-y-3">
                {nearbyActivities.map((a) => {
                  const icon = activityIcon(a.type);
                  return (
                    <div
                      key={a.id}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#091009]/60 transition"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${icon.color} text-black`}
                      >
                        <span
                          style={{
                            filter: "drop-shadow(0 0 4px rgba(0,255,140,0.15))",
                          }}
                        >
                          {icon.emoji}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-200 font-medium">
                          {a.text}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{a.time}</p>
                      </div>
                      <div>
                        <button
                          onClick={() => {
                            // demo: join local event -> add +20 coins and persist
                            const newCoins = ecoCoins + 20;
                            setEcoCoins(newCoins);
                            localStorage.setItem("ecoCoins", newCoins);
                            try {
                              const user = JSON.parse(
                                localStorage.getItem("evora_loggedInUser")
                              );
                              if (user) {
                                user.ecoPoints = newCoins;
                                localStorage.setItem(
                                  "evora_loggedInUser",
                                  JSON.stringify(user)
                                );
                              }
                            } catch {}
                            alert("You joined the event — +20 EcoCoins!");
                          }}
                          className="text-xs bg-green-500 text-black px-3 py-1 rounded-full font-semibold"
                        >
                          Join
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#070707]/80 border border-green-500/10 p-4 rounded-2xl">
              <h4 className="text-xs text-gray-300 font-semibold mb-2">
                Trending Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "#TreePlantation",
                  "#CleanBeaches",
                  "#SolarDemo",
                  "#NoPlastic",
                  "#Compost",
                ].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 bg-[#0b0b0b]/60 rounded-full text-green-300 border border-green-500/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#070707]/80 border border-green-500/10 p-4 rounded-2xl">
              <h4 className="text-xs text-gray-300 font-semibold mb-2">
                Nearby Organizations
              </h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li>Green Volunteers • 120 members</li>
                <li>City Cleaners • 85 members</li>
                <li>Solar Collective • 64 members</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Feed;
