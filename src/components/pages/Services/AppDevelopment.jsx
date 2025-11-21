import React from "react";
import {
  FaMobileAlt,
  FaLaptopCode,
  FaApple,
  FaAndroid,
  FaReact,
  FaFigma,
  FaCogs,
  FaCloud
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/AppDevelopment.jpeg";
import AppDevImg from "../../../assets/services/App-development.jpeg"; 
// (Rename the file if your name is different)

export default function AppDevelopment() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="App Development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            App Development Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Designing and developing scalable, high-performance mobile applications
            that deliver exceptional user experiences across iOS, Android, and hybrid platforms.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Build Powerful & Intuitive Mobile Applications
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Our mobile development team creates innovative, user-friendly apps 
          using modern frameworks, best UX practices, and scalable architecture. 
          Whether it’s native, hybrid, or cross-platform development, 
          we deliver robust mobile solutions that support long-term business growth.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT SIDE */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Mobile Experiences <br /> Designed for Performance
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            We create mobile apps that seamlessly blend design, performance, 
            and functionality. With deep expertise in native and cross-platform development, 
            our team delivers apps that run smoothly, scale well, 
            and provide outstanding user satisfaction.
          </p>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={AppDevImg}
            alt="App Development Illustration"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>


      {/* ================= APP DEV GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our App Development Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaApple className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">iOS App Development</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaAndroid className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Android App Development</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaReact className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cross-Platform Apps</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaMobileAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Responsive Mobile UI/UX</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCogs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">App Maintenance & Support</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLaptopCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Backend API Integration</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaFigma className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">UI Prototyping & Design</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCloud className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud-Connected Apps</h3>
          </div>

        </div>
      </section>


      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Turn your app idea into a powerful digital product.<br />
          Let’s build your mobile experience together.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          START APP PROJECT
        </button>
      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT TEXT BLOCK */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Build the Future of Mobile Applications
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Join our mobile engineering team and work on cutting-edge iOS, Android,
              and cross-platform applications built with the latest frameworks and 
              performance-driven architectures.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              EXPLORE APP DEV ROLES
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
