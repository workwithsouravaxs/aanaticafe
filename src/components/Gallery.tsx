"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { prefixPath } from "@/utils/basePath";


interface GalleryItem {
  id: string;
  image: string;
  category: string;
  title: string;
  aspect: string; // Tailwind aspect class for masonry effect
}

const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    image: "/images/vintage_radio.png",
    category: "Vintage Corners",
    title: "Nostalgic Radio Corner",
    aspect: "aspect-[3/4]",
  },
  {
    id: "gal-2",
    image: "/images/hero_ambient.png",
    category: "Peaceful Seating",
    title: "Warm Lit Wooden Tables",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-3",
    image: "/images/rotary_phone.png",
    category: "Vintage Corners",
    title: "Antique Rotary Phone Shelf",
    aspect: "aspect-[3/4]",
  },
  {
    id: "gal-4",
    image: "/images/mini_painting.png",
    category: "Creative Decor",
    title: "Traditional Miniature Canvas",
    aspect: "aspect-[1/1]",
  },
  {
    id: "gal-5",
    image: "/images/crochet_details.png",
    category: "Creative Decor",
    title: "Handmade Crochet Coaster",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-6",
    image: "/images/ganesh_statue.png",
    category: "Traditional Elements",
    title: "Brass Ganesh Blessings",
    aspect: "aspect-[3/4]",
  },
  {
    id: "gal-7",
    image: "/images/cutting_chai.png",
    category: "Food",
    title: "Traditional Hot Cutting Chai",
    aspect: "aspect-[1/1]",
  },
  {
    id: "gal-8",
    image: "/images/chicken_burger.png",
    category: "Food",
    title: "Premium Crispy Chicken Burger",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-9",
    image: "/images/blueberry_mojito.png",
    category: "Food",
    title: "Hand-shaken Blueberry Mojito",
    aspect: "aspect-[3/4]",
  },
  {
    id: "gal-10",
    image: "/images/loaded_fries.png",
    category: "Food",
    title: "Cheese Loaded Chicken Fries",
    aspect: "aspect-[1/1]",
  },
];

const tags = [
  "All",
  "Vintage Corners",
  "Creative Decor",
  "Food",
  "Peaceful Seating",
  "Traditional Elements",
];

export default function Gallery() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = selectedTag === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedTag);

  return (
    <section className="py-20 px-6 bg-warm-offwhite paper-texture">
      <div className="max-w-lg mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-vintage-gold text-xs uppercase tracking-widest font-medium">
            Visual Stories
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4">
            Gallery Corners
          </h2>
          <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
          <p className="text-walnut/70 text-sm font-light leading-relaxed max-w-sm mx-auto">
            Take a digital walk through our space. A collection of small elements that create the feelings of Aanati.
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-8 -mx-6 px-6">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-[10px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                selectedTag === tag
                  ? "bg-vintage-gold text-walnut shadow-sm"
                  : "bg-soft-beige text-walnut/70 hover:text-walnut border border-walnut/5"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Masonry-Style Column Layout */}
        <div className="columns-2 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`relative w-full rounded-2xl overflow-hidden group shadow-sm border border-walnut/5 break-inside-avoid mb-4 cursor-pointer`}
                onClick={() => setSelectedImage(item.image)}
              >
                {/* Photo */}
                <div className={`relative ${item.aspect} w-full`}>
                  <Image
                    src={prefixPath(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                    loading="lazy"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-walnut/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-cream/90 flex items-center justify-center text-walnut">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-walnut/95 flex items-center justify-center p-4 backdrop-blur-xs"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-cream/15 text-cream flex items-center justify-center hover:bg-cream/25 active:scale-95 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Large Image Frame */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-md w-full aspect-[3/4] md:aspect-square bg-soft-beige rounded-2xl overflow-hidden shadow-2xl border-4 border-cream"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={prefixPath(selectedImage)}
                alt="Selected Cafe Corner"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
