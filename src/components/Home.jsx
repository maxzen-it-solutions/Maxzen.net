import React, { useState, useEffect, useRef } from "react";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; 


import { FaShieldAlt, FaCode, FaNetworkWired } from "react-icons/fa";

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const sliderRef = useRef(null);

  // ================== HERO SLIDES ===================
  const slides = [
    { video: "/3129576-uhd_3840_2160_30fps.mp4", label: "Product Engineering" },
    { video: "/automation.mp4", label: "Automation Engineering" },
    { video: "/13820343_3840_2160_30fps.mp4", label: "Intelligence Engineering" },
    { video: "/design.mp4", label: "Design Engineering" },
    { video: "/Applications.mp4", label: "Application Engineering" },
  ];

  // ================== SCROLL TO SLIDE ===================
  const goToSlide = (i) => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollTo({
      left: i * window.innerWidth,
      behavior: "smooth",
    });
  };

  // ================== DETECT CURRENT VIDEO ON SCROLL ===================
  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    const current = Math.round(slider.scrollLeft / window.innerWidth);
    setIndex(current);
  };

  useEffect(() => {
    const slider = sliderRef.current;
    slider.addEventListener("scroll", handleScroll);
    return () => slider.removeEventListener("scroll", handleScroll);
  }, []);

  // ================== SERVICES SECTION ===================
  const services = [
    {
      icon: <FaShieldAlt size={40} />,
      title: "Cyber Security",
      desc: "We provide end-to-end cybersecurity solutions to protect your applications, networks, and data from evolving digital threats, ensuring enterprise-grade safety and compliance.",
    },
    {
      icon: <FaCode size={40} />,
      title: "Web Development",
      desc: "We build high-performance web applications with modern frameworks, delivering secure, scalable, and user-friendly digital experiences for businesses of all sizes.",
    },
    {
      icon: <FaNetworkWired size={40} />,
      title: "IT Management",
      desc: "Our IT management services streamline your infrastructure, optimize operations, and ensure uninterrupted performance through proactive monitoring and smart automation.",
    },
  ];

  return (
    <div className="overflow-x-hidden">

      {/* ================== HERO SECTION ================== */}
      <section className="relative w-full h-[100vh] overflow-hidden ">

        {/* ======= HORIZONTAL FULLSCREEN SLIDER ======= */}
        <div
          ref={sliderRef}
          id="customSlider"
          className="
            flex gap-0 w-full h-full
            overflow-x-auto scroll-smooth
            snap-x snap-mandatory
            scrollbar-hide
          "
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="relative min-w-full h-full snap-center">
              <video
                src={slide.video}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 z-10"></div>
            </div>
          ))}
        </div>

        {/* ======= LEFT SIDEBAR (with hover preview) ======= */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 space-y-10 hidden md:block">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => goToSlide(i)}
            >
              {/* ACTIVE BAR */}
              <div
                className={`w-[3px] h-12 transition-all duration-300 ${
                  index === i ? "bg-white" : "bg-gray-400/40"
                }`}
              ></div>

              {/* VIDEO PREVIEW ON HOVER */}
              {hovered === i && (
                <div
                  className="absolute left-8 top-1/2 -translate-y-1/2 
                    w-64 rounded-xl overflow-hidden 
                    bg-black/70 backdrop-blur-xl 
                    shadow-xl border border-white/10
                    animate-fade-in z-40"
                >
                  <div className="px-4 py-2 text-white text-sm font-medium">
                    {slide.label}
                  </div>

                  <video
                    src={slide.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-32 object-cover rounded-b-xl"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ======= RIGHT SOCIAL ICONS ======= */}
        <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center space-y-4 z-30">
          <a
            href="https://www.facebook.com/people/MaxzenTech/61574235826967/"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center bg-white rounded shadow"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://x.com/maxzen_tech"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center bg-white rounded shadow"
          >
            <FaXTwitter />
          </a>

          <a
            href="https://www.instagram.com/maxzen.tech/?hl=en"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center bg-white rounded shadow"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.linkedin.com/company/maxzen-tech/"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center bg-white rounded shadow"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://www.youtube.com/@maxzentech"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center bg-white rounded shadow"
          >
            <FaYoutube />
          </a>

          <p className="text-sm text-gray-300 mt-2 [writing-mode:vertical-rl] rotate-180 tracking-widest">
            FOLLOW US
          </p>
        </div>


        {/* ======= FIXED HERO TEXT ======= */}
        <div className="absolute bottom-28 left-10 md:left-24 z-40">
          <p className="text-blue-400 uppercase tracking-[4px] font-semibold mb-4">
            BEST IT SOLUTION PROVIDER
          </p>

          <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Excellent IT Services <br /> for Your Success
          </h1>

          <p className="text-gray-300 text-lg mb-8 max-w-xl">
            We denounce with righteous indignation and dislike men who are so
            beguiled and demoralized by the charms of pleasure.
          </p>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/1.jpg" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/men/2.jpg" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/3.jpg" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/men/4.jpg" />
            </div>

            <span className="text-gray-300 text-sm">Satisfied Clients</span>
          </div>
        </div>

      </section>

      

      {/* ================================================================= */}
      {/* ======================= SERVICES SECTION ======================== */}
      {/* ================================================================= */}

      <section className="bg-[#0b1120] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">

          {services.map((service, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative bg-[#0d1835] text-white p-8 rounded-md shadow-lg overflow-hidden cursor-pointer transition-all duration-500"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 transition-transform duration-700 ease-in-out ${
                  hoveredIndex === idx ? "translate-x-0" : "translate-x-full"
                }`}
              ></div>

              <div className="relative z-10">
                <div
                  className={`mb-6 transition-colors duration-500 ${
                    hoveredIndex === idx ? "text-white" : "text-blue-400"
                  }`}
                >
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-300 text-[15px] leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dotted.png')] opacity-10"></div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}