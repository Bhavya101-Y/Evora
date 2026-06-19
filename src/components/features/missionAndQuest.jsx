import React, { useState, useCallback, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import {
  Leaf,
  Sprout,
  Anchor,
  Trash2,
  Flower,
  Users,
  Droplet,
  Bus,
  Lightbulb,
  Sparkles,
  Mountain,
  Flower2,
  TreePine,
  Grape,
  TreeDeciduous,
  Trees,
  UploadCloud,
  Loader,
  Send,
  Zap,
  Wind,
  GraduationCap,
  CloudLightning,
} from "lucide-react";

// =================================================================
// ⬇️ ⬇️ ⬇️ PASTE YOUR API KEY HERE ⬇️ ⬇️ ⬇️
// =================================================================
const GEMINI_API_KEY = "AIzaSyDko7TDvZcKsH6Da02pqKyElEpZ92RZ-3w";
// =================================================================

// --- API Call Function (Now Insecurely Calls Google Directly) ---
async function callGeminiApi(
  prompt,
  isVision = false,
  base64Image = null,
  systemInstruction = null
) {
  if (!GEMINI_API_KEY || GEMINI_API_KEY.includes("YOUR_SECRET_API_KEY")) {
    const errorMsg =
      "Error: Please add your Gemini API Key to the 'GEMINI_API_KEY' variable in App.jsx.";
    console.error(errorMsg);
    // Return a formatted error message to display in the UI
    return `<div class="p-4 bg-red-100 text-red-700 rounded-xl">${errorMsg}</div>`;
  }

  const model = "gemini-1.5-flash-latest";
  // This URL calls Google's API directly from the user's browser (INSECURE)
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;

  let parts = [{ text: prompt }];
  if (isVision && base64Image) {
    parts.push({
      inlineData: {
        mimeType: "image/png", // Assuming PNG, adjust if needed
        data: base64Image.split(",")[1], // Remove the data:image... prefix
      },
    });
  }

  const payload = {
    contents: [{ role: "user", parts: parts }],
    tools: [{ google_search: {} }],
    systemInstruction: systemInstruction
      ? { parts: [{ text: systemInstruction }] }
      : undefined,
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("API Error:", err);
      throw new Error(
        err.error?.message || `API error! status: ${response.status}`
      );
    }

    const result = await response.json();
    const text =
      result.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't get a response. Please try again.";

    // Convert markdown to HTML
    let formattedText = text
      .replace(/\*\*\*(.*?)\*\*\*/g, "<h3>$1</h3>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/^- (.*?)(\n|$)/gm, "<li>$1</li>")
      .replace(/(\<li\>.*\<\/li\>)/gs, "<ul>$1</ul>")
      .replace(/\n/g, "<br>");

    return formattedText;
  } catch (error) {
    console.error("API call failed:", error);
    return `<div class="p-4 bg-red-100 text-red-700 rounded-xl">An error occurred: ${error.message}</div>`;
  }
}

// --- Header Component ---
const Header = () => {
  const activeClass =
    "px-3 py-2 rounded-full text-sm font-semibold bg-green-600 text-white transition duration-150";
  const inactiveClass =
    "px-3 py-2 rounded-full text-sm font-semibold text-green-800 hover:bg-green-100 transition duration-150";
  const getNavLinkClass = ({ isActive }) =>
    isActive ? activeClass : inactiveClass;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center text-2xl font-bold text-green-700"
        >
          <Leaf className="w-7 h-7 mr-2 text-green-500" />
          EcoPlay
        </NavLink>
        <nav className="flex space-x-2">
          <NavLink to="/" className={getNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/buransh-buddy" className={getNavLinkClass}>
            Buransh Buddy
          </NavLink>
          <NavLink to="/ai-insights" className={getNavLinkClass}>
            AI Insights
          </NavLink>
          <NavLink to="/uttarakhand-guide" className={getNavLinkClass}>
            Uttarakhand Guide
          </NavLink>
          <NavLink to="/student-research" className={getNavLinkClass}>
            Student Research
          </NavLink>
          <NavLink to="/about" className={getNavLinkClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

// --- Footer Component ---
const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-10 p-6 text-center text-gray-600 text-sm">
      <p>
        &copy; 2024 EcoPlay. Driving sustainable action in Uttarakhand and
        beyond. All rights reserved.
      </p>
      <p className="mt-1">
        Powered by Gemini AI for smart environmental insights.
      </p>
    </footer>
  );
};

// --- Home Page Component ---
const MissionAndQuest = () => {
  return (
    <main className="page-section mt- container mx-auto px-4 active">
        <Header/>
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-green-800">
          Welcome to EcoPlay
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          Join the green revolution! Complete eco-friendly missions, earn
          rewards, and make a real impact on our planet.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1: Sapling Superstar */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-green-100">
          <Sprout className="w-12 h-12 text-green-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Sapling Superstar</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Plant a native sapling in your area and mark its location to watch
            it grow.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Geo-tagged photo upload
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-green-700 badge-pill bg-green-100">
              Nature
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Tree Guardian Badge
            </span>
          </div>
        </div>
        {/* Card 2: River Rescue Rookie */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-blue-100">
          <Anchor className="w-12 h-12 text-blue-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            River Rescue Rookie
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            Click a picture of litter near any waterbody (river, lake) and mark
            it as a pollution hotspot.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Geo-tagged photo hotspot
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-blue-700 badge-pill bg-blue-100">
              Action
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Water Sentinel Badge
            </span>
          </div>
        </div>
        {/* Card 3: Plastic Patrol */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-red-100">
          <Trash2 className="w-12 h-12 text-red-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Plastic Patrol</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Collect at least 3 plastic items (bottles, wrappers) and dispose of
            them in the correct recycling bin.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Photo upload of items
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-blue-700 badge-pill bg-blue-100">
              Action
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Waste Warrior Badge
            </span>
          </div>
        </div>
        {/* Card 4: Buransh Buddy Challenge */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-pink-100">
          <Flower className="w-12 h-12 text-pink-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Buransh Buddy Challenge
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            Use the Buransh Buddy tool to identify any local flower or plant in
            your neighborhood.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Successful AI recognition
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-purple-700 badge-pill bg-purple-100">
              Learning
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Flora Explorer Badge
            </span>
          </div>
        </div>
        {/* Card 5: Team Clean-Up Clash */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-yellow-100">
          <Users className="w-12 h-12 text-yellow-600 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Team Clean-Up Clash
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            Form a squad (2+ people) and clean up a designated area (school,
            park, neighborhood).
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Group check-in + "before & after" pics
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-blue-700 badge-pill bg-blue-100">
              Action
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Team Bonus Coins
            </span>
          </div>
        </div>
        {/* Card 6: Compost Organic Waste */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-lime-100">
          <Leaf className="w-12 h-12 text-lime-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Compost Champion</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Start a small compost pit/bin for your kitchen's organic waste. Turn
            trash into treasure!
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Photo of your compost setup
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-green-700 badge-pill bg-green-100">
              Nature
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Compost Master Badge
            </span>
          </div>
        </div>
        {/* Card 7: Save Water */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-cyan-100">
          <Droplet className="w-12 h-12 text-cyan-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Water Saver Quest</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Fix a leaky tap or reduce your shower time to under 5 minutes for
            three days.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Self-attestation log
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-purple-700 badge-pill bg-purple-100">
              Conservation
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Water Saver Badge
            </span>
          </div>
        </div>
        {/* Card 8: Use Public Transport */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-indigo-100">
          <Bus className="w-12 h-12 text-indigo-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Green Commuter</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Use public transport, carpool, or cycle for a trip you'd normally
            take with a personal vehicle.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Photo of your ticket or trip
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-indigo-700 badge-pill bg-indigo-100">
              Transport
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Green Commuter Badge
            </span>
          </div>
        </div>
        {/* Card 9: Switch to LED Bulbs */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-yellow-100">
          <Lightbulb className="w-12 h-12 text-yellow-400 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Energy Saver</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Replace one old incandescent bulb in your home with an
            energy-efficient LED bulb.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Photo of the new LED in use
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-red-700 badge-pill bg-red-100">
              Energy
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Energy Saver Badge
            </span>
          </div>
        </div>
        {/* Card 10: AI Eco-Learner */}
        <div className="bg-white p-6 rounded-2xl card-shadow border border-emerald-100">
          <Sparkles className="w-12 h-12 text-emerald-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">AI Eco-Learner</h2>
          <p className="mt-2 text-gray-500 text-sm">
            Go to AI Insights and ask a question about carbon footprints,
            recycling, or climate change.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Proof:</span>
            <span className="text-sm text-gray-800 block">
              Self-attestation
            </span>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <span className="text-xs font-semibold text-purple-700 badge-pill bg-purple-100">
              Learning
            </span>
            <span className="text-xs font-semibold text-orange-700 badge-pill bg-orange-100">
              Curious Mind Badge
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};

// --- Buransh Buddy Page Component ---
const BuranshBuddy = () => {
  const [imageBase64, setImageBase64] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
        setImageBase64(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".jpg", ".png"] },
    multiple: false,
  });

  const identifyPlant = async () => {
    if (!imageBase64) {
      setError("Please upload an image first.");
      return;
    }
    setLoading(true);
    setResult(null);
    setError(null);

    const prompt = `Identify the plant/flower in this image. Please provide the following details in clear, well-structured markdown:
1.  ***Common Name:***
2.  ***Scientific Name:***
3.  ***Short Description:*** (A brief 2-3 sentence summary)
4.  ***Key Benefits:*** (Medicinal, environmental, economic, etc. Use bullet points)
5.  ***Native Regions:*** (Start specifically with its presence in **Uttarakhand, India**. Then, list other Indian states or countries.)
6.  ***Environmental Role:*** (e.g., "Provides nectar for bees," "Prevents soil erosion," "Is a keystone species...")
7.  ***Fun Fact / Cultural Significance:*** (A brief, interesting fact or its role in local culture/festivals)
8.  ***Is this Buransh?*** (Specifically state "Yes" or "No" and briefly explain why based on visible features.)`;

    const systemInstruction =
      "You are the Buransh Buddy, an expert botanist focused on Uttarakhand flora. Your goal is to identify plants and provide concise, accurate, and well-formatted information.";

    try {
      const apiResponse = await callGeminiApi(
        prompt,
        true,
        imageBase64,
        systemInstruction
      );
      setResult(apiResponse);
    } catch (err) {
      const errorMsg =
        err.message ||
        "Failed to get a response from the AI. Please try again.";
      setError(errorMsg);
      setResult(
        `<div class="p-4 bg-red-100 text-red-700 rounded-xl">${errorMsg}</div>`
      );
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <section className="page-section container mx-auto px-4 active">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-4">
          <Flower className="w-16 h-16 text-green-500" />
        </div>
        <h1 className="text-5xl font-extrabold text-green-800">
          Buransh Buddy
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          Upload a photo of any flower or plant, and I'll help you identify it!
        </p>
        <p className="text-md text-pink-600 mt-1">
          Get details on benefits, and where it grows, starting with
          Uttarakhand!
        </p>
        <p className="text-sm font-semibold text-green-700 mt-4 flex items-center justify-center">
          <Zap className="w-4 h-4 mr-1" /> Powered by Gemini AI
        </p>
      </div>
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl card-shadow">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Upload Plant Image
        </h2>
        <p className="text-gray-500 mb-6">
          Take a clear photo of the flower or plant you want to identify.
        </p>
        <div
          {...getRootProps()}
          className={`drag-area text-center p-8 rounded-xl flex flex-col items-center justify-center h-64 cursor-pointer ${
            isDragActive ? "border-green-600 bg-green-50" : ""
          }`}
        >
          <input {...getInputProps()} />
          {preview ? (
            <div className="w-full h-full flex items-center justify-center">
              <img
                src={preview}
                className="w-full h-full object-contain rounded-lg border-2 border-green-400 p-2"
                alt="Preview"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <UploadCloud className="w-12 h-12 text-green-400 mb-3" />
              <p className="text-gray-500">
                {isDragActive
                  ? "Drop the image here ..."
                  : "Click to upload or drag and drop"}
              </p>
            </div>
          )}
        </div>
        <button
          onClick={identifyPlant}
          disabled={loading || !preview}
          className="w-full mt-6 py-3 bg-pink-500 text-white font-bold rounded-lg hover:bg-pink-600 transition disabled:bg-gray-400"
        >
          {loading ? "Analyzing..." : "Identify Plant with Buransh Buddy"}
        </button>
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Identification Result:
          </h3>
          {loading && (
            <div className="text-center py-4 text-green-600">
              <Loader className="w-6 h-6 animate-spin inline-block mr-2" />{" "}
              Analyzing image...
            </div>
          )}
          {result && (
            <div
              className="p-4 bg-white rounded-xl shadow-inner space-y-2"
              dangerouslySetInnerHTML={{ __html: result }}
            />
          )}
          {!loading && !result && (
            <p className="text-gray-400">
              Upload an image and click 'Identify Plant' to see the results.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

// --- AI Insights Page Component ---
const AiInsights = () => {
  const [chatHistory, setChatHistory] = useState([
    {
      role: "model",
      content:
        'Hello! I\'m Eco AI. Ask me anything about sustainability. For example: "How much water does a Deodar tree consume per day?"',
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleSubmit = async (prompt) => {
    if (!prompt || loading) return;
    setInput("");
    setChatHistory((prev) => [...prev, { role: "user", content: prompt }]);
    setLoading(true);

    const systemInstruction = `You are Eco AI, an expert environmental science chatbot for students. Your goal is to provide detailed, factual, and educational answers...`; // (Same instruction as before)

    try {
      const apiResponse = await callGeminiApi(
        prompt,
        false,
        null,
        systemInstruction
      );
      setChatHistory((prev) => [
        ...prev,
        { role: "model", content: apiResponse },
      ]);
    } catch (err) {
      const errorMsg =
        err.message || "Failed to get a response. Please try again.";
      setChatHistory((prev) => [
        ...prev,
        {
          role: "model",
          content: `<div class="p-4 bg-red-100 text-red-700 rounded-xl">${errorMsg}</div>`,
        },
      ]);
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <section className="page-section container mx-auto px-4 active">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-4">
          <Sparkles className="w-16 h-16 text-emerald-500" />
        </div>
        <h1 className="text-5xl font-extrabold text-green-800">
          AI Eco Insights
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          Ask complex questions about the environment, plants, and climate!
        </p>
        <p className="text-sm font-semibold text-green-700 mt-4 flex items-center justify-center">
          <Zap className="w-4 h-4 mr-1" /> Powered by Gemini AI
        </p>
      </div>
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl card-shadow h-[70vh] flex flex-col">
        <div className="mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            Chat with Eco AI
          </h2>
          <p className="text-gray-500 text-sm">
            Ask about carbon emissions of a plant, its water needs, or any
            eco-topic.
          </p>
        </div>
        <div
          id="chat-history"
          className="flex-grow overflow-y-auto space-y-4 p-4 mb-4 bg-gray-50 rounded-lg"
        >
          {chatHistory.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              } mb-4`}
            >
              <div
                className={`${
                  msg.role === "user"
                    ? "bg-green-600 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"
                } p-3 rounded-xl max-w-xs md:max-w-md`}
                dangerouslySetInnerHTML={{ __html: msg.content }}
              />
            </div>
          ))}
          {loading && (
            <div className="flex justify-start mb-4">
              <div className="bg-gray-200 text-gray-700 p-3 rounded-xl rounded-bl-none max-w-xs md:max-w-md animate-pulse">
                Thinking...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            onClick={() =>
              handleSubmit("How can I reduce my carbon footprint?")
            }
            className="text-left text-sm p-2 bg-gray-100 hover:bg-gray-200 rounded-lg border border-gray-200 text-gray-600 transition"
          >
            How can I reduce my carbon footprint?
          </button>
          <button
            onClick={() =>
              handleSubmit("What is the carbon sequestration of a Banj Oak?")
            }
            className="text-left text-sm p-2 bg-gray-100 hover:bg-gray-200 rounded-lg border border-gray-200 text-gray-600 transition"
          >
            Carbon sequestration of a Banj Oak?
          </button>
        </div>
        <div className="flex">
          <input
            type="text"
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit(input)}
            placeholder="Ask about environmental sustainability..."
            className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={() => handleSubmit(input)}
            disabled={loading}
            className="bg-green-600 text-white p-3 rounded-r-lg hover:bg-green-700 transition disabled:bg-gray-400"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

// --- Uttarakhand Guide Page Component ---
const UttarakhandGuide = () => {
  return (
    <section className="page-section container mx-auto px-4 active">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-4">
          <Mountain className="w-16 h-16 text-indigo-500" />
        </div>
        <h1 className="text-5xl font-extrabold text-green-800">
          Uttarakhand Plantation Guide
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          Discover native and beneficial plants for your region in the
          Devbhoomi.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl card-shadow border border-pink-100">
          <Flower2 className="w-8 h-8 text-pink-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Buransh (Rhododendron)
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            The State Flower of Uttarakhand, known for its bright red flowers
            and medicinal juice.
          </p>
          <ul className="plant-details-list">
            <li>
              <strong>Scientific Name:</strong> <em>Rhododendron arboreum</em>
            </li>
            <li>
              <strong>Altitude:</strong> 1,200m - 2,500m
            </li>
            <li>
              <strong>Water Needs:</strong> Moderate (prefers moist,
              well-drained soil)
            </li>
            <li>
              <strong>Soil Type:</strong> Acidic, rich in humus
            </li>
            <li>
              <strong>Sunlight:</strong> Partial shade to full sun
            </li>
            <li>
              <strong>Key Benefit:</strong> Flowers used for juice (good for
              heart), high medicinal value.
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-green-100">
          <TreePine className="w-8 h-8 text-green-600 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Deodar (Himalayan Cedar)
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            A sacred, majestic conifer. Its name means "Timber of the Gods."
          </p>
          <ul className="plant-details-list">
            <li>
              <strong>Scientific Name:</strong> <em>Cedrus deodara</em>
            </li>
            <li>
              <strong>Altitude:</strong> 1,500m - 3,200m
            </li>
            <li>
              <strong>Water Needs:</strong> Low to Moderate (drought-resistant
              once established)
            </li>
            <li>
              <strong>Soil Type:</strong> Well-drained loam
            </li>
            <li>
              <strong>Sunlight:</strong> Full sun
            </li>
            <li>
              <strong>Key Benefit:</strong> Valuable timber, air purification,
              oil has antifungal properties.
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-red-100">
          <Grape className="w-8 h-8 text-red-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Kafal (Bayberry)</h2>
          <p className="mt-2 text-gray-500 text-sm">
            A beloved wild edible fruit of the hills, ripening in summer. A
            local favorite.
          </p>
          <ul className="plant-details-list">
            <li>
              <strong>Scientific Name:</strong> <em>Myrica esculenta</em>
            </li>
            <li>
              <strong>Altitude:</strong> 900m - 2,100m
            </li>
            <li>
              <strong>Water Needs:</strong> Moderate
            </li>
            <li>
              <strong>Soil Type:</strong> Sandy to loamy, well-drained
            </li>
            <li>
              <strong>Sunlight:</strong> Full sun to partial shade
            </li>
            <li>
              <strong>Key Benefit:</strong> Edible fruit (rich in antioxidants),
              bark used in traditional medicine.
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-yellow-100">
          <TreeDeciduous className="w-8 h-8 text-yellow-600 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Banj Oak</h2>
          <p className="mt-2 text-gray-500 text-sm">
            A keystone species for the Himalayan ecosystem, crucial for water
            conservation.
          </p>
          <ul className="plant-details-list">
            <li>
              <strong>Scientific Name:</strong>{" "}
              <em>Quercus leucotrichophora</em>
            </li>
            <li>
              <strong>Altitude:</strong> 1,200m - 2,400m
            </li>
            <li>
              <strong>Water Needs:</strong> High (helps recharge springs)
            </li>
            <li>
              <strong>Soil Type:</strong> Prefers moist, clay-loam soil
            </li>
            <li>
              <strong>Sunlight:</strong> Prefers northern, cooler slopes
            </li>
            <li>
              <strong>Key Benefit:</strong> Excellent for fodder, fuel, and
              recharging groundwater.
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-orange-100">
          <Leaf className="w-8 h-8 text-orange-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Hisalu (Himalayan Raspberry)
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            A thorny shrub that produces sweet, juicy golden-yellow berries in
            early summer.
          </p>
          <ul className="plant-details-list">
            <li>
              <strong>Scientific Name:</strong> <em>Rubus ellipticus</em>
            </li>
            <li>
              <strong>Altitude:</strong> 500m - 2,600m
            </li>
            <li>
              <strong>Water Needs:</strong> Moderate
            </li>
            <li>
              <strong>Soil Type:</strong> Grows well in varied soil, prefers
              loam
            </li>
            <li>
              <strong>Sunlight:</strong> Full sun
            </li>
            <li>
              <strong>Key Benefit:</strong> Edible fruit, helps prevent soil
              erosion on slopes.
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-green-100">
          <Trees className="w-8 h-8 text-green-700 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Bhimal (Grewia optiva)
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            A vital agro-forestry tree, famous for its high-quality fodder and
            strong fiber.
          </p>
          <ul className="plant-details-list">
            <li>
              <strong>Scientific Name:</strong> <em>Grewia optiva</em>
            </li>
            <li>
              <strong>Altitude:</strong> 500m - 2,000m
            </li>
            <li>
              <strong>Water Needs:</strong> Low (highly drought-resistant)
            </li>
            <li>
              <strong>Soil Type:</strong> Thrives in poor, rocky soil
            </li>
            <li>
              <strong>Sunlight:</strong> Full sun
            </li>
            <li>
              <strong>Key Benefit:</strong> Premium fodder, fiber for ropes,
              wood for fuel.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

// --- Student Research Page Component ---
const StudentResearch = () => {
  return (
    <section className="page-section container mx-auto px-4 active">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-4">
          <GraduationCap className="w-16 h-16 text-teal-500" />
        </div>
        <h1 className="text-5xl font-extrabold text-green-800">
          Uttarakhand Student Research
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          Showcasing brilliant research and ideas by students from Uttarakhand.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-200">
          <Trash2 className="w-8 h-8 text-red-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Sustainable Waste Segregation in Hill Towns
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            A student-led project from Mussoorie proposing a gamified, QR-code
            based waste collection system to improve segregation rates at the
            source, targeting tourist hotspots and local homes.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-700 badge-pill bg-gray-100">
              Pollution & Waste
            </span>
            <a
              href="#"
              className="text-sm text-blue-500 hover:text-blue-700 font-medium"
            >
              Read Report &rarr;
            </a>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-200">
          <Wind className="w-8 h-8 text-blue-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Low-Cost Pine Needle Bio-Briquette Idea
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            A research paper from a Dehradun institute on a low-cost,
            community-level process to convert flammable pine needles ('Pirul')
            into bio-briquettes for cooking fuel, reducing both forest fire risk
            and indoor air pollution.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-700 badge-pill bg-gray-100">
              Air Quality & Energy
            </span>
            <a
              href="#"
              className="text-sm text-blue-500 hover:text-blue-7GitE-700 font-medium"
            >
              Read Report &rarr;
            </a>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-200">
          <Trees className="w-8 h-8 text-green-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Digital Herbarium of Garhwali Medicinal Plants
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            An ongoing project by university students to create a digital
            database, including AI-identification models, to preserve and share
            indigenous knowledge about rare medicinal herbs found in the
            high-altitude regions of Garhwal.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-700 badge-pill bg-gray-100">
              Local Flora & AI
            </span>
            <a
              href="#"
              className="text-sm text-blue-500 hover:text-blue-700 font-medium"
            >
              View Project &rarr;
            </a>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-200">
          <CloudLightning className="w-8 h-8 text-cyan-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">
            Revival of Traditional 'Naulas' and 'Dharas'
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            A case study by students in Almora on the socio-technical challenges
            and benefits of reviving traditional spring-fed water harvesting
            systems ('Naulas') to combat water scarcity in Kumaoni villages.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-700 badge-pill bg-gray-100">
              Water & Climate
            </span>
            <a
              href="#"
              className="text-sm text-blue-500 hover:text-blue-700 font-medium"
            >
              Read Report &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- About Page Component ---
const About = () => {
  return (
    <section className="page-section container mx-auto px-4 active">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-green-800">
          About EcoPlay
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          Where sustainability meets gamification and AI
        </p>
      </div>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white p-8 rounded-2xl card-shadow border-t-4 border-green-500">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            EcoPlay is a gamified environmental awareness platform designed to
            make sustainability fun and interactive. We believe that small,
            consistent eco-friendly actions can create massive positive change
            for our planet.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            By combining education, gamification, and AI technology, we inspire
            people—especially students and youth—to take meaningful
            environmental actions and feel rewarded for their commitment to a
            greener future.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4 font-medium">
            Think of EcoPlay as your digital green playground where every action
            contributes to the environment—both virtually and in reality.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl card-shadow flex items-start space-x-4">
            <Zap className="w-8 h-8 text-green-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                AI-Powered Insights
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Get personalized environmental advice and plant identification
                using Gemini AI.
              </p>
            </div>
          </div>
          {/* ... other "Key Pillars" ... */}
        </div>
        <div className="bg-white p-8 rounded-2xl card-shadow border-b-4 border-green-500">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            How It Works
          </h2>
          {/* ... "How It Works" steps ... */}
        </div>
      </div>
    </section>
  );
};

// --- Main App Component (Router) ---
function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buransh-buddy" element={<BuranshBuddy />} />
            <Route path="/ai-insights" element={<AiInsights />} />
            <Route path="/uttarakhand-guide" element={<UttarakhandGuide />} />
            <Route path="/student-research" element={<StudentResearch />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default MissionAndQuest;
        