import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const MovieCard = ({ id, image, title, releaseDate, rating }) => {
  return (
    <Link to={`/movies/${id}?title=${title}`}>
      <motion.div
        key={id}
        variants={cardVariants}
        whileHover={{ scale: 1.05 }}
        className="relative rounded-xl overflow-hidden cursor-pointer group
                       border border-white/10 hover:border-red-500/50
                       transition shadow-lg"
      >
        {/* Image */}
        <img
          src={`https://image.tmdb.org/t/p/w500${image}`}
          alt={title}
          className="w-full h-72 object-cover"
        />

        {/* Always-visible bottom info */}
        <div className="absolute bottom-0 w-full p-3 bg-gradient-to-t from-black to-transparent">
          <h3 className="text-sm font-semibold truncate">{title}</h3>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{releaseDate}</span>
            <span className="text-yellow-400">★ {rating}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default MovieCard;
