import React from "react";
import {
  FaLightbulb,
  FaCogs,
  FaSitemap,
  FaCloud,
  FaShieldAlt,
  FaServer,
  FaChartLine,
  FaHeadset,
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/ITConsultancy.jpeg";
import IT_InfoGraphic from "../../../assets/services/IT-Consultancy.jpeg";

export default function ITConsultancy() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden ">

        <img
          src={backgroundImg}
          alt="IT Consultancy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            IT Consultancy Services
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            We help enterprises design modern, scalable, and transformational IT strategies that enable automation,
            efficiency, and long-term digital success.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Transforming Your Technology Landscape
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Our IT consulting services empower organizations to modernize operations, streamline processes, adopt
          emerging technologies, and accelerate business growth. From digital transformation strategies to cloud
          enablement and enterprise architecture, we guide your technology evolution end-to-end.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Strategic IT Consultancy <br /> For Modern Enterprises
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            We partner with organizations to build technology strategies focused on performance, security,
            automation, and cost optimization. Our experts bring deep industry knowledge to help you adopt
            scalable and future-ready tech.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={IT_InfoGraphic}
            alt="IT Consultancy Graphic"
            className="w-[470px] md:w-[520px] h-[480px] object-contain rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Outcome-Based IT Consulting Encompasses
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLightbulb className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">IT Strategy & Roadmapping</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCogs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Process Automation</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaSitemap className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Enterprise Architecture</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCloud className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud Transformation</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaShieldAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cybersecurity Consulting</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaServer className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">IT Infrastructure Optimization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaChartLine className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Data & Analytics Consulting</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaHeadset className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">IT Operations & Support</h3>
          </div>

        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Build scalable and future-ready IT systems for your enterprise.
          <br />
          Let's modernize your technology—together.
        </h2>

        <button
          className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          CONTACT US
        </button>
      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Build Your Future in Technology
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Join us and become part of a team transforming global enterprises with innovation, strategy, and
              emerging technology. We support continuous learning and career growth across industries.
            </p>
          </div>

          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              APPLY NOW
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}