import React from "react";
import {
  FaSearch,
  FaChartLine,
  FaKeyboard,
  FaMapMarkerAlt,
  FaBullhorn,
  FaLink,
  FaFileAlt,
  FaCogs
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/Seo.jpeg"; 
import SEOImg from "../../../assets/services/SEO.jpeg"; 
// rename as per your actual file name

export default function SEOOptimization() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="SEO Optimization"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            SEO Optimization Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Enhance your visibility, drive organic traffic, and rank higher on 
            search engines with proven SEO strategies tailored for your business.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Drive Sustainable Organic Growth
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Our SEO services focus on technical optimization, keyword research,
          on-page optimization, content improvement, and backlink strategies
          to help your brand achieve long-term rankings, improved visibility, 
          and measurable business growth.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Optimize Your Website <br /> for Higher Search Visibility
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            From technical SEO to advanced analytics and keyword research, 
            we optimize your website to meet search engine standards, 
            improve user experience, and increase organic reach.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={SEOImg}
            alt="SEO Optimization Illustration"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* ================= SEO GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our SEO Optimization Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaSearch className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Keyword Research</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaFileAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">On-Page Optimization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLink className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Backlink Building</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCogs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Technical SEO</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaMapMarkerAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Local SEO</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaKeyboard className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Content Optimization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaBullhorn className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Brand Visibility Boost</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaChartLine className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Analytics & SEO Reporting</h3>
          </div>

        </div>

      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">

        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Increase organic traffic, improve rankings, and grow your business.
          <br /> Let’s optimize your digital presence.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          START SEO PROJECT
        </button>

      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Become an SEO Expert
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Join our SEO team to master search engine algorithms, optimize websites,
              and build strategies that help businesses grow sustainably 
              in competitive markets.
            </p>
          </div>

          {/* RIGHT */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              EXPLORE SEO ROLES
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}