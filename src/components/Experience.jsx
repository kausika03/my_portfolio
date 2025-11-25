// components/Experience.jsx
import { useState } from "react";

// ←←← YOUR CERT IMAGES ←←←
import internCert1 from "../assets/certs/intern1.jpeg";
import internCert2 from "../assets/certs/intern2.png";
import internCert3 from "../assets/certs/intern3.png";
import internCert4 from "../assets/certs/intern4.png";

import course1 from "../assets/certs/c_niit.jpeg";
import course2 from "../assets/certs/c_guvi.png";
import course3 from "../assets/certs/c_css.png";
import course4 from "../assets/certs/c_html.png";

import hackathon1 from "../assets/certs/h_cryptera.jpeg";
import hackathon2 from "../assets/certs/h_nexus.jpeg";
import hackathon3 from "../assets/certs/h_gdsc.jpg";

import workshop1 from "../assets/certs/w_ai.png";
import workshop2 from "../assets/certs/w_cs.png";
import workshop3 from "../assets/certs/w_designwerse.png";

const Experience = () => {
  const [activeTab, setActiveTab] = useState("internships");
  const [selectedCert, setSelectedCert] = useState(null);

  const tabs = ["internships", "courses", "hackathons", "workshops"];

  const internships = [
    { company: "Marchello Tech", role: "AWS Intern", mode: "Online", period: "Jul–Aug 2025", cert: internCert1 },
    { company: "Meark Enterprise Pvt Ltd", role: "AI Intern", mode: "Offline", period: "Jul–Nov 2024", cert: internCert2 },
    { company: "Prodigy InfoTech", role: "ML Intern", mode: "Online", period: "Nov–Dec 2023", cert: internCert3 },
    { company: "Pinesphere", role: "Full Stack Intern", mode: "Offline", period: "Jul–Aug 2023", cert: internCert4 },
  ];

  const courses = [
    { title: "Python Programming & Data Exploration", issuer: "NIIT", img: course1 },
    { title: "AI Fundamentals", issuer: "GUVI", img: course2 },
    { title: "Front End Development - CSS", issuer: "Great Learning", img: course3 },
    { title: "HTML Mastery", issuer: "Great Learning", img: course4 },
  ];

  const hackathons = [
    { title: "Cryptera Hackathon", issuer: "Coimbatore Institute of Technology", img: hackathon1 },
    { title: "NEXUS 2024", issuer: "Coimbatore Institute of Technology", img: hackathon2 },
    { title: "GDSC Solution Challenge", issuer: "Google Developer Student Club", img: hackathon3 },
  ];

  const workshops = [
    { title: "Advanced AI Workshop", issuer: "Institution", img: workshop1 },
    { title: "Cybersecurity Workshop", issuer: "Institution", img: workshop2 },
    { title: "Designverse UI/UX Workshop", issuer: "Designverse", img: workshop3 },
  ];

  const tabData = { internships, courses, hackathons, workshops };

  return (
    <section id="experience" className="relative min-h-screen bg-black py-20 overflow-hidden">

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
            EXPERIENCE
          </h2>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e99b63] to-transparent"></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20 mt-20">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16 mb-16 text-lg sm:text-xl md:text-2xl font-medium tracking-wider">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 border-b-4 transition-all duration-500 capitalize ${
                activeTab === tab
                  ? "text-[#e99b63] border-[#e99b63]"
                  : "text-gray-500 border-transparent hover:text-white"
              }`}
            >
              {tab === "courses" ? "COURSES" :
               tab === "hackathons" ? "HACKATHONS" :
               tab === "workshops" ? "WORKSHOPS" : "INTERNSHIPS"}
            </button>
          ))}
        </div>

        {/* Responsive Grid - Cards are now BIG & BEAUTIFUL */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">

          {tabData[activeTab].map((item, i) => (
            <div
              key={i}
              // data-aos="fade-up"
              // data-aos-delay={i * 100}
              className="group relative bg-[#0f0f0f] border border-[#222] rounded-3xl overflow-hidden
                         hover:border-[#e99b63] hover:shadow-2xl hover:shadow-[#e99b63]/20 
                         transition-all duration-500 min-h-80"
            >
              {activeTab === "internships" ? (
                <div
                  onClick={() => setSelectedCert(item.cert)}
                  className="p-10 cursor-pointer space-y-5 text-center flex flex-col justify-center h-full"
                >
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#e99b63] transition-colors ">
                    {item.role}
                  </h3>
                  <p className="text-[#e99b63] text-base sm:text-lg">{item.company}</p>
                  <p className="text-gray-400 text-sm">{item.mode} • {item.period}</p>
                  <p className="text-gray-500 text-xs italic mt-6">Click to view certificate</p>
                </div>
              ) : (
                <>
                  <div className="h-64 sm:h-72 overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <h4 className="text-lg sm:text-xl font-medium text-white line-clamp-2 group-hover:text-[#e99b63] transition-colors">
                      {item.title}
                    </h4>
                    {item.issuer && (
                      <p className="text-gray-400 text-sm mt-2">{item.issuer}</p>
                    )}
                  </div>
                </>
              )}
              {/* Glow line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#e99b63] to-transparent 
                              scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Certificate Viewer */}
      {selectedCert && (
        <div 
          className="fixed inset-0 bg-black/98 z-50 flex items-center justify-center p-4" 
          onClick={() => setSelectedCert(null)}
        >
          <div className="relative max-w-5xl w-full">
            <img 
              src={selectedCert} 
              alt="Certificate" 
              className="w-full h-auto max-h-screen object-contain rounded-xl shadow-2xl" 
            />
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute -top-16 right-0 bg-[#e99b63] text-black px-10 py-4 rounded-full font-bold text-lg
                         hover:bg-white transition-all flex items-center gap-3"
            >
              Back
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;