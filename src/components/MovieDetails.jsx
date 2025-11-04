import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import BottomNav from "../components/NavigationBar";

const OMDB_API = "https://www.omdbapi.com?apikey=3b0f9411";
const YT_API_KEY = "AIzaSyDixE5ZM6GBZ9b29tr0q1jStgkSV2VzIwc";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const fetchMovieAndTrailer = async () => {
      try {

        const res = await fetch(`${OMDB_API}&i=${id}&plot=full`);
        const data = await res.json();
        setMovie(data);

        const query = encodeURIComponent(`${data.Title} official trailer`);
        const ytUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&q=${query}&videoEmbeddable=true&key=${YT_API_KEY}`;

        const ytRes = await fetch(ytUrl);
        const ytData = await ytRes.json();

        if (ytData.items && ytData.items.length > 0) {
          const videoId = ytData.items[0].id.videoId;
          setTrailerUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1`);
        } else {
          console.warn(`No embeddable trailer found for ${data.Title}`);
          setTrailerUrl("");
        }
      } catch (error) {
        console.error("Error fetching trailer:", error);
        setTrailerUrl("");
      }
    };

    fetchMovieAndTrailer();
  }, [id]);

  if (!movie) {
    return <div className="text-center mt-10 text-white">Loading movie...</div>;
  }

  const isValidPoster = movie.Poster && movie.Poster !== "N/A" && movie.Poster.trim() !== "";

  const handlePlayTrailer = () => {
    if (trailerUrl) setIsPlaying(true);
    else alert("No playable trailer found for this movie.");
  };

  return (
    <div
      className="relative min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage: `url(${isValidPoster ? movie.Poster : "/no-poster.jpg"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/90 to-black"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row gap-10 px-6 md:px-16 py-20 items-center md:items-start max-w-7xl mx-auto">
        {/* Poster */}
        <img
          src={isValidPoster ? movie.Poster : "/no-poster.jpg"}
          alt={movie.Title}
          className="w-64 md:w-80 rounded-2xl shadow-2xl border border-gray-700"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/no-poster.jpg";
          }}
        />

        {/* Movie Info */}
        <div className="flex flex-col justify-center max-w-2xl space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">{movie.Title}</h1>

          <div className="flex flex-wrap gap-3 text-sm text-gray-300">
            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-semibold">
              IMDb {movie.imdbRating}
            </span>
            <span>{movie.Year}</span>
            <span>{movie.Runtime}</span>
            <span>{movie.Rated}</span>
          </div>

          <p className="text-gray-300 leading-relaxed text-justify">{movie.Plot}</p>

          <div className="text-sm space-y-1">
            <p><span className="font-semibold text-white">Genre:</span> {movie.Genre}</p>
            <p><span className="font-semibold text-white">Cast:</span> {movie.Actors}</p>
            <p><span className="font-semibold text-white">Director:</span> {movie.Director}</p>
            <p><span className="font-semibold text-white">Released:</span> {movie.Released}</p>
            <p><span className="font-semibold text-white">Country:</span> {movie.Country}</p>
          </div>

          {/* Play Button */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={handlePlayTrailer}
              className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-full font-semibold flex items-center gap-2"
            >
              ▶ Play Trailer
            </button>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {isPlaying && trailerUrl && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="relative w-[90%] md:w-[70%] aspect-video">
            <iframe
              src={trailerUrl}
              title={`${movie.Title} Trailer`}
              className="w-full h-full rounded-xl"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

            <button
              onClick={() => setIsPlaying(false)}
              className="absolute -top-12 right-0 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-full font-semibold"
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
