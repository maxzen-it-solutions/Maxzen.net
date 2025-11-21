import React from "react";
import {
  FaBullhorn,
  FaChartLine,
  FaSearch,
  FaUsers,
  FaLaptopCode,
  FaShareAlt,
  FaVideo,
  FaMailBulk
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/DigitalMarketing.jpeg";
import MarketingImg from "../../../assets/services/Digital-Marketing.jpeg";
// Rename if different

export default function DigitalMarketing() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="Digital Marketing"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Digital Marketing Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Accelerating business growth through data-driven marketing strategies,
            engaging content, SEO, paid campaigns, and brand experience.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Boost Your Brand Visibility & Digital Presence
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Our digital marketing experts leverage analytics, creativity, AI-powered insights, 
          and multi-channel strategies to help brands reach the right audience, engage deeply, 
          and drive measurable business results.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Digital Experiences <br /> That Inspire & Convert
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            We combine creativity with analytics to design marketing campaigns 
            that capture attention, build trust, and convert audiences into loyal customers.
            From content to SEO, our strategies deliver sustainable results.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={MarketingImg}
            alt="Digital Marketing Illustration"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* ================= DIGITAL MARKETING GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Digital Marketing Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaBullhorn className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Brand Awareness Campaigns</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaSearch className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">SEO & Organic Growth</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLaptopCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Landing Page Optimization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaUsers className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Audience Targeting</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaShareAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Social Media Marketing</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaMailBulk className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Email Marketing Campaigns</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaVideo className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Video & Content Marketing</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaChartLine className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Analytics & Performance Tracking</h3>
          </div>

        </div>

      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">

        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Grow your brand, reach new audiences, and increase conversions.
          <br /> Let’s elevate your digital presence.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          START MARKETING PROJECT
        </button>

      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Join Our Digital Marketing Team
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Work with dynamic brands, lead creative campaigns, and 
              grow your expertise in SEO, content marketing, analytics, 
              and multi-channel strategies with world-class teams.
            </p>
          </div>

          {/* RIGHT */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              EXPLORE MARKETING ROLES
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
