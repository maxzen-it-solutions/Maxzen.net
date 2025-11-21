import React, { useEffect, useRef } from "react";
import serviceBg from "../../assets/services.jpg";
import ServicesAnimated from "../ServicesAnimated";
import AnimatedServices from "../AnimatedServices";
import { Link } from "react-router-dom";

export default function Services() {
  const scrollContainer = useRef(null);

  // Drag-to-scroll behavior
  useEffect(() => {
    const el = scrollContainer.current;
    if (!el) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    const mouseDown = (e) => {
      isDown = true;
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    };

    const mouseUp = () => (isDown = false);
    const mouseLeave = () => (isDown = false);

    const mouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 2;
      el.scrollLeft = scrollLeft - walk;
    };

    el.addEventListener("mousedown", mouseDown);
    el.addEventListener("mouseup", mouseUp);
    el.addEventListener("mouseleave", mouseLeave);
    el.addEventListener("mousemove", mouseMove);

    return () => {
      el.removeEventListener("mousedown", mouseDown);
      el.removeEventListener("mouseup", mouseUp);
      el.removeEventListener("mouseleave", mouseLeave);
      el.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const services = [
    "IT CONSULTANCY",
    "CYBER SECURITY",
    "FULL STACK DEVELOPMENT",
    "WEB DEVELOPMENT",
    "APP DEVELOPMENT",
    "CLOUD COMPUTING",
    "DATABASE SECURITY",
    "DIGITAL MARKETING",
    "SEO OPTIMIZATION",
  ];

  return (
    <div className="w-full bg-[#0B0B18] text-white">

      {/* -------------------- HERO SECTION -------------------- */}
      <section className="relative w-full h-[60vh] md:h-[100vh] overflow-hidden mt-[15px]">
        <img 
          src={serviceBg} 
          alt="Services Background"
          className="w-full h-full object-cover opacity-80"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute bottom-10 left-10 md:left-24 text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wider">
            Our Services
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed drop-shadow">
          Enterprise Minds designs and delivers next generation Automation services across 
          key industry verticals by building products that deploy emerging technologies 
          to improve, streamline and automate business & software processes.
        </p>
        </div>
      </section>

      {/* -------------------- TEXT + ARROW SECTION -------------------- */}
      <div className="px-10 md:px-24 pt-20 pb-10 flex justify-between items-start">
        <p className="text-lg md:text-xl max-w-3xl leading-relaxed text-gray-200">
          We focus on enabling much-needed change in key industry verticals that would be 
          most and soonest in need of digital and enterprise transformation measures. Reach 
          us for more information on our enterprise enhancement solutions. Our ability to 
          accelerate product and automation engineering at scale is a critical competitive 
          advantage and key differentiator.
        </p>
      </div>

{/* -------------------- SERVICES SCROLL -------------------- */}
<div className="px-10 md:px-24 pb-20">
  <div className="relative">

    {/* CONTINUOUS FULL-WIDTH DOTTED LINE */}
    <div
      className="absolute left-0 right-0 top-[97px] h-[2px] pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, #9ca3af 0 2px, transparent 2px 6px)",
      }}
    ></div>

    {/* SCROLLABLE SERVICES */}
    <div
      ref={scrollContainer}
      className="overflow-x-scroll no-scrollbar cursor-grab active:cursor-grabbing relative"
      style={{ scrollBehavior: "smooth" }}
    >
      <div className="flex gap-32 min-w-max py-10">

        {services.map((service, index) => (
          <Link
            key={index}
            to={`/services/${service.toLowerCase().replace(/ /g, "-")}`}
            className="flex flex-col items-center min-w-[250px] relative"
          >
            {/* Service Name */}
            <p className="text-sm font-semibold tracking-wider mb-8 whitespace-nowrap">
              {service}
            </p>

            {/* Small Circle */}
            <div className="relative flex justify-center items-center">
              <span
                className="w-3 h-3 rounded-full border-2 border-white bg-[#0B0B18]
                shadow-[0_0_10px_2px_rgba(255,255,255,0.5)]
                animate-glow z-10"
              ></span>
            </div>
          </Link>
        ))}


          </div>
        </div>

        {/* ARROW BUTTON (scrolls right) */}
        <button
          onClick={() => (scrollContainer.current.scrollLeft += 300)}
          className="absolute right-0 top-[30px] w-14 h-14 rounded-full border border-white flex items-center justify-center text-xl hover:bg-white hover:text-black duration-200 z-30 -mt-[100px]"
        >
          →
        </button>
      </div>
    </div>

    {/* -------------------- CAREER SECTION -------------------- */}
        <section className="w-full bg-[#F5F4EE] text-[#1A1A1A] py-20 px-10 md:px-24 flex flex-col md:flex-row items-center justify-between gap-10">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-medium mb-4">
              Where will your career take you?
            </h2>

            <p className="text-lg md:text-xl leading-relaxed text-gray-600">
              At Enterprise Minds, we believe in expanding your frontiers intellectually 
              and geographically. Achieve the highest and go the farthest is the mantra. 
              Join us and explore a whole new world of opportunities across continents.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div>
            <Link to="/careers">
              <button
                className="px-10 py-4 rounded-full bg-white shadow-sm text-gray-700 
                font-medium tracking-wide border border-gray-200 hover:shadow-md 
                transition duration-300"
              >
                APPLY TO FIND
              </button>
            </Link>

          </div>

        </section>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }

          @keyframes glow {
            0% {
              box-shadow: 0 0 6px rgba(255,255,255,0.4), 0 0 12px rgba(255,255,255,0.1);
            }
            50% {
              box-shadow: 0 0 12px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.4);
            }
            100% {
              box-shadow: 0 0 6px rgba(255,255,255,0.4), 0 0 12px rgba(255,255,255,0.1);
            }
          }

          .animate-glow {
            animation: glow 2s ease-in-out infinite;
          }

      `}</style>

      {/* <ServicesAnimated /> */}
      <AnimatedServices />
    </div>
  );
}
