// components/Contact.jsx
import resumePDF from "../assets/Kausika_Resume.pdf"; // ← your PDF here

const Contact = () => {
  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center px-6 py-20">

      {/* Top Breaker - Left aligned */}
      <div className="absolute top-0 left-0 right-0">
        <div className="relative h-28 sm:h-32 lg:h-36 bg-gradient-to-b from-transparent via-[#1a1a1a] to-black">
          <h2 className="absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 
                       text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-8xl 
                       font-bold text-[#e99b63]  tracking-widest select-none whitespace-nowrap 
                       "
            style={{ letterSpacing: '0.1rem' }}>
            CONTACT
          </h2>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e99b63] to-transparent"></div>
        </div>
      </div>

      {/* Main Content - Centered & Clean */}


<div className="text-center space-y-16 max-w-2xl pt-20 sm:pt-36 lg:pt-40">
  <h3 className="text-4xl md:text-5xl font-light text-white tracking-wider">
    Let's build something extraordinary together
  </h3>


        {/* Contact Links */}
        <div className="space-y-8 text-lg md:text-xl">
          <ContactLink icon="bx bx-phone" text="+91 7502520352" href="tel:+7502520352" />
          <ContactLink icon="bx bx-envelope" text="kausika003@gmail.com" href="mailto:kausika003@gmail.com" />
          <ContactLink icon="bx bxl-linkedin" text="www.linkedin.com/in/kausika-p-1525bb285" href="www.linkedin.com/in/kausika-p-1525bb285" />
          <ContactLink icon="bx bxl-github" text="https://github.com/kausika03" href="https://github.com/kausika03" />
        </div>

        {/* Resume Button - Big & Bold */}
        <a
          href={resumePDF}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-4 bg-[#e99b63] text-black px-12 py-5 rounded-full text-xl font-semibold tracking-wider hover:bg-white transition-all duration-300 shadow-xl hover:shadow-[#e99b63]/50"
        >
          <i className="bx bx-file-find text-3xl"></i>
          Open Resume
        </a>

        <p className="text-gray-500 text-sm md:text-base tracking-widest">
          Open to internships • collaborations • full-time roles
        </p>
      </div>
    </section>
  );
};

// Tiny reusable link component
const ContactLink = ({ icon, text, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-4 text-gray-300 hover:text-[#e99b63] transition-colors duration-300"
  >
    <i className={`${icon} text-3xl`}></i>
    <span>{text}</span>
  </a>
);

export default Contact;