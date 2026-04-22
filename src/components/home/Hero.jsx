const Hero = () => {
  return (
    <section className="relative mt-16 h-screen w-full">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
        alt="Movie background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-16">
        <div className="max-w-2xl text-white space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Unlimited Movies, TV Shows & More
          </h1>

          <p className="text-lg md:text-xl text-gray-300">
            Watch anywhere. Cancel anytime. Discover the latest blockbusters,
            trending series, and timeless classics all in one place.
          </p>

          <div className="flex gap-4">
            <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition">
              ▶ Play Now
            </button>

            <button className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg font-semibold transition backdrop-blur">
              More Info
            </button>
          </div>
        </div>
      </div>

      {/* Gradient Bottom Fade */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
};

export default Hero;
