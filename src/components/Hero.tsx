"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin, Coffee } from "lucide-react";
import Image from "next/image";
import { prefixPath } from "@/utils/basePath";


export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden paper-texture">
      {/* Background Image with warm overlay */}
      <div className="absolute inset-0 scale-105 transition-transform duration-1000">
        <Image
          src={prefixPath("/images/hero_ambient.png")}
          alt="Aanati Cafe Ambient"
          fill
          priority
          className="object-cover"

        />
      </div>
      
      {/* Subtle overlay - walnut tint gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-walnut/70 via-walnut/50 to-walnut/80" />

      {/* Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-md mx-auto flex flex-col items-center justify-center h-full">
        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-3 text-vintage-gold tracking-widest text-xs uppercase font-medium flex items-center gap-2"
        >
          <span className="w-8 h-[1px] bg-vintage-gold/50" />
          <span>ESTD 2024 • HYDERABAD</span>
          <span className="w-8 h-[1px] bg-vintage-gold/50" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-6xl text-cream tracking-tight mb-2"
        >
          Welcome to Aanati
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="font-handwritten text-3xl text-vintage-gold mb-6 italic"
        >
          More Than A Cafe
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="text-cream/80 text-sm md:text-base font-light leading-relaxed mb-8 max-w-sm"
        >
          A cozy place where conversations begin, creativity grows, and comforting food brings people together.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full px-4"
        >
          <button
            onClick={() => scrollToSection("menu")}
            className="flex-1 bg-vintage-gold hover:bg-vintage-gold/90 text-walnut font-medium px-6 py-3 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 text-sm"
          >
            <Coffee className="w-4 h-4" />
            Explore Menu
          </button>
          
          <button
            onClick={() => scrollToSection("visit")}
            className="flex-1 bg-cream/10 hover:bg-cream/20 text-cream border border-cream/30 backdrop-blur-sm font-medium px-6 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 text-sm"
          >
            <MapPin className="w-4 h-4 text-vintage-gold" />
            Visit Cafe
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => scrollToSection("why-aanati")}
      >
        <span className="text-cream/50 text-[10px] tracking-widest uppercase font-light">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-vintage-gold/80" />
        </motion.div>
      </motion.div>
    </section>
  );
}
