import React from "react";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaReact,
  FaNodeJs,
  FaCogs,
  FaLaptopCode,
  FaPuzzlePiece
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/FullStackDevelopment.jpeg";
import FullStackImg from "../../../assets/services/Full-Stack.jpeg"; 
// (Rename according to your actual file name)

export default function FullStackDevelopment() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="Full Stack Development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Full Stack Development Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            End-to-end web application development using modern front-end,
            back-end, cloud, and DevOps technologies — built for performance,
            scalability, and real business impact.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Build Modern, Scalable, and Reliable Applications
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Our full stack engineers architect, build, and deploy scalable digital
          products across the entire tech stack — covering UI/UX, server-side logic,
          APIs, databases, cloud infrastructure, and CI/CD automation.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT SIDE */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Full Stack Engineering <br /> for High-Performance Products
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            From intuitive front-end experiences to secure server-side systems,
            we develop complete applications that integrate seamlessly,
            perform reliably, and scale with your business.
          </p>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={FullStackImg}
            alt="Full Stack Development Illustration"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* ================= FULL STACK GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Full Stack Development Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaReact className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Front-end Development</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaNodeJs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Back-end APIs & Services</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaDatabase className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Database Engineering</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaServer className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud & Server Deployment</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCogs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">DevOps & CI/CD Pipelines</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLaptopCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Web & Mobile App Development</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaPuzzlePiece className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Microservices Architecture</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">API Integrations</h3>
          </div>

        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Build robust full-stack applications with the latest technologies.
          <br /> Let’s bring your digital vision to life.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          START YOUR PROJECT
        </button>
      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT TEXT BLOCK */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Grow Your Career in Full Stack Development
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Join a high-performance engineering culture where you’ll work on 
              real-world projects, modern frameworks, cloud-native applications, 
              and scalable architectures that power global enterprises.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              VIEW JOB OPENINGS
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
