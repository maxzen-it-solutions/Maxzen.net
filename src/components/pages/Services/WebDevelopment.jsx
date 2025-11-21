import React from "react";
import {
  FaLaptopCode,
  FaCode,
  FaPalette,
  FaMobileAlt,
  FaServer,
  FaSearch,
  FaCogs,
  FaGlobe
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/WebDevelopment.jpeg";
import WebDevImg from "../../../assets/services/Webdevelopment.jpeg"; 
// (Rename if needed based on your actual file)

export default function WebDevelopment() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="Web Development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Web Development Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Crafting high-performance, responsive, and secure websites that deliver
            exceptional user experiences and drive business results.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Build Responsive, Scalable & Engaging Digital Experiences
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          From modern front-end development to robust back-end engineering,
          we create powerful web platforms that are optimized for speed, security,
          accessibility, and long-term growth. Our team combines aesthetics with
          engineering discipline to build user-friendly and scalable web solutions.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT SIDE */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Modern Web Experiences <br /> Built for Performance
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            Our web development team designs and builds responsive, fast-loading websites
            tailored to your business needs. We use cutting-edge technologies and proven
            UX principles to ensure your users enjoy seamless digital experiences across all devices.
          </p>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={WebDevImg}
            alt="Web Development Illustration"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* ================= WEB DEVELOPMENT GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Web Development Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaPalette className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">UI/UX Web Design</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLaptopCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Front-End Development</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaServer className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Back-End Engineering</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaMobileAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Responsive Mobile Websites</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaSearch className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">SEO Optimization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCogs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Performance Optimization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Custom Web Applications</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaGlobe className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cross-Browser Compatibility</h3>
          </div>

        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Create powerful, modern web experiences for your customers.
          <br /> Let's build your digital presence together.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          START A PROJECT
        </button>
      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT TEXT BLOCK */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Join Our Web Development Team
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Work on world-class websites and modern tech stacks. From UI/UX
              concepts to backend development, you’ll build stunning web apps that
              solve real business challenges and scale globally.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              EXPLORE WEB DEV ROLES
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
