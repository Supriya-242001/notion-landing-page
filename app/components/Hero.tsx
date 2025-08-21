"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import image1 from "./image/image1.avif";
import image2 from "./image/image2.avif";
import image3 from "./image/image3.avif";

const images = [image1, image2, image3];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDark, setIsDark] = useState(false);

  
  useEffect(() => {
    const html = document.documentElement;
    setIsDark(html.classList.contains("dark"));
    
    const observer = new MutationObserver(() => {
      setIsDark(html.classList.contains("dark"));
    });
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

 
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`${isDark ? "bg-black" : "bg-white"} flex justify-center py-6 transition-colors duration-500`}>
      <div className="relative w-[90%] md:w-[80%] lg:w-[70%] h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-lg">
        {images.map((src, idx) => (
          <Image
            key={idx}
            src={src}
            alt={`Slide ${idx + 1}`}
            fill
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            priority={idx === 0}
          />
        ))}

        <div
          className={`absolute inset-0 z-10 transition-colors duration-500 ${
            isDark
              ? "bg-gradient-to-b from-black/60 via-black/30 to-black/60"
              : "bg-gradient-to-b from-white/0 via-white/0 to-white/0"
          }`}
        ></div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`
                w-3 h-3 md:w-3 md:h-3
                rounded-full border-1 transition-all duration-300
                ${
                  idx === currentIndex
                    ? `${isDark ? "bg-black-400 border-black-400" : "bg-white-500 border-white-500"} scale-125`
                    : `${isDark ? "bg-white/60 border-white/60" : "bg-black/30 border-black/40"} hover:scale-110`
                }
              `}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
