import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Heart } from "lucide-react";

export default function NavigationBar() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-4 left-0 w-full bg-transparent text-white z-50 flex flex-col items-center">
      <div className="flex justify-around w-full py-2">
        <Link
          to="/"
          className={`flex flex-col items-center text-sm ${
            location.pathname === "/" ? "text-red-600" : "text-white"
          }`}
        >
          <Home size={22} className="mb-1" />
          <span>Home</span>
        </Link>

        <Link
          to="/favorites"
          className={`flex flex-col items-center text-sm ${
            location.pathname === "/favorites" ? "text-red-600" : "text-white"
          }`}
        >
          <Heart size={22} className="mb-1" />
          <span>Favorites</span>
        </Link>
      </div>
    </nav>
  );
}
