import React from "react";
import {
  FaDatabase,
  FaShieldAlt,
  FaUserShield,
  FaLock,
  FaBug,
  FaKey,
  FaNetworkWired,
  FaTools
} from "react-icons/fa";

import backgroundImg from "../../../assets/pages/DataBaseSecurity.jpeg";
import DBSecurityImg from "../../../assets/services/Database-security.jpeg"; 
// Rename based on your actual file name

export default function DatabaseSecurity() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="Database Security"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Database Security Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Securing mission-critical data with enterprise-grade protection,
            risk assessments, encryption, access controls, and continuous monitoring.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Protect Your Most Valuable Digital Asset — Data
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          Databases hold the core of your business — customer details, operations data, 
          financial information, and sensitive records. Our database security services 
          protect your systems from breaches, unauthorized access, vulnerabilities,
          and system outages, ensuring integrity and availability at all times.
        </p>
      </section>

      {/* ================= TWO COLUMN SECTION ================= */}
      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Enterprise-Grade<br /> Data Protection Solutions
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            We help organizations secure relational, NoSQL, cloud, and on-premises databases 
            through encryption, identity management, vulnerability scanning, backup systems, 
            and continuous monitoring — ensuring regulatory compliance and system resilience.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={DBSecurityImg}
            alt="Database Security Illustration"
            className="w-[550px] md:w-[650px] h-[500px] object-contain rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* ================= DB SECURITY GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Database Security Capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaShieldAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Data Encryption & Masking</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaUserShield className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Access Control & IAM</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaBug className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Vulnerability Scanning</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaDatabase className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Database Hardening</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLock className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">SQL Injection Protection</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaNetworkWired className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Secure DB Architecture</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaKey className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Backup & Recovery Systems</h3>
          </div>

          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaTools className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Monitoring & Maintenance</h3>
          </div>

        </div>

      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">

        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Secure your mission-critical database systems with confidence.
          <br /> Let us safeguard your enterprise data.
        </h2>

        <button className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide">
          SECURE NOW
        </button>

      </section>

      {/* ================= CAREERS SECTION ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Build a Career in Data Security
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Join our team of database security analysts, engineers, and architects 
              working to protect enterprise data systems across industries using 
              modern encryption, monitoring, and compliance frameworks.
            </p>
          </div>

          {/* RIGHT */}
          <div className="mt-10 md:mt-0">
            <button className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300">
              EXPLORE DB SECURITY ROLES
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}