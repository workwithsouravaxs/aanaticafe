"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, Instagram, ExternalLink } from "lucide-react";

export default function VisitCafe() {
  const directionsUrl = "https://maps.app.goo.gl/yQ7kKxFv8847Xk8k9"; // Mock coordinates link
  const instagramUrl = "https://instagram.com/aanaticafe"; // Mock Instagram
  const phoneNumber = "+919876543210";

  return (
    <section id="visit" className="py-20 px-6 bg-warm-offwhite paper-texture">
      <div className="max-w-lg mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-vintage-gold text-xs uppercase tracking-widest font-medium">
            Find Your Way
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4">
            Visit the Cafe
          </h2>
          <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
          <p className="text-walnut/70 text-sm font-light leading-relaxed max-w-sm mx-auto">
            Located in Hyderabad, Aanati is waiting to offer you a quiet refuge. Drop in for some chai, chess, or just some quiet time.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="space-y-4 mb-8">
          
          {/* Address */}
          <div className="bg-soft-beige p-5 rounded-2xl border border-walnut/5 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-forest flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base text-walnut font-semibold mb-1">Our Location</h4>
              <p className="text-walnut/70 text-xs leading-relaxed font-light">
                Road No. 4, Banjara Hills, Hyderabad,<br />Telangana 500034, India
              </p>
            </div>
          </div>

          {/* Timings */}
          <div className="bg-soft-beige p-5 rounded-2xl border border-walnut/5 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-forest flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base text-walnut font-semibold mb-1">Opening Hours</h4>
              <p className="text-walnut/70 text-xs leading-relaxed font-light">
                Tuesday – Sunday: 11:00 AM – 10:00 PM<br />
                <span className="text-red-700/80 font-medium">Mondays: Closed (Resting day)</span>
              </p>
            </div>
          </div>

          {/* Call Us */}
          <a 
            href={`tel:${phoneNumber}`}
            className="bg-soft-beige hover:bg-soft-beige/80 p-5 rounded-2xl border border-walnut/5 flex gap-4 transition-all duration-300 group active:scale-99 block"
          >
            <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-forest flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-serif text-base text-walnut font-semibold mb-1 flex items-center gap-1.5">
                Call Us
                <span className="text-[10px] text-vintage-gold uppercase font-sans font-normal tracking-wider bg-walnut/5 px-2 py-0.5 rounded-full group-hover:bg-walnut/10 transition-colors">
                  One Tap Call
                </span>
              </h4>
              <p className="text-walnut/75 text-xs font-semibold">
                +91 98765 43210
              </p>
            </div>
          </a>

        </div>

        {/* Action Buttons (Directions + Instagram) */}
        <div className="flex flex-col gap-3 mb-8">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-walnut hover:bg-walnut/90 text-cream font-medium py-4 rounded-full shadow-md transition-all duration-300 flex items-center justify-center gap-2 active:scale-98 text-sm"
          >
            <Navigation className="w-4 h-4 text-vintage-gold fill-vintage-gold" />
            Get Directions on Google Maps
          </a>
          
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-cream text-walnut border border-walnut/20 font-medium py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 active:scale-98 text-sm"
          >
            <Instagram className="w-4 h-4 text-forest" />
            Follow @aanaticafe
            <ExternalLink className="w-3.5 h-3.5 opacity-50" />
          </a>
        </div>

        {/* Maps Embed Container */}
        <div className="w-full h-64 rounded-2xl overflow-hidden shadow-inner border border-walnut/10 relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.1234567890!2d78.43210!3d17.43210!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzU1LjYiTiA3OMKwMjUnNTUuNiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: "grayscale(20%) sepia(20%) contrast(90%)" }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Aanati Cafe Location"
            className="absolute inset-0 w-full h-full"
          />
        </div>

      </div>
    </section>
  );
}
