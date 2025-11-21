import React from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

import Header from "./components/Header";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// WHAT WE DO
import Products from "./components/pages/Products";
import Solutions from "./components/pages/Solutions";
import Services from "./components/pages/Services";

// WHO WE SERVE
import Telecom from "./components/pages/Telecom";
import Healthcare from "./components/pages/Healthcare";
import Bfsi from "./components/pages/Bfsi";
import Pharma from "./components/pages/Pharma";
import Logistics from "./components/pages/Logistics";
import Media from "./components/pages/Media";
import Education from "./components/pages/Education";

// WHY US
import WhyUs from "./components/WhyUs";

// Social Good
import SocialGood from "./components/Socialgood";

// Resources
import Blogs from "./components/pages/Blogs";
import MediaRoom from "./components/pages/MediaRoom";

// Careers
import Careers from "./components/Careers";

// CONNECT PAGE
import Connect from "./components/Connect";

// Policies
import PrivacyPolicy from "./components/Section/PrivacyPolicy";

// Home Pages
import Allpa from "./components/HomePages/Allpa";
import StatsSection from "./components/StatsSection";
import TeamCards from "./components/TeamCards";

// SERVICES DETAIL PAGES
import ITConsultancy from "./components/pages/Services/ITConsultancy";
import CyberSecurity from "./components/pages/Services/CyberSecurity";
import FullStackDevelopment from "./components/pages/Services/FullStackDevelopment";
import WebDevelopment from "./components/pages/Services/WebDevelopment";
import AppDevelopment from "./components/pages/Services/AppDevelopment";
import CloudComputing from "./components/pages/Services/CloudComputing";
import DatabaseSecurity from "./components/pages/Services/DatabaseSecurity";
import DigitalMarketing from "./components/pages/Services/DigitalMarketing";
import SEOOptimization from "./components/pages/Services/SEOOptimization";

function App() {
  return (
    <>
      <Header />
      <ScrollToTop />

      <main className="pt-[90px]">
        <Routes>

          {/* ================= HOME ================= */}
          <Route path="/" element={<Allpa />} />
          <Route path="/StatSection" element={<StatsSection />} />
          <Route path="/TeamCards" element={<TeamCards />} />

          {/* ================= TOP LEVEL PAGES ================= */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/careers" element={<Careers />} />


          {/* ================= RESOURCES ================= */}
          <Route path="/resources/blogs" element={<Blogs />} />
          <Route path="/resources/media-room" element={<MediaRoom />} />

          {/* ================= WHAT WE DO ================= */}
          <Route path="/what-we-do/products" element={<Products />} />
          <Route path="/what-we-do/solutions" element={<Solutions />} />

          {/* keep this AFTER all /services/* pages */}
          <Route path="/what-we-do/services" element={<Services />} />

          {/* ================= SERVICES DETAIL ROUTES ================= */}
          <Route path="/services/it-consultancy" element={<ITConsultancy />} />
          <Route path="/services/cyber-security" element={<CyberSecurity />} />
          <Route path="/services/full-stack-development" element={<FullStackDevelopment />} />
          <Route path="/services/web-development" element={<WebDevelopment />} />
          <Route path="/services/app-development" element={<AppDevelopment />} />
          <Route path="/services/cloud-computing" element={<CloudComputing />} />
          <Route path="/services/database-security" element={<DatabaseSecurity />} />
          <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/services/seo-optimization" element={<SEOOptimization />} />

          {/* ================= WHO WE SERVE ================= */}
          <Route path="/who-we-serve/telecom" element={<Telecom />} />
          <Route path="/who-we-serve/healthcare" element={<Healthcare />} />
          <Route path="/who-we-serve/bfsi" element={<Bfsi />} />
          <Route path="/who-we-serve/pharma" element={<Pharma />} />
          <Route path="/who-we-serve/logistics" element={<Logistics />} />
          <Route path="/who-we-serve/media" element={<Media />} />
          <Route path="/who-we-serve/education" element={<Education />} />

          {/* ================= WHY US ================= */}
          <Route path="/why-us" element={<WhyUs />} />

          {/* ================= SOCIAL GOOD ================= */}
          <Route path="/social-good" element={<SocialGood />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;