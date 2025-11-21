import { b } from "framer-motion/client";
import React from "react";
import { 
  FaShieldAlt,
  FaUserSecret,
  FaLock,
  FaBug,
  FaNetworkWired,
  FaEye,
  FaKey,
  FaLaptopCode
} from "react-icons/fa";
import backgroundImg from "../../../assets/pages/CyberSecurity.jpeg";
import CyberSecurityImg from "../../../assets/services/Cyber-Security.jpeg"; 
// Rename based on your actual file name

export default function CyberSecurity() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-screen overflow-hidden ">

        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={backgroundImg}
            alt="Cyber Security"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cyber Security Services
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">
            Protecting enterprises from modern digital threats through proactive monitoring,
            security automation, threat intelligence, and best-in-class cybersecurity practices.
          </p>
        </div>
      </div>

      {/* ================= INTRO SECTION ================= */}
      <section className="bg-[#f8f6ef] w-full py-16 px-6 md:px-24">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Strengthening Your Digital Defenses
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-5xl">
          With rising cyber threats targeting enterprises globally, our cybersecurity 
          services ensure continuous protection, rapid threat detection, secure 
          digital transformation, and compliance with global security standards. 
          We help safeguard your people, processes, applications, and infrastructure.
        </p>
      </section>

      <section className="w-full bg-white py-20 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16">

            {/* LEFT TEXT SIDE */}
            <div className="md:w-1/2">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Advanced Cybersecurity <br /> For a Safer Digital Enterprise
                </h2>

                <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                Our cybersecurity specialists help organizations protect critical assets,
                mitigate cyber threats, and ensure business continuity. Through proactive
                monitoring, vulnerability management, and security automation, we strengthen
                your digital ecosystem against evolving attacks.
                </p>
            </div>

            {/* RIGHT IMAGE SIDE */}
            <div className="md:w-1/2 flex justify-center">
                <img
                src={CyberSecurityImg} 
                alt="Cyber Security Illustration"
                className="w-[420px] md:w-[500px] object-contain rounded-xl shadow-lg"
                />
            </div>

            </section>


      {/* ================= CYBER SECURITY GRID ================= */}
      <section className="w-full bg-[#0F1113] text-white py-20 px-6 md:px-16">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Our Cybersecurity Expertise Covers
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

          {/* Card 1 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaEye className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Threat Monitoring & Detection</h3>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaBug className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Vulnerability Assessment</h3>
          </div>

          {/* Card 3 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaShieldAlt className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Security Architecture</h3>
          </div>

          {/* Card 4 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaUserSecret className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Penetration Testing (Ethical Hacking)</h3>
          </div>

          {/* Card 5 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaNetworkWired className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Network Security</h3>
          </div>

          {/* Card 6 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLock className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Zero-Trust Implementation</h3>
          </div>

          {/* Card 7 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaKey className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Identity & Access Management</h3>
          </div>

          {/* Card 8 */}
          <div className="border border-gray-700 p-10 rounded-xl text-center hover:bg-[#181A1E] transition">
            <FaLaptopCode className="text-yellow-400 text-5xl mx-auto mb-6" />
            <h3 className="text-xl font-semibold">Application Security</h3>
          </div>

        </div>

      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="w-full bg-[#1B1D21] py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.3] max-w-4xl">
          Stay ahead of evolving cyber threats with proactive protection.
          <br />
          Let’s secure your enterprise together.
        </h2>

        <button
          className="mt-10 px-10 py-3 text-white border border-gray-400 rounded-full
          hover:bg-white hover:text-black transition duration-300 text-sm tracking-wide"
        >
          CONTACT SECURITY TEAM
        </button>
      </section>

      {/* ================= CAREERS ================= */}
      <section className="w-full bg-[#F6F5EF] py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

          {/* LEFT TEXT BLOCK */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Build a Future in Cybersecurity
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Cybersecurity professionals are in high demand. Join our mission to 
              protect global enterprises from cyber attacks and contribute to a safer 
              digital world with advanced tools, continuous learning, and expert mentorship.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="mt-10 md:mt-0">
            <button
              className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
              font-medium tracking-wide border border-gray-200 hover:shadow-md 
              transition duration-300"
            >
              EXPLORE CAREERS
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
