// components/About.jsx
import myPhoto from '../assets/profile.jpeg';

const About = () => {
  return (
    <section id="about" className="relative min-h-screen bg-black flex items-center justify-center py-20 overflow-hidden">

      {/* Top Label - Responsive & Safe */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <div className="relative h-28 sm:h-32 lg:h-36 bg-gradient-to-b from-transparent via-[#1a1a1a] to-black">
<h2
  className="
    absolute
    top-4 sm:top-6 md:top-8
    left-1/2 -translate-x-1/2
    text-5xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-8xl
    font-bold text-[#e99b63] tracking-widest select-none whitespace-nowrap overflow-visible px-2
    text-left
    lg:text-right
    lg:left-auto lg:right-10 lg:translate-x-0
  "
  style={{
    letterSpacing: '0.25rem',
    '--tw-letter-spacing-sm': '0.4rem',
    '--tw-letter-spacing-lg': '0.55rem',
    '--tw-letter-spacing-xl': '0.65rem',
  }}
>
  ABOUT ME
</h2>

          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e99b63] to-transparent"></div>
        </div>
      </div>

      {/* Main Content - Perfect Responsive Grid */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-20  pt-20 
                      grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center z-10">

        {/* Left - Profile Image */}
        <div 
          data-aos="fade-up" 
          data-aos-delay="100"
          className="flex justify-center lg:justify-end order-1 lg:order-none"
        >
          <div className="relative group">
            <img 
              src={myPhoto} 
              alt="Kausika" 
              className="w-40 h-40 sm:w-80 sm:h-80 md:w-96 md:h-96 
                         object-cover rounded-2xl shadow-2xl 
                         border-4 border-[#e99b63]/20 
                         transition-all duration-300 
                         group-hover:border-[#e99b63] group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-2xl 
                            shadow-[0_0_60px_#e99b63] opacity-0 
                            group-hover:opacity-60 transition-opacity duration-700"></div>
          </div>
        </div>

        {/* Right - About Text */}
        <div 
          data-aos="fade-up" 
          data-aos-delay="100"
          className="text-white space-y-8 text-center lg:text-left order-2 lg:order-none"
        >
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-wider">
            Hi, I'm <span className="text-[#e99b63]">Kausika</span>
          </h3>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
            I'm an AI engineer and deep learning enthusiast with a passion for turning complex neural networks into real-world solutions. 
            From computer vision models that see the world like humans to generative systems that create the unimaginable — I live at the edge of code and cognition.
          </p>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">
            When I'm not training models or optimizing architectures, you'll find me exploring reinforcement learning, reading research papers, 
            or building side projects that push the limits of what's possible with AI today.
          </p>

          {/* Skills Tags */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-6">
            {['PyTorch', 'TensorFlow', 'Computer Vision', 'LLMs', 'Python', 'Transformers', 'GANs', 'RL'].map((skill) => (
              <span 
                key={skill}
                className="px-4 sm:px-5 py-2 bg-[#1a1a1a] border border-[#333] rounded-full 
                           text-sm sm:text-base tracking-wider 
                           hover:bg-[#e99b63] hover:text-black hover:border-[#e99b63] 
                           transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;