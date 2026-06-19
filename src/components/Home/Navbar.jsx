import React, { useEffect, useState } from "react";
import { getLoggedInUser, logoutUser } from "../../utils/storage";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedIn = getLoggedInUser();
    setUser(loggedIn);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / App Name */}
        <h1 className="text-2xl font-bold text-green-400 tracking-wide">
          <a href="/">Evora</a>
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-8 text-gray-200">
          <li className="hover:text-green-400 transition-colors cursor-pointer">
            <a href="/">Home</a>
          </li>
          <li className="hover:text-green-400 transition-colors cursor-pointer">
            <a href="/#about">About</a>
          </li>
          <li className="hover:text-green-400 transition-colors cursor-pointer">
            <a href="#news">News</a>
          </li>
          <li className="hover:text-green-400 transition-colors cursor-pointer">
            <a href="#events">Events</a>
          </li>
          <li className="hover:text-green-400 transition-colors cursor-pointer">
            <a href="#contact"></a>
          </li>
        </ul>

        {/* Auth Button */}
        {user ? (
          <button
            onClick={handleLogout}
            className="px-2 py-1 border border-red-400 text-red-400 rounded-lg hover:bg-red-400 hover:text-black transition-all"
          >
            Logout
          </button>
        ) : (
          <button className="px-2 py-1 border border-green-400 text-green-400 rounded-lg hover:bg-green-400 hover:text-black transition-all">
            <a href="/login">Login</a>
          </button>
        )}
      </div>
    </nav>
  );
}
