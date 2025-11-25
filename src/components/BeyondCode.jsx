// components/BeyondCode.jsx
const BeyondCode = () => {
  const hobbies = [
    { name: "Reading Books", icon: "bx bx-book-heart", color: "text-pink-400" },
    { name: "Drawing & Sketching", icon: "bx bxs-pencil", color: "text-purple-400" },
    { name: "Animation", icon: "bx bxs-movie-play", color: "text-cyan-400" },
    { name: "Listening to Music", icon: "bx bxs-music", color: "text-amber-400" },
    { name: "Gardening", icon: "bx bxs-florist", color: "text-green-400" },
    { name: "Journaling", icon: "bx bxs-edit-alt", color: "text-orange-400" },
  ];

  return (
    <section id="beyond" className="relative min-h-screen bg-black py-20 overflow-hidden flex items-center justify-center">

      {/* Top Breaker - Responsive & Safe */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <div className="relative h-28 sm:h-32 lg:h-36 bg-gradient-to-b from-transparent via-[#1a1a1a] to-black">
          <h2 
            className="absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 
                       text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-8xl 
                       font-bold text-[#e99b63]  tracking-widest select-none whitespace-nowrap"
            style={{ letterSpacing: '0.1rem' }}
          >
            BEYOND CODE
          </h2>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e99b63] to-transparent"></div>
        </div>
      </div>

      {/* Cute Handwritten-Style Layout */}
      <div className="max-w-4xl mx-auto px-6 text-center space-y-16">

        {/* Title */}
        <div className="mt-10  pt-10 sm:pt-36 lg:pt-40" >
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide">
            When I'm not coding...
          </h3>
          <p className="text-gray-400 text-lg sm:text-xl mt-4 font-handwritten">
            I let my soul dance in colors and quiet moments
          </p>
        </div>

        {/* Hobbies - Simple, Cute, Neat Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:gap-14">
          {hobbies.map((hobby, i) => (
            <div
              key={i}
              className="flex flex-col items-center space-y-4 group cursor-default"
            >
              <div className="text-6xl sm:text-7xl md:text-8xl transition-transform duration-300 group-hover:scale-110">
                <i className={`${hobby.icon} ${hobby.color}`}></i>
              </div>
              <p className="text-white text-base sm:text-lg md:text-xl font-medium tracking-wider">
                {hobby.name}
              </p>
            </div>
          ))}
        </div>

        {/* Poetic Closing */}
        <div className="pt-10">
          <p className="text-gray-500 text-sm sm:text-base md:text-lg tracking-widest italic">
            Because even AI needs a heart that dreams
          </p>
        </div>
      </div>

      {/* Optional: Add a handwritten font (via Google Fonts in index.html) */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap');
        .font-handwritten {
          font-family: 'Dancing Script', cursive;
          font-size: 2rem;
          color: #e99b63;
        }
        @media (min-width: 640px) {
          .font-handwritten { font-size: 2.5rem; }
        }
      `}</style>
    </section>
  );
};

export default BeyondCode;