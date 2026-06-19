import React, { useState, useRef } from "react";
import { Zap, Camera, Leaf, Trash2 } from "lucide-react";

const __app_id = "eco-platform-demo";
const __initial_auth_token = "mock-auth-token";

const POINTS_PER_CORRECT_ANSWER = 10;
const GREEN_STARTER_THRESHOLD = 50;

const INITIAL_USER_STATE = {
  userId: "mock-user-12345",
  username: "EcoWarrior",
  totalPoints: 40,
  badges: [],
  missions: [
    {
      id: "m1",
      name: "Clean 5 Plastic Bottles",
      completed: false,
      location: null,
      reward: 30,
    },
    {
      id: "m2",
      name: "Identify 3 New Plants",
      completed: false,
      location: null,
      reward: 25,
    },
    {
      id: "m3",
      name: "Plant a Sapling",
      completed: false,
      location: null,
      reward: 50,
    },
  ],
  completedActions: [],
};

function base64ToArrayBuffer(base64) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

const apiKey = "AIzaSyDko7TDvZcKsH6Da02pqKyElEpZ92RZ-3w";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

const analyzeImageWithGemini = async (base64Image, prompt) => {
  const [mimePart, dataPart] = base64Image.split(",");
  const mimeType = mimePart.match(/:(.*?);/)[1];

  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt },
          {
            inlineData: { mimeType: mimeType, data: dataPart },
          },
        ],
      },
    ],
  };

  const MAX_RETRIES = 3;
  let lastError = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const response = await fetch(GEMINI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(
          `API Error: ${response.status} - ${JSON.stringify(errorBody)}`
        );
      }

      const result = await response.json();
      return (
        result.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Analysis failed to return text."
      );
    } catch (error) {
      lastError = error;
      if (attempt < MAX_RETRIES - 1) {
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw new Error(
    `Gemini API call failed after ${MAX_RETRIES} attempts: ${lastError.message}`
  );
};

// ✅ EVORA THEME BUTTON
const ActionButton = ({ onClick, children, disabled = false, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
      disabled
        ? "bg-gray-700 text-gray-400 cursor-not-allowed"
        : "bg-neon-green text-black hover:bg-green-400"
    } shadow-[0_0_10px_#39ff14] ${className}`}
  >
    {children}
  </button>
);

// ✅ Evora Info Cards
const InfoCard = ({ icon, title, description, color }) => (
  <div className="p-5 rounded-xl border border-neon-green/30 bg-black/50 backdrop-blur-md hover:shadow-[0_0_15px_#39ff14] transition-all">
    <div className="flex items-center space-x-3 mb-3 text-neon-green">
      {icon}
      <h4 className="text-xl font-bold">{title}</h4>
    </div>
    <p className="text-gray-300 text-sm">{description}</p>
  </div>
);

const SuggestionCard = ({ title, context, suggestion, benefit, tip }) => (
  <div className="p-5 rounded-xl border border-neon-green/40 bg-black/60 backdrop-blur-lg shadow-[0_0_10px_#39ff14]/20">
    <h4 className="text-xl font-extrabold text-neon-green mb-3">{title}</h4>
    <div className="space-y-2 text-gray-300 text-sm">
      <p><strong className="text-neon-green">Context:</strong> {context}</p>
      <p><strong className="text-neon-green">Benefit:</strong> {benefit}</p>
      <p><strong className="text-neon-green">Suggestion:</strong> {suggestion}</p>
      <p><strong className="text-neon-green">Tip:</strong> {tip}</p>
    </div>
  </div>
);

const ImageVerificationPage = ({ userState, setUserState }) => {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const [imageSrc, setImageSrc] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImageSrc(reader.result);
      reader.readAsDataURL(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = null;
    if (cameraInputRef.current) cameraInputRef.current.value = null;
  };

  const triggerCamera = () => {
    if (cameraInputRef.current) cameraInputRef.current.click();
  };

  const handleVerification = async () => {
    if (!imageSrc) return;
    setIsLoading(true);
    setResult(null);
    setError(null);

    const prompt = `Analyze this image. First, identify the most relevant eco-action object (must be one of: 'plant', 'dustbin', or 'bottle/plastic'). If it is a plant, provide its potential common name. Then, generate a brief 'context', 'benefit', and 'suggestion' based on the identified object. Return ONLY a single line JSON object with the following exact structure: {"object": "[plant/dustbin/bottle/plastic/none]", "name": "[common name if plant, or object name if dustbin/bottle, or 'none']", "context": "[A short sentence describing the item's role in the ecosystem or waste management.]", "benefit": "[A short sentence describing the positive impact of this item or action.]", "suggestion": "[A short sentence with a practical suggestion for the user to do next.]" "tip":"Give a detailed suggestion related to the plant only identified which means only the plant related information like where it grows what kind of soil it needs, what climate conditions it can survive , also the benefits of it may it be herbal or any kind of benefit also list if the plant can be dangerous to somone or alergic means list complete details etc. if dustbin or bottle is identified then no need to give tip."};`;

    try {
      const rawResponse = await analyzeImageWithGemini(imageSrc, prompt);
      const data = JSON.parse(rawResponse.trim().replace(/```json|```/g, ""));
      const pointsEarned = data.object === "plant" ? 35 : data.object !== "none" ? 20 : 0;

      const finalResult = {
        success: pointsEarned > 0,
        message: `Verified: ${data.object} - ${data.name}`,
        points: pointsEarned,
        context: data.context,
        benefit: data.benefit,
        suggestion: data.suggestion,
        tip: data.tip,
      };

      if (pointsEarned > 0) {
        setUserState((prev) => ({
          ...prev,
          totalPoints: prev.totalPoints + pointsEarned,
          completedActions: [
            ...prev.completedActions,
            { actionType: data.object, points: pointsEarned, date: new Date().toISOString() },
          ],
        }));
      }

      setResult(finalResult);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setImageSrc(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="p-8 bg-black text-white rounded-xl shadow-[0_0_30px_#39ff14]/20 border border-neon-green/30 max-w-5xl mx-auto mt-10">
      <h3 className="text-4xl font-bold text-center text-neon-green mb-6 drop-shadow-[0_0_8px_#39ff14]">
        AI Verification Hub
      </h3>
      <p className="text-gray-400 text-center mb-8">
        Upload eco-action proof (Plant, Dustbin, or Bottle) and earn points!
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <InfoCard
          icon={<Leaf size={22} />}
          title="Plant Identification"
          description="Identify and record plants around you to promote biodiversity awareness."
        />
        <InfoCard
          icon={<Trash2 size={22} />}
          title="Waste Verification"
          description="Capture eco-friendly disposal actions to reduce pollution."
        />
      </div>

      <div className="flex flex-col items-center space-y-4 mb-6 p-6 border border-neon-green/20 rounded-xl bg-black/50">
        {!imageSrc && (
          <div className="w-full space-y-4">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              ref={cameraInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <ActionButton onClick={triggerCamera} className="w-full">
              <Camera className="w-5 h-5" /> <span>Open Camera</span>
            </ActionButton>
            <div className="text-center text-gray-400">— OR —</div>
            <label className="block w-full">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neon-green/20 file:text-neon-green hover:file:bg-neon-green/30 cursor-pointer"
              />
            </label>
          </div>
        )}

        {imageSrc && (
          <div className="w-full text-center p-4 border border-neon-green/30 rounded-lg bg-black/50">
            <h4 className="text-lg font-semibold text-neon-green mb-2">
              Image Preview
            </h4>
            <img
              src={imageSrc}
              alt="Preview"
              className="max-w-full h-auto max-h-64 object-contain rounded-lg mx-auto shadow-[0_0_15px_#39ff14]/20"
            />
            <div className="flex justify-center space-x-4 mt-4">
              <ActionButton onClick={handleVerification} disabled={isLoading}>
                {isLoading ? "Analyzing..." : <><Zap size={18}/> Verify </>}
              </ActionButton>
              <button
                onClick={handleClear}
                className="py-2 px-6 rounded-full font-semibold text-gray-300 border border-gray-500 hover:border-neon-green hover:text-neon-green transition-all"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {(isLoading || result || error) && (
        <div className="mt-6 p-4 rounded-lg border border-neon-green/30 bg-black/40">
          {isLoading && (
            <p className="text-center text-neon-green">Analyzing image...</p>
          )}
          {error && (
            <div className="bg-red-900/50 border border-red-400 text-red-200 p-3 rounded-lg">
              <strong>Error:</strong> {error}
            </div>
          )}
          {result && (
            <>
              <div
                className={`p-3 mb-4 rounded-lg ${
                  result.success
                    ? "bg-green-900/40 border border-neon-green/40"
                    : "bg-yellow-900/40 border border-yellow-400/40"
                }`}
              >
                <p className="font-bold text-lg text-neon-green">
                  {result.success ? "✅ Success!" : "⚠️ Unverified"}
                </p>
                <p>{result.message}</p>
                {result.points > 0 && (
                  <p className="mt-2 font-semibold">
                    +{result.points} Eco-Points Earned!
                  </p>
                )}
              </div>

              {result.context && (
                <SuggestionCard
                  title={`Environmental Insight: ${result.name}`}
                  context={result.context}
                  benefit={result.benefit}
                  suggestion={result.suggestion}
                  tip={result.tip || "N/A"}
                />
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

const Ar = () => {
  const [page] = useState("Dashboard");
  const [userState, setUserState] = useState(INITIAL_USER_STATE);

  return (
    <div className="min-h-screen bg-black text-white font-sans pt-12 pb-10">
      <main className="max-w-7xl mx-auto">{<ImageVerificationPage userState={userState} setUserState={setUserState} />}</main>
    </div>
  );
};

export default Ar;
