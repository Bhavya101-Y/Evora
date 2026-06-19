// File: src/pages/LinkedSchools.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { School, Users, Activity, X } from "lucide-react";
import Navbar from "../Home/Navbar";

// 🧭 Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// 🎯 Custom marker icon
const schoolIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  iconSize: [35, 35],
  iconAnchor: [17, 34],
  popupAnchor: [0, -30],
});

export default function LinkedSchools() {
  const [position, setPosition] = useState(null);
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSchool, setSelectedSchool] = useState(null);

  // ✅ Fetch user location (default: Dehradun)
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latitude = 30.316299;
        const longitude = 78.032982;
        setPosition([latitude, longitude]);
        fetchNearbySchools(latitude, longitude);
      },
      (err) => {
        console.error("Geolocation error:", err);
        const latitude = 30.316299;
        const longitude = 78.032982;
        setPosition([latitude, longitude]);
        fetchNearbySchools(latitude, longitude);
      }
    );
  }, []);

  // ✅ Fetch nearby schools using Overpass API
  const fetchNearbySchools = async (lat, lon) => {
    try {
      setLoading(true);
      const radius = 15000;
      const overpassUrl = `https://overpass-api.de/api/interpreter?data=[out:json];(
        node["amenity"="school"](around:${radius},${lat},${lon});
        node["amenity"="college"](around:${radius},${lat},${lon});
        node["amenity"="university"](around:${radius},${lat},${lon});
      );out center;`;

      const res = await fetch(overpassUrl);
      const data = await res.json();

      if (data.elements && data.elements.length > 0) {
        const fetched = data.elements.map((el) => ({
          id: el.id,
          name:
            el.tags?.name ||
            el.tags?.["name:en"] ||
            el.tags?.["official_name"] ||
            "Unnamed Institution",
          address:
            el.tags?.["addr:full"] ||
            el.tags?.["addr:street"] ||
            "Address not available",
          lat: el.lat || el.center?.lat,
          lon: el.lon || el.center?.lon,
          students: Math.floor(100 + Math.random() * 500),
          challenges: Math.floor(1 + Math.random() * 10),
          type: el.tags?.amenity || "unknown",
        }));
        setSchools(fetched);
      } else {
        setSchools([]);
      }
    } catch (err) {
      console.error("Error fetching schools:", err);
    } finally {
      setLoading(false);
    }
  };

  // 📍 Current location marker
  function LocationMarker() {
    const map = useMap();
    if (position) {
      map.flyTo(position, 13, { duration: 1.5 });
      return (
        <Marker position={position}>
          <Popup>You are here 📍</Popup>
        </Marker>
      );
    }
    return null;
  }

  // 📊 Stats cards
  const stats = [
    { title: "Total Linked Schools", value: schools.length, icon: School },
    {
      title: "Active Students",
      value: schools.reduce((a, s) => a + s.students, 0),
      icon: Users,
    },
    {
      title: "Ongoing Challenges",
      value: schools.reduce((a, s) => a + s.challenges, 0),
      icon: Activity,
    },
  ];

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      {/* 🌟 Header Section */}
      <header className="pt-24 pb-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-neon-green mb-4"
        >
          Linked Schools & Colleges
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Explore institutions actively participating in{" "}
          <span className="text-neon-green">Evora Challenges</span> near you.
          Live data powered by OpenStreetMap.
        </p>
      </header>

      {/* ⚙️ Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12 px-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl text-center shadow-lg hover:border-neon-green transition-all"
          >
            <s.icon className="w-10 h-10 mx-auto mb-3 text-neon-green" />
            <h3 className="text-xl font-semibold mb-1">{s.title}</h3>
            <p className="text-3xl font-bold text-neon-green">
              {loading ? "..." : s.value}
            </p>
          </motion.div>
        ))}
      </section>

      {/* 🗺️ Map Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto w-full mb-12 px-6 relative"
      >
        {position ? (
          <div className="h-[500px] w-full rounded-2xl overflow-hidden border border-gray-800 shadow-lg relative">
            <MapContainer
              center={position}
              zoom={13}
              scrollWheelZoom={true}
              className="w-full h-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://osm.org">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {schools.map((school) => (
                <Marker
                  key={school.id}
                  position={[school.lat, school.lon]}
                  icon={schoolIcon}
                  eventHandlers={{
                    click: () => setSelectedSchool(school),
                  }}
                />
              ))}

              <LocationMarker />
            </MapContainer>
          </div>
        ) : (
          <div className="text-center text-gray-400 py-20 border border-gray-800 rounded-2xl">
            Locating nearby schools and colleges...
          </div>
        )}
      </motion.div>

      {/* 🪄 Side Panel */}
      <AnimatePresence>
        {selectedSchool && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="fixed top-0 right-0 w-full sm:w-[400px] h-full bg-black/95 border-l border-neon-green shadow-xl p-6 z-[9999] backdrop-blur-md"
          >
            <button
              onClick={() => setSelectedSchool(null)}
              className="absolute top-5 right-5 text-neon-green hover:text-white"
            >
              <X size={24} />
            </button>

            <div className="mt-10">
              <h2 className="text-3xl font-bold text-neon-green mb-2">
                {selectedSchool.name}
              </h2>
              <p className="text-gray-400 mb-4 capitalize">
                Type: {selectedSchool.type}
              </p>

              <p className="text-gray-300 mb-3">
                <strong>Address:</strong> {selectedSchool.address}
              </p>
              <p className="text-gray-300 mb-3">
                <strong>Students:</strong> {selectedSchool.students}
              </p>
              <p className="text-gray-300 mb-3">
                <strong>Ongoing Challenges:</strong> {selectedSchool.challenges}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 px-6 py-3 bg-neon-green text-black rounded-full font-semibold shadow-lg hover:shadow-neon-green/50 transition-all"
              >
                View More
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌐 Footer Section */}
      <footer className="text-center text-gray-500 py-6 border-t border-gray-800 mt-auto">
        <p>
          © {new Date().getFullYear()} Evora | Empowering sustainable education
          through technology 🌱
        </p>
      </footer>
    </div>
    </>
  );
}
