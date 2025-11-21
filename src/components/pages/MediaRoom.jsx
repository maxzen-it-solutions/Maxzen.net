import React from "react";
import { FaNewspaper, FaDownload, FaVideo, FaEnvelope } from "react-icons/fa";
import backgroundImg from "../../assets/Media.jpg"; 
// change image path based on your folder structure

export default function MediaRoom() {
  return (
    <div className="w-full">

      {/* ================= HERO ================= */}
      <div className="relative w-full h-[70vh] overflow-hidden">

        <img
          src={backgroundImg}
          alt="Media Room"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-24">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Media Room
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mt-4">
            Stay updated with the latest news, press releases, media resources, and announcements.
          </p>
        </div>
      </div>

      {/* ================= LATEST NEWS ================= */}
      <section className="py-20 px-6 md:px-24 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Latest News & Press Releases
        </h2>

        <div className="space-y-10">
          {/* NEWS CARD */}
          <div className="p-8 border border-gray-200 rounded-xl hover:shadow-md transition">
            <h3 className="text-2xl font-semibold text-gray-900 flex items-center gap-3 mb-2">
              <FaNewspaper className="text-blue-600" />
              Company Achieves Major Milestone in AI Research
            </h3>
            <p className="text-gray-600 text-lg">
              Our team successfully developed a next-generation AI solution improving enterprise automation.
            </p>
            <p className="text-sm text-gray-500 mt-2">Published on: Oct 12, 2025</p>
          </div>

          <div className="p-8 border border-gray-200 rounded-xl hover:shadow-md transition">
            <h3 className="text-2xl font-semibold text-gray-900 flex items-center gap-3 mb-2">
              <FaNewspaper className="text-blue-600" />
              Enterprise Minds Expands Operations Globally
            </h3>
            <p className="text-gray-600 text-lg">
              New offices opened in Europe and Asia to support our global technology initiatives.
            </p>
            <p className="text-sm text-gray-500 mt-2">Published on: Sep 28, 2025</p>
          </div>

          <div className="p-8 border border-gray-200 rounded-xl hover:shadow-md transition">
            <h3 className="text-2xl font-semibold text-gray-900 flex items-center gap-3 mb-2">
              <FaNewspaper className="text-blue-600" />
              Strategic Partnership with Leading Cloud Providers
            </h3>
            <p className="text-gray-600 text-lg">
              We partnered with top cloud companies to enhance cloud migration and DevOps services.
            </p>
            <p className="text-sm text-gray-500 mt-2">Published on: Sep 10, 2025</p>
          </div>
        </div>
      </section>

      {/* ================= MEDIA RESOURCES ================= */}
      <section className="py-20 px-6 md:px-24 bg-[#F8F8F8]">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Media Resources
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="border border-gray-200 p-6 rounded-xl hover:shadow-md transition">
            <FaDownload className="text-blue-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Company Logo Pack
            </h3>
            <p className="text-gray-600 mb-3">
              Download official logos for press and media usage.
            </p>
            <button className="text-blue-600 underline">Download</button>
          </div>

          <div className="border border-gray-200 p-6 rounded-xl hover:shadow-md transition">
            <FaDownload className="text-blue-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Brand Guidelines
            </h3>
            <p className="text-gray-600 mb-3">
              Learn about our fonts, colors, and identity guidelines.
            </p>
            <button className="text-blue-600 underline">Download</button>
          </div>

          <div className="border border-gray-200 p-6 rounded-xl hover:shadow-md transition">
            <FaDownload className="text-blue-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Press Kit
            </h3>
            <p className="text-gray-600 mb-3">
              Access our latest company overview, achievements, and stats.
            </p>
            <button className="text-blue-600 underline">Download</button>
          </div>

        </div>
      </section>

      {/* ================= VIDEO GALLERY ================= */}
      <section className="py-20 px-6 md:px-24 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Video Gallery
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-black h-56 flex items-center justify-center">
              <FaVideo className="text-white text-5xl" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900">Company Overview</h3>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-black h-56 flex items-center justify-center">
              <FaVideo className="text-white text-5xl" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900">Innovation in AI</h3>
            </div>
          </div>

        </div>
      </section>

      {/* ================= MEDIA CONTACT ================= */}
      <section className="py-24 px-6 md:px-24 bg-[#1B1D21] text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Media Inquiries</h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          For interviews, quotes, press access, or official statements, contact our media relations team.
        </p>

        <div className="flex items-center justify-center gap-2 text-lg">
          <FaEnvelope />
          <span>media@enterpriseminds.com</span>
        </div>
      </section>

    </div>
  );
}