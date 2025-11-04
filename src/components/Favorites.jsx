import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Play } from "lucide-react";
import BottomNav from "./NavigationBar";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  // Remove from favorites
  const toggleFavorite = (movie) => {
    const updated = favorites.filter((fav) => fav.imdbID !== movie.imdbID);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (!favorites || favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-black text-gray-300">
        <h2 className="text-2xl font-semibold mb-2">No favorite movies yet</h2>
        <p>Add some movies to your favorites list!</p>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header */}
      <div className="flex justify-between items-center px-8 pt-6 pb-2">
        <h1 className="text-3xl font-extrabold tracking-wide text-white">
          Your Favorites
        </h1>
      </div>

      {/* Favorite Movies Grid */}
      <div className="grid gap-8 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 px-8 py-10">
        {favorites.map((movie) => (
          <div
            key={movie.imdbID}
            className="group relative overflow-hidden rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Poster */}
            <Link to={`/movie/${movie.imdbID}`}>
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "/no-poster.jpg"
                }
                alt={movie.Title}
                className="w-full h-[360px] object-cover rounded-2xl transition-all duration-300 group-hover:brightness-50"
              />

              {/* Overlay Info (Same as MovieList) */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4">
                <h2 className="text-lg font-semibold truncate">{movie.Title}</h2>
                <p className="text-sm text-gray-300 mb-3">{movie.Year}</p>
                <div className="flex items-center justify-between">
                  <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-full text-sm font-semibold transition">
                    <Play size={16} /> Watch
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleFavorite(movie);
                    }}
                    className="text-white hover:text-red-500 transition"
                  >
                    <Heart
                      size={20}
                      fill="red"
                      stroke="white"
                      className="transition-transform duration-200 hover:scale-110"
                    />
                  </button>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
