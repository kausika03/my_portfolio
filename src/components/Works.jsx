// components/Works.jsx
const Works = () => {
  const projects = [
    {
      title: "Emotion Recognition from Face Images",
      desc: "Developed a CNN model to recognize emotions from face images with data preprocessing, model design, training, evaluation, and prediction.",
      tech: ["OpenCV", "NumPy", "scikit-learn", "TensorFlow", "Keras"],
      github: "https://github.com/yourusername/emotion-recognition",
      // live: "https://your-emotion-demo-link.com",
    },
    {
      title: "Handwritten Signature Forgery Detection",
      desc: "Designed a Deep Neural Network to classify signatures as fake or original using data collection, preprocessing, augmentation, and performance analysis.",
      tech: ["Python", "OpenCV", "NumPy", "scikit-learn", "TensorFlow", "Keras"],
      github: "https://github.com/yourusername/signature-forgery-detection",
    },
    {
      title: "AI PDF Chatbot & Agent (LangGraph + RAG)",
      desc: "Engineered a LangChain/LangGraph-based RAG agent with supabase vector search and streamed context-aware answers using OpenAI models.",
      tech: ["LangChain", "LangGraph", "FAISS", "OpenAI", "Python"],
      github: "https://github.com/yourusername/ai-pdf-chatbot",
      // live: "https://your-pdf-chatbot-demo.com",
    },
    {
      title: "Deep Learning-Based Facial Authentication System(VGGFace2)",
      desc: "A deep-learning model that finds and labels known faces in group photos.",
      tech: ["PyTorch", "MTCNN", "OpenCV", "PIL", "NumPy"],
      github: "https://github.com/yourusername/realtime-cv-project",
    },
  ];

  return (
    <section id="works" className="relative min-h-screen bg-black py-20 overflow-hidden">

      {/* Responsive Top Title - Safe on All Screens */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <div className="relative h-28 sm:h-32 lg:h-36 bg-gradient-to-b from-transparent via-[#1a1a1a] to-black">
          <h2 
            // data-aos="fade-down"
            className="absolute top-4 sm:top-6 md:top-8 left-1/2 -translate-x-1/2 
                       text-5xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-8xl 
                       font-bold text-[#e99b63]  tracking-widest select-none whitespace-nowrap overflow-visible px-2 
                       text-left        /* mobile = centered */
                       left-1 -translate-x-1/2
                       lg:text-right      /* large screen = align right */
                       lg:left-auto lg:right-10 lg:translate-x-0"
             style={{
    letterSpacing: '0.25rem',               // mobile
    '--tw-letter-spacing-sm': '0.4rem',     // sm / md
    '--tw-letter-spacing-lg': '0.55rem',    // lg
    '--tw-letter-spacing-xl': '0.65rem',    // xl
  }}
          >
            MY WORKS
          </h2>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e99b63] to-transparent"></div>
        </div>
      </div>

      {/* Projects Grid - Fully Responsive */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-20 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {projects.map((project, index) => (
            <div
              key={index}
              // Removed all animations from cards
              className="group relative bg-[#0f0f0f] border border-[#222] rounded-2xl overflow-hidden 
                         transition-all duration-500 hover:border-[#e99b63] hover:shadow-2xl hover:shadow-[#e99b63]/20"
            >
              <div className="p-8 sm:p-10 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-wider 
                               group-hover:text-[#e99b63] transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-2 bg-[#1a1a1a] border border-[#333] rounded-full 
                                 text-xs sm:text-sm text-gray-300 
                                 group-hover:border-[#e99b63] group-hover:text-[#e99b63] transition-all duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-6 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#e99b63] hover:underline font-medium"
                  >
                    <i className="bx bxl-github text-2xl"></i> View Code
                  </a>
                  {/* {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white hover:text-[#e99b63] transition-colors font-medium"
                    >
                      <i className="bx bx-link-external"></i> Live Demo
                    </a>
                  )} */}
                </div>
              </div>

              {/* Bottom Glow Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#e99b63] to-transparent 
                              scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;