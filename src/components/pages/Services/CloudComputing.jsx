import React from "react";
import {
  FaCloud,
  FaServer,
  FaCogs,
  FaDatabase,
  FaNetworkWired,
  FaShieldAlt,
  FaSyncAlt,
  FaChartLine
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/CloudComputing.jpeg";
import CloudImg from "../../../assets/services/Cloud Computing.jpeg";
// rename if your image file name is different

export default function CloudComputing() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="Cloud Computing"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cloud Computing Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Modernizing businesses with cloud-native architectures, seamless 
            migrations, and scalable infrastructure solutions across leading platforms.
          </p>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Accelerate Your Cloud Transformation
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Our cloud services empower organizations to move faster, lower costs, 
          and enhance reliability. We deliver cloud strategies, migrations, 
          security, automation, and managed services tailored to your enterprise needs.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Cloud Solutions <br /> Built for Scale & Performance
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            We architect and deploy cloud-native environments optimized for 
            scalability, performance, and cost efficiency. From public to hybrid 
            cloud models, our experts help you build the right cloud foundation.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={CloudImg}
            alt="Cloud Solutions"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* ================= CLOUD GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Cloud Computing Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCloud className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud Strategy & Roadmap</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaSyncAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud Migration Services</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaServer className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Infrastructure Modernization</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaDatabase className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Database on Cloud</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaShieldAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud Security & Compliance</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaCogs className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">DevOps & Automation</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaNetworkWired className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Hybrid & Multi-Cloud Solutions</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaChartLine className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Cloud Monitoring & Optimization</h3>
          </div>

        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Modernize your applications and infrastructure with cloud-native solutions.
          <br /> Let’s build your cloud future together.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          START CLOUD TRANSFORMATION
        </button>
      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT TEXT BLOCK */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Build Your Career in Cloud Computing
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Work with world-class cloud technologies like AWS, Azure, GCP,
              Kubernetes, Terraform, and more. Join a fast-growing team and
              build scalable cloud-native solutions for global enterprises.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              EXPLORE CLOUD ROLES
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
