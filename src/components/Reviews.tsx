"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface Review {
  id: string;
  name: string;
  avatarText: string;
  stars: number;
  review: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: "rev-1",
    name: "Ananya Rao",
    avatarText: "AR",
    stars: 5,
    review: "A cozy cafe with beautiful vintage vibes. Absolutely love their Madras filter coffee and the nostalgic music drifting from the radio.",
    date: "1 week ago",
  },
  {
    id: "rev-2",
    name: "Vikram Reddy",
    avatarText: "VR",
    stars: 5,
    review: "Perfect place for relaxing conversations. Tucked away from city noise, it feels extremely calming. The crochet items are gorgeous.",
    date: "3 weeks ago",
  },
  {
    id: "rev-3",
    name: "Ramesh Kumar",
    avatarText: "RK",
    stars: 5,
    review: "Great ambience with a pleasant look and feel. It is peaceful, minimalist, and very clean. Excellent chicken loaded fries too!",
    date: "1 month ago",
  },
  {
    id: "rev-4",
    name: "Priya Sharma",
    avatarText: "PS",
    stars: 5,
    review: "Affordable prices with excellent quality. Highly recommend their Rose Milk Elixir and the Keema Bun Maska. Truly a hidden gem.",
    date: "2 months ago",
  },
  {
    id: "rev-5",
    name: "Mohammad Ali",
    avatarText: "MA",
    stars: 5,
    review: "Peaceful atmosphere. Every little decor item tells a story, and the seating has a lot of natural light. Perfect for an afternoon read.",
    date: "3 months ago",
  },
];

export default function Reviews() {
  return (
    <section className="py-20 px-6 bg-cream border-t border-b border-walnut/5 paper-texture">
      <div className="max-w-lg mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-vintage-gold text-xs uppercase tracking-widest font-medium">
            Guest Experiences
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-walnut mt-1 mb-4">
            Customer Reviews
          </h2>
          <div className="w-16 h-[2px] bg-vintage-gold/60 mx-auto mb-6" />
        </div>

        {/* Rating Summary Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-soft-beige rounded-2xl p-6 border border-walnut/5 shadow-sm text-center mb-10 flex flex-col items-center justify-center"
        >
          <span className="text-walnut/70 text-xs font-semibold tracking-wider uppercase mb-1">
            Google Rating
          </span>
          <span className="font-serif text-5xl text-walnut font-bold leading-none mb-2">
            5.0
          </span>
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-vintage-gold text-vintage-gold" />
            ))}
          </div>
          <span className="text-walnut/60 text-xs font-light">
            Based on recent guest feedback • Hyderabad
          </span>
        </motion.div>

        {/* Review Cards Grid */}
        <div className="space-y-6">
          {reviews.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-soft-beige p-6 rounded-2xl border border-walnut/5 shadow-xs relative flex flex-col gap-4"
            >
              {/* Decorative Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-vintage-gold/15 rotate-180 pointer-events-none" />

              {/* Reviewer Meta */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-walnut text-cream text-xs font-bold flex items-center justify-center shadow-inner">
                  {item.avatarText}
                </div>
                <div>
                  <h4 className="font-serif text-base text-walnut font-semibold leading-tight">
                    {item.name}
                  </h4>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-vintage-gold text-vintage-gold" />
                    ))}
                  </div>
                </div>
                <span className="ml-auto text-walnut/50 text-[10px] self-start mt-0.5">
                  {item.date}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-walnut/80 text-xs leading-relaxed font-light italic">
                "{item.review}"
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
