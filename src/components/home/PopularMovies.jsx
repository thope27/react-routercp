import { useEffect } from "react";
import { motion } from "framer-motion";
import { useHttp } from "../../hooks/useHttp";
import MovieCard from "../movie/MovieCard";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
  },
};

const PopularMovies = () => {
  const [fetchPopularMovies, { data, error, isLoading }] = useHttp();

  useEffect(() => {
    fetchPopularMovies(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      "GET",
      options,
    );
  }, []);

  return (
    <section className="bg-black text-white py-16 px-6 md:px-16">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Popular Movies</h2>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
      >
        {data &&
          data?.results &&
          data?.results.length > 0 &&
          data?.results?.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              title={movie?.original_title}
              rating={movie?.vote_average.toFixed(1)}
              releaseDate={movie?.release_date}
            />
          ))}
      </motion.div>
    </section>
  );
};

export default PopularMovies;
