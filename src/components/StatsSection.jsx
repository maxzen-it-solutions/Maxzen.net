import React, { useEffect, useRef, useState } from "react";

const CounterCard = ({ target, label }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStart(true);
        }
      },
      { threshold: 0.4 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
  }, []);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 1500;
    const increment = Math.ceil(target / (duration / 30));

    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(counter);
      }
      setCount(current);
    }, 30);
  }, [start, target]);

  return (
    <div
      ref={cardRef}
      className="w-60 h-48 bg-blue-700 rounded-xl text-center flex flex-col justify-center items-center shadow-lg"
    >
      <p className="text-white text-4xl font-bold">{count}+</p>
      <p className="text-white text-sm mt-2 tracking-wide">{label}</p>
    </div>
  );
};

export default function StatsSection() {
  return (
    <div
      className="
        w-full 
        bg-gray-300
        py-16

        flex 
        flex-col 
        items-center 
        gap-10

        md:flex-row 
        md:justify-between 
        md:px-20
        lg:px-40
      "
    >
      <CounterCard target={8} label="GLOBAL LOCATIONS" />
      <CounterCard target={45} label="RENOWNED CLIENTS" />
      <CounterCard target={7} label="COMMUNITY PLATFORMS" />
      <CounterCard target={9} label="BILLION VALUE CO-CREATED" />
    </div>
  );
}
