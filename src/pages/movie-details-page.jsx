import { useParams } from "react-router-dom";
import { useHttp } from "../hooks/useHttp";
import MovieCard from "../components/movie/MovieCard";
import { useEffect } from "react";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
  },
};

const MovieDetailsPage = () => {
  const { movieId } = useParams();

  const [getMovieDetails, { data, error, isLoading }] = useHttp();

  useEffect(() => {
    if (movieId) {
      getMovieDetails(
        `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=recommendations`,
        "GET",
        options,
      );
    }
  }, [movieId]);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-white">
      {/* BACKDROP */}
      <div className="relative h-[60vh] w-full">
        <img
          src={`https://image.tmdb.org/t/p/w500${data?.poster_path}`}
          alt="backdrop"
          className="w-full h-full object-cover opacity-40"
        />

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/70 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative max-w-6xl mx-auto px-6 -mt-40 flex flex-col md:flex-row gap-8">
        {/* POSTER */}
        <div className="w-full md:w-[300px] flex-shrink-0">
          <img
            src={`https://image.tmdb.org/t/p/w500${data?.poster_path}`}
            alt="poster"
            className="rounded-2xl shadow-2xl border border-white/10"
          />
        </div>

        {/* DETAILS */}
        <div className="flex-1">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            {data?.original_title}
          </h1>

          {/* META */}
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
            <span>{data?.release_date}</span>
            <span className="text-yellow-400 font-semibold">
              ⭐ {data?.vote_average?.toFixed(1)}
            </span>
          </div>

          {/* GENRES */}
          <div className="flex gap-2 flex-wrap mb-6">
            {data?.genres?.map((genre) => (
              <span
                key={genre?.id}
                className="px-3 py-1 text-sm bg-white/10 rounded-full border border-white/10"
              >
                {genre?.name}
              </span>
            ))}
          </div>

          {/* OVERVIEW */}
          <p className="text-gray-300 leading-relaxed max-w-2xl">
            {data?.overview}
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-6 flex gap-4">
            <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition">
              ▶ Watch Trailer
            </button>

            <button className="bg-white/10 px-6 py-2 rounded-lg border border-white/10 hover:bg-white/20 transition">
              + Add to Watchlist
            </button>
          </div>
        </div>
      </div>

      {/* EXTRA SECTION */}
      <div className="max-w-6xl mx-auto px-6 mt-16">
        <h2 className="text-xl font-semibold mb-4">More Like This</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data?.recommendations &&
            data?.recommendations?.results?.length > 0 &&
            data?.recommendations?.results?.map((item) => (
              <MovieCard
                key={item?.id}
                id={item?.id}
                title={item?.original_title}
                image={`https://image.tmdb.org/t/p/w500${item?.poster_path}`}
                rating={item?.vote_average.toFixed(1)}
                releaseDate={item?.release_date}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
