import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Play } from "lucide-react";

export default function MovieList({ movies }) {
  const [favorites, setFavorites] = useState([]);
  const [featured, setFeatured] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  useEffect(() => {
    if (movies && movies.length > 0) {
      const random = movies[Math.floor(Math.random() * movies.length)];
      setFeatured(random);
    }
  }, [movies]);

  const toggleFavorite = (movie) => {
    let updated = [...favorites];
    const exists = favorites.some((fav) => fav.imdbID === movie.imdbID);

    if (exists) {
      updated = favorites.filter((fav) => fav.imdbID !== movie.imdbID);
    } else {
      updated.push(movie);
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (!movies || movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-300">
        <h2 className="text-2xl font-semibold mb-2">No movies found</h2>
        <p>Try searching for another title.</p>
      </div>
    );
  }

  return (
    <div>
      {/* FEATURED BANNER */}
      {featured && (
        <div className="relative mt-10 w-full h-[85vh]">
          <img
            src={
              featured.Poster !== "N/A"
                ? featured.Poster
                : "/no-poster.jpg"
            }
            alt={featured.Title}
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
              {featured.Title}
            </h1>
            <p className="text-gray-300 text-lg mb-4">{featured.Year}</p>
            <div className="flex gap-4">
              <Link
                to={`/movie/${featured.imdbID}`}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full font-semibold transition"
              >
                <Play size={18} /> Watch Now
              </Link>
              <button
                onClick={() => toggleFavorite(featured)}
                className="flex items-center gap-2 bg-transparent border border-gray-400 hover:border-red-500 px-5 py-2 rounded-full font-semibold transition"
              >
                <Heart
                  size={18}
                  fill={
                    favorites.some((fav) => fav.imdbID === featured.imdbID)
                      ? "red"
                      : "none"
                  }
                  stroke="white"
                />
                Favorite
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center px-8 pt-4 pb-4">
        <h1 className="text-3xl font-extrabold tracking-wide text-white">
          Browse Movies
        </h1>
      </div>

      {/* MOVIE GRID */}
      <div className="grid gap-8 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 px-8 py-10">
        {movies.map((movie) => {
          const isFav = favorites.some((fav) => fav.imdbID === movie.imdbID);

          return (
            <div
              key={movie.imdbID}
              className="group relative overflow-hidden rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Link to={`/movie/${movie.imdbID}`}>
                <img
                  src={
                    movie.Poster !== "N/A" ? movie.Poster : "/no-poster.jpg"
                  }
                  alt={movie.Title}
                  className="w-full h-[360px] object-cover rounded-2xl transition-all duration-300 group-hover:brightness-50"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4">
                  <h2 className="text-lg font-semibold truncate">
                    {movie.Title}
                  </h2>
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
                        fill={isFav ? "red" : "none"}
                        stroke="white"
                        className="transition-transform duration-200 hover:scale-110"
                      />
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
