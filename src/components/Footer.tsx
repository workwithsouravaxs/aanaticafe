"use client";

import { Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-walnut text-cream py-12 px-6 border-t border-vintage-gold/20 paper-texture">
      <div className="max-w-lg mx-auto flex flex-col items-center text-center">
        {/* Cafe Logo */}
        <h3 className="font-serif text-3xl text-cream tracking-tight mb-2">
          Aanati
        </h3>
        
        {/* Tagline */}
        <p className="font-handwritten text-2xl text-vintage-gold mb-6 italic">
          More Than A Cafe
        </p>

        {/* Action Link Icons */}
        <div className="flex gap-6 mb-8 text-cream/70">
          <a 
            href="https://instagram.com/aanaticafe" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-vintage-gold active:scale-95 transition-all"
          >
            <Instagram className="w-5 h-5" />
          </a>
          
          <a 
            href="https://maps.app.goo.gl/yQ7kKxFv8847Xk8k9" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Google Maps Directions"
            className="hover:text-vintage-gold active:scale-95 transition-all"
          >
            <MapPin className="w-5 h-5" />
          </a>
          
          <a 
            href="tel:+919876543210" 
            aria-label="Phone"
            className="hover:text-vintage-gold active:scale-95 transition-all"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        {/* Divider */}
        <div className="w-12 h-[1px] bg-vintage-gold/30 mb-6" />

        {/* Copyright */}
        <p className="text-[10px] text-cream/45 tracking-wider uppercase font-light">
          &copy; {currentYear} Aanati Cafe, Hyderabad. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
