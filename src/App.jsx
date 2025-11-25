import Header from "./components/Header.jsx";
import Hero from "./components/Hero";
import About from "./components/About";
import Works from "./components/Works";
import Experience from "./components/Experience";
import BeyondCode from "./components/BeyondCode";
import Contact from "./components/Contact";   
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";

export default function App() {

  useEffect(() => {
    AOS.init({
      duration: 1500, // Animation duration
      once: true, // Whether animation should happen only once
    })
  })

  return (
    <main>
      {/* gradient image */}
      <img className="absolute top-0 right-0 opacity-60 -z-10" src="/gradient.png" alt="gradient-img"/>

       {/* Blur effect */}
       <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10">
       </div>


    
      <Header />
      <Hero />
      <About />
      <Works /> 
      <Experience />
      <BeyondCode />
      <Contact />

    </main> 
 )
}