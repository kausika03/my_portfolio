// components/Header.jsx
import { useState, useEffect } from "react";
import resumePDF from "../assets/Kausika_Resume.pdf";

const Header = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);

  // Track current section on scroll
  useEffect(() => {
    const sections = ["hero", "about", "works", "experience", "beyond", "contact"];

    const handleScroll = () => {
      let current = "hero";
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 200) {
          current = section;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: "about", label: "ABOUT ME" },
    { id: "works", label: "MY WORKS" },
    { id: "experience", label: "EXPERIENCE" },
    { id: "beyond", label: "BEYOND CODE" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 flex justify-between items-center py-5 px-6 lg:px-20 bg-black/70 backdrop-blur-xl z-50 border-b border-white/5">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider">
          KAUSIKA
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-12">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-base tracking-wider transition-all duration-300 ${
                activeSection === item.id
                  ? "text-[#e99b63] font-medium"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href={resumePDF}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#a7a7a7] text-black py-3 px-8 rounded-full font-medium hover:bg-white transition-all duration-300"
          >
            RESUME
          </a>
          <button
            onClick={() => setShowContactPopup(true)}
            className="bg-[#e99b63] text-black py-3 px-8 rounded-full font-medium hover:bg-white transition-all duration-300"
          >
            CONTACT
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-4xl text-white z-50"
        >
          <i className={`bx ${mobileMenuOpen ? "bx-x" : "bx-menu"}`}></i>
        </button>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-10 text-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`tracking-wider transition-all ${
                activeSection === item.id ? "text-[#e99b63] font-bold" : "text-gray-300"
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={resumePDF}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#a7a7a7] text-black py-3 px-10 rounded-full font-medium"
          >
            RESUME
          </a>
          <button
            onClick={() => {
              setShowContactPopup(true);
              setMobileMenuOpen(false);
            }}
            className="bg-[#e99b63] text-black py-3 px-10 rounded-full font-medium">
            CONTACT
          </button>
        </div>
      )}

      {/* Contact Popup */}
      {showContactPopup && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowContactPopup(false)}
        >
          <div
            className="bg-[#0f0f0f] border border-[#333] rounded-3xl p-10 max-w-md w-full text-center space-y-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-3xl font-light text-white tracking-wider">Get in Touch</h3>
            <div className="space-y-6 text-lg">
              <a href="tel:+919876543210" className="block text-gray-300 hover:text-[#e99b63] transition">
                <i className="bx bx-phone text-2xl"></i> +91 7502520352
              </a>
              <a href="mailto:kausika.p@example.com" className="block text-gray-300 hover:text-[#e99b63] transition">
                <i className="bx bx-envelope text-2xl"></i> kausika003@gmail.com
              </a>
            </div>
            <button
              onClick={() => setShowContactPopup(false)}
              className="bg-[#e99b63] text-black px-10 py-3 rounded-full font-medium hover:bg-white transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;